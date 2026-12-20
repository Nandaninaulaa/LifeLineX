import { fieldOverrides, labelize } from "../utils/formConfig";

const WIDE_FIELDS = [
  "textarea",
  "steps",
  "comments",
  "notes",
  "message",
  "description",
  "strengths",
  "improvementAreas",
  "validationErrors",
  "actionItems"
];

export default function RecordForm({ active, current, form, setForm, busy, onSubmit }) {
  return (
    <section className="panel">
      <div className="panel-title">
        <div>
          <h2>Add a record</h2>
          <p>Complete the fields and save the information.</p>
        </div>
      </div>
      <form className="form-grid" onSubmit={onSubmit}>
        {Object.entries(current?.fields || {}).map(([field, rules]) => {
          const fallback = fieldOverrides[active]?.[field];
          const type =
            fallback ||
            (rules.type === "enum"
              ? `select:${rules.values.join(",")}`
              : rules.type === "date"
              ? "date"
              : rules.type === "number"
              ? "number"
              : "text");
          const required = Boolean(rules.required);
          const wide = WIDE_FIELDS.includes(field);

          return (
            <label key={field} className={wide ? "span-two" : ""}>
              <span>
                {labelize(field)}
                {required ? " *" : ""}
              </span>
              {type.startsWith("select:") ? (
                <select
                  value={form[field] ?? rules.default ?? ""}
                  required={required}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                >
                  <option value="">Choose…</option>
                  {type
                    .slice(7)
                    .split(",")
                    .map((option) => (
                      <option key={option} value={option}>
                        {labelize(option)}
                      </option>
                    ))}
                </select>
              ) : wide ? (
                <textarea
                  rows="3"
                  value={form[field] || ""}
                  required={required}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                />
              ) : (
                <input
                  type={type === "datetime-local" ? type : type}
                  value={form[field] ?? rules.default ?? ""}
                  required={required}
                  min={rules.type === "number" ? "0" : undefined}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                />
              )}
            </label>
          );
        })}
        <div className="form-actions span-two">
          <button className="primary" disabled={busy}>
            Save record
          </button>
          <button type="button" className="secondary" onClick={() => setForm({})}>
            Clear
          </button>
        </div>
      </form>
    </section>
  );
}
