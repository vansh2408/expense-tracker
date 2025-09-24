import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input = ({ label, ...props }: InputProps) => {
  return (
    <div className="flex flex-col">
      <label className="mb-1 text-gray-700">{label}</label>
      <input
        className="border border-gray-300 rounded-md p-2"
        {...props}
      />
    </div>
  );
};

export default Input;
