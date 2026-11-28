type ProductTitleColors = {
  onLight: string
  onDark: string
}

const productTitleColors: Record<string, ProductTitleColors> = {
  "mi-sum-vit": { onLight: "#00002C", onDark: "#B7D0FF" },
  "boon-fol": { onLight: "#000025", onDark: "#B7C7FF" },
  "mi-cal-zm": { onLight: "#022275", onDark: "#B4C8FF" },
  "mi-cal-k2": { onLight: "#1A2660", onDark: "#B6C4FF" },
  "mi-l-gest": { onLight: "#003087", onDark: "#B6C8FF" },
  "mi-d-max": { onLight: "#003087", onDark: "#B6C8FF" },
  "glycy-max-d3": { onLight: "#00104B", onDark: "#B5C7FF" },
  "ferti-fa-q10": { onLight: "#081740", onDark: "#B6C7FF" },
  "doxy-mil-od": { onLight: "#030E2E", onDark: "#B7C7FF" },
  "doxy-mil": { onLight: "#00276C", onDark: "#B2CBFF" },
  "etomil-90": { onLight: "#06192C", onDark: "#D1D5DB" },
  "etomil-mr": { onLight: "#0A2059", onDark: "#B5C9FF" },
  "prixsun-d3": { onLight: "#1C4D78", onDark: "#C2DEFB" },
}

export function getProductTitleColors(slug: string): ProductTitleColors | undefined {
  return productTitleColors[slug]
}
