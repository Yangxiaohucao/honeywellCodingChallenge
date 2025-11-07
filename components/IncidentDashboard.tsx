import React, { useEffect, useState } from 'react';
import type { ProcessedIncident } from '../types';
import { incidentService } from '../services/incidentService';
import IncidentTable from './IncidentTable';
import IncidentList from './IncidentList';
import '../styles/IncidentDashboard.css';

/**
 * Main dashboard component that orchestrates the incident display
 */
const IncidentDashboard: React.FC = () => {
  const [incidents, setIncidents] = useState<ProcessedIncident[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await incidentService.getAllIncidents();
      setIncidents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  if (loading) {
    return (
      <div className="incident-dashboard">
        <div className="loading-container">
          <div className="loading-spinner" role="status" aria-label="Loading"></div>
          <p className="loading-text">Loading incidents...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="incident-dashboard">
        <div className="error-container">
          <div className="error-icon" role="img" aria-label="Error">
            ⚠️
          </div>
          <h2 className="error-title">Error Loading Incidents</h2>
          <p className="error-message">{error}</p>
          <button onClick={fetchIncidents} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="incident-dashboard">
      <header className="dashboard-header">
        <h1>Incident Dashboard</h1>
        <p>
          Showing {incidents.length} {incidents.length === 1 ? 'incident' : 'incidents'}
        </p>
      </header>

      {/* Desktop/Tablet View - Table */}
      <IncidentTable incidents={incidents} />

      {/* Mobile View - List */}
      <IncidentList incidents={incidents} />
    </div>
  );
};

export default IncidentDashboard;
