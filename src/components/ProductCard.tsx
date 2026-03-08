import Image from "next/image"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  featured: boolean
  createdAt: Date
}

type Props = {
  product: Product
}

export default function ProductCard({ product }: Props) {

  return (

    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
      <Image
        src={product.image}
        width={300}
        height={200}
        alt={product.name}
        className="rounded"
      />
      <h2 className="text-lg font-bold mt-2">
        {product.name}
      </h2>

      <p className="text-gray-300">
        {product.description}
      </p>

      <p className="mt-1 font-semibold">
        ${product.price}
      </p>

      <button className="mt-3 bg-blue-500 px-3 py-1 rounded hover:bg-blue-600">
        Add To Cart
      </button>

    </div>

  )
}