# AI Route Optimizer for Windows 11

<div align="center">
  <h3>🚀 Intelligent Map Route Optimization with AI</h3>
  <p>A production-ready Windows 11 desktop application for optimizing travel routes using advanced AI algorithms</p>
</div>

## 🌟 Features

- **🧠 Multiple AI Algorithms**
  - Genetic Algorithm (Best for 10+ waypoints)
  - Nearest Neighbor (Fast approximation)
  - Simulated Annealing (Balanced approach)
  - Ant Colony Optimization (Experimental)

- **🗺️ Interactive Map Interface**
  - Click-to-add waypoints
  - Real-time route visualization
  - OpenStreetMap integration
  - Smooth route rendering

- **⚙️ Customizable Preferences**
  - Optimize for distance, time, or fuel efficiency
  - Avoid highways and tolls
  - Prefer scenic routes
  - Save and load routes

- **📊 Detailed Analytics**
  - Total distance calculation
  - Estimated travel time
  - Fuel consumption estimates
  - Cost projections
  - Optimization improvement metrics

- **💾 Route Management**
  - Save optimized routes
  - Load previous routes
  - Export to JSON
  - Route history

- **🎨 Windows 11 Design**
  - Native Windows 11 UI
  - Fluent Design principles
  - Smooth animations
  - Dark/Light mode ready

## 📋 Prerequisites

- **Windows 11** (or Windows 10 version 1809+)
- **Node.js** 18.x or later
- **Python** 3.9 or later
- **npm** or **yarn**

## 🚀 Quick Start

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/coco11211/ai-guided-map-route-optimizer.git
   cd ai-guided-map-route-optimizer
   ```

2. **Install Node.js dependencies**
   ```bash
   npm install
   ```

3. **Install Python dependencies**
   ```bash
   cd src/backend
   pip install -r requirements.txt
   cd ../..
   ```

### Running in Development

1. **Start the Python backend** (Terminal 1)
   ```bash
   npm run start:backend
   ```

2. **Start the Electron app** (Terminal 2)
   ```bash
   npm start
   ```

The application will open automatically with hot-reload enabled.

### Building for Production

**Build Windows installer:**
```bash
npm run build:win
```

**Build portable executable:**
```bash
npm run build:win-portable
```

Built files will be in the `release/` directory.

## 📖 Usage Guide

### Adding Waypoints

1. Click anywhere on the map to add a waypoint
2. Waypoints appear in the sidebar with coordinates
3. The first waypoint is marked green (start)
4. The last waypoint is marked red (end)
5. Intermediate waypoints are blue

### Optimizing Routes

1. Add at least 2 waypoints
2. Select your preferred algorithm
3. Choose optimization criteria (distance/time/fuel)
4. Set preferences (avoid highways, tolls, etc.)
5. Click "🚀 Optimize Route"
6. View results in the results panel

### Saving and Loading Routes

1. After optimization, click "💾 Save Route"
2. Routes are saved locally in the app
3. Access saved routes from the "Saved Routes" tab
4. Click "Load" to restore a saved route

### Exporting Routes

1. Click "📤 Export Route" to save as JSON
2. Choose location and filename
3. Import data into other applications

## 🛠️ Technology Stack

### Frontend
- **Electron** - Desktop application framework
- **React** - UI library
- **Leaflet** - Interactive maps
- **React-Leaflet** - React bindings for Leaflet

### Backend
- **FastAPI** - High-performance Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

### Build Tools
- **Webpack** - Module bundler
- **Babel** - JavaScript compiler
- **electron-builder** - Application packaging

## 🧮 Optimization Algorithms

### Genetic Algorithm
- **Best for:** 10+ waypoints
- **Speed:** Moderate
- **Quality:** Excellent
- Uses evolutionary principles to find optimal routes

### Nearest Neighbor
- **Best for:** Quick approximations
- **Speed:** Very fast
- **Quality:** Good
- Greedy algorithm that selects closest unvisited waypoint

### Simulated Annealing
- **Best for:** Balanced optimization
- **Speed:** Moderate
- **Quality:** Very good
- Probabilistic technique inspired by metallurgy

### Ant Colony Optimization
- **Best for:** Research and experimentation
- **Speed:** Slow
- **Quality:** Excellent
- Inspired by ant foraging behavior

## 📁 Project Structure

```
ai-guided-map-route-optimizer/
├── .github/
│   └── workflows/
│       └── build-windows.yml    # CI/CD pipeline
├── src/
│   ├── main/
│   │   └── electron.js          # Electron main process
│   ├── renderer/
│   │   ├── components/          # React components
│   │   ├── App.jsx             # Main app component
│   │   ├── index.js            # Entry point
│   │   ├── index.html          # HTML template
│   │   └── styles.css          # Windows 11 styling
│   └── backend/
│       ├── main.py             # FastAPI server
│       └── requirements.txt    # Python dependencies
├── build/                       # Build assets
├── dist/                        # Webpack output
├── release/                     # Built executables
├── package.json                # Node.js configuration
├── webpack.config.js           # Webpack configuration
└── README.md                   # This file
```

## 🔧 Configuration

### API Configuration
Edit `src/backend/main.py` to configure:
- Algorithm parameters
- Distance calculation methods
- Optimization constraints

### UI Configuration
Edit `src/renderer/styles.css` to customize:
- Colors and themes
- Layout dimensions
- Animations

### Build Configuration
Edit `package.json` build section to configure:
- App name and version
- Icons and assets
- Installer options

## 🧪 Testing

```bash
# Run tests
npm test

# Run backend tests
cd src/backend
pytest
```

## 📦 Distribution

The built Windows installer:
- ✅ Supports installation to Program Files
- ✅ Creates Start Menu shortcuts
- ✅ Creates Desktop shortcut
- ✅ Includes uninstaller
- ✅ Auto-updates support ready
- ✅ Signed executable (when configured)

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OpenStreetMap for map data
- Leaflet.js for mapping library
- Electron team for desktop framework
- FastAPI for backend framework

## 📧 Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review algorithm parameters

## 🗺️ Roadmap

- [ ] Real-time traffic integration
- [ ] Multi-vehicle routing
- [ ] Time windows for waypoints
- [ ] Vehicle capacity constraints
- [ ] Mobile companion app
- [ ] Cloud sync for routes
- [ ] Advanced visualization modes
- [ ] Custom map styles

## 💡 Tips

1. **For best results:** Use genetic algorithm with 10+ waypoints
2. **For speed:** Use nearest neighbor for quick approximations
3. **Save frequently:** Routes are stored locally in the app
4. **Experiment:** Try different algorithms to compare results
5. **Performance:** Close other apps when optimizing large routes

---

<div align="center">
  <p>Made with ❤️ for Windows 11</p>
  <p>⭐ Star this repo if you find it useful!</p>
</div>
