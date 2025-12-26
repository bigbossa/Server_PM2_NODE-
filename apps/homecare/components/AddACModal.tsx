import React, { useState } from 'react';
import { X, Save, Wind } from 'lucide-react';

interface AddACModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: ACFormData) => void;
  nextSequence: number;
}

export interface ACFormData {
  roomName: string;
  floor: string;
  roomNo: string;
  btu: string;
  installMonth: string;
  installYear: string;
}

export const AddACModal: React.FC<AddACModalProps> = ({ isOpen, onClose, onAdd, nextSequence }) => {
  const [formData, setFormData] = useState<ACFormData>({
    roomName: '',
    floor: '',
    roomNo: '',
    btu: '12,000',
    installMonth: String(new Date().getMonth() + 1).padStart(2, '0'),
    installYear: String(new Date().getFullYear()),
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    // Reset form after submission if needed, or just rely on unmount
    setFormData({
      roomName: '',
      floor: '',
      roomNo: '',
      btu: '12,000',
      installMonth: String(new Date().getMonth() + 1).padStart(2, '0'),
      installYear: String(new Date().getFullYear()),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-in fade-in duration-200 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-500 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-1.5 rounded-lg">
              <Wind className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold text-lg">เพิ่มแอร์ใหม่ (NO.{nextSequence.toString().padStart(2, '0')})</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          
          {/* Room Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อห้อง</label>
            <input
              required
              type="text"
              name="roomName"
              value={formData.roomName}
              onChange={handleChange}
              placeholder="เช่น Gym Room 1, Master Bedroom"
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* Location Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ชั้น (Floor)</label>
              <input
                required
                type="number"
                name="floor"
                value={formData.floor}
                onChange={handleChange}
                placeholder="เช่น 1, 2"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">เลขห้อง (No.)</label>
              <input
                required
                type="text"
                name="roomNo"
                value={formData.roomNo}
                onChange={handleChange}
                placeholder="เช่น 11, A1"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          {/* BTU */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ขนาด BTU</label>
            <select
              name="btu"
              value={formData.btu}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            >
              {['9,000', '12,000', '15,000', '18,000', '24,000', '30,000', '36,000', '48,000'].map(btu => (
                <option key={btu} value={btu}>{btu} BTU</option>
              ))}
            </select>
          </div>

          {/* Install Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">เดือนที่ติดตั้ง</label>
              <select
                name="installMonth"
                value={formData.installMonth}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                  <option key={m} value={m.toString().padStart(2, '0')}>
                    {m.toString().padStart(2, '0')}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ปีที่ติดตั้ง (ค.ศ.)</label>
              <input
                required
                type="number"
                name="installYear"
                value={formData.installYear}
                onChange={handleChange}
                placeholder="เช่น 2025"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          <div className="pt-4 flex gap-3">
             <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition font-medium"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-xl hover:shadow-lg hover:from-blue-700 hover:to-teal-700 transition font-medium flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              บันทึก
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
