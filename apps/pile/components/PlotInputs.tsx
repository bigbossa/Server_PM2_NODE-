import React from 'react';

interface PlotInputsProps {
  xValue: number;
  yValue: number;
  onXChange: (val: number) => void;
  onYChange: (val: number) => void;
}

export const PlotInputs: React.FC<PlotInputsProps> = ({ xValue, yValue, onXChange, onYChange }) => {
  const MAX_VAL = 10;
  const MIN_VAL = 0;

  const handleChange = (setter: (val: number) => void, valStr: string) => {
    let val = parseFloat(valStr);
    if (isNaN(val)) val = 0;
    // Round to nearest integer to snap to grid
    val = Math.round(val);
    setter(val);
  };

  return (
    <div className="space-y-6">
      {/* X Axis Input */}
      <div>
        <label htmlFor="x-axis" className="block text-sm font-medium text-slate-700 mb-1">
          แกนแข็ง (Strong Axis) - X
        </label>
        <div className="flex items-center gap-3">
          <input
            id="x-axis"
            type="number"
            step="1"
            min={MIN_VAL}
            max={MAX_VAL}
            value={xValue}
            onChange={(e) => handleChange(onXChange, e.target.value)}
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
          />
          <span className="text-slate-500 text-sm w-8">cm.</span>
        </div>
        <input 
          type="range" 
          min={MIN_VAL} 
          max={MAX_VAL} 
          step="1" 
          value={xValue > MAX_VAL ? MAX_VAL : xValue}
          onChange={(e) => handleChange(onXChange, e.target.value)}
          className="w-full mt-2 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
      </div>

      {/* Y Axis Input */}
      <div>
        <label htmlFor="y-axis" className="block text-sm font-medium text-slate-700 mb-1">
          แกนอ่อน (Weak Axis) - Y
        </label>
        <div className="flex items-center gap-3">
          <input
            id="y-axis"
            type="number"
            step="1"
            min={MIN_VAL}
            max={MAX_VAL}
            value={yValue}
            onChange={(e) => handleChange(onYChange, e.target.value)}
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
          />
          <span className="text-slate-500 text-sm w-8">cm.</span>
        </div>
        <input 
          type="range" 
          min={MIN_VAL} 
          max={MAX_VAL} 
          step="1" 
          value={yValue > MAX_VAL ? MAX_VAL : yValue}
          onChange={(e) => handleChange(onYChange, e.target.value)}
          className="w-full mt-2 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
      </div>

      {/* Status */}
      <div className="pt-4 border-t border-slate-100">
         <div className="flex justify-between text-sm">
            <span className="text-slate-500">Current Point:</span>
            <span className="font-mono font-medium text-indigo-700">({xValue.toFixed(2)}, {yValue.toFixed(2)})</span>
         </div>
      </div>
    </div>
  );
};