import tasks from "../data/tasks.js";

/**
 * removes a task by its id.
 * @param {*} id - the id to remove.
 * @returns - true if removed false if not removed.
 */
function removeTaskById(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === x) {
      tasks.splice(i, 1);
      return true;
    }
  }
  return false;
}

/**
 * 
 * @param {*} id - the id of the task tht needs to be marked as done. 
 * @returns - returns the task or null.
 */
function markAsDone(id) {
  for (const task of tasks) {
    if (task.id === id) {
      task.done = true;
      return task;
    }
  }

  return null;
}






