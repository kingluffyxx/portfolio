import Link from "next/link"
import { RootDocument } from "@/components/root-document"

// Le layout racine ne pose pas de <html> : la page 404 apporte le sien
export default function NotFound() {
  return (
    <RootDocument lang="fr">
      <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-6xl font-bold">404</h1>
        <p className="text-muted-foreground">{"Cette page n'existe pas. This page doesn't exist."}</p>
        <Link href="/" className="text-primary underline underline-offset-4">
          {"Retour à l'accueil"}
        </Link>
      </main>
    </RootDocument>
  )
}
