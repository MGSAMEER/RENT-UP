import React from 'react';

const Loading = ({ 
  size = 'medium', 
  variant = 'spinner', 
  overlay = false,
  text = '',
  className = '',
  ...props 
}) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const Spinner = () => (
    <div className={`animate-spin rounded-full border-2 border-gray-300 border-t-blue-600 ${sizeClasses[size]}`} />
  );

  const Dots = () => (
    <div className="flex space-x-1">
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
    </div>
  );

  const Pulse = () => (
    <div className={`bg-blue-600 rounded-full animate-pulse ${sizeClasses[size]}`} />
  );

  const Bars = () => (
    <div className="flex space-x-1">
      <div className="w-1 h-6 bg-blue-600 animate-pulse" style={{ animationDelay: '0ms' }} />
      <div className="w-1 h-6 bg-blue-600 animate-pulse" style={{ animationDelay: '150ms' }} />
      <div className="w-1 h-6 bg-blue-600 animate-pulse" style={{ animationDelay: '300ms' }} />
      <div className="w-1 h-6 bg-blue-600 animate-pulse" style={{ animationDelay: '450ms' }} />
    </div>
  );

  const renderVariant = () => {
    switch (variant) {
      case 'dots':
        return <Dots />;
      case 'pulse':
        return <Pulse />;
      case 'bars':
        return <Bars />;
      default:
        return <Spinner />;
    }
  };

  const content = (
    <div className={`flex flex-col items-center justify-center ${className}`} {...props}>
      {renderVariant()}
      {text && <p className="mt-2 text-sm text-gray-600">{text}</p>}
    </div>
  );

  if (overlay) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50">
        {content}
      </div>
    );
  }

  return content;
};

// Inline loading component for buttons
const InlineLoading = ({ size = 'small', className = '' }) => (
  <div className={`animate-spin rounded-full border-2 border-white border-t-transparent ${
    size === 'small' ? 'w-4 h-4' : 'w-5 h-5'
  } ${className}`} />
);

// Page loading component
const PageLoading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <Loading size="large" />
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  </div>
);

// Card loading skeleton
const CardSkeleton = ({ className = '' }) => (
  <div className={`animate-pulse ${className}`}>
    <div className="bg-gray-300 rounded-lg h-48 mb-4"></div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
      <div className="h-4 bg-gray-300 rounded w-1/2"></div>
      <div className="h-4 bg-gray-300 rounded w-2/3"></div>
    </div>
  </div>
);

// List loading skeleton
const ListSkeleton = ({ items = 3, className = '' }) => (
  <div className={`space-y-4 ${className}`}>
    {Array.from({ length: items }).map((_, index) => (
      <div key={index} className="animate-pulse flex space-x-4">
        <div className="rounded-full bg-gray-300 h-12 w-12"></div>
        <div className="flex-1 space-y-2 py-1">
          <div className="h-4 bg-gray-300 rounded w-3/4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        </div>
      </div>
    ))}
  </div>
);

Loading.Inline = InlineLoading;
Loading.Page = PageLoading;
Loading.CardSkeleton = CardSkeleton;
Loading.ListSkeleton = ListSkeleton;

export default Loading;
