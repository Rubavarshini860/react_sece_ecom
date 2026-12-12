# Marketly frontend

Marketly is a React storefront and seller catalog UI for the
[backend_sece_ecom1 API](https://github.com/Rubavarshini860/backend_sece_ecom1).
Buyers and sellers register separately, then log in to browse the product
catalog. Seller accounts can add, edit, and delete their own product listings.
The backend does not currently provide checkout or payment endpoints.

## Run locally

```sh
npm install
npm run dev
```

By default, the frontend uses the deployed API at
`https://backend-sece-ecom1.onrender.com`. To use another backend, create a
`.env.local` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:3000
```

Restart Vite after changing environment variables. The API URL should be the
server origin without an `/api` suffix.

## Backend integration

- `POST /api/register` creates a buyer or seller account.
- `POST /api/login` returns a JWT that the frontend stores for authenticated
  requests.
- `GET /products?maxlimit=100` loads the catalog and requires a bearer token.
- Seller listing management uses `POST /products`, `PATCH /product/:id`, and
  `DELETE /product/:id`.

The backend controls authorization and ownership; frontend role checks only
show the relevant seller controls. Registration supports buyer and seller
roles. Admin accounts must be provisioned by the backend.
Product prices are numeric in the API and do not include a currency field, so
the frontend displays the submitted amount without assigning a currency.

## Checks

```sh
npm run build
npm run lint
```
