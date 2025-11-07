import React from 'react';
import type { ProcessedIncident } from '../types';
import { getPriorityIcon, formatDateTime } from '../services/incidentService';

interface IncidentListProps {
  incidents: ProcessedIncident[];
}

/**
 * List view component for displaying incidents on mobile
 */
const IncidentList: React.FC<IncidentListProps> = ({ incidents }) => {
  if (incidents.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📋</div>
        <h3 className="empty-state-title">No Incidents Found</h3>
        <p className="empty-state-message">
          There are currently no incidents to display.
        </p>
      </div>
    );
  }

  return (
    <div className="incident-list">
      {incidents.map((incident) => (
        <div key={incident.id} className="incident-card">
          <div className="incident-card-header">
            <img
              src={getPriorityIcon(incident.priority)}
              alt={`${incident.priorityLabel} priority`}
              className="incident-card-icon"
            />
            <h3 className="incident-card-title">{incident.name}</h3>
          </div>
          <div className="incident-card-body">
            <div className="incident-card-row">
              <span className="incident-card-label">Date & Time:</span>
              <span className="incident-card-value">
                {formatDateTime(incident.datetime)}
              </span>
            </div>
            <div className="incident-card-row">
              <span className="incident-card-label">Priority:</span>
              <span className="incident-card-value">
                <span
                  className={`priority-badge ${incident.priorityLabel.toLowerCase()}`}
                >
                  {incident.priorityLabel}
                </span>
              </span>
            </div>
            <div className="incident-card-row">
              <span className="incident-card-label">Location:</span>
              <span className="incident-card-value">{incident.locationName}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default IncidentList;
