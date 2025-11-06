const inputBox=document.getElementById("input-box");
const listContainer=document.getElementById("list-container");
const dateElement=document.getElementById("date");
const today=new Date();
const options={weekday:'long',year:'numeric',month:'long',day:'numeric'};
dateElement.textContent=today.toLocaleDateString("en-US",options);

function addTask(){
    if(inputBox.value=== ''){
        alert("You have to write the task");
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=inputBox.value;
        listContainer.appendChild(li);
        let span=document.createElement("span");
        span.innerHTML="\u00d7"
        li.appendChild(span);
    }
    inputBox.value="";
    reorderTasks();
    saveData();
}

function reorderTasks(){
    const tasks=Array.from(listContainer.querySelectorAll("li"));
    tasks.sort((a,b)=>{
        if(a.classList.contains("checked") && !b.classList.contains("checked")){
            return 1;
        }else if(!a.classList.contains("checked") && b.classList.contains("checked")){
            return -1;
        }else{
            return 0;
        }
    })
    tasks.forEach(task=>listContainer.appendChild(task));
}
listContainer.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
        reorderTasks();
        saveData();
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false);
function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
}
function showTask(){
    listContainer.innerHTML=localStorage.getItem("data");
    reorderTasks();
}
showTask();

const showPendingBtn=document.getElementById("show-pending");
let showPending=false;
showPendingBtn.addEventListener("click",function(){
    const tasks=listContainer.querySelectorAll("li");
    if(!showPending){
        tasks.forEach(task=> {
            if(task.classList.contains("checked")){
                task.style.display="none";
            }else{
                task.style.display="block";
            }
        });
        showPendingBtn.textContent="Show All";
        showPending=true;
    }else{
        tasks.forEach(task=>task.style.display="block");
        showPendingBtn.textContent="Pending Task";
        showPending=false;
    }
});


const clearAllBtn=document.getElementById("clear-all");
clearAllBtn.addEventListener("click",function(){
    listContainer.innerHTML=" ";
    saveData();
})