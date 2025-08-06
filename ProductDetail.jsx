import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, Heart, ShoppingCart, Truck, Shield, RotateCcw, Plus, Minus, Share2 } from 'lucide-react'

const ProductDetail = () => {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const product = {
    id: 1,
    name: "Bougie Aromathérapie Premium",
    price: 29.99,
    originalPrice: 39.99,
    rating: 4.8,
    reviews: 124,
    inStock: true,
    description: "Découvrez notre bougie aromathérapie premium, conçue avec des huiles essentielles naturelles pour créer une ambiance relaxante et apaisante dans votre intérieur. Fabriquée à la main avec de la cire de soja écologique.",
    features: [
      "Cire de soja 100% naturelle",
      "Huiles essentielles premium",
      "Durée de combustion : 50 heures",
      "Parfum longue durée",
      "Emballage écologique"
    ],
    images: [
      "/src/assets/tGbsfv4HxNY3.jpg",
      "/src/assets/4d46kwtnalbZ.jpg",
      "/src/assets/LfeBWD6sA5Qs.jpg"
    ],
    category: "Bien-être",
    sku: "BWE-001",
    weight: "300g",
    dimensions: "10cm x 8cm"
  }

  const reviews = [
    {
      id: 1,
      name: "Marie L.",
      rating: 5,
      date: "Il y a 2 jours",
      comment: "Parfum absolument divin ! La bougie brûle uniformément et l'odeur remplit parfaitement la pièce. Je recommande vivement."
    },
    {
      id: 2,
      name: "Thomas M.",
      rating: 5,
      date: "Il y a 1 semaine",
      comment: "Excellente qualité, emballage soigné. C'était un cadeau et la personne a été ravie. Livraison très rapide."
    },
    {
      id: 3,
      name: "Sophie D.",
      rating: 4,
      date: "Il y a 2 semaines",
      comment: "Très belle bougie, parfum agréable et relaxant. Seul bémol : j'aurais aimé qu'elle soit un peu plus grande."
    }
  ]

  const relatedProducts = [
    {
      id: 2,
      name: "Diffuseur d'Huiles Essentielles",
      price: 49.99,
      image: "/src/assets/L6dWg5Z0jMZQ.jpg"
    },
    {
      id: 3,
      name: "Set de Bougies Parfumées",
      price: 79.99,
      image: "/src/assets/4d46kwtnalbZ.jpg"
    }
  ]

  const increaseQuantity = () => setQuantity(prev => prev + 1)
  const decreaseQuantity = () => setQuantity(prev => Math.max(1, prev - 1))

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li><a href="#" className="hover:text-primary">Accueil</a></li>
            <li>/</li>
            <li><a href="#" className="hover:text-primary">Produits</a></li>
            <li>/</li>
            <li><a href="#" className="hover:text-primary">{product.category}</a></li>
            <li>/</li>
            <li className="text-gray-900">{product.name}</li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Images du produit */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-2xl shadow-lg overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-white rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Informations du produit */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-2">{product.category}</Badge>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating} ({product.reviews} avis)
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-primary">
                  {product.price}€
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    {product.originalPrice}€
                  </span>
                )}
                <Badge variant="destructive">
                  -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </Badge>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Caractéristiques */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Caractéristiques :</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Sélection quantité et ajout panier */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="font-medium text-gray-900">Quantité :</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={decreaseQuantity}
                    className="px-3"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={increaseQuantity}
                    className="px-3"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button size="lg" className="flex-1">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Ajouter au panier
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={isWishlisted ? 'text-red-500 border-red-500' : ''}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </Button>
                <Button variant="outline" size="lg">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Garanties */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Truck className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">Livraison 24-48h</p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">Retour 30 jours</p>
              </div>
              <div className="text-center">
                <Shield className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">Paiement sécurisé</p>
              </div>
            </div>
          </div>
        </div>

        {/* Avis clients */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Avis clients</h2>
          <div className="space-y-6">
            {reviews.map((review) => (
              <Card key={review.id} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">{review.name}</h4>
                      <div className="flex items-center mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <p className="text-gray-600">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Produits similaires */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Produits similaires</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Card key={relatedProduct.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="aspect-video bg-gray-100 rounded-t-lg overflow-hidden">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-lg font-bold text-primary">
                      {relatedProduct.price}€
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default ProductDetail

