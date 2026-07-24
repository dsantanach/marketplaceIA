import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const categories = await prisma.categoria.findMany({
    orderBy: { nom: "asc" },
    include: { _count: { select: { components: true } } },
  })
  return NextResponse.json(categories)
}

export async function POST(request: Request) {
  const body = await request.json()
  const categoria = await prisma.categoria.create({ data: { nom: body.nom, descripcio: body.descripcio } })
  return NextResponse.json(categoria, { status: 201 })
}

export async function PUT(request: Request) {
  const body = await request.json()
  const categoria = await prisma.categoria.update({
    where: { id: body.id },
    data: { nom: body.nom, descripcio: body.descripcio },
  })
  return NextResponse.json(categoria)
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "ID requerit" }, { status: 400 })
  await prisma.categoria.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
