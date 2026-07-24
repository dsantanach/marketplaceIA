import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { SearchBar } from "@/components/SearchBar"
import { LayoutDashboard, Bot, Search, Sparkles } from "lucide-react"

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-b from-gencat-grisclar to-white py-20">
          <div className="container mx-auto px-4 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gencat-vermell shadow-lg">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-gencat-grisfosc md:text-5xl">
              Marketplace d&apos;IA
            </h1>
            <p className="mx-auto mb-12 max-w-2xl text-lg text-gencat-gris">
              Troba la millor combinació de solucions d&apos;IA per a la teva necessitat.
            </p>
            <SearchBar />
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gencat-vermell/10">
                  <Bot className="h-6 w-6 text-gencat-vermell" />
                </div>
                <h3 className="mb-2 font-semibold text-gencat-grisfosc">Cerca intel·ligent</h3>
                <p className="text-sm text-gencat-gris">
                  Describeix la teva necessitat en llenguatge natural i el nostre motor d&apos;IA trobarà les millors solucions.
                </p>
              </div>
              <div className="rounded-xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gencat-vermell/10">
                  <Search className="h-6 w-6 text-gencat-vermell" />
                </div>
                <h3 className="mb-2 font-semibold text-gencat-grisfosc">Catàleg complet</h3>
                <p className="text-sm text-gencat-gris">
                  Explora totes les eines d&apos;IA disponibles al catàleg corporatiu del CTTI.
                </p>
              </div>
              <div className="rounded-xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gencat-vermell/10">
                  <LayoutDashboard className="h-6 w-6 text-gencat-vermell" />
                </div>
                <h3 className="mb-2 font-semibold text-gencat-grisfosc">Arquitectura recomanada</h3>
                <p className="text-sm text-gencat-gris">
                  Obtén una arquitectura proposada i una guia de començament per a la teva solució.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
