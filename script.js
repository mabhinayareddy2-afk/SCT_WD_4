const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const total = document.getElementById("total");
const completed = document.getElementById("completed");

let tasks = [];

window.onload = function(){

    const saved = localStorage.getItem("tasks");

    if(saved){

        tasks = JSON.parse(saved);

        displayTasks();

    }

};

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

addBtn.onclick = function(){

    const name = taskInput.value.trim();

    const date = taskDate.value;

    if(name===""){

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        id:Date.now(),

        name:name,

        date:date,

        done:false

    });

    taskInput.value="";

    taskDate.value="";

    saveTasks();

    displayTasks();

}

function displayTasks(){

    taskList.innerHTML="";

    tasks.forEach(task=>{

        const li=document.createElement("li");

        li.className="task";

        if(task.done){

            li.classList.add("completed");

        }

        li.innerHTML=`

        <div class="left">

            <input type="checkbox"

            ${task.done?"checked":""}

            onchange="toggleTask(${task.id})">

            <div>

                <div class="task-name">${task.name}</div>

                <div class="date">

                ${task.date ? task.date.replace("T"," | ") : "No Due Date"}

                </div>

            </div>

        </div>

        <div class="actions">

            <button class="edit"

            onclick="editTask(${task.id})">

            <i class="fa fa-pen"></i>

            </button>

            <button class="delete"

            onclick="deleteTask(${task.id})">

            <i class="fa fa-trash"></i>

            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

    updateCount();

}

function toggleTask(id){

    tasks.forEach(task=>{

        if(task.id===id){

            task.done=!task.done;

        }

    });

    saveTasks();

    displayTasks();

}

function editTask(id){

    const task=tasks.find(t=>t.id===id);

    const value=prompt("Edit Task",task.name);

    if(value && value.trim()!==""){

        task.name=value;

        saveTasks();

        displayTasks();

    }

}

function deleteTask(id){

    if(confirm("Delete this task?")){

        tasks=tasks.filter(task=>task.id!==id);

        saveTasks();

        displayTasks();

    }

}

function updateCount(){

    total.innerHTML=tasks.length;

    completed.innerHTML=tasks.filter(task=>task.done).length;

}