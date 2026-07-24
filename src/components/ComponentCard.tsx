import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"

interface ComponentCardProps {
  component: {
    id: string
    nom: string
    descripcio: string
    responsable?: string | null
    organitzacio?: string | null
    nivellMaduresa?: string | null
    nivellENS?: string | null
    cost?: string | null
    documentacioUrl?: string | null
    accesUrl?: string | null
    tags?: string | null
    categoria: { nom: string }
  }
}

export function ComponentCard({ component }: ComponentCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{component.nom}</CardTitle>
            <CardDescription className="mt-1">{component.categoria.nom}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm text-gencat-gris">{component.descripcio}</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {component.nivellMaduresa && (
            <Badge variant={component.nivellMaduresa === "Producció" ? "success" : "warning"}>
              {component.nivellMaduresa}
            </Badge>
          )}
          {component.organitzacio && <Badge variant="secondary">{component.organitzacio}</Badge>}
          {component.cost && <Badge variant="outline">{component.cost}</Badge>}
          {component.nivellENS && <Badge variant="outline">ENS: {component.nivellENS}</Badge>}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-gencat-gris">
          {component.responsable && <span>Responsable: {component.responsable}</span>}
          {component.accesUrl && (
            <a href={component.accesUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-gencat-vermell hover:underline">
              Accedir <ExternalLink className="ml-1 h-3 w-3" />
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
