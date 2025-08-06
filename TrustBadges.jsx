import { Shield, Truck, RotateCcw, CreditCard, Phone, Award } from 'lucide-react'

const TrustBadges = () => {
  const badges = [
    {
      icon: Shield,
      title: "Paiement 100% Sécurisé",
      description: "Vos données sont protégées par cryptage SSL 256-bit"
    },
    {
      icon: Truck,
      title: "Livraison Rapide",
      description: "Expédition sous 24h, livraison en 24-48h"
    },
    {
      icon: RotateCcw,
      title: "Retour Gratuit",
      description: "30 jours pour changer d'avis, retour gratuit"
    },
    {
      icon: CreditCard,
      title: "Paiement Flexible",
      description: "CB, PayPal, Virement, Paiement en 3x sans frais"
    },
    {
      icon: Phone,
      title: "Support Client 7j/7",
      description: "Une équipe dédiée pour vous accompagner"
    },
    {
      icon: Award,
      title: "Garantie Qualité",
      description: "Produits testés et approuvés par nos experts"
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Pourquoi nous choisir ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Votre satisfaction est notre priorité. Découvrez tous les avantages 
            de faire vos achats chez LifeStyle Store.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {badges.map((badge, index) => {
            const IconComponent = badge.icon
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {badge.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {badge.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Logos de paiement */}
        <div className="mt-16 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            Moyens de paiement acceptés
          </h3>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="font-bold text-blue-600">VISA</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="font-bold text-red-600">MasterCard</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="font-bold text-blue-800">PayPal</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="font-bold text-green-600">Apple Pay</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="font-bold text-orange-600">Google Pay</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustBadges

