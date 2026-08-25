const $=s=>document.querySelector(s);
const $$=s=>document.querySelectorAll(s);

const authModal=$("#authModal");
const registerModal=$("#registerModal");
const toast=$("#toast");
let authMode="login";

function toastMsg(msg){
  toast.textContent=msg;
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),2800);
}
function openModal(m){m.classList.add("show")}
function closeModal(){ $$(".modal").forEach(m=>m.classList.remove("show")) }

$$(".close").forEach(x=>x.onclick=closeModal);
$$(".modal").forEach(m=>m.onclick=e=>{if(e.target===m)closeModal()});

function renderAuth(){
  $("#authTitle").textContent=authMode==="login"?"LOGIN":"CREATE ACCOUNT";
  $("#authText").textContent=authMode==="login"?"Welcome back to ZHDX.":"Create your ZHDX player account.";
  $("#username").style.display=authMode==="login"?"none":"block";
  $("#switchAuth").textContent=authMode==="login"?"Create an account":"Already have an account? Login";
}
renderAuth();

$("#loginBtn").onclick=()=>{authMode="login";renderAuth();openModal(authModal)};
$("#switchAuth").onclick=()=>{authMode=authMode==="login"?"register":"login";renderAuth()};

$("#authForm").onsubmit=e=>{
  e.preventDefault();
  const email=$("#email").value.trim();
  const password=$("#password").value;
  const username=$("#username").value.trim();
  const users=JSON.parse(localStorage.getItem("zhdx_users")||"{}");

  if(authMode==="register"){
    if(users[email]) return toastMsg("This email already has an account.");
    users[email]={username,email,password};
    localStorage.setItem("zhdx_users",JSON.stringify(users));
    localStorage.setItem("zhdx_current",JSON.stringify(users[email]));
    $("#loginBtn").textContent="♙ "+username.toUpperCase();
    closeModal();
    toastMsg("Account created successfully!");
  }else{
    if(!users[email]||users[email].password!==password) return toastMsg("Invalid email or password.");
    localStorage.setItem("zhdx_current",JSON.stringify(users[email]));
    $("#loginBtn").textContent="♙ "+users[email].username.toUpperCase();
    closeModal();
    toastMsg("Login successful!");
  }
};

function openRegistration(){
  if(!localStorage.getItem("zhdx_current")){
    authMode="login";renderAuth();openModal(authModal);
    toastMsg("Please login first.");
    return;
  }
  openModal(registerModal);
}
$("#registerBtn").onclick=openRegistration;
$("#heroRegister").onclick=openRegistration;

$("#registerForm").onsubmit=e=>{
  e.preventDefault();
  const regs=JSON.parse(localStorage.getItem("zhdx_regs")||"[]");
  regs.push({
    name:$("#regName").value,
    uid:$("#regUid").value,
    platform:$("#platform").value
  });
  localStorage.setItem("zhdx_regs",JSON.stringify(regs));
  $("#playerCount").textContent=Math.min(regs.length,128)+"/128";
  e.target.reset();
  closeModal();
  toastMsg("Tournament registration submitted!");
};

function updateCount(){
  const regs=JSON.parse(localStorage.getItem("zhdx_regs")||"[]");
  $("#playerCount").textContent=Math.min(regs.length,128)+"/128";
}
updateCount();

const target=new Date("2026-09-15T20:00:00+06:00").getTime();
function countdown(){
  let t=Math.max(0,target-Date.now());
  const d=Math.floor(t/86400000);t%=86400000;
  const h=Math.floor(t/3600000);t%=3600000;
  const m=Math.floor(t/60000);t%=60000;
  const s=Math.floor(t/1000);
  $("#days").textContent=String(d).padStart(2,"0");
  $("#hours").textContent=String(h).padStart(2,"0");
  $("#minutes").textContent=String(m).padStart(2,"0");
  $("#seconds").textContent=String(s).padStart(2,"0");
}
countdown();setInterval(countdown,1000);

$$(".media-card").forEach(card=>{
  card.onclick=()=>toastMsg("Demo highlight: "+card.dataset.name);
});

$("#menuToggle").onclick=()=>$("#nav").classList.toggle("open");
$$("#nav a").forEach(a=>a.onclick=()=>$("#nav").classList.remove("open"));

const current=JSON.parse(localStorage.getItem("zhdx_current")||"null");
if(current)$("#loginBtn").textContent="♙ "+current.username.toUpperCase();
