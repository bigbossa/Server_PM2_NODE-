import React, { useState } from 'react';
import { PileGraph } from './components/PileGraph';
import { PlotInputs } from './components/PlotInputs';
import { Header } from './components/Header';

export default function App() {
  const [xValue, setXValue] = useState<number>(3);
  const [yValue, setYValue] = useState<number>(3);

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      <Header />
      
      <main className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        
        {/* Left Column: Inputs & Controls */}
        <div className="lg:col-span-1 space-y-6 order-2 lg:order-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Input Values
            </h2>
            <PlotInputs 
              xValue={xValue} 
              yValue={yValue} 
              onXChange={setXValue} 
              onYChange={setYValue} 
            />
          </div>

          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 text-sm text-blue-800">
            <p className="font-medium mb-1">คำแนะนำ (Instructions):</p>
            <ul className="list-disc list-inside space-y-1 text-blue-700/80">
              <li>ระบุค่า <strong>แกนแข็ง (Strong Axis)</strong> ในช่อง X</li>
              <li>ระบุค่า <strong>แกนอ่อน (Weak Axis)</strong> ในช่อง Y</li>
              <li>จุดสีแดงจะปรากฏบนกราฟเพื่อแสดงตำแหน่ง</li>
            </ul>
          </div>
        </div>

        {/* Right Column: The Graph Visualization */}
        <div className="lg:col-span-2 order-1 lg:order-2">
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-medium text-slate-700">Interaction Diagram Visualization</h3>
                <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">Scale: 0-10cm</span>
             </div>
             <div className="p-4 sm:p-6 flex justify-center bg-slate-50">
               <PileGraph x={xValue} y={yValue} />
             </div>
          </div>
        </div>

      </main>
    </div>
  );
}