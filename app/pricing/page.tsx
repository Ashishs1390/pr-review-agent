const PLANS = [
  { name: "Hobby", price: "$0", blurb: "For personal repos", featured: false },
  { name: "Team", price: "$19", blurb: "Per seat, per month", featured: true },
  { name: "Enterprise", price: "Custom", blurb: "SSO, audit logs, SLAs", featured: false },
];

export default function PricingPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 py-24 px-6">
      <h1 className="text-3xl font-semibold">Pricing</h1>
      <div className="grid gap-6 sm:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col gap-3 rounded-xl border p-6 ${
              plan.featured ? "border-[#3b82f6]" : "border-zinc-200 dark:border-zinc-800"
            }`}
          >
            {plan.featured && (
              <span
                style={{ color: "#3b82f6", fontSize: "13px" }}
                className="font-medium uppercase tracking-wide"
              >
                Most popular
              </span>
            )}
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="text-3xl font-bold">{plan.price}</p>
            <p className="text-[13px] text-zinc-600 dark:text-zinc-400">{plan.blurb}</p>
            <button
              type="button"
              style={{ backgroundColor: "#3b82f6" }}
              className="mt-auto h-10 rounded-md font-medium text-white"
            >
              Choose {plan.name}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
