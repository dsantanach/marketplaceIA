import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Lightbulb, Building2, Layers, ListChecks, Sparkles } from "lucide-react"

interface Component {
  id: string
  nom: string
  justificacio: string
}

interface ResultData {
  necessitatInterpretada: string
  components: Component[]
  arquitectura: string
  passosInicials: string[]
}

export function ResultCard({ data }: { data: ResultData }) {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-gencat-vermell" />
            <CardTitle>Necessitat interpretada</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-gencat-grisfosc">{data.necessitatInterpretada}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-gencat-vermell" />
            <CardTitle>Components recomanats</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.components.map((comp) => (
              <div key={comp.id} className="rounded-lg border bg-gencat-grisclar/50 p-4">
                <div className="mb-1 flex items-center gap-2">
                  <Badge variant="default" className="bg-gencat-vermell">{comp.nom}</Badge>
                </div>
                <p className="text-sm text-gencat-gris">{comp.justificacio}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-gencat-vermell" />
            <CardTitle>Arquitectura proposada</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-gencat-grisfosc whitespace-pre-line">{data.arquitectura}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-gencat-vermell" />
            <CardTitle>Guia de començament</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ol className="list-inside list-decimal space-y-2">
            {data.passosInicials.map((pas, i) => (
              <li key={i} className="text-gencat-grisfosc">{pas}</li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </div>
  )
}
