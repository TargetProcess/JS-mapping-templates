<!--
/*********************************************************************
 * © Copyright IBM Corp. 2026
 *********************************************************************/
-->

# Targetprocess -> GitHub: route by the "Repository" custom field

Use-case: a Targetprocess entity has a text or drop-down custom field named `Repository`. When the field is set, the
entity is pushed to the GitHub repository with the same name. Entities with an empty field, or with a value that matches
no repository, are skipped and a warning is written to the execution log.

Scope: `TargetToSource` mapping scope on a GitHub profile (GitHub is the source tool, Targetprocess is the target tool).
The script receives the Targetprocess entities in `args.entities`.

How it works:

- The repositories come from `args.targetScopes` (scopes of kind `repository`). The sync loads and caches them, so the
  script makes no GitHub API call.
- The `Repository` value of all routed entities is read with one Targetprocess API v2 query on `Assignable`.
- The value is matched against the repository short name or `owner/repo`, case-insensitive.

```js
// Dynamic routing Targetprocess -> GitHub based on the "Repository" custom field
//
// A Targetprocess entity carries a custom field named "Repository" (a drop-down / text custom
// field). When it is set, the entity is pushed to the GitHub repository with the same name.
//
// This is a TargetToSource mapping scope on a GitHub profile (GitHub is the source tool, TP is
// the target tool). The script receives the TP entities in args.entities and returns the GitHub
// repository scope each entity should be created in.
//
// How it works:
// 1. Take the GitHub repositories from args.targetScopes (loaded and cached by the sync, no GitHub call).
// 2. Read the Repository custom field of ALL routed entities with one Targetprocess API v2 query.
// 3. Match the field value against the repositories, by short name or by "owner/repo", case-insensitive.
// 4. Return { entity, targetScope } for every entity whose repository was resolved. Entities with
//    an empty or unknown repository are skipped (a warning is logged).

const apiV2 = context.getService('targetprocess/api/v2')

// Name of the Targetprocess custom field that holds the GitHub repository.
const customFieldName = 'Repository'

// A profile that also maps Team Iterations sends them to this script. This script does not route them.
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

// Targetprocess ids are unique across entity types, so one query on the Assignable base type
// returns the Repository value of every routed entity.
const ids = [...new Set(entities.map(e => Number(e.sourceId)).filter(Number.isInteger))]
if (!ids.length) {
  return []
}

const rows = await apiV2.queryAsync('Assignable', {
  select: `{entity: {sourceId: id, entityType: entityType.name}, repository: customValues['${customFieldName}']}`,
  where: `id in [${ids.join(',')}]`
})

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
    console.warn(`Skipping ${entityType} ${sourceId}: "${customFieldName}" is empty`)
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
