import Link from "next/link";
import Image from "next/image";

async function getProducts() {
  const res = await fetch("http://localhost:3000/api/products");
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  return data.data;
}

export default async function ProductsPage() {
  const products = await getProducts();
  if (!products || products.length === 0) {
    return (
      <div className="text-center p-10">
        <h2 className="text-2xl font-bold">No products found.</h2>
      </div>
    );
  }
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8">Our Collection</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.slug} className="group cursor-pointer">
            <Link href={`/products/${product.slug}`} passHref>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <div className="relative w-full h-64">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-opacity duration-300 group-hover:opacity-80"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-semibold">{product.name}</h2>
                  <p className="text-gray-600">${product.price}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
