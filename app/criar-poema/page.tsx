"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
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

interface Categoria {
  id: number
  nome: string
  descricao: string
}

export default function CriarPoemaPage() {
  const router = useRouter()
  const { user } = useAuth()

  // Form state
  const [titulo, setTitulo] = useState("")
  const [conteudo, setConteudo] = useState("")
  const [anoPublicacao, setAnoPublicacao] = useState("")
  const [poetaId, setPoetaId] = useState<string>("")
  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState<number[]>([])

  // Data state
  const [poetas, setPoetas] = useState<Poeta[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loading, setLoading] = useState(true)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [poetasResponse, categoriasResponse] = await Promise.all([
          fetch("http://localhost:8080/poetas/findall").catch(() => ({ ok: false })),
          fetch("http://localhost:8080/categorias/findall").catch(() => ({ ok: false })),
        ])

        if (poetasResponse.ok) {
          const poetasData = await poetasResponse.json()
          setPoetas(poetasData)
        }

        if (categoriasResponse.ok) {
          const categoriasData = await categoriasResponse.json()
          setCategorias(categoriasData)
        }
      } catch (err) {
        console.error("Erro ao carregar dados:", err)
        setError("Erro ao carregar dados necessários")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleCategoriaChange = (categoriaId: number, checked: boolean) => {
    if (checked) {
      setCategoriasSelecionadas([...categoriasSelecionadas, categoriaId])
    } else {
      setCategoriasSelecionadas(categoriasSelecionadas.filter((id) => id !== categoriaId))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!titulo.trim() || !conteudo.trim() || !poetaId || !anoPublicacao) {
      alert("Por favor, preencha todos os campos obrigatórios")
      return
    }

    if (!user) {
      alert("Você precisa estar logado para criar um poema")
      router.push("/login")
      return
    }

    setEnviando(true)

    try {
      const poemaData = {
        titulo: titulo.trim(),
        conteudo: conteudo.trim(),
        poetaId: Number.parseInt(poetaId),
        usuarioId: user.id,
        categoriaIds: categoriasSelecionadas,
        dataPublicacao: anoPublicacao,
      }

      const response = await fetch("http://localhost:8080/poemas/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(poemaData),
      })

      if (!response.ok) {
        throw new Error("Erro ao salvar poema")
      }

      const savedPoema = await response.json()

      router.push(`/poemas/${savedPoema.id}`)
    } catch (err) {
      console.error("Erro ao salvar poema:", err)
      alert("Erro ao salvar poema. Tente novamente.")
    } finally {
      setEnviando(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Acesso Restrito</h2>
          <p className="text-muted-foreground mb-6">Você precisa estar logado para criar um poema.</p>
          <Link href="/login">
            <Button className="bg-primary hover:bg-primary/90">Fazer Login</Button>
          </Link>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Carregando formulário...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="mb-8">
          <Link href="/poemas" className="text-secondary hover:text-secondary/80 text-sm">
            ← Voltar aos poemas
          </Link>
        </div>

        <Card className="border-orange-light/20">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-balance">Inserir Poema</CardTitle>
            <CardDescription className="text-lg">
              Preencha os campos abaixo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="titulo" className="text-base font-medium">
                  Título do Poema *
                </Label>
                <Input
                  id="titulo"
                  type="text"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Insira o título do poema"
                  required
                  className="text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="conteudo" className="text-base font-medium">
                  Conteúdo do Poema *
                </Label>
                <Textarea
                  id="conteudo"
                  value={conteudo}
                  onChange={(e) => setConteudo(e.target.value)}
                  placeholder="Insira o poema"
                  rows={12}
                  required
                  className="text-base leading-relaxed"
                />
                <p className="text-sm text-muted-foreground">
                  Dica: Use quebras de linha para separar versos e estrofes
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="anoPublicacao" className="text-base font-medium">
                  Ano de Publicação *
                </Label>
                <Input
                  id="anoPublicacao"
                  type="number"
                  min="1000"
                  max="2100"
                  value={anoPublicacao}
                  onChange={(e) => setAnoPublicacao(e.target.value)}
                  placeholder="Ex: 2024"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="poeta" className="text-base font-medium">
                  Poeta *
                </Label>
                {poetas.length > 0 ? (
                  <Select value={poetaId} onValueChange={setPoetaId} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o poeta" />
                    </SelectTrigger>
                    <SelectContent>
                      {poetas.map((poeta) => (
                        <SelectItem key={poeta.id} value={poeta.id.toString()}>
                          {poeta.nome}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="text-sm text-muted-foreground p-3 border border-border rounded-md">
                    Nenhum poeta encontrado. Verifique se o servidor está funcionando.
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <Label className="text-base font-medium">Categorias</Label>
                {categorias.length > 0 ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {categorias.map((categoria) => (
                        <div key={categoria.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={`categoria-${categoria.id}`}
                            checked={categoriasSelecionadas.includes(categoria.id)}
                            onCheckedChange={(checked) => handleCategoriaChange(categoria.id, checked as boolean)}
                          />
                          <Label htmlFor={`categoria-${categoria.id}`} className="text-sm font-normal cursor-pointer">
                            {categoria.nome}
                          </Label>
                        </div>
                      ))}
                    </div>

                    {categoriasSelecionadas.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium">Categorias selecionadas:</p>
                        <div className="flex flex-wrap gap-2">
                          {categoriasSelecionadas.map((categoriaId) => {
                            const categoria = categorias.find((c) => c.id === categoriaId)
                            if (!categoria) return null
                            return (
                              <Badge key={categoriaId} variant="secondary" className="bg-accent/10 text-accent">
                                {categoria.nome}
                              </Badge>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground p-3 border border-border rounded-md">
                    Nenhuma categoria encontrada. O poema será criado sem categorias.
                  </div>
                )}
              </div>

              {error && (
                <div className="p-4 border border-destructive/20 bg-destructive/5 rounded-md">
                  <p className="text-destructive text-sm">{error}</p>
                </div>
              )}

              <div className="flex gap-4 pt-6">
                <Button type="submit" disabled={enviando} size="lg" className="bg-primary hover:bg-primary/90 flex-1">
                  {enviando ? "Publicando..." : "Publicar Poema"}
                </Button>
                <Link href="/poemas">
                  <Button type="button" variant="outline" size="lg">
                    Cancelar
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  )
}
