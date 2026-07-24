"use client"

import Link from "next/link"
import { useSession, signIn, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"

export function Header() {
  const { data: session } = useSession()

  return (
    <header className="border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gencat-vermell">
            <span className="text-sm font-bold text-white">IA</span>
          </div>
          <span className="text-lg font-semibold text-gencat-grisfosc">Marketplace d&apos;IA</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/catalog" className="text-sm text-gencat-gris hover:text-gencat-vermell transition-colors">
            Catàleg
          </Link>
          {session?.user ? (
            <>
              <Link href="/admin" className="text-sm text-gencat-gris hover:text-gencat-vermell transition-colors">
                Administració
              </Link>
              <span className="text-sm text-gencat-gris">{session.user.name}</span>
              <Button variant="outline" size="sm" onClick={() => signOut()}>
                Tancar sessió
              </Button>
            </>
          ) : (
            <Button variant="default" size="sm" onClick={() => signIn("azure-ad")}>
              Inicia sessió
            </Button>
          )}
        </nav>
      </div>
    </header>
  )
}
