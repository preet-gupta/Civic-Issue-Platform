import { CATEGORY_COLORS } from '../../utils/constants';

export default function CategoryBadge({ category }) {
  const style = CATEGORY_COLORS[category] || CATEGORY_COLORS.Other;
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${style}`}
    >
      {category}
    </span>
  );
}
