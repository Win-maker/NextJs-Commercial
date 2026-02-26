'use client';

import  { forwardRef, InputHTMLAttributes } from 'react'

interface CommonInputProps extends InputHTMLAttributes<HTMLInputElement>  {
    label: string,
    type :string,
    placeholder? : string,
    className? : string,
    error? : string,
    disabled? : boolean,
}

const CommonInput = forwardRef<HTMLInputElement, CommonInputProps>(
    ({label,type, placeholder, error,disabled,  className, ...props },ref) => {

  return (
    <div className='flex flex-col gap-1'>
      {
        label && (
            <label className='text-sm font-medium text-white'>{label}</label>
        )
      }
      <input 
      ref= {ref}
      type = {type}
      className={
        `px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500
        ${error ? "border-red-500": "border-gray-300"}
        ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}
        ${className || ""}`
      }
      placeholder={placeholder}
      disabled = {disabled}
      {...props}
      />
      {error && <span className='text-sm text-red-500'>{error}</span>}
    </div>
  );
}
);

CommonInput.displayName = 'CommonInput';

export default CommonInput
