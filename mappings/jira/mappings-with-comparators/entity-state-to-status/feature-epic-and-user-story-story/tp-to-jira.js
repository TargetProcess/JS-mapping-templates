/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const workSharing = context.getService('workSharing/v2')

// mapping configuration:
const entityStateToStatusMap = new Map(
  [
    ['New', 'New'],
    ['To Do', 'To Do'],
    ['In Progress', 'In Progress'],
    ['In Review', 'In Review'],
    ['In Test', 'In Test'],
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
