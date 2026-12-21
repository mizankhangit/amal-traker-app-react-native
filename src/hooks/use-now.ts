import * as React from 'react';

export function useNow(intervalMs = 1000): Date {
  const [now, setNow] = React.useState(() => new Date());

  React.useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, intervalMs);

    return () => {
      clearInterval(timerId);
    };
  }, [intervalMs]);

  return now;
}
