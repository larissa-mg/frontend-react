"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface Poeta {
  id: number
  nome: string
  dataNascimento: string
  biografia: string
}

interface Categoria {
  id: number
  nome: string
  descricao: string
}

interface Poema {
  id: number
  titulo: string
  conteudo: string
  dataPublicacao: string
  poeta: Poeta
  categorias: Categoria[]
}

export default function PoemasPage() {
  const [poemas, setPoemas] = useState<Poema[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPoemas = async () => {
      try {
        const response = await fetch("http://localhost:8080/poemas/findall")
        if (!response.ok) {
          throw new Error("Erro ao carregar poemas")
        }
        const data = await response.json()
        setPoemas(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro desconhecido")
        console.error("Erro ao buscar poemas:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchPoemas()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Carregando poemas...</p>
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
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="text-destructive text-lg mb-4">Erro ao carregar poemas</div>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Button onClick={() => window.location.reload()} variant="outline">
              Tentar Novamente
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-balance mb-4">Todos os Poemas</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Explore nossa coleção de poemas de diversos autores e épocas
          </p>
        </div>

        {poemas.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground mb-6">Nenhum poema encontrado</p>
            <Link href="/criar-poema">
              <Button size="lg">Seja o primeiro a publicar um poema</Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {poemas.map((poema) => (
              <Card
                key={poema.id}
                className="hover:shadow-lg transition-all duration-200 border-orange-light/20 hover:border-orange-light/40 group"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-xl text-balance group-hover:text-primary transition-colors">
                      <Link href={`/poemas/${poema.id}`} className="hover:underline">
                        {poema.titulo}
                      </Link>
                    </CardTitle>
                  </div>
                  <CardDescription className="text-secondary font-medium">por {poema.poeta.nome}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Preview do conteúdo */}
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {poema.conteudo.length > 150 ? `${poema.conteudo.substring(0, 150)}...` : poema.conteudo}
                    </p>

                    {/* Categorias */}
                    {poema.categorias && poema.categorias.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {poema.categorias.slice(0, 3).map((categoria) => (
                          <Badge
                            key={categoria.id}
                            variant="secondary"
                            className="text-xs bg-accent/10 text-accent hover:bg-accent/20"
                          >
                            {categoria.nome}
                          </Badge>
                        ))}
                        {poema.categorias.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{poema.categorias.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}

                    {/* Data de publicação */}
                    <div className="flex items-center justify-between pt-2 border-t border-border/50">
                      <span className="text-xs text-muted-foreground">
                        Publicado em {new Date(poema.dataPublicacao).getFullYear()}
                      </span>
                      <Link href={`/poemas/${poema.id}`}>
                        <Button size="sm" variant="ghost" className="text-primary hover:text-primary/80">
                          Ler mais →
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {poemas.length > 0 && (
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              Mostrando {poemas.length} poema{poemas.length !== 1 ? "s" : ""}
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
