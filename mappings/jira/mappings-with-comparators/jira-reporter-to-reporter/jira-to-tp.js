/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
if (args.value.changed) {
  return {
    kind: 'Value',
    value: args.value.changed.displayName || null
  }
} else {
  return {
    kind: 'Value',
    value: null
  }
}
