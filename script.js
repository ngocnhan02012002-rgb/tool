let balance = 1000;
let logs = [];

function updateUI(){
document.getElementById("balance").innerText = balance;
let logHTML = logs.map(l => "<li>"+l+"</li>").join("");
document.getElementById("log").innerHTML = logHTML;
}

// ONLINE FAKE
setInterval(()=>{
document.getElementById("online").innerText =
Math.floor(Math.random()*1000);
},2000);

// TAB
function showTab(id){
document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

// MODAL
function openModal(name){
document.getElementById("modal").style.display="block";
document.getElementById("gameName").innerText=name;
}

function closeModal(){
document.getElementById("modal").style.display="none";
}

// SCAN
function startScan(){
let bar = document.getElementById("bar");
let result = document.getElementById("result");

let i=0;
let run = setInterval(()=>{
i++;
bar.style.width=i+"%";

if(i>=100){
clearInterval(run);

let percent = Math.floor(Math.random()*100);
result.innerText="Tỉ lệ: "+percent+"%";

if(percent > 50){
balance += 100;
logs.push("Thắng +100");
}else{
balance -= 50;
logs.push("Thua -50");
}

updateUI();
}
},20);
}

updateUI();