<!-- 8374e3bd-236f-4313-b2a9-a02eb4641e19 88e5aedf-3fea-4660-b4e8-d17dd2f3d218 -->
# Full Stack Web Development Challenge Plan

## 1. Project Initialization & Structure

- Create a monorepo-style structure with separate `frontend` and `backend` directories in the root.
- Initialize Git repository.

## 2. Backend (Node.js + Express + TypeScript)

**Directory**: `backend/`

- **Dependencies**: `express`, `cors`, `zod` (validation), `faker` (data generation), `ts-node`, `nodemon`.
- **Structure**:
- `src/server.ts`: Entry point.
- `src/routes.ts`: API route definitions.
- `src/store.ts`: In-memory data storage and seeding logic (Singleton pattern).
- `src/types.ts`: Shared interfaces.

### Implementation Details

1. **Data Store**:

- In-memory array of `Product` objects.
- **Seeding**: Generate 50-100 products on startup using `faker` (UUID, name, price, category, description).

2. **API Endpoints**:

- `GET /api/products`: Support pagination (page, limit) and partial search (name).
- `GET /api/products/:id`: Get single product.
- `POST /api/products`: Create product (Zod validation).
- `PUT /api/products/:id`: Update product.
- `DELETE /api/products/:id`: Delete product.
- `PUT /api/products/bulk-update-price`: Accepts `{ ids: string[], discountPercent: number }`.

3. **Configuration**:

- Basic CORS setup to allow frontend requests.
- Error handling middleware.

## 3. Frontend (React + TypeScript + Vite)

**Directory**: `frontend/`

- **Dependencies**: `react-router-dom` (routing), `@tanstack/react-query` (data fetching), `axios` (http client), `react-hook-form` (forms), `clsx`/`tailwind-merge` (styles), `lucide-react` (icons).
- **Styling**: Tailwind CSS for rapid, clean UI development.

### Implementation Details

1. **Routing (`react-router-dom`)**:

- `/`: **Customer Catalog** (Public).
- `/products/:id`: **Product Details** (Public).
- `/admin`: **Admin Dashboard** (Private/Admin view).

2. **State Management (`react-query`)**:

- Custom hooks for products: `useProducts`, `useProduct`, `useCreateProduct`, `useUpdateProduct`, `useDeleteProduct`, `useBulkUpdatePrice`.
- Invalidate queries on mutations to auto-refresh UI.

3. **Features**:

- **Customer View**: 
- Grid/List of products.
- Search bar (debounced).
- Pagination controls.
- **Admin Dashboard**:
- Table view of products.
- "Add Product" button -> Modal or Form view.
- "Edit" / "Delete" actions per row.
- **Bulk Actions**: Checkbox selection logic, "Apply Discount" input and button.

## 4. Development Workflow

- **Backend**: Run with `npm run dev` (nodemon).
- **Frontend**: Run with `npm run dev` (vite).
- **Concurrency**: Optionally use `concurrently` in root to run both with one command.

## 5. Verification

- Verify data seeding works.
- Test pagination and search.
- Test CRUD operations.
- Test Bulk Update specifically (UI updates without reload).

### To-dos

- [ ] Initialize project structure (backend and frontend directories)
- [ ] Setup Backend: Express, TS, Basic Server
- [ ] Implement Backend: In-memory Store & Seeding
- [ ] Implement Backend: API Routes (CRUD + Bulk)
- [ ] Setup Frontend: Vite, React, Tailwind, React Router
- [ ] Implement Frontend: API Client & React Query Hooks
- [ ] Implement Frontend: Customer Catalog (List, Search, Pagination)
- [ ] Implement Frontend: Product Details View
- [ ] Implement Frontend: Admin Dashboard (Table, CRUD)
- [ ] Implement Frontend: Bulk Price Update Feature