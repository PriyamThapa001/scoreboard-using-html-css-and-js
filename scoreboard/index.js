let home = document.getElementById("home1")
let guest = document.getElementById("guest2")
let count = 0;
function add1(){
    count+=1;
    home.innerText = count;
}
function add2(){
    count+=2
    home.innerText = count
}
function add3(){
    count+=3
    home.innerText= count
}

function add4(){
    count+=1;
    guest.innerText = count;
}
function add5(){
    count+=2
    guest.innerText = count
}
function add6(){
    count+=3
    guest.innerText= count
}