import type * as React from 'react';

export type IconName = 'menu' | 'x' | 'plus' | 'back' | 'chevron' | 'down' | 'home' | 'activity' | 'bill' | 'debt' | 'income' | 'settings' | 'logout' | 'edit' | 'trash' | 'check' | 'warn' | 'info' | 'alert' | 'calendar' | 'mail' | 'lock' | 'filter' | 'tag' | 'arrowUp' | 'cart' | 'plan' | 'clock' | 'wifiOff';
type Tone = 'positive' | 'amber' | 'info' | 'danger' | 'neutral';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = main action (teal, once per view) · accent = money actions (amber) · ghost · text · danger (outline) · danger-solid (final delete only) */
  variant?: 'primary' | 'accent' | 'ghost' | 'text' | 'danger' | 'danger-solid';
  /** lg 54px full width · md 44px · sm 38px */
  size?: 'lg' | 'md' | 'sm';
  icon?: IconName; loading?: boolean; href?: string; block?: boolean;
}
export declare function Button(props: ButtonProps): React.ReactElement;
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icon: IconName; label: string; outlined?: boolean; size?: number }
export declare function IconButton(props: IconButtonProps): React.ReactElement;

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  label?: string; hint?: string; error?: string; icon?: IconName; prefix?: string;
  action?: { label: string; onClick?: () => void }; optional?: boolean; readOnlyValue?: string; size?: 'lg' | 'md';
}
export declare function TextField(props: TextFieldProps): React.ReactElement;
export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { label?: string; hint?: string; error?: string; optional?: boolean }
export declare function TextArea(props: TextAreaProps): React.ReactElement;
export interface AmountFieldProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: string; error?: string; hint?: string; currency?: string }
export declare function AmountField(props: AmountFieldProps): React.ReactElement;

type Option = string | { value: string; label: string };
export interface SegmentedProps { options: Option[]; value: string; onChange: (value: string) => void; label?: string }
export declare function Segmented(props: SegmentedProps): React.ReactElement;
export interface ChoiceChipsProps { options: Option[]; value: string | string[]; onChange: (value: string) => void; multiple?: boolean; onAdd?: () => void; addLabel?: string; label?: string }
export declare function ChoiceChips(props: ChoiceChipsProps): React.ReactElement;
export interface PaydayPickerProps { value?: number; onChange: (day: number) => void; label?: string }
export declare function PaydayPicker(props: PaydayPickerProps): React.ReactElement;
export interface FilterChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { active?: boolean; icon?: IconName; caret?: boolean; onRemove?: () => void }
export declare function FilterChip(props: FilterChipProps): React.ReactElement;

export interface ChipProps { status?: 'covered' | 'ontrack' | 'short' | 'paid' | 'late' | 'pending' | 'expense' | 'income' | 'bill' | 'debt'; tone?: Tone; children?: React.ReactNode }
export declare function Chip(props: ChipProps): React.ReactElement;
export interface ProgressBarProps { value: number; max: number; tone?: 'teal' | 'amber' | 'positive' | 'info' | 'danger'; thin?: boolean; label?: string }
export declare function ProgressBar(props: ProgressBarProps): React.ReactElement;
export interface NoteProps { tone?: 'info' | 'amber' | 'positive' | 'danger'; children: React.ReactNode }
export declare function Note(props: NoteProps): React.ReactElement;
export interface BannerProps { tone?: 'error' | 'success'; children: React.ReactNode }
export declare function Banner(props: BannerProps): React.ReactElement;

export interface SpendCardProps {
  /** Balance.available */ available: number; /** Balance.actual */ actual: number; /** Balance.reserved */ reserved: number; /** Balance.debtsOwed */ owed: number;
  perDay?: number; payday?: { passed: number; total: number; lastLabel: string; nextLabel: string }; size?: 'phone' | 'desktop';
}
export declare function SpendCard(props: SpendCardProps): React.ReactElement;
export interface MoneyMathProps { rows: { label: string; value: number; minus?: boolean }[]; total?: { label: string; value: number } }
export declare function MoneyMath(props: MoneyMathProps): React.ReactElement;
export interface TotalsProps { items: { label: string; value: string; tone?: 'positive' | 'danger' }[] }
export declare function Totals(props: TotalsProps): React.ReactElement;

export interface SectionProps { title: string; action?: { label: string; href?: string; onClick?: () => void }; plain?: boolean; children?: React.ReactNode }
export declare function Section(props: SectionProps): React.ReactElement;
export interface ListRowProps {
  title: string; subtitle?: string; icon?: IconName; iconTone?: 'teal' | 'amber' | 'positive' | 'danger'; leading?: React.ReactNode;
  progress?: { value: number; max: number; tone?: ProgressBarProps['tone'] }; amount?: number; trailing?: React.ReactNode;
  href?: string; onClick?: () => void; selected?: boolean;
}
export declare function ListRow(props: ListRowProps): React.ReactElement;
export interface IconTileProps { icon?: IconName; tone?: 'teal' | 'amber' | 'positive' | 'danger'; children?: React.ReactNode }
export declare function IconTile(props: IconTileProps): React.ReactElement;
export interface AvatarProps { name: string; tone?: 'positive' | 'danger'; label?: string }
export declare function Avatar(props: AvatarProps): React.ReactElement;

export interface EmptyStateProps { title: string; icon?: IconName; tone?: 'teal' | 'amber' | 'positive' | 'danger'; action?: React.ReactNode; children?: React.ReactNode }
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;
export interface SkeletonProps { variant?: 'block' | 'rows'; count?: number; width?: number | string; height?: number; radius?: number; label?: string }
export declare function Skeleton(props: SkeletonProps): React.ReactElement;
export interface ToastProps { children: React.ReactNode; onUndo?: () => void }
export declare function Toast(props: ToastProps): React.ReactElement;

export interface SheetProps { title?: string; open?: boolean; onClose?: () => void; alert?: boolean; children?: React.ReactNode }
export declare function Sheet(props: SheetProps): React.ReactElement | null;
export interface ModalProps extends SheetProps { width?: number }
export declare function Modal(props: ModalProps): React.ReactElement | null;
export interface ConfirmDialogProps {
  title: string; children: React.ReactNode; confirmLabel?: string; cancelLabel?: string; onConfirm?: () => void; onCancel: () => void;
  layout?: 'sheet' | 'modal'; blocked?: boolean; secondaryLabel?: string; secondaryHref?: string;
}
export declare function ConfirmDialog(props: ConfirmDialogProps): React.ReactElement;

export interface LogoProps { mark?: boolean; small?: boolean }
export declare function Logo(props: LogoProps): React.ReactElement;
export interface AppBarProps { title?: string; back?: string; onClose?: () => void; onMenu?: () => void; end?: React.ReactNode }
export declare function AppBar(props: AppBarProps): React.ReactElement;
export interface SideNavProps { current?: 'Home' | 'Activity' | 'Bills' | 'Debts' | 'Income' | 'Settings'; badges?: Partial<Record<'Bills' | 'Debts', number>>; onAdd?: () => void }
export declare function SideNav(props: SideNavProps): React.ReactElement;
export interface IconProps { name: IconName; size?: number; strokeWidth?: number; className?: string; style?: React.CSSProperties }
export declare function Icon(props: IconProps): React.ReactElement;
export declare function formatMoney(value: number, withSign?: boolean): string;

declare global { interface Window { SetAside: {
  Button: typeof Button; IconButton: typeof IconButton; TextField: typeof TextField; TextArea: typeof TextArea; AmountField: typeof AmountField;
  Segmented: typeof Segmented; ChoiceChips: typeof ChoiceChips; PaydayPicker: typeof PaydayPicker; FilterChip: typeof FilterChip;
  Chip: typeof Chip; ProgressBar: typeof ProgressBar; Note: typeof Note; Banner: typeof Banner; SpendCard: typeof SpendCard; MoneyMath: typeof MoneyMath; Totals: typeof Totals;
  Section: typeof Section; ListRow: typeof ListRow; IconTile: typeof IconTile; Avatar: typeof Avatar; EmptyState: typeof EmptyState; Skeleton: typeof Skeleton; Toast: typeof Toast;
  Sheet: typeof Sheet; Modal: typeof Modal; ConfirmDialog: typeof ConfirmDialog; Logo: typeof Logo; AppBar: typeof AppBar; SideNav: typeof SideNav; Icon: typeof Icon; formatMoney: typeof formatMoney;
} } }
