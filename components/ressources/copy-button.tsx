"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CopyButton({ text, label = "Copier le prompt" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle")

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState("done")
      setTimeout(() => setState("idle"), 2000)
    } catch {
      // Certains navigateurs intégrés (Instagram) refusent le presse-papier : le texte reste sélectionnable
      setState("error")
    }
  }

  return (
    <Button size="sm" onClick={copy}>
      {state === "done" ? (
        <Check className="mr-2 w-3.5 h-3.5" />
      ) : (
        <Copy className="mr-2 w-3.5 h-3.5" />
      )}
      <span aria-live="polite">
        {state === "done"
          ? "Copié"
          : state === "error"
            ? "Touche le texte pour le sélectionner"
            : label}
      </span>
    </Button>
  )
}
