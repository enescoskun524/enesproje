let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

renderTasks();

function addTask(){

const text =
document.getElementById("taskInput");

const priority =
document.getElementById("priority");

if(text.value.trim()===""){
alert("Görev giriniz");
return;
}

tasks.push({

id:Date.now(),

text:text.value,

priority:priority.value,

completed:false,

date:new Date()
.toLocaleString("tr-TR")

});

saveTasks();

text.value="";
}

function renderTasks(){

const taskList =
document.getElementById("taskList");

taskList.innerHTML="";

tasks.forEach(task=>{

let cls="low";

if(task.priority==="Orta")
cls="medium";

if(task.priority==="Yüksek")
cls="high";

taskList.innerHTML+=`

<div class="task ${task.completed ? "completed" : ""}">

<div class="left">

<input
type="checkbox"
${task.completed ? "checked" : ""}
onchange="toggleTask(${task.id})"
>

<div>

<h4>${task.text}</h4>

<small>${task.date}</small>

</div>

<span class="priority ${cls}">
${task.priority}
</span>

</div>

<div class="actions">

<i
class="fa-solid fa-pen"
onclick="editTask(${task.id})"
></i>

<i
class="fa-solid fa-trash"
onclick="deleteTask(${task.id})"
></i>

</div>

</div>

`;

});

updateDashboard();
}

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

renderTasks();
}

function deleteTask(id){

tasks =
tasks.filter(
task => task.id !== id
);

saveTasks();
}

function toggleTask(id){

tasks =
tasks.map(task=>

task.id===id

? {
...task,
completed:!task.completed
}

: task

);

saveTasks();
}

function editTask(id){

const task =
tasks.find(
t=>t.id===id
);

const newText =
prompt(
"Görevi düzenle",
task.text
);

if(newText){

task.text=newText;

saveTasks();
}

}

function searchTask(){

const value =
document
.getElementById("search")
.value
.toLowerCase();

document
.querySelectorAll(".task")
.forEach(task=>{

task.style.display =
task.innerText
.toLowerCase()
.includes(value)

? "flex"

: "none";

});

}

function updateDashboard(){

const total =
tasks.length;

const completed =
tasks.filter(
t=>t.completed
).length;

const pending =
total-completed;

const percent =
total===0
? 0
: Math.round(
(completed/total)*100
);

document
.getElementById("totalTasks")
.innerText=total;

document
.getElementById("completedTasks")
.innerText=completed;

document
.getElementById("pendingTasks")
.innerText=pending;

document
.getElementById("successRate")
.innerText=
percent+"%";

document
.getElementById("progressText")
.innerText=
percent+"% Tamamlandı";

document
.getElementById("progressFill")
.style.width=
percent+"%";
}

document
.getElementById("themeBtn")
.addEventListener(
"click",
()=>{

document.body
.classList.toggle("dark");

}
);