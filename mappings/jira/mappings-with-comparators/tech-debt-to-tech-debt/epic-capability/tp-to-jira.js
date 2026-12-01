/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
console.log(args.value.changed)

if (args.value.changed) {
  return {
    kind: 'Value',
    value: ['Yes']
  }
} else {
  return {
    kind: 'Value',
    value: ['No']
  }
}
