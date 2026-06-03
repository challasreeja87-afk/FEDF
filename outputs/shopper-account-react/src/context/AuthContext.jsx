import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createInitialStore, starterWishlist } from "../data/mockData.js";

const AuthContext = createContext(null);
const STORAGE_KEY = "shopmate-account-center-v1";

const safeId = (prefix) => `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;

const loadStore = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : createInitialStore();
  } catch {
    return createInitialStore();
  }
};

const sanitizeUser = (user) => {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};

export function AuthProvider({ children }) {
  const [store, setStore] = useState(loadStore);
  const currentUser = store.users.find((user) => user.id === store.currentUserId) || null;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }, [store]);

  const updateCurrentUser = (updater) => {
    setStore((previous) => ({
      ...previous,
      users: previous.users.map((user) => {
        if (user.id !== previous.currentUserId) return user;
        return updater(user);
      })
    }));
  };

  const login = ({ email, password }) => {
    const user = store.users.find((candidate) => candidate.email.toLowerCase() === email.trim().toLowerCase());
    if (!user || user.password !== password) {
      return { ok: false, message: "Invalid email or password." };
    }
    if (user.status !== "Active") {
      return { ok: false, message: "This account is suspended. Contact support." };
    }
    setStore((previous) => ({ ...previous, currentUserId: user.id }));
    return { ok: true };
  };

  const signup = ({ name, email, phone, password }) => {
    const exists = store.users.some((candidate) => candidate.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) return { ok: false, message: "An account already exists for this email." };
    if (password.length < 8) return { ok: false, message: "Password must be at least 8 characters." };

    const newUser = {
      id: safeId("usr"),
      role: "shopper",
      status: "Active",
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      password,
      profile: {
        dateOfBirth: "",
        gender: "Prefer not to say",
        preferredCategory: "Fashion",
        language: "English",
        membership: "New"
      },
      addresses: [],
      orders: [],
      wishlist: starterWishlist.slice(0, 1),
      notifications: [
        {
          id: safeId("note"),
          title: "Welcome to ShopMate",
          message: "Your shopper account is ready.",
          channel: "Email",
          enabled: true,
          unread: true,
          createdAt: new Date().toISOString().slice(0, 10)
        }
      ],
      security: {
        twoFactor: false,
        loginAlerts: true,
        passwordUpdatedAt: new Date().toISOString().slice(0, 10),
        trustedDevices: ["Current browser"]
      }
    };

    setStore((previous) => ({
      ...previous,
      currentUserId: newUser.id,
      users: [...previous.users, newUser]
    }));
    return { ok: true };
  };

  const logout = () => {
    setStore((previous) => ({ ...previous, currentUserId: null }));
  };

  const updateProfile = (profile) => {
    updateCurrentUser((user) => ({
      ...user,
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      profile: {
        ...user.profile,
        dateOfBirth: profile.dateOfBirth,
        gender: profile.gender,
        preferredCategory: profile.preferredCategory,
        language: profile.language
      }
    }));
  };

  const addAddress = (address) => {
    updateCurrentUser((user) => {
      const nextAddress = {
        ...address,
        id: safeId("addr"),
        isDefault: user.addresses.length === 0 || address.isDefault
      };
      const addresses = nextAddress.isDefault
        ? user.addresses.map((item) => ({ ...item, isDefault: false }))
        : user.addresses;
      return { ...user, addresses: [...addresses, nextAddress] };
    });
  };

  const updateAddress = (addressId, address) => {
    updateCurrentUser((user) => {
      const addresses = user.addresses.map((item) => {
        if (item.id !== addressId) return address.isDefault ? { ...item, isDefault: false } : item;
        return { ...item, ...address };
      });
      return { ...user, addresses };
    });
  };

  const deleteAddress = (addressId) => {
    updateCurrentUser((user) => {
      const removed = user.addresses.find((item) => item.id === addressId);
      const remaining = user.addresses.filter((item) => item.id !== addressId);
      if (removed?.isDefault && remaining.length > 0) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return { ...user, addresses: remaining };
    });
  };

  const setDefaultAddress = (addressId) => {
    updateCurrentUser((user) => ({
      ...user,
      addresses: user.addresses.map((item) => ({ ...item, isDefault: item.id === addressId }))
    }));
  };

  const removeWishlistItem = (itemId) => {
    updateCurrentUser((user) => ({
      ...user,
      wishlist: user.wishlist.filter((item) => item.id !== itemId)
    }));
  };

  const toggleWishlistPriority = (itemId) => {
    const order = ["Low", "Medium", "High"];
    updateCurrentUser((user) => ({
      ...user,
      wishlist: user.wishlist.map((item) => {
        if (item.id !== itemId) return item;
        const next = order[(order.indexOf(item.priority) + 1) % order.length];
        return { ...item, priority: next };
      })
    }));
  };

  const changePassword = ({ currentPassword, nextPassword }) => {
    if (currentUser.password !== currentPassword) {
      return { ok: false, message: "Current password is incorrect." };
    }
    if (nextPassword.length < 8) {
      return { ok: false, message: "New password must be at least 8 characters." };
    }
    updateCurrentUser((user) => ({
      ...user,
      password: nextPassword,
      security: {
        ...user.security,
        passwordUpdatedAt: new Date().toISOString().slice(0, 10)
      }
    }));
    return { ok: true, message: "Password changed successfully." };
  };

  const toggleTwoFactor = () => {
    updateCurrentUser((user) => ({
      ...user,
      security: {
        ...user.security,
        twoFactor: !user.security.twoFactor
      }
    }));
  };

  const toggleLoginAlerts = () => {
    updateCurrentUser((user) => ({
      ...user,
      security: {
        ...user.security,
        loginAlerts: !user.security.loginAlerts
      }
    }));
  };

  const toggleNotification = (notificationId) => {
    updateCurrentUser((user) => ({
      ...user,
      notifications: user.notifications.map((item) =>
        item.id === notificationId ? { ...item, enabled: !item.enabled } : item
      )
    }));
  };

  const markAllNotificationsRead = () => {
    updateCurrentUser((user) => ({
      ...user,
      notifications: user.notifications.map((item) => ({ ...item, unread: false }))
    }));
  };

  const exportAccount = () => sanitizeUser(currentUser);

  const adminUpdateUserStatus = (userId, status) => {
    if (currentUser?.role !== "admin") return;
    setStore((previous) => ({
      ...previous,
      users: previous.users.map((user) => (user.id === userId ? { ...user, status } : user))
    }));
  };

  const adminDeleteUser = (userId) => {
    if (currentUser?.role !== "admin" || currentUser.id === userId) return;
    setStore((previous) => ({
      ...previous,
      users: previous.users.filter((user) => user.id !== userId)
    }));
  };

  const value = useMemo(
    () => ({
      users: store.users,
      currentUser,
      login,
      signup,
      logout,
      updateProfile,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      removeWishlistItem,
      toggleWishlistPriority,
      changePassword,
      toggleTwoFactor,
      toggleLoginAlerts,
      toggleNotification,
      markAllNotificationsRead,
      exportAccount,
      adminUpdateUserStatus,
      adminDeleteUser
    }),
    [store, currentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};
