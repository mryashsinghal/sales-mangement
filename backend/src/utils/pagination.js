function paginate(rows, page = 1, pageSize = 10) {
  const parsedPage = Number(page) >= 1 ? Number(page) : 1;
  const parsedSize = Number(pageSize) >= 1 ? Number(pageSize) : 10;

  const total = rows.length;
  const totalPages = Math.max(1, Math.ceil(total / parsedSize));
  const currentPage = Math.min(parsedPage, totalPages);

  const start = (currentPage - 1) * parsedSize;
  const end = start + parsedSize;

  const data = rows.slice(start, end);

  return {
    data,
    meta: {
      total,
      page: currentPage,
      pageSize: parsedSize,
      totalPages
    }
  };
}

export default paginate;
