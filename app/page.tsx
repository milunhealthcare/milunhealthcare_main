"use client"

import React from "react"

import type { ReactElement } from "react"

import Link from "next/link"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { getProductTitleColors } from "@/lib/product-title-colors"
import {
  Phone,
  Mail,
  MapPin,
  Pill,
  Bone,
  Award,
  Globe,
  CheckCircle,
  FlaskRoundIcon as Flask,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Star,
  Shield,
  Building,
  Stethoscope,
  Activity,
  Dna,
  Sun,
} from "lucide-react"

const featuredProducts = [
  { src: "/SCROLL/Screenshot%202026-11-27%20234734.png", name: "Glycy Max-D3", href: "/products/glycy-max-d3" },
  { src: "/SCROLL/my-sum-vit.png", name: "My Sum Vit", href: "/products/mi-sum-vit" },
  { src: "/SCROLL/must-q10.png", name: "MUST-Q10", href: "/products/ferti-fa-q10" },
  { src: "/SCROLL/mi-cal-zm-2.png", name: "Mi Cal ZM", href: "/products/mi-cal-zm" },
  { src: "/SCROLL/ETOMIL-90.png", name: "ETOMIL-90", href: "/products/etomil-90" },
  { src: "/SCROLL/eto-mil-mr.png", name: "Eto Mil MR", href: "/products/etomil-mr" },
  { src: "/SCROLL/doxy-mil.png", name: "Doxy Mil", href: "/products/doxy-mil" },
  { src: "/SCROLL/doxy-mil-od.png", name: "Doxy Mil-OD", href: "/products/doxy-mil-od" },
  { src: "/SCROLL/boon-fol.png", name: "Boon-Fol", href: "/products/boon-fol" },
]

const additionalHomeProducts = [
  { src: "/SCROLL/mi-cal-zm-2.png", name: "Mi Cal ZM™", href: "/products/mi-cal-zm" },
  { src: "/SCROLL/eto-mil-mr.png", name: "EtoMil MR™", href: "/products/etomil-mr" },
  { src: "/mi1.jpg", name: "Mi Cal K2™", href: "/products/mi-cal-k2" },
  { src: "/SCROLL/Screenshot%202026-11-27%20234734.png", name: "GLYCY MAX D3™", href: "/products/glycy-max-d3" },
  { src: "/SCROLL/must-q10.png", name: "MUST Q10™", href: "/products/ferti-fa-q10" },
  { src: "/SCROLL/doxy-mil-od.png", name: "Doxy Mil-OD™", href: "/products/doxy-mil-od" },
  { src: "/SCROLL/doxy-mil.png", name: "Doxy Mil™", href: "/products/doxy-mil" },
  { src: "/SCROLL/ETOMIL-90.png", name: "Etomil-90™", href: "/products/etomil-90" },
]

export default function MilunHealthcare(): ReactElement {
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({
    home: true,
    "about-us": true,
    products: true,
    certifications: true,
    "contact-us": true,
  })
  const [currentImageIndex, setCurrentImageIndex] = useState({
    "mi-sum-vit": 0,
    "boon-fol": 0,
  })

  const productImages = {
    "mi-sum-vit": [
      { src: "/my-sum-vit.jpeg", alt: "My Sum Vit Tablets - Front View" },
      { src: "/my-sum-vit-2.jpeg", alt: "My Sum Vit Tablets - Side View" },
    ],
    "boon-fol": [
      { src: "/boon-fol.jpeg", alt: "Boon Fol Tablets - Front View" },
    ],
  }

  type ProductKey = keyof typeof productImages

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }))
          }
        })
      },
      { threshold: 0.1 },
    )

    const sections = document.querySelectorAll("section[id]")
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello Milun Healthcare!")
    window.open(`https://wa.me/919490370472?text=${message}`, "_blank", "noopener,noreferrer")
  }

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

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />

      {/* Hero Section */}
      <section
        id="home"
        className="relative isolate overflow-hidden py-24"
      >
        <Image
          src="/HOME_PAGE.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#003087]/75" aria-hidden="true"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className={`space-y-8 ${isVisible["home"] ? "animate-fade-in-left" : "opacity-0"}`}>
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#28A745]/10 to-[#007BFF]/10 px-4 py-2 rounded-full border border-[#28A745]/20">
                  <Shield className="text-white" size={16} />
                  <span className="text-sm font-semibold text-white">ISO, WHO, GMP &amp; GLP Certified Products </span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                  <span className="text-white">
                    Your Health
                  </span>
                  <br />
                  <span className="text-white">is Our First</span>
                  <br />
                  <span className="text-white animate-pulse">
                    Priority
                  </span>
                </h1>
              </div>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-medium">
                <span className="text-white font-bold">Milun Healthcare</span> - Excellence in pharmaceutical care
                with cutting-edge technology and unwavering commitment to quality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => scrollToSection("products")}
                  className="bg-gradient-to-r from-[#28A745] to-[#007BFF] hover:from-[#007BFF] hover:to-[#28A745] text-white px-8 py-4 text-lg rounded-xl font-bold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Stethoscope className="mr-2" size={20} />
                  Explore Our Products
                </Button>
                <Button
                  onClick={handleWhatsApp}
                  variant="outline"
                  className="border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white px-8 py-4 text-lg rounded-xl font-bold transform hover:scale-105 transition-all duration-300 bg-transparent"
                >
                  <MessageCircle className="mr-2" size={20} />
                  Contact Us
                </Button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div className="rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-center shadow-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold text-white">2020</div>
                  <div className="text-sm text-white/80">Founded</div>
                </div>
                <div className="rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-center shadow-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold text-white">4+</div>
                  <div className="text-sm text-white/80">Certifications</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-us" className="py-24 bg-white border-t-4 border-gradient-to-r from-[#007BFF] to-[#28A745]">
        <div className="container mx-auto px-4">
          <div className={`max-w-4xl mx-auto text-center flex flex-col items-center ${isVisible["about-us"] ? "animate-fade-in" : "opacity-0"}`}>
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#007BFF]/10 to-[#28A745]/10 px-6 py-3 rounded-full">
                  <Building className="text-[#007BFF]" size={20} />
                  <span className="text-lg font-bold text-[#007BFF]">About Milun Healthcare</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-[#003087] leading-tight">
                  Pioneering{" "}
                  <span className="bg-gradient-to-r from-[#007BFF] to-[#28A745] bg-clip-text text-transparent">
                    Healthcare Excellence
                  </span>
                </h2>
              </div>

              <div className="bg-gradient-to-br from-[#E6F0FA] to-white p-8 rounded-2xl shadow-lg border border-[#007BFF]/10">
                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                  Founded  <span className="font-bold text-[#007BFF]">{""}</span> by visionary leaders{" "}
                  <span className="font-bold text-[#28A745]">Samala.S</span> and{" "}
                  <span className="font-bold text-[#28A745]">Anapuram Hareesha</span>, Milun Healthcare stands at the
                  forefront of pharmaceutical excellence.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We are a <span className="font-bold text-[#FF6200]">certified pharmaceutical products</span> with <span className="font-bold text-[#FF6200]"> ISO,
                  WHO, GMP, and GLP </span>certifications, committed to ensuring your health and well-being through innovative
                  medicine development and unwavering quality standards.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mt-12">
                <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-[#007BFF] hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center space-x-3 mb-4">
                    <Award className="text-[#FF6200]" size={28} />
                    <span className="text-lg font-bold text-gray-800">GST Registration</span>
                  </div>
                  <p className="text-gray-600 font-mono text-lg">36ACA***490N1ZQ</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-[#28A745] hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center space-x-3 mb-4">
                    <Award className="text-[#FF6200]" size={28} />
                    <span className="text-lg font-bold text-gray-800">Drug License</span>
                  </div>
                  <p className="text-gray-600 font-mono text-lg">TG/MDL/20**-120***</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="featured-products" className="overflow-hidden border-y border-[#007BFF]/10 bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <h2 className="text-4xl font-black leading-tight text-[#003087] md:text-5xl">
              Featured{" "}
              <span className="bg-gradient-to-r from-[#007BFF] to-[#28A745] bg-clip-text text-transparent">
                Pharmaceutical Products
              </span>
            </h2>
          </div>
          <div className="featured-products-viewport overflow-x-auto">
            <div className="featured-products-track flex w-max py-3">
              {[0, 1].map((setIndex) => (
                <div
                  key={setIndex}
                  aria-hidden={setIndex === 1}
                  className="flex shrink-0 gap-6 pr-6"
                >
                  {featuredProducts.map((product) => (
                    <Link
                      key={`${product.name}-${setIndex}`}
                      href={product.href}
                      tabIndex={setIndex === 1 ? -1 : undefined}
                      className="w-72 shrink-0 overflow-hidden rounded-2xl border border-[#007BFF]/10 bg-white shadow-lg transition-shadow hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007BFF]"
                    >
                      <div className="flex h-52 items-center justify-center bg-[#F8FBFF] p-4">
                        <Image
                          src={product.src}
                          alt={product.name}
                          width={320}
                          height={220}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <h3
                        className="px-4 py-3 text-center font-bold"
                        style={{
                          color: getProductTitleColors(product.href.split("/").pop() ?? "")?.onLight ?? "#003087",
                        }}
                      >
                        {product.name}
                      </h3>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section
        id="certifications"
        className="scroll-mt-24 py-24 bg-white border-t-4 border-gradient-to-r from-[#28A745] to-[#007BFF]"
      >
        <div className="container mx-auto px-4">
          <div className={`text-center mb-20 flex flex-col items-center ${isVisible["certifications"] ? "animate-fade-in" : "opacity-0"}`}>
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#28A745]/10 to-[#007BFF]/10 px-6 py-3 rounded-full">
                <Shield className="text-[#28A745]" size={20} />
                <span className="text-lg font-bold text-[#28A745]">Quality Certifications</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-[#003087] leading-tight">
                Trusted{" "}
                <span className="bg-gradient-to-r from-[#007BFF] to-[#28A745] bg-clip-text text-transparent">
                  Global Standards Products
                </span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
            {[
              { name: "ISO Certified", icon: Award, delay: "0s", color: "from-blue-500 to-blue-600" },
              { name: "WHO Certified", icon: Globe, delay: "0.2s", color: "from-green-500 to-green-600" },
              { name: "GMP Certified", icon: CheckCircle, delay: "0.4s", color: "from-orange-500 to-orange-600" },
              { name: "GLP Certified", icon: Flask, delay: "0.6s", color: "from-purple-500 to-purple-600" },
            ].map((cert) => (
              <div
                key={cert.name}
                className={`text-center p-8 bg-gradient-to-br from-[#E6F0FA] to-white rounded-2xl hover:bg-gradient-to-br hover:from-[#007BFF] hover:to-[#28A745] hover:text-white transition-all duration-500 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 group ${isVisible["certifications"] ? "animate-fade-in" : "opacity-0"}`}
                style={{ animationDelay: cert.delay }}
              >
                <div
                  className={`bg-gradient-to-r ${cert.color} p-4 rounded-full inline-block mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  {React.createElement(cert.icon, { size: 48, className: "text-white" })}
                </div>
                <h3 className="font-black text-xl">{cert.name}</h3>
                <p className="text-sm mt-2 opacity-75 group-hover:opacity-100">International Standard</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="relative isolate overflow-hidden bg-[#071D3A] py-20 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_15%,rgba(0,123,255,0.22),transparent_30%),radial-gradient(circle_at_90%_85%,rgba(40,167,69,0.16),transparent_28%)]"
          aria-hidden="true"
        />
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={`mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${isVisible["products"] ? "animate-fade-in" : "opacity-0"}`}>
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
                <Pill className="text-[#58D68D]" size={18} />
                <span className="whitespace-nowrap text-sm font-bold tracking-wide text-white">Our Product Range</span>
              </div>
              <h2 className="text-2xl font-black leading-tight text-white sm:text-5xl">
                High-Quality{" "}
                <span className="bg-gradient-to-r from-[#5EA8FF] to-[#58D68D] bg-clip-text text-xl text-transparent sm:text-5xl">
                  Pharmaceutical Products
                </span>
              </h2>
              <p className="text-base font-medium text-blue-100/80 sm:text-lg">
                Crafted with precision, care & scientific excellence.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-4 text-white/90">
              <span className="text-3xl font-black text-[#58D68D]">03</span>
              <span className="max-w-32 text-sm font-semibold leading-snug">Featured products<br />from our range</span>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card
              className={`overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_32px_80px_rgba(0,0,0,0.28)] ${isVisible["products"] ? "animate-fade-in" : "opacity-0"}`}
            >
              <CardContent className="p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Daily wellness
                  </span>
                  <div className="rounded-xl bg-emerald-50 p-2.5">
                    <Pill className="text-[#28A745]" size={22} />
                  </div>
                </div>
                <h3 className="mb-4 text-xl font-black">
                  <span style={{ color: getProductTitleColors("mi-sum-vit")?.onLight ?? "#003087" }}>
                    My Sum Vit™
                  </span>{" "}
                  <span className="text-slate-700">Tablets</span>
                </h3>

                <div className="relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#F4FAF7] via-[#F5F9FF] to-[#EAF3FF] p-3">
                  <div className="flex h-60 justify-center">
                    <div className="group relative flex w-full items-center justify-center">
                      <Image
                        src={productImages["mi-sum-vit"][currentImageIndex["mi-sum-vit"]].src || "/placeholder.svg"}
                        alt={productImages["mi-sum-vit"][currentImageIndex["mi-sum-vit"]].alt}
                        width={300}
                        height={300}
                        loading="lazy"
                        className="h-full w-full max-w-[280px] object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                      {productImages["mi-sum-vit"].length > 1 && (
                        <>
                          <button
                            onClick={() => prevImage("mi-sum-vit")}
                            type="button"
                            aria-label="Previous My Sum Vit image"
                            className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow-md transition-transform hover:scale-110"
                          >
                            <ChevronLeft className="text-[#007BFF]" size={16} />
                          </button>
                          <button
                            onClick={() => nextImage("mi-sum-vit")}
                            type="button"
                            aria-label="Next My Sum Vit image"
                            className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow-md transition-transform hover:scale-110"
                          >
                            <ChevronRight className="text-[#007BFF]" size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  {productImages["mi-sum-vit"].length > 1 && (
                    <div className="mt-3 flex justify-center gap-2">
                      {productImages["mi-sum-vit"].map((_, index) => (
                        <button
                          key={index}
                          type="button"
                          aria-label={`Show My Sum Vit image ${index + 1}`}
                          onClick={() => setCurrentImageIndex((prev) => ({ ...prev, "mi-sum-vit": index }))}
                          className={`h-2 w-2 rounded-full transition-all duration-300 ${
                            currentImageIndex["mi-sum-vit"] === index
                              ? "scale-125 bg-[#28A745]"
                              : "bg-slate-300 hover:bg-slate-400"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <p className="text-sm leading-relaxed text-slate-600">
                    A <span className="font-bold text-[#28A745]">powerful blend</span> of Lycopene, Cyanocobalamin,
                    Multimineral, Multivitamin & Antioxidants for{" "}
                    <span className="font-bold text-[#007BFF]">comprehensive health support</span>.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card
              className={`overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_32px_80px_rgba(0,0,0,0.28)] ${isVisible["products"] ? "animate-fade-in" : "opacity-0"}`}
            >
              <CardContent className="p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                    Pregnancy support
                  </span>
                  <div className="rounded-xl bg-blue-50 p-2.5">
                    <Pill className="text-[#007BFF]" size={22} />
                  </div>
                </div>
                <h3 className="mb-4 text-xl font-black">
                  <span style={{ color: getProductTitleColors("boon-fol")?.onLight ?? "#003087" }}>Boon Fol™</span>{" "}
                  <span className="text-slate-700">Tablets</span>
                </h3>
                <div className="relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#F1F7FF] to-[#E9F8EF] p-3">
                  <div className="flex h-60 justify-center">
                    <div className="group relative flex w-full items-center justify-center">
                      <Image
                        src={productImages["boon-fol"][currentImageIndex["boon-fol"]].src || "/placeholder.svg"}
                        alt={productImages["boon-fol"][currentImageIndex["boon-fol"]].alt}
                        width={300}
                        height={300}
                        loading="lazy"
                        className="h-full w-full max-w-[280px] object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <p className="text-sm leading-relaxed text-slate-600">
                    A trusted <span className="font-bold text-[#007BFF]">folic acid supplement</span> for pregnancy support and daily wellness.
                  </p>
                </div>
              </CardContent>
            </Card>

            {additionalHomeProducts.slice(0, 1).map((product) => (
              <Card
                key={product.href}
                className={`overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_32px_80px_rgba(0,0,0,0.28)] ${isVisible["products"] ? "animate-fade-in" : "opacity-0"}`}
              >
                <CardContent className="p-5 sm:p-6">
                  <Link href={product.href} className="group block">
                    <div className="mb-5 flex h-60 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F1F7FF] to-[#E9F8EF] p-5">
                      <Image
                        src={product.src}
                        alt={product.name}
                        width={360}
                        height={260}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <h3
                        className="text-xl font-black"
                        style={{
                          color: getProductTitleColors(product.href.split("/").pop() ?? "")?.onLight ?? "#003087",
                        }}
                      >
                        {product.name}
                      </h3>
                      <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                        View product
                      </span>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}

          </div>

          <div className="mt-10 flex justify-center">
            <Link href="/products">
              <Button className="rounded-xl border border-white/25 bg-white/10 px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-white hover:text-[#071D3A]">
                Explore all products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact-us" className="py-24 bg-gradient-to-br from-[#E6F0FA] to-[#F8FBFF]">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-20 flex flex-col items-center ${isVisible["contact-us"] ? "animate-fade-in" : "opacity-0"}`}>
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#007BFF]/10 to-[#28A745]/10 px-6 py-3 rounded-full">
                <Phone className="text-[#007BFF]" size={20} />
                <span className="text-lg font-bold text-[#007BFF]">Contact Information</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-[#003087] leading-tight">
                Get in{" "}
                <span className="bg-gradient-to-r from-[#007BFF] to-[#28A745] bg-clip-text text-transparent">
                  Touch
                </span>
              </h2>
              <p className="text-xl text-gray-600">We're here to help with all your healthcare needs</p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto w-full">
            <div className={`grid md:grid-cols-3 gap-12 w-full ${isVisible["contact-us"] ? "animate-fade-in" : "opacity-0"}`}>
              <Card className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-[#007BFF] group hover:-translate-y-2">
                <div className="text-center space-y-4">
                  <div className="bg-gradient-to-r from-[#007BFF]/10 to-[#28A745]/10 p-4 rounded-full inline-block group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="text-[#007BFF]" size={32} />
                  </div>
                  <h3 className="font-black text-xl text-[#003087]">Our Location</h3>
                  <p className="text-gray-600 leading-relaxed">
                    H. No. 8-56, Road No. 5, Rampally, Keesara Mandal, Rangareddy, Hyderabad – 501301
                  </p>
                </div>
              </Card>

              <Card className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-[#28A745] group hover:-translate-y-2">
                <div className="text-center space-y-4">
                  <div className="bg-gradient-to-r from-[#28A745]/10 to-[#007BFF]/10 p-4 rounded-full inline-block group-hover:scale-110 transition-transform duration-300">
                    <Phone className="text-[#28A745]" size={32} />
                  </div>
                  <h3 className="font-black text-xl text-[#003087]">Call Us</h3>
                  <p className="text-gray-600 text-xl font-bold">+91 9490370472</p>
                  <p className="text-sm text-gray-500">Available 24/7</p>
                </div>
              </Card>

              <Card className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-[#FF6200] group hover:-translate-y-2">
                <div className="text-center space-y-4">
                  <div className="bg-gradient-to-r from-[#FF6200]/10 to-[#007BFF]/10 p-4 rounded-full inline-block group-hover:scale-110 transition-transform duration-300">
                    <Mail className="text-[#FF6200]" size={32} />
                  </div>
                  <h3 className="font-black text-xl text-[#003087]">Email Us</h3>
                  <a
                    href="mailto:milunhealthcare@gmail.com"
                    className="text-gray-600 hover:text-[#FF6200] transition-colors duration-300 cursor-pointer break-all"
                  >
                    milunhealthcare@gmail.com
                  </a>
                  <p className="text-sm text-gray-500">Quick Response</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-br from-[#003087] via-[#004099] to-[#0056b3] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-12 w-full">
            {/* Company Info */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <Image src="/logo.png" alt="Milun Healthcare Logo" width={50} height={50} className="rounded-full" />
                <div>
                  <h3 className="text-2xl font-bold">Milun Healthcare</h3>
                  <p className="text-blue-200 text-sm">Your Health is Our Priority</p>
                </div>
              </div>
              <p className="text-blue-100 leading-relaxed">
                Leading pharmaceutical company committed to delivering high-quality medicines with international
                standards and certifications.
              </p>
              <div className="flex space-x-4">
                <div className="bg-white/10 p-2 rounded-lg">
                  <Shield className="text-[#28A745]" size={20} />
                </div>
                <div className="bg-white/10 p-2 rounded-lg">
                  <Award className="text-[#FF6200]" size={20} />
                </div>
                <div className="bg-white/10 p-2 rounded-lg">
                  <Star className="text-yellow-400" size={20} />
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white">Quick Links</h4>
              <ul className="space-y-3">
                {["Home", "About Us", "Products", "Certifications"].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToSection(link.toLowerCase().replace(" ", "-"))}
                      className="text-blue-200 hover:text-white transition-colors duration-300 flex items-center space-x-2 group"
                    >
                      <ChevronRight className="group-hover:translate-x-1 transition-transform duration-300" size={16} />
                      <span>{link}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white">Contact Info</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="text-[#28A745] mt-1" size={20} />
                  <p className="text-blue-200 text-sm leading-relaxed">
                    H. No. 8-56, Road No. 5, Rampally, Keesara Mandal, Rangareddy, Hyderabad – 501301
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="text-[#28A745]" size={20} />
                  <p className="text-blue-200">+91 9490370472</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="text-[#28A745]" size={20} />
                  <p className="text-blue-200 text-sm">milunhealthcare@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications Bar */}
          <div className="border-t border-white/20 pt-8 mb-8 w-full">
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
              <div className="flex items-center space-x-2 text-blue-200">
                <Award size={16} />
                <span className="text-sm font-semibold">ISO Certified</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <Globe size={16} />
                <span className="text-sm font-semibold">WHO Approved</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <CheckCircle size={16} />
                <span className="text-sm font-semibold">GMP Certified</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <Flask size={16} />
                <span className="text-sm font-semibold">GLP Certified</span>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-center md:text-left">
                <p className="text-lg font-semibold">© {new Date().getFullYear()} Milun Healthcare. All Rights Reserved.</p>
                <p className="text-xl italic text-blue-200 mt-2">"Your Health is Our First Priority"</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm text-blue-200">Connect with us</p>
                  <p className="text-xs text-blue-300">Available 24/7 for support</p>
                </div>
                <button
                  onClick={handleWhatsApp}
                  className="bg-[#25D366] hover:bg-[#128C7E] p-4 rounded-full transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl group"
                  aria-label="Contact us on WhatsApp"
                >
                  <MessageCircle size={28} className="group-hover:animate-bounce" />
                </button>
              </div>
            </div>

            {/* Designer Watermark */}
            <div className="text-center mt-6 pt-4 border-t border-white/10">
              <p className="text-xs text-blue-300/70">
                Designed by <span className="font-semibold">Ashrith and Saketh</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
