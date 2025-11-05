# Car Desk API

## Overview
REST API for managing vehicle listings with NestJS, PostgreSQL, and local media storage.

## Configuration
- `.env` for local Node execution (localhost database, `uploads/` folder).
- `.env.docker` for Docker Compose (uses the `db` service, `/app/uploads` path).
- Copy each example file, replace placeholders, and keep both files out of version control.

## Docker Compose
1. `cp .env.example .env` and `cp .env.docker.example .env.docker`, then update secrets.
2. `docker compose up --build`
3. API available at `http://localhost:3000/api`; Swagger at `http://localhost:3000/docs`.
4. Shut down with `docker compose down`.

## Default Admin
On startup the app seeds an administrator if `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set. Update the env values and restart to rotate the default account.

### Sample Local `.env`
```
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=5334
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=auto_desk
DB_SYNCHRONIZE=true

JWT_ACCESS_SECRET=local_access_secret
JWT_REFRESH_SECRET=local_refresh_secret
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

FILE_UPLOAD_DIR=uploads
FILE_MAX_SIZE_MB=10
FILE_ALLOWED_TYPES=image/jpeg,image/png,image/webp

BCRYPT_SALT_ROUNDS=10

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=ChangeMe123!
ADMIN_FIRST_NAME=Default
ADMIN_LAST_NAME=Admin
ADMIN_ROLES=admin,user
```

### Sample Docker `.env.docker`
```
NODE_ENV=production
PORT=3000

DB_HOST=db
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=auto_desk
DB_SYNCHRONIZE=true

JWT_ACCESS_SECRET=docker_access_secret
JWT_REFRESH_SECRET=docker_refresh_secret
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

FILE_UPLOAD_DIR=/app/uploads
FILE_MAX_SIZE_MB=10
FILE_ALLOWED_TYPES=image/jpeg,image/png,image/webp

BCRYPT_SALT_ROUNDS=10

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=ChangeMe123!
ADMIN_FIRST_NAME=Default
ADMIN_LAST_NAME=Admin
ADMIN_ROLES=admin,user

POSTGRES_DB=car_desk
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
```