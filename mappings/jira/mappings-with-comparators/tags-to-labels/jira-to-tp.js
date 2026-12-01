/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const cv = args.value.changed
return {
  kind: 'Value',
  value: cv.map(v => v.replace(/\u02CD/g, ' ')).join(', ')
}
