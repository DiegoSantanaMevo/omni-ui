# GitHub Repository Setup Guide

This document outlines the required GitHub configuration for the `omni-ui` repository.

## Branch Protection Rules

The `main` branch must be protected with the following rules to ensure code quality and prevent accidental changes.

### Required Configuration

Navigate to: **Settings → Branches → Branch protection rules → Add rule**

#### Branch name pattern
```
main
```

#### Protection Settings

**Protect matching branches:**
- ✅ **Require a pull request before merging**
  - ✅ Require approvals: **1**
  - ✅ Dismiss stale pull request approvals when new commits are pushed
  - ✅ Require review from Code Owners (optional, if CODEOWNERS file exists)

- ✅ **Require status checks to pass before merging**
  - ✅ Require branches to be up to date before merging
  - **Required status checks:**
    - `test` (CI test workflow)
    - `build` (Build verification)
    - `lint` (Code linting)
    - `typecheck` (TypeScript type checking)

- ✅ **Require conversation resolution before merging**
  - All review comments must be resolved

- ✅ **Require signed commits** (recommended for security)

- ✅ **Require linear history**
  - Prevents merge commits, enforces rebase or squash

- ✅ **Do not allow bypassing the above settings**
  - Applies to administrators as well

- ❌ **Allow force pushes** - DISABLED
  - Force pushes can overwrite history and should be prevented

- ❌ **Allow deletions** - DISABLED
  - Prevents accidental branch deletion

### Verification Steps

After configuring branch protection:

1. **Test Pull Request Flow**
   ```bash
   # Create a test branch
   git checkout -b test/branch-protection
   
   # Make a small change
   echo "test" > test.txt
   git add test.txt
   git commit -m "test: verify branch protection"
   
   # Push and create PR
   git push origin test/branch-protection
   ```

2. **Verify Protection Works**
   - Try to push directly to `main` - should be blocked
   - Try to merge PR without approval - should be blocked
   - Try to merge PR with failing tests - should be blocked

3. **Clean Up**
   ```bash
   # Delete test branch after verification
   git branch -D test/branch-protection
   git push origin --delete test/branch-protection
   ```

## GitHub Packages Access and Permissions

### Repository Settings

Navigate to: **Settings → Actions → General**

#### Workflow permissions
- ✅ **Read and write permissions**
  - Required for publishing packages to GitHub Packages
- ✅ **Allow GitHub Actions to create and approve pull requests**

### Package Registry Configuration

Navigate to: **Settings → Packages**

#### Package Visibility
- **Package name**: `@mevo-saude/admin-ui`
- **Visibility**: Private (or Public if intended for open source)
- **Access**: Inherited from repository

#### Required Secrets

Navigate to: **Settings → Secrets and variables → Actions**

The following secrets are automatically available:
- `GITHUB_TOKEN` - Automatically provided by GitHub Actions (no setup needed)

### Team Access Configuration

Navigate to: **Settings → Collaborators and teams**

#### Recommended Team Permissions

| Team | Role | Purpose |
|------|------|---------|
| Frontend Team | Write | Can push branches, create PRs, review code |
| Tech Leads | Maintain | Can manage settings, merge PRs |
| Admins | Admin | Full repository access |

### Package Access for Consumers

For applications that need to install `@mevo-saude/admin-ui`:

1. **Organization-wide access** (Recommended)
   - Navigate to: **Organization Settings → Packages → Package settings**
   - Add repositories that should have access to the package

2. **Personal Access Token** (For individual developers)
   - Developers need a PAT with `read:packages` scope
   - Configure in `~/.npmrc`:
     ```
     @mevo-saude:registry=https://npm.pkg.github.com
     //npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
     ```

### Verification Steps

1. **Verify Package Publishing**
   ```bash
   # After first publish, check package exists
   npm view @mevo-saude/admin-ui
   ```

2. **Verify Package Installation**
   ```bash
   # In a test project
   npm install @mevo-saude/admin-ui
   ```

3. **Verify CI/CD Pipeline**
   - Push a commit and verify GitHub Actions runs
   - Create a release tag and verify package publishes
   - Check Actions tab for workflow execution logs

## GitHub Actions Workflows

The repository requires the following workflows (will be created in Phase 1, Task 7):

### 1. Test Workflow (`.github/workflows/test.yml`)
- Runs on: Pull requests, pushes to main
- Jobs: Lint, type check, unit tests, build

### 2. Publish Workflow (`.github/workflows/publish.yml`)
- Runs on: Release published
- Jobs: Build, publish to GitHub Packages

### 3. Storybook Workflow (`.github/workflows/storybook.yml`)
- Runs on: Pushes to main
- Jobs: Build Storybook, deploy to GitHub Pages

## Security Settings

Navigate to: **Settings → Security**

### Recommended Security Settings

- ✅ **Dependency graph** - Enabled
- ✅ **Dependabot alerts** - Enabled
- ✅ **Dependabot security updates** - Enabled
- ✅ **Code scanning** - Configure CodeQL (optional)
- ✅ **Secret scanning** - Enabled

### Dependabot Configuration

Create `.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 10
    reviewers:
      - "frontend-team"
    labels:
      - "dependencies"
```

## Repository Settings

Navigate to: **Settings → General**

### Recommended Settings

**Features:**
- ✅ Issues
- ✅ Projects
- ✅ Discussions (optional)
- ❌ Wikis (use README and docs instead)

**Pull Requests:**
- ✅ Allow squash merging
- ✅ Allow rebase merging
- ❌ Allow merge commits (to maintain linear history)
- ✅ Automatically delete head branches

**Archives:**
- ❌ Include Git LFS objects in archives (not needed)

## Checklist

Use this checklist to verify all GitHub settings are configured:

### Branch Protection
- [ ] Main branch protection rule created
- [ ] Require pull request reviews enabled
- [ ] Require status checks enabled
- [ ] Required status checks configured
- [ ] Force push disabled
- [ ] Branch deletion disabled
- [ ] Tested protection by attempting direct push

### GitHub Packages
- [ ] Workflow permissions set to read/write
- [ ] Package visibility configured
- [ ] Team access configured
- [ ] Tested package publishing (after first release)
- [ ] Tested package installation from another project

### GitHub Actions
- [ ] Test workflow created and passing
- [ ] Publish workflow created
- [ ] Storybook workflow created
- [ ] All workflows tested

### Security
- [ ] Dependabot alerts enabled
- [ ] Dependabot security updates enabled
- [ ] Secret scanning enabled
- [ ] Dependabot configuration file created

### Repository Settings
- [ ] Squash merging enabled
- [ ] Rebase merging enabled
- [ ] Merge commits disabled
- [ ] Auto-delete head branches enabled

## Troubleshooting

### Cannot Push to Main
**Error**: `remote: error: GH006: Protected branch update failed`

**Solution**: This is expected! Create a branch and open a pull request instead.

### Cannot Publish Package
**Error**: `npm ERR! 403 Forbidden`

**Solution**: 
1. Verify `GITHUB_TOKEN` has `write:packages` permission
2. Check workflow permissions in repository settings
3. Verify package name matches repository scope

### Cannot Install Package
**Error**: `npm ERR! 404 Not Found`

**Solution**:
1. Verify package has been published
2. Check authentication in `~/.npmrc`
3. Verify repository/team has access to the package

## Next Steps

After completing this setup:

1. ✅ Initialize git repository: `git init`
2. ✅ Create initial commit with README
3. ✅ Create GitHub repository (if not exists)
4. ✅ Push to GitHub: `git remote add origin <url> && git push -u origin main`
5. ✅ Configure branch protection rules (follow this guide)
6. ✅ Configure GitHub Packages access (follow this guide)
7. ✅ Proceed to Phase 1, Task 2: Configure build system

---

**Last Updated**: 2025-01-XX  
**Maintained by**: Mevo Saúde Frontend Team
