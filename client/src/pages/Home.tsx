import { useAuth } from "@/_core/hooks/useAuth";
import { APP_LOGO, APP_TITLE } from "@/const";
import CircularCalendar from "@/components/CircularCalendar";
import Clock from "@/components/Clock";
import Weather from "@/components/Weather";

export default function Home() {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card neumorphism border-b">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {APP_LOGO && <img src={APP_LOGO} alt="Logo" className="w-10 h-10" />}
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              {APP_TITLE}
            </h1>
          </div>
          {user && (
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Welcome, {user.name || "User"}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Islamic Calendar Dashboard
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Track Islamic and Gregorian dates with real-time clock and weather information
          </p>
        </section>

        {/* Circular Calendar Section */}
        <section className="mb-16">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-8 text-center">
              Calendar Overview
            </h3>
            <CircularCalendar />
          </div>
        </section>

        {/* Clock and Weather Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Clock Widget */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
            <Clock />
          </div>

          {/* Weather Widget */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
            <Weather />
          </div>
        </section>

        {/* Information Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Islamic Calendar Info */}
          <div className="glass-card neumorphism p-6 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
              Islamic Calendar
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              The Islamic calendar (Hijri calendar) is a lunar calendar consisting of 12 months in a year of 354 or 355 days.
            </p>
          </div>

          {/* Gregorian Calendar Info */}
          <div className="glass-card neumorphism p-6 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
              Gregorian Calendar
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              The Gregorian calendar is the calendar used in most of the world. It is a solar calendar with 365 or 366 days per year.
            </p>
          </div>

          {/* Features Info */}
          <div className="glass-card neumorphism p-6 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
              Features
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Real-time clock display, weather information, and synchronized date tracking across both calendar systems.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="glass-card neumorphism border-t mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2025 Islamic Calendar Dashboard. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
