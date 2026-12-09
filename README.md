# Day 01: Environment Setup & Django API

This repository tracks my daily learning progress. On Day 01, I configured the local environment, resolved Git SSH authentication, and developed a basic greeting and math REST API using Django Rest Framework (DRF).

---

## Task 1 & 2: Environment & Git Setup
- Installed: **Python 3, Node.js, NPM, Git, VS Code, and Postman**
- Configured passwordless authentication securely using **SSH Keys** (`id_ed25519.pub`).
- Structured workspace folder layout with an active `.gitignore` safety filter.

---

## Task 3: Django "Hello API" Implementation

### Project Execution Flow
```bash
# Setup Virtual Environment
python3 -m venv venv
source venv/bin/activate
pip install django djangorestframework

## Start Server
python manage.py runserver
```

### API Endpoints Logic
Developed inside `hello/views.py` using DRF's `APIView`:
- **GET** `/api/hello/` ➔ Returns `{"message": "Hello Shivani"}`
- **GET** `/api/hello/<name>/` ➔ Returns dynamic customized name greeting.
- **POST** `/api/add/` ➔ Accepts JSON payload `{"a": 5, "b": 7}` and outputs `{"result": 12}`. Returns HTTP `400 Bad Request` if data structure parameters are omitted.

---

## Verification Screenshots

### 1. GET — Static Greeting
- **URL:** `http://127.0.0.1:8000/api/hello/`
- **Output Screenshot:**
![Static Greeting Output](Screenshots/get-hello.png)

### 2. GET — Dynamic Greeting
- **URL:** `http://127.0.0.1:8000/api/hello/Kashi/`
- **Output Screenshot:**
![Dynamic Greeting Output](Screenshots/get-Kashi.png)

### 3. POST — Math Addition Success
- **URL:** `http://127.0.0.1:8000/api/add/`
- **Payload:** `{"a": 5, "b": 7}`
- **Output Screenshot:**
![Math Success Output](Screenshots/post-add.png)

### 4. POST — Validation Guard Failure
- **URL:** `http://127.0.0.1:8000/api/add/`
- **Payload:** `{"a": 5}` (Missing `b`)
- **Status Code:** `400 Bad Request`
- **Output Screenshot:**
![Validation Error Output](Screenshots/post-error.png)
---

## Task 4: React "Hello" Application

### Project Execution Flow
```bash
# Initialize and launch the React application
cd day-01
npm create vite@latest frontend -- --template react
cd frontend && npm install
npm run dev
```

### Component Architecture
Developed inside `src/App.jsx` using modular UI structures:
- **Header Component:** Dynamic header accepting a custom rendering `title` prop.
- **Counter Component:** State-driven utility utilizing `useState` to manage reactive `increment`, `decrement`, and `reset` lifecycle functions.
- **Greeting Input Component:** Captures real-time text entries via input data-binding to display a fluid `"Hello <input>"` welcome string instantly.

---

## Task 5: Conceptual Documentation

### 1. REST APIs & Core HTTP Methods
A **REST API** is an architectural pattern that enables communication between a client (frontend) and a server (backend) using standard HTTP protocol requests:
- **GET:** Safely retrieves data from a resource without changing anything.
- **POST:** Submits new data to create a new resource on the server.
- **PUT:** Updates or completely replaces an existing target resource.
- **PATCH:** Modifies an existing resource with partial, specific updates.
- **DELETE:** Permanently removes a targeted resource.

### 2. HTTP Status Codes Reference Guide
- **200 OK:** The request succeeded, and data was fetched or loaded successfully.
- **201 Created:** The request succeeded and resulted in a brand-new resource being created.
- **400 Bad Request:** The server cannot understand or process the request due to missing arguments or bad syntax.
- **401 Unauthorized:** Authentication is missing or has failed (the server does not know who you are).
- **403 Forbidden:** The server understands who you are, but you do not have permission to access that file or folder.
- **404 Not Found:** The server cannot find the requested resource or URL link path.
- **500 Internal Server Error:** Something broke directly inside the backend server code.

### 3. Django Project vs. Django App
- **Django Project:** The entire website container configuration. It handles grand settings like databases, security keys, and global roadmaps (`urls.py`).
- **Django App:** A small, modular submodule within the project focused on a single independent task (e.g., our `hello` app only handles greetings and math view logic).

### 4. React Components, Props, and State
- **Components:** Independent, reusable Lego blocks of code that build the visual User Interface.
- **Props:** Read-only characteristics or parameters passed down from a parent component to a child component (like our title string).
- **State:** Active internal memory managed inside a component using hooks like `useState`. When State values change, React automatically rerenders that part of the screen.

---

## Developer Completion Checklist
- [x] 3 Django API endpoints functioning and tested.
- [x] 3 React components built and rendering correctly.
- [x] README populated with documentation and screenshots.
- [x] Verified `venv/` and `node_modules/` are excluded via `.gitignore`.

__________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________

# Day 02: Django ORM Database Queries Log

This document acts as a verified cheat sheet and execution log for all Object-Relational Mapping (ORM) query operations practiced inside the Django shell.

---

### Shell Setup: Mandatory Imports
*Run these commands every single time you open a fresh shell session to load the models into terminal memory:*

```python
from library.models import Author, Book
from django.db.models import Sum, Count
```

---

### Assignment Target Queries & Commands

#### 1. Retrieve All Books List
* **Command:** 
  ```python
  Book.objects.all()
  ```

#### 2. Filter Books Priced Over 500
* **Command:** 
  ```python
  Book.objects.filter(price__gt=500)
  ```

#### 3. Filter Books by One Particular Author
* **Command:** 
  ```python
  Book.objects.filter(author__name="Shivani Kushwah")
  ```

#### 4. Search for Books Whose Title Contains "python" (Case-Insensitive)
* **Command:** 
  ```python
  Book.objects.filter(title__icontains="python")
  ```

#### 5. Fetch the 5 Newest Books (Ordered by Creation Timestamp)
* **Command:** 
  ```python
  Book.objects.order_by('-created_at')[:5]
  ```

#### 6. Calculate Total Inventory Stock Across All Volumes (Aggregation)
* **Command:** 
  ```python
  Book.objects.aggregate(Sum('stock'))
  ```

#### 7. Calculate Number of Books Written Per Individual Author (Annotation)
* **Command:** 
  ```python
  Author.objects.annotate(Count('books'))
  ```

---

### Data Manipulation Queries

#### 8. Update One Book's Price Metric
* **Command:** 
  ```python
  book_to_update = Book.objects.first()
  book_to_update.price = 599.99
  book_to_update.save()
  ```

#### 9. Delete One Targeted Book Record Permanently
* **Command:** 
  ```python
  book_to_delete = Book.objects.last()
  book_to_delete.delete()
  ```

-------------------------------------------------------------------------------

## Task 4: Conceptual Questions & Notes

### 1. What are `on_delete=CASCADE`, `SET_NULL`, and `PROTECT`?

These are safety behaviors that tell Django what to do with a child record (like a **Book**) if its parent record (like an **Author**) gets deleted from the database:
- **`CASCADE`:** If an Author is deleted, Django automatically deletes all books written by that author. It cleans up everything down the line.

- **`SET_NULL`:** If an Author is deleted, the books remain in the database, but their `author` field is set to `NULL` (empty). *Note: This requires setting `null=True` on the ForeignKey field.*

- **`PROTECT`:** Django blocks the deletion of the Author as long as they have books linked to them. It forces a `ProtectedError` to prevent accidental loss of connected data.

### 2. What is `related_name`?

`related_name` creates a **reverse-lookup shortcut** from the parent model back to the child model. 
- In our code, we set `related_name='books'` on the Author ForeignKey inside the Book model.
- This allows us to easily fetch all books belonging to an author object using plain Python code (e.g., `author.books.all()`), instead of writing a manual filter query like `Book.objects.filter(author=author)`.

### 3. Why do we need migrations?

Databases do not understand Python code natively; they speak SQL. **Migrations are Django’s translation system.** 
- Every time you change your database structure in `models.py`, running `makemigrations` creates a step-by-step history blueprint file.
- Running `migrate` reads that blueprint and automatically sets up, updates, or alerts your actual SQL database tables behind the scenes without losing your existing data.

---

## Submission Checklist Verification

- [x] **Models defined and migrations applied successfully** (`0001_initial.py` compiled).
- [x] **Admin panel configured** with custom `list_display`, `search_fields`, and `list_filter`.
- [x] **Admin data inserted** (Verified 3 authors & 10 records are live in the database).
- [x] **Completed ORM queries** saved and logged in `day-02/orm_queries.md`.
- [x] **Answers to theoretical notes** documented accurately.

__________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________

# Day 03 Tasks - Concept Notes

### 1. What is the difference between APIView, GenericAPIView, and ModelViewSet?
* **APIView**: The most basic view class wrapper provided by DRF. It handles standard HTTP methods (`get`, `post`, `put`, `delete`) manually. You write the handling logic entirely from scratch.

* **GenericAPIView**: Extends `APIView` by adding support for common database workflows. It pairs with mixins to offer built-in attributes like `queryset` and `serializer_class`, drastically shortening boilerplate CRUD code.

* **ModelViewSet**: The highest level of abstraction. It inherits from `GenericAPIView` and all CRUD mixins. It automatically constructs a complete set of read/write operations mapping to conventional URL routing via a DRF Router.

### 2. What is the difference between PUT and PATCH?
* **PUT**: Used for a complete update. You must send **all** fields of the payload. If you omit an optional field, it replaces the existing data with `null` or a default value.

* **PATCH**: Used for a partial update. You only send the specific field(s) you want to change, leaving all other existing properties untouched.

## 📋 Developer Completion Checklist
-  **CRUD Operations:** Works perfectly for Authors and Books via `ModelViewSet` and `DefaultRouter`.
-  **Data Validation:** Implemented custom rules for price validation and title length checks.
-  **Filters & Pagination:** Wired `search` queries, author filtering, and active `PageNumberPagination` (size 5).
-  **Custom Action:** Successfully bound the dynamic `@action` endpoint for `/mark_unavailable/`.
-  **Postman Collection:** Exported and saved all request sets directly inside `day-03/postman_collection.json`.
__________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________

# Day 04 Tasks - Authentication, Custom User & Permissions Notes

## 📋 Task Checklist Status
- [x] Custom User Model (Email-based authentication with roles)
- [x] JWT Integration (SimpleJWT framework with a 60-minute token lifetime restriction)
- [x] Fine-Grained Permissions (Custom IsSellerOrReadOnly & admin restrictions)
- [x] 5 Postman Verification Test Case Screenshots Saved

---

## Core Concept Notes

### Why set AUTH_USER_MODEL before the first migrate?
Django’s internal applications (like `admin`, `auth`, and `contenttypes`) create initial database tables and relational foreign key constraints pointing to the user model during their very first migration cycle. 

If you run migrations using the default configuration first and try to change it to a custom model later, it breaks existing foreign key constraints inside the database tables. Defining `AUTH_USER_MODEL = 'library.User'` before the first migrate ensures Django constructs the database schema cleanly around your custom user setup from day one without throwing schema conflicts.

---

## 🌐 API Endpoint Routing Matrix

| HTTP Method | API URL Path | Target Action / Operational Logic | Access Constraint |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register/` | Public registration wrapper. Validates role constraints (blocks admin role signups) and password minimum bounds (min 6 chars). | Open to All |
| **POST** | `/api/auth/login/` | Evaluates email credentials against the custom manager layout and returns valid access & refresh token pairs. | Open to All |
| **POST** | `/api/auth/refresh/` | SimpleJWT token refresh view to renew active access token lifespans. | Open to All |
| **GET / PATCH** | `/api/auth/me/` | Retrieves or updates current user profile data context. Role and Email are restricted to read-only fields. | Authenticated Users Only |
| **GET** | `/api/users/` | Administrative global system user list dashboard. | Administrators Only |
| **GET** | `/api/books/` | Lists all active book assets inside the database. | Open to All |
| **POST** | `/api/books/` | Creates a new book entry record and auto-binds the authenticated requester as the owner metadata anchor. | Sellers Only |
| **PUT / PATCH** | `/api/books/<id>/` | Mutates existing book records. Restricted to the exact user who created the asset row. | Asset Owner Only |
| **DELETE** | `/api/books/<id>/` | Purges book database entries permanently. Restricted to the exact creator. | Asset Owner Only |

---

## 📸 Task 4 — Postman Verification Screenshots

### 1. Blocked Admin Registration Privilege Attempt
* **Path:** `POST /api/auth/register/`
* **Status Expected:** `400 Bad Request`
![Register Admin Failure](Screenshots/01_register_admin_fail.png)

### 2. Token Retrieval Authentication Check
* **Path:** `POST /api/auth/login/`
* **Status Expected:** `200 OK`
![Login Tokens Success](Screenshots/02_login_success.png)

### 3. Anonymous Book Post Blocked
* **Path:** `POST /api/books/`
* **Status Expected:** `401 Unauthorized`
![Anonymous Block 401](Screenshots/03_anon_post_401.png)

### 4. Customer Book Post Blocked
* **Path:** `POST /api/books/`
* **Status Expected:** `403 Forbidden`
![Customer Block 403](Screenshots/04_customer_post_403.png)

### 5. Cross-Seller Data Mutation Isolation Assertion
* **Path:** `PATCH /api/books/1/`
* **Status Expected:** `403 Forbidden`
![Cross Seller Block 403](Screenshots/05_cross_seller_patch_403.png)
__________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________

---

# Day 05 Tasks — React Fundamentals Concept Notes

### 1. Why do lists need a key prop?

React utilizes the `key` prop as a stable unique identifier to track individual nodes within a mapped loop across renders. When items are added, removed, or re-sorted, the key allows React's reconciliation algorithm to accurately identify exactly which element changed, matching the Virtual DOM state precisely. Without keys, React is forced to re-render the entire list collection sequentially, which heavily degrades interface speeds and breaks internal state persistence metrics (like focused input highlights).

### 2. When does useEffect run, and what does its dependency array do?

The `useEffect` hook runs asynchronously right after the layout browser completes rendering changes to the screen. Its dependency array acts as an explicit conditional evaluation vector:
* **No Array provided:** Runs after the initial mounting render and executes continuously on every single update re-render cycle.
* **Empty Array (`[]`):** Runs exactly once when the hosting component initially mounts to the layout view tree.
* **Array with state variables (`[data]`):** Fires once on mounting, and triggers secondary executions subsequently if and only if any specified variable value reference changes between render operations.

### 3. What is the difference between a controlled and an uncontrolled input?

* **Controlled Input:** The input element's current value attribute is directly wired to a React state variable wrapper (via `value={state}`), making React the absolute "Single Source of Truth." Every keystroke triggers an `onChange` update event handler that mutates the state, causing instant validation synchronization.

* **Uncontrolled Input:** The element tracks its input state internally within the regular browser DOM layer. React does not supervise live value updates. Instead, the application accesses data values on-demand at a later time (like clicking a final submit hook) using direct references like a `useRef()` pointer.

__________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________

# Day 06 — React Router + Axios Full-Stack Integration

## Task Checklist Status
 Backend CORS Setup (Configured trusted origin domains via `django-cors-headers`)
* [x] Dynamic Client Routing (Structured 6 distinct application paths using `react-router-dom`)
* [x] Centralized Axios Instance Service (Configured dynamic base routes mapping with `.env` files)
* [x] Full CRUD Implementation (Connected list fetching, item details, deletion confirms, and shared form states)
* [x] Live Input Search Param Mapping (`?search=` query parameters sync)
* [x] UI Pagination Componentry (Asynchronous Next and Previous page boundary controls)

---

## Core Full-Stack Concept Notes

### 1. What is CORS and why is it required?
CORS (Cross-Origin Resource Sharing) is a structural security protocol enforced natively by web browsers to restrict web applications running at one origin domain from requesting data from an external origin server. Since our React frontend dashboard loads on `http://localhost:5173` and our Django backend runs on `http://127.0.0.1:8000`, the browser treats them as completely separate domains and isolates them. Installing `django-cors-headers` and modifying settings allows our API backend to safely trust and authorize incoming frontend client payload tracking loops.

### 2. Benefits of an Axios Instance over raw fetch queries
* **Base URL Centralization:** Storing the backend server root route inside a global `axios.create` model instance prevents developers from writing redundant full URL paths in every component file.
* **Global Interceptor Injections:** Provides a unified pipeline to automatically attach authorization Bearer tokens or catch global 401/403 token expiration responses.
* **Automatic JSON Parsing:** Eliminates the requirement to call intermediate `.json()` browser transformations explicitly, returning the resolved server data objects instantly.

---

## Full-Stack Application Routing Matrix

| HTTP Method | Frontend URL Path | Axios API Endpoint Route | Visual Component View | Access / Target Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/` | *None* | `Home` | Landing dashboard welcoming users to the database panel. |
| **GET** | `/books` | `/api/books/?search=&page=` | `BookList` | Inventory grid view tracking pagination maps and live query search updates. |
| **GET** | `/books/:id` | `/api/books/:id/` | `BookDetail` | Individual catalog display rendering item attributes using `useParams()`. |
| **POST** | `/books/new` | `/api/books/` | `BookForm` (Add Mode) | Shared state controlled form processing new row creations. |
| **PATCH** | `/books/:id/edit` | `/api/books/:id/` | `BookForm` (Edit Mode) | Shared state controlled form patching target fields by asset ID. |
| **DELETE** | *Trigger* | `/api/books/:id/` | *Action Context* | Prompts native browser confirmation dialog boxes before purging rows. |
| *None* | `*` | *None* | `NotFound` | Wildcard route fallback rendering a custom 404 message layout. |

---

## Task 4 — Full Stack CRUD Verification Screenshots

### 1. Home View
* **Path Context:** `/` (Home page)
![Home Catalog](Screenshots/06_frontend_Home.png)

### 1. Live Data Inventory Catalog View
* **Path Context:** `/books` (Loading records live from Django tables)
![Live Catalog Grid](Screenshots/07_frontend_Books_catalog.png)

### 2. Wildcard Route Catchment Fallback View
* **Path Context:** `/invalid-page-test` (React Router custom 404 handler)
![Custom 404 Error Screen](Screenshots/08_frontend_not_found_404.png)

__________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________

# 🛡️ Day 07 — Context API + Auth Flow + Protected Routes

## 📋 Task Checklist Status
- [x] **Task 1: AuthContext** — Implemented `AuthProvider` and `useAuth` hook managing `user`, `loading`, `login(email, password)`, `logout()`, and `register()`, persisting JWT tokens in `localStorage` and restoring sessions via `GET /auth/me/` on app load.
- [x] **Task 2: Axios Interceptors** — Configured request interceptors to attach `Authorization: Bearer <token>` headers and response interceptors to catch `401` errors, refresh tokens via `POST /auth/refresh/`, and retry failed requests automatically.
- [x] **Task 3: Protected Routes** — Built `<Protected role="seller">` route guard to redirect unauthenticated users to `/login?redirect=<page>` and restrict `+ Add Book`, `Edit`, and `Delete` controls strictly to seller accounts.
- [x] **Task 4: User Interface (UI)** — Created `Login` and `Register` forms with backend validation error feedback, alongside a role-aware Navbar displaying user `email`, `role`, and `Logout` controls.
- [x] **Task 5: CartContext (Warm-up for Day 8)** — Implemented `CartProvider` and `useCart` hook supporting `cart`, `addToCart`, `removeFromCart`, `updateQty`, `clearCart`, `count`, and `total` persisted in `localStorage`.

---

## ✅ Final Verification Checklist
- [x] **Login / Register / Logout** — Tested user registration, JWT authentication, and clean session clearing.
- [x] **Token Refresh** — Verified automatic access token renewal on `401 Unauthorized` responses.
- [x] **Protected Routes** — Confirmed redirect flow for unauthenticated visitors and owner-level `403` protection on book updates.
- [x] **Cart Context** — Verified real-time cart count/total calculation, clear cart reset, and `localStorage` persistence across refreshes.

---

## 📸 Task 4 — Context Framework Verification Screen Previews
* [x] ![Customer](Screenshots/09_Customer_interface.png) — Custom login and registration screens displaying backend validation error handling.
* [x] ![Seller](Screenshots/10_Seller_view.png) — Protected seller dashboard displaying authenticated user email, `(seller)` role badge, `+ Add Book` controls, and live cart summary.
_______________________________________________________________________________________________________________________________________________________________________________________________________________________

# Day 08 — Mini Shop (End-to-End Full-Stack Project)

An end-to-end e-commerce mini project built with **Django REST Framework** and **React (Vite)** featuring JWT role-based authentication, atomic checkout transactions, stock management, and order status tracking.

---

##  Complete Mac Setup & Run Instructions (From Scratch)

### Prerequisites
Make sure **Python 3**, **Node.js (v18+)**, and **Git** are installed on your Mac:
```bash
python3 --version
node -v
npm -v
```

### Step 1: Clone the Repository
```bash
git clone <your-repo-url>
cd daily-learning/day-08
```

### Step 2: Backend Setup & Run (Django REST Framework)
Open **Terminal 1** and run:
```bash
# 1. Navigate to the backend directory
cd backend

# 2. Create and activate a Python virtual environment
python3 -m venv venv
source venv/bin/activate

# 3. Install required Python packages
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers

# 4. Run database migrations
python3 manage.py makemigrations users products orders
python3 manage.py migrate

# 5. Run automated unit tests (order success, stock fail, unauthorized)
python3 manage.py test orders

# 6. Start the Django development server
python3 manage.py runserver
```
*The Backend API will run at `http://127.0.0`.*

### Step 3: Frontend Setup & Run (React + Vite)
Open **Terminal 2** (`Cmd + T`) and run:
```bash
# 1. Navigate to the frontend directory
cd day-08/frontend

# 2. Install Node dependencies
npm install

# 3. Configure the backend API URL in .env
echo "VITE_API_URL=http://127.0.0" > .env

# 4. Start the Vite development server
npm run dev
```
*The Frontend UI will run at `http://localhost:5173/`.*

---

## API Endpoints Table

| Method | Endpoint | Permission | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register/` | Public | Register a new `customer` or `seller` account |
| `POST` | `/api/auth/login/` | Public | Authenticate via email/password and get JWT tokens |
| `POST` | `/api/auth/refresh/` | Public | Refresh an expired JWT `access` token |
| `GET` | `/api/auth/me/` | Authenticated | Retrieve current logged-in user details & role |
| `GET` | `/api/products/` | Public | List active products (`?mine=true` filters seller's own items) |
| `POST` | `/api/products/` | Seller / Admin | Create a new product listing |
| `DELETE` | `/api/products/<id>/` | Product Owner | Delete own product listing |
| `GET` | `/api/orders/` | Authenticated | Customers view own orders; sellers view orders containing their items |
| `POST` | `/api/orders/` | Authenticated | Atomic checkout: calculates server-side total & deducts product stock |
| `PATCH` | `/api/orders/<id>/status/` | Seller / Admin | Update order status (`pending`/`shipped`/`delivered`/`cancelled`); restores stock on cancel |

---

##  Application Screenshots
* [x] ![product_list](Screenshots/11_product_list.png) — Public product catalog with live stock counts and Add to Cart limits
* [x] ![card_checkout](Screenshots/12_cart_checkout.png) — Shopping cart with stock-capped quantity controls, remove action, and live total
* [x] ![my_orders](Screenshots/13_my_orders.png) — Customer order history showing items purchased, total paid, and order status
* [x] ![seller_dashboard](Screenshots/14_seller_dashboard.png) — Seller dashboard to manage own products and update customer order statuses

---

##  What i learnt in 8 days (10 Key Takeaways)
1. **Relational Database Modeling:** Learned how to structure normalized Django models (`User`, `Product`, `Order`, `OrderItem`) using Foreign Keys and `related_name`.
2. **Custom Email Authentication & JWT:** Replaced Django's default username login with email-based authentication and stateless JWT access/refresh tokens.
3. **Role-Based Access Control (RBAC):** Built custom DRF permissions so customers, sellers, and admins only access authorized routes and records.
4. **Never Trust Frontend Calculations:** Calculated `total_amount` strictly on the backend using database prices instead of trusting client payloads.
5. **Atomic Transactions (`transaction.atomic()`):** Used atomic transactions and row locking (`select_for_update`) so order creation and stock deductions either succeed together or roll back cleanly.
6. **Automated Unit Testing:** Wrote automated API tests using Django's `APIClient` to verify checkout success, insufficient stock errors (`400`), and unauthorized access blocks (`401`/`403`).
7. **React Hooks & Component Architecture:** Built modular pages and components using `useState`, `useEffect`, and custom hooks (`useAuth`, `useCart`).
8. **Global State Management with Context API:** Shared authentication state and shopping cart data across the entire React app without prop drilling.
9. **Axios Request & Response Interceptors:** Automated `Authorization: Bearer` header injection and silent `401` token refresh retries behind the scenes.
10. **End-to-End Full-Stack Integration:** Connected a React SPA with a Django REST API, configuring CORS, environment variables, protected routes, and clean Git workflows.

_______________________________________________________________________________________________________________________________________________________________________________________________________________________

Notes from E-Commerce-Multi-Vendor-Platform

## Batch 1 — Backend Security Fixes (`A1, A2, A5, A6, A7`)
- **Reusable Permissions (`backend/users/permissions.py`):** Created `IsAdmin` (`request.user.is_authenticated` and `request.user.role == 'admin'`) and `IsAdminOrReadOnly` (public `GET`, admin-only write).
- **A1 (`users/serializers.py`):** Added `validate_role()` to `RegisterSerializer` so self-registration only allows `'customer'` or `'vendor'`, blocking `"role": "admin"` (`400 Bad Request`).
- **A2 (`users/views.py`):** Restricted `UserListView` (`GET /api/users/`) using `IsAdmin` (`403` for customers).
- **A5 (`products/views.py`):** Applied `IsAdminOrReadOnly` to `CategoryViewSet`.
- **A6 (`config/settings.py`):** Moved `SECRET_KEY`, `DEBUG`, and `ALLOWED_HOSTS` into `backend/.env` via `python-decouple`, added `.env.example`, and enabled Django's 4 password validators.
- **A7 (`.gitignore`):** Untracked `backend/db.sqlite3` via `git rm --cached` and added `*.sqlite3` to `.gitignore`.

### Batch 1 — Reflection
1. **Why should the client never be trusted to send its own role?**
   Any user can modify outgoing HTTP requests via `curl`, Postman, or browser DevTools. Allowing `"role": "admin"` on a public registration endpoint lets anyone escalate their privileges to admin.
2. **Difference between `IsAuthenticated`, `IsAuthenticatedOrReadOnly`, and custom `IsAdmin`:**
   `IsAuthenticated` allows any logged-in user; `IsAuthenticatedOrReadOnly` lets anyone read (`GET`) and any logged-in user write; custom `IsAdmin` restricts access strictly to `role == 'admin'`.
3. **Why must `SECRET_KEY` live in an environment variable and not in the code?**
   Django uses `SECRET_KEY` to cryptographically sign JWT tokens and sessions. Exposing it in Git lets anyone forge valid admin tokens.

---

## Batch 2 — Order Safety & Automated Tests (`B1, B2, B3`)
- **B1 (`orders/serializers.py`):** Checked `if product.stock < quantity:` before deducting stock (`400 Bad Request`).
- **B2 (`transaction.atomic()`):** Wrapped order creation, `OrderItem` creation, and stock deduction inside `with transaction.atomic():` alongside `select_for_update()` so partial failures roll back completely.
- **B3 (Graceful `400`):** Handled `Product.DoesNotExist` with `400 Bad Request` instead of an unhandled `500` server crash.
- **Automated Tests (`orders/tests.py`):** Added 4 automated tests verifying server-side total calculation, atomic rollback on over-stock, invalid `product_id` (`400`), and unauthenticated rejection (`401`).

### Batch 2 — Reflection
1. **Why must the total be calculated on the server, never taken from the request body?**
   Clients can tamper with request payloads (e.g., sending `"total_amount": 1` for an `$80` order). Computing `product.price * quantity` strictly from database prices prevents price manipulation.
2. **What does `transaction.atomic()` guarantee and what failure case does it prevent?**
   It guarantees all-or-nothing execution. If the 1st item deducts stock successfully, but the 2nd item fails stock validation, `transaction.atomic()` rolls back both the 1st item's stock deduction and the `Order` row.
3. **Why is 500 wrong for a bad `product_id`, and what does 400 tell the client instead?**
   `500` signals an unhandled server crash; `400 Bad Request` tells the client their input `product_id` was invalid.
