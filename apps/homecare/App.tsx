import React, { useState, useEffect } from 'react';
import { INITIAL_APPLIANCES, APP_STORAGE_KEY } from './constants';
import { Appliance } from './types';
import { MaintenanceCard } from './components/MaintenanceCard';
import { ACCard } from './components/ACCard';
import { AIChatModal } from './components/AIChatModal';
import { AddACModal, ACFormData } from './components/AddACModal';
import { LoginPage } from './components/LoginPage';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { Wrench, RotateCcw, LogOut, X, Plus } from 'lucide-react';

type ViewState = 'dashboard' | 'acs' | 'water';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [appliances, setAppliances] = useState<Appliance[]>([]);
  const [selectedAppliance, setSelectedAppliance] = useState<Appliance | null>(null);
  const [modalState, setModalState] = useState<{ isOpen: boolean; applianceName: string; taskName: string }>({
    isOpen: false,
    applianceName: '',
    taskName: '',
  });
  const [isAddACModalOpen, setIsAddACModalOpen] = useState(false);

  useEffect(() => {
    const session = sessionStorage.getItem('homecare_session');
    if (session === 'active') {
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    const storedData = localStorage.getItem(APP_STORAGE_KEY);
    if (storedData) {
      try {
        setAppliances(JSON.parse(storedData));
      } catch (e) {
        console.error("Failed to parse stored data", e);
        setAppliances(INITIAL_APPLIANCES);
      }
    } else {
      setAppliances(INITIAL_APPLIANCES);
    }
  }, []);

  useEffect(() => {
    if (appliances.length > 0) {
      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(appliances));
    }
  }, [appliances]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    sessionStorage.setItem('homecare_session', 'active');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('homecare_session');
  };

  const handleUpdateTask = (applianceId: string, taskId: string) => {
    const today = new Date().toISOString();
    setAppliances(prev => prev.map(app => {
      if (app.id !== applianceId) return app;
      return {
        ...app,
        tasks: app.tasks.map(task => {
          if (task.id !== taskId) return task;
          return { ...task, lastPerformed: today };
        })
      };
    }));
    
    // Update selected appliance as well if it's open
    if (selectedAppliance && selectedAppliance.id === applianceId) {
       setSelectedAppliance(prev => prev ? ({
         ...prev,
         tasks: prev.tasks.map(task => {
           if (task.id !== taskId) return task;
           return { ...task, lastPerformed: today };
         })
       }) : null);
    }
  };

  const handleAddAC = (data: ACFormData) => {
    const airConditioners = appliances.filter(a => a.category === 'air_conditioner');
    
    // Determine next sequence number
    let maxSeq = 0;
    airConditioners.forEach(ac => {
      if (ac.acDetails?.sequenceNo) {
        const match = ac.acDetails.sequenceNo.match(/NO\.(\d+)/);
        if (match) {
          const num = parseInt(match[1], 10);
          if (!isNaN(num) && num > maxSeq) maxSeq = num;
        }
      }
    });
    const nextSeq = maxSeq + 1;
    const newId = `ac-new-${Date.now()}`;
    const today = new Date().toISOString();

    const newAC: Appliance = {
      id: newId,
      name: `แอร์ ${data.roomName}`,
      category: 'air_conditioner',
      iconName: 'Wind',
      acDetails: {
        sequenceNo: `NO.${nextSeq.toString().padStart(2, '0')}`,
        location: `FL.${data.floor}/${data.roomNo}`,
        roomName: data.roomName,
        btu: `${data.btu} BTU`,
        installDate: `${data.installMonth}/${data.installYear}`
      },
      tasks: [
        {
          id: `t-${newId}-1`,
          name: 'ล้างหน้ากากแอร์',
          frequencyValue: 2,
          frequencyUnit: 'months',
          lastPerformed: today
        },
        {
          id: `t-${newId}-2`,
          name: 'ล้างคอยล์ (ล้างใหญ่)',
          frequencyValue: 6,
          frequencyUnit: 'months',
          lastPerformed: today
        }
      ]
    };

    setAppliances(prev => [...prev, newAC]);
    setIsAddACModalOpen(false);
  };

  const handleResetData = () => {
    if (window.confirm('คุณแน่ใจหรือไม่ที่จะรีเซ็ตข้อมูลทั้งหมด? การกระทำนี้ไม่สามารถย้อนกลับได้')) {
      setAppliances(INITIAL_APPLIANCES);
      setSelectedAppliance(null);
    }
  };

  const openAIModal = (applianceName: string, taskName: string) => {
    setModalState({ isOpen: true, applianceName, taskName });
  };

  const closeAIModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  // Helper to render a grid of standard cards
  const renderMaintenanceGrid = (items: Appliance[]) => {
    if (items.length === 0) return <div className="text-gray-400 text-center py-10">ไม่พบรายการอุปกรณ์</div>;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 animate-in fade-in duration-300">
        {items.map(appliance => (
          <MaintenanceCard 
            key={appliance.id} 
            appliance={appliance} 
            onUpdateTask={handleUpdateTask}
            onAskAI={openAIModal}
          />
        ))}
      </div>
    );
  };

  // Helper to render grid of AC specific cards
  const renderACGrid = (items: Appliance[]) => {
    if (items.length === 0) return <div className="text-gray-400 text-center py-10">ไม่พบรายการอุปกรณ์</div>;
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-300">
        {items.map(appliance => (
          <ACCard 
            key={appliance.id} 
            appliance={appliance} 
            onClick={() => setSelectedAppliance(appliance)}
          />
        ))}
      </div>
    );
  };

  const renderSection = (title: string, items: Appliance[], colorClass: string) => {
    if (items.length === 0) return null;
    return (
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-6">
           <div className={`h-8 w-1.5 rounded-full ${colorClass}`}></div>
           <h3 className="text-xl font-bold text-gray-800">
             {title} <span className="text-gray-400 text-sm font-normal ml-2">({items.length} รายการ)</span>
           </h3>
        </div>
        {renderMaintenanceGrid(items)}
      </section>
    );
  };

  const renderContent = () => {
    const airConditioners = appliances.filter(a => a.category === 'air_conditioner');
    const outdoorFilters = appliances.filter(a => a.category === 'water_filter_general');
    const drinkingFilters = appliances.filter(a => a.category === 'water_filter_drink');
    const allWaterFilters = [...outdoorFilters, ...drinkingFilters];

    switch (currentView) {
      case 'acs':
        return (
          <div>
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">เครื่องปรับอากาศทั้งหมด</h2>
                <p className="text-gray-500">แตะที่การ์ดเพื่อดูรายละเอียดและบันทึกการซ่อมบำรุง ({airConditioners.length} รายการ)</p>
              </div>
              <button
                onClick={() => setIsAddACModalOpen(true)}
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-md transition-all active:scale-95"
              >
                <Plus className="w-5 h-5" />
                <span>เพิ่มแอร์</span>
              </button>
            </div>
            {renderACGrid(airConditioners)}
          </div>
        );
      case 'water':
        return (
          <div>
            <div className="mb-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800">ระบบกรองน้ำทั้งหมด</h2>
              <p className="text-gray-500">รวมเครื่องกรองน้ำใช้และน้ำดื่ม ({allWaterFilters.length} รายการ)</p>
            </div>
            {renderMaintenanceGrid(allWaterFilters)}
          </div>
        );
      case 'dashboard':
      default:
        return (
          <>
            <div className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">ภาพรวมการดูแลรักษา</h2>
              <p className="text-gray-500">
                ระบบติดตามการซ่อมบำรุงอุปกรณ์ภายในบ้าน แยกตามประเภทเพื่อความสะดวกในการจัดการ
              </p>
            </div>
            {renderSection('เครื่องปรับอากาศ (Air Conditioners)', airConditioners, 'bg-blue-500')}
            {renderSection('เครื่องกรองน้ำใช้ (Outdoor Filters)', outdoorFilters, 'bg-teal-500')}
            {renderSection('เครื่องกรองน้ำดื่ม (Drinking Filters)', drinkingFilters, 'bg-cyan-500')}
          </>
        );
    }
  };

  const getNextSequence = () => {
    const airConditioners = appliances.filter(a => a.category === 'air_conditioner');
    let maxSeq = 0;
    airConditioners.forEach(ac => {
      if (ac.acDetails?.sequenceNo) {
        const match = ac.acDetails.sequenceNo.match(/NO\.(\d+)/);
        if (match) {
          const num = parseInt(match[1], 10);
          if (!isNaN(num) && num > maxSeq) maxSeq = num;
        }
      }
    });
    return maxSeq + 1;
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 pb-20 md:pb-10 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40 backdrop-blur-md bg-white/95">
        <div className="w-full px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-2 rounded-lg shadow-sm">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-blue-600">
                HomeCare Assistant
              </h1>
              <p className="text-[10px] md:text-xs text-gray-400">ระบบดูแลบ้านอัจฉริยะ</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={handleResetData}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
              title="รีเซ็ตข้อมูล"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            <div className="h-6 w-px bg-gray-200 mx-1"></div>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">ออกจากระบบ</span>
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar for Desktop */}
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />

      {/* Main Content Area */}
      <main className="md:pl-64 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {renderContent()}
        </div>
      </main>

      {/* Bottom Nav for Mobile */}
      <BottomNav currentView={currentView} onChangeView={setCurrentView} />

      {/* Footer / Copyright */}
      <footer className="md:pl-64 text-center text-gray-400 text-sm py-4 border-t border-gray-200 mt-auto mb-16 md:mb-0">
        <p className="text-xs opacity-75">HomeCare Assistant © {new Date().getFullYear()} • Powered by React & Gemini AI</p>
      </footer>

      {/* Maintenance Task Modal */}
      {selectedAppliance && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-in fade-in duration-200 backdrop-blur-sm">
          <div className="w-full max-w-md relative bg-white rounded-xl shadow-2xl overflow-hidden">
             <div className="absolute top-2 right-2 z-10">
               <button 
                 onClick={() => setSelectedAppliance(null)} 
                 className="bg-white/50 hover:bg-white text-gray-600 rounded-full p-1 transition-all"
               >
                 <X className="w-5 h-5" />
               </button>
             </div>
             {/* Reuse MaintenanceCard but remove shadows/borders as it is in a modal */}
             <div className="p-0">
               <MaintenanceCard 
                 appliance={selectedAppliance} 
                 onUpdateTask={handleUpdateTask} 
                 onAskAI={openAIModal} 
               />
             </div>
          </div>
        </div>
      )}

      {/* Add AC Modal */}
      <AddACModal 
        isOpen={isAddACModalOpen}
        onClose={() => setIsAddACModalOpen(false)}
        onAdd={handleAddAC}
        nextSequence={getNextSequence()}
      />

      {/* AI Modal */}
      <AIChatModal 
        isOpen={modalState.isOpen}
        onClose={closeAIModal}
        applianceName={modalState.applianceName}
        taskName={modalState.taskName}
      />
    </div>
  );
};

export default App;
