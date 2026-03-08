import { prisma } from "@/lib/prisma";
import { Product } from "@prisma/client";
import Image from "next/image";
export default async function DashboardPage() {

  const products: Product[] = await prisma.product.findMany({
    orderBy: {
      createdAt: "desc"
    }
  });

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* ADD PRODUCT FORM */}

      <div className="border p-6 mb-10 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Add Product</h2>

        <form
          action="/api/products/add"
          method="POST"
          className="grid grid-cols-1 gap-4 max-w-md"
        >

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            className="border p-2"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            className="border p-2"
            required
          />

          <input
            type="number"
            step="0.01"
            name="price"
            placeholder="Price"
            className="border p-2"
            required
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            className="border p-2"
            required
          />

          <label htmlFor="featured" className="font-medium">
  Product Type
</label>

<select
  id="featured"
  name="featured"
  className="border p-2"
>
  <option value="false">Normal Product</option>
  <option value="true">Featured Product</option>
</select>

          <button className="bg-blue-600 text-white py-2 rounded">
            Add Product
          </button>

        </form>
      </div>


      {/* PRODUCT LIST */}

      <h2 className="text-xl font-semibold mb-4">All Products</h2>

      {products.length === 0 && (
        <p>No products available</p>
      )}

      <div className="grid grid-cols-3 gap-6">

        {products.map((product: Product) => (

          <div
            key={product.id}
            className="border rounded-lg p-4"
          >
          
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={200}
              className="w-full h-40 object-cover mb-3"
            />
          

            <h3 className="font-bold text-lg">
              {product.name}
            </h3>

            <p className="text-sm text-gray-600">
              {product.description}
            </p>

            <p className="font-semibold mt-2">
              ${product.price}
            </p>

            {product.featured && (
              <p className="text-green-600 text-sm">
                Featured Product
              </p>
            )}

            {/* DELETE PRODUCT */}

            <form
              action="/api/products/delete"
              method="POST"
              className="mt-3"
            >

              <input
                type="hidden"
                name="id"
                value={product.id}
              />

              <button className="bg-red-500 text-white px-3 py-1 rounded">
                Delete
              </button>

            </form>

          </div>

        ))}

      </div>

    </div>
  );
}