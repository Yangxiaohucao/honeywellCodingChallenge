import React from 'react';
import type { ProcessedIncident } from '../types';
import { getPriorityIcon, formatDateTime } from '../services/incidentService';

interface IncidentTableProps {
  incidents: ProcessedIncident[];
}

/**
 * Table view component for displaying incidents on desktop
 */
const IncidentTable: React.FC<IncidentTableProps> = ({ incidents }) => {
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
    <div className="incident-table">
      <table>
        <thead>
          <tr>
            <th className="icon-column">Priority</th>
            <th>Incident</th>
            <th>Date & Time</th>
            <th>Priority Level</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <tr key={incident.id}>
              <td className="icon-cell">
                <img
                  src={getPriorityIcon(incident.priority)}
                  alt={`${incident.priorityLabel} priority`}
                  className="priority-icon"
                />
              </td>
              <td className="incident-name">{incident.name}</td>
              <td className="incident-datetime">
                {formatDateTime(incident.datetime)}
              </td>
              <td>
                <span
                  className={`priority-badge ${incident.priorityLabel.toLowerCase()}`}
                >
                  {incident.priorityLabel}
                </span>
              </td>
              <td className="incident-location">{incident.locationName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IncidentTable;
