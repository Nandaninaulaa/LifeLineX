import { useEffect, useMemo, useState } from "react";
import { api } from "../api";
import Sidebar from "../components/Sidebar";
import RecordForm from "../components/RecordForm";
import RecordList from "../components/RecordList";

export default function DashboardPage({ user, onSignOut }) {
  const [modules, setModules] = useState([]);
  const [active, setActive] = useState("roadBlockages");
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.modules().then((result) => setModules(result)).catch((err) => setMessage(err.message));
  }, []);

  async function loadRecords() {
    setBusy(true);
    setMessage("");
    try {
      const result = await api.list(active);
      setRecords(result.items || []);
    } catch (error) {
      setRecords([]);
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!active) return;
    setForm({});
    loadRecords();
  }, [active]);

  async function saveRecord(event) {
    event.preventDefault();
    setMessage("");
    try {
      await api.create(active, form);
      setForm({});
      setMessage("Record saved successfully.");
      await loadRecords();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function removeRecord(id) {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await api.remove(active, id);
      setMessage("Record deleted.");
      await loadRecords();
    } catch (error) {
      setMessage(error.message);
    }
  }

  const current = modules.find((item) => item.key === active);
  const filteredRecords = useMemo(
    () =>
      records.filter((record) =>
        JSON.stringify(record.data).toLowerCase().includes(search.toLowerCase())
      ),
    [records, search]
  );

  return (
    <div className="layout">
      <Sidebar
        modules={modules}
        active={active}
        onSelect={setActive}
        user={user}
        onSignOut={onSignOut}
      />

      <main className="content">
        <header className="page-header">
          <div>
            <p className="eyebrow">OPERATIONS / MODULES</p>
            <h1>{current?.label || "Emergency operations"}</h1>
            <p className="muted">Manage and review operational records in one place.</p>
          </div>
          <span className="role-pill">{user.role}</span>
        </header>

        {message && <div className="notice">{message}</div>}

        <RecordForm
          active={active}
          current={current}
          form={form}
          setForm={setForm}
          busy={busy}
          onSubmit={saveRecord}
        />

        <RecordList
          records={filteredRecords}
          search={search}
          onSearchChange={setSearch}
          onRefresh={loadRecords}
          busy={busy}
          userRole={user.role}
          onDelete={removeRecord}
        />

        <footer>
          Use verified information when recording an emergency. This dashboard is not a substitute for contacting local emergency services.
        </footer>
      </main>
    </div>
  );
}
