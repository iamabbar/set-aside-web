import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import './Banner.css';

export interface BannerProps {
  tone?: 'error' | 'success';
  children: ReactNode;
}

export function Banner({
  tone = 'error',
  children,
}: BannerProps): React.ReactElement {
  const isSuccess = tone === 'success';
  const classes = ['banner', isSuccess ? 'banner--ok' : null]
    .filter((v): v is string => Boolean(v))
    .join(' ');

  return (
    <div className={classes} role={isSuccess ? 'status' : 'alert'}>
      <Icon name={isSuccess ? 'check' : 'alert'} size={18} strokeWidth={2.4} />
      <span>{children}</span>
    </div>
  );
}
