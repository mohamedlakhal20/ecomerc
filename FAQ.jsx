import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp, Search, Package, CreditCard, Truck, RotateCcw, Shield } from 'lucide-react'

const FAQ = () => {
  const [openItems, setOpenItems] = useState({})
  const [searchTerm, setSearchTerm] = useState('')

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const faqCategories = [
    {
      title: "Commandes et Paiements",
      icon: CreditCard,
      questions: [
        {
          question: "Comment passer une commande ?",
          answer: "Pour passer une commande, ajoutez simplement les produits souhaités à votre panier, puis cliquez sur 'Passer la commande'. Suivez ensuite les étapes de checkout en renseignant vos informations de livraison et de paiement."
        },
        {
          question: "Quels moyens de paiement acceptez-vous ?",
          answer: "Nous acceptons les cartes bancaires (Visa, MasterCard), PayPal, Apple Pay, Google Pay et les virements bancaires. Tous les paiements sont sécurisés par cryptage SSL 256-bit."
        },
        {
          question: "Puis-je modifier ou annuler ma commande ?",
          answer: "Vous pouvez modifier ou annuler votre commande dans les 2 heures suivant la validation, en nous contactant directement. Passé ce délai, la commande est en préparation et ne peut plus être modifiée."
        },
        {
          question: "Proposez-vous le paiement en plusieurs fois ?",
          answer: "Oui, nous proposons le paiement en 3x sans frais pour toute commande supérieure à 100€. Cette option est disponible lors du checkout."
        }
      ]
    },
    {
      title: "Livraison et Expédition",
      icon: Truck,
      questions: [
        {
          question: "Quels sont les délais de livraison ?",
          answer: "Nous expédions sous 24h (jours ouvrés) et la livraison prend généralement 24-48h en France métropolitaine. Pour les autres destinations, comptez 3-7 jours ouvrés."
        },
        {
          question: "Quels sont les frais de livraison ?",
          answer: "La livraison est gratuite pour toute commande supérieure à 50€. En dessous, les frais de livraison sont de 4,90€ en France métropolitaine."
        },
        {
          question: "Livrez-vous à l'international ?",
          answer: "Oui, nous livrons dans toute l'Europe. Les frais et délais varient selon la destination. Consultez notre page livraison pour plus de détails."
        },
        {
          question: "Comment suivre ma commande ?",
          answer: "Dès l'expédition, vous recevrez un email avec un numéro de suivi. Vous pourrez suivre votre colis en temps réel sur le site du transporteur."
        }
      ]
    },
    {
      title: "Retours et Remboursements",
      icon: RotateCcw,
      questions: [
        {
          question: "Quelle est votre politique de retour ?",
          answer: "Vous disposez de 30 jours pour retourner un produit, sans avoir à justifier votre décision. Le produit doit être dans son état d'origine avec son emballage."
        },
        {
          question: "Comment effectuer un retour ?",
          answer: "Contactez notre service client pour obtenir une étiquette de retour gratuite. Renvoyez le produit dans son emballage d'origine et nous traiterons votre remboursement sous 5-7 jours."
        },
        {
          question: "Quand serai-je remboursé ?",
          answer: "Le remboursement est effectué sous 5-7 jours ouvrés après réception et vérification du produit retourné, sur le même moyen de paiement utilisé pour l'achat."
        },
        {
          question: "Les frais de retour sont-ils gratuits ?",
          answer: "Oui, les retours sont entièrement gratuits. Nous vous fournissons une étiquette prépayée pour renvoyer vos articles."
        }
      ]
    },
    {
      title: "Produits et Garanties",
      icon: Package,
      questions: [
        {
          question: "Vos produits sont-ils garantis ?",
          answer: "Tous nos produits bénéficient de la garantie légale de conformité de 2 ans. Certains produits ont également une garantie constructeur spécifique."
        },
        {
          question: "Comment connaître la disponibilité d'un produit ?",
          answer: "La disponibilité est indiquée sur chaque fiche produit. Si un article est en rupture, vous pouvez vous inscrire pour être notifié de son retour en stock."
        },
        {
          question: "Proposez-vous des produits personnalisés ?",
          answer: "Certains de nos produits peuvent être personnalisés. Cette option est indiquée sur la fiche produit avec les détails de personnalisation disponibles."
        },
        {
          question: "D'où viennent vos produits ?",
          answer: "Nous sélectionnons nos produits auprès de créateurs et fabricants du monde entier, en privilégiant la qualité, l'innovation et les pratiques éthiques."
        }
      ]
    },
    {
      title: "Sécurité et Confidentialité",
      icon: Shield,
      questions: [
        {
          question: "Mes données personnelles sont-elles protégées ?",
          answer: "Absolument. Nous utilisons un cryptage SSL 256-bit et respectons strictement le RGPD. Vos données ne sont jamais partagées avec des tiers sans votre consentement."
        },
        {
          question: "Comment créer un compte client ?",
          answer: "Cliquez sur 'Mon compte' en haut de la page et suivez les instructions. Un compte vous permet de suivre vos commandes et de bénéficier d'offres exclusives."
        },
        {
          question: "Que faire si j'ai oublié mon mot de passe ?",
          answer: "Cliquez sur 'Mot de passe oublié' sur la page de connexion. Vous recevrez un email pour réinitialiser votre mot de passe en toute sécurité."
        }
      ]
    }
  ]

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
           q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-secondary/5 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Questions Fréquentes
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Trouvez rapidement les réponses à vos questions les plus courantes.
          </p>
          
          {/* Barre de recherche */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Rechercher dans la FAQ..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">
                Aucune question trouvée pour "{searchTerm}".
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => setSearchTerm('')}
              >
                Effacer la recherche
              </Button>
            </div>
          ) : (
            <div className="space-y-12">
              {filteredCategories.map((category, categoryIndex) => {
                const IconComponent = category.icon
                return (
                  <div key={categoryIndex}>
                    <div className="flex items-center mb-6">
                      <div className="bg-primary/10 p-2 rounded-lg mr-3">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        {category.title}
                      </h2>
                    </div>
                    
                    <div className="space-y-4">
                      {category.questions.map((faq, index) => {
                        const itemKey = `${categoryIndex}-${index}`
                        const isOpen = openItems[itemKey]
                        
                        return (
                          <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-200">
                            <CardContent className="p-0">
                              <button
                                className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                                onClick={() => toggleItem(itemKey)}
                              >
                                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                                  {faq.question}
                                </h3>
                                {isOpen ? (
                                  <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                                ) : (
                                  <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                                )}
                              </button>
                              
                              {isOpen && (
                                <div className="px-6 pb-6">
                                  <p className="text-gray-600 leading-relaxed">
                                    {faq.answer}
                                  </p>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Vous ne trouvez pas votre réponse ?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Notre équipe de support est là pour vous aider. N'hésitez pas à nous contacter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="px-8">
              Nous contacter
            </Button>
            <Button variant="outline" size="lg" className="px-8">
              Chat en direct
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FAQ

