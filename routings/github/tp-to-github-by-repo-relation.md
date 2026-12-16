<!--
/*********************************************************************
 * © Copyright IBM Corp. 2026
 *********************************************************************/
-->

# Targetprocess -> GitHub: route by the "Repo" relation

Use-case: a Targetprocess entity has a field named `Repo` that is a relation to a custom (ExD) entity. When the field is
set, the entity is pushed to the GitHub repository with the same name as the related entity. Entities with an empty
field, or with a name that matches no repository, are skipped and a warning is written to the execution log.

Scope: `TargetToSource` mapping scope on a GitHub profile (GitHub is the source tool, Targetprocess is the target tool).
The script receives the Targetprocess entities in `args.entities`.

How it works:

- The repositories come from `args.targetScopes` (scopes of kind `repository`). The sync loads and caches them, so the
  script makes no GitHub API call.
- The `Repo` name of all routed entities is read with one Targetprocess API v2 query per entity type. A relation field
  is not necessarily defined on the `Assignable` base type, so the base type is not used here. If a routed entity type
  has no `Repo` field, the query fails; route only the types that have it.
- The name is matched against the repository short name or `owner/repo`, case-insensitive.

```js
// Dynamic routing Targetprocess -> GitHub based on the "Repo" field
//
// A Targetprocess entity carries a field named "Repo" (related ExD entity). When it is set, the
// entity is pushed to the GitHub repository with the same name.
//
// This is a TargetToSource mapping scope on a GitHub profile (GitHub is the source tool, TP is
// the target tool). The script receives the TP entities in args.entities and returns the GitHub
// repository scope each entity should be created in.
//
// How it works:
// 1. Take the GitHub repositories from args.targetScopes (loaded and cached by the sync, no GitHub call).
// 2. Read the Repo field of ALL routed entities with one Targetprocess API v2 query per entity type
//    (not one per entity).
// 3. Match the Repo name against the repositories, by short name or by "owner/repo", case-insensitive.
// 4. Return { entity, targetScope } for every entity whose repository was resolved. Entities with
//    an empty or unknown repository are skipped (a warning is logged).

const apiV2 = context.getService('targetprocess/api/v2')

// Name of the Targetprocess field that holds the GitHub repository entity.
const fieldName = 'Repo'

// A profile that also maps Team Iterations sends them to this script. They have no "Repo" field, and a query
// that fails stops the routing of every entity in the call.
const entities = args.entities.filter(e => (e.entityType || '').toLowerCase() !== 'teamiteration')
if (!entities.length) {
  return []
}

// Repository scopes of the GitHub profile: { kind: 'repository', sourceId: 'owner/repo', displayName: 'repo' }.
// ProjectV2 scopes (kind 'project') are in the same list and are not repositories.
const repoScopes = (args.targetScopes || []).filter(s => s.kind === 'repository')
if (!repoScopes.length) {
  console.warn('args.targetScopes has no repository scopes; nothing to route to')
  return []
}

const repoScopeByName = new Map()
for (const scope of repoScopes) {
  const target = { kind: scope.kind, sourceId: scope.sourceId }
  // Match by full name (e.g. "my-org/payments-service")
  repoScopeByName.set(scope.sourceId.toLowerCase(), target)
  // Match by short name (e.g. "payments-service")
  if (scope.displayName) {
    repoScopeByName.set(scope.displayName.toLowerCase(), target)
  }
}

// The Repo field does not exist on the Assignable base type, so it is read per entity type.
// Only integer ids go into the filter.
const idsByType = new Map()
for (const e of entities) {
  const id = Number(e.sourceId)
  if (!Number.isInteger(id)) {
    continue
  }
  if (!idsByType.has(e.entityType)) {
    idsByType.set(e.entityType, new Set())
  }
  idsByType.get(e.entityType).add(id)
}

const select = `{entity: {sourceId: id, entityType: entityType.name}, repository: ${fieldName}.name}`

const rows = (
  await Promise.all(
    [...idsByType.entries()].map(([entityType, ids]) =>
      apiV2.queryAsync(entityType, { select, where: `id in [${[...ids].join(',')}]` })
    )
  )
).flat()

const returnedIds = new Set(rows.map(r => String(r.entity.sourceId)))
for (const e of entities) {
  if (!returnedIds.has(String(e.sourceId))) {
    console.warn(`Skipping ${e.entityType} ${e.sourceId}: not returned by the Targetprocess query`)
  }
}

const cmds = []
for (const row of rows) {
  const { entityType, sourceId } = row.entity

  const repoValue = (row.repository || '').toString().trim()
  if (!repoValue) {
    console.warn(`Skipping ${entityType} ${sourceId}: "${fieldName}" is empty`)
    continue
  }

  const targetScope = repoScopeByName.get(repoValue.toLowerCase())
  if (!targetScope) {
    console.warn(`Skipping ${entityType} ${sourceId}: no GitHub repository matches "${repoValue}"`)
    continue
  }

  cmds.push({ entity: { ...row.entity, sourceId: sourceId.toString() }, targetScope })
}

return cmds
```
