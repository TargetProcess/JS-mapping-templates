<!--
/*********************************************************************
 * © Copyright IBM Corp. 2026
 *********************************************************************/
-->

# Comparator: GitHub ID -> Targetprocess URL custom field

Comparator for the mapping [mapping](./mapping.md). It builds the expected link and label from the GitHub `ID` and compares both with the value of the Targetprocess URL field.

The comparator does not depend on which side of the mapping is the source: the GitHub value is a string, the Targetprocess value is an object with `label` and `url`.

```js
const GITHUB_URL = 'https://github.com'

const toUrlValue = id => {
  const segments = id.split('/')
  return { label: `${segments[1]}#${segments[3]}`, url: `${GITHUB_URL}/${id}` }
}

const values = [args.sourceFieldValue.toolValue, args.targetFieldValue.toolValue]
const githubId = values.find(v => typeof v === 'string')
const tpUrl = values.find(v => v && typeof v === 'object')

// Both sides are empty. We may treat this as equal.
if (!githubId) return !tpUrl
// The GitHub side is filled and the Targetprocess side is empty. We may treat this as non-equal.
if (!tpUrl) return false

const expected = toUrlValue(githubId)
return tpUrl.url === expected.url && tpUrl.label === expected.label
```
