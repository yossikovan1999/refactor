let id = 0

/**
 * this function is in charge of creating a task.
 * @param {*} title - the title of the task.
 * @param {*} done - true/false.
 * @param {*} owner - owners name.
 * @returns 
 */
function createTask(title="no task added", done = false, owner = "Guest"){
    
    //this will increment the id by 1.
    id += 1;
    
    //task object
    return {
        id : id, 
        title : title, 
        done : done, 
        owner : owner
    }

}

export default createTask;