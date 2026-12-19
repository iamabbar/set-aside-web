import type { ReactNode } from 'react';
import { Button as AriaButton, Link as AriaLink } from 'react-aria-components';
import { Icon, type IconName } from '../Icon/Icon';
import './Button.css';

const ICON_SIZE_SM = 16;
const ICON_SIZE_DEFAULT = 18;
const ICON_STROKE_WIDTH = 2.4;

export interface ButtonProps {
  variant?: 'primary' | 'accent' | 'ghost' | 'text' | 'danger' | 'danger-solid';
  size?: 'lg' | 'md' | 'sm';
  icon?: IconName;
  loading?: boolean;
  href?: string;
  block?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  className?: string;
  id?: string;
  children?: ReactNode;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export function Button({
  variant = 'primary',
  size = 'lg',
  icon,
  loading = false,
  href,
  block,
  disabled = false,
  type = 'button',
  onClick,
  className,
  children,
  ...rest
}: ButtonProps): React.ReactElement {
  const isBlock = size === 'lg' && block !== false;
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    isBlock ? 'btn--block' : null,
    className ?? null,
  ]
    .filter((value): value is string => Boolean(value))
    .join(' ');

  const content = (
    <>
      {loading ? (
        <span className="spin" aria-hidden="true" />
      ) : icon ? (
        <Icon
          name={icon}
          size={size === 'sm' ? ICON_SIZE_SM : ICON_SIZE_DEFAULT}
          strokeWidth={ICON_STROKE_WIDTH}
        />
      ) : null}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <AriaLink
        href={href}
        className={classes}
        isDisabled={disabled}
        onPress={() => onClick?.()}
        {...rest}
      >
        {content}
      </AriaLink>
    );
  }

  return (
    <AriaButton
      type={type}
      className={classes}
      isDisabled={disabled}
      isPending={loading}
      onPress={() => onClick?.()}
      {...rest}
    >
      {content}
    </AriaButton>
  );
}
