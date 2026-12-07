# Day 09 — Main Project Setup & Architecture Notes (Mac)

## 1. End-to-End Project Flow
1. **Register & JWT Login:** Users register with a role (`customer` or `vendor`) and log in via email to receive JWT `access` and `refresh` tokens.
2. **Vendor Setup & Product Creation:** After Admin approval, vendors add products with categories, prices, stock counts, and images.
3. **Customer Cart & Atomic Order:** Customers browse/search products, add items to a persistent cart, and place an order where the backend validates stock inside `transaction.atomic()`, calculates totals server-side, and deducts inventory.
4. **Vendor & Admin Status Management:** Vendors view incoming orders for their products and update dispatch status (`pending` → `shipped` → `delivered`), while Admins oversee vendor approvals, users, and platform-wide orders.

## 2. Backend Apps Overview (`backend/`)
- **`users/`:** Custom email-based `User` model, role definitions (`customer`, `vendor`, `admin`), and SimpleJWT authentication endpoints.
- **`vendors/`:** Vendor store profiles, business details, and the admin approval/rejection workflow.
- **`products/`:** Product categories (with slugs), product listings, image uploads, and vendor-owner permissions.
- **`orders/`:** `Order` and `OrderItem` models, server-side total calculations, stock checks, and status transitions.
- **`dashboard/`:** Role-aware summary metrics and analytics endpoints for Vendor and Admin dashboards.

## 3. Three Mac Setup Issues & How I Fixed Them
1. **Git LFS Demo Video Pointer File:** Installed `git-lfs` via Homebrew (`brew install git-lfs && git lfs install`) and ran `git lfs pull` so the large demo video downloaded properly instead of remaining a tiny pointer file.
2. **`Pillow` Build Failure on macOS:** Installed missing native C headers via Homebrew (`brew install libjpeg zlib`) and exported `LDFLAGS` and `CPPFLAGS` before running `pip install -r requirements.txt`.
3. **Frontend Pointing to Production (Render):** Temporarily updated `baseURL` and the token refresh URL in `frontend/src/services/api.js` to `http://127.0.0` for local testing (left uncommitted).


# Day 09 — E-Commerce Multi-Vendor Platform Setup on Mac

## Objective
Set up and run the full-stack **E-Commerce Multi-Vendor Platform** (`Django REST Framework` + `React/Vite`) locally on macOS, verify all three user roles (`customer`, `vendor`, `admin`), and document the architecture and setup fixes in `NOTES.md`.

---

## Mac Setup & Run Steps

### 1. Prerequisites & Git LFS
```bash
brew install python@3.12 node git git-lfs
git lfs install
```

### 2. Clone Repository & Pull LFS Assets
```bash
cd ~/Desktop
git clone https://github.com
cd E-Commerce-Multi-Vendor-Platform
git lfs pull
```

### 3. Backend Setup (Django REST Framework)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip

# Install macOS JPEG/Zlib headers for Pillow
brew install libjpeg zlib
export LDFLAGS="-L\$(brew --prefix zlib)/lib -L\$(brew --prefix jpeg)/lib"
export CPPFLAGS="-I(brew --prefix zlib)/include -I(brew --prefix jpeg)/include"

pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
* **API Base URL:** `http://127.0.0`
* **Admin Panel:** `http://127.0.0`

### 4. Frontend Setup (React + Vite)
```bash
cd ~/Desktop/E-Commerce-Multi-Vendor-Platform/frontend
rm -f pnpm-lock.yaml
npm install
# Temporarily update frontend/src/services/api.js to point to http://127.0.0 (do not commit)
npm run dev
```
* **Frontend URL:** `http://localhost:5173`

---

## Day 09 Completion Checklist
- [x] Installed Python, Node, and Git LFS on Mac
- [x] Cloned main repository and pulled LFS demo video (`git lfs pull`)
- [x] Created fresh macOS `venv` and resolved `Pillow` build dependencies
- [x] Ran migrations, created superuser, and verified Admin Panel login
- [x] Started React frontend locally and explored Customer, Vendor, and Admin flows
- [x] Documented project architecture and Mac setup fixes in `NOTES.md`

