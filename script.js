const toggle=document.querySelector('.menu-toggle');const links=document.querySelector('.nav-links');if(toggle){toggle.addEventListener('click',()=>links.classList.toggle('open'))}
document.querySelectorAll('form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();alert('Thanks! This demo form is ready to connect to Formspree, GoHighLevel, or your preferred system.')}));
