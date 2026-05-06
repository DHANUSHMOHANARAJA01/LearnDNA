# Contributing to LearnDNA

## Branch Strategy
- `main` — production, auto-deploys to Vercel + Cloud Run
- `dev` — staging, test before merging to main
- `feature/[name]` — individual features

## Workflow
1. Branch from `dev`
2. Make changes
3. Open PR to `dev`
4. Review + merge
5. Test on staging
6. PR from `dev` to `main`
7. Auto-deploy triggers

## Commit Convention
`type: short description`

Types: feat | fix | chore | docs | style | refactor | test

Examples:
- `feat: add phase completion animation`
- `fix: gemini response parse error on empty topic`
- `chore: update dependencies`

## Environment Setup
See README.md for local setup instructions.
