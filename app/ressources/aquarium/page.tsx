import type { Metadata } from "next"
import { Aquarium404 } from "@/components/aquarium-404"

// Démo de la page 404 du site, liée depuis /ressources/404. Elle répond 200 :
// noindex, sinon Google la prendrait pour une vraie page (c'est ce que dit le prompt de la ressource).
export const metadata: Metadata = {
  title: "Exemple de page 404 : l'aquarium",
  description: "La page 404 de ce site, à essayer : attrape les chiffres, lance-les dans l'eau, secoue ton téléphone.",
  robots: { index: false, follow: true },
}

export default function AquariumDemoPage() {
  return <Aquarium404 as="div" note="Exemple de page 404" />
}
