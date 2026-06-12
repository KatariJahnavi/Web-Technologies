//Generating a random number b/w a given range 
        // ! Math.floor(Math.random()*(max-min))+min
        // let random = Math.floor(Math.random()*90)+10
        // console.log(random);

        // ! Function to generate a random color
        function randomColor(){
            let r = Math.floor(Math.random()*255)
            let g = Math.floor(Math.random()*255)
            let b = Math.floor(Math.random()*255)
            return `rgb(${r} , ${g} , ${b})`
        }
        let body = document.body;
        let sec = document.createElement('section')
        let arr = new Array(36)
        arr.fill(0);
        arr.forEach((el)=>{
            let div = document.createElement('div')
            div.style.backgroundColor = randomColor()
            sec.appendChild(div)
        })
        body.appendChild(sec)