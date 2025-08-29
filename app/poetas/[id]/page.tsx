"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface Poeta {
  id: number
  nome: string
  dataNascimento: string
  biografia: string
}

interface Poema {
  id: number
  titulo: string
  conteudo: string
  dataPublicacao: string
}

export default function PoetaDetailsPage() {
  const params = useParams()
  const poetaId = params.id as string

  const [poeta, setPoeta] = useState<Poeta | null>(null)
  const [poemas, setPoemas] = useState<Poema[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPoetaData = async () => {
      try {
        // Fetch poet details
        const poetaResponse = await fetch(`http://localhost:8080/poetas/findbyid/${poetaId}`)
        if (!poetaResponse.ok) {
          throw new Error("Poeta não encontrado")
        }
        const poetaData = await poetaResponse.json()
        setPoeta(poetaData)

        // Fetch poems by this poet (assuming this endpoint exists)
        try {
          const poemasResponse = await fetch(`http://localhost:8080/poemas/findbypoeta/${poetaId}`)
          if (poemasResponse.ok) {
            const poemasData = await poemasResponse.json()
            setPoemas(poemasData)
          }
        } catch (err) {
          // If poems endpoint doesn't exist, just continue without poems
          console.log("Endpoint de poemas por poeta não disponível")
        }
      } catch (err) {
        console.error("Erro ao buscar dados do poeta:", err)
        setError("Erro ao carregar informações do poeta")
      } finally {
        setLoading(false)
      }
    }

    if (poetaId) {
      fetchPoetaData()
    }
  }, [poetaId])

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

  const calculateAge = (birthDate: string) => {
    try {
      const birth = new Date(birthDate)
      const today = new Date()
      let age = today.getFullYear() - birth.getFullYear()
      const monthDiff = today.getMonth() - birth.getMonth()

      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--
      }

      return age
    } catch {
      return null
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Carregando informações do poeta...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !poeta) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Poeta Não Encontrado</h2>
          <p className="text-muted-foreground mb-6">{error || "O poeta solicitado não foi encontrado."}</p>
          <Link href="/poetas">
            <Button className="bg-primary hover:bg-primary/90">Voltar aos Poetas</Button>
          </Link>
        </div>
      </div>
    )
  }

  const age = calculateAge(poeta.dataNascimento)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <Link href="/poetas" className="text-secondary hover:text-secondary/80 text-sm">
            ← Voltar aos poetas
          </Link>
        </div>

        <div className="space-y-8">
          {/* Poet Header */}
          <Card className="border-orange-light/20">
            <CardHeader className="pb-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="space-y-2">
                  <CardTitle className="text-4xl font-bold text-balance">{poeta.nome}</CardTitle>
                  <CardDescription className="text-lg">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                        Nascido em {formatDate(poeta.dataNascimento)}
                      </Badge>
                      {age && (
                        <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/20">
                          {age} anos
                        </Badge>
                      )}
                    </div>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Biography */}
          <Card className="border-orange-light/20">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">Biografia</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{poeta.biografia}</p>
              </div>
            </CardContent>
          </Card>

          {/* Poems by this poet */}
          {poemas.length > 0 && (
            <Card className="border-orange-light/20">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Poemas</CardTitle>
                <CardDescription>Obras de {poeta.nome} disponíveis na plataforma</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {poemas.map((poema, index) => (
                    <div key={poema.id}>
                      <Link href={`/poemas/${poema.id}`}>
                        <div className="p-4 rounded-lg border border-border/50 hover:border-orange-light/40 transition-all duration-200 hover:shadow-md cursor-pointer group">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                            <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                              {poema.titulo}
                            </h3>
                            <Badge variant="secondary" className="bg-background text-muted-foreground w-fit">
                              {poema.dataPublicacao}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                            {poema.conteudo.substring(0, 120)}...
                          </p>
                        </div>
                      </Link>
                      {index < poemas.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex gap-4 justify-center">
            <Link href="/poetas">
              <Button variant="outline" size="lg">
                Ver Todos os Poetas
              </Button>
            </Link>
            <Link href="/poemas">
              <Button className="bg-primary hover:bg-primary/90" size="lg">
                Explorar Poemas
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
