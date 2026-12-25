-> Docker Practise

A small MERN demo project for learning how to package and run a multi-service application with Docker Compose. It is a learning project, not a production-ready application.

-> What is included

-- Frontend: React and Vite, built into static files and served by Nginx.
-- API: Node.js and Express, with Mongoose for connecting to MongoDB.
-- Database: MongoDB 7, with data stored in a Docker named volume.
-- Orchestration: Docker Compose builds and runs the services together.

Nginx serves the frontend on port `8080` and forwards requests under `/api/` to the API container. The API connects to MongoDB using the Compose service name `mongo`.

-> Prerequisites

- Docker Desktop (or Docker Engine) with Docker Compose
- Git, if you want to clone the project

-> Run the project

Clone the repository and enter its directory:

```bash
git clone https://github.com/raju-miriyala8/Docker-Practise.git
cd Docker-Practise
```

Build the images and start the containers:

```bash
docker compose up --build
```

Open the frontend at <http://localhost:8080>. Compose starts MongoDB, waits for it to become healthy before starting the API, and waits for the API health check before starting the frontend.

To stop the containers, press `Ctrl+C` and run:

```bash
docker compose down
```

The MongoDB data volume is kept when you stop the project. To also remove that data and start with an empty database next time, run:

```bash
docker compose down -v
```

Warning: `-v` deletes the database volume and its data.

-> Try the demo API

The API is available through the frontend's Nginx proxy:

| URL | Purpose |
| --- | --- |
| <http://localhost:8080/api/health> | Check API and database readiness |
| <http://localhost:8080/api/> | Show the API greeting |
| <http://localhost:8080/api/add/Ada> | Save a user named `Ada` |
| <http://localhost:8080/api/users> | List saved users |

The `/api/add/:name` route writes to the database using `GET` to keep the demo simple. Real applications should use an appropriate write method, such as `POST`.

-> Useful Docker Compose commands

Run these from the project directory:

```bash
docker compose ps                 # Show service status
docker compose logs -f            # Follow logs from all services
docker compose logs -f api        # Follow API logs
docker compose down               # Stop and remove containers and network
docker compose down -v            # Also remove named volumes and database data
```
-> What this project helps you practise

- Writing Dockerfiles for a Node.js API and a React frontend
- Building the frontend in one image stage and serving it with Nginx in another
- Defining services, startup health checks, and dependencies in Compose
- Connecting containers over the Compose network using service names
- Persisting database data with a named volume
- Proxying API requests from Nginx to the API container

This intentionally small project is for learning Docker packaging and local container workflows; it does not include production concerns such as authentication, input validation, or deployment configuration.
