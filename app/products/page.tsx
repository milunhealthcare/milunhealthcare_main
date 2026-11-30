"use client"

import React from "react"
import type { ReactElement } from "react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { getProductTitleColors } from "@/lib/product-title-colors"
import {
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
    "prixsun-d3": 0,
  })

  const productImages = {
    "mi-sum-vit": [
      { src: "/my-sum-vit-updated.jpeg", alt: "My Sum Vit Tablets - Front View" },
      { src: "/my-sum-vit-2.png", alt: "My Sum Vit Tablets - Side View" },
    ],
    "boon-fol": [{ src: "/boon-fol.png", alt: "Boon Fol Tablets - Product Box and Blister Pack" }],
    "mi-cal-zm": [
      { src: "/mi-cal-zm.png", alt: "Mi Cal ZM Tablets - Front View" },
      { src: "/mi-cal-zm-2.png", alt: "Mi Cal ZM Tablets - Side View" },
    ],
    "etomil-mr": [{ src: "/eto-mil-mr.png", alt: "EtoMil MR Tablets - Product Box and Blister Pack" }],
    "mi-cal-k2": [
      { src: "/mi1.png", alt: "Mi Cal K2 Tablets - Front View" },
      { src: "/mi2.png", alt: "Mi Cal K2 Tablets - Side View with Details" },
    ],
    "glycy-max-d3": [
      { src: "/glycy-max-d3.png", alt: "GLYCY MAX D3 Tablets - Front View" },
      { src: "/glycy-max-d3-2.png", alt: "GLYCY MAX D3 Tablets - Side View" },
    ],
    "ferti-fa-q10": [
      { src: "/must-q10.png", alt: "MUST Q10 Tablets - Front View" },
      { src: "/must-q10-2.png", alt: "MUST Q10 Tablets - Side View" },
    ],
    "doxy-mil-od": [
      { src: "/doxy-mil-od.png", alt: "Doxy Mil-OD Tablets - Product Box and Blister Pack" },
      { src: "/doxy-mil-od-2.jpg", alt: "Doxy Mil-OD Tablets - Alternate Product Box View" },
    ],
    "doxy-mil": [{ src: "/doxy-mil.png", alt: "Doxy Mil Tablets - Product Box and Blister Pack" }],
    "etomil-90": [{ src: "/ETOMIL-90.png", alt: "Etomil-90 Tablets - Front View" }],
    "prixsun-d3": [],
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
      description: "Lycopene, Cyanocobalamin, Multimineral, Multivitamin & Antioxidants",
      href: "/products/mi-sum-vit",
    },
    {
      key: "boon-fol" as ProductKey,
      title: "Boon Fol™",
      subtitle: "Tablets",
      description: "Folic Acid for pregnancy support and daily wellness",
      href: "/products/boon-fol",
    },
    {
      key: "mi-cal-zm" as ProductKey,
      title: "Mi Cal ZM™",
      subtitle: "Tablets",
      description: "Calcium Citrate Malate, Vitamin D3, Magnesium & Zinc Sulphate",
      href: "/products/mi-cal-zm",
    },
    {
      key: "etomil-mr" as ProductKey,
      title: "EtoMil MR™",
      subtitle: "Tablets",
      description: "Etoricoxib 60mg and Thiocolchicoside 4mg",
      href: "/products/etomil-mr",
    },
    {
      key: "glycy-max-d3" as ProductKey,
      title: "GLYCY MAX D3™",
      subtitle: "Tablets",
      description: "Vitamin D3, Calcium & Glycine Complex",
      href: "/products/glycy-max-d3",
    },
    {
      key: "ferti-fa-q10" as ProductKey,
      title: "MUST Q10™",
      subtitle: "Tablets",
      description: "Ubiquinol, Lycopene, L-Carnitine, L-Arginine, Folic Acid, Selenium & Astaxanthin",
      href: "/products/ferti-fa-q10",
    },
    {
      key: "doxy-mil-od" as ProductKey,
      title: "Doxy Mil-OD™",
      subtitle: "Tablets",
      description: "Doxylamine Succinate, Pyridoxine Hydrochloride (Vitamin B6)",
      href: "/products/doxy-mil-od",
    },
    {
      key: "doxy-mil" as ProductKey,
      title: "Doxy Mil™",
      subtitle: "Tablets",
      description: "Doxylamine Succinate, Pyridoxine Hydrochloride (Vitamin B6)",
      href: "/products/doxy-mil",
    },
    {
      key: "etomil-90" as ProductKey,
      title: "Etomil-90™",
      subtitle: "Tablets",
      description: "Etoricoxib 90 mg",
      href: "/products/etomil-90",
    },
    {
      key: "prixsun-d3" as ProductKey,
      title: "PRIXSUN-D3™",
      subtitle: "Oral Syrup",
      description: "Vitamin D3 oral syrup; each 5 mL contains 60,000 I.U. Pack of four bottles.",
      href: "/products/prixsun-d3",
    },
    {
      key: "mi-cal-k2" as ProductKey,
      title: "Mi Cal K2™",
      subtitle: "Tablets",
      description: "Calcium citrate malate, Calcitriol, Mg, Zink, Vitamin K2-7 & Methylcobalomine",
      href: "/products/mi-cal-k2",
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
                    src="/my-sum-vit-updated.jpeg"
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
              const images = productImages[product.key]
              const currentImage = images[currentImageIndex[product.key]]

              return (
                <Card
                  key={product.key}
                  className="group h-full overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-none transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)]"
                >
                  <CardContent className="flex h-full flex-col p-5 sm:p-6">
                    <div className="relative mb-6 overflow-hidden rounded-[16px] bg-slate-50">
                      <div className="flex justify-center">
                        <div className="relative flex h-48 w-full items-center justify-center">
                          {product.key === "mi-cal-k2" || product.key === "prixsun-d3" ? (
                            <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-slate-500">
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
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                              {images.length > 1 && (
                                <>
                                  <button
                                    type="button"
                                    aria-label={`Previous ${product.title} image`}
                                    onClick={() => prevImage(product.key)}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow transition-transform hover:scale-110"
                                  >
                                    <ChevronLeft className="text-[#007BFF]" size={16} />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Next ${product.title} image`}
                                    onClick={() => nextImage(product.key)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow transition-transform hover:scale-110"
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
                        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
                          {images.map((_, index) => (
                            <button
                              key={index}
                              type="button"
                              aria-label={`Show ${product.title} image ${index + 1}`}
                              aria-current={currentImageIndex[product.key] === index}
                              onClick={() => setCurrentImageIndex((prev) => ({ ...prev, [product.key]: index }))}
                              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                                currentImageIndex[product.key] === index ? "scale-125 bg-white" : "bg-white/60"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold leading-snug">
                      <span style={{ color: getProductTitleColors(product.key)?.onLight ?? "#003087" }}>
                        {product.title}
                      </span>{" "}
                      <span className="text-slate-700">{product.subtitle}</span>
                    </h3>

                    <p className="mt-3 flex-1 text-base leading-[1.7] text-slate-500">{product.description}</p>

                    <div className="mt-5 flex justify-center">
                      <Link href={product.href}>
                        <Button className="h-[50px] w-[220px] rounded-full bg-gradient-to-r from-[#007BFF] to-[#28A745] px-8 text-base font-bold text-white shadow-none transition-all duration-300 hover:from-[#28A745] hover:to-[#007BFF]">
                          Know More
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
