
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full text-center py-6 px-4">
      <p className="text-gray-500 dark:text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} AgroAI. All rights reserved. For informational purposes only.
      </p>
    </footer>
  );
};
