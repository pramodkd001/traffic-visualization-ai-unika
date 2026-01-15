export interface TrafficData {
  timestamp: string;
  congestionLevel: number;
  averageSpeed: number;
  vehicleCount: number;
}

export interface MapLocation {
  lat: number;
  lng: number;
}

export interface TrafficStats {
  currentCongestion: number;
  averageSpeed: number;
  incidents: number;
  activeRoutes: number;
}
