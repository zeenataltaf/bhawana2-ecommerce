import { prisma } from "@/lib/prisma"
import ProductCard from "@/components/ProductCard"

export default async function Home() {

  const products = await prisma.product.findMany({
    where: {
      featured: true
    }
  })

  type Product = (typeof products)[number]

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Featured Products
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