# Docker Web Application POC

## Overview

This project demonstrates a Node.js web application connected to PostgreSQL using Docker containers. The database schema and sample data are initialized automatically from the SQL file on first startup, so a new clone can run without manually creating databases or tables.

## Technologies

- Docker
- Docker Compose
- Node.js
- Express.js
- PostgreSQL

## Architecture

```text
Browser
   |
   v
Backend container (Express + Node.js)
   |
   v
PostgreSQL container
```

## Features

- Dockerized Node.js backend application
- PostgreSQL running in a separate container
- Automatic database initialization from init.sql
- Sample employee data loaded on first startup
- Container health check for reliable startup

## How to Run

From the project root, start everything with:

```bash
docker compose up -d --build
```

Once the containers are running, open:

```text
http://localhost:3000
```

## Database Initialization

The PostgreSQL container automatically runs [init.sql](init.sql) during first initialization. That script creates the Employees table and inserts sample data.

## Useful Commands

Stop the services:

```bash
docker compose down
```

Stop and remove the database volume to reset the database:

```bash
docker compose down -v
```

View running containers:

```bash
docker compose ps
```
