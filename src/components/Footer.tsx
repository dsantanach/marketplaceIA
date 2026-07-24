export function Footer() {
  return (
    <footer className="border-t bg-gencat-grisclar py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gencat-vermell">
              <span className="text-xs font-bold text-white">IA</span>
            </div>
            <span className="text-sm text-gencat-gris">Marketplace d&apos;IA · CTTI · Generalitat de Catalunya</span>
          </div>
          <p className="text-xs text-gencat-gris">
            &copy; {new Date().getFullYear()} Centre de Telecomunicacions i Tecnologies de la Informació
          </p>
        </div>
      </div>
    </footer>
  )
}
