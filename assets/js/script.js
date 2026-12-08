document.documentElement.classList.add('js');
var m=document.querySelector('.menu'),n=document.getElementById('nav'),t=document.querySelector('.top');
m.addEventListener('click',function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});
addEventListener('scroll',function(){t.classList.toggle('show',scrollY>500)});
t.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
