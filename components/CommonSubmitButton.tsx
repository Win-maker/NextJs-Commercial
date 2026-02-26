import React, { InputHTMLAttributes } from "react";

interface CommonSubmitButtonProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  className?: string;
  disabled?: boolean;
}
const CommonSubmitButton = ({
  label,
  className,
  disabled,
}: CommonSubmitButtonProps) => {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`
        w-full
        bg-blue-400 
        text-white 
        flex 
        justify-center 
        items-center 
        px-4 
        rounded-lg 
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${className}     
      `}
    >
      {label}
    </button>
  );
};

export default CommonSubmitButton;
