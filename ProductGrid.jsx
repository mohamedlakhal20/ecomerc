import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Star, ShoppingCart, Heart } from 'lucide-react'

const ProductGrid = () => {
  const products = [
    {
      id: 1,
      name: "Bougie Aromathérapie Premium",
      price: 29.99,
      originalPrice: 39.99,
      rating: 4.8,
      reviews: 124,
      image: "/src/assets/tGbsfv4HxNY3.jpg",
      badge: "Bestseller"
    },
    {
      id: 2,
      name: "Kit Photographie Créative",
      price: 89.99,
      originalPrice: 119.99,
      rating: 4.9,
      reviews: 89,
      image: "/src/assets/LfeBWD6sA5Qs.jpg",
      badge: "Nouveau"
    },
    {
      id: 3,
      name: "Accessoires Lifestyle Moderne",
      price: 49.99,
      originalPrice: 69.99,
      rating: 4.7,
      reviews: 156,
      image: "/src/assets/4d46kwtnalbZ.jpg",
      badge: "Promo"
    },
    {
      id: 4,
      name: "Solution Innovation Quotidienne",
      price: 34.99,
      originalPrice: 44.99,
      rating: 4.6,
      reviews: 78,
      image: "/src/assets/L6dWg5Z0jMZQ.jpg",
      badge: "Tendance"
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Nos Produits Phares
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de produits innovants, soigneusement choisis 
            pour améliorer votre quotidien.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md">
              <div className="relative overflow-hidden rounded-t-lg">
                {product.badge && (
                  <div className="absolute top-3 left-3 z-10">
                    <span className="bg-primary text-white px-2 py-1 text-xs font-semibold rounded-full">
                      {product.badge}
                    </span>
                  </div>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-3 right-3 z-10 bg-white/80 hover:bg-white"
                >
                  <Heart className="h-4 w-4" />
                </Button>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">
                    ({product.reviews})
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-primary">
                    {product.price}€
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">
                      {product.originalPrice}€
                    </span>
                  )}
                </div>
              </CardContent>
              
              <CardFooter className="p-4 pt-0">
                <Button className="w-full group-hover:bg-secondary transition-colors">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Ajouter au panier
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8">
            Voir tous les produits
          </Button>
        </div>
      </div>
    </section>
  )
}

export default ProductGrid

