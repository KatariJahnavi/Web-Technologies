//! AJAX
//  AJAX stands for Asynchronous javascript and xml (json)
//  AJAX is a web dev technique used byu the developers  to change the specific part of the webpage without causing a full page reload

// for AJAX we need
// fetch()
// DOM
// Promise

// ! fetch ->
// fetch is the method of the browser present inside the window 
// it is used to make http request 
// get , post , put , patch , delete

// ! Syntax to fetch the data from the server 

// let p = fetch('url')// it accepts the server address (api), it returns a promise
// p.then((res)=>{
//     console.log(res); // after consuming that promise we will recieve response object , response object contains a method called as json 
//     // if we call json it will again return a promise 
//     return res.json()
// }).then((data)=>{
//     console.log(data); // now we have recieved the data
// }).catch((err)=>{
//  console.log(err);
// })

// ! Example
// first way to fetch an api by using then and catch
// let p1 = fetch('https://fakestoreapi.com/products')
// console.log(p1);
// p1.then((res)=>{
//     console.log(res);
//     return res.json()
// }).then((data)=>{
//     console.log(data);
// }).catch((err)=>{
//     console.log(err);
// })

// ! async await to fetch an api

async function getData(){
 try{
      let res = await fetch('https://fakestoreapi.com/products')
 let data =  await res.json()
 console.log(data);
 }catch(err){
    console.log(err);
 }
}
getData()
async function getData(){
    let res = await fetch('https://fakestoreapi.com/products')
    let data = await res.json()
   createLayout(data);
   
}
getData()

let body = document.body
let container = document.createElement('section')
container.classList.add('container')
function createLayout(d){
    d.forEach((el)=>{
        let card = document.createElement('div')
        card.classList.add('cards')
        let img =document.createElement('img')
        img.src = el.image
        let h3 = document.createElement('h3')
        h3.innerText = el.title.slice(0,20)
        let h4 = document.createElement('h4')
        h4.textContent = el.price
        let p = document.createElement('p')
        p.innerText = el.description.slice(0,60)
        card.appendChild(img)
        card.appendChild(h3)
        card.appendChild(p)
        card.appendChild(h4)
         container.appendChild(card)
    })
}
body.appendChild(container)


// *{
//     margin: 0;
//     padding: 0;
//     box-sizing: border-box;
// }
// .container{
//     display: flex;
//     gap: 30px;
//     align-items: center;
//     justify-content: center;
//     flex-wrap: wrap;
// }
// .cards{
//     height: 300px;
//     width: 250px;
//     border: 2px solid black;
//     padding: 20px;
// }
// .cards img{
//     height: 50%;
// }


// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Document</title>
//     <link rel="stylesheet" href="./style.css">
// </head>
// <body>
    

//     <script src="./script.js"></script>
// </body>
// </html>