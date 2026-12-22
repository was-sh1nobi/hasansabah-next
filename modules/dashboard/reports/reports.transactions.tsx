import { useState } from "react";
import { number, money, reportDate, saleStatusLabels, type SaleTransaction } from "./reports.model";
import { styles } from "./reports.styles";

export function ReportTransactions({ transactions }: { transactions: SaleTransaction[] }) {
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const pages = Math.max(1, Math.ceil(transactions.length / pageSize));
  const visible = transactions.slice((page - 1) * pageSize, page * pageSize);
  return (
    <section className={styles.panel} aria-labelledby="sales-transactions-title">
      <h2 id="sales-transactions-title" className={styles.heading}>آخرین تراکنش‌ها و سفارش‌های فروش</h2>
      <div className={styles.tableScroll} role="region" aria-label="جدول تراکنش‌های فروش" tabIndex={0}>
        <table className={styles.table}>
          <thead><tr>{["شماره سفارش", "نام محصول", "تاریخ", "تعداد", "مبلغ کل", "وضعیت"].map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-[#f4e5c7]">
                <th scope="row"><bdi>#{row.id}</bdi></th>
                <td>{row.productName}</td>
                <td><time dateTime={row.date}>{reportDate(row.date)}</time></td>
                <td>{number.format(row.quantity)}</td>
                <td className="whitespace-nowrap">{money(row.total)}</td>
                <td><span className={styles.badge} data-status={row.status}>{saleStatusLabels[row.status]}</span></td>
              </tr>
            ))}
            {!visible.length && <tr><td colSpan={6}>تراکنشی در این بازه ثبت نشده است.</td></tr>}
          </tbody>
        </table>
      </div>
      {transactions.length > 0 && <nav aria-label="صفحه‌بندی تراکنش‌ها" className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#756751]">
        <button type="button" className={styles.select} disabled={page === 1} onClick={() => setPage(page - 1)}>قبلی</button>
        <span role="status">صفحه {number.format(page)} از {number.format(pages)}</span>
        <button type="button" className={styles.select} disabled={page === pages} onClick={() => setPage(page + 1)}>بعدی</button>
      </nav>}
    </section>
  );
}
