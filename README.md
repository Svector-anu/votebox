# ChainVote

A decentralized voting dApp with proposals and vote tallying on Base (EVM) and Stacks blockchains.

## Overview

ChainVote empowers communities to create proposals and vote on them transparently.

## Features

- Create proposals
- Vote on proposals (Yes/No)
- Real-time tallying
- Multi-chain support

## Technology Stack

### Frontend
- Next.js 14+ with TypeScript
- Tailwind CSS

### Base
- Solidity
- Foundry

### Stacks
- Clarity
- Clarinet

## Smart Contracts

### Base Contract
`ChainVote.sol`:
- `createProposal(string description)`
- `vote(uint256 proposalId, bool support)`
- `getProposal(uint256 proposalId)`

### Stacks Contract
`chain-vote.clar`:
- `(create-proposal (description (string-utf8 256)))`
- `(vote (proposal-id uint) (support bool))`
