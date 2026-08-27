import { useEffect, useMemo, useState } from "react";
import { Check, ChevronDown, Circle, Edit3, ListTodo, Plus, Search, Trash2, X } from "lucide-react";

const starterTasks = [
  { id: 1, title: "Finish React portfolio", description: "Polish the projects section and prepare the GitHub README.", priority: "High", dueDate: "2026-08-29", category: "Work", completed: false },
  { id: 2, title: "Review JavaScript concepts", description: "Revise array methods, async JavaScript and ES6+ patterns.", priority: "Medium", dueDate: "2026-08-30", category: "Learning", completed: false },
  { id: 3, title: "Plan weekend tasks", description: "Create a simple list of errands and personal priorities.", priority: "Low", dueDate: "2026-08-31", category: "Personal", completed: true }
];

const emptyForm = { title: "", description: "", priority: "Medium", dueDate: "", category: "Work" };

function App() {
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem("taskflow-tasks")) || starterTasks; }
    catch { return starterTasks; }
  });
  const [filter, setFilter] = useState("All");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Newest");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => localStorage.setItem("taskflow-tasks", JSON.stringify(tasks)), [tasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
    high: tasks.filter(t => t.priority === "High" && !t.completed).length
  }), [tasks]);

  const visibleTasks = useMemo(() => {
    const result = tasks.filter(task => {
      const statusOK = filter === "All" || (filter === "Active" && !task.completed) || (filter === "Completed" && task.completed);
      const categoryOK = category === "All" || task.category === category;
      const q = search.trim().toLowerCase();
      const searchOK = !q || task.title.toLowerCase().includes(q) || task.description.toLowerCase().includes(q);
      return statusOK && categoryOK && searchOK;
    });
    return [...result].sort((a, b) => {
      if (sort === "Priority") return ({ High: 1, Medium: 2, Low: 3 }[a.priority] - { High: 1, Medium: 2, Low: 3 }[b.priority]);
      if (sort === "Due date") return (a.dueDate || "9999-12-31").localeCompare(b.dueDate || "9999-12-31");
      return b.id - a.id;
    });
  }, [tasks, filter, category, search, sort]);

  const openCreate = () => { setEditingTask(null); setForm(emptyForm); setIsFormOpen(true); };
  const openEdit = task => {
    setEditingTask(task);
    setForm({ title: task.title, description: task.description, priority: task.priority, dueDate: task.dueDate, category: task.category });
    setIsFormOpen(true);
  };
  const closeForm = () => { setIsFormOpen(false); setEditingTask(null); setForm(emptyForm); };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingTask) {
      setTasks(current => current.map(t => t.id === editingTask.id ? { ...t, ...form, title: form.title.trim() } : t));
    } else {
      setTasks(current => [{ id: Date.now(), ...form, title: form.title.trim(), completed: false }, ...current]);
    }
    closeForm();
  };

  const toggleTask = id => setTasks(current => current.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTask = id => setTasks(current => current.filter(t => t.id !== id));
  const clearCompleted = () => setTasks(current => current.filter(t => !t.completed));

  const formatDate = date => date
    ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${date}T00:00:00`))
    : "No due date";

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark"><ListTodo size={19}/></span><span>Task<span>Flow</span></span></a>
        <div className="topbar-right"><span className="portfolio-label">React Portfolio Project</span><button className="avatar">S</button></div>
      </header>

      <main id="top" className="dashboard">
        <section className="intro">
          <div>
            <p className="eyebrow">PERSONAL WORKSPACE</p>
            <h1>Good plans.<br/><span>Better progress.</span></h1>
            <p className="intro-copy">A practical React task manager demonstrating state, hooks, forms, filtering, reusable components and persistent browser storage.</p>
          </div>
          <button className="add-button" onClick={openCreate}><Plus size={19}/> Add task</button>
        </section>

        <section className="stats-grid">
          <Stat label="Total tasks" value={stats.total}/>
          <Stat label="In progress" value={stats.active}/>
          <Stat label="Completed" value={stats.completed}/>
          <Stat label="High priority" value={stats.high} accent/>
        </section>

        <section className="workspace">
          <div className="toolbar">
            <div className="filter-tabs">
              {["All","Active","Completed"].map(item => (
                <button key={item} className={filter === item ? "tab active" : "tab"} onClick={() => setFilter(item)}>
                  {item}<small>{item === "All" ? stats.total : item === "Active" ? stats.active : stats.completed}</small>
                </button>
              ))}
            </div>
            <div className="toolbar-controls">
              <label className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks..." /></label>
              <Select value={category} onChange={setCategory} options={["All","Work","Learning","Personal"]}/>
              <Select value={sort} onChange={setSort} options={["Newest","Priority","Due date"]}/>
            </div>
          </div>

          <div className="task-list">
            {visibleTasks.length === 0
              ? <EmptyState onAdd={openCreate} search={search}/>
              : visibleTasks.map(task => <TaskCard key={task.id} task={task} onToggle={toggleTask} onEdit={openEdit} onDelete={deleteTask} formatDate={formatDate}/>)
            }
          </div>

          {stats.completed > 0 && <div className="list-footer"><span>{stats.completed} completed task{stats.completed !== 1 ? "s" : ""}</span><button onClick={clearCompleted}>Clear completed</button></div>}
        </section>
      </main>

      <footer><span>Built with React • Hooks • LocalStorage</span><span>Sweta © 2026</span></footer>

      {isFormOpen && <TaskModal form={form} setForm={setForm} editingTask={editingTask} onClose={closeForm} onSubmit={handleSubmit}/>}
    </div>
  );
}

function Stat({ label, value, accent }) {
  return <div className={accent ? "stat accent" : "stat"}><span>{label}</span><strong>{value}</strong></div>;
}

function Select({ value, onChange, options }) {
  return <label className="select-wrap"><select value={value} onChange={e => onChange(e.target.value)}>{options.map(o => <option key={o}>{o}</option>)}</select><ChevronDown size={15}/></label>;
}

function TaskCard({ task, onToggle, onEdit, onDelete, formatDate }) {
  return (
    <article className={task.completed ? "task-card completed" : "task-card"}>
      <button className="check-button" onClick={() => onToggle(task.id)} aria-label="Toggle task">{task.completed ? <Check size={17}/> : <Circle size={18}/>}</button>
      <div className="task-content">
        <div className="task-title-row"><h2>{task.title}</h2><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span></div>
        <p>{task.description || "No description added."}</p>
        <div className="task-meta"><span>{task.category}</span><span>Due {formatDate(task.dueDate)}</span></div>
      </div>
      <div className="task-actions">
        <button onClick={() => onEdit(task)} aria-label="Edit task"><Edit3 size={17}/></button>
        <button onClick={() => onDelete(task.id)} aria-label="Delete task"><Trash2 size={17}/></button>
      </div>
    </article>
  );
}

function EmptyState({ onAdd, search }) {
  return <div className="empty-state"><div className="empty-icon"><ListTodo size={26}/></div><h2>{search ? "No matching tasks" : "Your task list is empty"}</h2><p>{search ? "Try a different search term." : "Add your first task and start making progress."}</p>{!search && <button onClick={onAdd}><Plus size={17}/> Add your first task</button>}</div>;
}

function TaskModal({ form, setForm, editingTask, onClose, onSubmit }) {
  const update = (field, value) => setForm(current => ({ ...current, [field]: value }));
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={e => e.stopPropagation()}>
        <div className="modal-header"><div><p className="eyebrow">TASK DETAILS</p><h2>{editingTask ? "Edit task" : "Create a task"}</h2></div><button className="close-button" onClick={onClose}><X size={20}/></button></div>
        <form onSubmit={onSubmit}>
          <label>Task title<input autoFocus value={form.title} onChange={e => update("title", e.target.value)} placeholder="e.g. Build the dashboard" required/></label>
          <label>Description<textarea value={form.description} onChange={e => update("description", e.target.value)} placeholder="Add a little context..." rows="4"/></label>
          <div className="form-grid">
            <label>Priority<Select value={form.priority} onChange={v => update("priority", v)} options={["High","Medium","Low"]}/></label>
            <label>Category<Select value={form.category} onChange={v => update("category", v)} options={["Work","Learning","Personal"]}/></label>
          </div>
          <label>Due date<input type="date" value={form.dueDate} onChange={e => update("dueDate", e.target.value)}/></label>
          <div className="modal-actions"><button type="button" className="cancel-button" onClick={onClose}>Cancel</button><button type="submit" className="save-button">{editingTask ? "Save changes" : "Create task"}</button></div>
        </form>
      </div>
    </div>
  );
}

export default App;