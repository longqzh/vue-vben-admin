---
outline: deep
---

# Login

This document explains how to customize your application's login page and how to quickly integrate with login APIs.

## Login Page Customization

To adjust the title, description, logo, and toolbar of the login page, you can configure the `AuthPageLayout` component props.

![login](/guide/login.png)

Configure the `AuthPageLayout` props in `src/layouts/auth.vue` within your application:

```vue {2-7}
<AuthPageLayout
  :copyright="true"
  :toolbar="true"
  :toolbarList="['color', 'language', 'layout', 'theme']"
  :app-name="appName"
  :logo="logo"
  :page-description="$t('authentication.pageDesc')"
  :page-title="$t('authentication.pageTitle')"
>
</AuthPageLayout>
```

## Login Form Customization

To adjust the login form, you can configure the `AuthenticationLogin` component props in `src/views/_core/authentication/login.vue` within your application:

```vue
<AuthenticationLogin
  :loading="authStore.loginLoading"
  @submit="authStore.authLogin"
/>
```

::: details AuthenticationLogin Component Props

```ts
{
  /**
   * Path for code-based login
   */
  codeLoginPath?: string;
  /**
   * Path for forgot password
   */
  forgetPasswordPath?: string;

  /**
   * Whether the form is in a loading state
   */
  loading?: boolean;

  /**
   * Path for QR code login
   */
  qrCodeLoginPath?: string;

  /**
   * Path for registration
   */
  registerPath?: string;

  /**
   * Whether to show code login option
   */
  showCodeLogin?: boolean;
  /**
   * Whether to show forgot password link
   */
  showForgetPassword?: boolean;

  /**
   * Whether to show QR code login option
   */
  showQrcodeLogin?: boolean;

  /**
   * Whether to show register button
   */
  showRegister?: boolean;

  /**
   * Whether to show remember me option
   */
  showRememberMe?: boolean;

  /**
   * Whether to show third-party login options
   */
  showThirdPartyLogin?: boolean;

  /**
   * Subtitle of the login box
   */
  subTitle?: string;

  /**
   * Title of the login box
   */
  title?: string;

}
```

:::

::: tip Note

If these configurations do not meet your needs, you can implement your own login form and logic, or submit a `PR` to us.

:::

## API Integration Process

This section provides a quick guide on how to integrate with your own backend.

### Prerequisites

- First, the backend service used in this documentation has a unified response format:

```ts
interface HttpResponse<T = any> {
  /**
   * 0 indicates success; other values indicate failure
   * 0 means success, others means fail
   */
  code: number;
  data: T;
  message: string;
}
```

If your format differs, please refer to the [Server Interaction](../essentials/server.md) documentation to customize your `request.ts` configuration.

- Second, you need to change the local proxy address to your real backend address in your application's `vite.config.mts`:

```ts
import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    vite: {
      server: {
        proxy: {
          '/api': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api/, ''),
            // Change this to your real API address
            target: 'http://localhost:5320/api',
            ws: true,
          },
        },
      },
    },
  };
});
```

### Login API

To enable normal login functionality, your backend needs to provide at least `2-3` APIs:

- **Login API**

The API address can be modified in `src/api/core/auth` within your application. The default API address is as follows:

```ts
/**
 * Login
 */
export async function loginApi(data: AuthApi.LoginParams) {
  return requestClient.post<AuthApi.LoginResult>('/auth/login', data);
}

/** Just ensure the login API response includes the `accessToken` field */
export interface LoginResult {
  accessToken: string;
}
```

- **Get User Info API**

The API address can be modified in `src/api/core/user` within your application. The default API address is as follows:

```ts
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>('/user/info');
}

/** Just ensure the login API response includes the following fields; additional fields can be used as needed */
export interface UserInfo {
  roles: string[];
  realName: string;
}
```

- **Get Access Codes (Optional)**

This API is used to retrieve user permission codes for access control. The API address can be modified in `src/api/core/auth` within your application. The default API address is as follows:

```ts
export async function getAccessCodesApi() {
  return requestClient.get<string[]>('/auth/codes');
}
```

If you do not need this permission feature, simply modify the code to return an empty array:

```ts {2}
export async function getAccessCodesApi() {
  // Just return an empty array here
  return [];
}
```
