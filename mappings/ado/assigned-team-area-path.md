### TP > ADO

```js
const workSharing = context.getService("workSharing/v2");
const tpApiV2 = context.getService("targetprocess/api/v2");
const targetTool = args.targetTool;
const adoApi = workSharing.getProxy(targetTool);
const sourceArtefact = args.sourceEntity;
const targetArtefact = args.targetEntity;

const updateAreaPathFeildsinTp = async (entity, areaPath, fieldName) => {
  const tpApi = workSharing.getProxy(args.sourceTool);
  await tpApi
    .postAsync(`api/v1/${entity.entityType}/${entity.sourceId}`, {
      body: {
        [fieldName]: areaPath,
      },
    })
    .catch((e) => {
      console.log(e);
      return undefined;
    });
};

const getSourceEntity = async (tpEntity) => {
  return await tpApiV2
    .getByIdAsync(tpEntity.entityType, Number(tpEntity.sourceId), {
      select: `{
        portfolio:Project.Name,
        art:AgileReleaseTrain.Name,
        team:AssignedTeams.Select(Team.Name).first()}`
    })
    .then((data) => {
      return { portfolio: data?.portfolio, art: data?.art, team: data?.team };
    })
    .catch((e) => {
      console.error(e);
      return undefined;
    });
};

const getTargetEntity = async (entity) => {
  return await adoApi
    .getAsync(`_apis/wit/workitems/${entity.sourceId}?api-version=6.0`)
    .catch((e) => {
      console.log(e);
      return undefined;
    });
};

const getRoot = (adoEntity) => {
  return adoEntity?.fields["System.TeamProject"];
};

const getAreaPath = async (root, area) => {
  const res = await adoApi
    .getAsync(
      `${root}/_apis/wit/classificationnodes/areas/${area}?api-version=6.0`
    )
    .then((data) => {
      if (data) {
        return true;
      } else return false;
    })
    .catch((e) => {
      console.warn("Failed to get Area Path: ", e);
      return false;
    });
  return res;
};

const adoEntity = await getTargetEntity(targetArtefact);
const rootNode = getRoot(adoEntity);

if (!rootNode) {
  console.error(`Faield to get root node`);
  return undefined;
}

const { portfolio, art, team } = (await getSourceEntity(sourceArtefact)) || {};

const generateAreaPath = (...nodes) => {
  const adoNodes = [];
  for (let i in nodes) {
    if (nodes[i] !== undefined) {
      adoNodes.push(nodes[i]);
    } else break;
  }
  return adoNodes;
};

const validatePath = async (root, adoNodes = []) => {
  if (adoNodes.length) {
    const areaPath = `${root}\\${adoNodes.join("\\")}`;
    const isAreaPath = await getAreaPath(root, adoNodes.join("\\"));
    if (isAreaPath) {
      return areaPath;
    } else {
      console.warn(`Area Path "${areaPath}" doesn't exit in ADO`);
      return await validatePath(root, adoNodes.slice(0, -1));
    }
  } else {
    return root;
  }
};

if (portfolio || art) {
    if (!art) {
       console.warn(`ART is not specified for the entity. "${JSON.stringify(sourceArtefact)}"`);
    }

    if (art && !team) {
        console.warn(`Team is not specified for the entity. "${JSON.stringify(sourceArtefact)}"`);
    }

  const areaPathNodes = generateAreaPath(portfolio, art, team);
  const area = await validatePath(rootNode, areaPathNodes);

  return {
    kind: "Value",
    value: area,
  };
  
} else {
  return {
    kind: "Value",
    value: rootNode,
  };
}

```

### ADO > TP

```js
const areaPath = args.value.changed;
const apiV2 = context.getService("targetprocess/api/v2");
const workSharing = context.getService("workSharing/v2");
const tpApi = workSharing.getProxy(args.targetTool);
const [root, portfolio, art, team] = areaPath ? areaPath.split("\\") : [];
let tpTeam = null;
const CREATE_MISSING_TEAM = true;
const fieldId = args.targetField.id;

const getTeambyName = async (name) => {
  const [art] = await apiV2
    .queryAsync("TEAM", {
      select: `{id:id}`,
      where: `name=="${name}"`,
    })
    .catch((e) => {
      console.log(e);
      return undefined;
    });
  return art;
};

const createTeam = async (name) => {
  return tpApi
    .postAsync("api/v1/Team?format=json", {
      body: {
        Name: name,
      },
    })
    .then((data) => {
      return data ? { id: data.Id } : null;
    })
    .catch((e) => {
      console.log(e);
      return undefined;
    });
};

if (team) {

tpTeam = await getTeambyName(team);

if (!tpTeam) {
  console.warn(`Failed to find ART "${team}" in Targetprocess`);
  if (CREATE_MISSING_TEAM){
  console.warn(`Creating new ART... ==> "${team}"`);
    tpTeam = await createTeam(team)
  }  
}

return {
  kind: "Value",
  value: team && tpTeam ? [tpTeam] : [],
};
} else {
  return {
    kind:'Value',
    value:[]
  }
}
```

---

## Variant with the Solution Train level

Use this variant when the Area Path has the Solution Train as the first node under the root: `ROOT\Solution Train\ART\Team`. The Solution Train is read from `AgileReleaseTrain.SolutionTrain.Name`, or from the first Assigned Team in the second script. The scripts above use the Project instead.

### ADO > TP

ADO PATH: ROOT/Node1/Node2/Team

```js
const areaPath = args.value.changed
const apiV2 = context.getService('targetprocess/api/v2')
const workSharing = context.getService('workSharing/v2')
const tpApi = workSharing.getProxy(args.targetTool)
const [root, solution, art, team] = areaPath ? areaPath.split('\\') : []
let tpTeam = null
const CREATE_MISSING_TEAM = false
const fieldId = args.targetField.id

const getTeambyName = async name => {
  const [art] = await apiV2
    .queryAsync('TEAM', {
      select: `{id:id}`,
      where: `name=="${name}"`
    })
    .catch(e => {
      console.log(e)
      return undefined
    })
  return art
}

const createTeam = async name => {
  return tpApi
    .postAsync('api/v1/Team?format=json', {
      body: {
        Name: name
      }
    })
    .then(data => {
      return data ? { id: data.Id } : null
    })
    .catch(e => {
      console.log(e)
      return undefined
    })
}

tpTeam = await getTeambyName(team)

if (!tpTeam) {
  console.warn(`Failed to find Team "${team}" in Targetprocess`)
  if (CREATE_MISSING_TEAM) {
    console.warn(`Creating new Team... ==> "${team}"`)
    tpTeam = await createTeam(team)
  }
}

return {
  kind: 'Value',
  value: team && tpTeam ? [tpTeam] : []
}
```

### TP > ADO

Mapping if ART has reference to an entity e.g Feature.

```js
const workSharing = context.getService('workSharing/v2')
const tpApiV2 = context.getService('targetprocess/api/v2')
const targetTool = args.targetTool
const adoApi = workSharing.getProxy(targetTool)
const sourceArtefact = args.sourceEntity
const targetArtefact = args.targetEntity

const updateAreaPathFeildsinTp = async (entity, areaPath, fieldName) => {
  const tpApi = workSharing.getProxy(args.sourceTool)
  await tpApi
    .postAsync(`api/v1/${entity.entityType}/${entity.sourceId}`, {
      body: {
        [fieldName]: areaPath
      }
    })
    .catch(e => {
      console.log(e)
      return undefined
    })
}

const getSourceEntity = async tpEntity => {
  return await tpApiV2
    .getByIdAsync(tpEntity.entityType, Number(tpEntity.sourceId), {
      select: `{
        solution:AgileReleaseTrain.SolutionTrain.Name,
        art:AgileReleaseTrain.Name,
        team:AssignedTeams.Select(Team.Name).first()}`
    })
    .then(data => {
      return { solution: data?.solution, art: data?.art, team: data?.team }
    })
    .catch(e => {
      console.error(e)
      return undefined
    })
}

const getTargetEntity = async entity => {
  return await adoApi.getAsync(`_apis/wit/workitems/${entity.sourceId}?api-version=6.0`).catch(e => {
    console.log(e)
    return undefined
  })
}

const getRoot = adoEntity => {
  return adoEntity?.fields['System.TeamProject']
}

const getAreaPath = async (root, area) => {
  const res = await adoApi
    .getAsync(`${root}/_apis/wit/classificationnodes/areas/${area}?api-version=6.0`)
    .then(data => {
      if (data) {
        return true
      } else return false
    })
    .catch(e => {
      console.warn('Failed to get Area Path: ', e)
      return false
    })
  return res
}

const adoEntity = await getTargetEntity(targetArtefact)
const rootNode = getRoot(adoEntity)

if (!rootNode) {
  console.error(`Faield to get root node`)
  return undefined
}

const { solution, art, team } = (await getSourceEntity(sourceArtefact)) || {}

const generateAreaPath = (...nodes) => {
  const adoNodes = []
  for (let i in nodes) {
    if (nodes[i] !== undefined) {
      adoNodes.push(nodes[i])
    } else break
  }
  return adoNodes
}

const validatePath = async (root, adoNodes = []) => {
  if (adoNodes.length) {
    const areaPath = `${root}\\${adoNodes.join('\\')}`
    const isAreaPath = await getAreaPath(root, adoNodes.join('\\'))
    if (isAreaPath) {
      return areaPath
    } else {
      console.warn(`Area Path "${areaPath}" doesn't exit in ADO`)
      return await validatePath(root, adoNodes.slice(0, -1))
    }
  } else {
    return root
  }
}

if (solution && art) {
  const areaPathNodes = generateAreaPath(solution, art, team)
  const area = await validatePath(rootNode, areaPathNodes)

  return {
    kind: 'Value',
    value: area
  }
} else {
  if (art && !solution) {
    console.warn(
      `Solution Train is not sepcified for the ART "${art}" the root path is going to be assigned "${rootNode}"`
    )
  }
  if (!art && team) {
    console.warn(`ART is not specified for the entity. "${JSON.stringify(sourceArtefact)}"`)
  }
  return {
    kind: 'Value',
    value: rootNode
  }
}
```

### TP > ADO

### Take ART and Solution Train from Assigned team e.g for UserStory:

```js
const workSharing = context.getService('workSharing/v2')
const tpApiV2 = context.getService('targetprocess/api/v2')
const targetTool = args.targetTool
const adoApi = workSharing.getProxy(targetTool)
const sourceArtefact = args.sourceEntity
const targetArtefact = args.targetEntity

const updateAreaPathFeildsinTp = async (entity, areaPath, fieldName) => {
  const tpApi = workSharing.getProxy(args.sourceTool)
  await tpApi
    .postAsync(`api/v1/${entity.entityType}/${entity.sourceId}`, {
      body: {
        [fieldName]: areaPath
      }
    })
    .catch(e => {
      console.log(e)
      return undefined
    })
}

const getSourceEntity = async tpEntity => {
  return await tpApiV2
    .getByIdAsync(tpEntity.entityType, Number(tpEntity.sourceId), {
      select: `{
        solution:AssignedTeams.Select(Team.AgileReleaseTrain.SolutionTrain.Name).first(),
        art:AssignedTeams.Select(Team.AgileReleaseTrain.Name).first(),
        team:AssignedTeams.Select(Team.Name).first()}`
    })
    .then(data => {
      return { solution: data?.solution, art: data?.art, team: data?.team }
    })
    .catch(e => {
      console.error(e)
      return undefined
    })
}

const getTargetEntity = async entity => {
  return await adoApi.getAsync(`_apis/wit/workitems/${entity.sourceId}?api-version=6.0`).catch(e => {
    console.log(e)
    return undefined
  })
}

const getRoot = adoEntity => {
  return adoEntity?.fields['System.TeamProject']
}

const getAreaPath = async (root, area) => {
  const res = await adoApi
    .getAsync(`${root}/_apis/wit/classificationnodes/areas/${area}?api-version=6.0`)
    .then(data => {
      if (data) {
        return true
      } else return false
    })
    .catch(e => {
      console.warn('Failed to get Area Path: ', e)
      return false
    })
  return res
}

const adoEntity = await getTargetEntity(targetArtefact)
const rootNode = getRoot(adoEntity)

if (!rootNode) {
  console.error(`Faield to get root node`)
  return undefined
}

const { solution, art, team } = (await getSourceEntity(sourceArtefact)) || {}

const generateAreaPath = (...nodes) => {
  const adoNodes = []
  for (let i in nodes) {
    if (nodes[i] !== undefined) {
      adoNodes.push(nodes[i])
    } else break
  }
  return adoNodes
}

const validatePath = async (root, adoNodes = []) => {
  if (adoNodes.length) {
    const areaPath = `${root}\\${adoNodes.join('\\')}`
    const isAreaPath = await getAreaPath(root, adoNodes.join('\\'))
    if (isAreaPath) {
      return areaPath
    } else {
      console.warn(`Area Path "${areaPath}" doesn't exit in ADO`)
      return await validatePath(root, adoNodes.slice(0, -1))
    }
  } else {
    return root
  }
}

if (solution && art) {
  const areaPathNodes = generateAreaPath(solution, art, team)
  const area = await validatePath(rootNode, areaPathNodes)

  return {
    kind: 'Value',
    value: area
  }
} else {
  if (art && !solution) {
    console.warn(
      `Solution Train is not sepcified for the ART "${art}" the root path is going to be assigned "${rootNode}"`
    )
  }
  if (!art && team) {
    console.warn(`ART is not specified for the entity. "${JSON.stringify(sourceArtefact)}"`)
  }
  return {
    kind: 'Value',
    value: rootNode
  }
}
```
