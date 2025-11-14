# Contributing to LowCast

Thank you for your interest in contributing to LowCast! We welcome contributions from developers of all experience levels.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Code Style Guidelines](#code-style-guidelines)
- [Commit Message Format](#commit-message-format)
- [Pull Request Process](#pull-request-process)
- [Testing Requirements](#testing-requirements)
- [Reporting Bugs](#reporting-bugs)

## Code of Conduct

We are committed to providing a welcoming and inclusive environment for all contributors. We expect all contributors to:

- Be respectful and inclusive
- Avoid harassment, discrimination, or offensive language
- Focus on constructive feedback
- Respect differing opinions and experiences

Unacceptable behavior will not be tolerated and may result in removal from the project.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/yourusername/lowcast.git
   cd lowcast
   ```
3. **Add upstream remote** to keep in sync:
   ```bash
   git remote add upstream https://github.com/original-repo/lowcast.git
   ```
4. **Create a branch** for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Setup

1. Install dependencies:
   ```bash
   npm install
   npm install --save-dev nodemon
   ```

2. Create a `.env.local` file for development:
   ```bash
   cp .env.example .env.local
   ```

3. Update `.env.local` with your development credentials

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Verify the server is running:
   ```bash
   curl http://localhost:5000/health
   ```

## Code Style Guidelines

### JavaScript/Node.js Conventions

- **Indentation**: Use 4 spaces (not tabs)
- **Semicolons**: Always use semicolons
- **Quotes**: Use single quotes for strings, except in JSON
- **Variables**: Use camelCase for variables and functions
- **Constants**: Use UPPER_CASE for constants
- **Classes**: Use PascalCase for class names

### File Structure

```javascript
// 1. Imports
const express = require('express');
const { getModel } = require('../models');

// 2. Constants
const VALIDATION_RULES = { /* ... */ };

// 3. Main function/class
const myController = async (req, res, next) => {
    // Implementation
};

// 4. Helper functions
const helperFunction = () => {
    // Implementation
};

// 5. Exports
module.exports = { myController, helperFunction };
```

### Best Practices

- Add comments for complex logic:
  ```javascript
  // ============================================
  // SECTION NAME
  // ============================================
  
  // Explanation of what this does
  const variableName = value;
  ```

- Use descriptive variable names:
  ```javascript
  // Good
  const userAuthenticated = jwt.verify(token, secret);
  
  // Bad
  const ua = jwt.verify(token, secret);
  ```

- Return early to reduce nesting:
  ```javascript
  // Good
  if (!email) {
      return res.status(400).json({ error: 'Email required' });
  }
  
  // Avoid
  if (email) {
      // process
  }
  ```

- Use async/await over callbacks:
  ```javascript
  // Good
  const user = await User.findById(id);
  
  // Avoid
  User.findById(id, (err, user) => { /* ... */ });
  ```

## Commit Message Format

We follow the Conventional Commits specification for clear, semantic commit messages.

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring without feature changes
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Dependency updates, build process changes
- `ci`: CI/CD configuration changes

### Scope

The scope specifies what part of the codebase is affected:
- `auth`: Authentication system
- `stream`: Stream management
- `user`: User profiles
- `payment`: Payment system
- `db`: Database related
- `middleware`: Middleware changes
- `config`: Configuration files

### Subject

- Use imperative mood ("add" not "added" or "adds")
- Don't capitalize the first letter
- No period (.) at the end
- Maximum 50 characters

### Examples

```
feat(auth): add JWT refresh token functionality

fix(stream): correct stream end date calculation

docs(readme): update installation instructions

style(user): remove unused variables

refactor(middleware): simplify error handling logic

test(auth): add login endpoint tests

chore(deps): update express to v4.18.0
```

## Pull Request Process

### Before Submitting

1. **Update your branch** with latest changes from main:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run tests** locally:
   ```bash
   npm test
   ```

3. **Test your changes manually**:
   - Test happy path scenarios
   - Test edge cases and errors
   - Test with different data types

4. **Lint your code**:
   ```bash
   npm run lint
   ```

### Submitting a Pull Request

1. **Push your branch**:
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create a Pull Request** on GitHub with:
   - Clear title describing the change
   - Description of what was changed and why
   - Reference to related issues: `Closes #123`
   - Screenshots for UI changes (if applicable)

3. **PR Description Template**:
   ```markdown
   ## Description
   Brief description of what this PR does.
   
   ## Type of Change
   - [ ] Bug fix (non-breaking change that fixes an issue)
   - [ ] New feature (non-breaking change that adds functionality)
   - [ ] Breaking change (fix or feature that would cause existing functionality to change)
   - [ ] Documentation update
   
   ## Related Issues
   Closes #123
   
   ## Changes Made
   - Change 1
   - Change 2
   - Change 3
   
   ## Testing
   - [ ] Unit tests added/updated
   - [ ] Manual testing completed
   - [ ] All tests passing
   
   ## Checklist
   - [ ] Code follows project style guidelines
   - [ ] Comments added for complex logic
   - [ ] Documentation updated
   - [ ] No new warnings generated
   - [ ] Tested locally with .env.local
   ```

4. **Address Review Comments**:
   - Make requested changes
   - Don't force push (it makes review history unclear)
   - Reply to comments confirming changes

### Approval & Merging

- At least 1 maintainer approval required
- All tests must pass
- Code review must be completed
- Once approved, a maintainer will merge the PR

## Testing Requirements

### Before Submission

1. **Unit Tests** (if adding new functionality):
   ```bash
   npm test
   ```

2. **Integration Tests**:
   - Test endpoints with Postman or curl
   - Test with real MongoDB
   - Test error scenarios

3. **Manual Testing Checklist**:
   - [ ] Happy path works correctly
   - [ ] Error cases handled properly
   - [ ] No console errors or warnings
   - [ ] Response formats are correct
   - [ ] Edge cases covered

### Example Test Cases

For authentication endpoints:
```bash
# Test signup with valid data
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","name":"User"}'

# Test login with correct credentials
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Test with invalid email format
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"invalid-email","password":"password123","name":"User"}'
```

## Reporting Bugs

### Security Issues

**Do not** report security vulnerabilities in public issues. Instead:
1. Email security@lowcast.com with details
2. Include steps to reproduce
3. Allow time for patch before public disclosure

### Other Bugs

1. **Check existing issues** to avoid duplicates
2. **Create a new issue** with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots (if applicable)
   - Your environment (Node version, OS, etc.)

### Bug Report Template

```markdown
## Description
Brief description of the bug.

## Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

## Expected Behavior
What should happen.

## Actual Behavior
What actually happens.

## Screenshots
[Attach screenshots if relevant]

## Environment
- Node.js version: v18.0.0
- npm version: 9.0.0
- OS: [Windows/Mac/Linux]
- Browser: [if applicable]

## Additional Context
Any other relevant information.
```

## Questions?

- Check existing GitHub Issues and Discussions
- Ask in GitHub Discussions
- Contact the maintainers

Thank you for contributing to LowCast! 🎉
