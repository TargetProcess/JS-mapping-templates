/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
console.log(args.value.changed)
return args.value.changed === 'Yes' ? { kind: 'Value', value: true } : { kind: 'Value', value: false }
