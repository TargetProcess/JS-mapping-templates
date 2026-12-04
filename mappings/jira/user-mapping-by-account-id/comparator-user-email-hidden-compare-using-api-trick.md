// COMPARISON
const apiv2 = require('targetprocess/api/v2');
const workSharing = context.getService("workSharing/v2");
const jiraApi = workSharing.getProxy(args.targetTool.type === "Jira" ? args.targetTool : args.sourceTool); // This way we will always take an appropriate adapter.
const roleName = args.targetField.id; // "assignee"
const targetFieldId = args.targetField.id; // "assignee"
const sourceFieldId = args.sourceField.id; // "Developer"

const sourceFieldValue_tpEmail = args.sourceFieldValue.toolStringValue; // "john.smith@non-existing.com"
const targetFieldValue_jiraUserId = args.targetFieldValue.toolValue?.sourceId; // "jira-account-id" // no toolStringValue available as email jane.smith@non-existing.com is hidden

// We may encounter situations when field in either TP or Jira is unassigned.
// Both sides are unassigned. We may treat this as equal.
if (!sourceFieldValue_tpEmail && !targetFieldValue_jiraUserId) { return true; }
// Only one of sided unassigned. We may treat this as non-equal.
if (!sourceFieldValue_tpEmail || !targetFieldValue_jiraUserId) { return false; }

// Due to GDPR policy a user can restrict email visibility to one of three options: anyone / organization / him and admins only.
// With the third option chosen, emailAddress field in users fetched from API will undefined.
let issue;
try {
issue = await jiraApi.getAsync(`/rest/api/latest/issue/${args.targetEntity.sourceId}`);
} catch(error) {
throw new Error(`JS Script failed to fetch issue from Jira. ${error.message}, ${error.stack}`)
}

// But... What we can do, that may be a bug in Jira API, is that we can search for user by emailAddress,
// and even if user chose visibility setting to: him and admins only, his user object will be returned. Without emailAddress filled of course.
// Reesult in format of: Array of Objects | [ { ... "accountId": "jira-account-id", ... , "emailAddress": "", ... } ]
let jiraUserByTpUserEmail;
try {
jiraUserByTpUserEmail = await jiraApi.getAsync(`/rest/api/latest/user/search?includeInactive=false&query=${sourceFieldValue_tpEmail}`);
} catch(error) {
throw new Error(`JS Script failed to fetch user from Jira. ${error.message}, ${error.stack}`)
}

const fieldData = issue?.fields[targetFieldId];
const displayName = fieldData?.displayName; // "Jane Smith"
let email = fieldData?.emailAddress; // undefined
const accountId = fieldData?.accountId; // "jira-account-id"

if (email === undefined) {
// We can check, if id of user fetched using email address value from TP matches accountId.
// If yes, user is equal to user in TP, otherwise, it's a different user, with unknown email address.
const jiraUserId = jiraUserByTpUserEmail[0]?.accountId;

    //  We have the same user, so we can return match.
    return (accountId === jiraUserId)
        ? true
        //  Otherwise not a match.
        : false;

} else {
// We have the same email, so we can return match.
return (sourceFieldValue_tpEmail === email)
? true
// Otherwise not a match.
: false;
}
