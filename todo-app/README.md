# Build a Todo App with SolidX

This folder contains the generated SolidX project produced from the tutorial flow: scaffold a SolidX app, connect an agent through the SolidX MCP server, and generate a `todo-management` app with a `todoItem` model.

This is a beginner-first tutorial project, not a production-hardened application.

## What This Repo Contains

- SolidX backend in `solid-api`
- SolidX admin UI in `solid-ui`
- Generated `todo-management` module
- Generated `todoItem` model with list, form, and tree views
- Swagger API docs at `http://localhost:3000/docs`

## Prerequisites

Install these before working through the tutorial:

- Docker Desktop or Docker Engine
- Node.js 22+
- `solidctl`
- Python 3.11+ if you plan to use the MCP flow

Verify the environment:

```bash
docker --version
solidctl --version
python3 --version
```

References:

- [SolidX Quick Start](https://docs.solidxai.com/docs/quick-start)
- [Using the SolidX MCP Server](https://docs.solidxai.com/docs/quick-start/using-solidx-mcp-server)

## Recreate the Tutorial From Scratch

Follow these steps in order to reproduce the tutorial locally.

## Start PostgreSQL Locally

This tutorial uses an external PostgreSQL container:

```bash
docker run -d \
  --name SolidX_DB \
  -e POSTGRES_USER=solidx_app_user \
  -e POSTGRES_PASSWORD=strongpassword \
  -e POSTGRES_DB=solidx_app_db \
  -p 5432:5432 \
  -v solidx_pgdata:/var/lib/postgresql/data \
  postgres:17
```

This command starts the PostgreSQL container used by the tutorial.

## Create the todo-app

Start from an empty directory and run:

```bash
solidctl create-app
```

Scaffold your project:

![Project scaffold setup](./images/setup-project-scaffold.png)


These values are fine for local tutorial use. Change them for any real environment.

## Start the Generated App

After scaffolding, move into the generated project and start the app:

```bash
cd todo-app
solidctl start:dev
```

Then sign in to `http://localhost:3001` with:

- Username: `sa`
- Password: `Admin@3214$`

Available endpoints:

- API: `http://localhost:3000`
- Swagger: `http://localhost:3000/docs`
- Admin UI: `http://localhost:3001`

## Connect Through MCP

After the app is running:

1. Open `http://localhost:3001`.
2. Go to `IAM -> User`.
3. Open the admin user.
4. Enable `Allow API Key Generation`.
5. Open the `API Keys` tab.
6. Generate a key.
7. Copy it immediately and store it safely.

You will not be able to see the full key again later.

![Generate API key in the admin UI](./images/generate-api-key.png)

Start the SolidX MCP server:

```bash
solidctl mcp start
```

Endpoint:

```text
http://localhost:9000/mcp
```

Required header:

```text
solidx-api-key: sldx_...
```

Claude Desktop, Codex CLI, Cursor, and other MCP-capable clients expose different configuration surfaces, but the integration rule is the same:

- point the client at `http://localhost:9000/mcp`
- send the `solidx-api-key` header

Official reference:

- [Using the SolidX MCP Server](https://docs.solidxai.com/docs/quick-start/using-solidx-mcp-server)

## Prompts Used

Prompt 1:

```text
Create a SolidX module called todo-management.
```

Prompt 2:

```text
Inside todo-management, create a todoItem model with these fields: title as required short text, description as long text, dueDate as date, priority as a static selection with values low, medium, and high and default medium, and status as a static selection with values pending, inProgress, and completed and default pending.
```

## Generated UI and API

Once your agent is connected to the SolidX MCP server, those two prompts are enough to generate the first working version of the app.

Create your first Todos in the admin UI:

1. Open `http://localhost:3001`.
2. Click the top-left menu icon at `Solid Core`.
3. Switch to `Todo Management`.
4. Open `Todo Item`.
5. Start creating Todo items.

![Todo Items admin list](./images/todo-items-admin-list.png)

For `todoItem`, SolidX generated:

- a `list` view
- a `form` view
- a `tree` view

SolidX also generated actions and menu wiring so the module appears in the admin UI immediately.

You do not need to hand-wire the first navigation path yourself.

## todoItem Model

The generated `todoItem` model contains:

- `title`: required short text
- `description`: long text
- `dueDate`: date
- `priority`: static selection with `low`, `medium`, `high`, default `medium`
- `status`: static selection with `pending`, `inProgress`, `completed`, default `pending`

This gives you required fields, long text, dates, enum-style selections, and sensible defaults without extra complexity.

## Project Structure

Key files:

- `solid-api/src/todo-management/entities/todo-item.entity.ts`
- `solid-api/src/todo-management/dtos/create-todo-item.dto.ts`
- `solid-api/src/todo-management/dtos/update-todo-item.dto.ts`
- `solid-api/src/todo-management/controllers/todo-item.controller.ts`
- `solid-api/src/todo-management/services/todo-item.service.ts`
- `solid-api/src/todo-management/repositories/todo-item.repository.ts`
- `solid-api/src/todo-management/metadata/todo-management-metadata.json`
- `solid-api/src/todo-management/todo-management.module.ts`
- `solid-ui/src/todo-management/todo-management.ui-module.ts`

## Troubleshooting

### Python Is Missing

If `solidctl mcp start` fails because Python is unavailable:

```bash
python3 --version
```

Install Python 3.11+ and retry.

### MCP Client Cannot Connect

Verify:

- `solidctl start:dev` is running
- `solidctl mcp start` is running
- the endpoint is exactly `http://localhost:9000/mcp`
- the `solidx-api-key` header is present
- the copied key is still valid

### API Calls Return 401

If Swagger or another client returns `401 Unauthorized`, usually one of these is true:

- you did not authenticate yet
- you did not click `Authorize`
- the token expired
- the API key or bearer token is wrong

### MCP Setup Differs by Client

Claude Desktop, Codex CLI, Cursor, and other MCP-capable clients have different configuration surfaces, but the server target is the same:

- `http://localhost:9000/mcp`
- header: `solidx-api-key`
