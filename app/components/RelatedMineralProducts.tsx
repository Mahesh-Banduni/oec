import Link from "next/link";

type RelatedProduct = {
  href: string;
  img: string;
  title: string;
  sub: string;
};

export default function RelatedMineralProducts({
  products,
}: {
  products: RelatedProduct[];
}) {
  return (
    <section className="bg-surface-container-low py-scale-lg-16 border-t border-outline-variant!">
      <div className="section-container flex flex-col gap-scale-md-8">
        <div className="flex items-end justify-between gap-scale-sm-4">
          <div>
            <span className="kicker mb-scale-sm-2 block">Mineral Catalogue</span>
            <h2 className="h3 text-primary">Related Mineral Products</h2>
          </div>
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-scale-sm-2 font-label font-semibold text-[14px] leading-[20px] text-primary hover:text-accent-text transition-colors"
          >
            View All Products
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-scale-md-6">
          {products.map((product) => (
            <article key={product.href} className="card-action group flex h-full flex-col overflow-hidden">
              <Link href={product.href} className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
                <img
                  src={product.img}
                  alt={`O.E.C. ${product.title} mineral product`}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-scale-sm-4 top-scale-sm-4 rounded-full bg-surface/95 px-scale-sm-3 py-scale-sm-1 font-label text-[11px] leading-[16px] font-semibold uppercase tracking-[0.5px] text-primary shadow-sm">
                  Verified Supply
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-scale-sm-5 lg:p-scale-sm-6">
                <span className="kicker mb-scale-sm-2">Wholesale Mineral Supply</span>
                <h3 className="text-deep-navy! text-[22px]! leading-[30px]!">{product.title}</h3>
                <p className="para-text-3 mt-scale-sm-2 flex-1">{product.sub}</p>
                <footer className="mt-scale-sm-2">
                  <Link
                    href={product.href}
                    className="group flex w-full cursor-pointer items-center justify-start gap-scale-sm-2 rounded-[4px] border-0! bg-surface px-scale-sm-0 py-scale-sm-4 font-label font-semibold text-[12px] leading-[16px] uppercase tracking-[1px] text-primary transition-colors duration-150 hover:border-0! hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    View Details
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </footer>
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/products"
          className="sm:hidden flex w-full items-center justify-center gap-scale-sm-2 rounded-[6px] border border-primary px-scale-sm-4 py-scale-sm-3 font-label font-semibold text-[14px] leading-[20px] text-primary"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}
