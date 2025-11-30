const tasks = []; //init where tasks will be stored

while (true) {
    // ask for user input
    let task = prompt("Enter a task (or type 'done' to finish):");

    // check if user input is 'done'
    if (task.toLowerCase() === 'done') {
        break; // if 'done', break out of while loop
    }

    tasks.push(task); // add the task to the list
}

// display the tasks
console.log("Your To-Do List:");

for (let i=0; i<tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`); // print each task with its number
}