import React, { useEffect, useState } from 'react';

interface TimeData {
  hours: number;
  minutes: number;
  seconds: number;
  ampm: string;
}

const Clock: React.FC = () => {
  const [time, setTime] = useState<TimeData>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    ampm: 'AM',
  });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      const ampm = hours >= 12 ? 'PM' : 'AM';

      hours = hours % 12;
      hours = hours ? hours : 12; // 0 should be 12

      setTime({
        hours,
        minutes,
        seconds,
        ampm,
      });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const padZero = (num: number): string => {
    return num < 10 ? `0${num}` : `${num}`;
  };

  return (
    <div className="glass-card neumorphism p-8 rounded-lg max-w-md mx-auto">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-6 text-center">
        Current Time
      </h3>

      {/* Digital Clock Display */}
      <div className="flex items-center justify-center gap-2 mb-8">
        <div className="text-5xl font-bold text-blue-600 dark:text-blue-400 font-mono">
          {padZero(time.hours)}
        </div>
        <div className="text-4xl font-bold text-gray-400 dark:text-gray-600">:</div>
        <div className="text-5xl font-bold text-blue-600 dark:text-blue-400 font-mono">
          {padZero(time.minutes)}
        </div>
        <div className="text-4xl font-bold text-gray-400 dark:text-gray-600">:</div>
        <div className="text-5xl font-bold text-blue-600 dark:text-blue-400 font-mono">
          {padZero(time.seconds)}
        </div>
        <div className="text-2xl font-semibold text-gray-600 dark:text-gray-400 ml-2">
          {time.ampm}
        </div>
      </div>

      {/* Analog Clock Representation */}
      <div className="relative w-48 h-48 mx-auto rounded-full border-8 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 flex items-center justify-center shadow-lg">
        {/* Center Dot */}
        <div className="absolute w-4 h-4 bg-blue-600 dark:bg-blue-400 rounded-full z-10"></div>

        {/* Hour Hand */}
        <div
          className="absolute w-2 h-16 bg-blue-600 dark:bg-blue-400 rounded-full origin-bottom left-1/2 transform -translate-x-1/2"
          style={{
            bottom: '50%',
            transform: `translateX(-50%) rotate(${(time.hours % 12) * 30 + time.minutes * 0.5}deg)`,
          }}
        ></div>

        {/* Minute Hand */}
        <div
          className="absolute w-1.5 h-20 bg-green-600 dark:bg-green-400 rounded-full origin-bottom left-1/2 transform -translate-x-1/2"
          style={{
            bottom: '50%',
            transform: `translateX(-50%) rotate(${time.minutes * 6}deg)`,
          }}
        ></div>

        {/* Second Hand */}
        <div
          className="absolute w-1 h-20 bg-red-600 dark:bg-red-400 rounded-full origin-bottom left-1/2 transform -translate-x-1/2"
          style={{
            bottom: '50%',
            transform: `translateX(-50%) rotate(${time.seconds * 6}deg)`,
          }}
        ></div>

        {/* Hour Markers */}
        {[...Array(12)].map((_, i) => {
          const angle = (i * 30) * (Math.PI / 180);
          const x = Math.sin(angle) * 40;
          const y = -Math.cos(angle) * 40;
          return (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 bg-gray-600 dark:bg-gray-400 rounded-full"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
              }}
            ></div>
          );
        })}
      </div>

      {/* 24-Hour Format Display */}
      <div className="mt-6 text-center">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          24-Hour Format
        </div>
        <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 font-mono mt-2">
          {padZero(new Date().getHours())}:{padZero(time.minutes)}:{padZero(time.seconds)}
        </div>
      </div>
    </div>
  );
};

export default Clock;
