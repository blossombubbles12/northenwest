"use client";

import { useState } from "react";

interface SeoSettings {
  defaultTitle: string;
  defaultDescription: string;
  ogImage: string;
  twitterImage: string;
  googleVerification: string;
  enableSitemap: boolean;
  enableRobots: boolean;
  googleAnalyticsId: string;
}

export default function SeoDashboard() {
  const [settings, setSettings] = useState<SeoSettings>({
    defaultTitle: "Northwest Capital | Private Capital & Financial Services",
    defaultDescription:
      "Premier private capital and financial services firm providing strategic lending, investment advisory, and wealth management solutions.",
    ogImage: "/og-image.png",
    twitterImage: "/twitter-image.png",
    googleVerification: "",
    enableSitemap: true,
    enableRobots: true,
    googleAnalyticsId: "",
  });

  const [saved, setSaved] = useState(false);

  const update = (key: keyof SeoSettings, value: string | boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="mb-12">
          <h1 className="text-4xl font-heading font-bold text-[#1B4332] mb-3">
            SEO Dashboard
          </h1>
          <p className="text-[#1B4332]/60 text-base">
            Manage site-wide search engine optimization settings.
          </p>
        </div>

        <div className="space-y-10">
          <Section title="Meta Defaults">
            <Field label="Default Page Title" value={settings.defaultTitle} onChange={(v) => update("defaultTitle", v)} />
            <Field label="Default Meta Description" value={settings.defaultDescription} onChange={(v) => update("defaultDescription", v)} type="textarea" />
          </Section>

          <Section title="Social Sharing">
            <Field label="Open Graph Image URL" value={settings.ogImage} onChange={(v) => update("ogImage", v)} />
            <Field label="Twitter Card Image URL" value={settings.twitterImage} onChange={(v) => update("twitterImage", v)} />
          </Section>

          <Section title="Search Console">
            <Field label="Google Site Verification Code" value={settings.googleVerification} onChange={(v) => update("googleVerification", v)} />
            <Field label="Google Analytics ID" value={settings.googleAnalyticsId} onChange={(v) => update("googleAnalyticsId", v)} placeholder="G-XXXXXXXXXX" />
          </Section>

          <Section title="Indexing">
            <ToggleField label="Enable XML Sitemap" checked={settings.enableSitemap} onChange={(v) => update("enableSitemap", v)} />
            <ToggleField label="Enable robots.txt" checked={settings.enableRobots} onChange={(v) => update("enableRobots", v)} />
          </Section>

          <div className="flex items-center gap-4">
            <button
              onClick={handleSave}
              className="bg-[#C9A227] text-[#1B4332] px-10 py-4 font-heading font-semibold tracking-wide hover:bg-[#D4B44A] transition-all duration-300 shadow-lg shadow-[#C9A227]/20"
            >
              {saved ? "Saved!" : "Save Settings"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white p-8 border border-[#C9A227]/10 shadow-sm">
      <h3 className="text-lg font-heading font-bold text-[#1B4332] mb-6 pb-3 border-b border-[#C9A227]/10">
        {title}
      </h3>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#1B4332] mb-2 uppercase tracking-wider">
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          placeholder={placeholder}
          className="w-full border border-[#1B4332]/15 p-4 text-[#1B4332] bg-[#F8F5F0] focus:border-[#C9A227] focus:outline-none transition-colors resize-none"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full border border-[#1B4332]/15 p-4 text-[#1B4332] bg-[#F8F5F0] focus:border-[#C9A227] focus:outline-none transition-colors"
        />
      )}
    </div>
  );
}

function ToggleField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-semibold text-[#1B4332] uppercase tracking-wider">
        {label}
      </span>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
          checked ? "bg-[#C9A227]" : "bg-[#1B4332]/15"
        }`}
        role="switch"
        aria-checked={checked}
      >
        <span
          className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${
            checked ? "translate-x-7" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}
