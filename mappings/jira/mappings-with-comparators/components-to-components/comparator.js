/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const source = args.sourceFieldValue.toolValue
const target = args.targetFieldValue.toolValue

const sourceArray = Array.isArray(source) ? source : []
const targetArray = Array.isArray(target) ? target : []

return (
  sourceArray.sort().join(',') ===
  targetArray
    .map(x => x.name)
    .sort()
    .join(',')
)
