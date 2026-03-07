# Contributing to Eskiz SMS SDK

Thank you for your interest in contributing to the Eskiz SMS SDK! We appreciate your help in making this project better.

## Table of Contents

- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Commit Convention](#commit-convention)
- [CI/CD Pipeline](#cicd-pipeline)
- [Publishing a Release](#publishing-a-release)
- [Code Guidelines](#code-guidelines)
- [Getting Help](#getting-help)

## Development Setup

### Prerequisites

- Bun >= 1.3.9
- Git

### Setup Steps

1. **Fork and clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/eskiz.git
cd eskiz
```

2. **Install dependencies**

```bash
bun install
```

3. **Build the package**

```bash
bun run build
```

4. **Test your setup**

Create a test file to verify the build:

```bash
bun -e "import { EskizSMS } from './dist/eskiz.js'; console.log('✅ Setup successful');"
```

## Project Structure

```
eskiz/
├── lib/                    # Library source code
│   ├── services/          # API service modules
│   │   ├── auth.ts       # Authentication service
│   │   ├── sms.ts        # SMS sending service
│   │   ├── messages.ts   # Message management
│   │   ├── reports.ts    # Reporting service
│   │   └── user.ts       # User management
│   ├── utils/            # Utility modules
│   │   ├── http.ts       # HTTP client
│   │   └── webhook.ts    # Webhook utilities
│   ├── EskizSMS.ts       # Main client class
│   ├── index.ts          # Public API exports
│   └── types.ts          # TypeScript type definitions
├── src/                   # Development examples
│   └── main.ts           # Example usage
├── dist/                  # Build output (generated)
│   ├── eskiz.js          # ESM bundle
│   ├── eskiz.cjs         # CommonJS bundle
│   └── index.d.ts        # Type declarations
├── .github/              # GitHub workflows
│   └── workflows/        # CI/CD automation
└── package.json          # Package configuration
```

## Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### 2. Make Your Changes

- Edit files in the `lib/` directory
- Follow existing code patterns and style
- Add JSDoc comments for public APIs
- Keep the zero-dependency principle

### 3. Test Your Changes

```bash
# Build the package
bun run build

# Test manually using src/main.ts
# Add your test code to src/main.ts and verify functionality
bun run src/main.ts
```

### 4. Commit Your Changes

Follow our [commit convention](#commit-convention):

```bash
git add .
git commit -m "feat: add new SMS template feature"
```

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with:
- Clear description of changes
- Reference to related issues (if any)
- Screenshots or examples (if applicable)

## Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/) specification:

### Commit Types

- `feat:` - New feature or enhancement
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `refactor:` - Code refactoring without feature changes
- `perf:` - Performance improvements
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks, dependency updates
- `ci:` - CI/CD configuration changes
- `style:` - Code style changes (formatting, semicolons, etc.)

### Examples

```bash
feat: add support for bulk SMS sending
fix: resolve token refresh issue
docs: update API documentation for webhook
refactor: simplify HTTP error handling
chore: bump version to 0.2.1
```

## CI/CD Pipeline

Our project uses GitHub Actions for automated testing and deployment.

### Workflows

#### 1. CI (Continuous Integration)
**Trigger:** Push or PR to `main` or `develop` branches

**Actions:**
- Checkout code
- Install dependencies with Bun
- Build package
- Verify build artifacts exist

#### 2. Test Runtimes
**Trigger:** Push or PR to `main` or `develop` branches

**Actions:**
- Test on Bun latest
- Validate ESM imports
- Validate package functionality

#### 3. Create Release
**Trigger:** Push to `main` branch with `package.json` changes

**Actions:**
- Detect version change in `package.json`
- Extract changelog for the new version
- Create Git tag (e.g., `v0.2.1`)
- Create GitHub Release with changelog notes

#### 4. Publish to NPM
**Trigger:** GitHub Release published

**Actions:**
- Build package with Bun
- Publish to npm with provenance
- Requires `NPM_TOKEN` secret

### Setting up NPM_TOKEN (Maintainers Only)

1. **Generate NPM Token**
   - Go to https://www.npmjs.com/settings/YOUR_USERNAME/tokens
   - Click "Generate New Token"
   - Select "Automation" type
   - Copy the token

2. **Add to GitHub Secrets**
   - Go to repository Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - Name: `NPM_TOKEN`
   - Value: Paste your NPM token
   - Click "Add secret"

3. **Enable Workflow Permissions**
   - Go to Settings → Actions → General
   - Under "Workflow permissions", select "Read and write permissions"
   - Check "Allow GitHub Actions to create and approve pull requests"
   - Click "Save"

## Publishing a Release

### Automated Release Process (Recommended)

1. **Update Version**

Use bun's version command:

```bash
bun version patch  # 0.2.0 → 0.2.1 (bug fixes)
bun version minor  # 0.2.0 → 0.3.0 (new features)
bun version major  # 0.2.0 → 1.0.0 (breaking changes)
```

2. **Update CHANGELOG.md**

Add a new section at the top:

```markdown
## [0.2.1] - 2024-03-15

### Added
- New feature description

### Fixed
- Bug fix description

### Changed
- Changes description
```

3. **Commit and Push**

```bash
git add package.json bun.lockb CHANGELOG.md
git commit -m "chore: release version 0.2.1"
git push origin main
```

4. **Automated Process**

The CI will automatically:
- Detect the version change
- Create a Git tag `v0.2.1`
- Create a GitHub Release with changelog
- Publish to npm registry

### Manual Release (Alternative)

If you prefer manual control:

1. Update version and CHANGELOG as above
2. Commit and push changes
3. Go to GitHub → Releases → "Draft a new release"
4. Create tag `v0.2.1` and publish
5. CI will automatically publish to npm

## Code Guidelines

### TypeScript Standards

- Use TypeScript strict mode
- Define explicit types for all public APIs
- Avoid `any` type unless absolutely necessary
- Use interfaces for object shapes

### Code Style

- Use 2 spaces for indentation
- Use single quotes for strings
- Add semicolons at the end of statements
- Keep line length under 100 characters
- Use meaningful variable and function names

### Documentation

- Add JSDoc comments for all public methods and classes
- Include parameter descriptions and return types
- Provide usage examples in comments

Example:

```typescript
/**
 * Send a single SMS message
 * @param to - Recipient phone number (998XXXXXXXXX)
 * @param message - Message text content
 * @returns Promise with message ID and status
 * @example
 * const result = await client.sms.send('998901234567', 'Hello!');
 */
async send(to: string, message: string): Promise<SendSMSResponse> {
  // Implementation
}
```

### Architecture Principles

- **Zero Dependencies:** Do not add external dependencies
- **Namespaced Services:** Keep services organized by functionality
- **Error Handling:** Always handle errors gracefully
- **Type Safety:** Leverage TypeScript for compile-time safety

## Getting Help

- **Questions:** Open a [GitHub Discussion](https://github.com/joyida/eskiz/discussions)
- **Bug Reports:** Open an [Issue](https://github.com/joyida/eskiz/issues)
- **Feature Requests:** Open an [Issue](https://github.com/joyida/eskiz/issues) with the "enhancement" label

Thank you for contributing! 🚀
