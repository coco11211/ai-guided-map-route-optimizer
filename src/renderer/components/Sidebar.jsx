import React, { useState } from 'react';

function Sidebar({ waypoints, onRemoveWaypoint, onUpdateWaypoint, onClearWaypoints, savedRoutes, onLoadRoute, onDeleteRoute }) {
  const [activeTab, setActiveTab] = useState('waypoints');

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1 className="app-title">AI Route Optimizer</h1>
        <p className="app-subtitle">Windows 11 Edition</p>
      </div>

      <div className="sidebar-tabs">
        <button
          className={`tab-button ${activeTab === 'waypoints' ? 'active' : ''}`}
          onClick={() => setActiveTab('waypoints')}
        >
          Waypoints ({waypoints.length})
        </button>
        <button
          className={`tab-button ${activeTab === 'saved' ? 'active' : ''}`}
          onClick={() => setActiveTab('saved')}
        >
          Saved Routes ({savedRoutes.length})
        </button>
      </div>

      <div className="sidebar-content">
        {activeTab === 'waypoints' && (
          <div className="waypoints-tab">
            {waypoints.length === 0 ? (
              <div className="empty-state">
                <p>No waypoints added yet</p>
                <p className="hint">Click on the map to add waypoints</p>
              </div>
            ) : (
              <>
                <div className="waypoints-list">
                  {waypoints.map((waypoint, index) => (
                    <div key={waypoint.id} className="waypoint-item">
                      <div className="waypoint-header">
                        <span className="waypoint-number">{index + 1}</span>
                        <input
                          type="text"
                          className="waypoint-name"
                          value={waypoint.name}
                          onChange={(e) => onUpdateWaypoint(waypoint.id, { name: e.target.value })}
                        />
                        <button
                          className="remove-button"
                          onClick={() => onRemoveWaypoint(waypoint.id)}
                          title="Remove waypoint"
                        >
                          ×
                        </button>
                      </div>
                      <div className="waypoint-coords">
                        {waypoint.lat.toFixed(5)}, {waypoint.lng.toFixed(5)}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  className="clear-button"
                  onClick={onClearWaypoints}
                >
                  Clear All Waypoints
                </button>
              </>
            )}
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="saved-routes-tab">
            {savedRoutes.length === 0 ? (
              <div className="empty-state">
                <p>No saved routes</p>
                <p className="hint">Optimize and save routes to see them here</p>
              </div>
            ) : (
              <div className="saved-routes-list">
                {savedRoutes.map((route) => (
                  <div key={route.id} className="saved-route-item">
                    <div className="route-info">
                      <strong>{route.name}</strong>
                      <p className="route-details">
                        {route.waypoints.length} waypoints • {route.algorithm}
                      </p>
                      <p className="route-date">
                        {new Date(route.savedAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="route-actions">
                      <button
                        className="load-button"
                        onClick={() => onLoadRoute(route)}
                      >
                        Load
                      </button>
                      <button
                        className="delete-button"
                        onClick={() => onDeleteRoute(route.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Sidebar;
