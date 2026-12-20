import { labelize } from "../utils/formConfig";

export default function RecordList({
  records,
  search,
  onSearchChange,
  onRefresh,
  busy,
  userRole,
  onDelete
}) {
  return (
    <section className="panel">
      <div className="records-head">
        <div>
          <h2>Records</h2>
          <p>{records.length} record(s) shown</p>
        </div>
        <div className="record-tools">
          <input
            className="search"
            placeholder="Search records…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <button className="secondary" onClick={onRefresh}>
            Refresh
          </button>
        </div>
      </div>
      {busy ? (
        <div className="empty">Loading records…</div>
      ) : records.length === 0 ? (
        <div className="empty">
          No records found. Add the first record using the form above.
        </div>
      ) : (
        <div className="record-list">
          {records.map((record) => (
            <article className="record" key={record._id}>
              <div className="record-main">
                <b>
                  {record.data.name ||
                    record.data.title ||
                    record.data.facilityName ||
                    record.data.itemName ||
                    record.data.requestTitle ||
                    record.data.responderName ||
                    record.data.assetName ||
                    "Record"}
                </b>
                <p>
                  {Object.entries(record.data)
                    .filter(([, value]) => value !== "" && value !== undefined && value !== null)
                    .slice(0, 5)
                    .map(([key, value]) => `${labelize(key)}: ${value}`)
                    .join(" · ")}
                </p>
                <small>Added {new Date(record.createdAt).toLocaleString()}</small>
              </div>
              {["admin", "operator"].includes(userRole) && (
                <button className="delete" onClick={() => onDelete(record._id)}>
                  Delete
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
