import React, { useState, useEffect } from 'react';

const Clock = () => {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    // fixed: updated to a future date — was Dec 2024 (already passed, showed all zeros)
    const destination = new Date('Dec 31, 2026').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = destination - now;

      if (difference <= 0) {
        clearInterval(interval);
        setExpired(true);
      } else {
        setTimeRemaining({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (expired) {
    return <p className="text-white">Offer has ended.</p>;
  }

  const { days, hours, minutes, seconds } = timeRemaining;

  return (
    <div className="clock_wrapper d-flex align-items-center gap-3">
      {[
        { value: days, label: 'Days' },
        { value: hours, label: 'Hours' },
        { value: minutes, label: 'Minutes' },
        { value: seconds, label: 'Seconds' },
      ].map((item, index, arr) => (
        <div key={item.label} className="clock_data d-flex align-items-center gap-3">
          <div className="text-center">
            <h1 className="text-white fs-3 mb-2">
              {String(item.value).padStart(2, '0')}
            </h1>
            <h5 className="text-white fs-6">{item.label}</h5>
          </div>
          {index < arr.length - 1 && (
            <span className="text-white fs-3">:</span>
          )}
        </div>
      ))}
    </div>
  );
};

export default Clock;
