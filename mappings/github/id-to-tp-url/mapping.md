<!--
/*********************************************************************
 * © Copyright IBM Corp. 2026
 *********************************************************************/
-->

# GitHub ID -> Targetprocess URL custom field

Use this mapping to show the GitHub issue as a link in a Targetprocess custom field of the URL type. The link text is `<repo>#<number>`, and the link opens the issue on github.com.

Setup:

- Source field: the `ID` field of the GitHub issue type. Its value is `{owner}/{repo}/issues/{number}/`, for example `octocat/Hello-World/issues/42/`.
- Target field: a custom field of the URL type of the Targetprocess entity type.
- Direction: GitHub to Targetprocess only. The `ID` field is read-only, so the mapping editor selects this direction.
- The script relies on this format of the value: the repository is the second segment and the issue number is the fourth one.

Comparator for the sync report: [comparator](./comparator.md).

Mapping from GitHub to Targetprocess:

```js
const GITHUB_URL = 'https://github.com'
const originalId = args.value.changed
const segments = originalId.split('/')
const url = {
  label: `${segments[1]}#${segments[3]}`,
  url: `${GITHUB_URL}/${originalId}`
}

return {
  kind: 'Value',
  value: url
}
```

No mapping from Targetprocess to GitHub.
