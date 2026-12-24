import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import ProductStats from '../components/products/ProductStats';
import ProductGrid from '../components/products/ProductGrid';

export const PRODUCTS_INTRO =
  'I build intelligent, practical software products that solve real-world problems across business, productivity, education, health and digital content creation.';

export default function Products() {
  return (
    <div className="space-y-10">
      <Seo path="/products" />
      <PageHeader
        eyebrow="Products & Ventures"
        title={
          <>
            Software products I’m <span className="gradient-text">building</span>
          </>
        }
      >
        <p>{PRODUCTS_INTRO}</p>
      </PageHeader>
      <ProductStats />
      <Reveal>
        <p className="max-w-3xl text-sm text-neutral-600 dark:text-neutral-400">
          Statuses are verified against each product’s repository and documentation. Only products with a public link are marked
          published. Revenue, user numbers and private metrics are not shown.
        </p>
      </Reveal>
      <ProductGrid />
    </div>
  );
}
