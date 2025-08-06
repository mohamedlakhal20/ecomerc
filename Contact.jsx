import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Phone, MapPin, Clock, MessageCircle, Headphones } from 'lucide-react'

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      description: "contact@lifestylestore.fr",
      detail: "Réponse sous 24h"
    },
    {
      icon: Phone,
      title: "Téléphone",
      description: "01 23 45 67 89",
      detail: "Lun-Ven 9h-18h"
    },
    {
      icon: MapPin,
      title: "Adresse",
      description: "123 Rue de l'Innovation",
      detail: "75001 Paris, France"
    }
  ]

  const supportOptions = [
    {
      icon: MessageCircle,
      title: "Chat en Direct",
      description: "Assistance immédiate avec notre équipe",
      available: "En ligne maintenant"
    },
    {
      icon: Headphones,
      title: "Support Téléphonique",
      description: "Appelez-nous pour une aide personnalisée",
      available: "Lun-Ven 9h-18h"
    },
    {
      icon: Mail,
      title: "Support Email",
      description: "Envoyez-nous vos questions détaillées",
      available: "Réponse sous 24h"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-secondary/5 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Contactez-nous
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Notre équipe est là pour vous accompagner. N'hésitez pas à nous contacter 
            pour toute question ou demande d'assistance.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Formulaire de Contact */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">Envoyez-nous un message</CardTitle>
                <p className="text-gray-600">
                  Remplissez le formulaire ci-dessous et nous vous répondrons rapidement.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <Input placeholder="Votre prénom" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom *
                    </label>
                    <Input placeholder="Votre nom" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <Input type="email" placeholder="votre.email@exemple.com" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone
                  </label>
                  <Input type="tel" placeholder="01 23 45 67 89" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sujet *
                  </label>
                  <Input placeholder="Objet de votre message" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <Textarea 
                    placeholder="Décrivez votre demande en détail..."
                    className="min-h-32"
                  />
                </div>
                
                <Button className="w-full" size="lg">
                  Envoyer le message
                </Button>
                
                <p className="text-sm text-gray-500 text-center">
                  * Champs obligatoires
                </p>
              </CardContent>
            </Card>

            {/* Informations de Contact */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Nos Coordonnées
                </h2>
                <div className="space-y-6">
                  {contactMethods.map((method, index) => {
                    const IconComponent = method.icon
                    return (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {method.title}
                          </h3>
                          <p className="text-gray-600">{method.description}</p>
                          <p className="text-sm text-gray-500">{method.detail}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Clock className="h-5 w-5 text-primary mr-2" />
                  Horaires d'Ouverture
                </h3>
                <div className="bg-white p-6 rounded-lg shadow-md space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lundi - Vendredi</span>
                    <span className="font-medium">9h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Samedi</span>
                    <span className="font-medium">10h00 - 16h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dimanche</span>
                    <span className="font-medium">Fermé</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Options de Support */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comment Pouvons-nous Vous Aider ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choisissez le mode de contact qui vous convient le mieux pour 
              obtenir une assistance rapide et personnalisée.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportOptions.map((option, index) => {
              const IconComponent = option.icon
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                  <CardContent className="p-8">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {option.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {option.description}
                    </p>
                    <p className="text-sm text-primary font-medium">
                      {option.available}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Rapide */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Questions Fréquentes
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Consultez notre section FAQ pour trouver rapidement des réponses 
            aux questions les plus courantes.
          </p>
          <Button variant="outline" size="lg" className="px-8">
            Voir la FAQ complète
          </Button>
        </div>
      </section>
    </div>
  )
}

export default Contact

