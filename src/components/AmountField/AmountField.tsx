import type { ComponentProps, InputHTMLAttributes } from 'react';
import {
  FieldError,
  Input,
  Label,
  NumberField,
  Text,
} from 'react-aria-components';
import '../TextField/TextField.css';
import './AmountField.css';

const DECIMAL_PLACES = 2;

export interface AmountFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange'
> {
  label?: string;
  error?: string;
  hint?: string;
  currency?: string;
  value?: number;
  onChange?: (value: number) => void;
}

export function AmountField({
  label,
  error,
  hint,
  currency = '$',
  value,
  onChange,
  disabled,
  className,
  ...rest
}: AmountFieldProps): React.ReactElement {
  const fieldClasses = ['amount', className ?? null]
    .filter((v): v is string => Boolean(v))
    .join(' ');
  const boxClasses = ['amount__box', error ? 'amount__box--bad' : null]
    .filter((v): v is string => Boolean(v))
    .join(' ');

  const fieldProps = {
    value,
    onChange,
    isDisabled: disabled,
    isInvalid: Boolean(error),
    formatOptions: {
      minimumFractionDigits: DECIMAL_PLACES,
      maximumFractionDigits: DECIMAL_PLACES,
    },
    className: fieldClasses,
  } as ComponentProps<typeof NumberField>;

  return (
    <NumberField {...fieldProps}>
      <Label className="field__label">{label || 'Amount'}</Label>
      <div className={boxClasses}>
        <span className="amount__cur" aria-hidden="true">
          {currency}
        </span>
        <Input placeholder="0.00" {...(rest as ComponentProps<typeof Input>)} />
      </div>
      {error ? (
        <FieldError className="msg">{error}</FieldError>
      ) : hint ? (
        <Text slot="description" className="hint">
          {hint}
        </Text>
      ) : null}
    </NumberField>
  );
}
