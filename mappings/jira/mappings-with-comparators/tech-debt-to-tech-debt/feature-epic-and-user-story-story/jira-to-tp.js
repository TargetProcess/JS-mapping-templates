/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
if (args.value.changed !== null && args.value.changed.includes('Yes')) {
  return {
    kind: 'Value',
    value: true
  }
}
return {
  kind: 'Value',
  value: false
}
