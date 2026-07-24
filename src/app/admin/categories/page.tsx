"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Loader2, Plus, Pencil, Trash2 } from "lucide-react"

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editItem, setEditItem] = useState<any>(null)
  const [form, setForm] = useState({ nom: "", descripcio: "" })
  const [open, setOpen] = useState(false)

  function load() {
    setLoading(true)
    fetch("/api/categories").then((r) => r.json()).then(setCategories).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  async function handleSave() {
    const method = editItem ? "PUT" : "POST"
    const body = editItem ? { id: editItem.id, ...form } : form
    await fetch("/api/categories", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
    setOpen(false)
    setEditItem(null)
    setForm({ nom: "", descripcio: "" })
    load()
  }

  function handleEdit(cat: any) {
    setEditItem(cat)
    setForm({ nom: cat.nom, descripcio: cat.descripcio || "" })
    setOpen(true)
  }

  function handleNew() {
    setEditItem(null)
    setForm({ nom: "", descripcio: "" })
    setOpen(true)
  }

  async function handleDelete(id: string) {
    if (!confirm("Estàs segur?")) return
    await fetch(`/api/categories?id=${id}`, { method: "DELETE" })
    load()
  }

  return (
    <>
      <Header />
      <main className="flex-1 bg-gencat-grisclar py-8">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gencat-grisfosc">Categories</h1>
              <p className="text-gencat-gris">Gestiona les categories del catàleg</p>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleNew} className="bg-gencat-vermell hover:bg-gencat-vermellclar">
                  <Plus className="mr-2 h-4 w-4" /> Nova categoria
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editItem ? "Editar categoria" : "Nova categoria"}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Nom</Label>
                    <Input value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label>Descripció</Label>
                    <Input value={form.descripcio} onChange={(e) => setForm({ ...form, descripcio: e.target.value })} />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <DialogClose asChild>
                    <Button variant="outline">Cancel·lar</Button>
                  </DialogClose>
                  <Button onClick={handleSave} className="bg-gencat-vermell hover:bg-gencat-vermellclar">
                    {editItem ? "Actualitzar" : "Crear"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          {loading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-gencat-vermell" /></div>
          ) : (
            <div className="space-y-3">
              {categories.map((cat) => (
                <Card key={cat.id}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <h3 className="font-semibold text-gencat-grisfosc">{cat.nom}</h3>
                      <p className="text-sm text-gencat-gris">{cat.descripcio || "Sense descripció"}</p>
                      <p className="text-xs text-gencat-gris">{cat._count?.components || 0} components</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(cat)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDelete(cat.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
