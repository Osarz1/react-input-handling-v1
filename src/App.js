import { useState } from "react";

const QUESTION_TYPES = ["Short Answer", "Paragraph", "Multiple Choice", "Dropdown", "Checkboxes"];

function BuilderView({ questions, setQuestions, onPreview }) {
  const [editingId, setEditingId] = useState(null);

  function addQuestion() {
    const q = {
      id: Date.now(),
      type: "Short Answer",
      title: "",
      options: ["Option 1"],
      required: false,
    };
    setQuestions(prev => [...prev, q]);
    setEditingId(q.id);
  }

  function updateQuestion(id, key, value) {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, [key]: value } : q));
  }

  function updateOption(id, index, value) {
    setQuestions(prev => prev.map(q => {
      if (q.id !== id) return q;
      const opts = [...q.options];
      opts[index] = value;
      return { ...q, options: opts };
    }));
  }

  function addOption(id) {
    setQuestions(prev => prev.map(q => {
      if (q.id !== id) return q;
      return { ...q, options: [...q.options, `Option ${q.options.length + 1}`] };
    }));
  }

  function removeOption(id, index) {
    setQuestions(prev => prev.map(q => {
      if (q.id !== id) return q;
      return { ...q, options: q.options.filter((_, i) => i !== index) };
    }));
  }

  function removeQuestion(id) {
    setQuestions(prev => prev.filter(q => q.id !== id));
  }

  const hasOptions = (type) => ["Multiple Choice", "Dropdown", "Checkboxes"].includes(type);

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "24px 16px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ background: "#6741d9", borderRadius: "8px 8px 0 0", height: 10 }} />
      <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: "0 0 8px 8px", padding: 24, marginBottom: 16 }}>
        <input
          style={{ fontSize: 26, fontWeight: "bold", border: "none", borderBottom: "2px solid #6741d9", width: "100%", outline: "none", paddingBottom: 4 }}
          defaultValue="Untitled Form"
        />
        <input
          style={{ fontSize: 14, border: "none", borderBottom: "1px solid #ccc", width: "100%", outline: "none", marginTop: 12, color: "#555" }}
          defaultValue="Form description"
        />
      </div>

      {questions.map((q, idx) => (
        <div
          key={q.id}
          onClick={() => setEditingId(q.id)}
          style={{
            background: "#fff",
            border: editingId === q.id ? "1px solid #6741d9" : "1px solid #e0e0e0",
            borderRadius: 8,
            padding: 20,
            marginBottom: 12,
            cursor: "pointer",
            borderLeft: editingId === q.id ? "6px solid #6741d9" : "1px solid #e0e0e0",
          }}
        >
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <input
              value={q.title}
              onChange={e => updateQuestion(q.id, "title", e.target.value)}
              placeholder={`Question ${idx + 1}`}
              style={{ flex: 1, fontSize: 15, border: "none", borderBottom: "1px solid #ccc", outline: "none", padding: "4px 0" }}
            />
            <select
              value={q.type}
              onChange={e => updateQuestion(q.id, "type", e.target.value)}
              style={{ fontSize: 13, padding: "4px 8px", border: "1px solid #ccc", borderRadius: 4 }}
            >
              {QUESTION_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          {(q.type === "Short Answer") && (
            <input disabled placeholder="Short answer text" style={{ marginTop: 12, width: "60%", borderBottom: "1px dotted #aaa", border: "none", background: "transparent", color: "#aaa", fontSize: 13 }} />
          )}
          {(q.type === "Paragraph") && (
            <textarea disabled placeholder="Long answer text" style={{ marginTop: 12, width: "100%", borderBottom: "1px dotted #aaa", border: "none", background: "transparent", color: "#aaa", fontSize: 13, resize: "none", height: 50 }} />
          )}

          {hasOptions(q.type) && (
            <div style={{ marginTop: 12 }}>
              {q.options.map((opt, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  {q.type === "Checkboxes" ? <input type="checkbox" disabled /> : q.type === "Dropdown" ? <span style={{ color: "#aaa", fontSize: 13 }}>{i + 1}.</span> : <input type="radio" disabled />}
                  <input
                    value={opt}
                    onChange={e => updateOption(q.id, i, e.target.value)}
                    style={{ border: "none", borderBottom: "1px solid #ccc", outline: "none", fontSize: 14, flex: 1 }}
                  />
                  <button onClick={() => removeOption(q.id, i)} style={{ background: "none", border: "none", color: "#aaa", cursor: "pointer", fontSize: 18 }}>×</button>
                </div>
              ))}
              <button onClick={() => addOption(q.id)} style={{ fontSize: 13, color: "#6741d9", background: "none", border: "none", cursor: "pointer", marginTop: 4 }}>
                + Add option
              </button>
            </div>
          )}

          {editingId === q.id && (
            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 16, marginTop: 16, borderTop: "1px solid #eee", paddingTop: 12 }}>
              <label style={{ fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                <input type="checkbox" checked={q.required} onChange={e => updateQuestion(q.id, "required", e.target.checked)} />
                Required
              </label>
              <button onClick={() => removeQuestion(q.id)} style={{ fontSize: 13, color: "#e53935", background: "none", border: "none", cursor: "pointer" }}>
                Delete
              </button>
            </div>
          )}
        </div>
      ))}

      <button
        onClick={addQuestion}
        style={{ display: "block", width: "100%", padding: 12, background: "#fff", border: "2px dashed #ccc", borderRadius: 8, fontSize: 14, color: "#555", cursor: "pointer", marginBottom: 16 }}
      >
        + Add Question
      </button>

      <button
        onClick={onPreview}
        disabled={questions.length === 0}
        style={{ display: "block", width: "100%", padding: 12, background: "#6741d9", color: "#fff", border: "none", borderRadius: 8, fontSize: 15, cursor: "pointer", fontWeight: "bold" }}
      >
        Preview Form →
      </button>
    </div>
  );
}

function RespondentView({ questions, onBack }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(id, value) {
    setAnswers(prev => ({ ...prev, [id]: value }));
  }

  function handleCheckbox(id, option) {
    setAnswers(prev => {
      const current = prev[id] || [];
      return {
        ...prev,
        [id]: current.includes(option) ? current.filter(o => o !== option) : [...current, option]
      };
    });
  }

  function handleSubmit() {
    const missing = questions.filter(q => q.required && !answers[q.id]);
    if (missing.length > 0) {
      alert(`Please answer all required questions.`);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "24px 16px", fontFamily: "Arial, sans-serif", textAlign: "center" }}>
        <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
          <h2 style={{ color: "#6741d9" }}>Your response has been recorded.</h2>
          <p style={{ color: "#555" }}>Thanks for filling out the form!</p>
          <button onClick={onBack} style={{ marginTop: 16, padding: "10px 24px", background: "#6741d9", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}>
            Back to Editor
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "24px 16px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ background: "#6741d9", borderRadius: "8px 8px 0 0", height: 10 }} />
      <div style={{ background: "#fff", border: "1px solid #e0e0e0", padding: "20px 24px", marginBottom: 12 }}>
        <h2 style={{ margin: 0 }}>Untitled Form</h2>
        <p style={{ color: "#555", fontSize: 14 }}>Form description</p>
        <p style={{ color: "#e53935", fontSize: 12 }}>* Required</p>
      </div>

      {questions.map((q, idx) => (
        <div key={q.id} style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 20, marginBottom: 12 }}>
          <p style={{ fontWeight: "bold", marginBottom: 12 }}>
            {q.title || `Question ${idx + 1}`}
            {q.required && <span style={{ color: "#e53935" }}> *</span>}
          </p>

          {q.type === "Short Answer" && (
            <input
              value={answers[q.id] || ""}
              onChange={e => handleChange(q.id, e.target.value)}
              placeholder="Your answer"
              style={{ width: "100%", borderBottom: "1px solid #ccc", border: "none", outline: "none", fontSize: 14, padding: "4px 0" }}
            />
          )}
          {q.type === "Paragraph" && (
            <textarea
              value={answers[q.id] || ""}
              onChange={e => handleChange(q.id, e.target.value)}
              placeholder="Your answer"
              style={{ width: "100%", border: "none", borderBottom: "1px solid #ccc", outline: "none", fontSize: 14, resize: "none", height: 80 }}
            />
          )}
          {q.type === "Multiple Choice" && q.options.map(opt => (
            <label key={opt} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 14 }}>
              <input type="radio" name={`q-${q.id}`} value={opt} checked={answers[q.id] === opt} onChange={() => handleChange(q.id, opt)} />
              {opt}
            </label>
          ))}
          {q.type === "Checkboxes" && q.options.map(opt => (
            <label key={opt} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 14 }}>
              <input type="checkbox" checked={(answers[q.id] || []).includes(opt)} onChange={() => handleCheckbox(q.id, opt)} />
              {opt}
            </label>
          ))}
          {q.type === "Dropdown" && (
            <select value={answers[q.id] || ""} onChange={e => handleChange(q.id, e.target.value)} style={{ fontSize: 14, padding: "6px 8px", border: "1px solid #ccc", borderRadius: 4 }}>
              <option value="">Choose</option>
              {q.options.map(opt => <option key={opt}>{opt}</option>)}
            </select>
          )}
        </div>
      ))}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
        <button onClick={onBack} style={{ padding: "10px 20px", background: "none", border: "1px solid #ccc", borderRadius: 6, cursor: "pointer", fontSize: 14 }}>
          ← Back to Editor
        </button>
        <button onClick={handleSubmit} style={{ padding: "10px 24px", background: "#6741d9", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 14, fontWeight: "bold" }}>
          Submit
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [questions, setQuestions] = useState([
    { id: 1, type: "Short Answer", title: "What is your full name?", options: [], required: true },
    { id: 2, type: "Multiple Choice", title: "Who is your favourite player?", options: ["Sarz Poch", "Reece James", "Other"], required: false },
  ]);
  const [view, setView] = useState("builder");

  return view === "builder"
    ? <BuilderView questions={questions} setQuestions={setQuestions} onPreview={() => setView("respondent")} />
    : <RespondentView questions={questions} onBack={() => setView("builder")} />;
}