import { expectType, expectAssignable } from 'tsd';
import type {
  SearchableDropdownProps,
  ActionItem,
  ActionVariant,
  FileValidationError,
  StatusBadgeProps,
  StatusVariant,
  StatusSize,
  StatCardProps,
  StatCardVariant,
  StatCardTrend,
  TimelineItem,
  TimelineVariant,
  ModalProps,
  ModalSize,
  ErrorPanelProps,
  ErrorKind,
  ToastVariant,
  ToastItem,
  TabItem,
  PaginationProps,
  SidePanelProps,
  PageContainerProps,
} from '../dist/index';

// ── StatusBadge ──────────────────────────────────────────────────────────────

expectAssignable<StatusVariant>('success');
expectAssignable<StatusVariant>('warning');
expectAssignable<StatusVariant>('error');
expectAssignable<StatusVariant>('info');
expectAssignable<StatusVariant>('neutral');

expectAssignable<StatusSize>('sm');
expectAssignable<StatusSize>('md');
expectAssignable<StatusSize>('lg');

declare const badgeProps: StatusBadgeProps;
expectAssignable<StatusVariant | undefined>(badgeProps.variant);

// ── StatCard ─────────────────────────────────────────────────────────────────

expectAssignable<StatCardVariant>('default');
expectAssignable<StatCardVariant>('success');
expectAssignable<StatCardVariant>('warning');
expectAssignable<StatCardVariant>('error');
expectAssignable<StatCardVariant>('info');

expectAssignable<StatCardTrend>('up');
expectAssignable<StatCardTrend>('down');
expectAssignable<StatCardTrend>('neutral');

declare const statCardProps: StatCardProps;
expectType<string>(statCardProps.title);
expectAssignable<string | number>(statCardProps.value);

// ── Timeline ─────────────────────────────────────────────────────────────────

expectAssignable<TimelineVariant>('success');
expectAssignable<TimelineVariant>('warning');
expectAssignable<TimelineVariant>('error');
expectAssignable<TimelineVariant>('info');
expectAssignable<TimelineVariant>('neutral');

declare const timelineItem: TimelineItem;
expectType<string>(timelineItem.id);
expectAssignable<Date | string>(timelineItem.timestamp);
expectType<string>(timelineItem.title);

// ── Modal ────────────────────────────────────────────────────────────────────

expectAssignable<ModalSize>('sm');
expectAssignable<ModalSize>('md');
expectAssignable<ModalSize>('lg');
expectAssignable<ModalSize>('xl');

declare const modalProps: ModalProps;
expectType<boolean>(modalProps.isOpen);
expectType<() => void>(modalProps.onClose);
expectType<string>(modalProps.title);

// ── ErrorPanel ───────────────────────────────────────────────────────────────

expectAssignable<ErrorKind>('not-found');
expectAssignable<ErrorKind>('forbidden');
expectAssignable<ErrorKind>('server-error');
expectAssignable<ErrorKind>('network-error');

declare const errorPanelProps: ErrorPanelProps;
expectType<ErrorKind>(errorPanelProps.kind);

// ── Toast ────────────────────────────────────────────────────────────────────

expectAssignable<ToastVariant>('success');
expectAssignable<ToastVariant>('error');
expectAssignable<ToastVariant>('warning');
expectAssignable<ToastVariant>('info');

declare const toastItem: ToastItem;
expectType<string>(toastItem.message);

// ── ActionMenu ───────────────────────────────────────────────────────────────

expectAssignable<ActionVariant>('default');
expectAssignable<ActionVariant>('danger');

declare const actionItem: ActionItem;
expectType<string>(actionItem.label);
expectType<() => void>(actionItem.onClick);

// ── SearchableDropdown<T> — generic constraint ────────────────────────────────

type Seller = { id: string; name: string };
declare const dropdownProps: SearchableDropdownProps<Seller>;
expectType<Seller[]>(dropdownProps.options);
expectAssignable<(item: Seller) => string>(dropdownProps.getOptionLabel);

// ── FileDropZone ─────────────────────────────────────────────────────────────

declare const fileError: FileValidationError;
expectAssignable<'type' | 'size'>(fileError.reason);
expectType<string>(fileError.message);

// ── Pagination ───────────────────────────────────────────────────────────────

declare const paginationProps: PaginationProps;
expectType<number>(paginationProps.currentPage);
expectType<number>(paginationProps.totalPages);
expectType<(page: number) => void>(paginationProps.onPageChange);

// ── FilterTabs ───────────────────────────────────────────────────────────────

declare const tabItem: TabItem;
expectType<string>(tabItem.label);
expectType<string>(tabItem.value);

// ── PageContainer ────────────────────────────────────────────────────────────

declare const pageContainerProps: PageContainerProps;
expectAssignable<string | undefined>(pageContainerProps.maxWidth);

// ── SidePanel ────────────────────────────────────────────────────────────────

declare const sidePanelProps: SidePanelProps;
expectType<boolean>(sidePanelProps.isOpen);
expectType<() => void>(sidePanelProps.onClose);
expectType<string>(sidePanelProps.title);
