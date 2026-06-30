# NftMarketplace

A mobile NFT marketplace UI prototype built with Expo SDK 54, React Native, and Expo Router. The project focuses on a polished browsing experience with animated onboarding, collection discovery, bold artwork, and bid-oriented detail views.

<!-- <p align="center">
  <img src="./assets/images/screenbeast.png" alt="NftMarketplace preview artwork" width="260" />
</p> -->

## Overview

NftMarketplace is a frontend-focused concept app for exploring NFT-style collections on mobile. The current build is centered on visual presentation and motion design rather than wallet connectivity, live bidding, or backend marketplace features.

## Features

- Swipe-driven onboarding with an animated call to action
- Collection browsing screen with featured stats and stylized NFT cards
- Detail screen with blur panels, owner info, highest bid highlights, and slide-style interaction
- File-based navigation powered by Expo Router
- Motion and gesture interactions powered by Reanimated and Gesture Handler
- Local mock collection data and custom artwork assets

## Tech Stack

- Expo SDK 54
- React Native 0.81
- React 19
- Expo Router
- React Native Reanimated
- React Native Gesture Handler
- Expo Blur
- Expo Linear Gradient
- TypeScript

## Project Structure

```text
app/
  index.tsx
  (screens)/
    home.tsx
    beast.tsx
    bid.tsx
components/
constants/
assets/
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the Expo development server:

```bash
npm run start
```

3. Run the app on your preferred platform:

```bash
npm run android
npm run ios
npm run web
```

## Video Presentation

A short walkthrough video is included in the repository:

- [Watch the demo video](./assets/images/marketplace.mp4)

<!-- <p align="center">
  <a href="./assets/images/marketplace.mp4">
    <img src="./assets/images/screenbeast.png" alt="Open the NftMarketplace demo video" width="260" />
  </a>
</p> -->

## Notes

- The app currently uses local mock data from `constants/data.ts`.
- `beast.tsx` and `bid.tsx` currently share the same UI, so the project should be presented as a UI prototype rather than a complete bidding product.
