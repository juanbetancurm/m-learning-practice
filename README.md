# Mostaza Learning App

A beginner-oriented implementation of a simplified stablecoin wallet.

The project teaches a practical fintech-oriented TypeScript stack while
applying explicit financial correctness and reliability principles.

## Learning stack

- TypeScript
- NestJS REST API
- React Native with Expo
- MongoDB for operational data
- PostgreSQL for the double-entry ledger
- Jest and Supertest
- Git
- Native Windows database services for local development
- Docker deployment on a Linux VPS

## Repository structure

```text
apps/
  api/             NestJS backend
  mobile/          React Native application
packages/
  shared/          Safe types and utilities shared across applications
infrastructure/    Database, deployment, and operational configuration
docs/              Supporting project documentation
```

The application directories are introduced gradually by the teaching plan.
They contain explanatory placeholders until their implementation step begins.

## Learning material

Private teaching guides, lesson notes, source analysis, and role requirements
are stored locally under `docs/learning/`. That directory is intentionally
excluded from Git. Public project documentation belongs in tracked files under
`docs/`.

## Safety boundary

This is an educational simulation. It must not process real money, identity
documents, card credentials, investment funds, or mainnet blockchain keys.

## Current status

Step 4 of the development plan is in progress: NestJS backend foundation.
