import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Karachi",
});

const now = () => `${fmt.format(new Date()).toUpperCase()} PKT`;

export default function LocalTime() {
  const [time, setTime] = useState(now);

  useEffect(() => {
    const id = setInterval(() => setTime(now()), 30_000);
    return () => clearInterval(id);
  }, []);

  return <time>{time}</time>;
}
