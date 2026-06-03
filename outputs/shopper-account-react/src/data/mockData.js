export const starterWishlist = [
  {
    id: "wish_101",
    name: "Noise-cancelling headphones",
    brand: "Auralux",
    price: 149.99,
    category: "Electronics",
    priority: "High",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "wish_102",
    name: "Trail running shoes",
    brand: "StrideLab",
    price: 89.5,
    category: "Footwear",
    priority: "Medium",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "wish_103",
    name: "Ceramic dinner set",
    brand: "HomeHaven",
    price: 64,
    category: "Home",
    priority: "Low",
    image: "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&w=900&q=80"
  }
];

export const starterOrders = [
  {
    id: "ORD-24018",
    date: "2026-05-22",
    status: "Delivered",
    total: 238.48,
    payment: "Visa ending 4431",
    items: [
      { name: "Linen shirt", quantity: 2, price: 39.99 },
      { name: "Bluetooth speaker", quantity: 1, price: 129.5 }
    ],
    shipment: "Delivered to Home"
  },
  {
    id: "ORD-24043",
    date: "2026-05-30",
    status: "Shipped",
    total: 88.75,
    payment: "Wallet",
    items: [
      { name: "Desk organizer", quantity: 1, price: 24.75 },
      { name: "Ceramic lamp", quantity: 1, price: 64 }
    ],
    shipment: "Arriving Jun 5"
  },
  {
    id: "ORD-24059",
    date: "2026-06-01",
    status: "Processing",
    total: 149.99,
    payment: "Mastercard ending 9012",
    items: [{ name: "Noise-cancelling headphones", quantity: 1, price: 149.99 }],
    shipment: "Preparing package"
  }
];

export const seedUsers = [
  {
    id: "usr_1001",
    role: "shopper",
    status: "Active",
    name: "Maya Kapoor",
    email: "maya@example.com",
    phone: "+91 98765 43210",
    password: "Password@123",
    profile: {
      dateOfBirth: "1998-04-14",
      gender: "Female",
      preferredCategory: "Electronics",
      language: "English",
      membership: "Gold"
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
      },
      {
        id: "addr_2",
        label: "Office",
        receiver: "Maya Kapoor",
        phone: "+91 98765 43210",
        street: "12 Commerce Park",
        city: "Bengaluru",
        state: "Karnataka",
        zip: "560103",
        country: "India",
        isDefault: false
      }
    ],
    orders: starterOrders,
    wishlist: starterWishlist,
    notifications: [
      {
        id: "note_1",
        title: "Order shipped",
        message: "ORD-24043 has left the warehouse.",
        channel: "Push",
        enabled: true,
        unread: true,
        createdAt: "2026-05-31"
      },
      {
        id: "note_2",
        title: "Price drop",
        message: "Trail running shoes are now 15% cheaper.",
        channel: "Email",
        enabled: true,
        unread: true,
        createdAt: "2026-06-01"
      },
      {
        id: "note_3",
        title: "Security reminder",
        message: "Review trusted devices on your account.",
        channel: "SMS",
        enabled: false,
        unread: false,
        createdAt: "2026-06-02"
      }
    ],
    security: {
      twoFactor: false,
      loginAlerts: true,
      passwordUpdatedAt: "2026-05-12",
      trustedDevices: ["Chrome on Windows", "Safari on iPhone"]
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
    profile: {
      dateOfBirth: "1995-01-01",
      gender: "Prefer not to say",
      preferredCategory: "All",
      language: "English",
      membership: "Staff"
    },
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

export const createInitialStore = () => ({
  currentUserId: null,
  users: seedUsers
});
