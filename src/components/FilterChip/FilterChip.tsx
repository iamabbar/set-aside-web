import type { ReactNode } from 'react';
import { Button as AriaButton } from 'react-aria-components';
import { Icon, type IconName } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import './FilterChip.css';

export interface FilterChipProps {
  active?: boolean;
  icon?: IconName;
  caret?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  id?: string;
  children?: ReactNode;
}

export function FilterChip({
  active = false,
  icon,
  caret = false,
  onRemove,
  onClick,
  disabled = false,
  className,
  children,
  ...rest
}: FilterChipProps): React.ReactElement {
  const classes = ['fchip', active ? 'fchip--on' : null, className ?? null]
    .filter((v): v is string => Boolean(v))
    .join(' ');

  const chip = (
    <AriaButton
      className={classes}
      isDisabled={disabled}
      aria-pressed={active}
      onPress={() => onClick?.()}
      {...rest}
    >
      {icon ? <Icon name={icon} size={16} /> : null}
      {children}
      {caret ? <Icon name="down" size={16} /> : null}
    </AriaButton>
  );

  if (!onRemove) {
    return chip;
  }

  const removeLabel =
    typeof children === 'string'
      ? `Remove ${children} filter`
      : 'Remove filter';

  return (
    <span className="fchip-group">
      {chip}
      <IconButton
        className="fchip__remove"
        icon="x"
        label={removeLabel}
        size={14}
        disabled={disabled}
        onClick={onRemove}
      />
    </span>
  );
}
