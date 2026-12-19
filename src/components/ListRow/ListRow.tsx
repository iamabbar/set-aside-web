import type { ReactNode } from 'react';
import { Button as AriaButton, Link as AriaLink } from 'react-aria-components';
import { formatMoney } from '../../lib/format';
import type { IconName } from '../Icon/Icon';
import { IconTile } from '../IconTile/IconTile';
import { ProgressBar, type ProgressBarProps } from '../ProgressBar/ProgressBar';
import './ListRow.css';

export interface ListRowProps {
  title: string;
  subtitle?: string;
  icon?: IconName;
  iconTone?: 'teal' | 'amber' | 'positive' | 'danger';
  leading?: ReactNode;
  progress?: { value: number; max: number; tone?: ProgressBarProps['tone'] };
  amount?: number;
  trailing?: ReactNode;
  href?: string;
  onClick?: () => void;
  selected?: boolean;
}

export function ListRow({
  title,
  subtitle,
  icon,
  iconTone,
  leading,
  progress,
  amount,
  trailing,
  href,
  onClick,
  selected = false,
}: ListRowProps): React.ReactElement {
  const classes = ['row', selected ? 'row--cur' : null]
    .filter((v): v is string => Boolean(v))
    .join(' ');

  const content = (
    <>
      {leading ??
        (icon ? (
          <IconTile icon={icon} {...(iconTone ? { tone: iconTone } : {})} />
        ) : null)}
      <span className="row__main">
        <span className="row__title">{title}</span>
        {subtitle ? <span className="row__sub">{subtitle}</span> : null}
        {progress ? (
          <ProgressBar
            value={progress.value}
            max={progress.max}
            thin
            {...(progress.tone ? { tone: progress.tone } : {})}
          />
        ) : null}
      </span>
      {amount != null || trailing ? (
        <span className="row__end">
          {amount != null ? (
            <span className={amount > 0 ? 'row__amt pos' : 'row__amt'}>
              {formatMoney(amount, true)}
            </span>
          ) : null}
          {trailing}
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <AriaLink
        href={href}
        className={classes}
        onPress={() => onClick?.()}
        {...(selected ? { 'aria-current': 'true' as const } : {})}
      >
        {content}
      </AriaLink>
    );
  }

  if (onClick) {
    return (
      <AriaButton
        type="button"
        className={classes}
        onPress={() => onClick()}
        {...(selected ? { 'aria-current': 'true' as const } : {})}
      >
        {content}
      </AriaButton>
    );
  }

  return <div className={classes}>{content}</div>;
}
