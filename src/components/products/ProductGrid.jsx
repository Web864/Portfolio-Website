import products from '../../data/products';
import { Stagger, StaggerItem } from '../Stagger';
import ProductCard from './ProductCard';

export default function ProductGrid({ limit }) {
  const list = limit ? products.slice(0, limit) : products;
  return (
    <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p) => (
        <StaggerItem as="li" key={p.slug} className="h-full">
          <ProductCard product={p} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
