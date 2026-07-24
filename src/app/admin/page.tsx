"use client"

import Link from "next/link"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Box, Tags, GitBranch } from "lucide-react"

export default function AdminPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-gencat-grisclar py-8">
        <div className="container mx-auto px-4">
          <h1 className="mb-2 text-3xl font-bold text-gencat-grisfosc">Administració</h1>
          <p className="mb-8 text-gencat-gris">Gestiona el catàleg de components, categories i casos d&apos;ús.</p>
          <div className="grid gap-6 md:grid-cols-3">
            <Link href="/admin/components">
              <Card className="transition-shadow hover:shadow-md cursor-pointer">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-gencat-vermell/10">
                    <Box className="h-6 w-6 text-gencat-vermell" />
                  </div>
                  <CardTitle>Components</CardTitle>
                  <CardDescription>Gestiona els components d&apos;IA del catàleg</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gencat-vermell">Crear, editar i eliminar components →</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/admin/categories">
              <Card className="transition-shadow hover:shadow-md cursor-pointer">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-gencat-vermell/10">
                    <Tags className="h-6 w-6 text-gencat-vermell" />
                  </div>
                  <CardTitle>Categories</CardTitle>
                  <CardDescription>Gestiona les categories del catàleg</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gencat-vermell">Crear, editar i eliminar categories →</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/admin/use-cases">
              <Card className="transition-shadow hover:shadow-md cursor-pointer">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-gencat-vermell/10">
                    <GitBranch className="h-6 w-6 text-gencat-vermell" />
                  </div>
                  <CardTitle>Casos d&apos;ús</CardTitle>
                  <CardDescription>Gestiona els casos d&apos;ús del catàleg</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gencat-vermell">Crear, editar i eliminar casos d&apos;ús →</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
