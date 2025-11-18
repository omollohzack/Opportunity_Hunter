
import React from 'react';
import { Opportunity } from '../types';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

interface OpportunityCardProps {
  opportunity: Opportunity;
}

const OpportunityCard: React.FC<OpportunityCardProps> = ({ opportunity }) => {
  return (
    <div className="bg-gray-800 border border-gray-700 p-4 rounded-lg hover:border-green-500 transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-2">
        <span className="bg-green-900 text-green-300 text-xs font-semibold px-2 py-1 rounded-full uppercase self-start">
          r/{opportunity.source}
        </span>
        <span className="text-gray-500 text-xs whitespace-nowrap">{opportunity.time}</span>
      </div>
      <h2 className="text-lg font-bold mt-2 text-white">
        <a href={opportunity.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
          {opportunity.title}
        </a>
      </h2>
      <p className="text-gray-400 mt-3 border-l-2 border-green-500/50 pl-3 italic text-sm">
        <span className="font-semibold text-gray-300">AI Analysis:</span> {opportunity.summary}
      </p>
      <div className="mt-4">
        <a
          href={opportunity.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-4 py-2 rounded-md transition-colors"
        >
          View Opportunity
          <ArrowRightIcon />
        </a>
      </div>
    </div>
  );
};

export default OpportunityCard;
