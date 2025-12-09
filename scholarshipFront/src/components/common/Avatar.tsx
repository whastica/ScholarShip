import React from 'react';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  fallbackText?: string;
  className?: string;
  onClick?: () => void;
  variant?: 'gradient' | 'solid' | 'image';
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  size = 'md',
  fallbackText = 'U',
  className = '',
  onClick,
  variant = 'gradient',
}) => {
  const sizeStyles = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-24 h-24 text-2xl',
    '2xl': 'w-32 h-32 text-3xl',
  };

  const variantStyles = {
    gradient: 'bg-gradient-primary',
    solid: 'bg-primary-500',
    image: 'bg-gray-200',
  };

  const clickableStyle = onClick ? 'cursor-pointer hover:opacity-80 transition-opacity' : '';

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.style.display = 'none';
    const parent = e.currentTarget.parentElement;
    if (parent) {
      const fallback = parent.querySelector('.avatar-fallback');
      if (fallback) {
        (fallback as HTMLElement).style.display = 'flex';
      }
    }
  };

  return (
    <div 
      className={`${sizeStyles[size]} rounded-full overflow-hidden ${variantStyles[variant]} flex items-center justify-center font-bold text-white flex-shrink-0 ${clickableStyle} border-3 border-white shadow-card ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      ) : null}
      <div className="avatar-fallback flex items-center justify-center w-full h-full">
        {fallbackText}
      </div>
    </div>
  );
};
