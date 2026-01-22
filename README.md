# Local Chat Application

## Project Overview

This is a real-time chat application designed to operate on a local network. It allows multiple users connected to the same network to exchange messages instantly. The system is composed of a Python-based backend server and a React-based frontend client, utilizing WebSockets for full-duplex communication.

### Key Technologies
*   **Backend:** Python, Flask, Flask-SocketIO, Eventlet
*   **Frontend:** JavaScript, React, Vite, Socket.IO Client
*   **Communication:** WebSockets (Socket.IO protocol)

### Architecture
The application follows a client-server architecture:
1.  **Server (`app.py`):** hosting a Flask application with Socket.IO integration. It listens for incoming messages on the `chat_message` event and broadcasts them to all connected clients via the `spit_back` event.
2.  **Client (`frontend/`):** A Single Page Application (SPA) built with React. It connects to the server, sends user messages, and updates the UI in real-time upon receiving broadcasted messages.

## Building and Running

### Backend
The backend is located in the root directory. It uses `Pipenv` for dependency management (implied by `Pipfile`), though it can also run with standard `pip` if dependencies are installed manually.

1.  **Install Dependencies:**
    ```bash
    pipenv install
    ```
    *Or manually:* `pip install flask flask-socketio eventlet`

2.  **Start the Server:**
    ```bash
    pipenv run python app.py
    ```
    *   The server will start on `http://0.0.0.0:5000`.

### Frontend
The frontend is located in the `frontend` subdirectory.

1.  **Navigate to directory:**
    ```bash
    cd frontend
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Start Development Server:**
    ```bash
    npm run dev
    ```
    *   To allow access from other devices on the network (e.g., mobile phones), use:
        ```bash
        npm run dev -- --host
        ```

## Development Conventions

*   **Communication Protocol:**
    *   **Event `chat_message`:** Emitted by the client with a string payload when a user sends a message.
    *   **Event `spit_back`:** Emitted by the server to all clients (broadcast) containing the message string to be displayed.
*   **Network Configuration:**
    *   The frontend is configured to dynamically determine the server's IP address using `window.location.hostname` to facilitate local network connections (e.g., accessing via `192.168.x.x` instead of `localhost`).
    *   The backend is configured to listen on `0.0.0.0` to accept external connections.
