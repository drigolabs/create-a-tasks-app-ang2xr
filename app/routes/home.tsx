import { useState } from "react";
import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
  return [{ title: "Tasks App" }];
}

interface Task {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      const newTask: Task = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date(),
      };
      setTasks([newTask, ...tasks]);
      setInputValue("");
    }
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="tasks-container">
      <div className="tasks-card">
        <header className="tasks-header">
          <h1>Tasks</h1>
          <p className="tasks-subtitle">Manage your daily tasks</p>
        </header>

        <form onSubmit={addTask} className="task-input-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What needs to be done?"
            className="task-input"
            autoFocus
          />
          <button type="submit" className="add-button">
            Add Task
          </button>
        </form>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All ({tasks.length})
          </button>
          <button
            className={`filter-tab ${filter === "active" ? "active" : ""}`}
            onClick={() => setFilter("active")}
          >
            Active ({activeCount})
          </button>
          <button
            className={`filter-tab ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Completed ({completedCount})
          </button>
        </div>

        <div className="tasks-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <p>
                {filter === "all" && "No tasks yet. Add one above to get started!"}
                {filter === "active" && "No active tasks. Great job!"}
                {filter === "completed" && "No completed tasks yet."}
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div key={task.id} className={`task-item ${task.completed ? "completed" : ""}`}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="task-checkbox"
                  id={`task-${task.id}`}
                />
                <label htmlFor={`task-${task.id}`} className="task-text">
                  {task.text}
                </label>
                <button onClick={() => deleteTask(task.id)} className="delete-button" aria-label="Delete task">
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        {tasks.length > 0 && completedCount > 0 && (
          <footer className="tasks-footer">
            <button onClick={clearCompleted} className="clear-completed">
              Clear Completed ({completedCount})
            </button>
          </footer>
        )}
      </div>
    </main>
  );
}
