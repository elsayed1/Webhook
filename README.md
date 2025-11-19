# Webhook

This repository contains a simple webhook example using Hono.

## What it does

- Implements POST /webhook which returns the body of the request as the response.

## Install & Run

Install dependencies:

```bash
npm install
```

Run server:

```bash
npm run start
```

Development (auto reload):

```bash
npm run dev
```

## Example requests

Send JSON:

```bash
curl -X POST http://localhost:3000/webhook -H "Content-Type: application/json" -d '{"hello":"world"}'
```

Send plain text:

```bash
curl -X POST http://localhost:3000/webhook -H "Content-Type: text/plain" -d 'hello world'
```