/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const source = args.sourceFieldValue.toolValue
const target = args.targetFieldValue.toolValue

return (target?.toLowerCase() === 'yes') === source
