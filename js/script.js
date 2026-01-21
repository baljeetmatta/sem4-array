//document->object->DOM Tree
//    document.write("Hello");
//         document.write("Test");

//console.log(testvariable);
"use strict"
// let testvariable=10;

// //testvariabl=20;

// console.log(typeof testvariable);

// testvariable="Sumit";
// console.log(typeof testvariable);

// console.log(testvariable);
//1. Program, Input output , data type, control structures
//1. Sequential 
// Transfer of control/decision control/selection control
// (if, if else, else if, switch, ?:(ternary))
// loop control/iteration logic (while, do-while,for) 
// break, continue

//Datatype arrayname[size];

//let arr=[10,20,"Name",23.3];
//console.log(typeof arr[3]);
// let arr=[];
// arr[0]=20;
// arr[20]=100;
// console.log(arr);
//let arr=[10,20,30,40];
//console.log(arr);
//document.write(arr);

// for( i=0;i<arr.length;i++)

//     console.log(arr[i]);

//     console.log(arr[i]);


//     document.write(arr[i]);

//push,pop,shift,unshift

//let arr=[10,20,30,40];
// arr.push(100);
// console.log(arr);
// let element=arr.pop();

// console.log(arr);

// console.log(element);
// arr.shift();
// console.log(arr);
//arr.splice(2,0,100,200,300,400);
//console.log(arr);

//arr.splice(0,0,100)
//console.log(arr);
//iterators
//1. 
// for (let i=0;i<arr.length;i++)
//     console.log(arr[i]);

//FUNCTIONS - group of statements
//PROTOTYPE-SIGNATURE 
//returntype functionname(argments)
// void test(char[] msg)

// function test(msg)//Definition
// {
//     console.log(msg);
// }
// test("Test called");
// test("Another test");

//forEach,map,filter


// let arr=[10,20,30];
// print(arr);
// let arr1=[100,300,200];
// print(arr1);

// // for(let i=0;i<arr.length;i++)
// //     console.log(arr[i]);
// //let arr1=[100,200,300];

// // print();
// // print();
// // printarr();
// // function print()
// // {
// //     for(let i=0;i<arr.length;i++)
// //     console.log(arr[i]);

// // }
// // function printarr()
// // {
// //     for(let i=0;i<arr1.length;i++)
// //     console.log(arr1[i]);

// // }

// function print(arr)
// {
//     for(let i=0;i<arr.length;i++)
//         console.log(arr[i]);

// }

// let arr=[100,200,300];
// print(arr,mylogic);
// let arr1=[10,20,30]
// print(arr1,mylogic)
// //callback function
// function print(arr,callback)
// {
//     for(let i=0;i<arr.length;i++)
//         callback(arr[i],i,arr);

//         //console.log(arr[i]);
// }
// function mylogic(item,index,arr)
// {

    

//     console.log(item,index);

//  //   console.log("Hello");


// }



//foreach,map, filter



//let arr=[10,20,30];

// arr.forEach(mylogic);

// function mylogic(item,index)
// {
//     console.log(index);

// }

// function print(a,b)
// {
//     console.log(arguments[2]);

//     console.log(a,b);
// }
// print(10,20,30);
//too few argments
//print(10,20,30)
//too many arguments

//let arr=[10,21,30];
// let result=[];
// arr.forEach(function(item){

//     result.push(item*2);
// })
// console.log(result);

//return item;
// let results=arr.map(function(item){

//     if(item%2==0)
//     return item;
// else
//     return 0;




// })

//let results=[];
// arr.forEach(function(item){
//     if(item%2==0)
//         results.push(item);
// })
//return true
// let results=arr.filter(function(item){
//     if(item%2==0)
//         return true;
   


// })

// console.log(results);

//FUNCTIONS

//block of statements
//SIGNATURE, PROTOTYPE
//returntype name(arguments)
// void display(char* msg)
// function display(msg)//definition
// {
//     console.log("Display called ",msg);

// }
//display("Good Morning");//calling
//C, C++
//Too few arguments
//display();
// let a=10;
// let b=20;
// function sum(a,b)
// {
//     let c=a+b;
//     console.log(c);
//     return c;

// }
// let result=sum(10,20,30);
// console.log(result);
// function sum()
// {

//     //arguments
//     let result=0;
//     for(let i=0;i<arguments.length;i++)
//     result+=arguments[i];

//     console.log(result);

//
//console.log(arguments[i]);


// }

// //sum();
// //sum(10);
// sum(10,20);

// function test(){

//     let a=10;
//    // console.log(b);
//     var b=20;

//     if (a>=10)
//     {
//        // console.log(b);
//         var b=20;
//         console.log(b);

//     }

//     console.log(a,b);
// }
// test();

// function sum(a,b=0)
// {
//     return a+b;
// }
// console.log(sum(10));

//function as expression

// function test()
// {

// }
// test();
// let a=test;
// console.log(a);


// let add=function ()
// {
//     console.log("Add function");
// }
// let sum=10;
// console.log(sum);
// //console.log(add());
// add();

//short hand definition
//add();
// var add=()=>{
//     console.log("Add ")
// }
// // var sum=(a,b)=>{

// //     return a+b;
// // }
// var sum=(a,b)=>a+b;
// //let display=(a)=> a*a;
// //let display=a=>a*a;



// console.log(sum(10,20));
// console.log(display(10));




// test();
// function test()
// {
//     console.log("Test called");

// }



//OBJECTS
// let obj={"name":"Code",
//     city:"Karnal",age:20,"city":"Panipat",
//     marks:[240,260],
//     grades:{"sem1":8.4,"sem2":9.0},
//     change:function(){
//         console.log(obj.name);

//     },
//     display
// };

// function display()
// {
//     console.log(obj.name);

// }
// obj.change();
// obj.display();


//     obj.name="C1";

// console.log(obj.name,obj.city,obj.marks[0]);
// obj.marks.forEach((item)=>{
//     console.log(item);
// })
// console.log(obj.grades);



let person1={
    "full name":"Person name",
    name:"Person 1",
    age:20,
    display
}
console.log(person1.name);
console.log(person1["full name"]);
let prop="age";
console.log(person1[prop]);


for(let k in person1)
{
    console.log(k,person1[k]);


}

// //console.log(person1.name,person1.full name)
function display(){

    console.log(this.name);
}

// let person2={
//     name:"Person 2",
//     age:30,
//     display
// }
// person1.display();
// person2.display();















