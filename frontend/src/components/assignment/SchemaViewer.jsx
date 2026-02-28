import { useState } from 'react';

export default function SchemaViewer({ tables }) {
  const tableNames = Object.keys(tables);
  const [activeTable, setActiveTable] = useState(tableNames[0]);
  const table = tables[activeTable];

  if (!tableNames.length) return null;

  return (
    <div className="schema-viewer">
      <div className="schema-viewer__tabs">
        {tableNames.map((name) => (
          <button
            key={name}
            className={`schema-viewer__tab${activeTable === name ? ' schema-viewer__tab--active' : ''}`}
            onClick={() => setActiveTable(name)}
          >
            📋 {name}
          </button>
        ))}
      </div>

      <div className="schema-viewer__data">
        <table className="data-table">
          <thead>
            <tr>
              {table.columns.map((col) => (
                <th key={col.name || col} className="data-table__th">
                  {col.name || col}
                  {col.type && (
                    <span style={{ color: '#64748b', fontSize: 9, marginLeft: 4 }}>
                      {col.type}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => {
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
    </div>
  );
}
