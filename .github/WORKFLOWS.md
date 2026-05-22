# GitHub Actions Workflows

This directory contains GitHub Actions workflows for the @mevo-saude/admin-ui library.

## Workflows

### 1. Test Workflow (`test.yml`)

**Purpose**: Runs quality checks on every PR and push to main

**Triggers**:
- Pull requests to `main`
- Pushes to `main`

**Steps**:
1. Lint code
2. Type check
3. Run unit tests
4. Run type tests
5. Build library
6. Upload coverage (optional)

**Status Badge**:
```markdown
![Test](https://github.com/mevo-saude/omni-ui/actions/workflows/test.yml/badge.svg)
```

### 2. Publish Workflow (`publish.yml`)

**Purpose**: Publishes package to GitHub Packages when a release is created

**Triggers**:
- GitHub release published

**Steps**:
1. Run tests
2. Type check
3. Build library
4. Verify artifacts
5. Publish to GitHub Packages

**Status Badge**:
```markdown
![Publish](https://github.com/mevo-saude/omni-ui/actions/workflows/publish.yml/badge.svg)
```

### 3. Storybook Workflow (`storybook.yml`)

**Purpose**: Deploys Storybook documentation to GitHub Pages

**Triggers**:
- Pushes to `main`
- Manual workflow dispatch

**Steps**:
1. Build Storybook
2. Deploy to GitHub Pages

**Status Badge**:
```markdown
![Storybook](https://github.com/mevo-saude/omni-ui/actions/workflows/storybook.yml/badge.svg)
```

**Deployment URL**: https://mevo-saude.github.io/omni-ui/

## Quick Reference

### Running Workflows Locally

Before pushing, you can run the same checks locally:

```bash
# Run all checks (same as test workflow)
npm run lint
npm run typecheck
npm run test
npm run test:types
npm run build

# Build Storybook (same as storybook workflow)
npm run build-storybook
```

### Creating a Release

To trigger the publish workflow:

```bash
# 1. Update version
npm version patch  # or minor, major

# 2. Push changes
git push origin main

# 3. Create and push tag
git tag v0.1.0
git push origin v0.1.0

# 4. Create GitHub Release
# Go to: https://github.com/mevo-saude/omni-ui/releases/new
# - Choose tag: v0.1.0
# - Add release notes
# - Click "Publish release"
```

### Monitoring Workflows

- **View runs**: https://github.com/mevo-saude/omni-ui/actions
- **View packages**: https://github.com/mevo-saude/omni-ui/packages
- **View deployments**: https://github.com/mevo-saude/omni-ui/deployments

## Troubleshooting

### Test Workflow Fails

1. **Lint errors**: Run `npm run lint` locally and fix issues
2. **Type errors**: Run `npm run typecheck` locally and fix issues
3. **Test failures**: Run `npm run test` locally and fix failing tests
4. **Build errors**: Run `npm run build` locally and fix build issues

### Publish Workflow Fails

1. **Authentication error**: Verify workflow has `packages: write` permission
2. **Version exists**: Cannot republish same version, bump version number
3. **Build artifacts missing**: Verify `npm run build` creates dist/ directory

### Storybook Workflow Fails

1. **GitHub Pages not enabled**: Enable in Settings → Pages → Source: GitHub Actions
2. **Build errors**: Run `npm run build-storybook` locally and fix issues
3. **Permission denied**: Verify workflow has `pages: write` permission

## Security

- All workflows use `GITHUB_TOKEN` for authentication
- Minimal permissions specified for each workflow
- No secrets stored in workflow files
- Branch protection recommended for main branch

## Documentation

For detailed information, see:
- [CI_CD_SETUP.md](../CI_CD_SETUP.md) - Comprehensive CI/CD setup guide
- [TASK_7_COMPLETION.md](../TASK_7_COMPLETION.md) - Task completion details
