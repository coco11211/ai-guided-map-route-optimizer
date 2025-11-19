# AI Route Optimizer - User Guide

Welcome to AI Route Optimizer! This guide will help you get started with optimizing your routes using artificial intelligence.

## 🚀 Getting Started

### First Launch

When you first launch the application:

1. The application window will open with a map centered on New York City
2. You'll see a sidebar on the left with two tabs: "Waypoints" and "Saved Routes"
3. The top control panel contains algorithm selection and optimization options
4. The map takes up most of the screen

### Interface Overview

```
┌─────────────┬──────────────────────────────────────────┐
│             │  Control Panel (Algorithm, Preferences)  │
│  Sidebar    ├──────────────────────────────────────────┤
│             │                                          │
│  Waypoints  │          Interactive Map                │
│    or       │      (Click to add waypoints)           │
│  Saved      │                                          │
│  Routes     │                                          │
│             │                                          │
│             │        Results Panel (bottom right)     │
└─────────────┴──────────────────────────────────────────┘
```

## 📍 Adding Waypoints

### Click to Add

1. **Click anywhere on the map** to add a waypoint
2. Each waypoint appears with a colored marker:
   - 🟢 **Green** = Starting point (first waypoint)
   - 🔵 **Blue** = Intermediate waypoints
   - 🔴 **Red** = Ending point (last waypoint)

### Managing Waypoints

In the sidebar's "Waypoints" tab:

- **Rename**: Click on the waypoint name and type a new name
- **View coordinates**: See latitude and longitude for each point
- **Remove**: Click the red × button next to any waypoint
- **Clear all**: Click "Clear All Waypoints" to start over

### Tips

- Add at least 2 waypoints to optimize a route
- You can add up to 100 waypoints
- The order you click determines the initial sequence

## 🧠 Choosing an Algorithm

The app offers four optimization algorithms:

### 1. Genetic Algorithm ⭐ **Recommended**
- **Best for**: 10+ waypoints
- **Speed**: Moderate
- **Quality**: Excellent
- **When to use**: Complex routes, best overall results

### 2. Nearest Neighbor
- **Best for**: Quick estimates
- **Speed**: Very fast
- **Quality**: Good
- **When to use**: Need results quickly, <10 waypoints

### 3. Simulated Annealing
- **Best for**: Balanced optimization
- **Speed**: Moderate
- **Quality**: Very good
- **When to use**: Good balance of speed and quality

### 4. Ant Colony Optimization
- **Best for**: Experimentation
- **Speed**: Slower
- **Quality**: Excellent
- **When to use**: Research, comparing algorithms

## ⚙️ Setting Preferences

### Optimize For

Choose what to prioritize:

- **Shortest Distance**: Minimize total kilometers
- **Fastest Time**: Minimize travel duration
- **Fuel Efficiency**: Minimize fuel consumption

### Route Options

Toggle these preferences:

- **Avoid Highways**: Use local roads instead
- **Avoid Tolls**: Skip toll roads
- **Prefer Scenic Routes**: Prioritize scenic roads (longer but more enjoyable)

## 🚀 Optimizing Your Route

1. **Add waypoints** by clicking on the map (minimum 2)
2. **Select algorithm** from the dropdown
3. **Choose optimization criteria** (distance/time/fuel)
4. **Set preferences** (avoid highways, etc.)
5. **Click "🚀 Optimize Route"**
6. **Wait** for the optimization to complete
7. **View results** in the results panel

### What Happens During Optimization

- The button shows a spinner
- The algorithm analyzes all possible routes
- The best route is calculated
- Results appear in the bottom-right panel
- The optimized route is drawn on the map in blue

## 📊 Understanding Results

The results panel shows:

### Distance
- Total route distance in kilometers or miles
- Example: "45.2 km"

### Time
- Estimated travel time
- Based on average speed (50 km/h for roads)
- Example: "1h 15m"

### Fuel Estimate
- Estimated fuel consumption
- Based on average vehicle efficiency (8L/100km)
- Example: "3.6 L"

### Cost Estimate
- Estimated fuel cost
- Based on average fuel price ($1.50/L)
- Example: "$5.40"

### Optimization Improvement
- Percentage improvement over initial order
- Example: "32.5%" means route is 32.5% shorter

### Waypoint Order
- The optimized sequence to visit waypoints
- Numbers correspond to original waypoint numbers

## 💾 Saving and Loading Routes

### Saving a Route

1. Optimize a route first
2. Click "💾 Save Route"
3. Route is saved locally in the app
4. Switch to "Saved Routes" tab to see it

### Loading a Saved Route

1. Go to "Saved Routes" tab
2. Find the route you want
3. Click "Load" button
4. Route appears on the map

### Deleting Saved Routes

1. Go to "Saved Routes" tab
2. Find the route to delete
3. Click "Delete" button
4. Confirm deletion

## 📤 Exporting Routes

1. Optimize a route
2. Click "📤 Export Route"
3. Choose where to save the file
4. Route is saved as JSON file

### JSON Format

```json
{
  "waypoints": [...],
  "optimizedRoute": {...},
  "algorithm": "genetic",
  "preferences": {...},
  "exportedAt": "2025-01-19T..."
}
```

## 💡 Tips and Best Practices

### For Best Results

1. **Use Genetic Algorithm** for complex routes
2. **Add waypoints in rough order** of your actual travel plan
3. **Experiment with algorithms** to compare results
4. **Save routes** before trying different algorithms
5. **Use meaningful names** for waypoints

### Performance Tips

1. **Limit waypoints** to <50 for faster optimization
2. **Use Nearest Neighbor** for quick tests
3. **Close other apps** when optimizing large routes
4. **Save progress regularly**

### Common Mistakes to Avoid

- ❌ Not adding enough waypoints (need at least 2)
- ❌ Forgetting to save good routes
- ❌ Using slow algorithms for simple routes
- ❌ Not experimenting with different algorithms

## 🔧 Troubleshooting

### Map Not Loading

**Problem**: Map shows blank or grey tiles

**Solutions**:
- Check internet connection
- Refresh the application
- Wait a moment for tiles to load

### Optimization Taking Too Long

**Problem**: Algorithm runs for more than 1 minute

**Solutions**:
- Reduce number of waypoints
- Try faster algorithm (Nearest Neighbor)
- Close and restart application

### Route Not Appearing

**Problem**: After optimization, no blue line appears

**Solutions**:
- Zoom out to see full route
- Check that waypoints are not too far apart
- Verify optimization completed successfully

### Cannot Add Waypoints

**Problem**: Clicking map doesn't add waypoints

**Solutions**:
- Check if you've reached the 100 waypoint limit
- Clear existing waypoints and try again
- Restart the application

### Saved Routes Disappeared

**Problem**: Previously saved routes are missing

**Solutions**:
- Check you're in the right tab
- Routes are stored locally and persist between sessions
- If routes are truly lost, check if app data was cleared

## 📖 Example Workflows

### Planning a Delivery Route

1. Add all delivery locations as waypoints
2. Name each waypoint with customer name
3. Select "Genetic Algorithm"
4. Choose "Shortest Distance"
5. Enable "Avoid Tolls" if preferred
6. Optimize route
7. Save for reference
8. Export to share with driver

### Planning a Road Trip

1. Add all tourist attractions as waypoints
2. Select "Simulated Annealing"
3. Choose "Fastest Time"
4. Enable "Prefer Scenic Routes"
5. Optimize route
6. Review estimated time and distance
7. Save for trip planning
8. Export to backup

### Comparing Algorithms

1. Add 15-20 waypoints
2. Save initial waypoint set
3. Try each algorithm:
   - Genetic Algorithm
   - Nearest Neighbor
   - Simulated Annealing
   - Ant Colony
4. Compare results
5. Save the best route

## 🎓 Learning More

### Algorithm Details

- See DEVELOPMENT.md for algorithm implementation details
- Each algorithm has different strengths
- Experiment to understand their behavior

### Advanced Usage

- Export routes for integration with GPS devices
- Use JSON exports in custom applications
- Combine with other mapping tools

## ❓ Frequently Asked Questions

**Q: How accurate are the time/fuel estimates?**
A: Estimates are based on average conditions. Actual results may vary based on traffic, driving style, vehicle efficiency, etc.

**Q: Can I use this offline?**
A: No, the map tiles require internet connection. The optimization algorithms work offline.

**Q: How many waypoints can I add?**
A: Up to 100 waypoints, but performance is best with <50.

**Q: Are routes stored in the cloud?**
A: No, all routes are stored locally on your computer.

**Q: Can I import routes?**
A: Currently, routes must be created manually. Import feature is planned for future versions.

**Q: Which algorithm should I use?**
A: For most cases, use Genetic Algorithm. For quick results, use Nearest Neighbor.

## 📧 Getting Help

If you encounter issues:

1. Check this User Guide
2. Review Troubleshooting section
3. Check DEVELOPMENT.md for technical details
4. Open an issue on GitHub
5. Provide detailed information about your problem

---

Enjoy optimizing your routes! 🗺️✨
