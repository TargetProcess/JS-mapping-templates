/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const sourceString = args.sourceFieldValue.toolValue ?? ''
const target = args.targetFieldValue.toolValue

const targetArray = Array.isArray(target) ? target : []

return (
  sourceString
    .split(',')
    .map(x => x.trim())
    .sort()
    .join(',') ===
  targetArray
    .map(x => x.name.trim())
    .sort()
    .join(',')
)
