let div=document.createElement('div');
let h1=document.createElement('h1');
let h2=document.createElement('h1');

function clock(){
    let time=new Date();
    // console.log(time);
    let hours=String(time.getHours()).padStart(2, '0');
    console.log(typeof (hours));

    let minutes=String(time.getMinutes()).padStart(2, '0');
    let seconds=String(time.getSeconds()).padStart(2, '0');
    h1.innerHTML=`${hours}:${minutes}:${seconds}`;
    h2.innerHTML=`${hours}:${minutes}:${seconds}`;
}
div.appendChild(h1);

Object.assign(div.style,{
    color: "red",
    backgroundColor: "black",
});

div.appendChild(h2);

document.body.appendChild(div);
clock();
setInterval(clock,1000);