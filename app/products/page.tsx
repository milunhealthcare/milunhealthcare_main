"use client"

import React from "react"
import type { ReactElement } from "react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import {
  Pill,
  Heart,
  Bone,
  Activity,
  Dna,
  Sun,
  ChevronLeft,
  ChevronRight,
  Shield,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProductsPage(): ReactElement {
  const [currentImageIndex, setCurrentImageIndex] = useState({
    "mi-sum-vit": 0,
    "boon-fol": 0,
    "mi-cal-zm": 0,
    "etomil-mr": 0,
    "mi-cal-k2": 0,
    "glycy-max-d3": 0,
    "ferti-fa-q10": 0,
    "doxy-mil-od": 0,
    "doxy-mil": 0,
    "etomil-90": 0,
  })

  const productImages = {
    "mi-sum-vit": [
      { src: "/my-sum-vit.jpeg", alt: "My Sum Vit Tablets - Front View" },
      { src: "/my-sum-vit-2.jpeg", alt: "My Sum Vit Tablets - Side View" },
    ],
    "boon-fol": [{ src: "/boon-fol.jpeg", alt: "Boon Fol Tablets - Front View" }],
    "mi-cal-zm": [
      { src: "/mi-cal-zm.jpeg", alt: "Mi Cal ZM Tablets - Front View" },
      { src: "/mi-cal-zm-2.jpeg", alt: "Mi Cal ZM Tablets - Side View" },
      { src: "/mi-cal-zm-3.jpeg", alt: "Mi Cal ZM Tablets - With Blister Pack" },
    ],
    "etomil-mr": [{ src: "/eto-mil-mr.jpeg", alt: "EtoMil MR Tablets - Front View" }],
    "mi-cal-k2": [
      { src: "/mi1.jpg", alt: "Mi Cal K2 Tablets - Front View" },
      { src: "/mi2.jpg", alt: "Mi Cal K2 Tablets - Side View with Details" },
    ],
    "glycy-max-d3": [
      { src: "/glycy-max-d3.jpeg", alt: "GLYCY MAX D3 Tablets - Front View" },
      { src: "/glycy-max-d3-2.jpeg", alt: "GLYCY MAX D3 Tablets - Side View" },
    ],
    "ferti-fa-q10": [
      { src: "/must-q10.jpeg", alt: "MUST Q10 Tablets - Front View" },
      { src: "/must-q10-2.jpeg", alt: "MUST Q10 Tablets - Side View" },
    ],
    "doxy-mil-od": [
      { src: "/doxy-mil-od.jpeg", alt: "Doxy Mil-OD Tablets - Front View" },
      { src: "/doxy-mil-od-3.jpeg", alt: "Doxy Mil-OD Tablets - With Blister Pack" },
    ],
    "doxy-mil": [{ src: "/doxy-mil.jpeg", alt: "Doxy Mil Tablets - Front View" }],
    "etomil-90": [{ src: "/ETOMIL-90.webp", alt: "Etomil-90 Tablets - Front View" }],
  }

  type ProductKey = keyof typeof productImages

  const nextImage = (productKey: ProductKey) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [productKey]: (prev[productKey] + 1) % productImages[productKey].length,
    }))
  }

  const prevImage = (productKey: ProductKey) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [productKey]: prev[productKey] === 0 ? productImages[productKey].length - 1 : prev[productKey] - 1,
    }))
  }

  const products = [
    {
      key: "mi-sum-vit" as ProductKey,
      title: "My Sum Vit™",
      subtitle: "Tablets",
      icon: Pill,
      iconWrap: "from-[#28A745]/10 to-[#007BFF]/10",
      iconClass: "text-[#28A745]",
      titleClass: "text-[#2fba04]",
      subtitleClass: "text-[#28A745]",
      buttonClass: "from-[#28A745] to-[#007BFF] hover:from-[#007BFF] hover:to-[#28A745]",
      description: "Lycopene, Cyanocobalamin, Multimineral, Multivitamin & Antioxidants",
      href: "/products/mi-sum-vit",
    },
    {
      key: "boon-fol" as ProductKey,
      title: "Boon Fol™",
      subtitle: "Tablets",
      icon: Pill,
      iconWrap: "from-[#E6F0FA] to-[#F8FBFF]",
      iconClass: "text-[#007BFF]",
      titleClass: "text-[#007BFF]",
      subtitleClass: "text-[#28A745]",
      buttonClass: "from-[#007BFF] to-[#28A745] hover:from-[#28A745] hover:to-[#007BFF]",
      description: "Folic Acid for pregnancy support and daily wellness",
      href: "/products/boon-fol",
    },
    {
      key: "mi-cal-zm" as ProductKey,
      title: "Mi Cal ZM™",
      subtitle: "Tablets",
      icon: Bone,
      iconWrap: "from-orange-100 to-yellow-100",
      iconClass: "text-[#FF6200]",
      titleClass: "text-[#007BFF]",
      subtitleClass: "text-[#FF6200]",
      buttonClass: "from-[#28A745] to-[#007BFF] hover:from-[#007BFF] hover:to-[#28A745]",
      description: "Calcium Citrate Malate, Vitamin D3, Magnesium & Zinc Sulphate",
      href: "/products/mi-cal-zm",
    },
    {
      key: "etomil-mr" as ProductKey,
      title: "EtoMil MR™",
      subtitle: "Tablets",
      icon: Activity,
      iconWrap: "from-blue-100 to-indigo-100",
      iconClass: "text-blue-600",
      titleClass: "text-[#007BFF]",
      subtitleClass: "text-blue-600",
      buttonClass: "from-[#28A745] to-[#007BFF] hover:from-[#007BFF] hover:to-[#28A745]",
      description: "Etoricoxib 60mg and Thiocolchicoside 4mg",
      href: "/products/etomil-mr",
    },
    {
      key: "mi-cal-k2" as ProductKey,
      title: "Mi Cal K2™",
      subtitle: "Tablets",
      icon: Bone,
      iconWrap: "from-purple-100 to-pink-100",
      iconClass: "text-purple-600",
      titleClass: "text-[#007BFF]",
      subtitleClass: "text-purple-600",
      buttonClass: "from-[#28A745] to-[#007BFF] hover:from-[#007BFF] hover:to-[#28A745]",
      description: "Calcium citrate malate, Calcitriol, Mg, Zink, Vitamin K2-7 & Methylcobalomine",
      href: "/products/mi-cal-k2",
    },
    {
      key: "glycy-max-d3" as ProductKey,
      title: "GLYCY MAX D3™",
      subtitle: "Tablets",
      icon: Sun,
      iconWrap: "from-[#E8F7EE] to-[#DDF5E8]",
      iconClass: "text-[#0F6B3F]",
      titleClass: "text-[#0F6B3F]",
      subtitleClass: "text-[#2B7A4B]",
      buttonClass: "from-[#0F6B3F] to-[#2B7A4B] hover:from-[#2B7A4B] hover:to-[#0F6B3F]",
      description: "Vitamin D3, Calcium & Glycine Complex",
      href: "/products/glycy-max-d3",
    },
    {
      key: "ferti-fa-q10" as ProductKey,
      title: "MUST Q10™",
      subtitle: "Tablets",
      icon: Dna,
      iconWrap: "from-green-100 to-emerald-100",
      iconClass: "text-green-600",
      titleClass: "text-[#007BFF]",
      subtitleClass: "text-green-600",
      buttonClass: "from-[#28A745] to-[#007BFF] hover:from-[#007BFF] hover:to-[#28A745]",
      description: "Ubiquinol, Lycopene, L-Carnitine, L-Arginine, Folic Acid, Selenium & Astaxanthin",
      href: "/products/ferti-fa-q10",
    },
    {
      key: "doxy-mil-od" as ProductKey,
      title: "Doxy Mil-OD™",
      subtitle: "Tablets",
      icon: Heart,
      iconWrap: "from-pink-100 to-red-100",
      iconClass: "text-pink-500",
      titleClass: "text-[#E91E63]",
      subtitleClass: "text-gray-700",
      buttonClass: "from-[#E91E63] to-[#FF69B4] hover:from-[#FF69B4] hover:to-[#E91E63]",
      description: "Doxylamine Succinate, Pyridoxine Hydrochloride (Vitamin B6)",
      href: "/products/doxy-mil-od",
    },
    {
      key: "doxy-mil" as ProductKey,
      title: "Doxy Mil™",
      subtitle: "Tablets",
      icon: Heart,
      iconWrap: "from-pink-100 to-red-100",
      iconClass: "text-pink-500",
      titleClass: "text-[#E91E63]",
      subtitleClass: "text-gray-700",
      buttonClass: "from-[#E91E63] to-[#FF69B4] hover:from-[#FF69B4] hover:to-[#E91E63]",
      description: "Doxylamine Succinate, Pyridoxine Hydrochloride (Vitamin B6)",
      href: "/products/doxy-mil",
    },
    {
      key: "etomil-90" as ProductKey,
      title: "Etomil-90™",
      subtitle: "Tablets",
      icon: Bone,
      iconWrap: "from-purple-100 to-violet-100",
      iconClass: "text-purple-600",
      titleClass: "text-[#9333EA]",
      subtitleClass: "text-gray-700",
      buttonClass: "from-[#9333EA] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#9333EA]",
      description: "Etoricoxib 90 mg",
      href: "/products/etomil-90",
    },
  ]

  return (
    <div className="min-h-screen bg-[#F4F8FC]">
      <SiteHeader />

      <main>
        <section className="relative isolate overflow-hidden bg-[#082654] text-white">
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_78%_48%,rgba(0,123,255,0.3),transparent_34%),radial-gradient(circle_at_12%_100%,rgba(40,167,69,0.18),transparent_35%)]"
            aria-hidden="true"
          />
          <div className="container relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90">
                <Shield size={16} />
                Quality-focused pharmaceutical portfolio
              </div>
              <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                Our Products
                <span className="mt-2 block bg-gradient-to-r from-[#62B8FF] to-[#6EE7A8] bg-clip-text text-transparent">
                  Made with care.
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-blue-100 md:text-xl">
                Explore our range of pharmaceutical products, developed with a commitment to quality and everyday
                healthcare.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#product-catalog"
                  className="inline-flex items-center rounded-xl bg-white px-5 py-3 font-bold text-[#082654] transition-colors hover:bg-blue-50"
                >
                  Browse products
                  <ChevronRight className="ml-2" size={18} />
                </a>
                <Link
                  href="/#certifications"
                  className="inline-flex items-center rounded-xl border border-white/25 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Our certifications
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-6">
                <div>
                  <p className="text-2xl font-black text-white">{products.length}</p>
                  <p className="text-sm text-blue-100">Products in our range</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">ISO · WHO · GMP · GLP</p>
                  <p className="text-sm text-blue-100">Quality standards</p>
                </div>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#007BFF]/40 to-[#28A745]/30 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/30 bg-white p-5 shadow-2xl sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#003087]">
                    Featured product
                  </span>
                  <span className="rounded-full bg-[#E8F7EE] px-3 py-1 text-xs font-bold text-[#17834A]">
                    My Sum Vit™
                  </span>
                </div>
                <div className="mt-4 flex h-56 items-center justify-center sm:h-72">
                  <Image
                    src="/SCROLL/my-sum-vit.png"
                    alt="My Sum Vit tablets product packaging"
                    width={500}
                    height={320}
                    priority
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="mt-3 text-center text-sm font-medium text-slate-500">
                  Multivitamin, multimineral and antioxidant tablets
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="product-catalog" className="scroll-mt-24 py-14 md:py-20">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#28A745]">Our portfolio</p>
                <h2 className="mt-2 text-3xl font-black text-[#003087] md:text-4xl">Explore the full range</h2>
                <p className="mt-2 max-w-2xl text-slate-600">
                  Select a product to learn more, or browse alternate product images where available.
                </p>
              </div>
              <span className="w-fit rounded-full border border-[#007BFF]/15 bg-white px-4 py-2 text-sm font-bold text-[#003087] shadow-sm">
                {products.length} products
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => {
              const Icon = product.icon
              const images = productImages[product.key]
              const currentImage = images[currentImageIndex[product.key]]

              return (
                <Card
                  key={product.key}
                  className="group h-full overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#007BFF]/25 hover:shadow-[0_24px_60px_rgba(0,123,255,0.12)]"
                >
                  <CardContent className="flex h-full flex-col p-4 sm:p-5">
                    <div className="mb-5 flex justify-center">
                      <div className={`rounded-full bg-gradient-to-r ${product.iconWrap} p-3`}>
                        <Icon className={product.iconClass} size={32} />
                      </div>
                    </div>

                    <div>
                      <h3 className={`text-lg font-black leading-snug ${product.titleClass}`}>
                        {product.title} <span className={product.subtitleClass}>{product.subtitle}</span>
                      </h3>
                    </div>

                    <div className="relative my-4 rounded-2xl bg-gradient-to-br from-[#F1F7FD] to-[#F8FBFF] p-3">
                      <div className="flex justify-center">
                        <div className="relative flex h-56 w-full max-w-[280px] items-center justify-center">
                          {product.key === "mi-cal-k2" ? (
                            <div className="flex h-full w-full items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white/70 text-lg font-bold text-slate-500">
                              Coming Soon
                            </div>
                          ) : (
                            <>
                              <Image
                                src={currentImage.src}
                                alt={currentImage.alt}
                                width={280}
                                height={280}
                                loading="lazy"
                                className="h-full w-full rounded-xl object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                              {images.length > 1 && (
                                <>
                                  <button
                                    type="button"
                                    aria-label={`Previous ${product.title} image`}
                                    onClick={() => prevImage(product.key)}
                                    className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2 shadow-md transition-transform hover:scale-110"
                                  >
                                    <ChevronLeft className="text-[#007BFF]" size={16} />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Next ${product.title} image`}
                                    onClick={() => nextImage(product.key)}
                                    className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2 shadow-md transition-transform hover:scale-110"
                                  >
                                    <ChevronRight className="text-[#007BFF]" size={16} />
                                  </button>
                                </>
                              )}
                            </>
                          )}
                        </div>
                      </div>

                      {product.key !== "mi-cal-k2" && images.length > 1 && (
                        <div className="mt-3 flex justify-center gap-2">
                          {images.map((_, index) => (
                            <button
                              key={index}
                              type="button"
                              aria-label={`Show ${product.title} image ${index + 1}`}
                              aria-current={currentImageIndex[product.key] === index}
                              onClick={() => setCurrentImageIndex((prev) => ({ ...prev, [product.key]: index }))}
                              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                                currentImageIndex[product.key] === index ? "scale-125 bg-[#007BFF]" : "bg-slate-300"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    <p className="flex-1 text-sm leading-relaxed text-slate-600">{product.description}</p>

                    <div className="mt-5">
                      <Link href={product.href}>
                        <Button className={`w-full rounded-xl bg-gradient-to-r ${product.buttonClass} px-5 py-3 font-bold text-white shadow-sm transition-all duration-300`}>
                          View product
                          <ChevronRight className="ml-1" size={17} />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
