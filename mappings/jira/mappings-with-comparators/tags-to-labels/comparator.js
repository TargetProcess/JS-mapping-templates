/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
function normalizeTag(value) {
  return value.trim().toLowerCase()
}

function normalizeTagArray(value) {
  if (Array.isArray(value)) {
    return value.map(normalizeTag)
  }
  if (typeof value === 'string' && value) {
    return value.split(',').map(tag => normalizeTag(tag))
  }
  return []
}

const sourceArray = normalizeTagArray(args.sourceFieldValue.toolValue)
// For Jira labels we have to replace \u02CD unicode symbol with space according to the custom mapping
const targetArray = normalizeTagArray(args.targetFieldValue.toolValue).map(v => v.replace(/\u02CD/g, ' '))

return sourceArray.length === targetArray.length && sourceArray.every(sv => targetArray.includes(sv))
