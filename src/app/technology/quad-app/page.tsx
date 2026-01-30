import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Quad App - Energy Monitoring & Management | Quad",
  description:
    "Understand and optimize your energy production and consumption with the Quad App. Real-time monitoring, usage analytics, and smart notifications.",
};

export default function QuadAppPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-24 px-6 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-6 text-5xl font-bold lg:text-6xl">
            Understand and Optimize Your Energy
          </h1>
          <p className="max-w-2xl text-xl text-gray-200">
            Take control of your energy production and consumption with the Quad
            App. Monitor your system in real-time, analyze usage patterns, and
            maximize your savings.
          </p>
        </div>
      </section>

      {/* Feature Sections */}
      <section className="bg-white py-20 px-6">
        <div className="mx-auto max-w-7xl">
          {/* Utility Account Management */}
          <div className="mb-20">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="mb-6 text-4xl font-bold text-foreground">
                  <span className="text-gradient">Utility Account Management</span>
                </h2>
                <p className="mb-6 text-lg text-muted">
                  Connect your utility accounts and get a complete view of your
                  energy ecosystem in one place.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Seamless Integration:</strong> Connect multiple
                      utility accounts with secure authentication
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Bill Access:</strong> View current and historical
                      utility bills directly in the app
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Rate Information:</strong> Automatic tracking of
                      your utility rates and time-of-use schedules
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Net Metering Tracking:</strong> Monitor credits
                      earned from excess energy sent to the grid
                    </span>
                  </li>
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="h-96 w-64 rounded-3xl border-8 border-gray-800 bg-gradient-to-br from-primary-light to-primary p-6 shadow-2xl">
                  <div className="mb-4 text-center text-sm font-semibold text-white">
                    Utility Dashboard
                  </div>
                  <div className="space-y-3">
                    <div className="rounded-lg bg-white/90 p-4">
                      <div className="text-xs text-muted">Current Bill</div>
                      <div className="text-2xl font-bold text-primary">$43.20</div>
                      <div className="text-xs text-success">↓ 68% vs last year</div>
                    </div>
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="text-xs text-muted">Net Metering Credits</div>
                      <div className="text-lg font-bold text-success">$127.50</div>
                    </div>
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="mb-2 text-xs text-muted">Rate Schedule</div>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span>Peak</span>
                          <span className="font-semibold">$0.32/kWh</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Off-Peak</span>
                          <span className="font-semibold">$0.14/kWh</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Real-Time Monitoring */}
          <div className="mb-20">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="order-2 lg:order-1 flex justify-center">
                <div className="h-96 w-64 rounded-3xl border-8 border-gray-800 bg-gradient-to-br from-secondary to-primary-dark p-6 shadow-2xl">
                  <div className="mb-4 text-center text-sm font-semibold text-white">
                    Live Production
                  </div>
                  <div className="mb-6 rounded-lg bg-white/90 p-6 text-center">
                    <div className="text-xs text-muted">Current Output</div>
                    <div className="text-4xl font-bold text-primary">5.8 kW</div>
                    <div className="mt-2 text-xs text-success">↑ Producing</div>
                  </div>
                  <div className="space-y-2">
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted">Today</span>
                        <span className="font-semibold text-foreground">42.3 kWh</span>
                      </div>
                    </div>
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted">This Month</span>
                        <span className="font-semibold text-foreground">1,247 kWh</span>
                      </div>
                    </div>
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted">Lifetime</span>
                        <span className="font-semibold text-foreground">15,892 kWh</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="mb-6 text-4xl font-bold text-foreground">
                  <span className="text-gradient">Real-Time Monitoring</span>
                </h2>
                <p className="mb-6 text-lg text-muted">
                  Watch your energy production live and track performance over
                  time with detailed metrics.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Live Power Output:</strong> See exactly how much
                      energy your system is producing right now
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Historical Data:</strong> Review daily, monthly,
                      and lifetime production statistics
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Module-Level Detail:</strong> Check individual tile
                      performance to identify issues quickly
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Weather Integration:</strong> Compare production
                      with local weather conditions
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Usage Analytics */}
          <div className="mb-20">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="mb-6 text-4xl font-bold text-foreground">
                  <span className="text-gradient">Usage Analytics</span>
                </h2>
                <p className="mb-6 text-lg text-muted">
                  Gain insights into your energy consumption patterns and discover
                  opportunities to optimize usage.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Consumption Breakdown:</strong> Understand how much
                      energy you use vs. produce vs. export
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Time-of-Use Analysis:</strong> Visualize usage
                      patterns throughout the day and week
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Comparative Analytics:</strong> Compare usage to
                      similar homes and historical trends
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Efficiency Recommendations:</strong> Get
                      personalized tips to reduce consumption
                    </span>
                  </li>
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="h-96 w-64 rounded-3xl border-8 border-gray-800 bg-gradient-to-br from-accent to-primary p-6 shadow-2xl">
                  <div className="mb-4 text-center text-sm font-semibold text-white">
                    Energy Analytics
                  </div>
                  <div className="mb-4 rounded-lg bg-white/90 p-4">
                    <div className="mb-3 text-xs text-muted">Today's Balance</div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <div className="text-muted">Produced</div>
                        <div className="text-lg font-bold text-success">42.3 kWh</div>
                      </div>
                      <div>
                        <div className="text-muted">Consumed</div>
                        <div className="text-lg font-bold text-primary">28.5 kWh</div>
                      </div>
                    </div>
                    <div className="mt-2 border-t border-border pt-2">
                      <div className="text-muted">Net Export</div>
                      <div className="text-lg font-bold text-success">+13.8 kWh</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="mb-1 text-xs text-muted">Peak Hours (2-8pm)</div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div className="h-2 w-3/4 rounded-full bg-accent"></div>
                      </div>
                      <div className="mt-1 text-xs font-semibold">75% self-powered</div>
                    </div>
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="mb-1 text-xs text-muted">Off-Peak Hours</div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div className="h-2 w-full rounded-full bg-success"></div>
                      </div>
                      <div className="mt-1 text-xs font-semibold">100% self-powered</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cost & Savings Tracking */}
          <div className="mb-20">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="order-2 lg:order-1 flex justify-center">
                <div className="h-96 w-64 rounded-3xl border-8 border-gray-800 bg-gradient-to-br from-success to-primary p-6 shadow-2xl">
                  <div className="mb-4 text-center text-sm font-semibold text-white">
                    Savings Dashboard
                  </div>
                  <div className="mb-4 rounded-lg bg-white/90 p-4 text-center">
                    <div className="text-xs text-muted">Total Savings</div>
                    <div className="text-3xl font-bold text-success">$12,847</div>
                    <div className="mt-1 text-xs text-muted">Since installation</div>
                  </div>
                  <div className="space-y-2">
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted">This Month</span>
                        <span className="font-semibold text-success">+$187</span>
                      </div>
                    </div>
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted">Projected Annual</span>
                        <span className="font-semibold text-success">+$2,244</span>
                      </div>
                    </div>
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted">ROI Progress</span>
                        <span className="font-semibold text-primary">34%</span>
                      </div>
                      <div className="mt-2 h-2 w-full rounded-full bg-gray-200">
                        <div className="h-2 w-1/3 rounded-full bg-primary"></div>
                      </div>
                    </div>
                    <div className="rounded-lg bg-white/90 p-3">
                      <div className="text-xs text-muted">Break-even estimate</div>
                      <div className="text-sm font-semibold text-foreground">
                        4.2 years remaining
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="mb-6 text-4xl font-bold text-foreground">
                  <span className="text-gradient">Cost & Savings Tracking</span>
                </h2>
                <p className="mb-6 text-lg text-muted">
                  Monitor your financial benefits and track your return on
                  investment with detailed cost analysis.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Real-Time Savings:</strong> Calculate exact dollar
                      savings based on current utility rates
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>ROI Dashboard:</strong> Track progress toward
                      breaking even on your investment
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Projection Models:</strong> View projected lifetime
                      savings and payback timeline
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Environmental Impact:</strong> Track carbon offset
                      and environmental equivalents
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Smart Notifications */}
          <div className="mb-12">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="mb-6 text-4xl font-bold text-foreground">
                  <span className="text-gradient">Smart Notifications</span>
                </h2>
                <p className="mb-6 text-lg text-muted">
                  Stay informed with intelligent alerts that help you maximize
                  performance and savings.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Performance Alerts:</strong> Get notified if system
                      output drops below expected levels
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Maintenance Reminders:</strong> Receive timely
                      notifications for system checkups and cleaning
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Weather Warnings:</strong> Advance notice of severe
                      weather that may affect production
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="mt-1 h-6 w-6 flex-shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground">
                      <strong>Milestone Celebrations:</strong> Track and celebrate
                      energy production and savings milestones
                    </span>
                  </li>
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="h-96 w-64 rounded-3xl border-8 border-gray-800 bg-gradient-to-br from-secondary to-primary-dark p-6 shadow-2xl">
                  <div className="mb-4 text-center text-sm font-semibold text-white">
                    Notifications
                  </div>
                  <div className="space-y-3">
                    <div className="rounded-lg border-l-4 border-success bg-white/90 p-3">
                      <div className="mb-1 flex items-center gap-2">
                        <svg
                          className="h-4 w-4 text-success"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-xs font-semibold text-success">
                          Milestone Reached
                        </span>
                      </div>
                      <div className="text-xs text-foreground">
                        You've produced 15,000 kWh! That's like planting 750 trees.
                      </div>
                      <div className="mt-1 text-xs text-muted">2 hours ago</div>
                    </div>

                    <div className="rounded-lg border-l-4 border-primary bg-white/90 p-3">
                      <div className="mb-1 flex items-center gap-2">
                        <svg
                          className="h-4 w-4 text-primary"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                        </svg>
                        <span className="text-xs font-semibold text-primary">
                          Performance Update
                        </span>
                      </div>
                      <div className="text-xs text-foreground">
                        Your system is performing 12% above forecast this month!
                      </div>
                      <div className="mt-1 text-xs text-muted">Yesterday</div>
                    </div>

                    <div className="rounded-lg border-l-4 border-accent bg-white/90 p-3">
                      <div className="mb-1 flex items-center gap-2">
                        <svg
                          className="h-4 w-4 text-accent"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-xs font-semibold text-accent">
                          Maintenance Reminder
                        </span>
                      </div>
                      <div className="text-xs text-foreground">
                        Schedule your annual system inspection
                      </div>
                      <div className="mt-1 text-xs text-muted">3 days ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="bg-muted-bg py-20 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-4xl font-bold text-foreground">
            Download the Quad App
          </h2>
          <p className="mb-12 text-xl text-muted">
            Take control of your energy. Available for iOS and Android devices.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button className="inline-flex items-center justify-center gap-3 rounded-lg border-2 border-foreground bg-foreground px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-transparent hover:text-foreground">
              <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left">
                <div className="text-xs">Download on the</div>
                <div className="text-lg font-bold">App Store</div>
              </div>
            </button>
            <button className="inline-flex items-center justify-center gap-3 rounded-lg border-2 border-foreground bg-foreground px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-transparent hover:text-foreground">
              <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              <div className="text-left">
                <div className="text-xs">Get it on</div>
                <div className="text-lg font-bold">Google Play</div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary to-primary-light py-20 px-6 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-4xl font-bold">
            Ready to Transform Your Energy Experience?
          </h2>
          <p className="mb-8 text-xl text-gray-100">
            Get started with the Quad+ system and take advantage of the most
            advanced energy monitoring app available.
          </p>
          <Link
            href="/get-quote"
            className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-lg font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg"
          >
            Get Your Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
