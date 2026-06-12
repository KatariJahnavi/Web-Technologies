// let name='Janu';
// let score=90;
// console.log(`The name is ${name} the score is ${score}`);
// console.log(`The name is ${name} the score is ${score/10}`);
// console.log('The name is',name,'the score is',score);--readability less


// let num=parseInt(prompt('Enter a number to print the table'));
// for(let i=1; i<=10; i++){
//     console.log(`${num} x ${i} = ${num*i}`);
// }


// let s1 = 'abc';
// let s2 = "abc";
// let S1 = new String('abc');// {'abc'}---->'abc'
// let S2 = new String('abc');
// let s3='abc';
// console.log(s1===s3);//false
// console.log(s1==s3);//true
// console.log(s1===s3);//false

//properties
//length
// let s1='abc'
// console.log(s1.length);

//methods
//1.trimStart()
//From a sentence,find the first word longer than 5 letters.
const str="We are enjoying Learning Javascript";
let words=str.split(' ')
let op=words.find((el)=>{
    return el.length
})
console.log(op);