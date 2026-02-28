import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DifficultyBadge from '../components/common/DifficultyBadge';
import SchemaViewer from '../components/assignment/SchemaViewer';
import SqlEditor from '../components/editor/SqlEditor';
import ResultsPanel from '../components/editor/ResultsPanel';
import HintPanel from '../components/hint/HintPanel';
import AttemptHistory from '../components/assignment/AttemptHistory';
import SolutionPanel from '../components/assignment/SolutionPanel';
import { assignmentService, queryService } from '../services/api';

export default function AttemptPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [assignment, setAssignment] = useState(null);
  const [tables, setTables] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState('-- Write your SQL query here\n\nSELECT ');
  const [result, setResult] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const [showHint, setShowHint] = useState(false);
  const [activeTab, setActiveTab] = useState('schema'); // schema | results | history | solution
  const [isCompleted, setIsCompleted] = useState(false);

  // Load assignment
  useEffect(() => {
    assignmentService
      .getById(id)
      .then(({ assignment: a, tables: t }) => {
        setAssignment(a);
        setTables(t);
        setQuery(`-- ${a.title}\n-- Write your SQL query below:\n\nSELECT `);

        // Check if already completed
        try {
          const saved = JSON.parse(localStorage.getItem('completedIds') || '[]');
          setIsCompleted(saved.includes(a._id || a.id));
        } catch {}
      })
      .catch(() => setError('Assignment not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleExecute = useCallback(async () => {
    if (!query.trim() || isExecuting) return;
    setIsExecuting(true);
    setActiveTab('results');

    try {
      const res = await queryService.execute(assignment._id || assignment.id, query);
      setResult(res);

      if (!res.error && res.rowCount > 0) {
        // Mark as completed
        setIsCompleted(true);
        try {
          const saved = JSON.parse(localStorage.getItem('completedIds') || '[]');
          const aId = assignment._id || assignment.id;
          if (!saved.includes(aId)) {
            localStorage.setItem('completedIds', JSON.stringify([...saved, aId]));
          }
        } catch {}
      }
    } catch (err) {
      const msg = err.response?.data?.error || err.message;
      setResult({ error: msg });
    } finally {
      setIsExecuting(false);
    }
  }, [query, assignment, isExecuting]);

  if (loading) {
    return (
      <div className="state-empty" style={{ minHeight: '80vh' }}>
        <div className="spinner" />
        <p>Loading assignment...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-empty" style={{ minHeight: '80vh' }}>
        <span>⚠ {error}</span>
        <button className="btn btn--secondary" onClick={() => navigate('/')}>
          ← Back
        </button>
      </div>
    );
  }

  return (
    <div className="attempt-page">
      {/* Top nav */}
      <nav className="attempt-nav">
        <button className="btn btn--ghost" onClick={() => navigate('/')}>
          ← Assignments
        </button>
        <div className="attempt-nav__right">
          {isCompleted && <span className="badge badge--success">✓ Completed</span>}
          <DifficultyBadge level={assignment.difficulty} />
        </div>
      </nav>

      <div className="attempt-layout">
        {/* ── Left panel: question + schema ───────────────────── */}
        <aside className="question-panel">
          <h2 className="question__title">{assignment.title}</h2>

          <div className="question__box">
            <p className="question__text">{assignment.question}</p>
          </div>

          <div className="question__concepts">
            <div className="question__concepts-label">Concepts to practice</div>
            <div className="question__concepts-list">
              {assignment.expectedConcepts.map((c) => (
                <span key={c} className="concept-tag">{c}</span>
              ))}
            </div>
          </div>

          {/* Mobile tab switcher */}
          <div className="panel-toggle">
            {['schema', 'results', 'history', 'solution'].map((tab) => (
              <button
                key={tab}
                className={`panel-toggle__btn${activeTab === tab ? ' panel-toggle__btn--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'schema' ? '📋' : tab === 'results' ? '📊' : tab === 'history' ? '🕐' : '✅'}{' '}
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Schema viewer — always visible on desktop */}
          <div style={activeTab !== 'schema' ? { display: 'none' } : {}}>
            <SchemaViewer tables={tables} />
          </div>

          {/* Mobile results panel */}
          <div style={activeTab !== 'results' ? { display: 'none' } : {}}>
            <ResultsPanel result={result} isLoading={isExecuting} />
          </div>

          {/* History */}
          <div style={activeTab !== 'history' ? { display: 'none' } : {}}>
            <div style={{ marginTop: 8 }}>
              <div className="question__concepts-label" style={{ marginBottom: 8 }}>
                Query History
              </div>
              <AttemptHistory
                assignmentId={assignment._id || assignment.id}
                onSelectAttempt={(q) => { setQuery(q); setActiveTab('schema'); }}
              />
            </div>
          </div>

          {/* Solution */}
          <div style={activeTab !== 'solution' ? { display: 'none' } : {}}>
            <SolutionPanel
              assignment={assignment}
              onLoadSolution={(sol) => {
                setQuery(sol);
                setActiveTab('schema');
              }}
            />
          </div>
        </aside>

        {/* ── Right panel: editor + results ───────────────────── */}
        <main className="editor-area">
          <SqlEditor
            value={query}
            onChange={setQuery}
            onExecute={handleExecute}
          />

          <div className="editor-actions">
            <button className="btn btn--hint" onClick={() => setShowHint(true)}>
              💡 Get Hint
            </button>
            <div className="editor-actions__spacer" />
            <span className="editor-actions__shortcut">Ctrl+Enter to run</span>
            <button
              className="btn btn--primary"
              onClick={handleExecute}
              disabled={isExecuting}
            >
              {isExecuting ? 'Running...' : '▶ Execute Query'}
            </button>
          </div>

          {/* Results — desktop */}
          <ResultsPanel result={result} isLoading={isExecuting} />

          {/* Solution — desktop (always visible below results) */}
          <SolutionPanel
            assignment={assignment}
            onLoadSolution={(sol) => setQuery(sol)}
          />
        </main>
      </div>

      {showHint && (
        <HintPanel
          assignment={assignment}
          currentQuery={query}
          onClose={() => setShowHint(false)}
        />
      )}
    </div>
  );
}
