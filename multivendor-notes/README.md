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

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------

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

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Batch 3 — Business Logic Fixes & Paired Frontend (`B4, B5, B6, B8, B9, C2, C6`)
- **B5 (Vendor Approval Enforcement):** Filtered public catalog (`products/views.py`) and order creation (`orders/serializers.py`) by `vendor__is_approved=True` so unapproved vendors' products stay hidden and cannot be ordered (`400 Bad Request`).
- **B8 (`is_active` Visibility & Toggle):** Exposed `is_active` in `ProductSerializer` and added an `Active (visible in the store)` checkbox + status column in `VendorProducts.jsx`.
- **B6 (Dashboard Money Accuracy):** Computed vendor revenue strictly from the vendor's own `OrderItem` (`quantity * price`) in delivered orders (`dashboard/views.py`), and excluded `cancelled` orders from customer `spent`.
- **B4 (Atomic Stock Restore on Cancel):** Wrapped `OrderViewSet.update_status` in `transaction.atomic()` to restore item stock when an order moves to `cancelled` (preventing double-refunds if already cancelled).
- **B9 (Product Image Management):** Added `add-image`, `images/{id}` (`DELETE`), and `images/{id}/primary` (`PATCH`) actions on `ProductViewSet`, paired with image management controls in `VendorProducts.jsx`.
- **C2 & C6 (Frontend Fixes):** Updated `VendorOrders.jsx` to call `/orders/{id}/update_status/` with a Cancel button, and capped cart quantities at `product.stock` in `CartContext.jsx`.
- **Automated Tests:** Added unit/integration tests in `orders/tests.py` and `products/tests.py` verifying B4, B5, B6, and B8 (`python manage.py test orders products` passing).

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------