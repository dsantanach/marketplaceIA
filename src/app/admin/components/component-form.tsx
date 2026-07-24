"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, ArrowLeft, Save } from "lucide-react"
import Link from "next/link"

interface ComponentFormProps {
  component?: any
  onSuccess: () => void
  onCancel: () => void
}

export function ComponentForm({ component, onSuccess, onCancel }: ComponentFormProps) {
  const [categories, setCategories] = useState<any[]>([])
  const [casosUs, setCasosUs] = useState<any[]>([])
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    nom: component?.nom || "",
    descripcio: component?.descripcio || "",
    responsable: component?.responsable || "",
    organitzacio: component?.organitzacio || "",
    nivellMaduresa: component?.nivellMaduresa || "",
    nivellENS: component?.nivellENS || "",
    cost: component?.cost || "",
    documentacioUrl: component?.documentacioUrl || "",
    accesUrl: component?.accesUrl || "",
    tags: component?.tags || "",
    categoriaId: component?.categoriaId || "",
    casosUsIds: component?.casosUs?.map((cu: any) => cu.casUs?.id || cu.casUsId) || [],
  })

  useEffect(() => {
    fetch("/api/categories").then((r) => r.json()).then(setCategories)
    fetch("/api/use-cases").then((r) => r.json()).then(setCasosUs)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const method = component ? "PUT" : "POST"
      const body = { ...form, id: component?.id }
      const res = await fetch("/api/components", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      if (res.ok) onSuccess()
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <Header />
      <main className="flex-1 bg-gencat-grisclar py-8">
        <div className="container mx-auto max-w-2xl px-4">
          <Link href="/admin/components" className="mb-6 inline-flex items-center text-sm text-gencat-vermell hover:underline">
            <ArrowLeft className="mr-1 h-4 w-4" /> Tornar
          </Link>
          <h1 className="mb-6 text-2xl font-bold text-gencat-grisfosc">
            {component ? "Editar component" : "Nou component"}
          </h1>
          <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border bg-white p-6 shadow-sm">
            <div className="space-y-2">
              <Label htmlFor="nom">Nom</Label>
              <Input id="nom" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="descripcio">Descripció</Label>
              <Textarea id="descripcio" value={form.descripcio} onChange={(e) => setForm({ ...form, descripcio: e.target.value })} required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Categoria</Label>
                <Select value={form.categoriaId} onValueChange={(v) => setForm({ ...form, categoriaId: v })}>
                  <SelectTrigger><SelectValue placeholder="Selecciona categoria" /></SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.nom}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Organització</Label>
                <Input value={form.organitzacio} onChange={(e) => setForm({ ...form, organitzacio: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Responsable</Label>
                <Input value={form.responsable} onChange={(e) => setForm({ ...form, responsable: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Cost</Label>
                <Select value={form.cost} onValueChange={(v) => setForm({ ...form, cost: v })}>
                  <SelectTrigger><SelectValue placeholder="Selecciona cost" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Llicència">Llicència</SelectItem>
                    <SelectItem value="Ús">Ús</SelectItem>
                    <SelectItem value="Gratuït">Gratuït</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Nivell de maduresa</Label>
                <Select value={form.nivellMaduresa} onValueChange={(v) => setForm({ ...form, nivellMaduresa: v })}>
                  <SelectTrigger><SelectValue placeholder="Selecciona maduresa" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Producció">Producció</SelectItem>
                    <SelectItem value="Beta">Beta</SelectItem>
                    <SelectItem value="Pilot">Pilot</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Nivell ENS</Label>
                <Select value={form.nivellENS} onValueChange={(v) => setForm({ ...form, nivellENS: v })}>
                  <SelectTrigger><SelectValue placeholder="Nivell ENS" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Alt">Alt</SelectItem>
                    <SelectItem value="Mitjà">Mitjà</SelectItem>
                    <SelectItem value="Baix">Baix</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>URL documentació</Label>
                <Input value={form.documentacioUrl} onChange={(e) => setForm({ ...form, documentacioUrl: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>URL accés</Label>
                <Input value={form.accesUrl} onChange={(e) => setForm({ ...form, accesUrl: e.target.value })} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Tags (separats per comes)</Label>
              <Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="ex: chatbot,atenció,automàtic" />
            </div>
            <div className="space-y-2">
              <Label>Casos d&apos;ús</Label>
              <div className="grid gap-2 sm:grid-cols-2">
                {casosUs.map((cu) => (
                  <label key={cu.id} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={form.casosUsIds.includes(cu.id)}
                      onChange={() => {
                        setForm({
                          ...form,
                          casosUsIds: form.casosUsIds.includes(cu.id)
                            ? form.casosUsIds.filter((id: string) => id !== cu.id)
                            : [...form.casosUsIds, cu.id],
                        })
                      }}
                      className="rounded border-gencat-gris"
                    />
                    {cu.nom}
                  </label>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={onCancel}>Cancel·lar</Button>
              <Button type="submit" disabled={saving} className="bg-gencat-vermell hover:bg-gencat-vermellclar">
                {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                {component ? "Actualitzar" : "Crear component"}
              </Button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
