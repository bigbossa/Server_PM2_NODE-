import React from 'react';
import { LayoutDashboard, Wind, Droplets } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  onChangeView: (view: any) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onChangeView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'ภาพรวม', icon: LayoutDashboard },
    { id: 'acs', label: 'แอร์', icon: Wind },
    { id: 'water', label: 'เครื่องกรองน้ำ', icon: Droplets },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center px-2 py-3">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`flex flex-col items-center gap-1 min-w-[64px] transition-colors relative ${
              currentView === item.id ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {currentView === item.id && (
              <span className="absolute -top-3 w-8 h-1 bg-blue-600 rounded-b-full"></span>
            )}
            <item.icon className={`w-6 h-6`} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
