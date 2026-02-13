//console.log(document.all);
//getElementById
//getElementsByClassName
//getElementsByTagName
// const para =document.getElementsByTagName("p");
// for(i=0;i<para.length;i++){
//     para[i].style.color="blue" ;
// }

// const allPara= document.querySelectorAll("p");
// allPara.forEach((p)=>{
//     p.style.fontSize="20px" ;

// });

// const para= document.querySelector("#mypara");
// para.innerHTML="This is changed from JS";
//para=10;




//console.log(para);



// para.forEach((p)=>{
//     p.style.color="red" ;

// })
//console.log(para[0].innerText);
//para[0].innerHTML="This is <b>changed</b> from JS";

// const myinput=document.getElementById("myinput");
// console.log(myinput.innerHTML);

// const para=document.getElementById("mypara");
// para.innerHTML="This is changed from JS";



// function test(){
//     alert("This is clicked");
//     const para=document.getElementById("mypara");
//     para.innerHTML="Code changed";

// }
// test();

const para=document.getElementById("mypara");
// para.onclick=function(){
//     alert("This is clicked");
// }
para.addEventListener("click",function(){
    alert("This is clicked");





})

const sendBtn=document.getElementById("sendBtn");
const myinput=document.getElementById("myinput");
const container=document.getElementById("container");
sendBtn.addEventListener("click",function(){

   // alert(myinput.value);
   const p= document.createElement("p");
   p.innerHTML="New Content";
   container.appendChild(p);

});