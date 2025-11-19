import React, { useState, useEffect } from 'react';
import MapView from './components/MapView';
import Sidebar from './components/Sidebar';
import ControlPanel from './components/ControlPanel';
import ResultsPanel from './components/ResultsPanel';

const { ipcRenderer } = window.require('electron');

function App() {
  const [waypoints, setWaypoints] = useState([]);
  const [optimizedRoute, setOptimizedRoute] = useState(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [savedRoutes, setSavedRoutes] = useState([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('genetic');
  const [routePreferences, setRoutePreferences] = useState({
    avoidHighways: false,
    avoidTolls: false,
    preferScenicRoutes: false,
    optimizeFor: 'distance' // distance, time, fuel
  });

  useEffect(() => {
    loadSavedRoutes();
  }, []);

  const loadSavedRoutes = async () => {
    const routes = await ipcRenderer.invoke('get-saved-routes');
    setSavedRoutes(routes);
  };

  const addWaypoint = (latlng) => {
    setWaypoints([...waypoints, {
      id: Date.now(),
      lat: latlng.lat,
      lng: latlng.lng,
      name: `Point ${waypoints.length + 1}`
    }]);
  };

  const removeWaypoint = (id) => {
    setWaypoints(waypoints.filter(w => w.id !== id));
  };

  const updateWaypoint = (id, updates) => {
    setWaypoints(waypoints.map(w => w.id === id ? { ...w, ...updates } : w));
  };

  const clearWaypoints = () => {
    setWaypoints([]);
    setOptimizedRoute(null);
  };

  const optimizeRoute = async () => {
    if (waypoints.length < 2) {
      alert('Please add at least 2 waypoints to optimize a route');
      return;
    }

    setIsOptimizing(true);
    try {
      const result = await ipcRenderer.invoke('optimize-route', {
        waypoints,
        algorithm: selectedAlgorithm,
        preferences: routePreferences
      });

      if (result.error) {
        alert(`Optimization failed: ${result.error}`);
      } else {
        setOptimizedRoute(result);
      }
    } catch (error) {
      alert(`Error: ${error.message}`);
    } finally {
      setIsOptimizing(false);
    }
  };

  const saveRoute = async () => {
    if (!optimizedRoute) {
      alert('No optimized route to save');
      return;
    }

    const routeData = {
      id: Date.now(),
      name: `Route ${savedRoutes.length + 1}`,
      waypoints,
      optimizedRoute,
      algorithm: selectedAlgorithm,
      preferences: routePreferences
    };

    await ipcRenderer.invoke('save-route', routeData);
    await loadSavedRoutes();
    alert('Route saved successfully!');
  };

  const loadRoute = (route) => {
    setWaypoints(route.waypoints);
    setOptimizedRoute(route.optimizedRoute);
    setSelectedAlgorithm(route.algorithm);
    setRoutePreferences(route.preferences);
  };

  const deleteRoute = async (routeId) => {
    await ipcRenderer.invoke('delete-route', routeId);
    await loadSavedRoutes();
  };

  const exportRoute = async () => {
    if (!optimizedRoute) {
      alert('No optimized route to export');
      return;
    }

    const result = await ipcRenderer.invoke('export-route', {
      waypoints,
      optimizedRoute,
      algorithm: selectedAlgorithm,
      preferences: routePreferences,
      exportedAt: new Date().toISOString()
    });

    if (result.success) {
      alert(`Route exported to: ${result.path}`);
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        waypoints={waypoints}
        onRemoveWaypoint={removeWaypoint}
        onUpdateWaypoint={updateWaypoint}
        onClearWaypoints={clearWaypoints}
        savedRoutes={savedRoutes}
        onLoadRoute={loadRoute}
        onDeleteRoute={deleteRoute}
      />

      <div className="main-content">
        <ControlPanel
          selectedAlgorithm={selectedAlgorithm}
          onAlgorithmChange={setSelectedAlgorithm}
          routePreferences={routePreferences}
          onPreferencesChange={setRoutePreferences}
          onOptimize={optimizeRoute}
          onSave={saveRoute}
          onExport={exportRoute}
          isOptimizing={isOptimizing}
          canOptimize={waypoints.length >= 2}
          canSave={!!optimizedRoute}
        />

        <MapView
          waypoints={waypoints}
          optimizedRoute={optimizedRoute}
          onAddWaypoint={addWaypoint}
        />

        {optimizedRoute && (
          <ResultsPanel
            route={optimizedRoute}
            algorithm={selectedAlgorithm}
          />
        )}
      </div>
    </div>
  );
}

export default App;
