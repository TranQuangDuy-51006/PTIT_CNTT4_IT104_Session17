import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { FaTrash, FaPen } from "react-icons/fa";
import "./TodoList.css";

type Job = {
  id: number;
  title: string;
  status: boolean;
};

const LS_KEY = "jobs";

export default function TodoList() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [taskName, setTaskName] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState<string>("");

  useEffect(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Job[];
        setJobs(parsed);
        return;
      } catch {}
    }

    setJobs([]);
  }, []);

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(jobs));
  }, [jobs]);

  const doneCount = useMemo(() => jobs.filter((j) => j.status).length, [jobs]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTaskName(e.target.value);
    if (error) setError("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = taskName.trim();

    if (!value) {
      setError("Ten khong duoc de trong");
      return;
    }
    const isDup = jobs.some(
      (j) => j.title.toLowerCase() === value.toLowerCase()
    );

    const newJob: Job = {
      id: Date.now(),
      title: value,
      status: false,
    };

    setJobs((prev) => [...prev, newJob]);
    setTaskName("");
    setError("");
  };

  const handleToggle = (id: number) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, status: !j.status } : j))
    );
  };

  const askDelete = (id: number) => {
    setPendingDeleteId(id);
    setIsOpenModal(true);
  };

  const closeModal = () => {
    setIsOpenModal(false);
    setPendingDeleteId(null);
  };

  const confirmDelete = () => {
    if (pendingDeleteId != null) {
      setJobs((prev) => prev.filter((j) => j.id !== pendingDeleteId));
    }
    closeModal();
  };

  const startEdit = (job: Job) => {
    setEditingId(job.id);
    setEditValue(job.title);
  };

  const commitEdit = () => {
    const val = editValue.trim();
    if (!val) return;
    const isDup = jobs.some(
      (j) => j.id !== editingId && j.title.toLowerCase() === val.toLowerCase()
    );
    if (isDup) return;

    setJobs((prev) =>
      prev.map((j) => (j.id === editingId ? { ...j, title: val } : j))
    );
    setEditingId(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  return (
    <section className="todo-container">
      <div className="todo-card">
        <h3 className="todo-title">Danh sach cong viec</h3>

        <form onSubmit={handleSubmit} className="todo-form">
          <input
            className={"todo-input "}
            type="text"
            placeholder="Nhập tên công việc"
            value={taskName}
            onChange={handleChange}
          />
          <button className="todo-btn" type="submit">
            Them
          </button>
        </form>
        {error && <div className="error-text">{error}</div>}

        <ul className="todo-list">
          {jobs.map((job) => (
            <li key={job.id} className="todo-item">
              <div className="todo-left">
                <input
                  type="checkbox"
                  checked={job.status}
                  onChange={() => handleToggle(job.id)}
                />
                {editingId === job.id ? (
                  <div className="edit-box">
                    <input
                      className="edit-input"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          commitEdit();
                        } else if (e.key === "Escape") {
                          cancelEdit();
                        }
                      }}
                      autoFocus
                    />
                    <button onClick={commitEdit} className="btn-save">
                      Sua
                    </button>
                    <button onClick={cancelEdit} className="btn-cancel">
                      Huy
                    </button>
                  </div>
                ) : job.status ? (
                  <span className="done">{job.title}</span>
                ) : (
                  <span>{job.title}</span>
                )}
              </div>
              <div className="todo-actions">
                <button
                  className="btn-edit"
                  onClick={() => startEdit(job)}
                  disabled={editingId === job.id}
                >
                  <FaPen />
                </button>
                <button
                  className="btn-delete"
                  onClick={() => askDelete(job.id)}
                >
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="todo-footer">
          Cong viec da hoan thanh:{" "}
          <b>
            {doneCount}/ {jobs.length}
          </b>
        </div>
      </div>

      {isOpenModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h5>Xac nhan xoa</h5>
            <p>
              Ban muon xoa "{jobs.find((j) => j.id === pendingDeleteId)?.title}"
              khong
            </p>
            <div className="modal-actions">
              <button onClick={closeModal}>Huy</button>
              <button onClick={confirmDelete}>Xoa</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
