import { useEffect, useState } from 'react';

export function useLocalTime(timeZone = 'Asia/Kolkata') {
  const format = () => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
    } catch {
      return '--:--';
    }
  };

  const [time, setTime] = useState<string>(format);

  useEffect(() => {
    setTime(format());
    const id = window.setInterval(() => {
      setTime(format());
    }, 10000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}
