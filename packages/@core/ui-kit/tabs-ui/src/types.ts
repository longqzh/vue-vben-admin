import type { IContextMenuItem } from '@vben-core/shadcn-ui';
import type { TabDefinition, TabsStyleType } from '@vben-core/typings';

export type TabsEmits = {
  close: [string];
  sortTabs: [number, number];
  unpin: [TabDefinition];
};

export interface TabsProps {
  active?: string;
  /**
   * Content class
   * @default tabs-chrome
   */
  contentClass?: string;
  /**
   * Context menu items
   */
  contextMenus?: (data: any) => IContextMenuItem[];
  /**
   * Whether dragging is enabled
   */
  draggable?: boolean;
  /**
   * Gap between tabs
   * @default 7
   * Only applies to "tabs-chrome"
   */
  gap?: number;
  /**
   * Maximum tab width
   * Only applies to "tabs-chrome"
   */
  maxWidth?: number;
  /**
   * Close tab on middle-click
   */
  middleClickToClose?: boolean;

  /**
   * Minimum tab width
   * Only applies to "tabs-chrome"
   */
  minWidth?: number;

  /**
   * Whether to show icons
   */
  showIcon?: boolean;
  /**
   * Tabs style type
   */
  styleType?: TabsStyleType;

  /**
   * Tabs data
   */
  tabs?: TabDefinition[];

  /**
   * Whether to respond to wheel events
   */
  wheelable?: boolean;
}

export interface TabConfig extends TabDefinition {
  affixTab: boolean;
  closable: boolean;
  icon: string;
  key: string;
  title: string;
}
