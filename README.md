# Todo Application

This is a full-stack Todo application with a React-based (Next.js) frontend and a Node.js backend.

## Project Structure

-   `/backend`: Contains the Node.js/Express backend server.
-   `/todo`: Contains the Next.js frontend application.

## Getting Started

You will need to run both the backend and frontend servers simultaneously in separate terminals.

### Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Create an environment file:**
    Create a file named `.env` in the `backend` directory and add the following environment variables. Adjust the `DATABASE_URL` to match your local database configuration.

    ```env
    DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
    PORT=4000
    CORS_ORIGIN=http://localhost:3000
    ```
    *Example:*
    ```env
    DATABASE_URL="mysql://root:password@localhost:3306/todo_db"
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Set up the database:**
    This project uses Prisma as an ORM. You'll need to generate the Prisma client and then run the database migrations to set up your database schema.

    ```bash
    # Generate the Prisma client
    npm run prisma:generate

    # Run database migrations
    npm run prisma:migrate
    ```

5.  **Run the backend server:**
    ```bash
    npm run dev
    ```
    The backend server will start on the port specified in your `.env` file (e.g., `http://localhost:4000`).

### Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd todo
    ```

2.  **Create an environment file:**
    Create a file named `.env.local` in the `todo` directory and add the following environment variable. This should point to your running backend server.

    ```env
    NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Run the frontend server:**
    ```bash
    npm run dev
    ```
    The frontend application will start on `http://localhost:3000`.

Open [http://localhost:3000](http://localhost:3000) in your browser to use the application.

## Tech Stack

### Backend

-   **Node.js**
-   **Express**
-   **TypeScript**
-   **Prisma** (ORM for database management)
-   **ts-node-dev** for development

### Frontend

-   **Next.js** (React Framework)
-   **React**
-   **TypeScript**
-   **Tailwind CSS**
-   **Turbopack** for development
