import { type ReactNode } from 'react';

interface TailwindButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  outline?: boolean;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  onClick?: () => void;
  className?: string;
}

const getVariantClasses = (variant: string, outline: boolean) => {
  const baseClasses =
    'font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

  if (outline) {
    const outlineVariants = {
      primary:
        'border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white focus:ring-blue-500',
      secondary:
        'border-2 border-gray-500 text-gray-500 hover:bg-gray-500 hover:text-white focus:ring-gray-500',
      success:
        'border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white focus:ring-green-500',
      warning:
        'border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white focus:ring-yellow-500',
      danger:
        'border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white focus:ring-red-500',
      info: 'border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white focus:ring-cyan-500',
    };
    return `${baseClasses} ${
      outlineVariants[variant as keyof typeof outlineVariants]
    }`;
  }

  const solidVariants = {
    primary:
      'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 focus:ring-blue-500 shadow-lg hover:shadow-xl',
    secondary:
      'bg-gradient-to-r from-gray-500 to-gray-600 text-white hover:from-gray-600 hover:to-gray-700 focus:ring-gray-500 shadow-lg hover:shadow-xl',
    success:
      'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 focus:ring-green-500 shadow-lg hover:shadow-xl',
    warning:
      'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white hover:from-yellow-600 hover:to-yellow-700 focus:ring-yellow-500 shadow-lg hover:shadow-xl',
    danger:
      'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 focus:ring-red-500 shadow-lg hover:shadow-xl',
    info: 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white hover:from-cyan-600 hover:to-cyan-700 focus:ring-cyan-500 shadow-lg hover:shadow-xl',
  };

  return `${baseClasses} ${
    solidVariants[variant as keyof typeof solidVariants]
  }`;
};

const getSizeClasses = (size: string) => {
  const sizeVariants = {
    xs: 'px-2.5 py-1.5 text-xs',
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl',
  };
  return sizeVariants[size as keyof typeof sizeVariants];
};

const getRoundedClasses = (rounded: string) => {
  const roundedVariants = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };
  return roundedVariants[rounded as keyof typeof roundedVariants];
};

export default function TailwindButton({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  outline = false,
  rounded = 'md',
  onClick,
  className = '',
}: TailwindButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none';
  const variantClasses = getVariantClasses(variant, outline);
  const sizeClasses = getSizeClasses(size);
  const roundedClasses = getRoundedClasses(rounded);

  const allClasses =
    `${baseClasses} ${variantClasses} ${sizeClasses} ${roundedClasses} ${className}`.trim();

  return (
    <button
      className={allClasses}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
