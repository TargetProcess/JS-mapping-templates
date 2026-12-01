/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const workSharing = context.getService('workSharing/v2')
const jiraApi = workSharing.getProxy(args.targetTool)
const tpApi = workSharing.getProxy(args.sourceTool)
const apiV2 = context.getService('targetprocess/api/v2')
const http = context.getService('http')

const jiraProjectKey = args.targetEntity.sourceId.split('-')[0]
console.log(args.value.changed)
// get components for JIRA project
const getProjectComponents = async projectKey => jiraApi.getAsync(`rest/api/2/project/${projectKey}/components`)

// create component
const createComponentWithName = async name => {
  const response = await jiraApi.postAsync('rest/api/2/component', {
    body: {
      description: name,
      name: name,
      project: jiraProjectKey
    },
    headers: {
      'Content-Type': 'application/json'
    }
  })

  return response
}

if (!args.value.changed) {
  return {
    value: [],
    kind: 'Value'
  }
}
const cv = typeof args.value.changed === 'string' ? args.value.changed.split(',') : args.value.changed
const components = await Promise.all(
  cv.map(async value => {
    const jiraProjectComponents = await getProjectComponents(jiraProjectKey)
    const existingComponent = jiraProjectComponents.find(c => c.name === value)
    let component = existingComponent
    if (!component) {
      component = await createComponentWithName(value)
    }
    return component
  })
)

return {
  kind: 'Value',
  value: components
}
