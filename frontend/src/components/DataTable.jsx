import React, { useMemo, useState } from 'react';

/**
 * Reusable searchable & paginated table matching Bootstrap DataTables look.
 */
export default function DataTable({ columns, data, getSearchText, emptyText = 'No records found' }) {
  const [search, setSearch] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return data;
    return data.filter((row) => getSearchText(row).toLowerCase().includes(q));
  }, [data, search, getSearchText]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageRows = filtered.slice(start, start + pageSize);

  return (
    <div>
      <div className="datatable-controls">
        <div>
          <label style={{ fontWeight: 'normal' }}>
            Show{' '}
            <select
              className="form-control input-sm"
              style={{ display: 'inline-block', width: 'auto' }}
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
            >
              {[10, 25, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>{' '}
            entries
          </label>
        </div>
        <div>
          <label style={{ fontWeight: 'normal' }}>
            Search:{' '}
            <input
              type="search"
              className="form-control input-sm"
              style={{ display: 'inline-block', width: '200px' }}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </label>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered table-hover">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center">
                  {emptyText}
                </td>
              </tr>
            ) : (
              pageRows.map((row, idx) => (
                <tr key={row._id || idx} className="odd gradeX">
                  {columns.map((col) => (
                    <td key={col.key} className="center" style={col.style}>
                      {col.render(row, start + idx)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="datatable-footer">
        <div>
          Showing {filtered.length === 0 ? 0 : start + 1} to {Math.min(start + pageSize, filtered.length)} of{' '}
          {filtered.length} entries
        </div>
        <ul className="pagination pagination-sm">
          <li className={safePage <= 1 ? 'disabled' : ''}>
            <a
              href="#prev"
              onClick={(e) => {
                e.preventDefault();
                if (safePage > 1) setPage(safePage - 1);
              }}
            >
              Previous
            </a>
          </li>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <li key={p} className={p === safePage ? 'active' : ''}>
              <a
                href={`#page-${p}`}
                onClick={(e) => {
                  e.preventDefault();
                  setPage(p);
                }}
              >
                {p}
              </a>
            </li>
          ))}
          <li className={safePage >= totalPages ? 'disabled' : ''}>
            <a
              href="#next"
              onClick={(e) => {
                e.preventDefault();
                if (safePage < totalPages) setPage(safePage + 1);
              }}
            >
              Next
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
