import Editor from '@monaco-editor/react';

const MONACO_OPTIONS = {
  minimap: { enabled: false },
  fontSize: 13,
  fontFamily: "'Fira Code', 'Cascadia Code', monospace",
  fontLigatures: true,
  lineHeight: 20,
  padding: { top: 12, bottom: 12 },
  scrollBeyondLastLine: false,
  automaticLayout: true,
  tabSize: 2,
  wordWrap: 'on',
  contextmenu: false,
  scrollbar: {
    vertical: 'hidden',
    horizontal: 'auto',
  },
  renderLineHighlight: 'gutter',
  cursorBlinking: 'smooth',
  suggest: {
    showKeywords: true,
  },
};

export default function SqlEditor({ value, onChange, onExecute }) {
  function handleMount(editor, monaco) {
    // Ctrl+Enter / Cmd+Enter to run query
    editor.addCommand(
      monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter,
      onExecute
    );

    // Register SQL keywords for basic autocomplete
    monaco.languages.registerCompletionItemProvider('sql', {
      provideCompletionItems: () => ({
        suggestions: [
          'SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT JOIN', 'INNER JOIN',
          'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'COUNT', 'SUM',
          'AVG', 'MAX', 'MIN', 'DISTINCT', 'AS', 'ON', 'AND', 'OR',
          'NOT', 'IN', 'LIKE', 'BETWEEN', 'IS NULL', 'IS NOT NULL',
          'COALESCE', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END',
        ].map((kw) => ({
          label: kw,
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: kw,
        })),
      }),
    });
  }

  return (
    <div className="sql-editor">
      <div className="sql-editor__header">
        <span className="sql-editor__label">SQL EDITOR</span>
        <div className="sql-editor__dots">
          <span className="sql-editor__dot" style={{ background: '#ef4444' }} />
          <span className="sql-editor__dot" style={{ background: '#f59e0b' }} />
          <span className="sql-editor__dot" style={{ background: '#22c55e' }} />
        </div>
      </div>

      <Editor
        height="220px"
        language="sql"
        theme="vs-dark"
        value={value}
        onChange={onChange}
        onMount={handleMount}
        options={MONACO_OPTIONS}
      />
    </div>
  );
}
