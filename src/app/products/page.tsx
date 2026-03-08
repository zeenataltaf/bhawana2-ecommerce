import { prisma } from "@/lib/prisma"
import ProductCard from "@/components/ProductCard"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  featured: boolean
  createdAt: Date
}

export default async function ProductsPage() {

  const products: Product[] = await prisma.product.findMany()

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        All Products
      </h1>

      <div className="grid grid-cols-4 gap-6">

        {products.map((product: Product) => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </div>

  )
}