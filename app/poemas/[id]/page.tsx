"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface Usuario {
  id: number
  nome: string
  email: string
}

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

interface Comentario {
  id: number
  conteudo: string
  dataPublicacao: string
  usuario: Usuario
}

interface Poema {
  id: number
  titulo: string
  conteudo: string
  dataPublicacao: string
  poeta: Poeta
  categorias: Categoria[]
  comentarios: Comentario[]
}

export default function PoemaDetailsPage() {
  const params = useParams()
  const poemaId = params.id as string

  const [poema, setPoema] = useState<Poema | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [comentarioTexto, setComentarioTexto] = useState("")
  const [nomeUsuario, setNomeUsuario] = useState("")
  const [enviandoComentario, setEnviandoComentario] = useState(false)

  useEffect(() => {
    const fetchPoema = async () => {
      try {
        const response = await fetch(`http://localhost:8080/poemas/findbyid/${poemaId}`)
        if (!response.ok) {
          throw new Error("Poema não encontrado")
        }
        const data = await response.json()
        setPoema(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro desconhecido")
        console.error("Erro ao buscar poema:", err)
      } finally {
        setLoading(false)
      }
    }

    if (poemaId) {
      fetchPoema()
    }
  }, [poemaId])

  const handleSubmitComentario = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!comentarioTexto.trim() || !nomeUsuario.trim()) {
      alert("Por favor, preencha todos os campos")
      return
    }

    setEnviandoComentario(true)

    try {
      const comentarioData = {
        conteudo: comentarioTexto.trim(),
        poemaId: Number.parseInt(poemaId),
        usuarioId: 1,
        usuario: {
          nome: nomeUsuario.trim(),
        },
      }

      const response = await fetch("http://localhost:8080/comentarios/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(comentarioData),
      })

      if (!response.ok) {
        throw new Error("Erro ao salvar comentário")
      }

      const updatedPoemaResponse = await fetch(`http://localhost:8080/poemas/findbyid/${poemaId}`)
      if (updatedPoemaResponse.ok) {
        const updatedPoema = await updatedPoemaResponse.json()
        setPoema(updatedPoema)
      }

      setComentarioTexto("")
      setNomeUsuario("")
    } catch (err) {
      console.error("Erro ao enviar comentário:", err)
      alert("Erro ao enviar comentário. Tente novamente.")
    } finally {
      setEnviandoComentario(false)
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
              <p className="text-muted-foreground">Carregando poema...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !poema) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="text-destructive text-lg mb-4">Poema não encontrado</div>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Link href="/poemas">
              <Button variant="outline">Voltar aos Poemas</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <Link href="/poemas" className="text-secondary hover:text-secondary/80 text-sm">
            ← Voltar aos poemas
          </Link>
        </div>

        <article className="mb-12">
          <Card className="border-orange-light/20">
            <CardHeader className="pb-6">
              <div className="space-y-4">
                <CardTitle className="text-4xl font-bold text-balance leading-tight">{poema.titulo}</CardTitle>
                <CardDescription className="text-lg">
                  <span className="text-secondary font-medium">por {poema.poeta.nome}</span>
                  <span className="text-muted-foreground ml-4">
                    Publicado em {new Date(poema.dataPublicacao).getFullYear()}
                  </span>
                </CardDescription>

                {poema.categorias && poema.categorias.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {poema.categorias.map((categoria) => (
                      <Badge
                        key={categoria.id}
                        variant="secondary"
                        className="bg-accent/10 text-accent hover:bg-accent/20"
                      >
                        {categoria.nome}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose prose-lg max-w-none">
                <div className="whitespace-pre-line text-foreground leading-relaxed text-pretty">{poema.conteudo}</div>
              </div>
            </CardContent>
          </Card>
        </article>

        <Separator className="my-12" />

        <section>
          <h2 className="text-2xl font-bold mb-6">Comentários ({poema.comentarios?.length || 0})</h2>

          <Card className="mb-8 border-pink/20">
            <CardHeader>
              <CardTitle className="text-lg">Deixe seu comentário</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitComentario} className="space-y-4">
                <div>
                  <Label htmlFor="nome">Seu nome</Label>
                  <Input
                    id="nome"
                    type="text"
                    value={nomeUsuario}
                    onChange={(e) => setNomeUsuario(e.target.value)}
                    placeholder="Insira seu nome"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="comentario">Comentário</Label>
                  <Textarea
                    id="comentario"
                    value={comentarioTexto}
                    onChange={(e) => setComentarioTexto(e.target.value)}
                    placeholder="Insira seu comentário"
                    rows={4}
                    required
                  />
                </div>
                <Button type="submit" disabled={enviandoComentario} className="bg-accent hover:bg-accent/90">
                  {enviandoComentario ? "Enviando..." : "Enviar Comentário"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-4">
            {poema.comentarios && poema.comentarios.length > 0 ? (
              poema.comentarios.map((comentario) => (
                <Card key={comentario.id} className="border-pink-matte/20">
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-pink-matte">{comentario.usuario.nome}</span>
                        <span className="text-sm text-muted-foreground">
                          {new Date(comentario.dataPublicacao).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                      <p className="text-foreground leading-relaxed text-pretty">{comentario.conteudo}</p>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Ainda não há comentários. Seja o primeiro a comentar!</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
