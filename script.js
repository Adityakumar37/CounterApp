let plus=document.getElementById("plusbtn");
let minus=document.getElementById("minusbtn");
let h1=document.querySelector("h1");
let res=document.getElementById("res")
let count=0;

function counter(event){
    if (event.target.id=="plusbtn"){
        count++;
    }
    else if (event.target.id=="minusbtn"){
        count--;
    }
    else if (event.target.id=="res"){
        count=0;

    }
    h1.innerHTML=count
}
plus.addEventListener('click',counter)
minus.addEventListener('click',counter)
res.addEventListener('click',counter)
