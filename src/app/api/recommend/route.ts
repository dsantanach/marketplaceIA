import { NextResponse } from "next/server"
import OpenAI from "openai"
import { prisma } from "@/lib/prisma"

const client = new OpenAI({
  apiKey: process.env.AZURE_OPENAI_API_KEY,
  baseURL: `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.AZURE_OPENAI_DEPLOYMENT}`,
  defaultQuery: { "api-version": process.env.AZURE_OPENAI_API_VERSION },
  defaultHeaders: { "api-key": process.env.AZURE_OPENAI_API_KEY },
})

export async function POST(request: Request) {
  try {
    const { query } = await request.json()
    if (!query?.trim()) {
      return NextResponse.json({ error: "La consulta és requerida" }, { status: 400 })
    }

    const components = await prisma.component.findMany({
      include: { categoria: true, casosUs: { include: { casUs: true } } },
      orderBy: { nom: "asc" },
    })

    const catalog = components.map((c) => ({
      id: c.id,
      nom: c.nom,
      descripcio: c.descripcio,
      categoria: c.categoria.nom,
      organitzacio: c.organitzacio,
      nivellMaduresa: c.nivellMaduresa,
      nivellENS: c.nivellENS,
      cost: c.cost,
      casosUs: c.casosUs.map((cu) => cu.casUs.nom),
      tags: c.tags?.split(",").map((t) => t.trim()) || [],
    }))

    const systemPrompt = `Ets un assistent expert en solucions d'IA corporatives per a la Generalitat de Catalunya.
El teu objectiu és recomanar components del catàleg corporatiu d'IA basant-te en la necessitat de l'usuari.

Catàleg disponible:
${JSON.stringify(catalog, null, 2)}

Respon ÚNICAMENT amb un objecte JSON amb aquesta estructura exacta, sense markdown ni explicacions:
{
  "necessitatInterpretada": "descripció en català de la necessitat interpretada",
  "components": [{"id": "id-del-component", "nom": "nom", "justificacio": "per què aquest component"}],
  "arquitectura": "descripció de l'arquitectura proposada en català",
  "passosInicials": ["pas 1", "pas 2", "pas 3"]
}

Selecciona els components més rellevants del catàleg. Mínim 1, màxim 5 components.`

    const response = await client.chat.completions.create({
      model: process.env.AZURE_OPENAI_DEPLOYMENT || "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: query },
      ],
      temperature: 0.3,
      max_tokens: 2000,
    })

    const content = response.choices[0]?.message?.content || ""
    const cleaned = content.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim()
    const result = JSON.parse(cleaned)

    return NextResponse.json(result)
  } catch (error: any) {
    console.error("Error recommend:", error)
    return NextResponse.json(
      { error: "Error en generar la recomanació", detail: error.message },
      { status: 500 }
    )
  }
}
