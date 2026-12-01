/*********************************************************************
 * © Copyright IBM Corp. 2024
 *********************************************************************/
const comparisonModes = {
  OneToOne: 'OneToOne', // we need source entity to only contain one team assigned and it should have same name as target entity
  Contains: 'Contains' // it's enough for us that source entity contain team assignment for team with same name as target value
}

// change if necessary
const compareMode = comparisonModes.Contains

const tpApiV2 = context.getService('targetprocess/api/v2')

const sourceAssignedTeams = args.sourceFieldValue.toolValue
const sourceAssignmentsArray = Array.isArray(sourceAssignedTeams) ? sourceAssignedTeams : undefined
const targetTeamName = args.targetFieldValue.toolStringValue

if (targetTeamName === null) {
  const valid = sourceAssignmentsArray === undefined || sourceAssignmentsArray.length === 0
  console.log(
    `[Valid: ${valid}] Target team name does not exists, source value: ${args.sourceFieldValue.toolStringValue}`
  )
  return valid
}

if (sourceAssignedTeams === undefined || sourceAssignmentsArray.length === 0) {
  console.log(`[Valid: false] Target team name exists, but source value doesn't.`)
  return false
}

if (compareMode === comparisonModes.OneToOne && sourceAssignedTeams.length > 1) {
  console.log(`[Valid: false] Multiple source team assignments for comparison mode: OneToOne`)
  return false
}

const result = await tpApiV2.queryAsync('TeamAssignment', {
  select: `{id}`,
  where: `(id in ${JSON.stringify(sourceAssignmentsArray.map(x => x.id))} and team.name = '${targetTeamName}')`
})

if (result.length === 1) {
  return true
}

console.log(`[Valid: false] Entity not assigned to team with name: ${targetTeamName}`)
return false
