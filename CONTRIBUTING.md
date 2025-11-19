# Contributing to AI Route Optimizer

Thank you for your interest in contributing to AI Route Optimizer! This document provides guidelines and instructions for contributing.

## 🤝 How to Contribute

### Reporting Bugs

Before creating a bug report:
1. Check if the issue already exists in the [issue tracker](https://github.com/coco11211/ai-guided-map-route-optimizer/issues)
2. Ensure you're using the latest version
3. Verify the bug is reproducible

When creating a bug report, include:
- **Clear title and description**
- **Steps to reproduce**
- **Expected behavior**
- **Actual behavior**
- **Screenshots** (if applicable)
- **Environment details**:
  - OS version (Windows 11, Windows 10, etc.)
  - App version
  - Node.js version
  - Python version

### Suggesting Enhancements

Enhancement suggestions are welcome! Please include:
- **Clear use case** - Why is this needed?
- **Proposed solution** - How should it work?
- **Alternatives considered** - Other ways to solve this
- **Additional context** - Screenshots, mockups, etc.

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ai-guided-map-route-optimizer.git
   cd ai-guided-map-route-optimizer
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Follow the code style guide
   - Write clear commit messages
   - Add tests if applicable
   - Update documentation

4. **Test your changes**
   ```bash
   npm test
   npm run build
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: Add amazing feature"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**
   - Provide a clear description
   - Reference related issues
   - Include screenshots for UI changes

## 📝 Code Style Guide

### JavaScript/React

```javascript
// Use functional components
function Component({ prop }) {
  const [state, setState] = useState(initial);

  // Use descriptive names
  const handleClick = () => {
    // Implementation
  };

  return <div onClick={handleClick}>Content</div>;
}

// Use JSX for markup
// Prefer const over let
// Use async/await over .then()
// Add PropTypes or TypeScript types
```

### Python

```python
# Follow PEP 8
# Use type hints
def function_name(param: str, count: int) -> bool:
    """
    Brief description.

    Args:
        param: Description of param
        count: Description of count

    Returns:
        Description of return value
    """
    return True

# Use descriptive variable names
# Add docstrings to functions and classes
# Keep functions focused and small
```

### CSS

```css
/* Use BEM methodology */
.component {}
.component__element {}
.component--modifier {}

/* Use CSS variables */
color: var(--win11-accent);

/* Maintain consistent spacing (8px grid) */
padding: 16px;
margin: 8px;

/* Group related properties */
.element {
  /* Positioning */
  position: relative;

  /* Box model */
  display: flex;
  width: 100%;
  padding: 16px;

  /* Typography */
  font-size: 14px;
  color: var(--win11-text);

  /* Visual */
  background: var(--win11-surface);
  border-radius: 8px;

  /* Animation */
  transition: all 200ms;
}
```

## 🧪 Testing Guidelines

### Frontend Tests

```javascript
// Test user interactions
test('should add waypoint when map is clicked', () => {
  // Arrange
  const { getByTestId } = render(<MapView />);

  // Act
  fireEvent.click(getByTestId('map'));

  // Assert
  expect(getByTestId('waypoint-list')).toHaveLength(1);
});
```

### Backend Tests

```python
def test_optimize_route():
    """Test route optimization endpoint."""
    # Arrange
    waypoints = [
        {"id": 1, "lat": 40.7128, "lng": -74.0060, "name": "A"},
        {"id": 2, "lat": 40.7580, "lng": -73.9855, "name": "B"}
    ]

    # Act
    response = client.post("/api/optimize", json={
        "waypoints": waypoints,
        "algorithm": "genetic"
    })

    # Assert
    assert response.status_code == 200
    assert "path" in response.json()
```

## 📋 Commit Message Format

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): subject

[optional body]

[optional footer]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements

### Examples

```
feat(map): Add custom marker icons
fix(optimization): Correct distance calculation in genetic algorithm
docs(readme): Update installation instructions
style(ui): Format control panel components
refactor(backend): Extract distance calculation to utility
test(routes): Add unit tests for nearest neighbor algorithm
chore(deps): Update dependencies
perf(algorithm): Optimize route calculation performance
```

## 🔍 Code Review Process

### For Contributors

- Respond to feedback promptly
- Make requested changes in new commits
- Ask questions if feedback is unclear
- Be patient and respectful

### For Reviewers

- Be constructive and respectful
- Explain the reasoning behind suggestions
- Approve when ready or request changes
- Acknowledge good contributions

## 🎯 Development Workflow

1. **Pick an issue** or create one
2. **Comment on the issue** to claim it
3. **Fork and branch** from `main`
4. **Develop and test** your changes
5. **Submit PR** with clear description
6. **Address feedback** from reviewers
7. **Merge** after approval

## 🏗️ Project Structure

Understanding the codebase:

```
src/
├── main/           # Electron main process
├── renderer/       # React frontend
│   ├── components/ # UI components
│   ├── App.jsx    # Main app
│   └── styles.css # Styling
└── backend/        # Python API
    └── main.py    # FastAPI server
```

## 💡 Tips for Contributors

1. **Start small** - Fix typos, improve docs, add tests
2. **Ask questions** - Use GitHub issues or discussions
3. **Stay updated** - Pull latest changes regularly
4. **Be patient** - Reviews take time
5. **Have fun** - Enjoy the process!

## 🎓 Learning Resources

### Electron
- [Electron Documentation](https://www.electronjs.org/docs)
- [Electron Builder](https://www.electron.build/)

### React
- [React Documentation](https://react.dev/)
- [React Hooks](https://react.dev/reference/react)

### FastAPI
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Pydantic Models](https://docs.pydantic.dev/)

### Algorithms
- [Traveling Salesman Problem](https://en.wikipedia.org/wiki/Travelling_salesman_problem)
- [Genetic Algorithms](https://en.wikipedia.org/wiki/Genetic_algorithm)
- [Simulated Annealing](https://en.wikipedia.org/wiki/Simulated_annealing)

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## 🙏 Recognition

Contributors are recognized in:
- GitHub contributors page
- Release notes
- Project README (for significant contributions)

## ❓ Questions?

- Open an issue with the `question` label
- Check existing documentation
- Review closed issues for similar questions

---

Thank you for contributing to AI Route Optimizer! 🎉
