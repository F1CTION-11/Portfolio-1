
const Cookie = document.getElementById("Cookie");
const countlabel = document.getElementById("countlabel");
const Reset = document.getElementById("Reset");

let count = 0;

Cookie.onclick = function(){
    count++;
    countlabel.textContent = count;
}

Reset.onclick = function(){
    count = 0;
    countlabel.textContent = count;
}

console.log(count)

