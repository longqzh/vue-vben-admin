import type { BasicUserInfo } from '@vben-core/typings';

/** User information */
interface UserInfo extends BasicUserInfo {
  /**
   * User description
   */
  desc: string;
  /**
   * Home page path
   */
  homePath: string;

  /**
   * access token
   */
  token: string;
}

export type { UserInfo };
