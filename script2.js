let index = localStorage.getItem("bookIndex");
let startingdiv = document.querySelector("#startingdiv");

startingdiv.innerText = books[index][0];

let details=document.querySelector("#details");

details.innerText = `${books[index][0]} By ${books[index][1]} \n Realase date = 19/05/2003 \n Category: ${books[index][2]} \n\n`

let ff= document.querySelector("#booktest");

ff.innerText= books[index][3];
