"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ComponentForm } from "../component-form"
import { Loader2 } from "lucide-react"

export default function EditComponentPage() {
  const params = useParams()
  const router = useRouter()
  const [component, setComponent] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/components?id=${params.id}`)
      .then((r) => {
        if (!r.ok) throw new Error("No trobat")
        return r.json()
      })
      .then(setComponent)
      .catch(() => setComponent(null))
      .finally(() => setLoading(false))
  }, [params.id])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gencat-vermell" />
      </div>
    )
  }

  if (!component) {
    return <div className="flex min-h-screen items-center justify-center text-gencat-gris">Component no trobat</div>
  }

  return (
    <ComponentForm
      component={component}
      onSuccess={() => router.push("/admin/components")}
      onCancel={() => router.push("/admin/components")}
    />
  )
}
