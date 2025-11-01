import React from 'react';
import type { CheckboxOption } from '../types';

interface CheckboxGroupProps {
  options: CheckboxOption[];
  selectedOptions: string[];
  onChange: (selected: string[]) => void;
  disabled: boolean;
}

const CheckboxWithTooltip: React.FC<{
  option: CheckboxOption;
  isChecked: boolean;
  onToggle: (id: string) => void;
  disabled: boolean;
}> = ({ option, isChecked, onToggle, disabled }) => {
  return (
    <div className="relative group flex items-center">
      <input
        id={option.id}
        type="checkbox"
        checked={isChecked}
        onChange={() => onToggle(option.id)}
        disabled={disabled}
        className="w-5 h-5 text-amber-600 bg-slate-700 border-slate-600 rounded focus:ring-amber-500 focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed"
      />
      <label
        htmlFor={option.id}
        className={`ml-3 text-sm font-medium ${disabled ? 'text-slate-500' : 'text-slate-300'}`}
      >
        {option.label}
      </label>
      <div className="absolute left-0 -top-2 transform -translate-y-full w-max max-w-xs p-2 text-xs text-white bg-slate-900 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10 border border-amber-500/50">
        {option.description}
      </div>
    </div>
  );
};


export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({ options, selectedOptions, onChange, disabled }) => {

  const handleToggle = (id: string) => {
    const newSelection = selectedOptions.includes(id)
      ? selectedOptions.filter(item => item !== id)
      : [...selectedOptions, id];
    onChange(newSelection);
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {options.map((option) => (
        <CheckboxWithTooltip
          key={option.id}
          option={option}
          isChecked={selectedOptions.includes(option.id)}
          onToggle={handleToggle}
          disabled={disabled}
        />
      ))}
    </div>
  );
};