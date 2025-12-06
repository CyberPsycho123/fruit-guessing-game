let img=document.getElementById("img")
let wod=document.getElementById("words")
const level=new Audio("music/level.mp3")
const pewer=new Audio("music/pewer.mp3")
const over=new Audio("music/over.mp3")
let words=["apple","orange","pear","tomato"]
let pic=[{darkimg:"blackimg/darkapple.png",imga:"images/apple.png"},
    {darkimg:"blackimg/darkorange.png",imga:"images/orange.png"},
    {darkimg:"blackimg/darkpear.png",imga:"images/pear.png"},
    {darkimg:"blackimg/darktomato.png",imga:"images/tomato.png"}
]
let contain=document.getElementById("contain")
let index=parseInt(Math.random()*words.length)
let word=words[index]
let Darkdisplay=pic[index].darkimg
let blank= Array(word.length).fill("")
let increase=100
let rem=document.getElementById("rem")
let score=0
let hscore=document.getElementById("highscore")
let scores=document.getElementById("scores")
let remain=document.getElementById("remain")
let highscore=localStorage.getItem("highscore")
if (highscore==null){
    localStorage.setItem("highscore",0)
}
let letters=document.querySelectorAll(".letter")
hscore.innerHTML=highscore
img.src=Darkdisplay
for (let i=0;i<word.length;i++){
    let box=document.createElement("div")
    box.setAttribute("class","box")
    wod.appendChild(box)
}

let boxes=document.querySelectorAll(".box")
let recover=Math.round(100/word.length)
let remaining=7
remain.innerHTML=remaining

function restartgame(){
    rem.style.color="green"
    letters=document.querySelectorAll(".letter")
    flag=0
    count=0
    for (let p=0;p<letters.length;p++){
        letters[p].style.visibility="visible"
        letters[p].style.transitionDuration="1s"
    }
    for (let j=0;j<boxes.length;j++){
        boxes[j].style.backgroundColor="white"
        boxes[j].style.color="black"
        boxes[j].innerHTML=""

    }
    wod.innerHTML=""
    index=parseInt(Math.random()*words.length)
    word=words[index]
    blank= Array(word.length).fill("")
    let Darkdisplay=pic[index].darkimg
    img.src=Darkdisplay
    for (let i=0;i<word.length;i++){
        let box=document.createElement("div")
        box.setAttribute("class","box")
        wod.appendChild(box)
    }
    boxes=document.querySelectorAll(".box")
    recover=Math.round(100/word.length)
    increase=100
    img.style.clipPath=`inset(100% 0 0 0)`
    contain.innerHTML="?"
    remaining=7
    remain.innerHTML=remaining
}


let flag=0
let count=0
letters.forEach((element,ind) => {
    element.addEventListener("click",()=>{
        for(let i=0;i<word.length;i++){
            if (word[i]==element.innerHTML.toLowerCase()){
                pewer.play()
                count+=1
                contain.innerHTML=""
                increase-=recover
                img.style.clipPath=`inset(${increase}% 0 0 0)`
                boxes[i].innerHTML=word[i].toUpperCase()
                flag=1
            }
        }
        
        remaining-=1 
        if (flag==1){
            remaining+=1
            flag=0
        }
        remain.innerHTML=remaining  
        if (remaining<=2){
            rem.style.color="red"
        }
        if (remaining==0){
            over.play()
            alert("Game Over")
            setTimeout(restartgame,2000)
        }
        
        
        letters[ind].style.visibility = "hidden"
        letters[ind].style.transitionDuration = "0s";

        if(word.length==count){
            img.src=pic[index].imga
            score+=1
            scores.innerHTML=score
            if (score>parseInt(highscore)){
                localStorage.setItem("highscore",score)
                hscore.innerHTML=score
            }
            for (let y=0;y<boxes.length;y++){
                boxes[y].style.backgroundColor="green"
                boxes[y].style.color="white"
            }
            level.play()
            setTimeout(restartgame,2000)
        }

    })
});