/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const workSharing = context.getService('workSharing/v2')
const jiraApi = workSharing.getProxy(args.sourceTool)
const tpApi = workSharing.getProxy(args.targetTool)
const apiV2 = context.getService('targetprocess/api/v2')
const getMultiselect = async () => {
  const result = await apiV2.queryAsync('customField', {
    select: `{value,id}`,
    where: `(name=="${args.targetField.id}")`
  })
  return result
}
if (args.value.changed && args.value.changed.length > 0) {
  const components = args.value.changed
  const tpMultiselects = await getMultiselect()
  for (const cf of tpMultiselects) {
    var newValue = cf.value || ''
    const values = newValue.split('\r\n')
    components.forEach(c => {
      if (!values.find(v => v === c.name)) {
        newValue = newValue.concat('\r\n' + c.name)
      }
    })
    if (newValue !== cf.value) {
      await tpApi.postAsync(`api/v1/customFields/${cf.id}`, {
        body: {
          value: newValue
        }
      })
    }
  }
  return {
    kind: 'Value',
    value: components.map(c => c.name).join(',')
  }
} else {
  return {
    value: null,
    kind: 'Value'
  }
}
