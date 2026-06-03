import cors from "cors";
import express from "express";

const app = express();
const PORT = 4100;

app.use(cors());
app.use(express.json());

let users = [
  {
    id: "usr_1001",
    role: "shopper",
    status: "Active",
    name: "Maya Kapoor",
    email: "maya@example.com",
    phone: "+91 98765 43210",
    password: "Password@123",
    profile: {
      membership: "Gold",
      preferredCategory: "Electronics",
      language: "English"
    },
    addresses: [
      {
        id: "addr_1",
        label: "Home",
        receiver: "Maya Kapoor",
        phone: "+91 98765 43210",
        street: "42 Lake View Road",
        city: "Bengaluru",
        state: "Karnataka",
        zip: "560001",
        country: "India",
        isDefault: true
      }
    ],
    orders: [
      {
        id: "ORD-24018",
        date: "2026-05-22",
        status: "Delivered",
        total: 238.48,
        payment: "Visa ending 4431",
        items: [
          { name: "Linen shirt", quantity: 2, price: 39.99 },
          { name: "Bluetooth speaker", quantity: 1, price: 129.5 }
        ]
      }
    ],
    wishlist: [
      {
        id: "wish_101",
        name: "Noise-cancelling headphones",
        brand: "Auralux",
        price: 149.99,
        priority: "High"
      }
    ],
    notifications: [
      {
        id: "note_1",
        title: "Order shipped",
        message: "ORD-24043 has left the warehouse.",
        channel: "Push",
        enabled: true,
        unread: true,
        createdAt: "2026-05-31"
      }
    ],
    security: {
      twoFactor: false,
      loginAlerts: true,
      passwordUpdatedAt: "2026-05-12",
      trustedDevices: ["Chrome on Windows"]
    }
  },
  {
    id: "usr_admin",
    role: "admin",
    status: "Active",
    name: "Admin User",
    email: "admin@shopmate.test",
    phone: "+91 90000 00000",
    password: "Admin@123",
    profile: { membership: "Staff", preferredCategory: "All", language: "English" },
    addresses: [],
    orders: [],
    wishlist: [],
    notifications: [],
    security: {
      twoFactor: true,
      loginAlerts: true,
      passwordUpdatedAt: "2026-05-28",
      trustedDevices: ["Admin console"]
    }
  }
];

const createId = (prefix) => `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;
const publicUser = (user) => {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};
const findUser = (id) => users.find((user) => user.id === id);

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, service: "shopmate-account-api" });
});

app.post("/api/auth/signup", (request, response) => {
  const { name, email, phone, password } = request.body;
  if (!name || !email || !password) {
    return response.status(400).json({ message: "Name, email and password are required." });
  }
  if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
    return response.status(409).json({ message: "Email already exists." });
  }

  const user = {
    id: createId("usr"),
    role: "shopper",
    status: "Active",
    name,
    email,
    phone,
    password,
    profile: { membership: "New", preferredCategory: "Fashion", language: "English" },
    addresses: [],
    orders: [],
    wishlist: [],
    notifications: [],
    security: {
      twoFactor: false,
      loginAlerts: true,
      passwordUpdatedAt: new Date().toISOString().slice(0, 10),
      trustedDevices: ["Current browser"]
    }
  };
  users.push(user);
  response.status(201).json(publicUser(user));
});

app.post("/api/auth/login", (request, response) => {
  const { email, password } = request.body;
  const user = users.find((candidate) => candidate.email.toLowerCase() === String(email).toLowerCase());
  if (!user || user.password !== password) {
    return response.status(401).json({ message: "Invalid email or password." });
  }
  if (user.status !== "Active") {
    return response.status(403).json({ message: "Account is suspended." });
  }
  response.json(publicUser(user));
});

app.get("/api/users/:id", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  response.json(publicUser(user));
});

app.put("/api/users/:id/profile", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  user.name = request.body.name ?? user.name;
  user.email = request.body.email ?? user.email;
  user.phone = request.body.phone ?? user.phone;
  user.profile = { ...user.profile, ...request.body.profile };
  response.json(publicUser(user));
});

app.get("/api/users/:id/addresses", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  response.json(user.addresses);
});

app.post("/api/users/:id/addresses", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  const address = { ...request.body, id: createId("addr"), isDefault: user.addresses.length === 0 || request.body.isDefault };
  if (address.isDefault) user.addresses = user.addresses.map((item) => ({ ...item, isDefault: false }));
  user.addresses.push(address);
  response.status(201).json(address);
});

app.put("/api/users/:id/addresses/:addressId", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  user.addresses = user.addresses.map((address) =>
    address.id === request.params.addressId ? { ...address, ...request.body } : address
  );
  response.json(user.addresses);
});

app.delete("/api/users/:id/addresses/:addressId", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  user.addresses = user.addresses.filter((address) => address.id !== request.params.addressId);
  response.status(204).send();
});

app.get("/api/users/:id/orders", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  response.json(user.orders);
});

app.get("/api/users/:id/wishlist", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  response.json(user.wishlist);
});

app.delete("/api/users/:id/wishlist/:itemId", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  user.wishlist = user.wishlist.filter((item) => item.id !== request.params.itemId);
  response.status(204).send();
});

app.put("/api/users/:id/security/password", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  if (user.password !== request.body.currentPassword) {
    return response.status(400).json({ message: "Current password is incorrect." });
  }
  user.password = request.body.nextPassword;
  user.security.passwordUpdatedAt = new Date().toISOString().slice(0, 10);
  response.json({ message: "Password updated." });
});

app.put("/api/users/:id/security/2fa", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  user.security.twoFactor = Boolean(request.body.enabled);
  response.json(user.security);
});

app.get("/api/users/:id/notifications", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  response.json(user.notifications);
});

app.put("/api/users/:id/notifications/:notificationId", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  user.notifications = user.notifications.map((notification) =>
    notification.id === request.params.notificationId ? { ...notification, ...request.body } : notification
  );
  response.json(user.notifications);
});

app.get("/api/users/:id/export", (request, response) => {
  const user = findUser(request.params.id);
  if (!user) return response.status(404).json({ message: "User not found." });
  response.json(publicUser(user));
});

app.get("/api/admin/users", (_request, response) => {
  response.json(users.map(publicUser));
});

app.listen(PORT, () => {
  console.log(`ShopMate API running at http://127.0.0.1:${PORT}/api`);
});
