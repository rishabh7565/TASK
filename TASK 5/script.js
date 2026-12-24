let tasks =
(JSON.parse(localStorage.getItem("tasks")) || []).map(task =>
    typeof task === 'string' ? {text: task, completed: false} : task
).filter(task => typeof task?.text === 'string');

const taskInput =
document.getElementById("taskInput");

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");

const searchInput =
document.getElementById("search");

const filterSelect =
document.getElementById("filter");

function saveTasks(){
localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);
}

function updateStats(){

const total = tasks.length;

const completed =
tasks.filter(
task => task.completed
).length;

const pending =
total - completed;

document.getElementById("total").textContent =
total;

document.getElementById("completed").textContent =
completed;

document.getElementById("pending").textContent =
pending;

}

function renderTasks(){

taskList.innerHTML = "";

const searchText =
searchInput.value.toLowerCase();

const filterValue =
filterSelect.value;

let filteredTasks =
tasks.filter(task =>
task.text.toLowerCase().includes(searchText)
);

if(filterValue === "completed"){
filteredTasks =
filteredTasks.filter(
task => task.completed
);
}

if(filterValue === "pending"){
filteredTasks =
filteredTasks.filter(
task => !task.completed
);
}

filteredTasks.forEach(task=>{
const index = tasks.indexOf(task);

const li =
document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

const label = document.createElement('span');
label.textContent = task.text;
const actions = document.createElement('div');
actions.className = 'actions';
for (const [name, handler] of [['✓', toggleTask], ['Edit', editTask], ['Delete', deleteTask]]) {
    const button = document.createElement('button');
    button.textContent = name;
    button.addEventListener('click', () => handler(index));
    actions.append(button);
}
li.append(label, actions);

taskList.appendChild(li);

});

updateStats();

}

function addTask() {
    const text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({
        text: text,
        completed: false
    });



    saveTasks();
    renderTasks();

    taskInput.value = "";
}



function toggleTask(index){

tasks[index].completed =
!tasks[index].completed;

saveTasks();
renderTasks();

}

function editTask(index){

const updated =
prompt(
"Edit Task",
tasks[index].text
);

if(updated){

tasks[index].text = updated;

saveTasks();
renderTasks();

}

}

function deleteTask(index){

tasks.splice(index,1);

saveTasks();
renderTasks();

}

addBtn.addEventListener(
"click",
addTask
);

searchInput.addEventListener(
"input",
renderTasks
);

filterSelect.addEventListener(
"change",
renderTasks
);

renderTasks();