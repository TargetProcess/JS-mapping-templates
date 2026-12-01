/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const workSharing = context.getService('workSharing/v2')
const jiraApi = workSharing.getProxy(args.targetTool)
const targetProcessApi = context.getService('targetprocess/api/v2')
const roleAssignment = (args.value.changed && args.value.changed[0]) || (args.value.original && args.value.original[0])
const fieldId = args.targetField.id
const issueId = args.targetEntity.sourceId
let accountId = null

console.log(args.value)

if (roleAssignment) {
  //Query existing assignments
  const [assignment] = await targetProcessApi.queryAsync('Assignments', {
    select: `{id:id, email:generalUser.email, login:generalUser.login}`,
    where: `Assignable.id==${args.sourceEntity.sourceId} and role.id==${roleAssignment.role.id}`
  })

  const getjiraUserAccountId = async (email, login) => {
    try {
      const [user] = await jiraApi.getAsync(`/rest/api/2/user/search?query=${email}`).then(async userEmail => {
        if (Array(userEmail) && !userEmail.length) {
          return await jiraApi.getAsync(`/rest/api/2/user/search?accountId=${login}`)
        }
        return userEmail
      })
      return user ? { accountId: user.accountId } : null
    } catch (e) {
      console.log(e)
    }
  }

  accountId = assignment ? await getjiraUserAccountId(assignment.email, assignment.login) : null
}

//Push users into custom field
const response = await jiraApi.putAsync(`rest/api/2/issue/${issueId}`, {
  headers: {
    'Content-Type': 'application/json'
  },
  body: {
    fields: {
      [fieldId]: accountId
    }
  }
})
