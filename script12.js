const chatbox=document.getElementById("chatbox");
const input=document.getElementById("input");
const send=document.getElementById("send");

function addMessage(text,type){

let div=document.createElement("div");
div.className="msg "+type;
div.innerText=text;

chatbox.appendChild(div);
chatbox.scrollTop=chatbox.scrollHeight;
}

// SMART AI LOGIC
function getAIResponse(text){

text=text.toLowerCase();

if(text.includes("hello") || text.includes("hi"))
return "Hello Shareef 🙂 How can I help you today?";

if(text.includes("how are you"))
return "I am running perfectly 😎";

if(text.includes("html"))
return "HTML is used to structure web pages.";

if(text.includes("css"))
return "CSS is used for styling websites.";

if(text.includes("javascript"))
return "JavaScript makes websites interactive.";

if(text.includes("calculator"))
return "You can build calculator using input fields and JS functions.";

if(text.includes("bye"))
return "Goodbye 👋";

return "Interesting 🙂 Tell me more...";
}

async function sendMessage(){

let text=input.value.trim();
if(!text) return;

addMessage(text,"user");
input.value="";

let typing=document.createElement("div");
typing.className="msg bot";
typing.innerText="Typing...";
chatbox.appendChild(typing);

setTimeout(()=>{

typing.remove();

let reply=getAIResponse(text);

addMessage(reply,"bot");

},800);

}

send.onclick=sendMessage;

input.addEventListener("keypress",e=>{
if(e.key==="Enter") sendMessage();
});
