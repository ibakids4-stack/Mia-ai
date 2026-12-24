const chat=document.querySelector("#chat"), form=document.querySelector("#form"), input=document.querySelector("#message");
let lang="English", voice=true; const history=[];
function add(text,who){const b=document.createElement("div");b.className=`bubble ${who}`;b.textContent=text;chat.append(b);chat.scrollTop=chat.scrollHeight;return b}
function say(text){if(voice&&"speechSynthesis"in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang==="English"?"en-US":"ar-TN";u.rate=.96;speechSynthesis.speak(u)}}
form.addEventListener("submit",async e=>{e.preventDefault();const text=input.value.trim();if(!text)return;input.value="";add(text,"user");history.push({role:"user",content:text});const wait=add("One moment…","mia");try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:history})});const d=await r.json();if(!r.ok)throw Error(d.error||"AI unavailable");wait.textContent=d.reply;history.push({role:"assistant",content:d.reply});say(d.reply)}catch(err){wait.textContent="I'm ready for a chat demo, but my AI connection isn't set up yet. The app owner needs to configure the server's OpenAI API key.";}}
);
document.querySelector("#lang").onclick=e=>{lang=lang==="English"?"Tunisian Arabic":"English";e.target.textContent=lang};
document.querySelector("#speak").onclick=e=>{voice=!voice;e.target.textContent=`Voice replies: ${voice?"on":"off"}`};
document.querySelector("#mic").onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){add("Voice input isn't supported by this browser. Try Chrome on Android.","mia");return}const rec=new SR();rec.lang=lang==="English"?"en-US":"ar-TN";rec.onresult=e=>{input.value=e.results[0][0].transcript;form.requestSubmit()};rec.start()};
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js"));
