
/**
 * print all of the tasks. 
 */
function printAll() {
  
  for(const task of tasks){
      console.log("#" + tasks.id, tasks.title, tasks.done ? "[v]" : "[ ]", tasks.owner);
  }
}