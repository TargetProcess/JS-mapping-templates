/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const workSharing = context.getService('workSharing/v2')
const tpApi = workSharing.getProxy(args.targetTool)
console.log('STATUS IN JIRA' + JSON.stringify(args.value.changed))

const assignable = await tpApi.getAsync(
  `api/v2/${args.targetEntity.entityType}/${args.targetEntity.sourceId}?select={id,name,entityState.workflow.entityStates.select({id,name,isInitial,isPlanned,isFinal}) as possibleStates}`
)
if (!(assignable && assignable.items && assignable.items[0] && assignable.items[0].possibleStates)) {
  return undefined
}

const transitions = new Map(
  assignable.items[0].possibleStates.map(({ id, name, isInitial, isFinal, isPlanned }) => [
    name.toUpperCase(),
    {
      sourceId: id.toString(),
      name,
      isInitial,
      isFinal,
      isPlanned
    }
  ])
)

// mapping configuration:
const statusToEntityStateMap = new Map(
  [
    ['New', 'New'],
    ['Refinement', 'Refinement'],
    ['Prioritize', 'Prioritize'],
    ['Ready', 'Ready'],
    ['To Do', 'To Do'],
    ['In Progress', 'In Progress'],
    ['Done', 'Done']
  ].map(mapping => [mapping[0].toUpperCase(), transitions.get(mapping[1].toUpperCase())])
)

const status = (args.value.changed.name || '').toUpperCase()
if (!statusToEntityStateMap.has(status)) {
  console.warn(`Failed to find Jira status "${status}" in mapping`)
}
const result = statusToEntityStateMap.has(status)
  ? {
      kind: 'Value',
      value: statusToEntityStateMap.get(status)
    }
  : undefined

return result
