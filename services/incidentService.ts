import type { Incident, Location, ProcessedIncident, PriorityLevel } from '../types';
import fakeApi from './fakeApi';

/**
 * Get the priority label from priority number
 */
export const getPriorityLabel = (priority: PriorityLevel): 'High' | 'Medium' | 'Low' => {
  const priorityMap: Record<PriorityLevel, 'High' | 'Medium' | 'Low'> = {
    1: 'High',
    2: 'Medium',
    3: 'Low',
  };
  return priorityMap[priority];
};

/**
 * Get the icon path for a given priority
 */
export const getPriorityIcon = (priority: PriorityLevel): string => {
  const iconMap: Record<PriorityLevel, string> = {
    1: '/img/alarm-high.svg',
    2: '/img/alarm-medium.svg',
    3: '/img/alarm-low.svg',
  };
  return iconMap[priority];
};

/**
 * Format datetime to local format
 */
export const formatDateTime = (datetime: string): string => {
  const date = new Date(datetime);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: true,
  });
};

/**
 * Remove duplicate incidents based on their ID
 */
export const deduplicateIncidents = (incidents: Incident[]): Incident[] => {
  const seen = new Set<number>();
  return incidents.filter((incident) => {
    if (seen.has(incident.id)) {
      return false;
    }
    seen.add(incident.id);
    return true;
  });
};

/**
 * Sort incidents by priority (ascending) and datetime (descending)
 */
export const sortIncidents = (incidents: Incident[]): Incident[] => {
  return [...incidents].sort((a, b) => {
    // First, sort by priority ascending (1: High comes first)
    if (a.priority !== b.priority) {
      return a.priority - b.priority;
    }
    // Then, sort by datetime descending (newer dates first)
    return new Date(b.datetime).getTime() - new Date(a.datetime).getTime();
  });
};

/**
 * Service class to handle incident data operations
 */
class IncidentService {
  private locationsCache: Map<string, string> = new Map();

  /**
   * Fetch and cache all locations
   */
  private async fetchLocations(): Promise<void> {
    if (this.locationsCache.size === 0) {
      const locations = await fakeApi.getLocations();
      locations.forEach((location: Location) => {
        this.locationsCache.set(location.id, location.name);
      });
    }
  }

  /**
   * Get location name by ID
   */
  private getLocationName(locationId: string): string {
    return this.locationsCache.get(locationId) || 'Unknown Location';
  }

  /**
   * Fetch all incidents from all locations and process them
   */
  async getAllIncidents(): Promise<ProcessedIncident[]> {
    try {
      // First, fetch and cache locations
      await this.fetchLocations();

      // Get all location IDs
      const locationIds = Array.from(this.locationsCache.keys());

      // Fetch incidents from all locations in parallel
      const incidentPromises = locationIds.map((locationId) =>
        fakeApi.getIncidentsByLocationId(locationId)
      );

      const incidentArrays = await Promise.all(incidentPromises);

      // Flatten all incidents into a single array
      const allIncidents = incidentArrays.flat();

      // Deduplicate incidents
      const uniqueIncidents = deduplicateIncidents(allIncidents);

      // Sort incidents
      const sortedIncidents = sortIncidents(uniqueIncidents);

      // Process incidents with additional information
      const processedIncidents: ProcessedIncident[] = sortedIncidents.map((incident) => ({
        ...incident,
        locationName: this.getLocationName(incident.locationId),
        priorityLabel: getPriorityLabel(incident.priority),
      }));

      return processedIncidents;
    } catch (error) {
      console.error('Error fetching incidents:', error);
      throw new Error('Failed to fetch incidents');
    }
  }
}

// Export singleton instance
export const incidentService = new IncidentService();
