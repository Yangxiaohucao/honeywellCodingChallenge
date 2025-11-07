import {
  getPriorityLabel,
  getPriorityIcon,
  formatDateTime,
  deduplicateIncidents,
  sortIncidents,
} from '../incidentService';
import type { Incident } from '../../types';

describe('IncidentService Utils', () => {
  describe('getPriorityLabel', () => {
    it('should return High for priority 1', () => {
      expect(getPriorityLabel(1)).toBe('High');
    });

    it('should return Medium for priority 2', () => {
      expect(getPriorityLabel(2)).toBe('Medium');
    });

    it('should return Low for priority 3', () => {
      expect(getPriorityLabel(3)).toBe('Low');
    });
  });

  describe('getPriorityIcon', () => {
    it('should return correct icon path for each priority', () => {
      expect(getPriorityIcon(1)).toBe('/img/alarm-high.svg');
      expect(getPriorityIcon(2)).toBe('/img/alarm-medium.svg');
      expect(getPriorityIcon(3)).toBe('/img/alarm-low.svg');
    });
  });

  describe('formatDateTime', () => {
    it('should format ISO date string to local format', () => {
      const isoDate = '2018-01-22T22:25:18.000Z';
      const formatted = formatDateTime(isoDate);
      // Format will vary by timezone, but should contain date and time elements
      expect(formatted).toMatch(/\d{1,2}\/\d{1,2}\/\d{4}/);
      expect(formatted).toMatch(/\d{1,2}:\d{2}:\d{2}/);
    });
  });

  describe('deduplicateIncidents', () => {
    it('should remove duplicate incidents by id', () => {
      const incidents: Incident[] = [
        {
          id: 1,
          name: 'Fire',
          priority: 1,
          datetime: '2018-01-22T22:25:18.000Z',
          locationId: 'airport/t1',
        },
        {
          id: 2,
          name: 'Theft',
          priority: 2,
          datetime: '2018-01-22T10:00:00.000Z',
          locationId: 'airport/t2',
        },
        {
          id: 1,
          name: 'Fire Duplicate',
          priority: 1,
          datetime: '2018-01-22T22:25:18.000Z',
          locationId: 'airport/t1',
        },
      ];

      const result = deduplicateIncidents(incidents);
      expect(result).toHaveLength(2);
      expect(result.map((i) => i.id)).toEqual([1, 2]);
    });

    it('should keep first occurrence of duplicate', () => {
      const incidents: Incident[] = [
        {
          id: 1,
          name: 'First',
          priority: 1,
          datetime: '2018-01-22T22:25:18.000Z',
          locationId: 'airport/t1',
        },
        {
          id: 1,
          name: 'Second',
          priority: 1,
          datetime: '2018-01-22T22:25:18.000Z',
          locationId: 'airport/t1',
        },
      ];

      const result = deduplicateIncidents(incidents);
      expect(result[0].name).toBe('First');
    });
  });

  describe('sortIncidents', () => {
    it('should sort by priority ascending first', () => {
      const incidents: Incident[] = [
        {
          id: 1,
          name: 'Low Priority',
          priority: 3,
          datetime: '2018-01-22T22:25:18.000Z',
          locationId: 'airport/t1',
        },
        {
          id: 2,
          name: 'High Priority',
          priority: 1,
          datetime: '2018-01-22T22:25:18.000Z',
          locationId: 'airport/t2',
        },
        {
          id: 3,
          name: 'Medium Priority',
          priority: 2,
          datetime: '2018-01-22T22:25:18.000Z',
          locationId: 'airport/t3',
        },
      ];

      const result = sortIncidents(incidents);
      expect(result[0].priority).toBe(1);
      expect(result[1].priority).toBe(2);
      expect(result[2].priority).toBe(3);
    });

    it('should sort by datetime descending for same priority', () => {
      const incidents: Incident[] = [
        {
          id: 1,
          name: 'Older',
          priority: 1,
          datetime: '2018-01-21T10:00:00.000Z',
          locationId: 'airport/t1',
        },
        {
          id: 2,
          name: 'Newer',
          priority: 1,
          datetime: '2018-01-23T10:00:00.000Z',
          locationId: 'airport/t2',
        },
        {
          id: 3,
          name: 'Middle',
          priority: 1,
          datetime: '2018-01-22T10:00:00.000Z',
          locationId: 'airport/t3',
        },
      ];

      const result = sortIncidents(incidents);
      expect(result[0].name).toBe('Newer');
      expect(result[1].name).toBe('Middle');
      expect(result[2].name).toBe('Older');
    });

    it('should not mutate original array', () => {
      const incidents: Incident[] = [
        {
          id: 1,
          name: 'Test',
          priority: 2,
          datetime: '2018-01-22T22:25:18.000Z',
          locationId: 'airport/t1',
        },
        {
          id: 2,
          name: 'Test 2',
          priority: 1,
          datetime: '2018-01-22T22:25:18.000Z',
          locationId: 'airport/t2',
        },
      ];

      const originalFirst = incidents[0];
      sortIncidents(incidents);
      expect(incidents[0]).toBe(originalFirst);
    });
  });
});
