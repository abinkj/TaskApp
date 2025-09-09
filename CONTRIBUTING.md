# Contributing to TaskApp

Thank you for your interest in contributing to TaskApp! This document provides guidelines and information for contributors.

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/TaskApp.git
   cd TaskApp
   ```
3. **Create a new branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🛠️ Development Setup

1. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

2. **iOS setup** (macOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Start the development server**:
   ```bash
   npm start
   # or
   yarn start
   ```

## 📝 Code Style Guidelines

### TypeScript
- Use TypeScript for all new files
- Define proper types and interfaces
- Avoid `any` type when possible

### React Native
- Follow React Native best practices
- Use functional components with hooks
- Implement proper error handling

### Redux
- Use Redux Toolkit for state management
- Create proper action types and reducers
- Keep state normalized

### File Structure
- Follow the existing project structure
- Place components in appropriate directories
- Use descriptive file and folder names

## 🧪 Testing

Before submitting your changes:

1. **Run tests**:
   ```bash
   npm test
   # or
   yarn test
   ```

2. **Test on both platforms**:
   - Android: `npm run android`
   - iOS: `npm run ios`

3. **Check for linting errors**:
   ```bash
   npm run lint
   # or
   yarn lint
   ```

## 📋 Pull Request Process

1. **Update documentation** if needed
2. **Add tests** for new functionality
3. **Ensure all tests pass**
4. **Update the README** if you add new features
5. **Create a pull request** with a clear description

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] Tested on Android
- [ ] Tested on iOS

## Screenshots (if applicable)
Add screenshots to help explain your changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes
```

## 🐛 Reporting Bugs

When reporting bugs, please include:

1. **Device information** (OS version, device model)
2. **App version**
3. **Steps to reproduce**
4. **Expected behavior**
5. **Actual behavior**
6. **Screenshots** (if applicable)

## 💡 Feature Requests

When suggesting features:

1. **Check existing issues** first
2. **Provide clear use cases**
3. **Explain the benefit** to users
4. **Consider implementation complexity**

## 📞 Getting Help

- **GitHub Issues**: For bugs and feature requests
- **Discussions**: For general questions and ideas
- **Documentation**: Check the README first

## 🎯 Areas for Contribution

- **UI/UX improvements**
- **Performance optimizations**
- **Additional features** (due dates, categories, etc.)
- **Testing coverage**
- **Documentation**
- **Accessibility improvements**

## 📄 License

By contributing to TaskApp, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to TaskApp! 🎉
