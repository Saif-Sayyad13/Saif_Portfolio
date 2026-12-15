'use client';

import { ExternalLink, Link, Mail, MapPin, Phone, Download } from 'lucide-react';
import { useMode } from '@/lib/mode-context';
import { MODES } from '@/lib/mode-config';
import { profile } from '@/data/profile';

interface ContactItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}

export function ContactCard() {
  const { config } = useMode();
  const resumeUrl = MODES[config.id].resume;

  const items: ContactItem[] = [
    {
      icon: <Mail size={14} className="-mt-0.5" />,
      label: 'Email',
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}?subject=Hiring%20Saif`,
    },
    {
      icon: <Phone size={14} className="-mt-0.5" />,
      label: 'Phone',
      value: profile.contact.phone,
    },
    {
      icon: <MapPin size={14} className="-mt-0.5" />,
      label: 'Location',
      value: profile.contact.location,
    },
    {
      icon: <ExternalLink size={14} className="-mt-0.5" />,
      label: 'LinkedIn',
      value: profile.contact.linkedin,
      href: profile.contact.linkedin,
    },
    {
      icon: <Link size={14} className="-mt-0.5" />,
      label: 'GitHub',
      value: profile.contact.github,
      href: profile.contact.github,
    },
  ];

  return (
    <section className="surface p-6 shadow" aria-labelledby="contact-card-heading">
      <h2
        id="contact-card-heading"
        className="text-xs font-mono text-40 uppercase tracking-widest mb-4"
      >
        contact
      </h2>
      <div className="space-y-3">
        {items.map((item) => {
          const isLinked = !!item.href;
          return (
            <div key={item.label} className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-mono text-40 uppercase tracking-wider">
                  {item.label}
                </p>
                {isLinked ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener"
                    className="text-92 text-sm font-mono hover:text-92 transition underline underline-offset-4"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-92 text-sm font-mono break-all">{item.value}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <a
        href={resumeUrl}
        className="mt-4 block rounded border border-white/10 bg-white/6 px-5 py-2.5 text-base font-mono text-92 text-center hover:bg-white/10 transition"
      >
        <Download size={16} className="mr-2 -mt-0.5" />
        Download Resume ({config.label})
      </a>
      <p className="mt-5 text-[10px] font-mono text-40 text-center">
        {profile.statusBadge}
      </p>
    </section>
  );
}
