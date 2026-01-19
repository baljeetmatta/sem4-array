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

let arr=[10,21,30];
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
let results=arr.filter(function(item){
    if(item%2==0)
        return true;
   


})

console.log(results);










