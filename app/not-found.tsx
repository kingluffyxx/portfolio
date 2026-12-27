import { RootDocument } from "@/components/root-document"
import { Aquarium404 } from "@/components/aquarium-404"

// Le layout racine ne pose pas de <html> : la page 404 apporte le sien
export default function NotFound() {
  return (
    <RootDocument lang="fr">
      <Aquarium404 />
    </RootDocument>
  )
}
