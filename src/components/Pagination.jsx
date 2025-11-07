import '../css/Pagination.css'

function Pagination({ page, setPage, totalPages })
{
    return ( <div className="pagination">
                <button onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1}>
                    ◀ Prev
                </button>
                <span style={{ margin: "0 1rem" }}>
                    Page {page} of {totalPages}
                </span>
                <button onClick={() => setPage((p) => Math.min(p + 1, totalPages))} disabled={page === totalPages}>
                     Next ▶
                </button>
            </div>);
}

export default Pagination;