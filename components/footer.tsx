import { Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Camilo Seguro. Todos los derechos reservados.
          </p>
          
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            Hecho con{" "}
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />{" "}
            en Medellín, Colombia
          </p>
        </div>
      </div>
    </footer>
  )
}
