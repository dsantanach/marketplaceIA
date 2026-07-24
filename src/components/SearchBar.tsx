"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Loader2 } from "lucide-react"

export function SearchBar() {
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit() {
    if (!query.trim()) return
    setLoading(true)
    router.push(`/result?q=${encodeURIComponent(query)}`)
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div className="relative">
        <Textarea
          placeholder="Explica què vols resoldre"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-h-[120px] resize-none border-2 border-gencat-grisclar p-4 text-base shadow-sm focus:border-gencat-vermell"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              handleSubmit()
            }
          }}
        />
      </div>
      <div className="flex justify-center">
        <Button
          size="lg"
          onClick={handleSubmit}
          disabled={loading || !query.trim()}
          className="bg-gencat-vermell hover:bg-gencat-vermellclar text-white px-8 py-6 text-base"
        >
          {loading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-5 w-5" />
          )}
          Obtenir recomanació
        </Button>
      </div>
    </div>
  )
}
