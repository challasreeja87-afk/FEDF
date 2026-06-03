[# ShopMate Account Center

React project for **Problem 300: User Registration & Profile Management**.

It implements the required shopper modules:

1. Signup and login
2. Profile editing
3. Address book
4. Order history
5. Wishlist
6. Password change
7. 2FA mock
8. Notifications
9. Account export
10. Admin panel

## Run the React Website

```bash
npm install
npm run dev
```

On Windows PowerShell, if `npm` is blocked by execution policy, use:

```bash
npm.cmd install
npm.cmd run dev
```

Then open:

```text
http://127.0.0.1:5173
```

## Demo Accounts

```text
Shopper: maya@example.com / Password@123
Admin: admin@shopmate.test / Admin@123
```

You can also create a new shopper account from the sign-up tab.

## Optional REST API Server

The React app uses Context API and LocalStorage so it works without a database. An Express REST server is included for Postman/API testing.

```bash
npm run api
```

API base URL:

```text
http://127.0.0.1:4100/api
```

Useful endpoints:

```text
POST   /api/auth/signup
POST   /api/auth/login
GET    /api/users/:id
PUT    /api/users/:id/profile
GET    /api/users/:id/addresses
POST   /api/users/:id/addresses
PUT    /api/users/:id/addresses/:addressId
DELETE /api/users/:id/addresses/:addressId
GET    /api/users/:id/orders
GET    /api/users/:id/wishlist
DELETE /api/users/:id/wishlist/:itemId
PUT    /api/users/:id/security/password
PUT    /api/users/:id/security/2fa
GET    /api/users/:id/notifications
PUT    /api/users/:id/notifications/:notificationId
GET    /api/users/:id/export
GET    /api/admin/users
```

This is a study/demo project. Do not store real passwords in LocalStorage in production.
