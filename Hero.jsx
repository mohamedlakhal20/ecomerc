import { Button } from '@/components/ui/button'
import { ArrowRight, Truck, Shield, Star } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 to-secondary/10 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contenu Texte */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Découvrez des
                <span className="text-primary block">Produits Innovants</span>
                pour votre quotidien
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Transformez votre style de vie avec notre sélection exclusive de produits 
                modernes et fonctionnels, livrés rapidement à votre porte.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8 py-6">
                Découvrir nos produits
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                En savoir plus
              </Button>
            </div>

            {/* Éléments de confiance */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Livraison rapide</p>
                  <p className="text-sm text-gray-600">24-48h</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Paiement sécurisé</p>
                  <p className="text-sm text-gray-600">SSL 256-bit</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Satisfaction</p>
                  <p className="text-sm text-gray-600">4.8/5 étoiles</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Hero */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/src/assets/4d46kwtnalbZ.jpg"
                alt="Produits lifestyle"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
            {/* Éléments décoratifs */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

