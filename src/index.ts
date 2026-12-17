// Public surface of the library. Each component folder exports through here.
export { Accordion } from './components/Accordion'
export type {
  AccordionProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionPanelProps,
  AccordionHeadingLevel,
} from './components/Accordion'

export { AlertDialog } from './components/AlertDialog'
export type { AlertDialogProps } from './components/AlertDialog'

export { AppShell } from './components/AppShell'
export type {
  AppShellProps,
  AppShellPageProps,
  AppShellContentProps,
  AppShellPageStyle,
  AppShellNavigation,
} from './components/AppShell'

export { Autocomplete } from './components/Autocomplete'
export type {
  AutocompleteProps,
  AutocompleteItemProps,
  AutocompleteGroupProps,
  AutocompleteItemData,
  AutocompleteItemGroup,
  AutocompleteItemAvatar,
  AutocompleteSize,
  AutocompleteAppearance,
} from './components/Autocomplete'

export { AreaSeries } from './components/AreaSeries'
export type { AreaSeriesProps, AreaSeriesSeries, AreaInterpolation, AreaFill } from './components/AreaSeries'

export { AspectRatio } from './components/AspectRatio'
export type {
  AspectRatioProps,
  AspectRatioName,
  AspectRatioFit,
  AspectRatioShape,
} from './components/AspectRatio'

export { Avatar, AvatarGroup } from './components/Avatar'
export type {
  AvatarProps,
  AvatarSize,
  AvatarStatus,
  AvatarGroupProps,
  AvatarGroupOverflowProps,
} from './components/Avatar'

export { Badge } from './components/Badge'
export type { BadgeProps } from './components/Badge'

export { Banner } from './components/Banner'
export type { BannerProps, BannerType } from './components/Banner'

export { BentoGrid } from './components/BentoGrid'
export type {
  BentoGridProps,
  BentoGridCellProps,
  BentoGridColumns,
  BentoGridGap,
  BentoCellColSpan,
  BentoCellRowSpan,
} from './components/BentoGrid'

export { Breadcrumbs } from './components/Breadcrumbs'
export type {
  BreadcrumbsProps,
  BreadcrumbsItemProps,
  BreadcrumbSeparator,
} from './components/Breadcrumbs'

export { Button } from './components/Button'
export type { ButtonProps } from './components/Button'

export { Calendar, DateInput, DatePicker, DATE_RANGE_PRESETS } from './components/Calendar'
export type {
  CalendarProps,
  CalendarValue,
  DateInputProps,
  DatePickerProps,
  DatePreset,
  DateRange,
  DateLimits,
  CalendarDay,
  DaySelection,
  WeekDay,
} from './components/Calendar'

export { Card, ClickableCard } from './components/Card'
export type {
  CardProps,
  ClickableCardProps,
  CardEmphasis,
  ClickableCardEmphasis,
  CardPadding,
} from './components/Card'

export { Carousel } from './components/Carousel'
export type { CarouselProps, CarouselHandle, CarouselGap, CarouselLayout } from './components/Carousel'

export {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  ChartSwatch,
  categorical,
  categoricalScale,
  categoricalCount,
  monoScales,
  benchmark,
  benchmarkAlt,
  placeholder,
  sentiment,
  accessibilityOverlay,
  markerShape,
  markerForIndex,
  chartMarkers,
  chartGridProps,
  verticalGridProps,
  xAxisProps,
  yAxisProps,
  categoryYAxisProps,
  valueXAxisProps,
  formatCompactNumber,
  formatFullNumber,
  formatDateTick,
  dateTickFormatter,
  inferXPreset,
  CHART_BREAKPOINT,
} from './components/Chart'
export type {
  ChartContainerProps,
  ChartLegendProps,
  ChartLegendType,
  ChartTooltipProps,
  ChartSwatchProps,
  ChartSwatchShape,
  ChartSeries,
  ChartMarker,
  ChartMonoScale,
  ChartXPreset,
} from './components/Chart'

export { ChatMessage, ThoughtProcess, ToolCall, ChatComposer, THINKING_PHRASES } from './components/Chat'
export type {
  ChatMessageProps,
  ChatMessageBubbleProps,
  ChatMessageMetadataProps,
  ChatMessageStatusProps,
  ChatMessageReactionsProps,
  ChatReaction,
  ChatDirection,
  ChatMessageLayout,
  ChatBubbleAppearance,
  ChatBubbleSize,
  ChatDeliveryStatus,
  ThoughtProcessProps,
  ToolCallProps,
  ToolCallStatus,
  ChatComposerProps,
  ChatComposerSize,
} from './components/Chat'

export { Checkbox } from './components/Checkbox'
export type { CheckboxProps, CheckboxGroupProps } from './components/Checkbox'

export { Code } from './components/Code'
export type { CodeColor, CodeProps, CodeSize } from './components/Code'

export { CodeBlock } from './components/CodeBlock'
export type { CodeBlockProps } from './components/CodeBlock'

export { Combobox } from './components/Combobox'
export type {
  ComboboxProps,
  ComboboxItemProps,
  ComboboxGroupProps,
  ComboboxItemData,
  ComboboxItemGroup,
  ComboboxValue,
  ComboboxSize,
  ComboboxIndicator,
} from './components/Combobox'

export { ContentBlock } from './components/ContentBlock'
export type {
  ContentBlockProps,
  ContentBlockHeaderProps,
  ContentBlockContentProps,
  ContentBlockEmphasis,
  ContentBlockHeadingLevel,
} from './components/ContentBlock'

export { ContextMenu } from './components/ContextMenu'
export type {
  ContextMenuProps,
  ContextMenuPopupProps,
  ContextMenuTriggerProps,
} from './components/ContextMenu'

export { Drawer } from './components/Drawer'
export type {
  DrawerProps,
  DrawerPopupProps,
  DrawerHeaderProps,
  DrawerTitleProps,
  DrawerDescriptionProps,
  DrawerBodyProps,
  DrawerCloseProps,
  DrawerHeadingLevel,
  DrawerSide,
} from './components/Drawer'
export { Dialog } from './components/Dialog'
export type {
  DialogProps,
  DialogPopupProps,
  DialogTitleProps,
  DialogHeadingLevel,
  DialogDescriptionProps,
  DialogBodyProps,
  DialogCloseProps,
} from './components/Dialog'

export { Donut } from './components/Donut'
export type { DonutProps } from './components/Donut'

export { Divider } from './components/Divider'
export type { DividerProps } from './components/Divider'

export { Field } from './components/Field'
export type { FieldProps } from './components/Field'

export { FileInput, formatFileSize, useFileDrop } from './components/FileInput'
export type {
  FileInputProps,
  FileInputMode,
  FileRejection,
  UseFileDrop,
  UseFileDropOptions,
} from './components/FileInput'

export { Form } from './components/Form'
export type {
  FormProps,
  FormRowProps,
  FormActionsProps,
  FormActionsAlign,
  FormValues,
  FormErrors,
  FormValidationMode,
  FormSubmitEventDetails,
  FormHandle,
} from './components/Form'

export { Gauge } from './components/Gauge'
export type { GaugeProps } from './components/Gauge'

export { HeatMap, heatScale } from './components/HeatMap'
export type { HeatMapProps, HeatScaleOptions } from './components/HeatMap'

export { HorizontalBar } from './components/HorizontalBar'
export type { HorizontalBarProps } from './components/HorizontalBar'

export { Icon } from './components/Icon'
export type { IconProps } from './components/Icon'

export { Kbd } from './components/Kbd'
export type { KbdProps } from './components/Kbd'

export { Input, InputGroup } from './components/Input'
export type {
  InputProps,
  InputGroupProps,
  InputGroupInputProps,
  InputGroupAddonProps,
  InputGroupTextProps,
  InputSize,
  InputAppearance,
  InputGroupAddonAlign,
} from './components/Input'

export { NumberInput } from './components/NumberInput'
export type { NumberInputProps } from './components/NumberInput'

export { OTPInput } from './components/OTPInput'
export type { OTPInputProps } from './components/OTPInput'
export { Outline, useOutlineFromDOM } from './components/Outline'
export type { OutlineProps, OutlineItem, OutlineLevel, OutlineSize, UseOutlineFromDOMOptions } from './components/Outline'

export { TextArea } from './components/TextArea'
export type { TextAreaProps, TextAreaResize } from './components/TextArea'

export { Link } from './components/Link'
export type { LinkProps, LinkSize } from './components/Link'

export { LineSeries } from './components/LineSeries'
export type { LineSeriesProps, LineSeriesSeries, LineInterpolation } from './components/LineSeries'

export { MobileNav, NavItem, ResponsiveNav, SideNav, TopNav } from './components/Nav'
export type {
  MobileNavProps,
  NavItemProps,
  NavItemSize,
  ResponsiveNavProps,
  SideNavProps,
  SideNavSectionProps,
  SideNavGroupProps,
  TopNavProps,
} from './components/Nav'

export { Menu } from './components/Menu'
export type {
  MenuProps,
  MenuPopupProps,
  MenuGroupProps,
  MenuItemProps,
  MenuSubmenuProps,
  MenuCheckboxItemProps,
  MenuRadioItemProps,
} from './components/Menu'

export { Metric, MetricCard, MetricGrid, TrendBadge } from './components/Metric'
export type {
  MetricProps,
  MetricCardProps,
  MetricGridProps,
  MetricGridColumns,
  MetricGridGap,
  TrendBadgeProps,
  TrendGoodDirection,
} from './components/Metric'

export { Pagination } from './components/Pagination'
export type { PaginationProps } from './components/Pagination'

export { Popover } from './components/Popover'
export type {
  PopoverProps,
  PopoverPopupProps,
  PopoverTitleProps,
  PopoverHeadingLevel,
  PopoverDescriptionProps,
  PopoverCloseProps,
} from './components/Popover'

export { ProgressBar } from './components/ProgressBar'
export type {
  ProgressBarProps,
  ProgressBarType,
  ProgressBarMark,
} from './components/ProgressBar'

export { Questionnaire, readAnswers, recapAnswers } from './components/Questionnaire'
export type {
  QuestionnaireProps,
  QuestionnaireItemProps,
  QuestionnaireChoiceProps,
  QuestionnaireInputProps,
  QuestionnaireActionsProps,
  QuestionnaireNavigationProps,
  QuestionnaireShortcuts,
  QuestionnaireItemStatus,
  QuestionnaireAnswers,
  QuestionnaireItemDefinition,
  QuestionnaireChoiceDefinition,
  QuestionnaireRecapProps,
  QuestionnaireRecapItem,
  QuestionnaireRecapEntry,
} from './components/Questionnaire'

export { Radar } from './components/Radar'
export type { RadarProps } from './components/Radar'

export { Radial } from './components/Radial'
export type { RadialProps } from './components/Radial'

export { Radio } from './components/Radio'
export type { RadioProps, RadioGroupProps, RadioCardProps } from './components/Radio'

export { Sankey } from './components/Sankey'
export type { SankeyProps, SankeyNodeDef, SankeyFlow } from './components/Sankey'

export { Scatter } from './components/Scatter'
export type { ScatterProps, ScatterSeries, ScatterPoint, QuadrantOptions, QuadrantLabels, Quadrant } from './components/Scatter'

export { SegmentedControl } from './components/SegmentedControl'
export type {
  SegmentedControlProps,
  SegmentedControlItemProps,
  SegmentedControlAppearance,
  SegmentedControlSize,
  SegmentedControlLayout,
} from './components/SegmentedControl'

export { Select } from './components/Select'
export type { SelectProps, SelectItemProps, SelectGroupProps, SelectSize } from './components/Select'

export { Skeleton } from './components/Skeleton'
export type {
  SkeletonProps,
  SkeletonAppearance,
  SkeletonTextProps,
  SkeletonTextSize,
} from './components/Skeleton'

export { Spark } from './components/Spark'
export type { SparkProps, SparkType } from './components/Spark'

export { StackedBar } from './components/StackedBar'
export type {
  StackedBarProps,
  StackedBarSegment,
  StackedBarSize,
} from './components/StackedBar'

export { Slider } from './components/Slider'
export type { SliderProps, SliderMark } from './components/Slider'

export { Stepper } from './components/Stepper'
export type {
  StepperProps,
  StepperStepProps,
  StepperOrientation,
  StepperLayout,
  StepperIndicator,
  StepperStepStatus,
} from './components/Stepper'

export { Switch } from './components/Switch'
export type { SwitchProps } from './components/Switch'

export { ThemeControl } from './components/ThemeControl'
export type { ThemeControlProps, Theme } from './components/ThemeControl'

export { TopBar } from './components/TopBar'
export type { TopBarProps, TopBarSearchProps } from './components/TopBar'

export { Tabs } from './components/Tabs'
export type {
  TabsProps,
  TabsListProps,
  TabsTabProps,
  TabsPanelProps,
  TabsSize,
  TabsLayout,
} from './components/Tabs'

export { Text, Heading } from './components/Text'
export type { TextProps, HeadingProps, HeadingLevel, HeadingSize } from './components/Text'

export { TreeList } from './components/TreeList'
export type { TreeListProps, TreeListItem } from './components/TreeList'

export { TreeMap } from './components/TreeMap'
export type { TreeMapProps, TreeMapGroup, TreeMapTile } from './components/TreeMap'

export { Toast, ToastViewport, useToast } from './components/Toast'
export type {
  ToastProps,
  ToastViewportProps,
  ToastAddOptions,
  ToastActionOptions,
  ToastManagerValue,
  ToastType,
  ToastPosition,
} from './components/Toast'

export { Table, pixel, proportional, MIN_COLUMN_WIDTH } from './components/Table'
export type {
  TableProps,
  TableColumn,
  TableColumnWidth,
  TableSort,
  TableSortDirection,
  TableHeaderProps,
  TableBodyProps,
  TableFooterProps,
  TableRowProps,
  TableHeadProps,
  TableCellProps,
  TableGroupRowProps,
  TableGroup,
  TableDensity,
  TableAlign,
  TableCellLayout,
  TableDividers,
  TableTextOverflow,
  TableVerticalAlign,
} from './components/Table'

export { Token } from './components/Token'
export type { TokenProps, TokenSize, TokenRadius } from './components/Token'

export { ResizeHandle } from './components/Resize'
export type { ResizeHandleProps, ResizeHandleOrientation } from './components/Resize'
export {
  Panel,
  PANEL_WIDTH,
  PANEL_MIN_WIDTH,
  PANEL_MAX_WIDTH,
  PANEL_HEIGHT,
  PANEL_MIN_HEIGHT,
  PANEL_MAX_HEIGHT,
} from './components/Panel'
export type {
  PanelProps,
  PanelHeaderProps,
  PanelBodyProps,
  PanelCloseProps,
  PanelHeadingLevel,
  PanelSide,
} from './components/Panel'

export { DragAndDrop, Sortable, DragHandle, useDragSource, useSortableItem } from './components/DragAndDrop'
export { moveItem, moveBetweenContainers, findContainer, reorder } from './components/DragAndDrop'
export {
  distribute,
  resize,
  reflow,
  maxSpan,
  canAddBlock,
  COL_SPAN,
  GRID_COLUMNS,
  MIN_SPAN,
  MAX_BLOCKS_PER_ROW,
} from './components/DragAndDrop'
export type {
  DragAndDropProps,
  DragAndDropOverlayProps,
  DragAndDropSourceProps,
  UseDragSourceOptions,
  DragSource,
  DragSourceData,
  SortableProps,
  SortableItemProps,
  DragHandleProps,
  UseSortableItemOptions,
  SortableItem,
  Containers,
  ColumnSpan,
} from './components/DragAndDrop'

export { VerticalBar } from './components/VerticalBar'
export type { VerticalBarProps } from './components/VerticalBar'

export { Tooltip } from './components/Tooltip'
export type { TooltipProps, TooltipPopupProps } from './components/Tooltip'

export { cn } from './lib/cn'

// Icons themselves are not re-exported: import them straight from lucide-react
// (`import { Plus } from 'lucide-react'`) so bundlers can tree-shake to just the
// glyphs you use. Re-exporting the whole set here would defeat that.
export type { LucideIcon } from 'lucide-react'
