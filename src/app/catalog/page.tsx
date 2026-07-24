"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { FilterBar } from "@/components/FilterBar"
import { ComponentCard } from "@/components/ComponentCard"
import { Loader2 } from "lucide-react"

interface Component {
  id: string
  nom: string
  descripcio: string
  responsable: string | null
  organitzacio: string | null
  nivellMaduresa: string | null
  nivellENS: string | null
  cost: string | null
  documentacioUrl: string | null
  accesUrl: string | null
  tags: string | null
  categoria: { nom: string }
}

interface Category {
  id: string
  nom: string
}

export default function CatalogPage() {
  const [components, setComponents] = useState<Component[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    categoria: "all",
    organitzacio: "all",
    nivellMaduresa: "all",
    nivellENS: "all",
    cost: "all",
    search: "",
  })

  useEffect(() => {
    fetch("/api/categories").then((r) => r.json()).then(setCategories)
  }, [])

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams()
    if (filters.categoria !== "all") params.set("categoria", filters.categoria)
    if (filters.organitzacio !== "all") params.set("organitzacio", filters.organitzacio)
    if (filters.nivellMaduresa !== "all") params.set("nivellMaduresa", filters.nivellMaduresa)
    if (filters.nivellENS !== "all") params.set("nivellENS", filters.nivellENS)
    if (filters.cost !== "all") params.set("cost", filters.cost)
    if (filters.search) params.set("search", filters.search)

    fetch(`/api/components?${params}`)
      .then((r) => r.json())
      .then(setComponents)
      .finally(() => setLoading(false))
  }, [filters])

  return (
    <>
      <Header />
      <main className="flex-1 bg-gencat-grisclar py-8">
        <div className="container mx-auto px-4">
          <h1 className="mb-2 text-3xl font-bold text-gencat-grisfosc">Catàleg de components</h1>
          <p className="mb-8 text-gencat-gris">Explora totes les eines d&apos;IA disponibles al marketplace corporatiu.</p>
          <FilterBar categories={categories} filters={filters} onChange={setFilters} />
          <div className="mt-8">
            {loading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-gencat-vermell" />
              </div>
            ) : components.length === 0 ? (
              <p className="py-12 text-center text-gencat-gris">No s&apos;han trobat components amb els filtres seleccionats.</p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {components.map((comp) => (
                  <ComponentCard key={comp.id} component={comp} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
