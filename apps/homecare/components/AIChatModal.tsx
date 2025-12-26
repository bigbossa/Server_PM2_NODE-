import React, { useEffect, useState } from 'react';
import { X, Sparkles, Loader2 } from 'lucide-react';
import { getMaintenanceAdvice } from '../services/geminiService';

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  applianceName: string;
  taskName: string;
}

export const AIChatModal: React.FC<AIChatModalProps> = ({ isOpen, onClose, applianceName, taskName }) => {
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string>('');

  useEffect(() => {
    if (isOpen && applianceName && taskName) {
      setLoading(true);
      setAdvice('');
      getMaintenanceAdvice(applianceName, taskName)
        .then((result) => {
          setAdvice(result);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [isOpen, applianceName, taskName]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-500 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-300" />
            <h3 className="font-bold text-lg">คำแนะนำจาก AI</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">
          <h4 className="font-semibold text-gray-800 text-lg mb-2">{taskName}</h4>
          <p className="text-gray-500 text-sm mb-4">สำหรับ: {applianceName}</p>
          
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-8 text-blue-500">
                <Loader2 className="w-8 h-8 animate-spin mb-2" />
                <p>กำลังวิเคราะห์และเขียนคำแนะนำ...</p>
              </div>
            ) : (
              <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line">
                {advice}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 text-right">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
};
