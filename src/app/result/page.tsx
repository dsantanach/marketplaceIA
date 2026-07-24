import { Suspense } from "react"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { ResultContent } from "./result-content"
import { Loader2 } from "lucide-react"

export default function ResultPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-gencat-grisclar py-8">
        <div className="container mx-auto max-w-4xl px-4">
          <Suspense
            fallback={
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="h-10 w-10 animate-spin text-gencat-vermell" />
                <p className="mt-4 text-gencat-gris">Carregant...</p>
              </div>
            }
          >
            <ResultContent />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  )
}
