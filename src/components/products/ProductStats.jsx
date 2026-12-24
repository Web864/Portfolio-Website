import { getProductStats } from '../../data/products';
import { Stagger, StaggerItem } from '../Stagger';

// Summary figures are calculated from src/data/products.js, so they cannot drift from the cards.
export default function ProductStats() {
  const s = getProductStats();
  const items = [
    { label: 'Products', value: s.total },
    { label: 'Published', value: s.published },
    { label: 'In development', value: s.inDevelopment },
    { label: 'Technology categories', value: s.categories },
    { label: 'Platforms', value: s.platforms },
  ];
  return (
    <Stagger as="dl" className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" aria-label="Product summary">
      {items.map((i) => (
        <StaggerItem key={i.label} className="card flex flex-col-reverse text-center">
          <dt className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{i.label}</dt>
          <dd className="text-3xl font-bold gradient-text">{i.value}</dd>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
