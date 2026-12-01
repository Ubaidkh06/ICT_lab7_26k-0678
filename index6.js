// Array to store tasks
const tasks = [];

// Function to add a task
function addTask(task) {
    var flag = 0;
    task = task.trim();
    if (task.length == 0)
    {
        console.log("empty tasks can not be assigned");
    }
    else
    {
        for (i = 0; i < tasks.length; i++)
        {
            if (task == tasks[i])
            {
                console.log("same task can not be assigned more than once");
                flag = 1;
                break;
            }
        }
        if (flag == 0)
        {
            tasks.push(task);
            console.log("Task added: " + task)
        }
    }
}

// Function to remove a task by its index
function removeTask(index) {
  if (index >= 0 && index < tasks.length) {
    var removedTask = tasks.splice(index, 1);
    console.log("Task removed: " + removedTask);
  } else {
    console.log("Error: Invalid task index.");
  }
}

// Function to display all tasks
function displayTasks() {
  console.log("To-Do List:");
  for (var i = 0; i < tasks.length; i++) {
    console.log((i + 1) + ": " + tasks[i]);
  }
}

// Function to clear all tasks
function clearTasks() {
  while (tasks.length > 0)
  {
    tasks.pop();
  }
  console.log("All tasks cleared.");
}

function markDone(index)
{
    if (index >= 0 && index < tasks.length)
    {
        var temp = tasks[index];
        tasks[index] = tasks[index] + " [Done]";
        console.log("task marked as done: " + temp);
    }
    else
    {
        console.log("Error: Invalid task index.");
    }
}

function updateTask(index, newText)
{
    if (index >= 0 && index < tasks.length)
    {
        var temp = tasks[index];
        tasks[index] = newText;
        console.log("task '" + temp + "' updated to: " + tasks[index])
        
    }
    else
    {
        console.log("Error: Invalid task index.");
    }

}

function countPending()
{
    var count = 0;

    for (i = 0; i < tasks.length; i++)
    {
        var temp = "[Done]";
        if (temp != tasks[i].slice(tasks[i].length - 6))
        {
            count++;
        }
    }
    return count;
}

// Adding tasks
addTask("Completing Assignment");
addTask("Study for Quiz");
addTask("Lab Submission");
addTask("");
addTask(" ");
addTask("Lab Submission");


// Displaying current tasks
displayTasks();

// Removing the second task (index 1)
removeTask(1);
displayTasks();
// new: marking task as done
markDone(1);
displayTasks();
// new: updating a task
updateTask(0, "dusting")
displayTasks();

// new: counting pending:
var count = countPending();
console.log("Number of pending Tasks: " + count);

// Clearing all tasks
clearTasks();
displayTasks();

// the solution works because i am not assignining the const array a new memory address rather im just changing the data it is pointing at