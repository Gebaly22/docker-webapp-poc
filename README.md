# Docker Web Application POC

## Overview

This project demonstrates communication between a Node.js web application and a PostgreSQL database using Docker containers.

## Technologies

- Docker
- Node.js
- Express.js
- PostgreSQL

## Architecture

```
Browser
   |
   v
Web Application (Docker Container)
   |
Docker Network
   |
   v
PostgreSQL (Docker Container)
```

## Features

- Dockerized Node.js web application
- PostgreSQL running in a separate container
- Docker bridge network for container communication
- Employee data retrieved directly from PostgreSQL

## How to Run

### Build the application

```bash
docker build -t dockerwebapp .
```

### Create the Docker network

```bash
docker network create employee-network
```

### Start PostgreSQL

```bash
docker run -d --name postgres-db \
--network employee-network \
-e POSTGRES_USER=admin \
-e POSTGRES_PASSWORD=password \
-e POSTGRES_DB=employeesdb \
-p 5432:5432 postgres
```

### Create the Employees table

```sql
CREATE TABLE Employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

INSERT INTO Employees (name)
VALUES
('Ahmed'),
('Sara'),
('Mohamed');
```

### Start the web application

```bash
docker run -d --name web-app \
--network employee-network \
-p 3000:3000 dockerwebapp
```

Open:

```
http://localhost:3000
```