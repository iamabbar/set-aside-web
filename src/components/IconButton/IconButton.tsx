import { Button as AriaButton } from 'react-aria-components';
import { Icon, type IconName } from '../Icon/Icon';
import './IconButton.css';

const DEFAULT_SIZE = 20;
const ICON_STROKE_WIDTH = 2.2;

export interface IconButtonProps {
  icon: IconName;
  label: string;
  outlined?: boolean;
  size?: number;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  className?: string;
  id?: string;
}

export function IconButton({
  icon,
  label,
  outlined = false,
  size = DEFAULT_SIZE,
  disabled = false,
  type = 'button',
  onClick,
  className,
  ...rest
}: IconButtonProps): React.ReactElement {
  const classes = [
    'icon-button',
    outlined ? 'icon-button--outlined' : null,
    className ?? null,
  ]
    .filter((value): value is string => Boolean(value))
    .join(' ');

  return (
    <AriaButton
      type={type}
      className={classes}
      isDisabled={disabled}
      onPress={() => onClick?.()}
      aria-label={label}
      {...rest}
    >
      <Icon name={icon} size={size} strokeWidth={ICON_STROKE_WIDTH} />
    </AriaButton>
  );
}
