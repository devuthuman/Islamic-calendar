import React, { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';

interface CalendarData {
  day: number;
  month: number;
  year: number;
  gregorianDay: number;
  gregorianMonth: number;
  gregorianYear: number;
  dayName: string;
  monthName: string;
  gregorianMonthName: string;
}

const CircularCalendar: React.FC = () => {
  const [calendarData, setCalendarData] = useState<CalendarData | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch Islamic calendar data
  const currentYearQuery = trpc.calendar.getCurrentYear.useQuery();
  const currentMonthQuery = trpc.calendar.getCurrentMonth.useQuery();

  // Islamic month names in English
  const islamicMonths = [
    'Muharram', 'Safar', 'Rabi\' al-awwal', 'Rabi\' al-thani',
    'Jumada al-awwal', 'Jumada al-thani', 'Rajab', 'Sha\'ban',
    'Ramadan', 'Shawwal', 'Dhu al-Qi\'dah', 'Dhu al-Hijjah'
  ];

  // Gregorian month names
  const gregorianMonths = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Day names
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  useEffect(() => {
    if (currentYearQuery.data && currentMonthQuery.data) {
      const now = new Date();
      const gregorianDay = now.getDate();
      const gregorianMonth = now.getMonth() + 1;
      const gregorianYear = now.getFullYear();
      const dayOfWeek = now.getDay();

      const yearData = currentYearQuery.data.data;
      const monthData = currentMonthQuery.data.data;

      setCalendarData({
        day: monthData.day,
        month: monthData.month,
        year: yearData.year,
        gregorianDay,
        gregorianMonth,
        gregorianYear,
        dayName: dayNames[dayOfWeek],
        monthName: islamicMonths[monthData.month - 1],
        gregorianMonthName: gregorianMonths[gregorianMonth - 1],
      });
      setLoading(false);
    }
  }, [currentYearQuery.data, currentMonthQuery.data]);

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!calendarData) {
    return (
      <div className="flex items-center justify-center w-full h-96">
        <p className="text-red-500">Failed to load calendar data</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      {/* Main Circular Calendar Container */}
      <div className="circular-calendar perspective-3d">
        {/* Outer Ring - Islamic Year */}
        <div className="absolute inset-0 rounded-full glass-card neumorphism flex items-center justify-center"
             style={{ width: '100%', aspectRatio: '1' }}>
          
          {/* Middle Ring - Islamic Month and Day */}
          <div className="absolute rounded-full glass-card neumorphism flex items-center justify-center"
               style={{ width: '80%', aspectRatio: '1' }}>
            
            {/* Center Circle - Gregorian Date */}
            <div className="absolute rounded-full glass-card neumorphism flex flex-col items-center justify-center"
                 style={{ width: '60%', aspectRatio: '1' }}>
              
              {/* Gregorian Date Display */}
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                  {calendarData.gregorianDay}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  {calendarData.gregorianMonthName}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  {calendarData.gregorianYear}
                </div>
              </div>
            </div>

            {/* Islamic Day Display */}
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {calendarData.day}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Islamic Day
              </div>
            </div>

            {/* Islamic Month Display */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
              <div className="text-lg font-semibold text-purple-600 dark:text-purple-400">
                {calendarData.monthName}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Month {calendarData.month}
              </div>
            </div>

            {/* Day of Week Display */}
            <div className="absolute right-8 top-1/2 transform -translate-y-1/2 text-center">
              <div className="text-lg font-semibold text-orange-600 dark:text-orange-400">
                {calendarData.dayName}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Day
              </div>
            </div>

            {/* Islamic Year Display */}
            <div className="absolute left-8 top-1/2 transform -translate-y-1/2 text-center">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                {calendarData.year}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Islamic Year
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card-based Display Below Circular Calendar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        {/* Islamic Date Card */}
        <div className="glass-card neumorphism p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Islamic Date
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Day:</span>
              <span className="font-bold text-lg text-green-600 dark:text-green-400">
                {calendarData.day}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Month:</span>
              <span className="font-bold text-lg text-purple-600 dark:text-purple-400">
                {calendarData.monthName}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Year:</span>
              <span className="font-bold text-lg text-red-600 dark:text-red-400">
                {calendarData.year}
              </span>
            </div>
          </div>
        </div>

        {/* Gregorian Date Card */}
        <div className="glass-card neumorphism p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Gregorian Date
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Day:</span>
              <span className="font-bold text-lg text-blue-600 dark:text-blue-400">
                {calendarData.gregorianDay}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Month:</span>
              <span className="font-bold text-lg text-blue-600 dark:text-blue-400">
                {calendarData.gregorianMonthName}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Year:</span>
              <span className="font-bold text-lg text-blue-600 dark:text-blue-400">
                {calendarData.gregorianYear}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircularCalendar;
