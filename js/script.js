// let a=10;
// console.log(a);
// console.log("Working...")
// //test();//blocking code Sync
// //setTimeout(test,1000); //Async
// let id=setInterval(test,1000);//handler
// let count=1;

// console.log("After test")


// function test()
// {

//     console.log("test called");
//     count++;
//     if(count==6)
//         clearInterval(id);

//     //test();
//   //  setTimeout(test,1000);
// }


// console.log("First");
// setTimeout(test,1000);//async 
// console.log("Second");

// function test()
// {
//     console.log("Test called");

// }

const timerDiv=document.querySelector("#timerDiv");
const startBtn=document.querySelector("#startBtn");
const stopBtn=document.querySelector("#stopBtn");

const lapBtn=document.querySelector("#lapBtn");
const lapRecord=document.querySelector("#lapRecord");
let id;
let count=0;
startBtn.addEventListener("click",()=>{
    clearInterval(id);
    id= setInterval(counter,1000);


})

function counter()
{
    count++;
    timerDiv.innerHTML=count;

}
stopBtn.addEventListener("click",()=>{
    clearInterval(id);

})
lapBtn.addEventListener("click",()=>{
    let element=document.createElement("div");
    element.innerHTML=count;
    lapRecord.appendChild(element);

})