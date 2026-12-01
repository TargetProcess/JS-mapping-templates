const tpUser = args.sourceFieldValue.toolValue; // {login: 'john.smith', email: 'john.smith@non-existing.com'}
const jiraUser = args.targetFieldValue.toolValue; // {sourceId: 'jira-account-id', email: 'john.smith@non-existing.com'} // Email can be absent due to jira account setup

// We may encounter situations when field in either TP or Jira is unassigned.
// Both sides are unassigned. We may treat this as equal.
if (!tpUser && !jiraUser) { return true; }
// Only one of sided unassigned. We may treat this as non-equal.
if (!tpUser || !jiraUser) { return false; }

return tpUser.email === jiraUser.email || tpUser.login === jiraUser.sourceId;
