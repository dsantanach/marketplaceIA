"use client"

import { useRouter } from "next/navigation"
import { ComponentForm } from "../component-form"

export default function NewComponentPage() {
  const router = useRouter()

  return (
    <ComponentForm
      onSuccess={() => router.push("/admin/components")}
      onCancel={() => router.push("/admin/components")}
    />
  )
}
