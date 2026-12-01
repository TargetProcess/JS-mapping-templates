/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
console.log(args.value.changed)
return args.value.changed && args.value.changed.length && args.value.changed[0] === 'Yes'
  ? { kind: 'Value', value: true }
  : { kind: 'Value', value: false }
