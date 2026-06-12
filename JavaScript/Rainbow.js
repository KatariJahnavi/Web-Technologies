let colors=['voilet','indigo','blue','green','yellow','orange','red']
let h1=document.querySelector('.rain')
let content=h1.textContent;
h1.innerHTML=''
content.split('').forEach((el,i)=>{
let span=document.createElement('span')
span.textcontent=el
span.style.color=colors[i]
h1.appendChild(span)
})
