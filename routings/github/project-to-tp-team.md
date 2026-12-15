<!--
/*********************************************************************
 * © Copyright IBM Corp. 2026
 *********************************************************************/
-->

You can use this dynamic routing to resolve a Targetprocess Team for each GitHub Iteration. The
GitHub ProjectV2 title must exactly match the Targetprocess Team name, including letter case.

Routing from GitHub to Targetprocess:

```js
const iterationEntityType = 'github_custom_entity_type_iteration'

function getProjectId(sourceId) {
  const segments = typeof sourceId === 'string' ? sourceId.split('/') : []
  return segments.length === 3 && segments.every(Boolean) ? segments[1] : undefined
}

const githubProjectsById = new Map(
  (args.sourceScopes || []).filter(scope => scope.kind === 'project').map(scope => [scope.sourceId, scope])
)

const targetTeamsByName = new Map(
  (args.targetScopes || []).filter(scope => scope.kind === 'team').map(scope => [scope.displayName, scope])
)

return args.entities
  .filter(entity => (entity.entityType || '').toLowerCase() === iterationEntityType)
  .map(entity => {
    const projectId = getProjectId(entity.sourceId)
    if (!projectId) {
      console.warn('Skipping Iteration ' + entity.sourceId + ': invalid GitHub iteration sourceId')
      return { entity, targetScope: null }
    }

    const githubProject = githubProjectsById.get(projectId)
    if (!githubProject) {
      console.warn('Skipping Iteration ' + entity.sourceId + ': GitHub Project ' + projectId + ' was not found')
      return { entity, targetScope: null }
    }

    const targetTeam = targetTeamsByName.get(githubProject.displayName)
    if (!targetTeam) {
      console.warn(
        'Skipping Iteration ' +
          entity.sourceId +
          ': Targetprocess Team named "' +
          githubProject.displayName +
          '" was not found'
      )
      return { entity, targetScope: null }
    }

    return { entity, targetScope: { kind: 'team', sourceId: targetTeam.sourceId } }
  })
```

For the opposite direction, see [Tp team to github project](./tp-team-to-github-project.md).
