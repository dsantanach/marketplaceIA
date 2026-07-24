"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface FilterBarProps {
  categories: { id: string; nom: string }[]
  filters: { categoria: string; organitzacio: string; nivellMaduresa: string; nivellENS: string; cost: string; search: string }
  onChange: (filters: any) => void
}

export function FilterBar({ categories, filters, onChange }: FilterBarProps) {
  return (
    <div className="space-y-4 rounded-xl border bg-white p-4 shadow-sm">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gencat-gris" />
        <Input
          placeholder="Cerca components..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="pl-9"
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Select value={filters.categoria} onValueChange={(v) => onChange({ ...filters, categoria: v })}>
          <SelectTrigger><SelectValue placeholder="Categoria" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Totes les categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>{cat.nom}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filters.organitzacio} onValueChange={(v) => onChange({ ...filters, organitzacio: v })}>
          <SelectTrigger><SelectValue placeholder="Organització" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Totes</SelectItem>
            <SelectItem value="Microsoft">Microsoft</SelectItem>
            <SelectItem value="Databricks">Databricks</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filters.nivellMaduresa} onValueChange={(v) => onChange({ ...filters, nivellMaduresa: v })}>
          <SelectTrigger><SelectValue placeholder="Maduresa" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tots</SelectItem>
            <SelectItem value="Producció">Producció</SelectItem>
            <SelectItem value="Beta">Beta</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filters.cost} onValueChange={(v) => onChange({ ...filters, cost: v })}>
          <SelectTrigger><SelectValue placeholder="Cost" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tots</SelectItem>
            <SelectItem value="Llicència">Llicència</SelectItem>
            <SelectItem value="Ús">Ús</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
