import { ShoppingCart } from "lucide-react";

export default function CartButton() {
  return (
    <button className="bg-transparent px-4 py-2">
      <ShoppingCart className="w-5 h-5" />
    </button>
  );
}