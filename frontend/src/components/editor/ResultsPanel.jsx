export default function ResultsPanel({ result, isLoading }) {
  return (
    <div className="results-panel">
      <div className="results-panel__header">
        <span className="results-panel__title">QUERY RESULTS</span>
        {result && !result.error && (
          <span style={{ fontSize: 10, color: '#64748b', fontFamily: 'monospace' }}>
            {result.executionTimeMs}ms
          </span>
        )}
      </div>

      <div className="results-panel__body">
        {isLoading && (
          <div className="loading-state">
            <div className="spinner" />
            Executing query against PostgreSQL...
          </div>
        )}

        {!isLoading && !result && (
          <div className="state-empty">
            <span className="state-empty__icon">▶</span>
            <p className="state-empty__text">Execute a query to see results</p>
          </div>
        )}

        {!isLoading && result?.error && (
          <div className="state-error">
            <span className="state-error__icon">⚠</span>
            <div>
              <div className="state-error__title">Query Error</div>
              <div className="state-error__message">{result.error}</div>
            </div>
          </div>
        )}

        {!isLoading && result && !result.error && (
          <>
            <div className="results-panel__meta">
              <span className="badge badge--success">
                {result.rowCount} row{result.rowCount !== 1 ? 's' : ''} returned
              </span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table" style={{ minWidth: 400 }}>
                <thead>
                  <tr>
                    {result.columns.map((col) => (
                      <th key={col} className="data-table__th">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row, i) => {
                    const cells = Array.isArray(row) ? row : Object.values(row);
                    return (
                      <tr key={i} className={`data-table__tr--${i % 2 === 0 ? 'even' : 'odd'}`}>
                        {cells.map((cell, j) => (
                          <td key={j} className="data-table__td">
                            {cell === null ? (
                              <span className="data-table__td--null">NULL</span>
                            ) : (
                              String(cell)
                            )}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
