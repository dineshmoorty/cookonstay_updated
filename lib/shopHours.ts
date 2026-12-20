"use client";

import { useEffect, useState } from "react";

export type ShopStatus = {
  isOpen: boolean;
  isSunday: boolean;
  shortLabel: string;
  detailMessage: string;
};

const CLOSED_DEFAULT: ShopStatus = {
  isOpen: false,
  isSunday: false,
  shortLabel: "Mon–Sat · 7:30 PM – 10:30 PM",
  detailMessage:
    "Order & takeaway cart checkout is open Monday to Saturday from 7:30 PM to 10:30 PM (IST). Closed on Sundays.",
};

export function getShopStatusIST(now: Date = new Date()): ShopStatus {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
    const totalMinutes = hour * 60 + minute;

    const isSunday = weekday === "Sun";
    const inEveningWindow =
      totalMinutes >= 19 * 60 + 30 && totalMinutes <= 22 * 60 + 30;
    const isOpen = !isSunday && inEveningWindow;

    if (isOpen) {
      return {
        isOpen: true,
        isSunday: false,
        shortLabel: "● Open Now · Till 10:30 PM",
        detailMessage:
          "Shop & takeaway counter are OPEN NOW (Mon–Sat, 7:30 PM – 10:30 PM). Place your order for pickup at Periyar, Madurai.",
      };
    }

    if (isSunday) {
      return {
        isOpen: false,
        isSunday: true,
        shortLabel: "Closed Today (Sunday)",
        detailMessage:
          "Our kitchen is closed on Sundays. Takeaway ordering opens Monday at 7:30 PM – 10:30 PM (IST).",
      };
    }

    return {
      isOpen: false,
      isSunday: false,
      shortLabel: "Opens 7:30 PM – 10:30 PM (Mon–Sat)",
      detailMessage:
        "Order & cart checkout is open only in the evening from 7:30 PM to 10:30 PM (Monday to Saturday). Button unlocks automatically during opening hours.",
    };
  } catch {
    return CLOSED_DEFAULT;
  }
}

export function useShopOpenStatus(hydrated: boolean): ShopStatus {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!hydrated) return CLOSED_DEFAULT;
  void tick;
  return getShopStatusIST();
}
