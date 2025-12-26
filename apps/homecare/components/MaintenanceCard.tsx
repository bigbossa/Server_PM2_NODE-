import React from 'react';
import { Appliance, MaintenanceTask } from '../types';
import { calculateNextDueDate, getDaysRemaining, formatDateThai } from '../services/timeUtils';
import { CheckCircle2, AlertCircle, Calendar, Sparkles, Wind, Droplets, GlassWater, Clock } from 'lucide-react';

interface MaintenanceCardProps {
  appliance: Appliance;
  onUpdateTask: (applianceId: string, taskId: string) => void;
  onAskAI: (applianceName: string, taskName: string) => void;
}

const getIcon = (name: string) => {
  switch (name) {
    case 'Wind': return <Wind className="w-6 h-6" />;
    case 'Droplets': return <Droplets className="w-6 h-6" />;
    case 'GlassWater': return <GlassWater className="w-6 h-6" />;
    default: return <Wind className="w-6 h-6" />;
  }
};

const TaskItem: React.FC<{ 
  task: MaintenanceTask, 
  onComplete: () => void,
  onAskAI: () => void
}> = ({ task, onComplete, onAskAI }) => {
  const nextDueDate = calculateNextDueDate(task.lastPerformed, task.frequencyValue, task.frequencyUnit);
  const daysRemaining = getDaysRemaining(nextDueDate);

  let statusColor = 'bg-green-100 text-green-800 border-green-200';
  let statusText = 'ปกติ';
  
  if (daysRemaining < 0) {
    statusColor = 'bg-red-100 text-red-800 border-red-200';
    statusText = `เกินกำหนด ${Math.abs(daysRemaining)} วัน`;
  } else if (daysRemaining <= 7) {
    statusColor = 'bg-yellow-100 text-yellow-800 border-yellow-200';
    statusText = `ครบกำหนดใน ${daysRemaining} วัน`;
  } else {
    statusText = `อีก ${daysRemaining} วัน`;
  }

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between p-3 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow mb-3 gap-3">
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h4 className="font-semibold text-gray-800 text-sm">{task.name}</h4>
          <span className={`text-[10px] px-2 py-0.5 rounded-full border ${statusColor} font-medium whitespace-nowrap`}>
            {statusText}
          </span>
        </div>
        <div className="flex flex-col gap-1 text-gray-500 text-xs">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> ทุกๆ {task.frequencyValue} {
              task.frequencyUnit === 'days' ? 'วัน' : task.frequencyUnit === 'months' ? 'เดือน' : 'ปี'
            }
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" /> ล่าสุด: {formatDateThai(new Date(task.lastPerformed))}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-1 xl:mt-0">
        <button
          onClick={onAskAI}
          className="flex-1 xl:flex-none flex items-center justify-center gap-1 px-2 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors border border-blue-200"
          title="วิธีทำ (AI)"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>วิธีทำ</span>
        </button>
        <button
          onClick={onComplete}
          className="flex-1 xl:flex-none flex items-center justify-center gap-1 px-2 py-1.5 text-xs font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-md shadow-sm active:transform active:scale-95 transition-all"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>ทำแล้ว</span>
        </button>
      </div>
    </div>
  );
};

export const MaintenanceCard: React.FC<MaintenanceCardProps> = ({ appliance, onUpdateTask, onAskAI }) => {
  // Determine overall status based on most urgent task
  let urgentCount = 0;
  appliance.tasks.forEach(t => {
    const due = calculateNextDueDate(t.lastPerformed, t.frequencyValue, t.frequencyUnit);
    if (getDaysRemaining(due) <= 7) urgentCount++;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all h-full flex flex-col">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${urgentCount > 0 ? 'bg-red-100 text-red-600' : 'bg-teal-100 text-teal-600'}`}>
            {getIcon(appliance.iconName)}
          </div>
          <div className="overflow-hidden">
            <h3 className="font-bold text-gray-800 text-base truncate" title={appliance.name}>{appliance.name}</h3>
            <p className="text-gray-500 text-[10px]">
              {appliance.tasks.length} รายการ
            </p>
          </div>
        </div>
        {urgentCount > 0 && (
          <div className="flex-shrink-0 flex items-center gap-1 text-red-600 bg-red-50 px-2 py-0.5 rounded-full text-[10px] font-bold border border-red-100 animate-pulse">
            <AlertCircle className="w-3 h-3" />
            <span>{urgentCount}</span>
          </div>
        )}
      </div>
      <div className="p-3 bg-gray-50/30 flex-1">
        {appliance.tasks.map(task => (
          <TaskItem 
            key={task.id} 
            task={task} 
            onComplete={() => onUpdateTask(appliance.id, task.id)}
            onAskAI={() => onAskAI(appliance.name, task.name)}
          />
        ))}
      </div>
    </div>
  );
};
