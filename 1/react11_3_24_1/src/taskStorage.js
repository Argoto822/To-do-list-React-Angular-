export const TASKS_STORAGE_KEY = 'angular_tasks_v1';

export function readTasks() {
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeTasks(tasks) {
  try {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // ignore
  }
}

export function addTask(task) {
  const tasks = readTasks();
  writeTasks([...tasks, task]);
  return task;
}

function sameId(a, b) {
  return String(a) === String(b);
}

export function updateTask(id, patch) {
  const tasks = readTasks().map((task) =>
    sameId(task.id, id) ? { ...task, ...patch } : task
  );
  writeTasks(tasks);
  return tasks;
}

export function toggleTaskStatus(id) {
  const task = readTasks().find((t) => sameId(t.id, id));
  if (!task) return readTasks();
  return updateTask(id, {
    status: task.status === 'completed' ? 'pending' : 'completed'
  });
}

export function removeTask(id) {
  const tasks = readTasks().filter((task) => !sameId(task.id, id));
  writeTasks(tasks);
  return tasks;
}
