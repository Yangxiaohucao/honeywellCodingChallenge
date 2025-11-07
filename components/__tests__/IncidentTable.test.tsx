import React from 'react';
import { render, screen } from '@testing-library/react';
import IncidentTable from '../IncidentTable';
import type { ProcessedIncident } from '../../types';

// Mock the service functions
jest.mock('../../services/incidentService', () => ({
  getPriorityIcon: (priority: number) => `/img/alarm-${priority === 1 ? 'high' : priority === 2 ? 'medium' : 'low'}.svg`,
  formatDateTime: (datetime: string) => '1/22/2018, 10:25:18 PM',
}));

describe('IncidentTable', () => {
  const mockIncidents: ProcessedIncident[] = [
    {
      id: 1,
      name: 'Fire',
      priority: 1,
      datetime: '2018-01-22T22:25:18.000Z',
      locationId: 'airport/t2',
      locationName: 'T2',
      priorityLabel: 'High',
    },
    {
      id: 2,
      name: 'Theft',
      priority: 2,
      datetime: '2018-01-22T01:04:24.000Z',
      locationId: 'airport/t1',
      locationName: 'T1',
      priorityLabel: 'Medium',
    },
  ];

  it('should render table with correct headers', () => {
    render(<IncidentTable incidents={mockIncidents} />);
    
    expect(screen.getByText('Priority')).toBeInTheDocument();
    expect(screen.getByText('Incident')).toBeInTheDocument();
    expect(screen.getByText('Date & Time')).toBeInTheDocument();
    expect(screen.getByText('Priority Level')).toBeInTheDocument();
    expect(screen.getByText('Location')).toBeInTheDocument();
  });

  it('should render all incidents', () => {
    render(<IncidentTable incidents={mockIncidents} />);
    
    expect(screen.getByText('Fire')).toBeInTheDocument();
    expect(screen.getByText('Theft')).toBeInTheDocument();
  });

  it('should display priority badges with correct classes', () => {
    render(<IncidentTable incidents={mockIncidents} />);
    
    const highBadge = screen.getByText('High');
    const mediumBadge = screen.getByText('Medium');
    
    expect(highBadge).toHaveClass('priority-badge', 'high');
    expect(mediumBadge).toHaveClass('priority-badge', 'medium');
  });

  it('should render priority icons with correct alt text', () => {
    render(<IncidentTable incidents={mockIncidents} />);
    
    const highIcon = screen.getByAltText('High priority');
    const mediumIcon = screen.getByAltText('Medium priority');
    
    expect(highIcon).toBeInTheDocument();
    expect(mediumIcon).toBeInTheDocument();
  });

  it('should display empty state when no incidents', () => {
    render(<IncidentTable incidents={[]} />);
    
    expect(screen.getByText('No Incidents Found')).toBeInTheDocument();
    expect(screen.getByText('There are currently no incidents to display.')).toBeInTheDocument();
  });

  it('should display location names', () => {
    render(<IncidentTable incidents={mockIncidents} />);
    
    expect(screen.getByText('T2')).toBeInTheDocument();
    expect(screen.getByText('T1')).toBeInTheDocument();
  });
});
