/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const workSharing = context.getService('workSharing/v2')
const jiraApi = workSharing.getProxy(args.targetTool)
const targetProcessApi = context.getService('targetprocess/api/v2')
const creator = args.value.changed
const fieldId = args.targetField.id
const issueId = args.targetEntity.sourceId
let accountId = null

if (creator) {
  const { Email: email, Login: login } = creator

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

  accountId = await getjiraUserAccountId(email, login)

  if (!accountId) {
    console.warn(`Was not able to find the user in Jira ${JSON.stringify(creator)}`)
    return undefined
  }

  await jiraApi.putAsync(`rest/api/2/issue/${issueId}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    body: {
      fields: {
        [fieldId]: accountId
      }
    }
  })
}
