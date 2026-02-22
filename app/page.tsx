'use client';
import { useState } from 'react';

const THEMES = {
  blue:   { name: '🔵 Ocean',    gradient: 'from-blue-600 to-cyan-500',    button: 'bg-blue-600 hover:bg-blue-700',    accent: 'bg-blue-950', ring: 'ring-blue-500', text: 'text-blue-400', border: 'border-blue-800' },
  purple: { name: '🟣 Galaxy',   gradient: 'from-violet-600 to-purple-500', button: 'bg-violet-600 hover:bg-violet-700', accent: 'bg-violet-950', ring: 'ring-violet-500', text: 'text-violet-400', border: 'border-violet-800' },
  green:  { name: '🟢 Matrix',   gradient: 'from-emerald-500 to-teal-500',  button: 'bg-emerald-600 hover:bg-emerald-700', accent: 'bg-emerald-950', ring: 'ring-emerald-500', text: 'text-emerald-400', border: 'border-emerald-800' },
  orange: { name: '🟠 Ember',    gradient: 'from-orange-500 to-red-500',    button: 'bg-orange-500 hover:bg-orange-600', accent: 'bg-orange-950', ring: 'ring-orange-500', text: 'text-orange-400', border: 'border-orange-800' },
  rose:   { name: '🌸 Aurora',   gradient: 'from-rose-500 to-pink-600',     button: 'bg-rose-500 hover:bg-rose-600',    accent: 'bg-rose-950', ring: 'ring-rose-500', text: 'text-rose-400', border: 'border-rose-800' },
};

const FONTS = {
  inter:   { name: 'Inter',     class: 'font-sans' },
  mono:    { name: 'Mono',      class: 'font-mono' },
  serif:   { name: 'Serif',     class: 'font-serif' },
};

const LAYOUTS = {
  rich:    { name: '✦ Feature Rich', description: 'All sections including FAQ & testimonials' },
  minimal: { name: '◻ Minimal',      description: 'Hero + Features + CTA only' },
};

interface Feature { icon: string; title: string; description: string; }
interface LandingData {
  headline: string; subheadline: string; heroDescription: string;
  features: Feature[];
  testimonial: { quote: string; author: string; role: string; };
  faq: { question: string; answer: string; }[];
  ctaSection: { headline: string; buttonText: string; };
  stats: { value: string; label: string; }[];
}

interface Config {
  theme: keyof typeof THEMES;
  font: keyof typeof FONTS;
  layout: keyof typeof LAYOUTS;
  darkMode: boolean;
}

export default function Home() {
  const [form, setForm] = useState({ productName: '', targetAudience: '', features: '', cta: 'Get Started Free', industry: '' });
  const [config, setConfig] = useState<Config>({ theme: 'blue', font: 'inter', layout: 'rich', darkMode: true });
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<LandingData | null>(null);
  const [error, setError] = useState('');

  const t = THEMES[config.theme];
  const f = FONTS[config.font];

  const handleGenerate = async () => {
    if (!form.productName || !form.targetAudience || !form.features) { setError('Please fill in all required fields'); return; }
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const json = await res.json();
      setData(json);
    } catch { setError('Something went wrong. Please try again.'); }
    setLoading(false);
  };

  const handleExport = () => {
    if (!data) return;
    const html = generateHTML(data, config);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${form.productName.replace(/\s+/g, '-').toLowerCase()}-landing.html`;
    a.click(); URL.revokeObjectURL(url);
  };

  const bg = config.darkMode ? 'bg-gray-950 text-white' : 'bg-white text-gray-900';
  const cardBg = config.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-gray-50 border-gray-200';
  const inputBg = config.darkMode ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400';
  const labelColor = config.darkMode ? 'text-gray-300' : 'text-gray-700';
  const mutedText = config.darkMode ? 'text-gray-400' : 'text-gray-500';

  return (
    <main className={`min-h-screen ${bg} ${f.class} transition-colors duration-300`}>
      {/* Builder Panel */}
      <div className={`border-b ${config.darkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className={`text-2xl font-bold ${config.darkMode ? 'text-white' : 'text-gray-900'}`}>🚀 AI Landing Page Generator</h1>
              <p className={mutedText + ' text-sm mt-1'}>Powered by Claude AI · Describe your product, get a full landing page</p>
            </div>
            <button onClick={() => setConfig(c => ({ ...c, darkMode: !c.darkMode }))}
              className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${config.darkMode ? 'border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-gray-300 text-gray-600 hover:bg-gray-100'}`}>
              {config.darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Form */}
            <div className="lg:col-span-2 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium ${labelColor} mb-1`}>Product Name *</label>
                  <input className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 ${t.ring} ${inputBg}`} placeholder="e.g. TaskFlow AI" value={form.productName} onChange={e => setForm({ ...form, productName: e.target.value })} />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${labelColor} mb-1`}>Industry</label>
                  <input className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 ${t.ring} ${inputBg}`} placeholder="e.g. SaaS, Healthcare" value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })} />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${labelColor} mb-1`}>Target Audience *</label>
                  <input className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 ${t.ring} ${inputBg}`} placeholder="e.g. Small business owners" value={form.targetAudience} onChange={e => setForm({ ...form, targetAudience: e.target.value })} />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${labelColor} mb-1`}>Call to Action</label>
                  <input className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 ${t.ring} ${inputBg}`} placeholder="e.g. Get Started Free" value={form.cta} onChange={e => setForm({ ...form, cta: e.target.value })} />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium ${labelColor} mb-1`}>Key Features *</label>
                <textarea className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 ${t.ring} ${inputBg}`} rows={3} placeholder="e.g. AI-powered automation, Real-time collaboration, Smart analytics" value={form.features} onChange={e => setForm({ ...form, features: e.target.value })} />
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
            </div>

            {/* Right: Config */}
            <div className="space-y-5">
              {/* Theme */}
              <div>
                <label className={`block text-sm font-medium ${labelColor} mb-2`}>Color Theme</label>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(THEMES).map(([key, val]) => (
                    <button key={key} onClick={() => setConfig(c => ({ ...c, theme: key as keyof typeof THEMES }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${config.theme === key ? `bg-gradient-to-r ${val.gradient} text-white border-transparent` : `${config.darkMode ? 'border-gray-700 text-gray-400 hover:border-gray-500' : 'border-gray-300 text-gray-600 hover:border-gray-400'}`}`}>
                      {val.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Font */}
              <div>
                <label className={`block text-sm font-medium ${labelColor} mb-2`}>Font Style</label>
                <div className="flex gap-2">
                  {Object.entries(FONTS).map(([key, val]) => (
                    <button key={key} onClick={() => setConfig(c => ({ ...c, font: key as keyof typeof FONTS }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${val.class} ${config.font === key ? `${t.button} text-white border-transparent` : `${config.darkMode ? 'border-gray-700 text-gray-400' : 'border-gray-300 text-gray-600'}`}`}>
                      {val.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Layout */}
              <div>
                <label className={`block text-sm font-medium ${labelColor} mb-2`}>Layout</label>
                <div className="space-y-2">
                  {Object.entries(LAYOUTS).map(([key, val]) => (
                    <button key={key} onClick={() => setConfig(c => ({ ...c, layout: key as keyof typeof LAYOUTS }))}
                      className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-all ${config.layout === key ? `${t.button} text-white border-transparent` : `${config.darkMode ? 'border-gray-700 text-gray-400' : 'border-gray-300 text-gray-600'}`}`}>
                      <div className="font-medium">{val.name}</div>
                      <div className="opacity-70">{val.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={handleGenerate} disabled={loading}
                className={`w-full ${t.button} disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-lg transition-all text-sm`}>
                {loading ? '✨ Generating...' : '✨ Generate Landing Page'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <div className="text-6xl mb-4 animate-bounce">🤖</div>
          <p className={`text-xl ${mutedText}`}>Claude is crafting your landing page...</p>
        </div>
      )}

      {/* Generated Page Preview */}
      {data && !loading && (
        <div className={`${bg}`}>
          {/* Export Bar */}
          <div className={`sticky top-0 z-10 border-b ${config.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} px-6 py-3 flex items-center justify-between`}>
            <span className={`text-sm ${mutedText}`}>✅ Landing page generated for <strong className={config.darkMode ? 'text-white' : 'text-gray-900'}>{form.productName}</strong></span>
            <button onClick={handleExport}
              className={`${t.button} text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors`}>
              ⬇️ Export as HTML
            </button>
          </div>

          <div className="max-w-5xl mx-auto px-6 py-16 space-y-20">
            {/* Hero */}
            <section className="text-center">
              <div className={`inline-block bg-gradient-to-r ${t.gradient} text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider`}>
                {form.industry || 'AI-Powered'}
              </div>
              <h2 className={`text-5xl md:text-6xl font-bold leading-tight mb-6 ${config.darkMode ? 'text-white' : 'text-gray-900'}`}>
                {data.headline}
              </h2>
              <p className={`text-xl mb-4 ${mutedText}`}>{data.subheadline}</p>
              <p className={`text-base max-w-2xl mx-auto mb-10 ${mutedText}`}>{data.heroDescription}</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <button className={`bg-gradient-to-r ${t.gradient} text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all`}>
                  {data.ctaSection.buttonText}
                </button>
                <button className={`px-8 py-4 rounded-xl text-lg border font-medium transition-colors ${config.darkMode ? 'border-gray-700 text-gray-300 hover:border-gray-500' : 'border-gray-300 text-gray-600 hover:border-gray-400'}`}>
                  See how it works →
                </button>
              </div>
            </section>

            {/* Stats */}
            {data.stats && (
              <section className={`grid grid-cols-3 gap-6 border rounded-2xl p-8 ${cardBg}`}>
                {data.stats.map((s, i) => (
                  <div key={i} className="text-center">
                    <div className={`text-3xl font-bold bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>{s.value}</div>
                    <div className={`text-sm mt-1 ${mutedText}`}>{s.label}</div>
                  </div>
                ))}
              </section>
            )}

            {/* Features */}
            <section>
              <div className="text-center mb-12">
                <h3 className={`text-3xl font-bold ${config.darkMode ? 'text-white' : 'text-gray-900'}`}>Everything you need to succeed</h3>
                <p className={`mt-3 ${mutedText}`}>Built for teams who move fast and ship faster</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.features.map((feat, i) => (
                  <div key={i} className={`border rounded-2xl p-6 hover:scale-105 transition-transform ${cardBg}`}>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center text-2xl mb-4`}>{feat.icon}</div>
                    <h4 className={`text-lg font-semibold mb-2 ${config.darkMode ? 'text-white' : 'text-gray-900'}`}>{feat.title}</h4>
                    <p className={`text-sm leading-relaxed ${mutedText}`}>{feat.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Testimonial + FAQ — only in rich layout */}
            {config.layout === 'rich' && (
              <>
                <section className={`border rounded-2xl p-10 text-center ${cardBg}`}>
                  <div className="text-4xl mb-6">⭐⭐⭐⭐⭐</div>
                  <p className={`text-xl italic max-w-2xl mx-auto mb-6 ${config.darkMode ? 'text-gray-200' : 'text-gray-700'}`}>"{data.testimonial.quote}"</p>
                  <p className={`font-semibold ${config.darkMode ? 'text-white' : 'text-gray-900'}`}>{data.testimonial.author}</p>
                  <p className={`text-sm ${mutedText}`}>{data.testimonial.role}</p>
                </section>

                <section>
                  <h3 className={`text-3xl font-bold text-center mb-10 ${config.darkMode ? 'text-white' : 'text-gray-900'}`}>Frequently Asked Questions</h3>
                  <div className="space-y-4 max-w-3xl mx-auto">
                    {data.faq.map((item, i) => (
                      <div key={i} className={`border rounded-xl p-6 ${cardBg}`}>
                        <h4 className={`font-semibold mb-2 ${config.darkMode ? 'text-white' : 'text-gray-900'}`}>{item.question}</h4>
                        <p className={`text-sm ${mutedText}`}>{item.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* Final CTA */}
            <section className={`bg-gradient-to-br ${t.gradient} rounded-2xl p-14 text-center text-white`}>
              <h3 className="text-4xl font-bold mb-4">{data.ctaSection.headline}</h3>
              <p className="opacity-80 mb-8 text-lg">Join thousands of teams already shipping faster with AI</p>
              <button className="bg-white text-gray-900 font-bold px-10 py-4 rounded-xl text-lg hover:shadow-xl hover:scale-105 transition-all">
                {data.ctaSection.buttonText}
              </button>
            </section>
          </div>
        </div>
      )}
    </main>
  );
}

function generateHTML(data: LandingData, config: Config): string {
  const t = THEMES[config.theme];
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${data.headline}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-950 text-white font-sans">
  <section class="max-w-5xl mx-auto px-6 py-24 text-center">
    <h1 class="text-6xl font-bold mb-6">${data.headline}</h1>
    <p class="text-xl text-gray-400 mb-10">${data.subheadline}</p>
    <a href="#" class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors">${data.ctaSection.buttonText}</a>
  </section>
  <section class="max-w-5xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
    ${data.features.map(f => `
    <div class="bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <div class="text-3xl mb-4">${f.icon}</div>
      <h3 class="text-lg font-semibold mb-2">${f.title}</h3>
      <p class="text-gray-400 text-sm">${f.description}</p>
    </div>`).join('')}
  </section>
  <section class="max-w-3xl mx-auto px-6 pb-24 text-center">
    <p class="text-xl italic text-gray-300 mb-4">"${data.testimonial.quote}"</p>
    <p class="font-semibold">${data.testimonial.author}</p>
    <p class="text-gray-400 text-sm">${data.testimonial.role}</p>
  </section>
</body>
</html>`;
}
