// Type definitions for the application

export interface Location {
  name: string;
  id: string;
}

export interface Incident {
  id: number;
  name: string;
  priority: 1 | 2 | 3; // 1: High, 2: Medium, 3: Low
  datetime: string; // ISO 8601 date string
  locationId: string;
}

export interface ProcessedIncident extends Incident {
  locationName: string;
  priorityLabel: 'High' | 'Medium' | 'Low';
}

export type PriorityLevel = 1 | 2 | 3;

export interface FakeApiResponse<T> {
  data: T;
}
