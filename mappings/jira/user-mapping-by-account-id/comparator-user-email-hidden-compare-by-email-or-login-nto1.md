const tpAssignments = args.sourceFieldValue.toolValue || []; // [{ role: { id: '1' }, user: { sourceId: '52', email: 'john.smith@non-existing.com', firstName: 'john', lastName: 'smith', login: 'john.smith' } } ]
const jiraUser = args.targetFieldValue.toolValue; // {sourceId: 'jira-account-id', email: 'john.smith@non-existing.com'} // Email can be absent due to jira account setup

// Both sides are unassigned. We treat this as equal.
if (tpAssignments.length === 0 && !jiraUser) { return true; }
// Only one of sided unassigned. We treat this as non-equal.
if (tpAssignments.length === 0 || !jiraUser) { return false; }

// If more than 1 assignments on TP side we treat it as a conflict
if (tpAssignments.length > 1) { return false; }

const tpUser = tpAssignments[0].user;

return tpUser.email === jiraUser.email || tpUser.login === jiraUser.sourceId;
