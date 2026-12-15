<!--
/*********************************************************************
 * © Copyright IBM Corp. 2026
 *********************************************************************/
-->

You can use this dynamic routing to resolve GitHub Project for each Targetprocess Team Iteration. The GitHub ProjectV2 title must exactly match the Targetprocess Team name, including letter case.

Routing from Targetprocess to GitHub:

```js
const iterationEntityType = 'teamiteration'
const apiV2 = context.getService('targetprocess/api/v2')
const teamIterations = args.entities.filter(
  entity => (entity.entityType || '').toLowerCase() === iterationEntityType
)
if (!teamIterations.length) {
  return []
}
const githubProjectsByTitle = new Map(
  (args.targetScopes || []).filter(scope => scope.kind === 'project').map(scope => [scope.displayName, scope])
)
const iterationIds = teamIterations.map(entity => Number(entity.sourceId)).filter(Number.isFinite)
const queriedIterations = iterationIds.length
  ? await apiV2.queryAsync('TeamIteration', {
      select: '{id: id, teamName: Team.Name}',
      where: 'id in ' + JSON.stringify(iterationIds)
    })
  : []
const teamNamesByIterationId = new Map(queriedIterations.map(iteration => [String(iteration.id), iteration.teamName]))
return teamIterations.map(entity => {
  const teamName = teamNamesByIterationId.get(String(entity.sourceId))
  if (!teamName) {
    console.warn('Skipping Team Iteration ' + entity.sourceId + ': its Team was not found')
    return { entity, targetScope: null }
  }
  const githubProject = githubProjectsByTitle.get(teamName)
  if (!githubProject) {
    console.warn(
      'Skipping Team Iteration ' + entity.sourceId + ': GitHub Project titled "' + teamName + '" was not found'
    )
    return { entity, targetScope: null }
  }
  return { entity, targetScope: { kind: 'project', sourceId: githubProject.sourceId } }
})
```
