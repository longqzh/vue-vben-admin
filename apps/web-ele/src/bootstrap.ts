import { createApp, watchEffect } from 'vue';

import { registerAccessDirective } from '@vben/access';
import { registerLoadingDirective } from '@vben/common-ui';
import { preferences } from '@vben/preferences';
import { initStores } from '@vben/stores';
import '@vben/styles';
import '@vben/styles/ele';

import { useTitle } from '@vueuse/core';
import { ElLoading } from 'element-plus';

import { $t, setupI18n } from '#/locales';

import { initComponentAdapter } from './adapter/component';
import { initSetupVbenForm } from './adapter/form';
import App from './app.vue';
import { router } from './router';

async function bootstrap(namespace: string) {
  // Initialize component adapter
  await initComponentAdapter();

  // Initialize form component
  await initSetupVbenForm();

  // // Set default configuration for dialog
  // setDefaultModalProps({
  //   fullscreenButton: false,
  // });
  // // Set default configuration for drawer
  // setDefaultDrawerProps({
  //   zIndex: 2000,
  // });
  const app = createApp(App);

  // Register the v-loading directive provided by Element Plus
  app.directive('loading', ElLoading.directive);

  // Register v-loading and v-spinning directives provided by Vben
  registerLoadingDirective(app, {
    loading: false, // You can choose between the v-loading directive provided by Vben and the v-loading directive provided by Element Plus; false here means not registering the v-loading directive provided by Vben
    spinning: 'spinning',
  });

  // Internationalization i18n configuration
  await setupI18n(app);

  // Configure pinia store
  await initStores(app, { namespace });

  // Install permission directive
  registerAccessDirective(app);

  // Initialize tippy
  const { initTippy } = await import('@vben/common-ui/es/tippy');
  initTippy(app);

  // Configure routes and route guards
  app.use(router);

  // Configure Motion plugin
  const { MotionPlugin } = await import('@vben/plugins/motion');
  app.use(MotionPlugin);

  // Dynamically update title
  watchEffect(() => {
    if (preferences.app.dynamicTitle) {
      const routeTitle = router.currentRoute.value.meta?.title;
      const pageTitle =
        (routeTitle ? `${$t(routeTitle)} - ` : '') + preferences.app.name;
      useTitle(pageTitle);
    }
  });

  app.mount('#app');
}

export { bootstrap };
