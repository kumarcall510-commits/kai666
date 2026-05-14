export default function AIToolsHub() {
  const tools = [
    {
      title: "AI Prompt Generator",
      desc: "Generate cinematic prompts for Midjourney, Kling, Runway, and GPT.",
      tag: "High SEO",
    },
    {
      title: "AI Script Generator",
      desc: "Create short-video scripts, hooks, and storytelling structures.",
      tag: "Creator Tool",
    },
    {
      title: "AI Name Generator",
      desc: "Generate fantasy names, brand names, and character identities.",
      tag: "Viral",
    },
    {
      title: "Image Compression",
      desc: "Compress images instantly while maintaining high quality.",
      tag: "Utility",
    },
    {
      title: "AI Logo Generator",
      desc: "Create modern logos and fantasy emblems using AI prompts.",
      tag: "Business",
    },
    {
      title: "Video Hook Generator",
      desc: "Generate high-retention hooks for TikTok, Shorts, and Reels.",
      tag: "Marketing",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-orange-500/10" />

        <div className="relative max-w-7xl mx-auto px-6 py-28">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 text-sm text-yellow-300">
              AI Traffic + SEO + AdSense Monetization
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
              Build AI Tool Websites
              <span className="block text-yellow-400">That Make Money</span>
            </h1>

            <p className="text-lg text-zinc-300 leading-relaxed max-w-2xl">
              Create SEO-driven AI utility tools that attract search traffic,
              increase user retention, and monetize through ads, premium
              prompts, and subscriptions.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-7 py-4 rounded-2xl bg-yellow-400 text-black font-semibold hover:scale-105 transition-transform">
                Launch Platform
              </button>

              <button className="px-7 py-4 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 transition-colors">
                View Demo Tools
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          ["100K+", "Monthly Searches"],
          ["6", "Built-in Tools"],
          ["SEO", "Optimized Structure"],
          ["AdSense", "Ready"],
        ].map(([num, label]) => (
          <div
            key={label}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
          >
            <div className="text-3xl font-black text-yellow-400">{num}</div>
            <div className="mt-2 text-zinc-400">{label}</div>
          </div>
        ))}
      </section>

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10 gap-6 flex-wrap">
          <div>
            <div className="text-yellow-400 uppercase tracking-widest text-sm mb-3">
              AI Utility Ecosystem
            </div>

            <h2 className="text-4xl font-black">Traffic-Generating AI Tools</h2>
          </div>

          <div className="text-zinc-400 max-w-xl">
            Every tool is designed to rank on Google, increase session time,
            and maximize ad impressions.
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <div
              key={tool.title}
              className="group rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-7 hover:border-yellow-400/40 transition-all hover:-translate-y-1"
            >
              <div className="inline-flex rounded-full bg-yellow-500/10 border border-yellow-500/20 px-3 py-1 text-xs text-yellow-300 mb-5">
                {tool.tag}
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-yellow-300 transition-colors">
                {tool.title}
              </h3>

              <p className="text-zinc-400 leading-relaxed">
                {tool.desc}
              </p>

              <button className="mt-7 w-full rounded-2xl border border-white/10 bg-white/5 py-3 hover:bg-yellow-400 hover:text-black transition-all font-medium">
                Open Tool
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Strategy */}
      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="text-yellow-400 uppercase tracking-widest text-sm mb-3">
              SEO Strategy
            </div>

            <h2 className="text-4xl font-black leading-tight mb-6">
              Rank AI Keywords
              <span className="block text-yellow-400">And Monetize Traffic</span>
            </h2>

            <p className="text-zinc-400 leading-relaxed text-lg">
              Build hundreds of SEO pages using AI-generated content,
              prompt libraries, tutorials, and utility tools.
            </p>
          </div>

          <div className="grid gap-5">
            {[
              "AI prompt keywords",
              "AI image generator searches",
              "Fantasy name SEO pages",
              "Short-video creator traffic",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-black/40 p-6"
              >
                <div className="font-semibold text-lg">{item}</div>
                <div className="text-zinc-400 mt-2">
                  Long-tail traffic optimized for search engines.
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monetization */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="text-yellow-400 uppercase tracking-widest text-sm mb-4">
            Monetization System
          </div>

          <h2 className="text-5xl font-black leading-tight">
            Ads + Premium Tools + Digital Products
          </h2>

          <p className="mt-6 text-zinc-400 text-lg leading-relaxed">
            Monetize through Google AdSense, affiliate products, paid prompt
            packs, memberships, and AI automation services.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            ["AdSense", "Display ads on high-traffic pages."],
            ["Premium Prompts", "Sell downloadable AI prompt packs."],
            ["Membership", "Offer advanced creator tools and templates."],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <h3 className="text-2xl font-bold mb-3 text-yellow-300">
                {title}
              </h3>
              <p className="text-zinc-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 text-center text-zinc-500">
        AI Tools Platform • SEO Traffic • Ad Monetization
      </footer>
    </div>
  );
}
