import type { ComponentProps, TextareaHTMLAttributes } from 'react';
import {
  FieldError,
  Label,
  Text,
  TextArea as AriaTextArea,
  TextField as AriaTextField,
} from 'react-aria-components';
import '../TextField/TextField.css';
import './TextArea.css';

export interface TextAreaProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'value' | 'onChange'
> {
  label?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}

export function TextArea({
  label,
  hint,
  error,
  optional = false,
  value,
  onChange,
  disabled,
  required,
  className,
  ...rest
}: TextAreaProps): React.ReactElement {
  const fieldClasses = ['field', className ?? null]
    .filter((v): v is string => Boolean(v))
    .join(' ');
  const textareaClasses = ['textarea', error ? 'textarea--bad' : null]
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
      <AriaTextArea
        className={textareaClasses}
        rows={3}
        {...(rest as ComponentProps<typeof AriaTextArea>)}
      />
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
