"use client";
import Link from "next/link";
import Picture from "../picture/Index";
import { RefObject, useEffect, useState } from "react";
import { TfiReload } from "react-icons/tfi";
// import { BannerProps, AllNavLinks, banners } from "./constants";
// import {
// 	AfihanLogo,
// 	AfihanShortLogo,
// 	lendoVerifyLogo,
// 	lendoVerifyLogoShort,
// } from "../../../public";
import { FaChevronLeft } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { RiCheckLine, RiFileCopyLine, RiGamepadLine } from "react-icons/ri";

import { FaMoneyBills } from "react-icons/fa6";
import {
  MdAdjust,
  MdAutoAwesome,
  MdEmojiEvents,
  MdLocalFireDepartment,
} from "react-icons/md";
import { HiUserGroup } from "react-icons/hi2";
import { addToast } from "@heroui/react";

export const isValidImage = (url: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = url;
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
  });
  return new Promise((resolve) => {
    const img = new Image();
    img.src = url;
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
  });
};

export const getInitials = (name: string) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return initials.toUpperCase();
};

interface BackButtonProps {
  className: string;
}
export const BackButton = ({ className }: BackButtonProps) => {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className={`flex items-center justify-center
        w-9 h-9
        rounded-full
        bg-gray-200 hover:bg-gray-300
        transition ${className}
      `}>
      <FaChevronLeft size={14} className="text-black" />
    </button>
  );
};

export const getCreditBureauStatusBgColor = (status: string): string => {
  switch (status?.toLowerCase()) {
    case "successful":
      return "bg-green-100 border border-green-500 text-green-800";
    case "pending":
      return "bg-yellow-100 border border-yellow-500 text-yellow-800";
    case "failed":
      return "bg-red-100 border border-red-500 text-red-800";
    default:
      return "bg-gray-100 border border-gray-500 text-gray-800";
  }
};

export const downloadBlobFile = (
  data: BlobPart,
  fileName: string,
  mimeType = "application/octet-stream",
) => {
  const blob = new Blob([data], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url); // Clean up
};

export const getMandateStatus = (
  isActive: string,
): "Approved" | "Pending" | "Inactive" => {
  switch (isActive) {
    case "true":
      return "Approved";
    case "false":
      return "Inactive";
    default:
      return "Pending";
  }
};

export function getPersistentDeviceId() {
  if (typeof window === "undefined") return null;

  let id = localStorage.getItem("device_id");

  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("device_id", id);
  }

  return id;
}

export const useNotificationPermission = () => {
  const [notificationState, setNotificationState] = useState<{
    blocked: boolean;
    hideForever: boolean;
    justGranted: boolean;
  }>({
    blocked: false,
    hideForever: false,
    justGranted: false,
  });

  // Initialize state from localStorage
  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      const hidePrompt =
        localStorage.getItem("hideNotificationsPrompt") === "true";
      const permission = Notification.permission;
      const shouldSync =
        localStorage.getItem("notificationJustGranted") === "pending";

      // Only set blocked to true if permission is denied AND user hasn't chosen to hide forever
      const shouldBlock = permission === "denied" && !hidePrompt;

      setNotificationState({
        blocked: shouldBlock,
        hideForever: hidePrompt,
        justGranted: shouldSync && permission === "granted",
      });

      if (shouldSync && permission === "granted") {
        handleNotificationGranted();
      }
    }
  }, []);

  const handleNotificationGranted = () => {
    console.log("Notification granted for the first time. Syncing...");
    localStorage.removeItem("notificationJustGranted");
    setNotificationState((prev) => ({ ...prev, justGranted: false }));
  };

  const updateHideForever = (hide: boolean) => {
    localStorage.setItem("hideNotificationsPrompt", hide.toString());
    setNotificationState((prev) => ({
      ...prev,
      hideForever: hide,
      blocked: hide ? false : prev.blocked, // Immediately close modal if hiding forever
    }));
  };

  return {
    // Only show modal if notifications are blocked AND user hasn't chosen to hide forever
    shouldShowModal:
      notificationState.blocked && !notificationState.hideForever,
    hideNotificationsForever: notificationState.hideForever,
    setNotificationsBlocked: (blocked: boolean) =>
      setNotificationState((prev) => ({ ...prev, blocked })),
    updateHideForever,
  };
};

export const trackClick = (
  buttonName: string,
  destination?: string,
  pathname: string = "/",
) => {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", "naija_lotto_action_click", {
      button_name: buttonName,
      destination: destination || "n/a",
      page_path: pathname,
      debug_mode: true, // This helps it show up in DebugView!
    });
  }
};

export interface ReloadButtonProps {
  showText?: boolean;
}

export const ReloadButton = ({ showText }: ReloadButtonProps) => {
  const [isSpinning, setIsSpinning] = useState(false);

  const handleReload = () => {
    setIsSpinning(true);
    window.location.reload(); // Reloads the current page

    // Reset spinning state after animation completes (though page will reload before this)
    setTimeout(() => setIsSpinning(false), 1000);
  };

  return (
    <div
      onClick={handleReload}
      className="text-sm text-bold flex items-center gap-2 group">
      {showText && "Refresh"}
      <TfiReload
        title="Reload"
        className={`text-sm font-extrabold text-black-100/70 group-hover:text-primary-100 group-hover:scale-110 flex items-center gap-2 cursor-pointer hover:-rotate-90 transition-transform duration-400 ${
          isSpinning ? "animate-spin" : ""
        }`}
      />
    </div>
  );
};

interface FormatMoneyProps {
  value: number | string;
}
export const FormatMoney = ({ value }: FormatMoneyProps) => {
  if (!value) return <>₦ 0.00</>;

  // Convert value to number and divide by 100 to convert kobo to naira
  const numericValue = typeof value === "string" ? parseFloat(value) : value;
  const nairaValue = numericValue / 100;

  // Check if conversion resulted in a valid number
  if (isNaN(nairaValue)) return <>₦ 0.00</>;

  // Format the converted value
  const formattedValue = nairaValue.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return <>₦ {formattedValue}</>;
};

interface FormatOptions {
  currencySymbol?: string;
  divideBy100?: boolean;
  locale?: string;
  decimals?: number;
  compact?: boolean;
}

export const formatAmount = (
  value: number,
  options: FormatOptions = {},
): string => {
  const {
    currencySymbol = "₦",
    divideBy100 = true,
    locale = "en-NG",
    decimals = 2,
    compact = true,
  } = options;

  const baseValue = divideBy100 ? value / 100 : value;

  if (compact) {
    if (baseValue >= 1_000_000) {
      const millions = baseValue / 1_000_000;
      const decimalPlaces = millions < 10 ? 1 : 0;
      return `${currencySymbol}${millions.toFixed(decimalPlaces)}M`;
    }

    if (baseValue >= 10_000) {
      const thousands = baseValue / 1_000;
      return `${currencySymbol}${thousands.toFixed(0)}k`;
    }
  }

  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    currencyDisplay: "narrowSymbol",
  });

  const formatted = formatter.format(baseValue);
  return formatted.replace("NGN", currencySymbol);
};

export const formatAmountSimple = (
  value: number,
  currencySymbol: string = "₦",
  divideBy100: boolean = true,
): string => {
  return formatAmount(value, { currencySymbol, divideBy100 });
};
// hooks/useCurrencyInput.ts

interface UseCurrencyInputOptions {
  onValueChange?: (rawValue: string) => void; // e.g., for Formik
  locale?: string;
  currency?: string;
  maxDecimals?: number;
}

export const useCurrencyInput = ({
  onValueChange,
  locale = "en-NG",
  currency = "NGN",
  maxDecimals = 2,
}: UseCurrencyInputOptions = {}) => {
  const [displayValue, setDisplayValue] = useState<string>("");

  const formatDisplay = (raw: string | number): string => {
    const num = parseFloat(raw.toString());
    if (isNaN(num)) return "";
    return num.toLocaleString(locale, {
      minimumFractionDigits: maxDecimals,
      maximumFractionDigits: maxDecimals,
    });
  };

  const parseInput = (input: string): string => {
    // Remove everything except digits and dot
    let cleaned = input.replace(/[^0-9.]/g, "");

    // Prevent multiple dots
    const parts = cleaned.split(".");
    if (parts.length > 2) {
      cleaned = parts[0] + "." + parts.slice(1).join("");
    }

    // Limit decimal places
    if (parts[1] && parts[1].length > maxDecimals) {
      cleaned = parseFloat(cleaned).toFixed(maxDecimals);
    }

    // Prevent invalid leading zeros
    if (
      cleaned !== "" &&
      !cleaned.startsWith("0.") &&
      cleaned.startsWith("0")
    ) {
      cleaned = cleaned.replace(/^0+/, "");
      if (cleaned === "" || cleaned === ".") cleaned = "0";
    }

    return cleaned;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // If user pastes formatted value like "1,234.56", clean it first
    if (value.includes(",")) {
      value = value.replace(/,/g, "");
    }

    const cleaned = parseInput(value);
    const rawNumber = cleaned === "" ? "" : parseFloat(cleaned).toString();

    // Update formik/react-hook-form/etc.
    onValueChange?.(rawNumber || "");

    // Update display
    if (cleaned && !isNaN(parseFloat(cleaned))) {
      setDisplayValue(formatDisplay(cleaned));
    } else if (cleaned === "" || cleaned === ".") {
      setDisplayValue("");
    } else {
      setDisplayValue("0.00");
    }
  };

  const handleBlur = () => {
    const raw = onValueChange ? null : displayValue.replace(/,/g, "");
    const num =
      raw ? parseFloat(raw) : parseFloat(displayValue.replace(/,/g, "") || "0");

    if (!isNaN(num)) {
      const formatted = formatDisplay(num);
      setDisplayValue(formatted);
      if (raw !== null) onValueChange?.(num.toString());
    } else {
      setDisplayValue("0.00");
      onValueChange?.("0");
    }
  };

  const setValue = (rawValue: string | number) => {
    const num = parseFloat(rawValue.toString());
    if (!isNaN(num)) {
      setDisplayValue(formatDisplay(num));
      onValueChange?.(num.toString());
    } else {
      setDisplayValue("");
      onValueChange?.("");
    }
  };

  return {
    displayValue,
    handleChange,
    handleBlur,
    setValue, // Useful for resetting or pre-filling
  };
};

export const SidebarSkeleton = () => (
  <div className="w-fit hidden lg:block">
    <div className="flex items-center gap-2 mb-8">
      <div className="w-4 h-4 bg-gray-300 rounded animate-pulse"></div>
      <div className="h-4 bg-gray-300 rounded w-32 animate-pulse"></div>
    </div>

    <nav className="space-y-2 bg-white pl-3 pr-10 pt-3 pb-12 rounded-2xl shadow-sm">
      {[...Array(7)].map((_, i) => (
        <div key={i} className="flex items-center gap-3 py-3 px-2">
          <div className="w-6 h-6 bg-gray-300 rounded-full animate-pulse"></div>
          <div className="h-4 bg-gray-300 rounded w-32 animate-pulse"></div>
        </div>
      ))}
    </nav>
  </div>
);

export const FormSkeleton = () => (
  <div className="space-y-8">
    {/* Header */}
    <div>
      <div className="h-8 bg-gray-300 rounded w-3/4 mb-2 animate-pulse"></div>
      <div className="h-4 bg-gray-300 rounded w-1/2 animate-pulse"></div>
    </div>

    {/* Logo upload area */}
    <div className="space-y-3">
      <div className="size-32 rounded-lg bg-gray-300 animate-pulse flex items-center justify-center">
        <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-gray-300 rounded w-1/3 animate-pulse"></div>
        <div className="h-3 bg-gray-300 rounded w-1/4 animate-pulse"></div>
      </div>
    </div>

    {/* Form fields */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="h-4 bg-gray-300 rounded w-1/3 animate-pulse"></div>
          <div className="h-12 bg-gray-200 rounded-xl animate-pulse"></div>
        </div>
      ))}
    </div>

    {/* Action buttons */}
    <div className="flex items-center gap-3 pt-8">
      <div className="h-10 bg-gray-300 rounded-xl w-24 animate-pulse"></div>
      <div className="h-10 bg-gray-400 rounded-xl w-32 animate-pulse"></div>
    </div>
  </div>
);

// Usage
<div className="bg-gray-50 pt-3 pb-8 min-h-screen">
  <div className="max-w-7xl mx-auto px-4 flex gap-10">
    <SidebarSkeleton />
    <div className="flex-1 bg-white rounded-2xl shadow-sm p-8 lg:p-12 mt-14">
      <FormSkeleton />
    </div>
  </div>
</div>;

export const formatCategoryName = (categoryId: string) => {
  if (!categoryId) return "";

  return decodeURIComponent(categoryId)
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const getTierColor = (tier: string) => {
  switch (tier) {
    case "BRONZE":
      return "text-orange-500 border-orange-500";
    case "SILVER":
      return "text-gray-300 border-gray-300";
    case "GOLD":
      return "text-yellow-500 border-yellow-500";
    default:
      return "text-muted border-white/10";
  }
};

export const getIconForCode = (code: string) => {
  switch (code) {
    case "WEEK_WARRIOR":
      return <MdLocalFireDepartment className="text-3xl mb-1" />;
    case "LUCKY_7":
      return <MdAutoAwesome className="text-3xl mb-1" />;
    case "STATE_CHAMPION":
      return <MdEmojiEvents className="text-3xl mb-1" />;
    case "NEAR_MISS_MASTER":
      return <MdAdjust className="text-3xl mb-1" />;
    case "REFERRAL_CHAMPION":
      return <HiUserGroup className="text-3xl mb-1" />;
    default:
      return <MdEmojiEvents className="text-3xl mb-1" />;
  }
};

export const getBadgeStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return "bg-[#F7C600] text-black border-[#F7C600] uppercase font-black text-[9px] px-2 py-0.5 rounded-full";
    case 2:
      return "bg-white text-black border-white uppercase font-black text-[9px] px-2 py-0.5 rounded-full";
    case 3:
      return "bg-transparent text-white border-white border uppercase font-black text-[9px] px-2 py-0.5 rounded-full";
    default:
      if (rank <= 10) {
        return "bg-transparent text-[#00FF85] border-[#00FF85] border uppercase font-black text-[9px] px-2 py-0.5 rounded-full";
      }
      return "bg-transparent text-zinc-500 border-zinc-500 border uppercase font-black text-[9px] px-2 py-0.5 rounded-full";
  }
};

export const getBadgeText = (rank: number) => {
  switch (rank) {
    case 1:
      return "GOLD";
    case 2:
      return "SILVER";
    case 3:
      return "BRONZE";
    default:
      if (rank <= 10) {
        return "STANDARD";
      }
      return "PLAYER";
  }
};

export const getTierForCode = (code: string) => {
  switch (code) {
    case "WEEK_WARRIOR":
      return "BRONZE";
    case "STATE_CHAMPION":
      return "SILVER";
    case "REFERRAL_CHAMPION":
      return "GOLD";
    default:
      return "NONE";
  }
};

export const getPodiumStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return {
        badgeColor: "bg-[#F7C600] text-black",
        badgeText: "GOLD WINNER",
        borderColor: "border-[#F7C600]",
        rankColor: "bg-[#F7C600] text-black",
      };
    case 2:
      return {
        badgeColor: "bg-[#aeb3c0] text-black",
        badgeText: "SILVER WINNER",
        borderColor: "border-[#aeb3c0]",
        rankColor: "bg-[#aeb3c0] text-black",
      };
    case 3:
      return {
        badgeColor: "bg-[#FF5500] text-black",
        badgeText: "BRONZE WINNER",
        borderColor: "border-[#FF5500]",
        rankColor: "bg-[#FF5500] text-black",
      };
    default:
      return {
        badgeColor: "bg-gray-500 text-white",
        badgeText: "WINNER",
        borderColor: "border-gray-500",
        rankColor: "bg-gray-500 text-white",
      };
  }
};

export const InlineHashCopy = ({
  label,
  text,
}: {
  label: string;
  text: string;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center justify-between gap-3 group/hash min-w-0">
      <div className="flex items-center gap-1.5 min-w-0 flex-1">
        <span className="text-[8px] font-black text-zinc-600 uppercase shrink-0 w-8">
          {label}:
        </span>
        <span className="text-[10px] font-mono text-zinc-500 truncate group-hover/hash:text-secondary-300 transition-colors">
          {text}
        </span>
      </div>
      <button
        onClick={handleCopy}
        className="shrink-0 p-1 rounded bg-white/5 opacity-0 group-hover/hash:opacity-100 transition-all hover:bg-secondary-300 hover:text-black">
        {copied ?
          <RiCheckLine size={10} />
        : <RiFileCopyLine size={10} />}
      </button>
    </div>
  );
};

export const ArcadeToast = (
  message: string,
  type:
    | "success"
    | "default"
    | "foreground"
    | "primary"
    | "secondary"
    | "warning"
    | "danger"
    | undefined,
) => {
  return addToast({
    title: (
      <span className="text-white font-black tracking-widest text-xs">
        {message}
      </span>
    ),
    variant: "bordered",
    color: type,
    timeout: 3000,
    shouldShowTimeoutProgress: true,
    classNames: {
      base: `border-l-4 bg-dark-400 p-4`,
    },
  });
};

export const formatWithCommas = (value: string) => {
  const cleaned = value.replace(/[^0-9.]/g, "");
  const parts = cleaned.split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return parts.length > 1 ? `${parts[0]}.${parts[1].slice(0, 2)}` : parts[0];
};

export const formatDrawTime = (dateStr: string) => {
  const d = new Date(dateStr);
  let hours = d.getHours();
  const minutes = d.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const minStr =
    minutes > 0 ? `:${minutes.toString().padStart(2, "0")}` : ":00";
  return `${hours.toString().padStart(2, "0")}${minStr}${ampm}`;
};

export const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-screen bg-tc-bg">
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-tc-border rounded-full"></div>
        <div className="w-16 h-16 border-4 border-tc-primary border-t-transparent rounded-full animate-spin absolute inset-0"></div>
      </div>
      <p className="text-sm font-semibold text-tc-text-secondary animate-pulse">
        Loading patient data...
      </p>
    </div>
  </div>
);

export const ErrorState = ({ message }: { message: string }) => (
  <div className="flex items-center justify-center h-screen bg-tc-bg">
    <div className="bg-white rounded-card p-8 text-center max-w-md shadow-sm">
      <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#e74c3c"
          strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      </div>
      <h2 className="text-lg font-bold text-tc-text-primary mb-2">
        Failed to load data
      </h2>
      <p className="text-sm text-tc-text-secondary mb-4">{message}</p>
      <button
        onClick={() => window.location.reload()}
        className="bg-tc-primary hover:bg-tc-primary-dark text-tc-text-primary font-bold py-2.5 px-6 rounded-full text-sm transition-colors">
        Retry
      </button>
    </div>
  </div>
);
