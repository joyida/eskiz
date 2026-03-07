# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-02-14

### Changed
- **Build System:** Migrated from TypeScript compiler to Vite
- **Bundle Size:** Optimized build output with Vite bundler
- **Development:** Improved DX with Vite dev server and HMR
- **Type Definitions:** Automated generation with `vite-plugin-dts`
- **Import Paths:** Removed `.js` extensions (Vite auto-resolves)
- **Project Structure:** 
  - `lib/` - Library source code
  - `src/` - Example/demo code for development

### Technical
- Simplified build configuration (single `tsconfig.json`)
- Faster builds with Vite's esbuild-powered bundler
- Better tree-shaking and code splitting
- Source maps included for debugging

### Compatibility
- ✅ Bun 1.3.9+
- ✅ Zero dependencies (production)
- ✅ ESM only

## [0.1.0] - 2026-02-14

### Initial Release

Zero-dependency, fully typed Bun SDK for Eskiz.uz SMS API.

**Features:**
- Namespaced API architecture (`auth`, `sms`, `messages`, `user`, `reports`)
- Full TypeScript support with strict mode
- Automatic token management and refresh
- Built-in webhook server for SMS callbacks
- ESM support
- Works with Bun 1.3.9+

**API Coverage:**
- Authentication and user management
- SMS sending (single, batch, global)
- Message status tracking and logs
- User balance and templates
- Reports and analytics