// let elements='This is js class'


// let vegetables = `<ul>
// <li>Tomato</li>
// <li>Brinjal</li>
// <li>Potato</li>
// <li>Carrot</li>
// <li>Beetroot</li>
// </ul>`
// let body=document.body
// body.innerHTML += vegetables;
// body.innerHTML+=elements;

let sec1=document.querySelector('.sec1')
let para=document.createElement('p')
para.innerText='Hello this is DOM'
console.log(para);
sec1.append(para);
