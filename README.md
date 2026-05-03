# Custom Greetings & Wishes App

## Overview

This application allows users to create personalized greeting cards by selecting templates and overlaying their name and profile image.

---

## Features

### Authentication

* Email login (mock)
* Google login (mock)
* Guest login

### Profile Setup

* User name input
* Profile image upload

### Home Page

* Categorized templates (Birthday, Festival, Anniversary)
* Grid layout
* Live preview with user name & profile overlay

### Personalization

* Canvas-based image generation
* Profile + name merged into template

### Sharing

* Download generated image
* Native share (WhatsApp, etc.)

### Premium Feature

* Premium templates locked
* Upsell popup

---

## Tech Stack

* React.js (Vite)
* TypeScript
* Tailwind CSS
* Zustand (state management)
* HTML Canvas API

---

## Setup Instructions

```bash
npm install
npm run dev
```

---

## Note

Authentication is mocked using local state for demo purposes. It can be replaced with Firebase/Auth0 in production.

---

## Future Improvements

* Real authentication (Firebase)
* Backend API for templates
* Subscription integration
* Better image editor (drag/resize)

---

## Demo Flow

Login → Profile Setup → Home → Click Template → Preview → Share/Download

---
