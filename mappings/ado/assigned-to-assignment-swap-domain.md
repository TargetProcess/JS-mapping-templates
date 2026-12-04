#### ADO > ATP

```js
const {
  targetField,
  sourceEntity,
  targetEntity,
  sourceTool,
  targetTool,
  value: { changed: adoUser },
} = args;
const apiV2 = context.getService("targetprocess/api/v2");
const { meta: fieldMeta } = targetField;

const roleId = Object(fieldMeta)?.attributes?.roleId;

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

try {
  if (!roleId) {
    throw new Error(
      `RoleId is not defined in meta: ${JSON.stringify(fieldMeta)}`,
    );
  }

  if (!adoUser) {
    return {
      kind: "Value",
      value: [],
    };
  }

  const { displayName = "", uniqueName } = adoUser;

  if (!isValidEmail(uniqueName)) {
    throw new Error(`Invalid email format: ${uniqueName}`);
  }

  const email = uniqueName
    .toLowerCase()
    .replace("@old-domain.example", "@new-domain.example");
  const [firstName, lastName = ""] = displayName.split(" ");
  return {
    kind: "Value",
    value: [
      {
        user: { email, firstName, lastName, login: email },
        role: { id: roleId },
      },
    ],
  };
} catch (e) {
  return Promise.reject(
    new Error(`ERROR IN JS MAPPING: ${e.message || e.body}`),
  );
}
```

#### ATP > ADO

```js
const [atpUser] = args.value.changed || [];

const getFieldModification = (value = null) => {
  return {
    kind: "Update",
    fieldModifications: [
      {
        fieldDef: {
          id: "System.AssignedTo",
          meta: {
            kind: "FieldMeta",
          },
        },
        value,
      },
    ],
  };
};

if (!atpUser) return getFieldModification();

const {
  user: { email },
} = atpUser;
return getFieldModification(
  email.toLowerCase().replace("@new-domain.example", "@old-domain.example"),
);
```
