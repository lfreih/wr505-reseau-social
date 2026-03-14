# Synk - Nuxt Messaging App
Welcome to the Synk documentation. This project is a real-time messaging platform built with Nuxt 4, featuring image lightboxes, message search, and dynamic channel sorting.

## Installation

### Install dépendencies 

```bash
npm install
```

### Configuration

Before running the project, create a `.env` file in the root directory and add the following variables:

```bash
VITE_API_SLUG=api_slug
VITE_API_URL=api_url
VITE_URL_IMG=images_url
VITE_URL=url
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

## Production

Build the application for production:

```bash
npm run build
```

## Preview

Locally preview production build:

```bash
npm run preview
```

## Testing

This project uses **Cypress** for End-to-End (E2E) testing and **Vitest** for unit and component testing.

### 1. End-to-End Tests (Cypress)
E2E tests simulate real user journeys : log in and sending messages.

* **Open Cypress UI (Interactive Mode):**
    ```bash
    npx cypress open
    ```

> Ensure your Nuxt application is running (`npm run dev`) before launching Cypress, as the tests rely on the local server URL.

### 2. Unit Tests (Vitest)

Utilisés pour tester le stockage du token dans les cookies.

* **Lancer les tests :**
    ```bash
    npm run test
    ```
