const lessons = [
  {name:"认识 Python",desc:"了解 Python 是什么以及它能做什么。",time:"15 分钟",icon:"🐍",content:"Python 是一种简单、易读、功能强大的编程语言。它广泛应用于人工智能、数据分析、网站开发和自动化办公。",code:"print('Hello, Python!')"},
  {name:"变量与数据类型",desc:"掌握变量、数字、字符串和布尔值。",time:"25 分钟",icon:"📦",content:"变量就像一个储物盒，可以保存数据。Python 不需要提前声明变量类型，赋值时会自动识别。",code:"name = '小明'\\nage = 18\\nprint(name)\\nprint(age)"},
  {name:"输入与输出",desc:"学习 input() 和 print()。",time:"20 分钟",icon:"⌨️",content:"print() 用于输出信息，input() 用于接收用户输入。input() 接收到的内容默认是字符串。",code:"name = '小明'\\nprint('你好，' + name)"},
  {name:"条件判断",desc:"使用 if、elif 和 else。",time:"30 分钟",icon:"🔀",content:"条件判断让程序根据不同情况执行不同的代码。Python 使用缩进来表示代码块。",code:"score = 85\\nif score >= 60:\\n    print('考试通过')\\nelse:\\n    print('继续努力')"}
];
const worlds = [
  {name:"新手村",icon:"🌱",desc:"Python 基础入门",courses:8,color:"#48ad82"},
  {name:"编程森林",icon:"🌳",desc:"逻辑与函数",courses:10,color:"#579bd8"},
  {name:"进阶城堡",icon:"🏰",desc:"高级编程技巧",courses:9,color:"#9478d8"},
  {name:"开发者星系",icon:"🚀",desc:"实战项目开发",courses:8,color:"#dc9a48"}
];
let selectedWorld="新手村", selectedLesson=0, selectedAnswer="", xp=120;
let completed = JSON.parse(localStorage.getItem("pyStarCompleted") || "[]");
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function showTab(tab){
  $$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${tab}`));
  $$(".nav-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
  window.scrollTo({top:0,behavior:"smooth"});
}
$$(".nav-tab").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.go)));

function updateProgress(){
  const count=completed.length, pct=Math.round(count/35*100);
  $("#completedCount").textContent=count;
  $("#progressPercent").textContent=pct+"%";
  $("#progressBar").style.width=pct+"%";
  $("#xpValue").textContent=xp;
  localStorage.setItem("pyStarCompleted",JSON.stringify(completed));
}
function renderWorlds(){
  $("#worldGrid").innerHTML=worlds.map((w,i)=>`<article class="world-card" data-world="${w.name}"><div class="world-icon">${w.icon}</div><h3>${w.name}</h3><p>${w.desc}</p><div class="mini-track"><span style="width:${i===0?Math.min(100,25+completed.length*8):0}%;background:${w.color}"></span></div><small>${i===0?"已开放 · "+w.courses+" 个主题": "完成前一世界后解锁"}</small></article>`).join("");
  $$(".world-card").forEach(c=>c.addEventListener("click",()=>{selectedWorld=c.dataset.world;showTab("courses");renderCourses()}));
}
function renderCourses(){
  $("#worldFilters").innerHTML=worlds.map(w=>`<button class="filter-btn ${selectedWorld===w.name?"active":""}" data-world="${w.name}">${w.icon} ${w.name}</button>`).join("");
  $$("#worldFilters button").forEach(b=>b.addEventListener("click",()=>{selectedWorld=b.dataset.world;renderCourses()}));
  if(selectedWorld!=="新手村"){
    $("#lessonList").innerHTML="";
    $("#lessonDetail").innerHTML=`<div class="lesson-icon" style="font-size:42px">${worlds.find(w=>w.name===selectedWorld).icon}</div><h3>${selectedWorld}即将开放</h3><p>这个学习世界将包含更多进阶课程。先完成新手村的基础内容，打好编程基础吧！</p><button class="primary-btn" id="backBeginner">返回新手村</button>`;
    $("#backBeginner").onclick=()=>{selectedWorld="新手村";renderCourses()};
    return;
  }
  $("#lessonList").innerHTML=lessons.map((l,i)=>`<button class="lesson-item ${selectedLesson===i?"active":""}" data-lesson="${i}"><span class="lesson-icon">${l.icon}</span><span><b>第 ${i+1} 课：${l.name}</b><small>${l.time} · ${l.desc}</small></span>${completed.includes(i)?'<span class="check">✓</span>':""}</button>`).join("");
  $$(".lesson-item").forEach(b=>b.addEventListener("click",()=>{selectedLesson=+b.dataset.lesson;renderCourses()}));
  const l=lessons[selectedLesson];
  $("#lessonDetail").innerHTML=`<span class="tag tag-blue">新手村 · 第 ${selectedLesson+1} 课</span><h3>${l.icon} ${l.name}</h3><p>${l.content}</p><div class="code-label">PYTHON 示例</div><pre class="code-sample">${escapeHTML(l.code)}</pre><div class="lesson-actions"><small>完成课程可获得 20 XP</small><button class="primary-btn" id="completeLesson">${completed.includes(selectedLesson)?"已完成 ✓":"完成本课 +20 XP"}</button></div>`;
  $("#completeLesson").onclick=()=>{
    if(!completed.includes(selectedLesson)){completed.push(selectedLesson);xp+=20;updateProgress();renderCourses();renderWorlds()}
  };
}
function escapeHTML(s){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}
$("#runCode").addEventListener("click",()=>{
  const code=$("#codeEditor").value;
  let result="演示运行完成。\\n\\n";
  if(code.includes("Hello")) result+="Hello, Python!\\n";
  if(code.includes("你好")) result+="你好，小明\\n";
  if(code.includes("年龄")) result+="你的年龄是： 18\\n";
  if(!code.includes("print")) result="没有检测到 print() 输出语句。试着添加 print('Hello')。";
  result+="\\n提示：此处为前端演示反馈，并未执行任意 Python 代码。";
  $("#terminalOutput").textContent=result;
});
$$(".answer-option").forEach(b=>b.addEventListener("click",()=>{
  selectedAnswer=b.dataset.answer;
  $$(".answer-option").forEach(x=>x.classList.toggle("selected",x===b));
  $("#submitAnswer").disabled=false;
  $("#quizFeedback").textContent="";
}));
$("#submitAnswer").addEventListener("click",()=>{
  const feedback=$("#quizFeedback");
  if(selectedAnswer==="B"){feedback.textContent="🎉 回答正确！print() 是 Python 的输出函数。获得 10 XP！";feedback.style.color="#39996e";if(!sessionStorage.getItem("quizReward")){xp+=10;sessionStorage.setItem("quizReward","yes");updateProgress()}}
  else{feedback.textContent="再试一次！提示：Python 使用 print() 输出内容。";feedback.style.color="#d17a50"}
});
$("#savePlan").addEventListener("click",()=>{
  const mins=document.querySelector('input[name="dailyGoal"]:checked').value;
  const days=Math.max(1,Math.ceil(35*25/(mins*7)));
  $("#planResult").innerHTML=`✨ 已生成你的学习建议！<br>每天学习 <b>${mins} 分钟</b>，建议每周学习 5～6 天。<br>先完成基础语法，再练习循环、函数和项目实战。预计用约 ${days} 周完成当前规划的学习量（实际进度会因练习情况而变化）。`;
});
function answerFor(q){
  if(q.includes("变量"))return "变量是用来保存数据的名字。例如：age = 18，就把数字 18 保存到变量 age 中。你可以通过 print(age) 输出它。";
  if(q.includes("if")||q.includes("else"))return "if 用于判断条件是否成立，else 用于条件不成立时执行另一段代码。elif 可以添加更多判断分支。记得在条件后加冒号，并使用缩进。";
  if(q.includes("循环")||q.includes("for"))return "for 循环常用于遍历序列或重复执行任务。例如：for i in range(5): print(i)，会依次输出 0、1、2、3、4。";
  if(q.includes("先学")||q.includes("入门"))return "建议按照这个顺序学习：1. 变量与数据类型；2. 输入输出；3. 条件判断；4. 循环；5. 函数；6. 面向对象；7. 项目实战。每天动手写代码会进步更快！";
  return "这是一个很好的问题！建议先确认涉及的知识点，再把代码拆成小步骤理解。你也可以把具体代码或报错信息发给我，我会帮你逐步分析。当前版本使用本地示例知识库，接入真实 AI 服务后可以提供更深入的回答。";
}
function sendChat(q){
  if(!q.trim())return;
  const box=$("#chatMessages");
  const user=document.createElement("div");user.className="message user-message";user.textContent=q;box.appendChild(user);
  const bot=document.createElement("div");bot.className="message bot-message";bot.textContent=answerFor(q);box.appendChild(bot);
  box.scrollTop=box.scrollHeight;
}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#chatInput");sendChat(input.value);input.value=""});
$$(".suggestions button").forEach(b=>b.addEventListener("click",()=>sendChat(b.textContent)));
renderWorlds();renderCourses();updateProgress();
