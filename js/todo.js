const taskList=document.getElementById('taskList');
const taskname=document.getElementById('taskname');
const addTaskBtn=document.getElementById('addBtn');
let taskId=0;
let tasks=[];
//localStorage.setItem("test",10);
//const data=localStorage.getItem("test");
//console.log(data,typeof data);
//let data=[10,20];
//document.write(data);
//localStorage.setItem("test","1");

// //localStorage.setItem("array",data);
// let obj={name:"test",age:22};
// //document.write(JSON.stringify(obj));
// localStorage.setItem("obj",JSON.stringify(obj)  );

// const data=JSON.parse( localStorage.getItem("obj"));

// console.log(data);
// console.log(obj);

function storeLocal(){
    localStorage.setItem("tasks",JSON.stringify(tasks) );
}


function addTask(){

    taskId++;
    let task={
        title:taskname.value,
        status:"pending",
        id:taskId

    }
    tasks.push(task);
    console.log(tasks);
storeLocal();


    addToUI(task);

   
}
function addToUI(task){
     const newTask=document.createElement("div");

     const titleSpan=document.createElement("span");
     titleSpan.innerHTML=task.title;

    newTask.appendChild(titleSpan);

    const checkbox=document.createElement("input");
    checkbox.type="checkbox";
    if(task.status=="completed"){
        checkbox.checked=true;
        titleSpan.style.textDecoration="line-through";
                
    }

     newTask.appendChild(checkbox);

   

    const delBtn=document.createElement("button");
    delBtn.innerHTML="Delete";
    newTask.appendChild(delBtn);
    delBtn.addEventListener("click",()=>{

            tasks=tasks.filter((item)=>{
                if(item.id!=task.id)
                    return true;

            })
            console.log(tasks);
            taskList.removeChild(newTask);
            storeLocal();

    })


    checkbox.addEventListener("click",()=>{
        console.log(checkbox.checked);
        let status="pending";
        if(checkbox.checked){
                titleSpan.style.textDecoration="line-through";
                status="completed";
        }
        else{
              titleSpan.style.textDecoration="none";

              
        }
        //console.log(tasks);
        tasks=tasks.map((item)=>{
            if(item.id==task.id)
                item.status=status;
            return item;
        })
storeLocal();
        console.log(tasks);
    })
     
   
    taskList.appendChild(newTask);
    taskname.value="";
}
addTaskBtn.addEventListener("click",()=>{
    addTask();


})
taskname.addEventListener("keyup",(e)=>{

    if(e.key==="Enter"){
        addTask();


    }
    
})

//1. Local Storage
//2. tasks
//3. UI
//4. Task id 
function getLocal(){
        tasks=JSON.parse(localStorage.getItem("tasks"));
        if(tasks==null){
            tasks=[];
        }
        //console.log(tasks);

tasks.forEach((task)=>{
    addToUI(task);
    if(task.id>taskId)
        taskId=task.id
    });


   
    
}
getLocal();
