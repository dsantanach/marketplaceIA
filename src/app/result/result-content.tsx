"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { ResultCard } from "@/components/ResultCard"
import { Button } from "@/components/ui/button"
import { Loader2, ArrowLeft, AlertCircle } from "lucide-react"

interface ResultData {
  necessitatInterpretada: string
  components: { id: string; nom: string; justificacio: string }[]
  arquitectura: string
  passosInicials: string[]
}

export function ResultContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [data, setData] = useState<ResultData | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!query) {
      setLoading(false)
      return
    }

    fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.error) setError(result.error)
        else setData(result)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [query])

  return (
    <>
      <Link href="/" className="mb-6 inline-flex items-center text-sm text-gencat-vermell hover:underline">
        <ArrowLeft className="mr-1 h-4 w-4" />
        Tornar
      </Link>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="h-10 w-10 animate-spin text-gencat-vermell" />
          <p className="mt-4 text-gencat-gris">Analitzant la teva necessitat...</p>
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center justify-center py-20">
          <AlertCircle className="h-10 w-10 text-destructive" />
          <p className="mt-4 text-destructive">{error}</p>
        </div>
      )}

      {!loading && !error && !data && (
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-gencat-gris">No s&apos;ha proporcionat cap consulta.</p>
          <Link href="/"><Button variant="default" className="mt-4">Torna a l&apos;inici</Button></Link>
        </div>
      )}

      {data && <ResultCard data={data} />}
    </>
  )
}
