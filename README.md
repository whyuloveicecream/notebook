# PrivateReviews

Review platform with encrypted ratings and comments. Aggregation without revealing individual reviews.

## Description

PrivateReviews enables reviews where ratings and comments remain encrypted while aggregating results.

## Features

- Encrypted review submission
- Private rating aggregation
- Confidential comment storage
- Encrypted review history
- Private reviewer reputation
- Public decryption of aggregated ratings

## Quick Start

```bash
npm install && npm run compile && npm run deploy
```

## Structure

```
PrivateReviews/
├── reviews/
│   ├── ReviewPlatform.sol
│   ├── RatingAggregator.sol
│   └── ReputationSystem.sol
├── deploy/
├── test/
└── client/
```

## Contracts

- **ReviewPlatform** - Main review platform
- **RatingAggregator** - Encrypted rating aggregation
- **ReputationSystem** - Private reputation

## Technology

- Zama FHEVM v0.9
- Hardhat
- React

MIT License


