import { Button as AriaButton, ToggleButton } from 'react-aria-components';
import './ChoiceChips.css';

type Option = string | { value: string; label: string };

export interface ChoiceChipsProps {
  options: Option[];
  value: string | string[];
  onChange: (value: string) => void;
  multiple?: boolean;
  onAdd?: () => void;
  addLabel?: string;
  label?: string;
}

function optionValue(option: Option): string {
  return typeof option === 'string' ? option : option.value;
}

function optionLabel(option: Option): string {
  return typeof option === 'string' ? option : option.label;
}

export function ChoiceChips({
  options,
  value,
  onChange,
  multiple = false,
  onAdd,
  addLabel,
  label,
}: ChoiceChipsProps): React.ReactElement {
  const isOn = (optionId: string): boolean =>
    multiple
      ? Array.isArray(value) && value.includes(optionId)
      : value === optionId;

  return (
    <div className="pills" role="group" aria-label={label}>
      {options.map((option) => {
        const optionId = optionValue(option);
        return (
          <ToggleButton
            key={optionId}
            className="pill"
            isSelected={isOn(optionId)}
            onChange={() => onChange(optionId)}
          >
            {optionLabel(option)}
          </ToggleButton>
        );
      })}
      {onAdd ? (
        <AriaButton className="pill pill--add" onPress={onAdd}>
          ＋ {addLabel ?? 'New'}
        </AriaButton>
      ) : null}
    </div>
  );
}
