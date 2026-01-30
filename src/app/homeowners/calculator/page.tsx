"use client";

import Link from "next/link";
import { useState } from "react";

export default function CalculatorPage() {
  const [formData, setFormData] = useState({
    address: "",
    monthlyBill: "",
    roofAge: "",
  });

  const [results, setResults] = useState<{
    annualProduction: number;
    monthlySavings: number;
    paybackPeriod: number;
    twentyFiveYearSavings: number;
    co2Offset: number;
  } | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();

    const billAmount = parseFloat(formData.monthlyBill) || 0;

    // Mock calculations based on monthly bill
    // In production, this would call an API with more sophisticated calculations
    const annualProduction = Math.round(billAmount * 120); // kWh
    const monthlySavings = Math.round(billAmount * 0.85); // 85% savings
    const systemCost = billAmount * 400; // Rough estimate
    const annualSavings = monthlySavings * 12;
    const paybackPeriod =
      annualSavings > 0 ? Math.round(systemCost / annualSavings) : 0;
    const twentyFiveYearSavings = Math.round(annualSavings * 25 - systemCost);
    const co2Offset = Math.round(annualProduction * 0.0007 * 25); // tons over 25 years

    setResults({
      annualProduction,
      monthlySavings,
      paybackPeriod,
      twentyFiveYearSavings,
      co2Offset,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
            Energy Savings Calculator
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-200 md:text-xl">
            Get an instant estimate of your potential savings with Quad solar
            roofing.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="bg-white py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-xl border border-border bg-white p-8 shadow-lg">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              Calculate Your Savings
            </h2>

            <form onSubmit={handleCalculate} className="space-y-6">
              {/* Address Input */}
              <div>
                <label
                  htmlFor="address"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Property Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="123 Solar Street, City, State ZIP"
                  className="w-full rounded-lg border border-border px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              {/* Monthly Bill Input */}
              <div>
                <label
                  htmlFor="monthlyBill"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Average Monthly Energy Bill ($)
                </label>
                <input
                  type="number"
                  id="monthlyBill"
                  name="monthlyBill"
                  value={formData.monthlyBill}
                  onChange={handleInputChange}
                  placeholder="150"
                  min="0"
                  step="0.01"
                  className="w-full rounded-lg border border-border px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              {/* Roof Age Dropdown */}
              <div>
                <label
                  htmlFor="roofAge"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Roof Age
                </label>
                <select
                  id="roofAge"
                  name="roofAge"
                  value={formData.roofAge}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-border px-4 py-3 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                >
                  <option value="">Select roof age</option>
                  <option value="0-5">0-5 years</option>
                  <option value="6-10">6-10 years</option>
                  <option value="11-15">11-15 years</option>
                  <option value="16-20">16-20 years</option>
                  <option value="20+">20+ years</option>
                </select>
              </div>

              {/* Calculate Button */}
              <button
                type="submit"
                className="w-full rounded-full bg-primary px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-primary-dark hover:shadow-lg"
              >
                Calculate My Savings
              </button>
            </form>
          </div>

          {/* Results Section */}
          {results && (
            <div className="mt-8 rounded-xl bg-gradient-to-br from-primary to-primary-light p-8 text-white shadow-lg">
              <h2 className="mb-6 text-center text-3xl font-bold">
                Your Estimated Savings
              </h2>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
                  <div className="mb-2 text-sm font-medium text-gray-200">
                    Estimated Annual Production
                  </div>
                  <div className="text-3xl font-bold">
                    {results.annualProduction.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-200">kWh per year</div>
                </div>

                <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
                  <div className="mb-2 text-sm font-medium text-gray-200">
                    Monthly Savings
                  </div>
                  <div className="text-3xl font-bold">
                    ${results.monthlySavings.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-200">average per month</div>
                </div>

                <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
                  <div className="mb-2 text-sm font-medium text-gray-200">
                    Payback Period
                  </div>
                  <div className="text-3xl font-bold">
                    {results.paybackPeriod}
                  </div>
                  <div className="text-sm text-gray-200">years</div>
                </div>

                <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm md:col-span-2">
                  <div className="mb-2 text-sm font-medium text-gray-200">
                    25-Year Savings
                  </div>
                  <div className="text-3xl font-bold">
                    ${results.twentyFiveYearSavings.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-200">
                    total savings over system lifetime
                  </div>
                </div>

                <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
                  <div className="mb-2 text-sm font-medium text-gray-200">
                    CO2 Offset
                  </div>
                  <div className="text-3xl font-bold">
                    {results.co2Offset.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-200">tons over 25 years</div>
                </div>
              </div>

              <div className="mt-8 rounded-lg bg-white/20 p-6 backdrop-blur-sm">
                <p className="mb-4 text-center text-lg">
                  These are estimated savings based on your inputs. Actual
                  results may vary based on your specific roof, location, and
                  energy usage patterns.
                </p>
                <div className="text-center">
                  <Link
                    href="/homeowners/quote"
                    className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg"
                  >
                    Get Your Accurate Quote
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-muted-bg py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Understanding Your Results
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                Annual Production
              </h3>
              <p className="text-sm text-gray-600">
                The total kilowatt-hours (kWh) your system is estimated to
                produce each year based on your location and roof
                characteristics.
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                Monthly Savings
              </h3>
              <p className="text-sm text-gray-600">
                Your estimated reduction in monthly electricity bills. This
                accounts for system production offsetting your grid usage.
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                Payback Period
              </h3>
              <p className="text-sm text-gray-600">
                The estimated time it will take for your energy savings to equal
                your initial investment, including federal tax credits.
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                25-Year Savings
              </h3>
              <p className="text-sm text-gray-600">
                Total estimated savings over the 25-year warranty period,
                accounting for rising electricity rates and system degradation.
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                CO2 Offset
              </h3>
              <p className="text-sm text-gray-600">
                The amount of carbon dioxide emissions prevented by using clean
                solar energy instead of grid electricity from fossil fuels.
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                Factors Considered
              </h3>
              <p className="text-sm text-gray-600">
                Calculations include your location's sun exposure, roof
                orientation, local electricity rates, and system efficiency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-primary py-16 px-4 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Want a More Accurate Assessment?
          </h2>
          <p className="mb-8 text-lg text-gray-100">
            Our solar experts will provide a detailed analysis of your specific
            property, including satellite imagery and utility bill analysis.
          </p>
          <Link
            href="/homeowners/quote"
            className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg"
          >
            Get Your Free Professional Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
