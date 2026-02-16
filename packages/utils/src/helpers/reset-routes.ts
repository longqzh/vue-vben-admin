import type { Router, RouteRecordName, RouteRecordRaw } from 'vue-router';

import { traverseTreeValues } from '@vben-core/shared/utils';

/**
 * Reset all routes, except those specified in the whitelist
 */
export function resetStaticRoutes(router: Router, routes: RouteRecordRaw[]) {
  // Get the name of all nodes of static routes including child nodes, and exclude routes without the name field
  const staticRouteNames = traverseTreeValues<
    RouteRecordRaw,
    RouteRecordName | undefined
  >(routes, (route) => {
    // These routes need to specify the name field to prevent routes without the name field from not being deleted during route reset
    if (!route.name) {
      console.warn(
        `The route with the path ${route.path} needs to have the field name specified.`,
      );
    }
    return route.name;
  });

  const { getRoutes, hasRoute, removeRoute } = router;
  const allRoutes = getRoutes();
  allRoutes.forEach(({ name }) => {
    // Only delete routes that exist in the route table and are not in the whitelist
    if (name && !staticRouteNames.includes(name) && hasRoute(name)) {
      removeRoute(name);
    }
  });
}
