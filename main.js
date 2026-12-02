(function(){
var b=document.querySelector('.burger'),m=document.getElementById('mobile-menu');
if(!b||!m)return;
function setOpen(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'✕':'☰';document.documentElement.style.overflow=o?'hidden':'';}
b.addEventListener('click',function(){setOpen(!m.classList.contains('open'));});
m.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
})();
