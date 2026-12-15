<!--
/*********************************************************************
 * © Copyright IBM Corp. 2026
 *********************************************************************/
-->

# GitHub -> Targetprocess: route a sub-issue to the project of its parent

Use-case: when a GitHub issue is shared to Targetprocess:

- If the issue is a sub-issue of a shared parent, it is created in the same Targetprocess project as the parent's shared
  entity.
- If the issue has no parent, or the parent is not shared, it is created in a default project. The default project is
  set by ID in `DEFAULT_PROJECT_ID` at the top of the script.

Scope: `SourceToTarget` mapping scope on a GitHub profile (GitHub is the source tool, Targetprocess is the target tool).
The script receives the GitHub issues in `args.entities`. The GitHub issue `sourceId` has the form
`owner/repo/number/id`.

How it works: the number of calls does not depend on the number of issues.

- The parents of all issues are read with batched GraphQL requests through the Work Sharing proxy, 50 issues per
  request.
- The shares of each unique parent are looked up once with `getEntityShares`. The script API has no bulk form of this
  method.
- The projects of all shared parent entities are read with one Targetprocess API v2 query per entity type.
- If GitHub returns no data at all, for example because of a rate limit, the script fails. It does not route all issues
  to the default project.

```js
// Dynamic routing GitHub -> Targetprocess based on the parent issue's share
//
// When a GitHub issue is shared to Targetprocess:
// - If the issue is a sub-issue of a shared parent, create it in the same TP project as the
//   parent's shared entity.
// - If the issue has no parent (or the parent is not shared), share it to DEFAULT_PROJECT_ID.
//
// This is a SourceToTarget mapping scope on a GitHub profile (GitHub is the source tool, TP is
// the target tool). The script receives the GitHub issues in args.entities and returns the TP
// project scope each issue should be created in.
//
// How it works (the number of calls does not depend on the number of issues):
// 1. Fetch the parents of ALL issues with batched GraphQL requests (GRAPHQL_BATCH issues per request).
// 2. Look up the shares of each UNIQUE parent once (getEntityShares has no bulk form in scripts).
// 3. Read the project of all shared parent entities with one Targetprocess API v2 query per entity type.
// 4. Route every issue to its parent's project, or to DEFAULT_PROJECT_ID.
//
// GitHub issue sourceId has the form owner/repo/number/id.

// Default TP project (by ID) used when an issue has no shared parent.
const DEFAULT_PROJECT_ID = '<default-project-id>'

// Issues per GraphQL request and parallel getEntityShares calls.
const GRAPHQL_BATCH = 50
const SHARES_BATCH = 20

const workSharing = context.getService('workSharing/v2')
const apiV2 = context.getService('targetprocess/api/v2')
const sourceTool = args.sourceTool
const githubProxy = workSharing.getProxy(sourceTool)

const chunk = (items, size) => {
  const chunks = []
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size))
  }
  return chunks
}

// Parse "owner/repo/number/id" into its parts.
const parseGithubSourceId = sourceId => {
  const [owner, repo, number, id] = sourceId.split('/')
  if (!owner || !repo || !number || !id) {
    return undefined
  }
  return { owner, repo, number: Number(number), id: Number(id) }
}

// Returns Map<issue sourceId, parent ref { sourceId, entityType }> for the issues that have a parent.
const getParents = async issues => {
  const parsed = []
  for (const issue of issues) {
    const parts = parseGithubSourceId(issue.sourceId)
    if (parts) {
      parsed.push({ issue, parts })
    } else {
      console.warn(`Cannot parse GitHub sourceId "${issue.sourceId}"`)
    }
  }

  const parents = new Map()
  for (const batch of chunk(parsed, GRAPHQL_BATCH)) {
    const variables = {}
    const declarations = []
    const selections = []
    batch.forEach(({ parts }, i) => {
      variables[`o${i}`] = parts.owner
      variables[`r${i}`] = parts.repo
      variables[`n${i}`] = parts.number
      declarations.push(`$o${i}: String!, $r${i}: String!, $n${i}: Int!`)
      selections.push(`i${i}: repository(owner: $o${i}, name: $r${i}) {
        issue(number: $n${i}) {
          parent { number databaseId issueType { id } repository { name owner { login } } }
        }
      }`)
    })

    const response = await githubProxy.postAsync('graphql', {
      body: { query: `query(${declarations.join(', ')}) {\n${selections.join('\n')}\n}`, variables }
    })

    // No data at all (for example a rate limit error): fail instead of routing everything to the default project.
    if (!response || !response.data) {
      throw new Error(`GitHub GraphQL returned no data: ${JSON.stringify(response && response.errors)}`)
    }
    if (response.errors) {
      console.warn(`GitHub GraphQL returned errors: ${JSON.stringify(response.errors)}`)
    }

    batch.forEach(({ issue }, i) => {
      const node = response.data[`i${i}`]
      const parent = node && node.issue ? node.issue.parent : undefined
      if (parent) {
        parents.set(issue.sourceId, {
          sourceId: `${parent.repository.owner.login}/${parent.repository.name}/${parent.number}/${parent.databaseId}`,
          entityType: parent.issueType && parent.issueType.id ? parent.issueType.id : 'Issue'
        })
      }
    })
  }
  return parents
}

// Returns Map<parent sourceId, TP project id> for the parents that are shared to a TP entity with a project.
const getParentProjects = async parents => {
  const uniqueParents = [...new Map([...parents.values()].map(p => [p.sourceId, p])).values()]

  // Share of each unique parent (the first one, as before).
  const shareByParent = new Map()
  for (const batch of chunk(uniqueParents, SHARES_BATCH)) {
    await Promise.all(
      batch.map(async parent => {
        const shares = await workSharing.getEntityShares({
          sourceId: parent.sourceId,
          sourceType: parent.entityType,
          tool: sourceTool
        })
        if (shares && shares.length) {
          shareByParent.set(parent.sourceId, shares[0])
        }
      })
    )
  }

  // Project of all shared TP entities: one query per entity type.
  const idsByType = new Map()
  for (const share of shareByParent.values()) {
    const id = parseInt(share.sourceId, 10)
    if (!Number.isInteger(id)) {
      continue
    }
    if (!idsByType.has(share.sourceType)) {
      idsByType.set(share.sourceType, new Set())
    }
    idsByType.get(share.sourceType).add(id)
  }

  const projectByEntity = new Map()
  await Promise.all(
    [...idsByType.entries()].map(async ([entityType, ids]) => {
      const rows = await apiV2.queryAsync(entityType, {
        select: '{sourceId: id, projectId: project.id}',
        where: `id in [${[...ids].join(',')}]`
      })
      for (const row of rows) {
        if (row.projectId != null) {
          projectByEntity.set(`${entityType}/${row.sourceId}`, `${row.projectId}`)
        }
      }
    })
  )

  const projectByParent = new Map()
  for (const [parentSourceId, share] of shareByParent) {
    const projectId = projectByEntity.get(`${share.sourceType}/${parseInt(share.sourceId, 10)}`)
    if (projectId) {
      projectByParent.set(parentSourceId, projectId)
    }
  }
  return projectByParent
}

// A profile that also maps GitHub iterations sends them to this script. Only issues have a parent and an
// owner/repo/number/id sourceId.
const iterationEntityType = 'github_custom_entity_type_iteration'
const entities = args.entities.filter(e => (e.entityType || '').toLowerCase() !== iterationEntityType)
const parents = await getParents(entities)
const projectByParent = await getParentProjects(parents)

return entities.map(issue => {
  const parent = parents.get(issue.sourceId)
  const projectId = parent ? projectByParent.get(parent.sourceId) : undefined
  if (!projectId) {
    console.info(
      parent
        ? `Parent of ${issue.sourceId} is not shared or its project is unresolved; using default project`
        : `Issue ${issue.sourceId} has no parent; using default project`
    )
  }
  return { entity: issue, targetScope: { kind: 'project', sourceId: projectId || DEFAULT_PROJECT_ID } }
})
```
