import { STATUS_STYLES } from '../../data/products';

export default function StatusBadge({ status, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[status] || STATUS_STYLES['Coming Soon']} ${className}`}
    >
      {status}
    </span>
  );
}
