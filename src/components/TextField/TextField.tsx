import type { ComponentProps, InputHTMLAttributes } from 'react';
import {
  FieldError,
  Input,
  Label,
  Text,
  TextField as AriaTextField,
} from 'react-aria-components';
import { Icon, type IconName } from '../Icon/Icon';
import './TextField.css';

const ICON_SIZE = 18;
const LOCK_ICON_SIZE = 16;

export interface TextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'prefix' | 'value' | 'onChange'
> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: IconName;
  prefix?: string;
  action?: { label: string; onClick?: () => void };
  optional?: boolean;
  readOnlyValue?: string;
  size?: 'lg' | 'md';
  value?: string;
  onChange?: (value: string) => void;
}

export function TextField({
  label,
  hint,
  error,
  icon,
  prefix,
  action,
  optional = false,
  readOnlyValue,
  size = 'lg',
  value,
  onChange,
  disabled,
  required,
  className,
  ...rest
}: TextFieldProps): React.ReactElement {
  const fieldClasses = ['field', className ?? null]
    .filter((v): v is string => Boolean(v))
    .join(' ');

  if (readOnlyValue != null) {
    return (
      <div className={fieldClasses}>
        {label ? <span className="field__label">{label}</span> : null}
        <div className="input input--readonly" aria-readonly="true">
          {icon ? <Icon name={icon} size={ICON_SIZE} /> : null}
          <span className="input__ro">{readOnlyValue}</span>
          <Icon name="lock" size={LOCK_ICON_SIZE} />
        </div>
      </div>
    );
  }

  const inputClasses = [
    'input',
    error ? 'input--bad' : null,
    size === 'md' ? 'input--md' : null,
  ]
    .filter((v): v is string => Boolean(v))
    .join(' ');

  const fieldProps = {
    value,
    onChange,
    isDisabled: disabled,
    isRequired: required,
    isInvalid: Boolean(error),
    className: fieldClasses,
  } as ComponentProps<typeof AriaTextField>;

  return (
    <AriaTextField {...fieldProps}>
      {label ? (
        <Label className="field__label">
          {label}
          {optional ? <span className="field__opt"> · optional</span> : null}
        </Label>
      ) : null}
      <div className={inputClasses}>
        {icon ? <Icon name={icon} size={ICON_SIZE} /> : null}
        {prefix ? (
          <span className="input__prefix" aria-hidden="true">
            {prefix}
          </span>
        ) : null}
        <Input {...(rest as ComponentProps<typeof Input>)} />
        {action ? (
          <button
            type="button"
            className="input__action"
            onClick={action.onClick}
          >
            {action.label}
          </button>
        ) : null}
      </div>
      {error ? (
        <FieldError className="msg">{error}</FieldError>
      ) : hint ? (
        <Text slot="description" className="hint">
          {hint}
        </Text>
      ) : null}
    </AriaTextField>
  );
}
