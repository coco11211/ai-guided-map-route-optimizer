import React from 'react';

function ControlPanel({
  selectedAlgorithm,
  onAlgorithmChange,
  routePreferences,
  onPreferencesChange,
  onOptimize,
  onSave,
  onExport,
  isOptimizing,
  canOptimize,
  canSave
}) {
  const algorithms = [
    { value: 'genetic', label: 'Genetic Algorithm (Best for 10+ points)' },
    { value: 'nearest_neighbor', label: 'Nearest Neighbor (Fast)' },
    { value: 'simulated_annealing', label: 'Simulated Annealing (Balanced)' },
    { value: 'ant_colony', label: 'Ant Colony Optimization (Experimental)' }
  ];

  const handlePreferenceChange = (key, value) => {
    onPreferencesChange({
      ...routePreferences,
      [key]: value
    });
  };

  return (
    <div className="control-panel">
      <div className="control-section">
        <label className="control-label">
          Optimization Algorithm
          <select
            className="control-select"
            value={selectedAlgorithm}
            onChange={(e) => onAlgorithmChange(e.target.value)}
            disabled={isOptimizing}
          >
            {algorithms.map(algo => (
              <option key={algo.value} value={algo.value}>
                {algo.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="control-section">
        <label className="control-label">
          Optimize For
          <select
            className="control-select"
            value={routePreferences.optimizeFor}
            onChange={(e) => handlePreferenceChange('optimizeFor', e.target.value)}
            disabled={isOptimizing}
          >
            <option value="distance">Shortest Distance</option>
            <option value="time">Fastest Time</option>
            <option value="fuel">Fuel Efficiency</option>
          </select>
        </label>
      </div>

      <div className="control-section preferences">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={routePreferences.avoidHighways}
            onChange={(e) => handlePreferenceChange('avoidHighways', e.target.checked)}
            disabled={isOptimizing}
          />
          <span>Avoid Highways</span>
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={routePreferences.avoidTolls}
            onChange={(e) => handlePreferenceChange('avoidTolls', e.target.checked)}
            disabled={isOptimizing}
          />
          <span>Avoid Tolls</span>
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={routePreferences.preferScenicRoutes}
            onChange={(e) => handlePreferenceChange('preferScenicRoutes', e.target.checked)}
            disabled={isOptimizing}
          />
          <span>Prefer Scenic Routes</span>
        </label>
      </div>

      <div className="control-actions">
        <button
          className="primary-button"
          onClick={onOptimize}
          disabled={!canOptimize || isOptimizing}
        >
          {isOptimizing ? (
            <>
              <span className="spinner"></span>
              Optimizing...
            </>
          ) : (
            '🚀 Optimize Route'
          )}
        </button>

        <button
          className="secondary-button"
          onClick={onSave}
          disabled={!canSave || isOptimizing}
        >
          💾 Save Route
        </button>

        <button
          className="secondary-button"
          onClick={onExport}
          disabled={!canSave || isOptimizing}
        >
          📤 Export Route
        </button>
      </div>
    </div>
  );
}

export default ControlPanel;
