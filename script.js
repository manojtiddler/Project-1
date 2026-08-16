// Loader
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 700);
});

// Particles
const particleContainer = document.getElementById('particles');
for (let i=0;i<40;i++){
  const p = document.createElement('span');
  p.style.left = Math.random()*100+'vw';
  p.style.animationDuration = (8+Math.random()*12)+'s';
  p.style.animationDelay = (Math.random()*10)+'s';
  particleContainer.appendChild(p);
}

// Cursor glow
const glow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e=>{
  glow.style.left = e.clientX+'px';
  glow.style.top = e.clientY+'px';
});

// Typing effect - roles
const roles = ["Cybersecurity Enthusiast","Aspiring Junior Penetration Tester","VAPT Engineer","Ethical Hacker","Application Security Enthusiast"];
const typedEl = document.getElementById('typed-role');
let ri=0, ci=0, deleting=false;
function typeLoop(){
  const word = roles[ri];
  if(!deleting){
    ci++; typedEl.textContent = word.slice(0,ci);
    if(ci===word.length){deleting=true; setTimeout(typeLoop,1400); return;}
  } else {
    ci--; typedEl.textContent = word.slice(0,ci);
    if(ci===0){deleting=false; ri=(ri+1)%roles.length;}
  }
  setTimeout(typeLoop, deleting?45:85);
}
typeLoop();

// Terminal sequence
const termCommands = [
  {cmd:"nmap -sV target.com", out:["Starting Nmap scan...", "22/tcp  open  ssh", "80/tcp  open  http", "443/tcp open  https"], ok:true},
  {cmd:"gobuster dir -u target.com -w wordlist.txt", out:["/admin (Status: 301)", "/login (Status: 200)", "/api (Status: 403)"], ok:true},
  {cmd:"sqlmap -u target.com/item?id=1", out:["Testing connection...", "Parameter 'id' is injectable"], ok:true},
  {cmd:"hydra -l admin -P rockyou.txt ssh://target.com", out:["Attempt in progress...", "0 valid passwords found in wordlist"], ok:false},
];
const termBody = document.getElementById('terminal-body');
async function playTerminal(){
  termBody.innerHTML = '';
  for(const block of termCommands){
    const cmdLine = document.createElement('div');
    cmdLine.className='terminal-line';
    cmdLine.innerHTML = `<span class="prompt">saran@kali</span>:<span class="cmd">~$</span> ${block.cmd}`;
    termBody.appendChild(cmdLine);
    await new Promise(r=>setTimeout(r,500));
    for(const line of block.out){
      const l = document.createElement('div');
      l.className='terminal-line terminal-out'+(block.ok?' ok':'');
      l.textContent = (block.ok?'[+] ':'[-] ')+line;
      termBody.appendChild(l);
      await new Promise(r=>setTimeout(r,260));
    }
    await new Promise(r=>setTimeout(r,500));
  }
  const cursorLine = document.createElement('div');
  cursorLine.className='terminal-line';
  cursorLine.innerHTML = `<span class="prompt">saran@kali</span>:<span class="cmd">~$</span> <span class="blink-cursor"></span>`;
  termBody.appendChild(cursorLine);
  await new Promise(r=>setTimeout(r,4000));
  playTerminal();
}
playTerminal();

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      en.target.classList.add('visible');
      io.unobserve(en.target);
    }
  });
},{threshold:0.15});
revealEls.forEach(el=>io.observe(el));

// Animate skill bars & progress bars when visible
const barIo = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      const el = en.target;
      const w = el.getAttribute('data-w');
      el.style.width = w+'%';
      barIo.unobserve(el);
    }
  });
},{threshold:0.3});
document.querySelectorAll('.skill-bar-fill, .progress-fill').forEach(el=>barIo.observe(el));

// Animated counters
const counterIo = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      const el = en.target;
      const target = parseInt(el.getAttribute('data-count'));
      let cur = 0;
      const step = Math.max(1, Math.ceil(target/40));
      const timer = setInterval(()=>{
        cur += step;
        if(cur>=target){cur=target; clearInterval(timer);}
        el.textContent = cur;
      },30);
      counterIo.unobserve(el);
    }
  });
},{threshold:0.4});
document.querySelectorAll('.stat-num').forEach(el=>counterIo.observe(el));

// Close mobile nav on link click
document.querySelectorAll('#nav-list a').forEach(a=>{
  a.addEventListener('click', ()=>document.getElementById('nav-list').classList.remove('open'));
});
