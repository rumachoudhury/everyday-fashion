import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import toast from "react-hot-toast";

// import type { AccountUser, ShoppingSession, StoredOrder } from "../types";
import type {
  AccountUser,
  Product,
  ShoppingSession,
  StoredOrder,
} from "../types";
import { products } from "../data/products";

type AuthMode = "login" | "register";

// interface ShoppingContextType {
//   cart: string[];
//   wishlist: string[];
//   user: AccountUser | null;
//   orders: StoredOrder[];
//   sessionReady: boolean;
//   authMode: AuthMode;
//   submittingOrder: boolean;

//   setUser: (user: AccountUser | null) => void;
//   setOrders: (orders: StoredOrder[]) => void;
//   setAuthMode: (mode: AuthMode) => void;
//   setSubmittingOrder: (value: boolean) => void;

//   addToCart: (productId: string) => void;
//   removeFromCart: (productId: string) => void;
//   clearCart: () => void;
//   toggleWishlist: (productId: string) => void;

//   persistCart: (items: string[]) => Promise<void>;
//   persistWishlist: (productIds: string[]) => Promise<void>;

//   submitAccount: (formData: Record<string, string>) => Promise<void>;

//   logout: () => Promise<void>;
// }

interface ShoppingContextType {
  cart: number[];
  wishlist: number[];
  user: AccountUser | null;
  orders: StoredOrder[];
  sessionReady: boolean;
  authMode: AuthMode;
  submittingOrder: boolean;

  setUser: (user: AccountUser | null) => void;
  setOrders: (orders: StoredOrder[]) => void;
  setAuthMode: (mode: AuthMode) => void;
  setSubmittingOrder: (value: boolean) => void;

  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;

  persistCart: (items: number[]) => Promise<void>;
  persistWishlist: (productIds: number[]) => Promise<void>;

  submitAccount: (formData: Record<string, string>) => Promise<void>;

  logout: () => Promise<void>;
  products: Product[];
}

const ShoppingContext = createContext<ShoppingContextType | undefined>(
  undefined,
);

interface ShoppingProviderProps {
  children: ReactNode;
}

export function ShoppingProvider({ children }: ShoppingProviderProps) {
  //   const [cart, setCart] = useState<string[]>([]);
  //   const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<number[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [user, setUser] = useState<AccountUser | null>(null);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [sessionReady, setSessionReady] = useState(false);

  const [authMode, setAuthMode] = useState<AuthMode>("login");

  const [submittingOrder, setSubmittingOrder] = useState(false);

  // Load products session and orders
  const loadSession = useCallback(async () => {
    try {
      const response = await fetch("/api/session");

      if (!response.ok) {
        throw new Error("Unable to load session");
      }

      const session: ShoppingSession = await response.json();

      setUser(session.user ?? null);
      setCart(session.cart ?? []);
      setWishlist(session.wishlist ?? []);

      if (session.user) {
        const ordersResponse = await fetch("/api/orders");

        if (ordersResponse.ok) {
          const orderData = await ordersResponse.json();
          setOrders(Array.isArray(orderData) ? orderData : []);
        }
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error("Session loading error:", error);
      toast.error("Your saved shopping data could not be loaded");
    } finally {
      setSessionReady(true);
    }
  }, []);

  useEffect(() => {
    void loadSession();
  }, [loadSession]);

  // Save cart
  const persistCart = useCallback(async (items: number[]) => {
    setCart(items);

    try {
      const response = await fetch("/api/cart", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items }),
      });

      if (!response.ok) {
        throw new Error("Cart save failed");
      }
    } catch (error) {
      console.error("Cart error:", error);
      toast.error("Could not save your cart");
    }
  }, []);

  // Save wishlist
  const persistWishlist = useCallback(async (productIds: number[]) => {
    setWishlist(productIds);

    try {
      const response = await fetch("/api/wishlist", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productIds }),
      });

      if (!response.ok) {
        throw new Error("Wishlist save failed");
      }
    } catch (error) {
      console.error("Wishlist error:", error);
      toast.error("Could not save your wishlist");
    }
  }, []);

  // Add product to cart
  //   const addToCart = useCallback(
  //     (productId: string) => {
  //       void persistCart([...cart, productId]);
  //       toast.success("Added to bag");
  //     },
  //     [cart, persistCart],
  //   );

  const addToCart = useCallback(
    (product: Product) => {
      void persistCart([...cart, product.id]);
      toast.success("Added to bag");
    },
    [cart, persistCart],
  );

  // Remove product from cart
  //   const removeFromCart = useCallback(
  //     (productId: string) => {
  //       const index = cart.indexOf(productId);

  //       if (index === -1) return;

  //       const updatedCart = [...cart];
  //       updatedCart.splice(index, 1);

  //       void persistCart(updatedCart);
  //     },
  //     [cart, persistCart],
  //   );

  const removeFromCart = useCallback(
    (productId: number) => {
      const index = cart.indexOf(productId);

      if (index === -1) return;

      const updatedCart = [...cart];
      updatedCart.splice(index, 1);

      void persistCart(updatedCart);
    },
    [cart, persistCart],
  );

  // Clear cart
  //   const clearCart = useCallback(() => {
  //     void persistCart([]);
  //   }, [persistCart]);
  const clearCart = useCallback(() => {
    void persistCart([]);
  }, [persistCart]);

  // Add or remove wishlist product
  //   const toggleWishlist = useCallback(
  //     (productId: string) => {
  //       const updatedWishlist = wishlist.includes(productId)
  //         ? wishlist.filter((id) => id !== productId)
  //         : [...wishlist, productId];

  //       void persistWishlist(updatedWishlist);
  //     },
  //     [wishlist, persistWishlist],
  //   );
  const toggleWishlist = useCallback(
    (product: Product) => {
      const updatedWishlist = wishlist.includes(product.id)
        ? wishlist.filter((id) => id !== product.id)
        : [...wishlist, product.id];

      void persistWishlist(updatedWishlist);
    },
    [wishlist, persistWishlist],
  );

  // Login or register
  const submitAccount = useCallback(
    async (formData: Record<string, string>) => {
      try {
        const endpoint =
          authMode === "login" ? "/api/auth/login" : "/api/auth/register";

        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Account request failed");
        }

        setUser(result.user);
        setOrders([]);
        toast.success("Welcome!");
      } catch (error) {
        console.error("Account error:", error);

        toast.error(
          error instanceof Error ? error.message : "Something went wrong",
        );
      }
    },
    [authMode],
  );

  // Logout
  const logout = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      setUser(null);
      setOrders([]);
      setCart([]);
      setWishlist([]);

      toast.success("Logged out successfully");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Could not log out");
    }
  }, []);

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      user,
      orders,
      sessionReady,
      authMode,
      submittingOrder,

      setUser,
      setOrders,
      setAuthMode,
      setSubmittingOrder,

      addToCart,
      removeFromCart,
      clearCart,
      toggleWishlist,

      persistCart,
      persistWishlist,

      submitAccount,
      logout,
      products,
    }),
    [
      cart,
      wishlist,
      user,
      orders,
      sessionReady,
      authMode,
      submittingOrder,
      addToCart,
      removeFromCart,
      clearCart,
      toggleWishlist,
      persistCart,
      persistWishlist,
      submitAccount,
      logout,
    ],
  );

  return (
    <ShoppingContext.Provider value={value}>
      {children}
    </ShoppingContext.Provider>
  );
}

// Custom hook
export function useShopping() {
  const context = useContext(ShoppingContext);

  if (!context) {
    throw new Error("useShopping must be used inside ShoppingProvider");
  }

  return context;
}
