"use client"

import { useState } from "react"
import { ShoppingCart, Star, Clock, Truck } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/cart-context"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"

const categories = [
  { id: "burgers", name: "Hambúrguers", icon: "🍔" },
  { id: "sides", name: "Acompanhamentos", icon: "🍟" },
  { id: "drinks", name: "Bebidas", icon: "🥤" },
  { id: "desserts", name: "Sobremesas", icon: "🍰" }
]

const products = [
  {
    id: 1,
    name: "Burger Clássico",
    description: "Hambúrguer artesanal, queijo, alface, tomate e molho especial",
    price: 24.90,
    image: "/classic-burger.png",
    category: "burgers",
    rating: 4.8,
    prepTime: "20-30 min"
  },
  {
    id: 2,
    name: "Burger Bacon",
    description: "Hambúrguer artesanal, bacon crocante, queijo cheddar e cebola caramelizada",
    price: 28.90,
    image: "/bacon-burger.png",
    category: "burgers",
    rating: 4.9,
    prepTime: "25-35 min"
  },
  {
    id: 3,
    name: "Burger Vegano",
    description: "Hambúrguer de grão-de-bico, queijo vegano, rúcula e tomate seco",
    price: 26.90,
    image: "/vegan-burger.png",
    category: "burgers",
    rating: 4.6,
    prepTime: "20-30 min"
  },
  {
    id: 4,
    name: "Batata Frita",
    description: "Batatas fritas crocantes temperadas com sal e ervas",
    price: 12.90,
    image: "/crispy-french-fries.png",
    category: "sides",
    rating: 4.7,
    prepTime: "10-15 min"
  },
  {
    id: 5,
    name: "Onion Rings",
    description: "Anéis de cebola empanados e fritos até ficarem dourados",
    price: 14.90,
    image: "/crispy-onion-rings.png",
    category: "sides",
    rating: 4.5,
    prepTime: "15-20 min"
  },
  {
    id: 6,
    name: "Refrigerante",
    description: "Coca-Cola, Pepsi, Guaraná ou Sprite - 350ml",
    price: 6.90,
    image: "/soda-can.png",
    category: "drinks",
    rating: 4.3,
    prepTime: "Imediato"
  },
  {
    id: 7,
    name: "Milkshake",
    description: "Milkshake cremoso - Chocolate, Morango ou Baunilha",
    price: 16.90,
    image: "/classic-milkshake.png",
    category: "drinks",
    rating: 4.8,
    prepTime: "5-10 min"
  },
  {
    id: 8,
    name: "Brownie",
    description: "Brownie de chocolate com sorvete de baunilha",
    price: 18.90,
    image: "/chocolate-brownie.png",
    category: "desserts",
    rating: 4.9,
    prepTime: "5 min"
  }
]

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("burgers")
  const { items } = useCart()

  const filteredProducts = products.filter(product => product.category === selectedCategory)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Burger House</h1>
          <p className="text-xl md:text-2xl mb-8">Os melhores hambúrguers da cidade, entregues na sua porta!</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>Entrega em 30-45 min</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5" />
              <span>Frete grátis acima de R$ 50</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-current" />
              <span>4.8 estrelas no delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center gap-2"
              >
                <span className="text-lg">{category.icon}</span>
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            {categories.find(cat => cat.id === selectedCategory)?.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Floating Cart Button */}
      {totalItems > 0 && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            size="lg"
            className="rounded-full shadow-lg"
            onClick={() => window.location.href = '/cart'}
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            {totalItems} {totalItems === 1 ? 'item' : 'itens'}
          </Button>
        </div>
      )}
    </div>
  )
}
