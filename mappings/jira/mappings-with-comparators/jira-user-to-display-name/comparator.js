/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
// Compile Jira user display name from user data model
const jiraUserDisplayName = args.targetFieldValue.toolValue
  ? `${args.targetFieldValue.toolValue.firstName} ${args.targetFieldValue.toolValue.lastName}`.trim().toLowerCase()
  : null
// TP custom field contains user display name from Jira
const tpCustomFieldValue = args.sourceFieldValue.toolValue ? args.sourceFieldValue.toolStringValue.toLowerCase() : null

return jiraUserDisplayName === tpCustomFieldValue
