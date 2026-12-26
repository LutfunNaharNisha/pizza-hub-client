export interface VendorInfo {
  id: string;
  name: string;
  businessName: string;
  image?: string | null;
  subscriptionPlan?: "free" | "premium";
  email?: string;
}

export interface MenuItem {
  id: string;
  vendorId: string;
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  image: string;
  status: "pending" | "approved" | "rejected" | "inactive";
  isActive: boolean;
  createdAt?: string | null;
  vendor: VendorInfo;
}

export interface Order {
  id: string;
  itemId: string;
  vendorId: string;
  customerId: string;
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt?: string | null;
  item: { id: string; itemName: string; image: string; price: number; category: string } | null;
  customer: { id: string; name: string; email: string; image?: string | null } | null;
  vendor: VendorInfo | null;
}

export interface Profile {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: "customer" | "vendor" | "admin";
  isBlocked: boolean;
  businessName: string;
  subscriptionPlan: "free" | "premium";
  subscriptionExpiresAt?: string | null;
  createdAt?: string | null;
}

export interface Transaction {
  id: string;
  vendorId: string;
  plan: string;
  amount: number;
  currency: string;
  stripeSessionId: string;
  stripeSubscriptionId?: string | null;
  status: string;
  createdAt?: string | null;
  vendor?: { id: string; name: string; businessName: string; email: string } | null;
}
