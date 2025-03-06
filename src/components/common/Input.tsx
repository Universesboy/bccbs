import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  fullWidth = true,
  className = '',
  labelClassName = '',
  inputClassName = '',
  ...props
}) => {
  const wrapperClasses = `${fullWidth ? 'w-full' : ''} ${className}`;
  const labelClasses = `block text-sm font-medium text-gray-700 mb-1 ${labelClassName}`;
  
  const baseInputClasses = 'rounded-md shadow-sm border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary transition';
  const errorInputClasses = error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : '';
  const widthClasses = fullWidth ? 'w-full' : '';
  
  const combinedInputClasses = `${baseInputClasses} ${errorInputClasses} ${widthClasses} ${inputClassName}`;
  
  return (
    <div className={wrapperClasses}>
      {label && (
        <label htmlFor={props.id} className={labelClasses}>
          {label}
        </label>
      )}
      <input
        className={combinedInputClasses}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Input; 