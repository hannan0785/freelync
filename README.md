# FreeWork Marketplace Mobile App

This Expo React Native app was generated from the provided Markdown feature specification for a freelance marketplace mobile app.

## What is included

- Splash screen
- Login and sign-up screens
- Role selection: Freelancer or Client
- Home screen with search, categories, job cards, and top freelancers
- Jobs screen with role-based behavior
- Job details screen
- Submit proposal flow
- Post job flow for clients
- Review proposals flow for clients
- Chat list and chat screen
- Freelancer/client profile screen
- Work delivery mock screen
- Payment release mock screen
- Rating/review screen
- Mock data stored in `src/data/mockData.js`

## Important note

This is a frontend demo app. It uses local React state and mock data only.

Not connected yet:

- Real backend API
- Real authentication or JWT storage
- Real WebSocket/Firebase chat
- Real payment gateway or escrow
- Real push notifications
- Real file upload

These parts are mentioned in the feature spec but need backend services before production.

## Requirements

Install Node.js first. Then install Expo Go on your Android/iPhone for quick testing.

## How to run

Open terminal in this folder and run:

```bash
npm install
npm start
```

Then:

- Press `a` for Android emulator
- Press `i` for iOS simulator on macOS
- Or scan the QR code with Expo Go mobile app

## Demo login

On the Login screen, use either button:

- `Login as Freelancer`
- `Login as Client`

The email/password fields are demo-only.

## Main files

```text
App.js
src/data/mockData.js
src/screens/
src/components/
src/styles/theme.js
docs/feature_spec.md
```

## Suggested next step for a real final-year/demo project

After this UI demo works, connect it with a backend:

- Node.js + Express or NestJS backend
- PostgreSQL for users, jobs, proposals, reviews, payments
- MongoDB or Firebase for chat/messages/notifications
- JWT authentication
- Stripe/PayPal/JazzCash/Easypaisa payment integration depending on your target market
