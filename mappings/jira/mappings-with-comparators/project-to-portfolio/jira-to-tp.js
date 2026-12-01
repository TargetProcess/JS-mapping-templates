/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
console.log(args.value.changed)
const workSharing = context.getService('workSharing/v2')
const tpApi = workSharing.getProxy(args.targetTool)
const apiV2 = context.getService('targetprocess/api/v2')
const value = args.value
let project
const getProject = async portfolio => {
  const [project] = await apiV2.queryAsync('Project', {
    where: `name="${portfolio}"`
  })
  return project
}

if (value && value.changed) {
  project = await getProject(value.changed).catch(e => {
    console.error(e)
    return undefined
  })

  if (!project) {
    project = await tpApi
      .postAsync('api/v1/project?format=json', {
        body: {
          Name: value.changed
        }
      })
      .catch(e => {
        console.error(e)
        return undefined
      })
  }

  if (project) {
    console.log(project)
    return {
      value: { id: project.id ? `${project.id}` : `${project.Id}` },
      kind: 'Value'
    }
  } else {
    console.warn(`Was not able to find the project with the name ${args.value.changed}`)
    return undefined
  }
}
