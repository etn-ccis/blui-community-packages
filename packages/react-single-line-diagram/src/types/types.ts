import { Graph, Node } from "@antv/x6";
import { MiniMap } from "@antv/x6-plugin-minimap";
import { Stencil } from "@antv/x6-plugin-stencil";

import { SvgIconProps, SxProps, Theme } from "@mui/material";

export type AppContextType = {
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  busbarDialogOpen: boolean;
  setBusbarDialogOpen: (open: boolean) => void;
  diagramDialogOpen: boolean;
  setDiagramDialogOpen: (open: boolean) => void;
  groupDialogOpen: boolean;
  setGroupDialogOpen: (open: boolean) => void;
  editModeDialog: boolean;
  setEditModeDialog: (open: boolean) => void;
  searchKeyword: string;
  setSearchKeyword: (keyword: string) => void;
};

export type DiagramType = {
  id: string;
  image?: string;
  name: string;
  lastEdit: string;
  description?: string;
  type?: string | undefined;
  supportedViews?: string[];
  group?: string;
};

export type DiagramGraphType = {
  id: string;
  diagramGraph: string;
};

export type GroupType = {
  id: string;
  name: string;
  description?: string;
};

export type GraphContextType = {
  graph: Graph | undefined;
  setGraph: (graph: Graph | undefined) => void;
  selectedDiagram: DiagramType | null;
  setSelectedDiagram: (diagram: DiagramType | null) => void;
  selectedGroup: GroupType | null;
  setSelectedGroup: (group: GroupType | null) => void;
  selectedNode: Node<any> | null;
  setSelectedNode: (node: Node | null) => void;
  importedDiagram: DiagramGraphType | null;
  setImportedDiagram: ({ id, diagramGraph }: DiagramGraphType) => void;
  isEditMode: boolean;
  setIsEditMode: (mode: boolean) => void;
  isPowerFlow: boolean;
  setIsPowerFlow: (active: boolean) => void;
  isPannable: boolean;
  setIsPannable: (mode: boolean) => void;
  zoomValue: number;
  setZoomValue: (value: number) => void;
  minimap: MiniMap | undefined;
  setMinimap: (minimap: MiniMap | undefined) => void;
  openLeftPanel: boolean;
  setOpenLeftPanel: (mode: boolean) => void;
  openRightPanel: boolean;
  setOpenRightPanel: (mode: boolean) => void;
};

export type StencilContextType = {
  stencilOpen: boolean;
  setStencilOpen: (open: boolean) => void;
  stencilComponent: Stencil | undefined;
  setStencilComponent: (component: Stencil | undefined) => void;
};

export type BlockParametersType = {
  id: string;
  ratedVoltage: string;
  networkFrequency: string;
  measurementPortsNumber: number | null;
  busType: string;
};

export type DiagramTableType = {
  diagramList: DiagramType[];
};

export type IDiagramListTopBar = {
  title: string;
  description?: string;
};

export type ITextAlignment = {
  title: string;
  value: string;
  ariaLabel: string;
  icon: React.ReactNode;
};

export type IAlignments = {
  refX: number;
  refY: number;
  xAlign: string;
  yAlign: string;
};

export type IDiagramProperties = {
  color: string;
  image: string;
  repeat: string;
  position: string;
  size: string;
  opacity: number;
  angle?: number;
};

export type IFontProperties = {
  fontFamily: string;
  fontWeight: string;
  fontSize: number;
  color: string | number;
};

export type IUndoRedo = {
  canUndo: boolean;
  canRedo: boolean;
};

export type AttributesType = {
  Status?: string;
  Power?: string;
  Current?: string;
  Voltage?: string;
  Irradiance?: string;
};

export type AttributesPanelType = {
  position: { x: number; y: number };
  open: boolean;
  handleClose: () => void;
  label?: string;
  attributes: AttributesType[];
  setAttrsCardHeight: (value: number) => void;
};

export type BusbarAttributesPanelType = {
  open: boolean;
  handleClose: () => void;
  position: { x: number; y: number };
  label?: string;
  attributes: AttributesType[];
};

export type BusbarAttributesInfoType = {
  id: string;
  show: boolean;
  label: string;
  position: {
    x: number;
    y: number;
  };
};

export type DeviceInfoType = {
  group?: string;
  realtimes: [
    {
      Status?: string;
      Power?: string;
      Current?: string;
      Voltage?: string;
      Irradiance?: string;
    },
  ];
  info: [
    {
      name: string;
      description?: string;
      model?: string;
      manufacturer?: string;
    },
  ];
};

export type OptionsMenuType = {
  diagram: DiagramType;
  anchorEl: null | HTMLElement;
  open: boolean;
  close: () => void;
  isGridView: boolean;
};

export type CustomTabPanelType = {
  children?: React.ReactNode;
  index: string;
  value: string;
};

export type CustomIconButtonType = {
  id: string;
  tooltipTitle: string;
  style?: SxProps<Theme> | undefined;
  name: string;
  icon: React.ReactElement<SvgIconProps>;
  disabled?: boolean;
  onClick: (e: React.BaseSyntheticEvent) => void;
};
