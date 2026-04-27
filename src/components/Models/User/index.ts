interface BankAccount {
  id: number;
  user_id: number;
  account_name: string;
  bank_code: string;
  created_at: string;
  updated_at: string;
  masked_account_number: string;
  user: UserType;
}
interface UserType {
  id: number;
  role_id: number;
  platform: string;
  username: string;
  name: string;
  avatar: string;
  email: string;
  phone_number: string;
  country: string;
  region: string;
  city: string;
  loc: string;
  referral_code: string | null;
  email_verified_at: string;
  last_login_at: string;
  created_at: string;
  updated_at: string;
}
interface ProfileType {
  id: number;
  first_name: string | null;
  last_name: string | null;
  phone_number: string;
  role: RoleType;
  active_subscription: ActiveSubscriptionType | null;
  avatar_url: string;
  username: string;
  total_game_clicks: number;
  rank: string | null;
  created_at: string; // ISO 8601 date string
  updated_at: string; // ISO 8601 date string
}

interface ProfileResponseType {
  profile: ProfileType;
}

// If this is part of a larger user data response
interface UserProfileResponseType {
  message?: string;
  data?: {
    user?: UserType; // From your existing UserType interface
    token?: string;
    profile?: ProfileType;
  };
  profile?: ProfileType; // Direct profile response
}

// You might also want to update your existing UserType to include profile reference
interface UserType {
  id: number;
  first_name: string | null;
  last_name: string | null;
  phone_number: string;
  role: RoleType;
  active_subscription: ActiveSubscriptionType | null;
  avatar_url: string;
  username: string;
  total_game_clicks: number;
  rank: string | null;
  created_at: string; // ISO 8601 date string
  updated_at: string; // ISO 8601 date string
}

interface RoleType {
  id: number;
  name: string;
}

interface ActiveSubscriptionType {
  id: number;
  user_id: number;
  product: ProductType;
  starts_at: string; // ISO 8601 date string
  expires_at: string; // ISO 8601 date string
  status: "active" | "inactive" | "expired" | "cancelled"; // Adjust based on possible statuses
  is_active: boolean;
  created_at: string; // ISO 8601 date string
  updated_at: string; // ISO 8601 date string
}

interface ProductType {
  id: number;
  name: string;
  description: string;
  price: string; // Keeping as string since it's a formatted price with decimals
  duration_in_days: number;
  is_active: boolean;
  created_at: string; // ISO 8601 date string
  updated_at: string; // ISO 8601 date string
}

// For API responses that return profile data
interface ProfileApiResponse {
  success: boolean;
  message?: string;
  data: {
    profile: ProfileType;
  };
  timestamp?: string;
}

// For profile updates
interface UpdateProfileRequest {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone_number?: string;
  bvn?: string;
  // Add other updatable fields
}

// For webhook configuration
interface WebhookConfigType {
  webhook_url: string | null;
  test_webhook_url: string | null;
  webhook_secret: string | null;
  email_webhook: string | null;
  sms_webhook: string | null;
}

// For API keys management
interface ApiKeysType {
  test_key: string;
  secret_key: string;
  app_mode: "test" | "live" | string;
}

// For sender ID configuration
interface SenderIdConfigType {
  sender_id: string | null;
  sender_id_status: string | null;
  email_from: string | null;
}
