import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Users, Target, Award, Heart } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Notre Mission",
      description: "Rendre accessible à tous des produits innovants qui améliorent le quotidien et transforment les habitudes de vie."
    },
    {
      icon: Users,
      title: "Notre Équipe",
      description: "Une équipe passionnée de professionnels dédiés à la recherche et à la sélection des meilleurs produits lifestyle."
    },
    {
      icon: Award,
      title: "Notre Engagement",
      description: "Garantir la qualité, la rapidité de livraison et la satisfaction client à travers un service d'excellence."
    },
    {
      icon: Heart,
      title: "Nos Valeurs",
      description: "Authenticité, innovation, durabilité et respect de nos clients sont au cœur de toutes nos décisions."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-secondary/5 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            À propos de LifeStyle Store
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Depuis notre création, nous nous engageons à révolutionner votre quotidien 
            en vous proposant une sélection unique de produits innovants, fonctionnels 
            et esthétiques.
          </p>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Notre Histoire
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  LifeStyle Store est né d'une vision simple : démocratiser l'accès 
                  aux produits innovants qui transforment notre façon de vivre. 
                  Fondée par une équipe de passionnés de design et d'innovation, 
                  notre entreprise s'est rapidement imposée comme une référence 
                  dans l'univers du lifestyle moderne.
                </p>
                <p>
                  Nous parcourons le monde à la recherche des créateurs les plus 
                  talentueux et des innovations les plus prometteuses. Chaque produit 
                  de notre catalogue est soigneusement sélectionné pour sa qualité, 
                  son design et sa capacité à améliorer votre quotidien.
                </p>
                <p>
                  Aujourd'hui, nous sommes fiers de servir plus de 10 000 clients 
                  satisfaits et de continuer à grandir grâce à leur confiance et 
                  leurs recommandations.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/src/assets/4d46kwtnalbZ.jpg"
                alt="Notre équipe"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ces principes guident chacune de nos actions et définissent 
              notre approche unique du commerce en ligne.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {value.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              LifeStyle Store en Chiffres
            </h2>
            <p className="text-xl text-primary-foreground/80">
              Des résultats qui témoignent de notre engagement
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-primary-foreground/80">Clients satisfaits</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-foreground/80">Produits uniques</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-primary-foreground/80">Taux de satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24h</div>
              <div className="text-primary-foreground/80">Livraison moyenne</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Rejoignez l'Aventure LifeStyle
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Découvrez dès maintenant notre sélection de produits innovants 
            et transformez votre quotidien.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="px-8">
              Découvrir nos produits
            </Button>
            <Button variant="outline" size="lg" className="px-8">
              Nous contacter
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

