// //---- keyword var----//
// var a;//dec
//  a=10;//init
//  console.log(a);
// var a1=10;//dec+init
// a1=20;//re init
//  console.log(a1);

// var a2;//re decla

// //----let-----//
// let b;//dec
// b=20;//init//dec+init
// let b1=30;//re dec
// b1=40;
// // let b1; it shows the error redeclaration is not possible

// //------const-----//
// // const c; is shows error 
// const c1=10;//dec+init

// example //
// debugger;
// let a=30;
// console.log(a);
// a1=50;
// console.log(a1);
// var a1;
// console.log(a1);

// let num1 = parseInt(prompt("Enter number 1"))
// let num2 = prompt("Enter number 2")
// console.log(num1 - num2);
// console.log(num1);

//switch case//
// let day=4;
// switch(day){
// case 0:{
//     console.log('monday');
//     break;
// }
// case 1:{
//     console.log('tuseday');
//     break;
// }
// case 2:{
//     console.log('wednesday');
//     break;
// }
// case 3:{
//     console.log('thursday');
//     break;
// }
// case 4:{
//     console.log('friday');
//     break;
// }
// default:{
//     console.log('invalid day');
// }
// }

//for loop(init,condition,updation){}
// for(let i=0;i<=10;i++){
//     console.log(i);
// }

//while (condition){}
// let a=0;
// while(a<=10){
//     console.log(a);
//     a++; 
//         }

//do{}while(condition)

//print the digits of a number
// let num=95432;
// while(num>0){
//     let ld=num%10;
//     console.log(ld);
//     num=parseInt(num/10)
// }
//print reverse a number
let n=23456;
let rem=0;
let rev=0;
while(n>0)
{
    let rem=n%10;
    rev=rev*10+rem;
    n=parseInt(n/10)
}
 console.log(rev);

//print decimal to binary
//print palindrome
//print armstrong number
// 153-> 3^3 + 5^3 + 1^3






