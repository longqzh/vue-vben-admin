import { acceptHMRUpdate, defineStore } from 'pinia';

interface BasicUserInfo {
  [key: string]: any;
  /**
   * Avatar
   */
  avatar: string;
  /**
   * User display name
   */
  realName: string;
  /**
   * User roles
   */
  roles?: string[];
  /**
   * User id
   */
  userId: string;
  /**
   * Username
   */
  username: string;
}

interface AccessState {
  /**
   * User information
   */
  userInfo: BasicUserInfo | null;
  /**
   * User roles
   */
  userRoles: string[];
}

/**
 * User information management store
 */
export const useUserStore = defineStore('core-user', {
  actions: {
    setUserInfo(userInfo: BasicUserInfo | null) {
      // Set user information
      this.userInfo = userInfo;
      // Set role information
      const roles = userInfo?.roles ?? [];
      this.setUserRoles(roles);
    },
    setUserRoles(roles: string[]) {
      this.userRoles = roles;
    },
  },
  state: (): AccessState => ({
    userInfo: null,
    userRoles: [],
  }),
});

// Solve hot update issue
const hot = import.meta.hot;
if (hot) {
  hot.accept(acceptHMRUpdate(useUserStore, hot));
}
