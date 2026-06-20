# Mostaza Learning App

A beginner-oriented implementation of a simplified stablecoin wallet.

The project teaches the technologies requested in `offer.txt` while applying
the architectural principles in `MOSTAZA_APP_ARCHITECTURE.md`.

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

## Reference documents

- `TEACHING_GUIDE_SPECIFICATION.md` defines how each lesson is delivered.
- `LEARNING_APP_DEVELOPMENT_PLAN.md` tracks implementation progress.
- `MOSTAZA_APP_ARCHITECTURE.md` describes the product and target architecture.
- `offer.txt` describes the target role and technologies.

## Safety boundary

This is an educational simulation. It must not process real money, identity
documents, card credentials, investment funds, or mainnet blockchain keys.

## Current status

Step 2 of the development plan is in progress: repository and workspace setup.
