import { notFound } from "next/navigation";

async function getProduct(slug) {
  const res = await fetch(`http://localhost:3000/api/products/${slug}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }

  const data = await res.json();
  return data.data;
}

export default async function ProductPage({ params }) {
  const product = await getProduct(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2">
          {product.images && product.images.length > 0 && (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-auto object-cover rounded-lg shadow-lg"
            />
          )}
        </div>
        <div className="md:w-1/2">
          <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
          <p className="text-xl text-gray-700 mb-4">${product.price}</p>
          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="my-4">
            <h3 className="text-lg font-semibold">Available Variants:</h3>
            <ul className="list-disc list-inside">
              {product.variants.map((variant) => (
                <li key={variant.sku}>
                  Size: {variant.size}, Color: {variant.color} ({variant.stock}{" "}
                  in stock)
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
