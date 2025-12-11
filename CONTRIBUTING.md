# Contributing to FreeSpeech

Thank you for your interest in contributing to FreeSpeech! This document provides guidelines and instructions for contributing.

## Development Setup

1. **Clone and install**
   ```bash
   git clone <repository-url>
   cd FreeSpeech
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   # Add your API keys to .env.local
   ```

3. **Initialize Convex**
   ```bash
   npx convex dev
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

## Project Structure

- `app/` - Next.js App Router pages and layouts
- `components/` - React components
- `convex/` - Convex backend functions and schema
- `public/` - Static assets

## Code Style

- Use TypeScript for all new code
- Follow existing code formatting (Prettier recommended)
- Use meaningful variable and function names
- Add comments for complex logic

## Making Changes

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Write clean, readable code
   - Test your changes thoroughly
   - Update documentation if needed

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: description of your changes"
   ```

   Commit message format:
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation changes
   - `style:` - Code style changes (formatting, etc.)
   - `refactor:` - Code refactoring
   - `test:` - Adding or updating tests
   - `chore:` - Maintenance tasks

4. **Push and create a pull request**
   ```bash
   git push origin feature/your-feature-name
   ```

## Areas for Contribution

- **UI/UX Improvements** - Enhance the user interface and experience
- **Accessibility** - Improve accessibility features
- **Testing** - Add unit tests, integration tests, or E2E tests
- **Documentation** - Improve docs, add examples, or create tutorials
- **Bug Fixes** - Fix reported issues
- **New Features** - Implement features from the roadmap

## Questions?

Feel free to open an issue for:
- Bug reports
- Feature requests
- Questions about the codebase
- Clarifications on how to contribute

Thank you for contributing to FreeSpeech!
