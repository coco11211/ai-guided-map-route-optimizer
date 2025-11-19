import React from 'react';

function ResultsPanel({ route, algorithm }) {
  if (!route) return null;

  const formatDistance = (meters) => {
    if (meters < 1000) return `${meters.toFixed(0)} m`;
    return `${(meters / 1000).toFixed(2)} km`;
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  return (
    <div className="results-panel">
      <div className="results-header">
        <h3>Optimization Results</h3>
        <span className="algorithm-badge">{algorithm}</span>
      </div>

      <div className="results-grid">
        <div className="result-card">
          <div className="result-icon">📏</div>
          <div className="result-info">
            <div className="result-label">Total Distance</div>
            <div className="result-value">
              {formatDistance(route.totalDistance || 0)}
            </div>
          </div>
        </div>

        <div className="result-card">
          <div className="result-icon">⏱️</div>
          <div className="result-info">
            <div className="result-label">Estimated Time</div>
            <div className="result-value">
              {formatDuration(route.totalDuration || 0)}
            </div>
          </div>
        </div>

        <div className="result-card">
          <div className="result-icon">⛽</div>
          <div className="result-info">
            <div className="result-label">Fuel Estimate</div>
            <div className="result-value">
              {route.fuelEstimate ? `${route.fuelEstimate.toFixed(1)} L` : 'N/A'}
            </div>
          </div>
        </div>

        <div className="result-card">
          <div className="result-icon">💰</div>
          <div className="result-info">
            <div className="result-label">Cost Estimate</div>
            <div className="result-value">
              {route.costEstimate ? `$${route.costEstimate.toFixed(2)}` : 'N/A'}
            </div>
          </div>
        </div>

        <div className="result-card">
          <div className="result-icon">📍</div>
          <div className="result-info">
            <div className="result-label">Waypoints</div>
            <div className="result-value">
              {route.waypointOrder ? route.waypointOrder.length : 0}
            </div>
          </div>
        </div>

        <div className="result-card">
          <div className="result-icon">🎯</div>
          <div className="result-info">
            <div className="result-label">Optimization</div>
            <div className="result-value">
              {route.improvement ? `${route.improvement.toFixed(1)}%` : 'N/A'}
            </div>
          </div>
        </div>
      </div>

      {route.waypointOrder && (
        <div className="route-order">
          <h4>Optimized Waypoint Order</h4>
          <div className="waypoint-sequence">
            {route.waypointOrder.map((index, i) => (
              <React.Fragment key={i}>
                <span className="sequence-item">
                  {index + 1}
                </span>
                {i < route.waypointOrder.length - 1 && (
                  <span className="sequence-arrow">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ResultsPanel;
