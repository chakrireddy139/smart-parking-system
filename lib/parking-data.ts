// Parking Slot Data Types and Initial State

export interface ParkingSlot {
  id: string;
  zone: 'A' | 'B' | 'C' | 'D';
  number: number;
  status: 'available' | 'occupied' | 'reserved' | 'maintenance';
  vehicleNumber?: string;
  vehicleType?: 'car' | 'bike' | 'truck';
  entryTime?: Date;
  reservedBy?: string;
  reservedUntil?: Date;
}

export interface Booking {
  id: string;
  slotId: string;
  vehicleNumber: string;
  vehicleType: 'car' | 'bike' | 'truck';
  customerName: string;
  customerPhone: string;
  entryTime: Date;
  exitTime?: Date;
  duration?: number;
  amount?: number;
  status: 'active' | 'completed' | 'cancelled';
}

export interface ParkingStats {
  totalSlots: number;
  available: number;
  occupied: number;
  reserved: number;
  maintenance: number;
  todayRevenue: number;
  todayVehicles: number;
  avgDuration: number;
}

// Generate initial parking slots
export function generateParkingSlots(): ParkingSlot[] {
  const zones: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  const slots: ParkingSlot[] = [];
  
  const statuses: Array<'available' | 'occupied' | 'reserved' | 'maintenance'> = [
    'available', 'available', 'available', 'occupied', 'occupied', 'reserved', 'maintenance'
  ];
  
  const vehicleTypes: Array<'car' | 'bike' | 'truck'> = ['car', 'bike', 'truck'];
  
  const sampleVehicles = [
    'KA01AB1234', 'MH02CD5678', 'DL03EF9012', 'TN04GH3456',
    'AP05IJ7890', 'KL06KL2345', 'GJ07MN6789', 'RJ08OP1234'
  ];
  
  zones.forEach(zone => {
    const slotsPerZone = zone === 'A' ? 12 : zone === 'B' ? 10 : zone === 'C' ? 8 : 6;
    
    for (let i = 1; i <= slotsPerZone; i++) {
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      
      const slot: ParkingSlot = {
        id: `${zone}${i}`,
        zone,
        number: i,
        status
      };
      
      if (status === 'occupied') {
        slot.vehicleNumber = sampleVehicles[Math.floor(Math.random() * sampleVehicles.length)];
        slot.vehicleType = vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)];
        slot.entryTime = new Date(Date.now() - Math.random() * 8 * 60 * 60 * 1000);
      }
      
      if (status === 'reserved') {
        slot.reservedBy = ['John Doe', 'Jane Smith', 'Bob Wilson'][Math.floor(Math.random() * 3)];
        slot.reservedUntil = new Date(Date.now() + Math.random() * 4 * 60 * 60 * 1000);
      }
      
      slots.push(slot);
    }
  });
  
  return slots;
}

// Calculate parking statistics
export function calculateStats(slots: ParkingSlot[]): ParkingStats {
  const stats: ParkingStats = {
    totalSlots: slots.length,
    available: slots.filter(s => s.status === 'available').length,
    occupied: slots.filter(s => s.status === 'occupied').length,
    reserved: slots.filter(s => s.status === 'reserved').length,
    maintenance: slots.filter(s => s.status === 'maintenance').length,
    todayRevenue: Math.floor(Math.random() * 5000) + 2000,
    todayVehicles: Math.floor(Math.random() * 50) + 20,
    avgDuration: Math.floor(Math.random() * 120) + 60
  };
  
  return stats;
}

// Pricing rules
export const PRICING = {
  car: { hourly: 40, daily: 300 },
  bike: { hourly: 20, daily: 150 },
  truck: { hourly: 80, daily: 600 }
};

// Calculate parking fee
export function calculateFee(vehicleType: 'car' | 'bike' | 'truck', minutes: number): number {
  const hours = Math.ceil(minutes / 60);
  const dailyRate = PRICING[vehicleType].daily;
  const hourlyRate = PRICING[vehicleType].hourly;
  
  if (hours >= 8) {
    return dailyRate;
  }
  return hours * hourlyRate;
}

// Format duration
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}
