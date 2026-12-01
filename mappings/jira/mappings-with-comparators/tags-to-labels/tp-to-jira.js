/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const tags = args.value.changed

const arrayTags = tags.split(/\s*,\s*/)

if (arrayTags.length) {
  return {
    kind: 'Value',
    value: arrayTags.map(v => v.replace(/ /g, '\u02CD'))
  }
}
