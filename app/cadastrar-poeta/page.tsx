"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useAuth } from "@/contexts/auth-context"

export default function CadastrarPoetaPage() {
  const router = useRouter()
  const { user } = useAuth()

  // Form state
  const [nome, setNome] = useState("")
  const [dataNascimento, setDataNascimento] = useState("")
  const [biografia, setBiografia] = useState("")
  const [enviando, setEnviando] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!nome.trim() || !dataNascimento || !biografia.trim()) {
      alert("Por favor, preencha todos os campos obrigatórios")
      return
    }

    setEnviando(true)

    try {
      const poetaData = {
        nome: nome.trim(),
        dataNascimento: dataNascimento,
        biografia: biografia.trim(),
      }

      const response = await fetch("http://localhost:8080/poetas/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(poetaData),
      })

      if (!response.ok) {
        throw new Error("Erro ao salvar poeta")
      }

      const savedPoeta = await response.json()

      // Redirect to the poets listing page
      router.push("/poetas")
    } catch (err) {
      console.error("Erro ao salvar poeta:", err)
      alert("Erro ao salvar poeta. Tente novamente.")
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
          <p className="text-muted-foreground mb-6">Você precisa estar logado para cadastrar um poeta.</p>
          <Link href="/login">
            <Button className="bg-primary hover:bg-primary/90">Fazer Login</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="mb-8">
          <Link href="/poetas" className="text-secondary hover:text-secondary/80 text-sm">
            ← Voltar aos poetas
          </Link>
        </div>

        <Card className="border-orange-light/20">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-balance">Cadastrar Novo Poeta</CardTitle>
            <CardDescription className="text-lg">
              Adicione um novo poeta à plataforma. Preencha as informações abaixo para criar o perfil.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nome" className="text-base font-medium">
                  Nome do Poeta *
                </Label>
                <Input
                  id="nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Digite o nome completo do poeta"
                  required
                  className="text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dataNascimento" className="text-base font-medium">
                  Data de Nascimento *
                </Label>
                <Input
                  id="dataNascimento"
                  type="date"
                  value={dataNascimento}
                  onChange={(e) => setDataNascimento(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="biografia" className="text-base font-medium">
                  Biografia *
                </Label>
                <Textarea
                  id="biografia"
                  value={biografia}
                  onChange={(e) => setBiografia(e.target.value)}
                  placeholder="Insira a biografia"
                  rows={8}
                  required
                  className="text-base leading-relaxed"
                />
                <p className="text-sm text-muted-foreground">
                  Inclua informações relevantes sobre a vida e obra do poeta
                </p>
              </div>

              <div className="flex gap-4 pt-6">
                <Button type="submit" disabled={enviando} size="lg" className="bg-primary hover:bg-primary/90 flex-1">
                  {enviando ? "Cadastrando..." : "Cadastrar Poeta"}
                </Button>
                <Link href="/poetas">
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
