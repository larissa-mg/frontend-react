"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useAuth } from "@/contexts/auth-context"

interface Poeta {
  id: number
  nome: string
  dataNascimento: string
  biografia: string
}

export default function PoetasPage() {
  const { user } = useAuth()
  const [poetas, setPoetas] = useState<Poeta[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPoetas = async () => {
      try {
        const response = await fetch("http://localhost:8080/poetas/findall")
        if (!response.ok) {
          throw new Error("Erro ao carregar poetas")
        }
        const data = await response.json()
        setPoetas(data)
      } catch (err) {
        console.error("Erro ao buscar poetas:", err)
        setError("Erro ao carregar a lista de poetas")
      } finally {
        setLoading(false)
      }
    }

    fetchPoetas()
  }, [])

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    } catch {
      return dateString
    }
  }

  const truncateBiografia = (biografia: string, maxLength = 150) => {
    if (biografia.length <= maxLength) return biografia
    return biografia.substring(0, maxLength).trim() + "..."
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Carregando poetas...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Erro ao Carregar</h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <Button onClick={() => window.location.reload()} className="bg-primary hover:bg-primary/90">
            Tentar Novamente
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-balance mb-2">Poetas</h1>
            <p className="text-xl text-muted-foreground">
              Conheça os grandes nomes da literatura que fazem parte da nossa plataforma
            </p>
          </div>
          {user && (
            <Link href="/cadastrar-poeta">
              <Button className="bg-primary hover:bg-primary/90 whitespace-nowrap">Cadastrar Poeta</Button>
            </Link>
          )}
        </div>

        {poetas.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-2xl font-semibold mb-4">Nenhum poeta encontrado</h3>
            <p className="text-muted-foreground mb-6">Ainda não há poetas cadastrados na plataforma.</p>
            {user && (
              <Link href="/cadastrar-poeta">
                <Button className="bg-primary hover:bg-primary/90">Cadastrar Primeiro Poeta</Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {poetas.map((poeta) => (
              <Link key={poeta.id} href={`/poetas/${poeta.id}`}>
                <Card className="h-full border-orange-light/20 hover:border-orange-light/40 transition-all duration-200 hover:shadow-lg cursor-pointer group">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-xl font-bold text-balance group-hover:text-primary transition-colors">
                      {poeta.nome}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                        Nascido em {formatDate(poeta.dataNascimento)}
                      </Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {truncateBiografia(poeta.biografia)}
                    </p>
                    <div className="mt-4 pt-3 border-t border-border/50">
                      <span className="text-xs text-primary font-medium group-hover:text-primary/80 transition-colors">
                        Ver biografia completa →
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Total de {poetas.length} poeta{poetas.length !== 1 ? "s" : ""} cadastrado{poetas.length !== 1 ? "s" : ""}
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
