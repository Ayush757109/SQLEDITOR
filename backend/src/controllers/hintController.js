const Anthropic = require('@anthropic-ai/sdk');
const Assignment = require('../models/Assignment');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

/**
 * POST /api/hints
 * Body: { assignmentId, currentQuery }
 *
 * Prompt Engineering Strategy:
 * - Explicitly forbid writing SQL code
 * - Instruct the model to ask guiding questions
 * - Provide hint context (not shown to user)
 * - Limit response length to keep hints concise
 */
async function getHint(req, res, next) {
  try {
    const { assignmentId, currentQuery } = req.body;

    if (!assignmentId) {
      return res.status(400).json({ error: 'assignmentId is required.' });
    }

    // Fetch assignment WITH hintContext (explicitly select it)
    const assignment = await Assignment.findById(assignmentId).select('+hintContext');
    if (!assignment) {
      return res.status(404).json({ error: 'Assignment not found.' });
    }

    const userQuerySection = currentQuery?.trim()
      ? `The student's current query:\n\`\`\`\n${currentQuery.trim()}\n\`\`\``
      : "The student hasn't written any SQL yet.";

    // ── Engineered Prompt ────────────────────────────────────
    const systemPrompt = `You are an expert SQL tutor helping students learn database queries.
Your role is to provide HINTS ONLY — never solutions.

STRICT RULES:
1. Do NOT write any SQL code whatsoever — not even partial snippets
2. Do NOT reveal the answer or the full approach
3. DO ask 1-2 guiding questions that make the student think
4. DO reference specific SQL concepts by name (e.g., "Have you considered using GROUP BY?")
5. Be encouraging and supportive
6. Keep your response to 3-5 sentences maximum
7. If the student's query has a specific mistake, hint at the general category of the issue without fixing it`;

    const userPrompt = `Assignment: "${assignment.title}"
Difficulty: ${assignment.difficulty}
Question: ${assignment.question}
SQL concepts being practiced: ${assignment.expectedConcepts.join(', ')}

Tutor context (DO NOT reveal this directly): ${assignment.hintContext || 'Focus on the core concepts.'}

${userQuerySection}

Provide a helpful hint.`;

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 300,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    });

    const hint = message.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('');

    res.json({ hint });
  } catch (err) {
    next(err);
  }
}

module.exports = { getHint };
