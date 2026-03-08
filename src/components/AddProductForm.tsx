export default function AddProductForm() {
  return (
    <div className="border p-6 rounded-lg max-w-md">

      <h2 className="text-xl font-semibold mb-4">
        Add Product
      </h2>

      <form
        action="/api/products/add"
        method="POST"
        encType="multipart/form-data"
        className="flex flex-col gap-4"
      >

        {/* Product Name */}
        <div className="flex flex-col">
          <label htmlFor="name" className="font-medium">
            Product Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="border p-2 rounded"
            required
          />
        </div>

        {/* Description */}
        <div className="flex flex-col">
          <label htmlFor="description" className="font-medium">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            className="border p-2 rounded"
            required
          />
        </div>

        {/* Price */}
        <div className="flex flex-col">
          <label htmlFor="price" className="font-medium">
            Price
          </label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            className="border p-2 rounded"
            required
          />
        </div>

        {/* Image URL */}
        <div className="flex flex-col">
          <label htmlFor="image" className="font-medium">
            Image URL
          </label>
          <input
            id="image"
            name="image"
            type="text"
            placeholder="https://example.com/image.jpg"
            className="border p-2 rounded"
            required
          />
        </div>

        {/* Featured Product */}
        <div className="flex flex-col">
          <label htmlFor="featured" className="font-medium">
            Product Type
          </label>

          <select
            id="featured"
            name="featured"
            className="border p-2 rounded"
          >
            <option value="false">Normal Product</option>
            <option value="true">Featured Product</option>
          </select>
        </div>

        {/* Submit */}
        <button className="bg-blue-600 text-white py-2 rounded">
          Add Product
        </button>

      </form>

    </div>
  );
}