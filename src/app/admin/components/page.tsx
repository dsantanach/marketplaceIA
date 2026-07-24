"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2, Plus, Pencil, Trash2 } from "lucide-react"

interface Component {
  id: string
  nom: string
  descripcio: string
  organitzacio: string | null
  nivellMaduresa: string | null
  cost: string | null
  categoria: { nom: string }
}

export default function AdminComponentsPage() {
  const [components, setComponents] = useState<Component[]>([])
  const [loading, setLoading] = useState(true)

  function load() {
    setLoading(true)
    fetch("/api/components")
      .then((r) => r.json())
      .then(setComponents)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  async function handleDelete(id: string) {
    if (!confirm("Estàs segur d'eliminar aquest component?")) return
    await fetch(`/api/components?id=${id}`, { method: "DELETE" })
    load()
  }

  return (
    <>
      <Header />
      <main className="flex-1 bg-gencat-grisclar py-8">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gencat-grisfosc">Components</h1>
              <p className="text-gencat-gris">Gestiona els components del catàleg d&apos;IA</p>
            </div>
            <Link href="/admin/components/new">
              <Button className="bg-gencat-vermell hover:bg-gencat-vermellclar">
                <Plus className="mr-2 h-4 w-4" /> Nou component
              </Button>
            </Link>
          </div>
          {loading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-gencat-vermell" /></div>
          ) : (
            <div className="space-y-3">
              {components.map((comp) => (
                <Card key={comp.id}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <h3 className="font-semibold text-gencat-grisfosc">{comp.nom}</h3>
                      <div className="mt-1 flex items-center gap-2 text-sm text-gencat-gris">
                        <span>{comp.categoria.nom}</span>
                        {comp.organitzacio && <><span>·</span><span>{comp.organitzacio}</span></>}
                        {comp.nivellMaduresa && <Badge variant="outline" className="text-xs">{comp.nivellMaduresa}</Badge>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/admin/components/${comp.id}`}>
                        <Button variant="outline" size="sm"><Pencil className="h-4 w-4" /></Button>
                      </Link>
                      <Button variant="destructive" size="sm" onClick={() => handleDelete(comp.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {components.length === 0 && <p className="py-12 text-center text-gencat-gris">No hi ha components.</p>}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
