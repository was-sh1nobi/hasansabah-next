import { ChevronLeft, ChevronRight } from "lucide-react";
import { number, pageSize } from "./orders.model";
import { styles } from "./orders.styles";

export function OrdersPagination({ page, pages, total, onChange }: { page: number; pages: number; total: number; onChange: (page: number) => void }) {
  const start = Math.max(1, Math.min(page - 2, pages - 4));
  const pageNumbers = Array.from({ length: Math.min(5, pages) }, (_, index) => start + index);

  return (
    <footer className="mt-4 grid justify-items-center gap-2">
      {total > 0 && (
        <nav className={styles.pagination} aria-label="صفحه‌بندی سفارش‌ها">
          {page > 1 && <button type="button" className="inline-flex cursor-pointer items-center gap-1 hover:text-olive-dark" onClick={() => onChange(page - 1)}><ChevronRight size={14} aria-hidden="true" />قبلی</button>}
          {pageNumbers.map((value) => (
            <button type="button" className={styles.pageButton} aria-label={`صفحه ${number.format(value)}`} aria-current={page === value ? "page" : undefined} key={value} onClick={() => onChange(value)}>{number.format(value)}</button>
          ))}
          {page < pages && <button type="button" className="inline-flex cursor-pointer items-center gap-1 hover:text-olive-dark" onClick={() => onChange(page + 1)}>بعدی<ChevronLeft size={14} aria-hidden="true" /></button>}
        </nav>
      )}
      <p className="text-center text-xs text-[#827358]" role="status">
        {total ? `نمایش ${number.format(Math.min(pageSize, total - (page - 1) * pageSize))} از ${number.format(total)} سفارش` : "۰ سفارش"}
      </p>
    </footer>
  );
}
