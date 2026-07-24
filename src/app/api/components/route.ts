import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  const categoria = searchParams.get("categoria")
  const organitzacio = searchParams.get("organitzacio")
  const nivellMaduresa = searchParams.get("nivellMaduresa")
  const nivellENS = searchParams.get("nivellENS")
  const cost = searchParams.get("cost")
  const search = searchParams.get("search")

  if (id) {
    const component = await prisma.component.findUnique({
      where: { id },
      include: { categoria: true, casosUs: { include: { casUs: true } } },
    })
    if (!component) return NextResponse.json({ error: "Component no trobat" }, { status: 404 })
    return NextResponse.json(component)
  }

  const where: any = {}

  if (categoria) where.categoriaId = categoria
  if (organitzacio) where.organitzacio = organitzacio
  if (nivellMaduresa) where.nivellMaduresa = nivellMaduresa
  if (nivellENS) where.nivellENS = nivellENS
  if (cost) where.cost = cost
  if (search) {
    where.OR = [
      { nom: { contains: search, mode: "insensitive" } },
      { descripcio: { contains: search, mode: "insensitive" } },
      { tags: { contains: search, mode: "insensitive" } },
    ]
  }

  const components = await prisma.component.findMany({
    where,
    include: { categoria: true, casosUs: { include: { casUs: true } } },
    orderBy: { nom: "asc" },
  })

  return NextResponse.json(components)
}

export async function POST(request: Request) {
  const body = await request.json()
  const { casosUs, ...data } = body

  const component = await prisma.component.create({
    data: {
      nom: data.nom,
      descripcio: data.descripcio,
      responsable: data.responsable,
      organitzacio: data.organitzacio,
      nivellMaduresa: data.nivellMaduresa,
      nivellENS: data.nivellENS,
      cost: data.cost,
      documentacioUrl: data.documentacioUrl,
      accesUrl: data.accesUrl,
      tags: data.tags,
      categoriaId: data.categoriaId,
      casosUs: casosUs?.length
        ? { create: casosUs.map((cuId: string) => ({ casUsId: cuId })) }
        : undefined,
    },
    include: { categoria: true, casosUs: { include: { casUs: true } } },
  })

  return NextResponse.json(component, { status: 201 })
}

export async function PUT(request: Request) {
  const body = await request.json()
  const { casosUs, ...data } = body

  const existing = await prisma.component.findUnique({ where: { id: data.id } })
  if (!existing) {
    return NextResponse.json({ error: "Component no trobat" }, { status: 404 })
  }

  const component = await prisma.component.update({
    where: { id: data.id },
    data: {
      nom: data.nom,
      descripcio: data.descripcio,
      responsable: data.responsable,
      organitzacio: data.organitzacio,
      nivellMaduresa: data.nivellMaduresa,
      nivellENS: data.nivellENS,
      cost: data.cost,
      documentacioUrl: data.documentacioUrl,
      accesUrl: data.accesUrl,
      tags: data.tags,
      categoriaId: data.categoriaId,
    },
    include: { categoria: true, casosUs: { include: { casUs: true } } },
  })

  if (casosUs) {
    await prisma.componentCasUs.deleteMany({ where: { componentId: data.id } })
    for (const cuId of casosUs) {
      await prisma.componentCasUs.create({ data: { componentId: data.id, casUsId: cuId } })
    }
  }

  return NextResponse.json(component)
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "ID requerit" }, { status: 400 })

  await prisma.component.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
