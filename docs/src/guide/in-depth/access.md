---
outline: deep
---

# Access Control

The framework has three built-in access control methods:

- Determining whether menus or buttons are accessible based on user roles.
- Determining whether menus or buttons are accessible through interfaces.
- Hybrid mode: Using both frontend and backend access control simultaneously.

## Frontend Access Control

**Implementation Principle**: The permissions for routes are hardcoded on the frontend, specifying which roles can view which routes. Only common routes are initialized initially; routes requiring permissions are not added to the route table. After login or obtaining user roles through other means, the role is used to traverse the route table, obtain the routes that the role can access, generate the route table, and then add it to the route instance via `router.addRoute` to achieve permission filtering.

**Disadvantages**: Permissions are relatively inflexible. If the backend changes roles, the frontend also needs to be modified. Suitable for systems with relatively fixed roles.

### Steps

- Ensure the current mode is frontend access control mode.

Adjust the `preferences.ts` file in the corresponding application directory to ensure `accessMode='frontend'`.

```ts
import { defineOverridesPreferences } from '@vben/preferences';

export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    // Default value, can be omitted
    accessMode: 'frontend',
  },
});
```

- Configure route permissions.

**If not configured, default is visible.**

```ts {3}
 {
    meta: {
      authority: ['super'],
    },
},
```

- Ensure the roles returned by the interface match the permissions in the route table.

Check `src/store/auth` in the application, find the following code:

```ts
// Set login user info, ensure userInfo.roles is an array and contains permissions from the route table
// Example: userInfo.roles=['super', 'admin']
authStore.setUserInfo(userInfo);
```

At this point, configuration is complete. You need to ensure that after login, the roles returned by the interface match the permissions in the route table; otherwise, access will be denied.

### Menu Visible but Access Forbidden

Sometimes, we need the menu to be visible but access to be forbidden. This can be achieved by setting `menuVisibleWithForbidden` to `true`. In this case, the menu is visible, but access is forbidden, and it will redirect to a 403 page.

```ts
{
    meta: {
      menuVisibleWithForbidden: true,
    },
},
```

## Backend Access Control

**Implementation Principle**: This is achieved by dynamically generating the route table through an interface, following a certain data structure for the return. The frontend processes this data into a recognizable structure as needed and then adds it to the route instance via `router.addRoute` to achieve dynamic permission generation.

**Disadvantages**: The backend needs to provide a data structure that conforms to the specification, and the frontend needs to process the data structure. Suitable for systems with relatively complex permissions.

### Steps

- Ensure the current mode is backend access control mode.

Adjust the `preferences.ts` file in the corresponding application directory to ensure `accessMode='backend'`.

```ts
import { defineOverridesPreferences } from '@vben/preferences';

export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    accessMode: 'backend',
  },
});
```

- Ensure the menu data structure returned by the interface is correct.

Check `src/router/access.ts` in the application, find the following code:

```ts {5}
async function generateAccess(options: GenerateMenuAndRoutesOptions) {
  return await generateAccessible(preferences.app.accessMode, {
    fetchMenuListAsync: async () => {
      // This interface returns menu data from the backend
      return await getAllMenus();
    },
  });
}
```

- Interface returns menu data; see comments for explanation.

::: details Example of interface returned menu data

```ts
const dashboardMenus = [
  {
    meta: {
      order: -1,
      title: 'page.dashboard.title',
    },
    name: 'Dashboard',
    path: '/',
    redirect: '/analytics',
    children: [
      {
        name: 'Analytics',
        path: '/analytics',
        // This is the page path, remove views/ and .vue
        component: '/dashboard/analytics/index',
        meta: {
          affixTab: true,
          title: 'page.dashboard.analytics',
        },
      },
      {
        name: 'Workspace',
        path: '/workspace',
        component: '/dashboard/workspace/index',
        meta: {
          title: 'page.dashboard.workspace',
        },
      },
    ],
  },
  {
    name: 'Test',
    path: '/test',
    component: '/test/index',
    meta: {
      title: 'page.test',
      // For special pages that don't need the basic layout (page header and sidebar), set noBasicLayout to true
      noBasicLayout: true,
    },
  },
];
```

:::

At this point, configuration is complete. You need to ensure that after login, the menu format returned by the interface is correct; otherwise, access will be denied.

## Hybrid Access Control

**Implementation Principle**: Hybrid mode combines both frontend access control and backend access control. The system processes frontend fixed route permissions and backend dynamic menu data in parallel, eventually merging the two parts of the routes to provide a more flexible access control solution.

**Advantages**: Combines the performance advantages of frontend control with the flexibility of backend control, suitable for permission management in complex business scenarios.

### Steps

- Ensure the current mode is hybrid access control mode.

Adjust the `preferences.ts` file in the corresponding application directory to ensure `accessMode='mixed'`.

```ts
import { defineOverridesPreferences } from '@vben/preferences';

export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    accessMode: 'mixed',
  },
});
```

- Configure frontend route permissions.

Same as the route permission configuration method in [Frontend Access Control](#frontend-access-control) mode.

- Configure backend menu interface.

Same as the interface configuration method in [Backend Access Control](#backend-access-control) mode.

- Ensure roles and permissions match.

Need to satisfy both frontend route permission configuration and backend menu data return requirements, ensuring that user roles match the permission configurations of both modes.

At this point, configuration is complete. Hybrid mode will automatically merge frontend and backend routes, providing complete access control functionality.

## Button-Level Fine-Grained Control

In some cases, we need fine-grained control over buttons. We can use interfaces or roles to control the display of buttons.

### Permission Codes

Permission codes are returned by the interface. The logic for determining whether a button is displayed based on permission codes is in `src/store/auth`:

```ts
const [fetchUserInfoResult, accessCodes] = await Promise.all([
  fetchUserInfo(),
  getAccessCodes(),
]);

userInfo = fetchUserInfoResult;
authStore.setUserInfo(userInfo);
accessStore.setAccessCodes(accessCodes);
```

Find the interface corresponding to `getAccessCodes`, which can be adjusted according to business logic.

The data structure returned by permission codes is a string array, e.g., `['AC_100100', 'AC_100110', 'AC_100120', 'AC_100010']`.

With permission codes, you can use the `AccessControl` component and API provided by `@vben/access` to control the display and hiding of buttons.

#### Component Method

```vue
<script lang="ts" setup>
import { AccessControl, useAccess } from '@vben/access';

const { accessMode, hasAccessByCodes } = useAccess();
</script>

<template>
  <!-- Need to specify type="code" -->
  <AccessControl :codes="['AC_100100']" type="code">
    <Button> Visible to Super Account ["AC_1000001"] </Button>
  </AccessControl>
  <AccessControl :codes="['AC_100030']" type="code">
    <Button> Visible to Admin Account ["AC_100010"] </Button>
  </AccessControl>
  <AccessControl :codes="['AC_1000001']" type="code">
    <Button> Visible to User Account ["AC_1000001"] </Button>
  </AccessControl>
  <AccessControl :codes="['AC_100100', 'AC_100010']" type="code">
    <Button> Visible to Super & Admin Accounts ["AC_100100","AC_1000001"] </Button>
  </AccessControl>
</template>
```

#### API Method

```vue
<script lang="ts" setup>
import { AccessControl, useAccess } from '@vben/access';

const { hasAccessByCodes } = useAccess();
</script>

<template>
  <Button v-if="hasAccessByCodes(['AC_100100'])">
    Visible to Super Account ["AC_1000001"]
  </Button>
  <Button v-if="hasAccessByCodes(['AC_100030'])">
    Visible to Admin Account ["AC_100010"]
  </Button>
  <Button v-if="hasAccessByCodes(['AC_1000001'])">
    Visible to User Account ["AC_1000001"]
  </Button>
  <Button v-if="hasAccessByCodes(['AC_100100', 'AC_1000001'])">
    Visible to Super & Admin Accounts ["AC_100100","AC_1000001"]
  </Button>
</template>
```

#### Directive Method

> The directive supports binding single or multiple permission codes. For a single code, you can directly pass a string or an array containing one permission code. For multiple codes, pass an array.

```vue
<template>
  <Button class="mr-4" v-access:code="'AC_100100'">
    Visible to Super Account 'AC_100100'
  </Button>
  <Button class="mr-4" v-access:code="['AC_100030']">
    Visible to Admin Account ["AC_100010"]
  </Button>
  <Button class="mr-4" v-access:code="['AC_1000001']">
    Visible to User Account ["AC_1000001"]
  </Button>
  <Button class="mr-4" v-access:code="['AC_100100', 'AC_1000001']">
    Visible to Super & Admin Accounts ["AC_100100","AC_1000001"]
  </Button>
</template>
```

### Roles

The role-based judgment method does not require permission codes returned by the interface; it directly determines whether a button is displayed based on the role.

#### Component Method

```vue
<script lang="ts" setup>
import { AccessControl } from '@vben/access';
</script>

<template>
  <AccessControl :codes="['super']">
    <Button> Visible to Super Role </Button>
  </AccessControl>
  <AccessControl :codes="['admin']">
    <Button> Visible to Admin Role </Button>
  </AccessControl>
  <AccessControl :codes="['user']">
    <Button> Visible to User Role </Button>
  </AccessControl>
  <AccessControl :codes="['super', 'admin']">
    <Button> Visible to Super & Admin Roles </Button>
  </AccessControl>
</template>
```

#### API Method

```vue
<script lang="ts" setup>
import { useAccess } from '@vben/access';

const { hasAccessByRoles } = useAccess();
</script>

<template>
  <Button v-if="hasAccessByRoles(['super'])"> Visible to Super Account </Button>
  <Button v-if="hasAccessByRoles(['admin'])"> Visible to Admin Account </Button>
  <Button v-if="hasAccessByRoles(['user'])"> Visible to User Account </Button>
  <Button v-if="hasAccessByRoles(['super', 'admin'])">
    Visible to Super & Admin Accounts
  </Button>
</template>
```

#### Directive Method

> The directive supports binding single or multiple roles. For a single role, you can directly pass a string or an array containing one role. For multiple roles that all have access, pass an array.

```vue
<template>
  <Button class="mr-4" v-access:role="'super'"> Visible to Super Role </Button>
  <Button class="mr-4" v-access:role="['super']"> Visible to Super Role </Button>
  <Button class="mr-4" v-access:role="['admin']"> Visible to Admin Role </Button>
  <Button class="mr-4" v-access:role="['user']"> Visible to User Role </Button>
  <Button class="mr-4" v-access:role="['super', 'admin']">
    Visible to Super & Admin Roles
  </Button>
</template>
```
