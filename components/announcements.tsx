"use client"

import Image from "@/components/cdn-image"
import { Briefcase, CheckCircle2, Mail, MapPin, Megaphone, Send, Wallet } from "lucide-react"
import { announcements } from "@/lib/announcements"
import { useLanguage } from "@/components/language-provider"

const sectionBadge =
  "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-900/50 text-[#9E7B1C] dark:text-[#DFB75C] text-xs font-bold uppercase tracking-wider mb-3"

const contactButton =
  "inline-flex items-center gap-2 px-5 py-3 rounded-full font-serif text-sm font-bold transition-all duration-300 hover:-translate-y-0.5"

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.89 6.99c0 5.45-4.44 9.88-9.89 9.88zM20.5 3.49A11.8 11.8 0 0012.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 005.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.45-8.42z" />
    </svg>
  )
}

export default function Announcements() {
  const { t } = useLanguage()
  const items = announcements.filter((a) => a.active)

  if (items.length === 0) return null

  return (
    <section id="announcements" className="py-24 container mx-auto px-4 max-w-6xl">
      <div className="max-w-3xl mx-auto text-center mb-14" data-aos="fade-up">
        <div className={sectionBadge}>
          <Megaphone className="w-3.5 h-3.5" />
          <span>{t("ann.badge")}</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A1E3F] dark:text-white tracking-tight">
          {t("ann.title")}
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">{t("ann.desc")}</p>
      </div>

      <div className="space-y-10">
        {items.map((a) => (
          <article
            key={a.id}
            data-aos="fade-up"
            className="grid lg:grid-cols-[minmax(0,420px)_1fr] rounded-3xl overflow-hidden bg-white dark:bg-[#0D2245] border border-slate-200/80 dark:border-slate-800 shadow-xl"
          >
            <a
              href={a.image}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("ann.viewFlyer")}: ${t(`ann.${a.id}.title`)}`}
              className="block bg-slate-100 dark:bg-[#0A1C38]"
            >
              {/* Whole flyer is always visible: natural ratio, pinned to the top of its column. */}
              <Image
                src={a.image}
                alt={t(`ann.${a.id}.title`)}
                width={896}
                height={1188}
                sizes="(min-width: 1024px) 420px, 100vw"
                className="w-full h-auto lg:sticky lg:top-24"
              />
            </a>

            <div className="p-6 sm:p-10 flex flex-col">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DFB75C] text-[#071326] text-xs font-bold uppercase tracking-wider">
                  <Briefcase className="w-3.5 h-3.5" />
                  {t(`ann.type.${a.type}`)}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t(`ann.${a.id}.company`)}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0A1E3F] dark:text-white leading-tight">
                {t(`ann.${a.id}.title`)}
              </h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{t(`ann.${a.id}.summary`)}</p>

              <h4 className="mt-6 mb-3 font-serif text-sm font-bold uppercase tracking-wider text-[#9E7B1C] dark:text-[#DFB75C]">
                {t("ann.qualifications")}
              </h4>
              <ul className="space-y-2">
                {Array.from({ length: a.qualifications }, (_, i) => i + 1).map((n) => (
                  <li key={n} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0 text-[#C59B27] dark:text-[#DFB75C]" />
                    <span>{t(`ann.${a.id}.q${n}`)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/50">
                  <Wallet className="w-5 h-5 mt-0.5 flex-shrink-0 text-[#C59B27] dark:text-[#DFB75C]" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#9E7B1C] dark:text-[#DFB75C]">
                      {t("ann.compensation")}
                    </span>
                    <span className="text-sm text-slate-700 dark:text-slate-200">{t(`ann.${a.id}.compensation`)}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-slate-800">
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-[#C59B27] dark:text-[#DFB75C]" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#9E7B1C] dark:text-[#DFB75C]">
                      {t("ann.location")}
                    </span>
                    <span className="text-sm text-slate-700 dark:text-slate-200">{t(`ann.${a.id}.location`)}</span>
                  </div>
                </div>
              </div>

              {a.contact ? (
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <p className="font-serif text-base font-bold text-[#0A1E3F] dark:text-white">{t("ann.apply")}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{t("ann.applyHint")}</p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`mailto:${a.contact.email}?subject=${encodeURIComponent(t(`ann.${a.id}.title`))}`}
                      className={`${contactButton} text-[#071326] bg-[#DFB75C] hover:bg-[#C59B27] shadow-[0_4px_14px_0_rgba(223,183,92,0.39)]`}
                    >
                      <Mail className="w-4 h-4" />
                      <span>{a.contact.email}</span>
                    </a>
                    <a
                      href={`https://t.me/${a.contact.telegram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${contactButton} text-[#DFB75C] border-2 border-[#DFB75C] hover:bg-[#DFB75C] hover:text-[#071326]`}
                    >
                      <Send className="w-4 h-4" />
                      <span>@{a.contact.telegram}</span>
                    </a>
                    <a
                      href={`https://wa.me/${a.contact.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${contactButton} text-[#DFB75C] border-2 border-[#DFB75C] hover:bg-[#DFB75C] hover:text-[#071326]`}
                    >
                      <WhatsAppIcon />
                      <span>{a.contact.whatsappLabel}</span>
                    </a>
                  </div>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
