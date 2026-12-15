'use client';

import { useState } from 'react';
import { ExternalLink, Link, Mail, MapPin, Phone, Download, Copy, Check } from 'lucide-react';
import { useMode } from '@/lib/mode-context';
import { MODES } from '@/lib/mode-config';
import { profile } from '@/data/profile';

interface ContactItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  copyable?: boolean;
}

export function ContactCard() {
  const { config } = useMode();
  const resumeUrl = MODES[config.id].resume;
  const [copied, setCopied] = useState<string | null>(null);

  const items: ContactItem[] = [
    {
      icon: <Mail size={14} className="-mt-0.5 text-[#E4E4E7]" />,
      label: 'Email',
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}?subject=Hiring%20Saif`,
      copyable: true,
    },
    {
      icon: <Phone size={14} className="-mt-0.5 text-[#E4E4E7]" />,
      label: 'Phone',
      value: profile.contact.phone,
      copyable: true,
    },
    {
      icon: <MapPin size={14} className="-mt-0.5 text-[#E4E4E7]" />,
      label: 'Location',
      value: profile.contact.location,
    },
    {
      icon: <ExternalLink size={14} className="-mt-0.5 text-[#E4E4E7]" />,
      label: 'LinkedIn',
      value: profile.contact.linkedin,
      href: profile.contact.linkedin,
    },
    {
      icon: <Link size={14} className="-mt-0.5 text-[#E4E4E7]" />,
      label: 'GitHub',
      value: profile.contact.github,
      href: profile.contact.github,
    },
  ];

  const handleCopy = async (value: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(value);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section className="bg-[#111114] border border-white/15 rounded-xl p-6 shadow" aria-labelledby="contact-card-heading">
      <h2
        id="contact-card-heading"
        className="text-xs font-mono text-[#FAFAFA] uppercase tracking-widest mb-4"
      >
        contact
      </h2>
      <div className="space-y-3">
        {items.map((item) => {
          const isLinked = !!item.href;
          const isCopying = copied === item.value;
          return (
            <div key={item.label} className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-wider">
                  {item.label}
                </p>
                {item.copyable ? (
                  <button
                    onClick={() => handleCopy(item.value)}
                    title={isCopying ? 'Copied!' : `Copy ${item.value}`}
                    className="flex items-center gap-2 rounded border border-white/15 bg-[#141418] px-3 py-1.5 text-[#E4E4E7] text-[11px] font-mono break-all hover:bg-white/5 hover:text-[#FAFAFA] transition"
                  >
                    {isCopying ? (
                      <>
                        <Check size={13} strokeWidth={2.5} />
                        <span className="text-[#3DDC97]">Copied ✓</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} strokeWidth={2.5} />
                        <span>{item.value}</span>
                      </>
                    )}
                  </button>
                ) : isLinked ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener"
                    className="text-[#E4E4E7] text-sm font-mono hover:text-[#FAFAFA] transition underline underline-offset-4"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-[#E4E4E7] text-sm font-mono break-all">{item.value}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <a
        href={resumeUrl}
        className="mt-4 block btn-primary text-center"
      >
        <Download size={16} className="mr-2 -mt-0.5" />
        Download Resume ({config.label})
      </a>
      <p className="mt-5 text-[10px] font-mono text-[#A1A1AA] text-center">
        {profile.statusBadge}
      </p>
    </section>
  );
}
