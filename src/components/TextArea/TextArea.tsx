import {
  FieldError,
  Label,
  Text,
  TextArea as AriaTextArea,
  TextField as AriaTextField,
} from 'react-aria-components';
import '../TextField/TextField.css';
import './TextArea.css';

export interface TextAreaProps {
  label?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  maxLength?: number;
  autoFocus?: boolean;
}

export function TextArea({
  label,
  hint,
  error,
  optional = false,
  value,
  onChange,
  disabled = false,
  required = false,
  className,
  id,
  name,
  placeholder,
  maxLength,
  autoFocus = false,
}: TextAreaProps): React.ReactElement {
  const fieldClasses = ['field', className ?? null]
    .filter((v): v is string => Boolean(v))
    .join(' ');
  const textareaClasses = ['textarea', error ? 'textarea--bad' : null]
    .filter((v): v is string => Boolean(v))
    .join(' ');

  const fieldOptionalProps = {
    ...(id !== undefined ? { id } : {}),
    ...(value !== undefined ? { value } : {}),
  };
  const textareaOptionalProps = {
    ...(name !== undefined ? { name } : {}),
    ...(placeholder !== undefined ? { placeholder } : {}),
    ...(maxLength !== undefined ? { maxLength } : {}),
  };

  return (
    <AriaTextField
      {...fieldOptionalProps}
      onChange={(next) => onChange?.(next)}
      isDisabled={disabled}
      isRequired={required}
      isInvalid={Boolean(error)}
      className={fieldClasses}
    >
      {label ? (
        <Label className="field__label">
          {label}
          {optional ? <span className="field__opt"> · optional</span> : null}
        </Label>
      ) : null}
      <AriaTextArea
        className={textareaClasses}
        rows={3}
        autoFocus={autoFocus}
        {...textareaOptionalProps}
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
