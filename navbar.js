// mainFrame 
let mainFrame = document.getElementById("main-frame");
/*mainFrame.className = "border-2 border-solid border-red-500";*/


//navBar
let navBar = document.getElementById("nav-bar");
navBar.className = "m-2 p-2 border-4 border-solid border-green-300 flex justify-center";


//navBar buttons
let homeBtn = document.createElement("button");
homeBtn.className = "m-3 p-1 border-2 border-blue-200";
homeBtn.innerText = "HOME";

let cartBtn = document.createElement("button");
cartBtn.className = "m-3 p-1 border-2 border-blue-200";
cartBtn.innerText = "CART";



navBar.appendChild(homeBtn);
navBar.appendChild(cartBtn);


mainFrame.appendChild(navBar);