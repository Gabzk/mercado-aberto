export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col items-center justify-center w-full">{children}</div>;
}
