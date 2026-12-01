/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const cv = args.value.changed
if (cv && cv.length) {
  return {
    kind: 'Value',
    value: cv.map(v => v.name).join(', ')
  }
} else {
  return {
    kind: 'Value',
    value: ''
  }
}
