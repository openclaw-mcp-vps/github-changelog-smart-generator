export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase">
          Developer Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          AI-powered changelog{" "}
          <span className="text-[#58a6ff]">from git commits</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your GitHub repos, let AI analyze commits and PRs, and get
          beautiful customer-facing changelogs — categorized, prioritized, and
          ready to publish.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">
          Cancel anytime. No credit card required to try.
        </p>

        {/* Feature highlights */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            {
              icon: "🔗",
              title: "GitHub OAuth",
              desc: "Connect any repo in seconds with secure OAuth.",
            },
            {
              icon: "🤖",
              title: "AI Categorization",
              desc: "Features, fixes, and breaking changes detected automatically.",
            },
            {
              icon: "📋",
              title: "Export & Publish",
              desc: "Copy Markdown, export JSON, or embed in your docs.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-[#161b22] border border-[#30363d] rounded-xl p-5"
            >
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">
          Simple Pricing
        </h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">
            Pro
          </p>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited repositories",
              "AI-generated changelogs",
              "Features / fixes / breaking changes",
              "Markdown & JSON export",
              "GitHub OAuth integration",
              "Priority support",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the AI generate changelogs?",
              a: "We analyze your commit messages, PR titles, and descriptions using large language models to extract meaningful changes and group them into features, bug fixes, and breaking changes — then rewrite them in plain English for your customers.",
            },
            {
              q: "Which GitHub plans are supported?",
              a: "All GitHub plans work, including free, Team, and Enterprise. We use GitHub OAuth so you only grant access to the repos you choose.",
            },
            {
              q: "Can I edit the generated changelog before publishing?",
              a: "Yes. Every generated changelog is fully editable. You can tweak wording, reorder entries, remove items, and then export or copy the final result.",
            },
          ].map((item) => (
            <div
              key={item.q}
              className="bg-[#161b22] border border-[#30363d] rounded-xl p-6"
            >
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Changelog AI. All rights reserved.
      </footer>
    </main>
  );
}
