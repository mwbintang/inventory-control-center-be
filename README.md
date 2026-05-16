# Inventory Control Center API

A robust backend service for managing inventory, built with Express, TypeScript, and Sequelize. This service features pessimistic locking for race-condition prevention and uses a layered architecture.

## Features

- **Layered Architecture**: Clear separation of Routes, Controllers, and Services.
- **Pessimistic Locking**: Prevents race conditions during concurrent stock updates using MySQL's row-level locking (`FOR UPDATE`).
- **Eager Loading**: Fetches associated Category data when retrieving products.
- **Automated Tracking**: Automatically logs all stock changes to a `StockLogs` table.

## Prerequisites

- Node.js (v12+ recommended, optimally v18+)
- MySQL Server

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Copy the `.env.example` file to create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   Then configure your database credentials in `.env`:
   ```env
   PORT=3000
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=inventory_db
   ```

3. **Database Migrations**
   Run the migrations to create the required tables:
   ```bash
   npx sequelize-cli db:migrate
   ```

4. **Database Seeding (Optional)**
   Seed the database with initial Categories and Products:
   ```bash
   npx sequelize-cli db:seed:all
   ```

5. **Start the Server**
   Start the application in development mode:
   ```bash
   npm run dev
   ```

## Unit Testing

The project uses Jest with `ts-jest` and Supertest for API-level unit tests. Tests are stored in `src/__tests__/`.

Before running tests, make sure MySQL is running and configure `.env` to use a disposable test database. The current test suite calls `sequelize.sync({ force: true })`, which drops and recreates tables in the configured database.

Example test configuration:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=inventory_db_test
```

Create the test database if it does not exist:

```sql
CREATE DATABASE inventory_db_test;
```

Run the tests:

```bash
npm test
```

For the concurrency/race-condition test, run Jest in a single worker to keep database setup and teardown predictable:

```bash
npm test -- --runInBand
```

The current test verifies that two concurrent `PATCH /api/inventory/:id/reduce` requests update stock correctly and create matching `StockLogs` records.

## API Endpoints

### 1. Get Inventory Report
- **Endpoint**: `GET /api/inventory/report`
- **Description**: Returns a list of all products along with their associated category.
- **Response Example**:
  ```json
  {
    "data": [
      {
        "id": 1,
        "name": "Laptop",
        "stock": 50,
        "categoryId": 1,
        "createdAt": "2026-05-16T00:00:00.000Z",
        "updatedAt": "2026-05-16T00:00:00.000Z",
        "category": {
          "id": 1,
          "name": "Electronics"
        }
      }
    ]
  }
  ```

### 2. Reduce Stock
- **Endpoint**: `PATCH /api/inventory/:id/reduce`
- **Description**: Reduces the stock of a specific product. Handles concurrent requests gracefully by locking the database row.
- **Request Body**:
  ```json
  {
    "quantity": 5
  }
  ```
- **Response Example**:
  ```json
  {
    "message": "Stock reduced successfully.",
    "product": { ... }
  }
  ```
- **Side Effect**: Automatically creates a new record in the `StockLogs` table tracking `previousStock`, `newStock`, and `quantityReduced`.

## Architecture Details

- **`src/routes/`**: Defines the Express endpoints.
- **`src/controllers/`**: Handles incoming HTTP requests and extracts parameters to pass to the service layer.
- **`src/services/`**: Contains core business logic (e.g., executing transactions, acquiring locks, creating logs).
- **`src/middlewares/`**: Contains standard middlewares like global error handling.
- **`src/models/`**: Defines the database schema and relationships using `sequelize-typescript`.
- **`src/migrations/` & `src/seeders/`**: Houses database schema setup and initial data populations managed by `sequelize-cli`.
