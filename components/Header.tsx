
import React from 'react';
import LoadingSpinner from './LoadingSpinner';
import { ClockIcon } from './icons/ClockIcon';

interface HeaderProps {
  lastUpdated: Date | null;
  isLoading: boolean;
}

const Header: React.FC<HeaderProps> = ({ lastUpdated, isLoading }) => {
  return (
    <header className="mb-6 sm:mb-8 border-b border-gray-700 pb-4">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-green-400">Opportunity Hunter AI</h1>
        {lastUpdated && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
             <ClockIcon />
            <span>
              Last Updated: {lastUpdated.toLocaleTimeString()}
            </span>
            {isLoading && <LoadingSpinner small={true} />}
          </div>
        )}
      </div>
       <p className="text-gray-400 mt-2 text-sm">AI-powered scanner for Reddit's best opportunities.</p>
    </header>
  );
};

export default Header;
