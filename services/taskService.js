import tasks from "../data/tasks.js";

function removeTaskById(id) {
    
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === x) {
          tasks.splice(i, 1);
          return true;
        }
      }
      return false;
}