import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-balance mb-6">
            Bem-vindo ao <span className="text-primary">Traditio Poetica</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto mb-8">
            Uma plataforma dedicada à preservação e celebração da tradição poética, onde versos clássicos e
            contemporâneos se encontram em harmonia.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/poemas">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Explorar Poemas
              </Button>
            </Link>
            <Link href="/criar-poema">
              <Button
                size="lg"
                variant="outline"
                className="border-secondary text-secondary hover:bg-secondary hover:text-white bg-transparent"
              >
                Publicar Poema
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <Card className="border-orange-light/20 hover:border-orange-light/40 transition-colors">
            <CardHeader>
              <CardTitle className="text-secondary">Descobrir</CardTitle>
              <CardDescription>
                Explore uma vasta coleção de poemas organizados por categorias e autores
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Navegue através de diferentes estilos, temas e épocas da poesia brasileira e mundial.
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:border-accent/40 transition-colors">
            <CardHeader>
              <CardTitle className="text-accent">Compartilhar</CardTitle>
              <CardDescription>Publique seus próprios poemas e compartilhe sua arte com a comunidade</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Crie, edite e organize seus poemas com ferramentas simples e intuitivas.
              </p>
            </CardContent>
          </Card>

          <Card className="border-pink-matte/20 hover:border-pink-matte/40 transition-colors">
            <CardHeader>
              <CardTitle className="text-secondary">Conectar</CardTitle>
              <CardDescription>
                Interaja com outros amantes da poesia através de comentários e discussões
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Deixe comentários, participe de discussões e conecte-se com a comunidade poética.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

=      <Footer />
    </div>
  )
}
