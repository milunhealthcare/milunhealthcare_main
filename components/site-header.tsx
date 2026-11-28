"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about-us" },
  { label: "Products", href: "/products" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact Us", href: "/#contact-us" },
]

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const openWhatsApp = () => {
    window.open(
      "https://wa.me/919490370472?text=Hello%20Milun%20Healthcare!",
      "_blank",
      "noopener,noreferrer",
    )
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="container mx-auto flex h-[84px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-4 lg:px-8">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
          <Image
            src="/logo.png"
            alt="Milun Healthcare Logo"
            width={56}
            height={56}
            className="size-11 rounded-full sm:size-14"
            priority
          />
          <span className="min-w-0">
            <span className="block whitespace-nowrap bg-gradient-to-r from-[#0785f9] to-[#16a765] bg-clip-text text-[17px] font-bold leading-tight tracking-tight text-transparent sm:text-2xl">
              Milun Healthcare
            </span>
            <span className="hidden text-xs font-medium leading-tight text-slate-500 sm:block">
              Your Health is Our Priority
            </span>
          </span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-4 lg:flex xl:gap-6">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-slate-700 transition-colors hover:text-[#4B32A8] xl:text-[15px]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <a
            href="mailto:milunhealthcare@gmail.com"
            className="hidden text-sm font-semibold text-slate-700 transition-colors hover:text-[#4B32A8] sm:inline"
          >
            milunhealthcare@gmail.com
          </a>
          <button
            type="button"
            onClick={openWhatsApp}
            className="inline-flex size-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm transition-colors hover:bg-[#128C7E]"
            aria-label="Contact Milun Healthcare on WhatsApp"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-5"
              aria-hidden="true"
            >
              <path d="M12.04 2a9.84 9.84 0 0 0-8.38 15.07L2.12 22l5.08-1.5A9.89 9.89 0 1 0 12.04 2Zm0 17.88a7.98 7.98 0 0 1-4.07-1.12l-.29-.17-3.02.89.8-2.94-.19-.3A8 8 0 1 1 12.04 19.88Zm4.38-5.98c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.42-1.34-1.66-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="rounded-full px-3 py-2 text-sm font-semibold text-[#4B32A8] transition-colors hover:bg-[#F2EFFA] lg:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-slate-100 bg-white shadow-lg">
          <nav className="container mx-auto grid max-w-7xl grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F5F3FA] hover:text-[#4B32A8]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
