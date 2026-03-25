# Music Model: Progressive House Explorer

This project is a music recommendation web application built with **React**, **Node.js**, and the **SoundCloud API**.

## Features
- **Search**: Search for genres (e.g., "Progressive House") or artist names.
- **Recommendations**: Select a track to see "related" tracks (recommendations) directly from SoundCloud.
- **Embedded Player**: Listen to track previews within the app.

## Step-by-Step Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/) installed on your system.
- A **SoundCloud Client ID**.

### 2. Getting a SoundCloud Client ID
SoundCloud has restricted new API key registrations. However, you can find your "guest" client ID from the SoundCloud website:
1. Open [SoundCloud](https://soundcloud.com) in Chrome/Firefox.
2. Open **Developer Tools** (F12) -> **Network** tab.
3. Refresh the page and filter by `client_id`.
4. Copy the value of the `client_id` parameter from any of the API requests.

### 3. Configuration
1. Open the `/server/index.js` file.
2. Replace the `CLIENT_ID` placeholder with your actual SoundCloud Client ID.

### 4. Running the Application
I have set up the project so you can run it easily.

**Start the Backend:**
Navigate to the `server` folder and run:
```bash
npm start
```

**Start the Frontend:**
Navigate to the `client` folder and run:
```bash
npm run dev
```

### 5. Using the App
1. The app will open at `http://localhost:5173`.
2. Type "Progressive House" in the search box.
3. Click **Exploration**.
4. Click on any track card to play it and see relevant track suggestions below the player.

---
*Built with ❤️ by Antigravity*
