# Path A


### 1. `backend/README.md`



````markdown
# FoodW Service API - Backend

This is the backend service for the **A2SV Eskalate Full Stack Assessment Test**. It provides a RESTful API to manage food items, built with Node.js, Express, and Drizzle ORM connected to a PostgreSQL database.

This project follows **Path A (Recommended)** from the assessment guidelines, focusing on a rock-solid backend API.

## Features

- **CRUD Operations**: Full Create, Read, Update, and Delete functionality for food items.
- **Search**: Endpoint to search for food items by name.
- **RESTful Design**: Follows standard REST API conventions and naming.
- **Scalable Structure**: Organized folder structure for controllers, routes, models, and database configuration.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Environment Management**: `dotenv`

---

## Getting Started

Follow these instructions to get the backend server up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A running [PostgreSQL](https://www.postgresql.org/) database instance.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone the repo
    cd cloned repo
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Environment Variables

The server requires environment variables to connect to the database and configure the port.

1.  Create a `.env` file in the `backend` directory by copying the example file:
    ```bash
    cp .env.example .env
    ```

2.  Open the `.env` file and update the variables with your local configuration:
   

### Database Setup

1.create db in neon & paste its url on DATABASE_URL  
2.  The application will automatically create the necessary tables when it starts up for the first time.

### Running the Application

-   **For development (with auto-reloading):**
    ```bash
    npm run dev
    ```

-   **For production:**
    ```bash
    npm start
    ```

The server will start and be accessible at `http://localhost:4000`.

---

## API Endpoints

All endpoints are prefixed with `/api`.

| Method | Endpoint                    | Description                                         |
| :----- | :-------------------------- | :-------------------------------------------------- |
| `GET`  | `/foods`                    | Get a list of all food items.                       |
| `GET`  | `/foods?name=[searchTerm]`  | Search for food items by name (case-insensitive).   |
| `GET`  | `/foods/:id`                | Get a single food item by its ID.                   |
| `POST` | `/foods`                    | Create a new food item.                             |
| `PUT`  | `/foods/:id`                | Update an existing food item by its ID.             |
| `DELETE`| `/foods/:id`                | Delete a food item by its ID.                       |

### Example `cURL` tests can be found in the `test_api.sh` script.
````

---

### 2. `frontend/README.md`



````markdown
# FoodWagen UI - Frontend

This is the frontend application for the **A2SV Eskalate Full Stack Assessment Test**. It is a responsive single-page application (SPA) built with React, Vite, and TypeScript, designed to interact with the backend Food Service API.

## Features

-   **View Meals**: Displays a grid of featured meals fetched from the backend.
-   **Add & Edit**: A functional modal allows users to create new food items and edit existing ones.
-   **Delete Meals**: Users can delete food items with a confirmation prompt.
-   **"Load More"**: Implements pagination to progressively load more meals.
-   **Server State Management**: Uses **TanStack Query** to efficiently manage caching, fetching, and mutating of server data.
-   **Responsive Design**: The UI is designed to work smoothly on mobile, tablet, and desktop screens.
-   **Modern Tooling**: Built with Vite for a fast and modern development experience.

## Tech Stack

-   **Framework**: React
-   **Build Tool**: Vite
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS
-   **State Management**: TanStack Query (React Query)
-   **API Communication**: Axios
-   **Icons**: Lucide React
-   **Notifications**: `sonner`

---

## Getting Started

Follow these instructions to get the frontend application running locally.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or newer)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
-   A running instance of the [Food Service API (Backend)](#). The backend must be running for the frontend to fetch data.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone repo
    cd cloned_repo
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Configuration

The frontend is configured to connect to the backend API running at `http://localhost:4000`. If your backend is running on a different URL, you must update the `baseURL` in `src/api/foodApi.ts`:

```typescript
// src/api/foodApi.ts
const API = axios.create({
  baseURL: "http://localhost:4000/api", // <-- Update this URL if needed
});
```

### Running the Application

To start the development server, run:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

---

## Available Scripts

In the project directory, you can run:

-   `npm run dev`: Starts the application in development mode.
-   `npm run build`: Bundles the app for production.
-   `npm run lint`: Lints the source code for errors and style issues.
-   `npm run preview`: Serves the production build locally for testing.

## Project Structure

The project follows a standard feature-based structure to keep code organized and maintainable.

```
src/
├── api/          # Contains functions for making API calls (e.g., foodApi.ts)
├── components/   # Reusable React components (Header, Footer, FoodCard, etc.)
├── pages/        # Main page components (e.g., FoodPage.tsx)
├── types/        # TypeScript type definitions (e.g., index.ts)
├── App.tsx       # Main application component with routing
└── main.tsx      # Entry point of the application
```
````