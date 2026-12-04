/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const getUserUniqueId = user => user?.email.toLowerCase()

const tpAssignments = args.sourceFieldValue.toolValue || []
const jiraUser = args.targetFieldValue.toolValue

if (tpAssignments.length === 0 && jiraUser === null) {
  return true
}

// We assume that the Jira user field contains the first assignment of the role in TP
const firstTpAssignmentUserId = getUserUniqueId(tpAssignments[0]?.user)
const jiraUserId = getUserUniqueId(jiraUser)

return firstTpAssignmentUserId === jiraUserId
