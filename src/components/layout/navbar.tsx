import ShopLayout from "@/src/app/(shop)/layout";
import SearchBar from "./search-bar";
import CartButton from "./cart-button";

export default function Navbar() {
  return (
    <ShopLayout>
      <div className="w-full flex justify-center px-8 py-4 bg-rose-700">
        <div className="grid grid-cols-4 w-2/3">
          <div className="flex items-center col-auto">
            <h1 className="text-xl font-bold text-neutral-50">
              Mercado Aberto
            </h1>
          </div>
          <div className="flex items-center col-span-2">
            <SearchBar />
          </div>
          <div className="flex items-center justify-center gap-4">
            <h2>Crie sua conta</h2>
            <h2>Entre</h2>
            <CartButton />
          </div>
        </div>
      </div>
    </ShopLayout>
  );
}
