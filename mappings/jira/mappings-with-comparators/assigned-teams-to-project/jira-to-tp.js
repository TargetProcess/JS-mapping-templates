/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const prevousValue = args.sourceField.meta
const curentValue = args.value.changed
const workSharing = context.getService('workSharing/v2')
const apiV2 = context.getService('targetprocess/api/v2')
const tpApi = workSharing.getProxy(args.targetTool)

if (curentValue) {
  let tpTeam = curentValue.name
  let [team] = await apiV2.queryAsync('Teams', {
    select: '{id,name}',
    where: `name == "${tpTeam.trim()}"`
  })

  console.log(team)

  if (!team) {
    console.warn(`Can't find following teams: ${tpTeam}`)
    console.log(`Creating new team...`)
    team = await tpApi.postAsync('api/v1/Team?format=json', {
      body: {
        Name: tpTeam
      }
    })
  }

  return {
    kind: 'Value',
    value: [{ id: team.id || team.Id }]
  }
}
