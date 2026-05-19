# GitHub Packages Configuration Guide

This document provides detailed instructions for configuring GitHub Packages for the `@mevo-saude/admin-ui` library.

## Overview

GitHub Packages is a package hosting service integrated with GitHub. This library uses GitHub Packages as its npm registry for distribution to internal Mevo Saúde applications.

## Prerequisites

- GitHub repository created: `mevo-saude/omni-ui`
- GitHub organization: `mevo-saude`
- Package name: `@mevo-saude/admin-ui`
- Repository visibility: Private (or Public)

## Package Configuration

### 1. Package.json Configuration

The `package.json` is already configured with the required settings:

```json
{
  "name": "@mevo-saude/admin-ui",
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/mevo-saude/omni-ui.git"
  }
}
```

**Key Points:**
- Package name MUST match the GitHub organization scope: `@mevo-saude/*`
- `publishConfig.registry` points to GitHub Packages
- `repository.url` links the package to the GitHub repository

### 2. Repository Permissions

Navigate to: **Repository Settings → Actions → General → Workflow permissions**

Configure the following:

- ✅ **Read and write permissions**
  - Allows GitHub Actions to publish packages
  - Required for the publish workflow

- ✅ **Allow GitHub Actions to create and approve pull requests**
  - Optional, but useful for automated dependency updates

**Verification:**
```bash
# After configuration, the GITHUB_TOKEN in workflows will have:
# - read:packages
# - write:packages
# - read:contents
# - write:contents
```

### 3. Package Visibility and Access

After the first package is published, configure access:

Navigate to: **Organization Packages → @mevo-saude/admin-ui → Package settings**

#### Package Visibility Options

**Option A: Private Package (Recommended for internal use)**
- Only accessible to organization members and specified repositories
- Requires authentication to install
- Free for private repositories

**Option B: Public Package**
- Accessible to anyone
- No authentication required to install
- Useful if open-sourcing the library

#### Repository Access

For private packages, grant access to consumer repositories:

1. Navigate to: **Package settings → Manage Actions access**
2. Click **Add repository**
3. Select repositories that need to install this package:
   - `mevo-saude/marketplace-web-omni-catalog`
   - `mevo-saude/[other-admin-apps]`

**Why this matters:**
- Consumer repositories need explicit access to install private packages
- GitHub Actions in those repositories will use `GITHUB_TOKEN` to install

### 4. Team and User Access

Navigate to: **Package settings → Manage teams and members**

#### Recommended Access Levels

| Team/User | Role | Permissions |
|-----------|------|-------------|
| Frontend Team | Write | Can publish new versions |
| Tech Leads | Admin | Can manage package settings |
| CI/CD (GITHUB_TOKEN) | Write | Can publish via workflows |

**Access Roles:**
- **Read**: Can download and install the package
- **Write**: Can publish new versions
- **Admin**: Can manage package settings and delete versions

## Authentication Setup

### For CI/CD (GitHub Actions)

GitHub Actions automatically provides `GITHUB_TOKEN` with the necessary permissions. No additional setup required.

**Publish Workflow Example:**
```yaml
- name: Publish to GitHub Packages
  run: npm publish
  env:
    NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

### For Developers (Local Publishing)

Developers need a Personal Access Token (PAT) to publish locally:

1. **Create PAT**
   - Navigate to: **GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)**
   - Click **Generate new token (classic)**
   - Select scopes:
     - ✅ `write:packages` (includes `read:packages`)
     - ✅ `repo` (for private repositories)
   - Set expiration (90 days recommended)
   - Generate and copy the token

2. **Configure npm**
   ```bash
   # Add to ~/.npmrc
   @mevo-saude:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
   ```

3. **Test Authentication**
   ```bash
   npm whoami --registry=https://npm.pkg.github.com
   # Should output your GitHub username
   ```

### For Consumers (Installing the Package)

Applications that need to install `@mevo-saude/admin-ui` require authentication:

#### Option A: Using GITHUB_TOKEN (CI/CD)

In GitHub Actions workflows:

```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '20'
    registry-url: 'https://npm.pkg.github.com'
    scope: '@mevo-saude'

- name: Install dependencies
  run: npm ci
  env:
    NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

#### Option B: Using Personal Access Token (Local Development)

Developers need a PAT with `read:packages` scope:

```bash
# Add to ~/.npmrc
@mevo-saude:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

#### Option C: Using .npmrc in Project (Not Recommended)

```bash
# Project .npmrc (DO NOT commit the token!)
@mevo-saude:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Then use environment variable:
```bash
export GITHUB_TOKEN=your_token_here
npm install
```

## Publishing Workflow

### Automated Publishing (Recommended)

The library uses GitHub Actions for automated publishing:

**Trigger**: Creating a new release on GitHub

**Workflow** (`.github/workflows/publish.yml`):
```yaml
name: Publish Package

on:
  release:
    types: [published]

jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v4
      
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          registry-url: 'https://npm.pkg.github.com'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Publish to GitHub Packages
        run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

**Publishing Steps:**
1. Update version: `npm version patch|minor|major`
2. Push changes: `git push --follow-tags`
3. Create GitHub release from the tag
4. GitHub Actions automatically publishes the package

### Manual Publishing (Fallback)

If automated publishing fails:

```bash
# Ensure you're authenticated
npm whoami --registry=https://npm.pkg.github.com

# Build the library
npm run build

# Publish
npm publish
```

## Verification and Testing

### 1. Verify Package Published

After first publish:

```bash
# View package info
npm view @mevo-saude/admin-ui

# Expected output:
# @mevo-saude/admin-ui@0.1.0 | PROPRIETARY | deps: none | versions: 1
```

### 2. Test Package Installation

In a test project:

```bash
# Create test directory
mkdir test-install && cd test-install
npm init -y

# Configure registry
echo "@mevo-saude:registry=https://npm.pkg.github.com" >> .npmrc

# Install package
npm install @mevo-saude/admin-ui

# Verify installation
ls node_modules/@mevo-saude/admin-ui
```

### 3. Test Package Import

Create `test.js`:

```javascript
import { StatusBadge } from '@mevo-saude/admin-ui'
console.log('Import successful:', StatusBadge)
```

Run:
```bash
node test.js
```

### 4. Verify Package Metadata

Check the package on GitHub:

1. Navigate to: **Repository → Packages**
2. Click on `@mevo-saude/admin-ui`
3. Verify:
   - ✅ Version number is correct
   - ✅ Published date is recent
   - ✅ Package size is reasonable (<1MB)
   - ✅ Repository link is correct

## Troubleshooting

### Error: 403 Forbidden - Permission Denied

**Cause**: Insufficient permissions to publish

**Solutions:**
1. Verify workflow permissions are set to "Read and write"
2. Check PAT has `write:packages` scope
3. Verify you're a member of the `mevo-saude` organization
4. Check package name matches organization scope

### Error: 404 Not Found

**Cause**: Package doesn't exist or no access

**Solutions:**
1. Verify package has been published at least once
2. Check authentication is configured correctly
3. Verify repository has access to the package (for private packages)
4. Check package name spelling

### Error: EPUBLISHCONFLICT - Cannot publish over existing version

**Cause**: Version already exists

**Solutions:**
1. Update version in `package.json`: `npm version patch`
2. Never republish the same version (immutable)

### Error: Invalid package name

**Cause**: Package name doesn't match organization scope

**Solution:**
- Package name MUST be `@mevo-saude/admin-ui`
- Cannot use different scope or unscoped name

### Package installs but imports fail

**Cause**: Build artifacts not included in package

**Solutions:**
1. Verify `dist/` directory exists after build
2. Check `package.json` `files` field includes `"dist"`
3. Verify `main` and `types` fields point to correct files
4. Run `npm pack` locally to inspect package contents

## Best Practices

### Version Management

- ✅ Use semantic versioning: `MAJOR.MINOR.PATCH`
- ✅ Update version before publishing: `npm version patch`
- ✅ Create git tags for releases: `git push --follow-tags`
- ✅ Document changes in CHANGELOG.md

### Security

- ✅ Never commit tokens to git
- ✅ Use environment variables for tokens
- ✅ Rotate PATs regularly (every 90 days)
- ✅ Use `GITHUB_TOKEN` in workflows (auto-rotated)
- ✅ Enable Dependabot for security updates

### Package Quality

- ✅ Always run tests before publishing
- ✅ Verify build succeeds before publishing
- ✅ Keep package size small (<1MB)
- ✅ Include only necessary files in package
- ✅ Document breaking changes

### Access Control

- ✅ Use private packages for internal libraries
- ✅ Grant repository access explicitly
- ✅ Review team access regularly
- ✅ Use least-privilege principle

## Monitoring and Maintenance

### Package Analytics

GitHub Packages provides basic analytics:

Navigate to: **Package → Insights**

Monitor:
- Download count
- Version distribution
- Dependent repositories

### Deprecating Versions

If a version has critical bugs:

```bash
npm deprecate @mevo-saude/admin-ui@0.1.0 "Critical bug, use 0.1.1+"
```

### Deleting Versions

**Warning**: Deletion is permanent and can break dependent projects!

Navigate to: **Package → Version → Settings → Delete version**

Only delete versions that:
- Were never used in production
- Contain security vulnerabilities
- Were published by mistake

## Checklist

Use this checklist to verify GitHub Packages is configured correctly:

### Initial Setup
- [ ] Package name matches organization scope: `@mevo-saude/admin-ui`
- [ ] `publishConfig.registry` points to GitHub Packages
- [ ] Repository URL is correct in `package.json`
- [ ] Workflow permissions set to "Read and write"

### Access Configuration
- [ ] Package visibility configured (private/public)
- [ ] Repository access granted to consumer apps
- [ ] Team access configured
- [ ] Developer PATs created and configured

### Publishing
- [ ] Publish workflow created and tested
- [ ] First version published successfully
- [ ] Package visible in GitHub Packages
- [ ] Version number correct

### Consumer Setup
- [ ] Test installation from consumer repository
- [ ] CI/CD authentication working
- [ ] Local development authentication working
- [ ] Imports working correctly

### Documentation
- [ ] README includes installation instructions
- [ ] Authentication steps documented
- [ ] Troubleshooting guide available
- [ ] Team trained on publishing process

## Next Steps

After completing GitHub Packages setup:

1. ✅ Proceed to Phase 1, Task 2: Configure build system with Vite
2. ✅ Set up CI/CD workflows (Phase 1, Task 7)
3. ✅ Publish first version (Phase 2, Task 15)
4. ✅ Integrate with consumer applications (Phase 6, Task 33)

---

**Last Updated**: 2025-01-XX  
**Maintained by**: Mevo Saúde Frontend Team
