/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const sourceBoolean = args.sourceFieldValue.toolValue === true
const targetFieldValue = args.targetFieldValue.toolValue
const targetString = targetFieldValue ? targetFieldValue[0] : ''
return (targetString?.toLowerCase() === 'yes') === sourceBoolean
