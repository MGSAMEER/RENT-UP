import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  variant = 'default',
  hover = false,
  padding = 'default',
  shadow = 'default',
  onClick,
  ...props 
}) => {
  const baseClasses = "bg-white rounded-lg transition-all duration-200";
  
  const variantClasses = {
    default: "border border-gray-200",
    outlined: "border-2 border-gray-200",
    elevated: "border-0",
    ghost: "border-0 bg-transparent",
    gradient: "border-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white",
    feature: "border-2 border-blue-200 bg-blue-50",
    success: "border-2 border-green-200 bg-green-50",
    warning: "border-2 border-yellow-200 bg-yellow-50",
    danger: "border-2 border-red-200 bg-red-50"
  };

  const paddingClasses = {
    none: "p-0",
    small: "p-3",
    default: "p-4",
    large: "p-6",
    xl: "p-8"
  };

  const shadowClasses = {
    none: "shadow-none",
    small: "shadow-sm",
    default: "shadow-md",
    large: "shadow-lg",
    xl: "shadow-xl"
  };

  const hoverClasses = hover ? "hover:shadow-lg hover:scale-105 cursor-pointer" : "";
  const clickableClasses = onClick ? "cursor-pointer" : "";

  const cardClasses = `
    ${baseClasses}
    ${variantClasses[variant] || variantClasses.default}
    ${paddingClasses[padding] || paddingClasses.default}
    ${shadowClasses[shadow] || shadowClasses.default}
    ${hoverClasses}
    ${clickableClasses}
    ${className}
  `.trim();

  return (
    <div 
      className={cardClasses}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`mb-4 ${className}`} {...props}>
    {children}
  </div>
);

const CardTitle = ({ children, className = '', as: Component = 'h3', ...props }) => (
  <Component className={`text-lg font-semibold text-gray-900 ${className}`} {...props}>
    {children}
  </Component>
);

const CardSubtitle = ({ children, className = '', ...props }) => (
  <p className={`text-sm text-gray-600 ${className}`} {...props}>
    {children}
  </p>
);

const CardContent = ({ children, className = '', ...props }) => (
  <div className={`${className}`} {...props}>
    {children}
  </div>
);

const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`mt-4 pt-4 border-t border-gray-200 ${className}`} {...props}>
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Subtitle = CardSubtitle;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;
