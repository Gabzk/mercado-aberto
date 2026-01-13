import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex flex-col items-center justify-center bg-neutral-50 rounded-xl text-black">
      <Image src={product.image} alt={product.title} width={200} height={200} />
      <h3 className="text-xl font-bold">{product.title}</h3>
      <p className="text-2xl font-bold">${product.price}</p>
    </div>
  );
}
