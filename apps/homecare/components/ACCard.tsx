import React from 'react';
import { Appliance } from '../types';

interface ACCardProps {
  appliance: Appliance;
  onClick: () => void;
}

export const ACCard: React.FC<ACCardProps> = ({ appliance, onClick }) => {
  const { acDetails } = appliance;

  // Fallback if details are missing (though constant generation ensures they exist)
  if (!acDetails) {
    return (
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-center">
        <span className="text-gray-400">ข้อมูลไม่ครบถ้วน</span>
      </div>
    );
  }

  return (
    <div 
      onClick={onClick}
      className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between aspect-[3/4] relative group"
    >
      {/* Top Row */}
      <div className="flex justify-between items-start">
        <span className="font-bold text-xl md:text-2xl text-gray-900 tracking-tight font-sans">
          {acDetails.sequenceNo}
        </span>
        <span className="font-bold text-xl md:text-2xl text-gray-900 tracking-tight font-sans">
          {acDetails.location}
        </span>
      </div>

      {/* Center - Room Name */}
      <div className="flex-1 flex items-center justify-center text-center py-4">
        <h3 className="font-bold text-4xl md:text-5xl text-gray-900 leading-tight break-words font-sans">
          {acDetails.roomName.split(' ').map((word, i) => (
             <span key={i} className="block">{word}</span>
          ))}
        </h3>
      </div>

      {/* Bottom Row */}
      <div className="flex justify-between items-end">
        <span className="font-bold text-xl md:text-2xl text-gray-900 tracking-tight font-sans">
          {acDetails.btu}
        </span>
        <span className="font-bold text-xl md:text-2xl text-gray-900 tracking-tight font-sans">
          {acDetails.installDate}
        </span>
      </div>
      
      {/* Hover hint */}
      <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 transition-colors rounded-2xl pointer-events-none" />
    </div>
  );
};
