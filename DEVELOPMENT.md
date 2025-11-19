# Development Guide

## 🏗️ Architecture Overview

### Application Structure

The AI Route Optimizer is built using a multi-process architecture:

1. **Electron Main Process** (`src/main/electron.js`)
   - Window management
   - IPC communication
   - File system operations
   - Local storage management

2. **Renderer Process** (`src/renderer/`)
   - React application
   - UI components
   - Map visualization
   - User interactions

3. **Backend API** (`src/backend/main.py`)
   - FastAPI REST API
   - Route optimization algorithms
   - Mathematical computations

## 🔧 Development Setup

### Prerequisites

```bash
# Check Node.js version (should be 18.x or later)
node --version

# Check Python version (should be 3.9+)
python --version

# Check npm version
npm --version
```

### Initial Setup

```bash
# Install Node.js dependencies
npm install

# Install Python dependencies
cd src/backend
pip install -r requirements.txt

# Optional: Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Running Development Servers

**Terminal 1 - Python Backend:**
```bash
cd src/backend
python main.py
# or
uvicorn main:app --reload --port 8000
```

**Terminal 2 - Electron + React:**
```bash
npm start
```

The application will:
- Start webpack dev server on http://localhost:3000
- Launch Electron window automatically
- Enable hot module replacement
- Open DevTools by default

## 🧪 Testing

### Frontend Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Backend Testing

```bash
cd src/backend
pytest

# With coverage
pytest --cov=. --cov-report=html

# Specific test
pytest test_routes.py
```

### Integration Testing

```bash
# End-to-end tests (if implemented)
npm run test:e2e
```

## 📦 Building

### Development Build

```bash
npm run build
```

### Production Builds

```bash
# Windows installer (NSIS)
npm run build:win

# Portable executable
npm run build:win-portable

# All platforms (if on macOS/Linux with wine)
npm run package
```

## 🔍 Code Structure

### Frontend Components

```
src/renderer/components/
├── MapView.jsx           # Leaflet map with markers
├── Sidebar.jsx           # Waypoint and route management
├── ControlPanel.jsx      # Algorithm selection & controls
└── ResultsPanel.jsx      # Optimization results display
```

### Backend Modules

```python
# main.py structure
- FastAPI app initialization
- CORS middleware
- Pydantic models (Waypoint, RoutePreferences, etc.)
- Distance calculation (Haversine formula)
- Optimization algorithms:
  - nearest_neighbor_algorithm()
  - genetic_algorithm()
  - simulated_annealing()
  - ant_colony_optimization()
- API endpoints (/api/optimize, /api/health)
```

## 🎨 Styling Guidelines

### Windows 11 Design System

Follow the design tokens in `styles.css`:

```css
--win11-accent: #0078d4        /* Primary brand color */
--win11-surface: #ffffff       /* Card/panel backgrounds */
--win11-text: #1f1f1f         /* Primary text */
--border-radius: 8px           /* Rounded corners */
--transition: 200ms            /* Animation duration */
```

### Component Styling

- Use semantic CSS class names
- Follow BEM methodology where appropriate
- Maintain consistent spacing (8px grid)
- Use CSS variables for colors
- Ensure responsive design

## 🔌 API Integration

### IPC Communication (Electron)

```javascript
// Renderer to Main
const result = await ipcRenderer.invoke('optimize-route', data);

// Main process handlers
ipcMain.handle('optimize-route', async (event, data) => {
  // Handle request
});
```

### REST API (Backend)

```javascript
// Frontend to Backend
const response = await axios.post('http://localhost:8000/api/optimize', {
  waypoints: [...],
  algorithm: 'genetic',
  preferences: {...}
});
```

## 🐛 Debugging

### Frontend Debugging

1. **Electron DevTools**: Opens automatically in development
2. **React DevTools**: Install browser extension
3. **Console Logging**: Use `console.log()`, `console.error()`

```javascript
// Debug IPC calls
ipcRenderer.on('log', (event, message) => {
  console.log('Main process:', message);
});
```

### Backend Debugging

```python
# Add debug logging
import logging
logging.basicConfig(level=logging.DEBUG)

# Use FastAPI automatic docs
# http://localhost:8000/docs
```

### Common Issues

**Issue: Electron window doesn't open**
- Check if port 3000 is already in use
- Verify webpack dev server is running
- Check console for errors

**Issue: Backend not responding**
- Verify Python backend is running on port 8000
- Check CORS configuration
- Test API directly: http://localhost:8000/docs

**Issue: Map not loading**
- Check internet connection (tiles are loaded online)
- Verify Leaflet CSS is included
- Check browser console for errors

## 📝 Code Style

### JavaScript/React

```javascript
// Use functional components with hooks
function ComponentName({ prop1, prop2 }) {
  const [state, setState] = useState(initialValue);

  useEffect(() => {
    // Side effects
  }, [dependencies]);

  return <div>...</div>;
}

// Use descriptive names
// Prefer const over let
// Use async/await over promises
```

### Python

```python
# Follow PEP 8
# Use type hints
def calculate_distance(lat1: float, lng1: float) -> float:
    """Calculate distance using Haversine formula."""
    pass

# Use descriptive variable names
# Add docstrings to functions
# Keep functions focused and small
```

## 🔄 Git Workflow

### Branch Naming

```
feature/add-algorithm-x
bugfix/fix-route-calculation
hotfix/critical-crash
docs/update-readme
```

### Commit Messages

```
feat: Add ant colony optimization algorithm
fix: Correct distance calculation in genetic algorithm
docs: Update API documentation
style: Format code with prettier
refactor: Extract distance calculation to utility
test: Add unit tests for nearest neighbor
```

### Pull Request Process

1. Create feature branch from `main`
2. Make changes with clear commits
3. Test thoroughly
4. Update documentation
5. Submit PR with description
6. Address review comments
7. Merge after approval

## 🚀 Performance Optimization

### Frontend Performance

- Use React.memo() for expensive components
- Implement virtualization for long lists
- Lazy load components
- Optimize map rendering

### Backend Performance

- Use efficient algorithms for large datasets
- Implement caching where appropriate
- Profile code to identify bottlenecks
- Consider parallelization for heavy computations

### Build Optimization

- Minimize bundle size
- Tree-shake unused code
- Compress assets
- Use production builds

## 📊 Monitoring

### Development Metrics

```javascript
// Measure optimization time
console.time('optimization');
const result = await optimizeRoute(waypoints);
console.timeEnd('optimization');

// Memory usage
console.log(process.memoryUsage());
```

### Production Metrics

- Log optimization times
- Track algorithm performance
- Monitor error rates
- Collect user feedback

## 🔐 Security Considerations

### Electron Security

- Disable `nodeIntegration` in production
- Enable `contextIsolation`
- Validate IPC messages
- Sanitize user inputs

### API Security

- Validate all inputs with Pydantic
- Rate limit API endpoints
- Implement CORS properly
- Don't expose sensitive data

## 📚 Additional Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [React Documentation](https://react.dev/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Leaflet Documentation](https://leafletjs.com/)
- [Windows 11 Design Guidelines](https://learn.microsoft.com/en-us/windows/apps/design/)

## 💬 Getting Help

- Review existing issues on GitHub
- Check documentation first
- Provide minimal reproducible examples
- Include relevant logs and screenshots
- Be specific about your environment

---

Happy coding! 🎉
