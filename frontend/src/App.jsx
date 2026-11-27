
import { useState, useEffect } from "react";
import API from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await API.get("/tasks");
        setTasks(response.data.tasks);
      } catch (error) {
        console.log("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      const response = await API.post("/tasks", {
        title: title.trim(),
      });

      setTasks((prevTasks) => [...prevTasks, response.data.task]);
      setTitle("");
    } catch (error) {
      console.log("Error adding task:", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task._id !== id)
      );
    } catch (error) {
      console.log("Error deleting task:", error);
    }
  };

  const editTask = (task) => {
    setEditId(task._id);
    setTitle(task.title);
  };

  const updateTask = async () => {
    if (!title.trim()) return;

    try {
      const response = await API.put(`/tasks/${editId}`, {
        title: title.trim(),
      });

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === editId ? response.data.task : task
        )
      );

      setEditId(null);
      setTitle("");
    } catch (error) {
      console.log("Error updating task:", error);
    }
  };

  const toggleStatus = async (id) => {
    const task = tasks.find((item) => item._id === id);

    if (!task) return;

    const newStatus =
      task.status === "pending" ? "completed" : "pending";

    try {
      const response = await API.patch(`/tasks/${id}/status`, {
        status: newStatus,
      });

      setTasks((prevTasks) =>
        prevTasks.map((item) =>
          item._id === id ? response.data.task : item
        )
      );
    } catch (error) {
      console.log("Error updating task status:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex rounded-2xl bg-indigo-100 p-4 text-3xl">
            ✓
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-800">
            My Todo List
          </h1>

          <p className="mt-2 text-slate-500">
            Organize your day, one task at a time.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-xl shadow-slate-200/70 sm:p-8">

          <div className="mb-7 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-indigo-50 p-4">
              <p className="text-sm font-medium text-indigo-600">
                Total Tasks
              </p>
              <h2 className="mt-1 text-3xl font-bold text-indigo-900">
                {tasks.length}
              </h2>
            </div>

            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="text-sm font-medium text-emerald-600">
                Completed
              </p>
              <h2 className="mt-1 text-3xl font-bold text-emerald-900">
                {tasks.filter((task) => task.status === "completed").length}
              </h2>
            </div>
          </div>

          <div className="mb-8 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  editId !== null ? updateTask() : addTask();
                }
              }}
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />

            <button
              onClick={editId !== null ? updateTask : addTask}
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 active:scale-95"
            >
              {editId !== null ? "Save Changes" : "+ Add Task"}
            </button>
          </div>

          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">
              Your Tasks
            </h2>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
              {tasks.length} tasks
            </span>
          </div>

          <div className="space-y-3">
            {tasks.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-slate-200 py-12 text-center">
                <div className="mb-3 text-4xl">📝</div>
                <p className="font-semibold text-slate-600">
                  No tasks yet
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Add your first task to get started!
                </p>
              </div>
            ) : (
              tasks.map((task) => (
                <div
                  key={task._id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 transition hover:border-indigo-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div
                      className={`mt-1 h-3 w-3 shrink-0 rounded-full ${
                        task.status === "completed"
                          ? "bg-emerald-500"
                          : "bg-amber-400"
                      }`}
                    />

                    <div className="min-w-0">
                      <h3
                        className={`wrap-break-words font-semibold ${
                          task.status === "completed"
                            ? "text-slate-400 line-through"
                            : "text-slate-800"
                        }`}
                      >
                        {task.title}
                      </h3>

                      <span
                        className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          task.status === "completed"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {task.status === "completed"
                          ? "Completed"
                          : "Pending"}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      onClick={() => toggleStatus(task._id)}
                      className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100"
                    >
                      ✓ Status
                    </button>

                    <button
                      onClick={() => editTask(task)}
                      className="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTask(task._id)}
                      className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-slate-400">
          Stay focused. Keep getting things done.
        </p>

      </div>
    </div>
  );
}

export default App;
