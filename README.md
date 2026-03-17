# React Native Store Assistant

A showpiece React Native concept app for store operations, task execution, and associate workflow visibility. This repo broadens the portfolio with a practical mobile delivery story tied to retail operations.

![Preview](docs/assets/preview.svg)

## Stack

- React Native
- Expo-style app structure
- TypeScript-friendly layout

## Highlights

- task-oriented mobile UI designed for quick in-store actions
- clear operational cards for queue monitoring and approvals
- utility-layer tests for priority scoring logic

## Architecture

```mermaid
flowchart LR
	A[Store Associate App] --> B[Task Cards]
	A --> C[Alerts and Approvals]
	B --> D[Task Priority Rules]
	C --> D
	D --> E[Operations API]
```

## Local Run

```bash
npm install
npm start
npm test
```
