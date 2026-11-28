# Milun Healthcare

A modern, SEO-optimized pharmaceutical website built with Next.js 15, showcasing healthcare products with comprehensive information and stunning UI.

## 🚀 Features

- **11 Catalog Items, 13 Product Detail Records** - Mi L Gest and Mi D Max are not currently listed; PrixSun-D3 is listed as coming soon.
- **Dynamic Product Pages** - Individual pages for each product with full specifications
- **SEO Optimized** - Meta tags, OpenGraph, Twitter Cards, JSON-LD structured data
- **Dynamic Sitemap** - Auto-generated XML sitemap for search engines
- **Responsive Design** - Mobile-friendly UI built with Tailwind CSS
- **Image Carousels** - Interactive product image galleries
- **Contact Integration** - WhatsApp and contact form CTAs

## 📦 Products

1. **My Sum Vit™** - Multivitamin & Antioxidant Supplement
2. **Boon Fol™** - Folic Acid Support
3. **Mi Cal ZM™** - Calcium, Vitamin D3, Magnesium & Zinc
4. **Mi Cal K2™** - Complete Bone Health & Calcium Supplement
5. **Mi L Gest™** - Pregnancy Support & Luteal Phase Supplement
6. **Mi D Max™** - Vitamin D3 & Calcium Supplement
7. **GLYCY MAX D3™** - Vitamin D3, Calcium & Glycine Complex
8. **MUST Q10™** - Fertility & Reproductive Health Support
9. **Doxy Mil-OD™** - Pregnancy Nausea & Vomiting Relief
10. **Doxy Mil™** - Pregnancy Nausea & Vomiting Relief
11. **Etomil-90™** - Advanced COX-2 Inhibitor Pain Relief
12. **EtoMil MR™** - Pain Relief & Muscle Relaxation
13. **PRIXSUN-D3™** - Vitamin D3 Oral Syrup, 60,000 I.U. per 5 mL; four-bottle pack (coming soon)

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI + shadcn/ui
- **Icons:** Lucide React
- **Package Manager:** npm

## 📋 Getting Started

### Prerequisites

- Node.js 18+ 
- npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 📁 Project Structure

```
milunhealthcare/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── robots.ts           # Dynamic robots.txt
│   ├── products/
│   │   ├── page.tsx        # Products listing
│   │   └── [slug]/
│   │       ├── layout.tsx  # Product detail layout (SEO metadata)
│   │       └── page.tsx    # Dynamic product detail pages
│   └── sitemap.ts          # Dynamic XML sitemap
├── components/
│   ├── ui/                 # Reusable UI components
├── lib/
│   ├── products.ts         # Product data source
│   └── utils.ts            # Utility functions
├── public/
│   ├── logo.png            # Company logo
│   ├── SCROLL/             # Product portfolio images
│   └── *.jpeg, *.jpg       # Product detail images
```

## 🔍 SEO Features

- **Dynamic Meta Tags** - Title, description, keywords for each page
- **OpenGraph Tags** - Social media sharing optimization
- **Twitter Cards** - Twitter-specific meta tags
- **Canonical URLs** - Prevent duplicate content issues
- **JSON-LD Schema** - Product structured data for rich snippets
- **XML Sitemap** - `/sitemap.xml` for search engine crawling
- **Robots.txt** - Search engine crawling guidelines

## 🌐 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/milunhealthcare)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Deploy to Netlify

1. Push code to GitHub
2. Connect repository in Netlify
3. Deploy with default settings

## 📝 Configuration

Set `NEXT_PUBLIC_SITE_URL` to the canonical website origin when deploying to a
different domain. It is used for canonical metadata, structured data, and the
sitemap; the default is `https://milunhealthcare.in`.

## 📞 Contact

- **Website:** https://milunhealthcare.in
- **WhatsApp:** +91 9490370472
- **Manufacturer:** Milun Pharmaceuticals Limited

## 📄 License

This project is private and proprietary.

## 🙏 Acknowledgments

Built with ❤️ using modern web technologies for healthcare excellence.
