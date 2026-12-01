/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const workSharing = context.getService('workSharing/v2')

// mapping configuration:
const entityStateToStatusMap = new Map(
  [
    ['New', 'New'],
    ['Refinement', 'Refinement'],
    ['Prioritize', 'Prioritize'],
    ['Ready', 'Ready'],
    ['To Do', 'To Do'],
    ['In Progress', 'In Progress'],
    ['Done', 'Done']
  ].map(mapping => [mapping[0].toUpperCase(), mapping[1]])
)
const targetStatus = entityStateToStatusMap.get((args.value.changed.Name || '').toUpperCase())
if (!targetStatus) {
  throw new Error('Failed to map target status')
}

return {
  kind: 'Value',
  value: targetStatus
}
