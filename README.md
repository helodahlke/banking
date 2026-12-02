# banking-api

Node.js API (Express) responsible for creating account, updating balance, making transfers and withdraws.

## Run
```bash
npm install
npm run dev
```
## Run tests
```bash
npm install -D jest ts-jest @types/jest supertest @types/supertest
npm test
```

## Endpoints
| Method | Route            | Response          |
|--------|-----------------|--------------------|
| GET    | /balance?account_id=123       | 200       |
| POST   | /events       | 201     |


## Example
```bash
curl -X GET localhost:3000/balance?account_id=123
```
```bash
curl -X POST localhost:3000/event -H "Content-Type: application/json" \
  -d '{"type":"deposit", {"destination": {"id":"300","balance": 10}}}'
```
## Layers

- `controller/` — HTTP controllers responsible for handling incoming requests, validating input, and returning HTTP responses.

- `data/` — Data storage files and persistence-related resources, such as JSON files.

- `interface/` — Application entry points and HTTP routes that expose the API endpoints.

- `repository/` — Data access layer responsible for reading, writing, and managing persisted data.

- `services/` — Business logic and application operations, responsible for executing business rules and coordinating domain operations.

- `tests/` — Unit and integration tests to ensure application behavior, business rules, and API endpoints work as expected.
