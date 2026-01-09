function toggleMode(){
document.body.classList.toggle('dark')
}

function wa(item){
const msg = encodeURIComponent("Min aku mau beli " + item)
window.open("https://wa.me/6282231107286?text=" + msg)
}

/* Snow Effect */
for(let i=0;i<40;i++){
let s=document.createElement('div')
s.className='snow'
s.innerHTML='❄'
s.style.left=Math.random()*100+'vw'
s.style.animationDuration=5+Math.random()*5+'s'
s.style.fontSize=8+Math.random()*6+'px'
document.body.appendChild(s)
}
