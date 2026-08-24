"use client";

import { useEffect, useState } from "react";
import { AVAILABLE } from "@/lib/content";

export default function StatusBar() {
  const [mounted, setMounted] = useState(false);
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const getEATTime = () => {
      const date = new Date();
      try {
        return date.toLocaleTimeString("en-US", {
          timeZone: "Africa/Nairobi",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }) + " EAT";
      } catch {
        // Fallback if Africa/Nairobi timezone is not supported in the env
        // UTC+3 offset calculation
        const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
        const eatDate = new Date(utc + (3600000 * 3));
        const hours = String(eatDate.getHours()).padStart(2, '0');
        const minutes = String(eatDate.getMinutes()).padStart(2, '0');
        return `${hours}:${minutes} EAT`;
      }
    };

    const mountTimer = setTimeout(() => {
      setMounted(true);
      setTimeStr(getEATTime());
    }, 0);

    const interval = setInterval(() => {
      setTimeStr(getEATTime());
    }, 10000); // update every 10s for accuracy

    return () => {
      clearInterval(interval);
      clearTimeout(mountTimer);
    };
  }, []);

  if (!mounted) {
    // Return empty on server to avoid hydration mismatch
    return null;
  }

  return (
    <div className="status-bar font-mono border-hairline-t">
      <div className="container-custom status-bar-content">
        <div className="status-bar-left">
          <span>Nairobi, KE</span>
          <span className="separator">·</span>
          {AVAILABLE ? (
            <span className="status-available">
              <span className="pulse-dot">●</span> Available for selected work
            </span>
          ) : (
            <span className="status-unavailable">
              <span>●</span> Fully booked
            </span>
          )}
        </div>
        <div className="status-bar-right">
          <time dateTime={new Date().toISOString()}>{timeStr}</time>
        </div>
      </div>
    </div>
  );
}
