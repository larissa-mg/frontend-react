"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { LogOut, User } from "lucide-react"

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout, isLoading } = useAuth()

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true
    if (path !== "/" && pathname.startsWith(path)) return true
    return false
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <header className="border-b border-border bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href="/">
            <h1 className="text-3xl font-bold text-primary hover:text-primary/80 transition-colors">
              Traditio Poetica
            </h1>
          </Link>
          <nav className="flex gap-4 items-center">
            <Link href="/">
              <Button
                variant={isActive("/") ? "default" : "ghost"}
                className={cn(isActive("/") && "bg-primary text-primary-foreground hover:bg-primary/90")}
              >
                Início
              </Button>
            </Link>
            
            <Link href="/poetas">
              <Button
                variant={isActive("/poetas") ? "default" : "ghost"}
                className={cn(isActive("/poetas") && "bg-primary text-primary-foreground hover:bg-primary/90")}
              >
                Poetas
              </Button>
            </Link>

            {!isLoading && (
              <>
                {user ? (
                  <>
                    <Link href="/cadastrar-poeta">
                      <Button
                        variant={isActive("/cadastrar-poeta") ? "secondary" : "outline"}
                        className={cn(
                          "border-accent text-accent hover:bg-accent hover:text-white bg-transparent",
                          isActive("/cadastrar-poeta") && "bg-accent text-white hover:bg-accent/90",
                        )}
                      >
                        Cadastrar Poeta
                      </Button>
                    </Link>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User size={16} />
                      <span>Olá, {user.nome.split(" ")[0]}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLogout}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <LogOut size={16} className="mr-1" />
                      Sair
                    </Button>
                  </>
                ) : (
                  // Unauthenticated user navigation
                  <>
                    <Link href="/login">
                      <Button
                        variant={isActive("/login") ? "default" : "ghost"}
                        className={cn(isActive("/login") && "bg-primary text-primary-foreground hover:bg-primary/90")}
                      >
                        Entrar
                      </Button>
                    </Link>
                    <Link href="/registro">
                      <Button
                        variant={isActive("/registro") ? "secondary" : "outline"}
                        className={cn(
                          "border-accent text-accent hover:bg-accent hover:text-white bg-transparent",
                          isActive("/registro") && "bg-accent text-white hover:bg-accent/90",
                        )}
                      >
                        Registrar
                      </Button>
                    </Link>
                  </>
                )}
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
