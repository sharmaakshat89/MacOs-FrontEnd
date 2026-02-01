import { useEffect, useState } from "react";

const DateTime = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const day = now
    .toLocaleDateString("en-US", { weekday: "short" })
    .toUpperCase();

  const month = now
    .toLocaleDateString("en-US", { month: "short" })
    .toUpperCase();

  const date = now.getDate();

  const time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <span>
      {day} {month} {date} {time}
    </span>
  );
};

export default DateTime;
