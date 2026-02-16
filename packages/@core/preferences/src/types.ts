import type {
  AccessModeType,
  AuthPageLayoutType,
  BreadcrumbStyleType,
  BuiltinThemeType,
  ContentCompactType,
  DeepPartial,
  LayoutHeaderMenuAlignType,
  LayoutHeaderModeType,
  LayoutType,
  LoginExpiredModeType,
  NavigationStyleType,
  PageTransitionType,
  PreferencesButtonPositionType,
  TabsStyleType,
  ThemeModeType,
} from '@vben-core/typings';

type SupportedLanguagesType = 'en-US' | 'zh-CN';

interface AppPreferences {
  /** Access mode */
  accessMode: AccessModeType;
  /** Login/register page layout */
  authPageLayout: AuthPageLayoutType;
  /** Check updates polling interval */
  checkUpdatesInterval: number;
  /** Enable gray mode */
  colorGrayMode: boolean;
  /** Enable color-weak mode */
  colorWeakMode: boolean;
  /** Enable compact mode */
  compact: boolean;
  /** Enable content compact mode */
  contentCompact: ContentCompactType;
  /** Content compact width */
  contentCompactWidth: number;
  /** Content padding */
  contentPadding: number;
  /** Content bottom padding */
  contentPaddingBottom: number;
  /** Content left padding */
  contentPaddingLeft: number;
  /** Content right padding */
  contentPaddingRight: number;
  /** Content top padding */
  contentPaddingTop: number;
  /** Application default avatar */
  defaultAvatar: string;
  /** Default home path */
  defaultHomePath: string;
  /** Enable dynamic title */
  dynamicTitle: boolean;
  /** Enable check updates */
  enableCheckUpdates: boolean;
  /** Enable preferences */
  enablePreferences: boolean;
  /**
   * Whether to enable refreshToken
   */
  enableRefreshToken: boolean;
  /**
   * Whether to enable the sticky effect of the preferences navigation bar
   */
  enableStickyPreferencesNavigationBar: boolean;
  /** Is mobile */
  isMobile: boolean;
  /** Layout type */
  layout: LayoutType;
  /** Supported languages */
  locale: SupportedLanguagesType;
  /** Login expired mode */
  loginExpiredMode: LoginExpiredModeType;
  /** Application name */
  name: string;
  /** Preferences button position */
  preferencesButtonPosition: PreferencesButtonPositionType;
  /**
   * Whether to enable watermark
   */
  watermark: boolean;
  /**
   * Watermark content
   */
  watermarkContent: string;
  /** z-index */
  zIndex: number;
}

interface BreadcrumbPreferences {
  /** Enable breadcrumb */
  enable: boolean;
  /** Hide breadcrumb when only one */
  hideOnlyOne: boolean;
  /** Show breadcrumb home icon */
  showHome: boolean;
  /** Show breadcrumb icons */
  showIcon: boolean;
  /** Breadcrumb style */
  styleType: BreadcrumbStyleType;
}

interface CopyrightPreferences {
  /** Copyright company name */
  companyName: string;
  /** Copyright company site link */
  companySiteLink: string;
  /** Copyright date */
  date: string;
  /** Enable copyright visibility */
  enable: boolean;
  /** ICP number */
  icp: string;
  /** ICP link */
  icpLink: string;
  /** Enable settings panel display */
  settingShow?: boolean;
}

interface FooterPreferences {
  /** Enable footer */
  enable: boolean;
  /** Footer fixed */
  fixed: boolean;
  /** Footer height */
  height: number;
}

interface HeaderPreferences {
  /** Enable header */
  enable: boolean;
  /** Header height */
  height: number;
  /** Header hidden (CSS hide) */
  hidden: boolean;
  /** Header menu position */
  menuAlign: LayoutHeaderMenuAlignType;
  /** Header display mode */
  mode: LayoutHeaderModeType;
}

interface LogoPreferences {
  /** Show logo */
  enable: boolean;
  /** Logo object-fit */
  fit: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  /** Logo source */
  source: string;
  /** Dark theme logo source (optional, falls back to source) */
  sourceDark?: string;
}

interface NavigationPreferences {
  /** Navigation accordion mode */
  accordion: boolean;
  /** Navigation menu split (effective only for layout=mixed-nav) */
  split: boolean;
  /** Navigation style */
  styleType: NavigationStyleType;
}

interface SidebarPreferences {
  /** Auto activate child menu on click */
  autoActivateChild: boolean;
  /** Sidebar collapsed */
  collapsed: boolean;
  /** Sidebar collapse button visible */
  collapsedButton: boolean;
  /** Show title when sidebar collapsed */
  collapsedShowTitle: boolean;
  /** Sidebar collapse width */
  collapseWidth: number;
  /** Enable sidebar */
  enable: boolean;
  /** Expand on hover */
  expandOnHover: boolean;
  /** Extra area collapsed */
  extraCollapse: boolean;
  /** Extra collapsed width */
  extraCollapsedWidth: number;
  /** Sidebar fixed button visible */
  fixedButton: boolean;
  /** Sidebar hidden (CSS) */
  hidden: boolean;
  /** Mixed sidebar width */
  mixedWidth: number;
  /** Sidebar width */
  width: number;
}

interface ShortcutKeyPreferences {
  /** Enable global shortcuts */
  enable: boolean;
  /** Enable global lock screen shortcut */
  globalLockScreen: boolean;
  /** Enable global logout shortcut */
  globalLogout: boolean;
  /** Enable global preferences shortcut */
  globalPreferences: boolean;
  /** Enable global search shortcut */
  globalSearch: boolean;
}

interface TabbarPreferences {
  /** Enable tab drag */
  draggable: boolean;
  /** Enable tabbar */
  enable: boolean;
  /** Tabbar height */
  height: number;
  /** Enable tab caching */
  keepAlive: boolean;
  /** Max tab count */
  maxCount: number;
  /** Middle click to close tab */
  middleClickToClose: boolean;
  /** Persist tabs */
  persist: boolean;
  /** Show tab icons */
  showIcon: boolean;
  /** Show maximize button */
  showMaximize: boolean;
  /** Show more button */
  showMore: boolean;
  /** Show refresh button */
  showRefresh: boolean;
  /** Tabs style */
  styleType: TabsStyleType;
  /** Whether to enable access history */
  visitHistory: boolean;
  /** Whether to enable mouse wheel response */
  wheelable: boolean;
}

interface ThemePreferences {
  /** Built-in theme name */
  builtinType: BuiltinThemeType;
  /** Error color */
  colorDestructive: string;
  /** Theme color */
  colorPrimary: string;
  /** Success color */
  colorSuccess: string;
  /** Warning color */
  colorWarning: string;
  /** Font size (unit: px) */
  fontSize: number;
  /** Current theme */
  mode: ThemeModeType;
  /** Border radius */
  radius: string;
  /** Whether to enable semi-dark header (only effective when theme='light'时生效) */
  semiDarkHeader: boolean;
  /** Whether to enable semi-dark sidebar (only effective when theme='light'时生效) */
  semiDarkSidebar: boolean;
  /** Whether to enable semi-dark submenu (only effective when theme='light'时生效) */
  semiDarkSidebarSub: boolean;
}

interface TransitionPreferences {
  /** Whether to enable page transition animation */
  enable: boolean;
  /** Whether to enable page loading */
  loading: boolean;
  /** Page transition animation */
  name: PageTransitionType | string;
  /** Whether to enable page loading progress animation */
  progress: boolean;
}

interface WidgetPreferences {
  /** Whether to enable fullscreen widget */
  fullscreen: boolean;
  /** Whether to enable global search widget */
  globalSearch: boolean;
  /** Whether to enable language switch widget */
  languageToggle: boolean;
  /** Whether to enable lock screen function */
  lockScreen: boolean;
  /** Whether to show notification widget */
  notification: boolean;
  /** Show refresh button */
  refresh: boolean;
  /** Whether to show sidebar toggle widget */
  sidebarToggle: boolean;
  /** Whether to show theme switch widget */
  themeToggle: boolean;
  /** Whether to show timezone widget */
  timezone: boolean;
}

interface Preferences {
  /** Global preferences */
  app: AppPreferences;
  /** Header preferences */
  breadcrumb: BreadcrumbPreferences;
  /** Copyright preferences */
  copyright: CopyrightPreferences;
  /** Footer preferences */
  footer: FooterPreferences;
  /** Breadcrumb preferences */
  header: HeaderPreferences;
  /** Logo preferences */
  logo: LogoPreferences;
  /** Navigation preferences */
  navigation: NavigationPreferences;
  /** Shortcut keys preferences */
  shortcutKeys: ShortcutKeyPreferences;
  /** Sidebar preferences */
  sidebar: SidebarPreferences;
  /** Tabbar preferences */
  tabbar: TabbarPreferences;
  /** Theme preferences */
  theme: ThemePreferences;
  /** Transition preferences */
  transition: TransitionPreferences;
  /** Widget preferences */
  widget: WidgetPreferences;
}

type PreferencesKeys = keyof Preferences;

interface InitialOptions {
  namespace: string;
  overrides?: DeepPartial<Preferences>;
}
export type {
  AppPreferences,
  BreadcrumbPreferences,
  FooterPreferences,
  HeaderPreferences,
  InitialOptions,
  LogoPreferences,
  NavigationPreferences,
  Preferences,
  PreferencesKeys,
  ShortcutKeyPreferences,
  SidebarPreferences,
  SupportedLanguagesType,
  TabbarPreferences,
  ThemePreferences,
  TransitionPreferences,
  WidgetPreferences,
};
