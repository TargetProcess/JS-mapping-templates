/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const workSharing = context.getService('workSharing/v2')
const tpApi = workSharing.getProxy(args.sourceTool)
const fieldId = args.sourceField.id

await tpApi.postAsync(`api/v1/${args.sourceEntity.entityType}/${args.sourceEntity.sourceId}`, {
  body: { [fieldId]: args.targetEntity.sourceId }
})
