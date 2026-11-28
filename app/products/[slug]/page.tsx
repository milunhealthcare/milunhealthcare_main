"use client"

import React from "react"
import type { ReactElement } from "react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { getProductTitleColors } from "@/lib/product-title-colors"
import {
  Pill,
  Heart,
  Bone,
  Activity,
  Dna,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  CheckCircle,
  Info,
  Target,
  Zap,
  Sun,
} from "lucide-react"
import { getProductBySlug } from "@/lib/products"

// Function to get icon component based on string name
function getIconComponent(iconName: string): React.ElementType {
  const icons: Record<string, React.ElementType> = {
    Pill,
    Heart,
    Bone,
    Activity,
    Dna,
    Sun,
  }
  return icons[iconName] || Pill
}

export default function ProductDetailPage(): ReactElement {
  const params = useParams()
  const slug = params?.slug as string
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://milunhealthcare.in"
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const product = getProductBySlug(slug)

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E6F0FA] to-[#F8FBFF] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#003087] mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <Link href="/products">
            <Button className="bg-gradient-to-r from-[#28A745] to-[#007BFF] text-white px-6 py-3 rounded-xl font-bold">
              <ArrowLeft className="mr-2" size={20} />
              Back to Products
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const IconComponent = getIconComponent(product.icon)
  const dosageForm = ["Oral Syrup", "Capsules", "Tablets", "Syrup"].find((form) =>
    product.name.endsWith(form),
  )
  const brandTitle = dosageForm ? product.name.slice(0, -dosageForm.length).trimEnd() : product.name
  const titleColors = getProductTitleColors(product.slug)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1))
  }

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/919490370472?text=Hello%20Milun%20Healthcare!",
      "_blank",
      "noopener,noreferrer",
    )
  }

  return (
    <div className="min-h-screen bg-[#F4F8FC]">
      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: product.images.map((img) => `${siteUrl}${img.src}`),
            brand: {
              "@type": "Brand",
              name: "Milun Healthcare",
              url: siteUrl,
            },
            manufacturer: {
              "@type": "Organization",
              name: product.manufacturer || "Milun Pharmaceuticals Limited",
            },
            category: product.category,
          }),
        }}
      />
      {/* Header */}
      <SiteHeader />

      <section className="relative isolate overflow-hidden bg-[#082654] text-white">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(0,123,255,0.28),transparent_35%),radial-gradient(circle_at_8%_100%,rgba(40,167,69,0.2),transparent_35%)]"
          aria-hidden="true"
        />
        <div className="container relative mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-white/15"
          >
            <ArrowLeft size={17} />
            All products
          </Link>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-3">
                <span
                  className="rounded-2xl p-3"
                  style={{ backgroundColor: `${product.iconColor}24` }}
                >
                  <IconComponent size={28} style={{ color: product.iconColor }} />
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-semibold text-blue-100">
                  {product.category}
                </span>
              </div>
              <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                <span style={{ color: titleColors?.onDark ?? "#FFFFFF" }}>{brandTitle}</span>
                {dosageForm && <span className="text-white/90"> {dosageForm}</span>}
              </h1>
              <p className="mt-4 text-xl font-semibold text-[#A7D4FF]">{product.tagline}</p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
                {product.shortDescription}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[360px] lg:grid-cols-1">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">Product type</p>
                <p className="mt-1 font-semibold text-white">{product.genericName}</p>
              </div>
              {product.packaging && (
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">Packaging</p>
                  <p className="mt-1 font-semibold text-white">{product.packaging}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Product Detail */}
      <main className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <div>
          <div className="grid items-start gap-8 xl:grid-cols-[0.9fr_1.1fr]">
            {/* Image Section */}
            <div className="space-y-6">
              <Card className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_55px_rgba(15,23,42,0.1)]">
                <CardContent className="p-4 sm:p-6">
                  <div className="relative rounded-2xl bg-gradient-to-br from-[#F1F7FD] to-[#F8FBFF] p-3 sm:p-5">
                    <div className="flex justify-center">
                      <div className="relative flex h-[300px] w-full max-w-[460px] items-center justify-center sm:h-[380px] lg:h-[440px]">
                        {product.slug === "mi-cal-k2" || product.slug === "prixsun-d3" ? (
                          <div className="flex h-full w-full items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 text-2xl font-bold text-slate-500">
                            Coming Soon
                          </div>
                        ) : (
                          <>
                          <Image
                            src={product.images[currentImageIndex].src}
                            alt={product.images[currentImageIndex].alt}
                            width={400}
                            height={400}
                            priority
                            className="h-full w-full rounded-xl object-contain p-2"
                          />
                          {product.images.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={prevImage}
                              aria-label={`Previous ${product.name} image`}
                              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-3 shadow-lg transition-transform hover:scale-110"
                            >
                              <ChevronLeft className="text-[#007BFF]" size={24} />
                            </button>
                            <button
                              type="button"
                              onClick={nextImage}
                              aria-label={`Next ${product.name} image`}
                              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-3 shadow-lg transition-transform hover:scale-110"
                            >
                              <ChevronRight className="text-[#007BFF]" size={24} />
                            </button>
                          </>
                        )}
                        </>
                        )}
                      </div>
                    </div>
                    {product.slug !== "mi-cal-k2" && product.images.length > 1 && (
                      <div className="mt-4 flex justify-center gap-2">
                        {product.images.map((_, index) => (
                          <button
                            key={index}
                            type="button"
                            aria-label={`Show ${product.name} image ${index + 1}`}
                            aria-current={currentImageIndex === index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                              currentImageIndex === index
                                ? "scale-125 bg-[#28A745]"
                                : "bg-slate-300 hover:bg-slate-400"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Composition Card */}
              <Card className="rounded-[24px] border border-slate-200 bg-white shadow-sm">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="mb-3 flex items-center text-lg font-black text-[#003087]">
                    <Info className="mr-2 text-[#007BFF]" size={22} />
                    Composition
                  </h3>
                  <p className="text-slate-600">{product.composition}</p>
                </CardContent>
              </Card>
            </div>

            {/* Details Section */}
            <div className="space-y-6">
              {/* Description */}
              <Card className="rounded-[24px] border border-slate-200 bg-white shadow-sm">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="mb-3 flex items-center text-lg font-black text-[#003087]">
                    <Target className="mr-2 text-[#007BFF]" size={22} />
                    Description
                  </h3>
                  <p className="text-base leading-relaxed text-slate-600">{product.description}</p>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
              {/* Benefits */}
              <Card className="rounded-[24px] border border-slate-200 bg-white shadow-sm">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="mb-4 flex items-center text-lg font-black text-[#003087]">
                    <Zap className="mr-2 text-[#28A745]" size={22} />
                    Key Benefits
                  </h3>
                  <ul className="space-y-3">
                    {product.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="text-[#28A745] mr-3 mt-1 flex-shrink-0" size={20} />
                        <span className="text-sm leading-relaxed text-slate-600">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Indications */}
              <Card className="rounded-[24px] border border-slate-200 bg-white shadow-sm">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="mb-4 flex items-center text-lg font-black text-[#003087]">
                    <Pill className="mr-2 text-[#007BFF]" size={22} />
                    Indications
                  </h3>
                  <ul className="space-y-3">
                    {product.indications.map((indication, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="text-[#007BFF] mr-3 mt-1 flex-shrink-0" size={20} />
                        <span className="text-sm leading-relaxed text-slate-600">{indication}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              </div>

              {/* Dosage & Storage */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="rounded-[24px] border border-[#28A745]/15 bg-gradient-to-br from-[#E9F8EF] to-white shadow-sm">
                  <CardContent className="p-5">
                    <h3 className="mb-2 text-base font-black text-[#003087]">Dosage</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{product.dosage}</p>
                  </CardContent>
                </Card>
                <Card className="rounded-[24px] border border-[#007BFF]/15 bg-gradient-to-br from-[#EAF4FF] to-white shadow-sm">
                  <CardContent className="p-5">
                    <h3 className="mb-2 text-base font-black text-[#003087]">Storage</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{product.storage}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Button */}
              <Card className="rounded-[24px] bg-[#082654] text-white shadow-xl">
                <CardContent className="p-5 sm:p-6">
                  <div className="space-y-4 text-center">
                    <p className="font-medium text-blue-100">
                      For more information or to place an order, please contact us:
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
                      <Button
                        onClick={handleWhatsApp}
                        className="flex items-center justify-center rounded-xl bg-[#25D366] px-6 py-3 font-bold text-white hover:bg-[#128C7E]"
                      >
                        <Zap className="mr-2" size={20} />
                        WhatsApp Us
                      </Button>
                      <Link href="/#contact-us">
                        <Button
                          variant="outline"
                          className="rounded-xl border-2 border-white/50 px-6 py-3 font-bold text-white hover:bg-white hover:text-[#082654]"
                        >
                          Contact Us
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
