"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Eye, EyeOff } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { login } = useAuth()

  // Form state
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [mostrarSenha, setMostrarSenha] = useState(false)

  // UI state
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    // Check for registration success message
    if (searchParams.get("registered") === "true") {
      setSuccessMessage("Conta criada com sucesso! Faça login para continuar.")
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccessMessage(null)

    // Validation
    if (!email.trim() || !senha.trim()) {
      setError("Por favor, preencha todos os campos")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError("Por favor, insira um email válido")
      return
    }

    setEnviando(true)

    try {
      const loginData = {
        email: email.trim().toLowerCase(),
        senha: senha,
      }

      const response = await fetch("http://localhost:8080/usuarios/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      })

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Email ou senha incorretos")
        }
        if (response.status === 404) {
          throw new Error("Usuário não encontrado")
        }
        throw new Error("Erro ao fazer login. Tente novamente.")
      }

      const userData = await response.json()

      login(userData)

      // Redirect to home page
      router.push("/")
    } catch (err) {
      console.error("Erro ao fazer login:", err)
      setError(err instanceof Error ? err.message : "Erro ao fazer login. Tente novamente.")
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12 max-w-md">
        <Card className="border-orange-light/20">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-balance">Entrar</CardTitle>
            <CardDescription className="text-lg">Acesse sua conta no Traditio Poetica</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base font-medium">
                  Email *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Digite seu email"
                  required
                  className="text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="senha" className="text-base font-medium">
                  Senha *
                </Label>
                <div className="relative">
                  <Input
                    id="senha"
                    type={mostrarSenha ? "text" : "password"}
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="Digite sua senha"
                    required
                    className="text-base pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {mostrarSenha ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {successMessage && (
                <div className="p-4 border border-green-500/20 bg-green-500/5 rounded-md">
                  <p className="text-green-700 text-sm">{successMessage}</p>
                </div>
              )}

              {error && (
                <div className="p-4 border border-destructive/20 bg-destructive/5 rounded-md">
                  <p className="text-destructive text-sm">{error}</p>
                </div>
              )}

              <Button type="submit" disabled={enviando} size="lg" className="w-full bg-primary hover:bg-primary/90">
                {enviando ? "Entrando..." : "Entrar"}
              </Button>

              <div className="text-center pt-4 space-y-2">
                <p className="text-sm text-muted-foreground">
                  Não tem uma conta?{" "}
                  <Link href="/registro" className="text-primary hover:text-primary/80 font-medium">
                    Criar conta
                  </Link>
                </p>
                <Link href="/esqueci-senha" className="text-sm text-muted-foreground hover:text-foreground block">
                  Esqueci minha senha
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
