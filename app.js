import { tasks } from "./data.js";
import createTask from "./models/task.js";
import printAll from "./utils/logger.js";
import {removeTaskById, markAsDone} from "./service/taskService.js";

/**
 * run app.
 */
function runApp() {
  
  createTask("Wash car")
  createTask("Read book", "Neriya");
  printAll();
  markAsDone(1);
  removeTaskById(999);
  printAll();
}

runApp();