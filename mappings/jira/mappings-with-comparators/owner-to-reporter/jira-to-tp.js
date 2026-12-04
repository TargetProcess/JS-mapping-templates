/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const apiv2 = require('targetprocess/api/v2')
const workSharing = context.getService('workSharing/v2')
const jiraApi = workSharing.getProxy(args.sourceTool)
const users = args.value.changed
const fieldId = args.sourceField.id

if (users) {
  //Get field data directly from the issue, due to GDPR policy a user can allow seeing email either anyone or admin only. With the second option, no email in the webhook
  const query = await jiraApi.getAsync(`/rest/api/latest/issue/${args.sourceEntity.sourceId}`)

  const fieldData = query.fields && query.fields[fieldId]
  const displayName = fieldData?.displayName
  const email = fieldData?.emailAddress
  const accountId = fieldData.accountId

  const [firstName, lastName = ''] = displayName.split(' ')
  const assignment = {
    email: email || `${accountId.replace(':', '-')}@example.com`,
    firstName,
    lastName,
    login: accountId
  }

  const getUserByEmailByLogin = async (email, accountId) => {
    return await apiv2.queryAsync('User', {
      select: `{login, email, firstName, lastName}`,
      where: `email="${email}" or login="${accountId}"`
    })
  }
  const [user] = await getUserByEmailByLogin(email, accountId)

  return {
    kind: 'Value',
    value: user ? user : assignment
  }
} else {
  console.warn(`Was not able to find the user ${JSON.stringify(users)}`)
  return undefined
}
