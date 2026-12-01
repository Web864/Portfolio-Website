import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <Seo
        path="/404"
        title="Page not found | Rabia Naz"
        description="This page does not exist. Use the navigation to find what you are looking for."
        noindex
      />
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-fluid-h1 font-bold">Page not found</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">The page you’re looking for doesn’t exist or has moved.</p>
      <Link to="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </div>
  );
}
