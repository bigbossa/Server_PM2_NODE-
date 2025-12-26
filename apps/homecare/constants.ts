import { Appliance } from './types';
import { Wind, Droplets, GlassWater } from 'lucide-react';

const createDate = () => new Date().toISOString();

const generateACs = (): Appliance[] => {
  const acs: Appliance[] = [];
  const rooms = [
    "Gym Room 1", "Living Room", "Master Bed", "Guest Room 1", 
    "Guest Room 2", "Kitchen", "Dining Hall", "Office", 
    "Home Theater", "Library", "Playroom", "Server Room",
    "Pantry", "Laundry", "Corridor 1", "Corridor 2",
    "Garage", "Driver Room", "Maid Room", "Pool House", "Gate House"
  ];
  const btus = ["12,000", "18,000", "24,000", "36,000", "48,000"];

  for (let i = 1; i <= 21; i++) {
    const roomIndex = (i - 1) % rooms.length;
    const btuIndex = (i - 1) % btus.length;
    const floor = Math.ceil(i / 10);
    const roomNum = (i % 10) || 10;

    acs.push({
      id: `ac-${i}`,
      name: `แอร์ ${rooms[roomIndex]}`,
      category: 'air_conditioner',
      iconName: 'Wind',
      acDetails: {
        sequenceNo: `NO.${i.toString().padStart(2, '0')}`,
        location: `FL.${floor}/${roomNum.toString().padStart(2, '0')}`,
        roomName: rooms[roomIndex],
        btu: `${btus[btuIndex]} BTU`,
        installDate: `12/${2023 + (i % 3)}`
      },
      tasks: [
        {
          id: `t-ac-${i}-1`,
          name: 'ล้างหน้ากากแอร์',
          frequencyValue: 2,
          frequencyUnit: 'months',
          lastPerformed: createDate()
        },
        {
          id: `t-ac-${i}-2`,
          name: 'ล้างคอยล์ (ล้างใหญ่)',
          frequencyValue: 6,
          frequencyUnit: 'months',
          lastPerformed: createDate()
        }
      ]
    });
  }
  return acs;
};

const generateOutdoorFilters = (): Appliance[] => {
  const filters: Appliance[] = [];
  for (let i = 1; i <= 2; i++) {
    filters.push({
      id: `wf-out-${i}`,
      name: `เครื่องกรองน้ำใช้ (นอกบ้าน) ${i}`,
      category: 'water_filter_general',
      iconName: 'Droplets',
      tasks: [
        {
          id: `t-wf-out-${i}-1`,
          name: 'เปลี่ยนไส้กรองหยาบ (PP)',
          frequencyValue: 3,
          frequencyUnit: 'months',
          lastPerformed: createDate()
        },
        {
          id: `t-wf-out-${i}-2`,
          name: 'ล้างสารกรอง (Backwash)',
          frequencyValue: 15,
          frequencyUnit: 'days',
          lastPerformed: createDate()
        },
        {
          id: `t-wf-out-${i}-3`,
          name: 'เปลี่ยนสารกรองครบชุด',
          frequencyValue: 2,
          frequencyUnit: 'years',
          lastPerformed: createDate()
        }
      ]
    });
  }
  return filters;
};

const generateDrinkingFilters = (): Appliance[] => {
  const filters: Appliance[] = [];
  for (let i = 1; i <= 2; i++) {
    filters.push({
      id: `wf-drink-${i}`,
      name: `เครื่องกรองน้ำดื่ม ${i}`,
      category: 'water_filter_drink',
      iconName: 'GlassWater',
      tasks: [
        {
          id: `t-wf-drink-${i}-1`,
          name: 'เปลี่ยนไส้กรอง 5 ขั้นตอน',
          frequencyValue: 6,
          frequencyUnit: 'months',
          lastPerformed: createDate()
        }
      ]
    });
  }
  return filters;
};

export const INITIAL_APPLIANCES: Appliance[] = [
  ...generateACs(),
  ...generateOutdoorFilters(),
  ...generateDrinkingFilters()
];

export const APP_STORAGE_KEY = 'homecare_app_data_v3';
