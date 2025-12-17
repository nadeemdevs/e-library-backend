# E-library backend

## How to run

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Ensure you have a `.env` file with the following variable (a default is provided):
    ```env
    PORT=3000
    JWT_SECRET=supersecretkey
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    The server will start on `http://localhost:3000`.

4.  **Build and Start Production Server**:
    ```bash
    npm run build
    npm start
    ```

## Endpoints

### Auth
- **POST** `/api/auth/login`
    - Logs in a user and returns a JWT token.
    - Body: `{ email, password }`

### Books
- **GET** `/api/books/home`
    - Retrieves a list of available books.
    - Requires Authentication.

- **POST** `/api/books/addBook`
    - Adds a new book to the library.
    - Requires Authentication and Admin role.
    - Body: `{ bookName, author, publicationYear }`

- **DELETE** `/api/books/deleteBook`
    - Deletes a book from the library.
    - Requires Authentication and Admin role.
    - Body: `{ bookName }`

### Health
- **GET** `/health`
    - Health check endpoint to verify server status.
