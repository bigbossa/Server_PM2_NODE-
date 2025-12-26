export type TimeUnit = 'days' | 'months' | 'years';

export interface MaintenanceTask {
  id: string;
  name: string;
  frequencyValue: number;
  frequencyUnit: TimeUnit;
  lastPerformed: string; // ISO Date string
}

export interface Appliance {
  id: string;
  name: string;
  category: 'air_conditioner' | 'water_filter_general' | 'water_filter_drink';
  iconName: string;
  tasks: MaintenanceTask[];
  acDetails?: {
    sequenceNo: string;
    location: string;
    roomName: string;
    btu: string;
    installDate: string;
  };
}

export interface GeminiResponse {
  advice: string;
}
