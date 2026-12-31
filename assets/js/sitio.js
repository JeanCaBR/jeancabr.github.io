(function(){
  var r=document.documentElement,b=document.getElementById('luz'),c=document.querySelector('.cajon'),m=matchMedia('(prefers-color-scheme: dark)');
  function osc(){return r.dataset.tema?r.dataset.tema==='oscuro':m.matches}
  function pinta(){
    if(document.body.classList.contains('musica'))return;
    document.querySelector('meta[name=theme-color]').content=osc()?'#141a17':'#f3f5f1';
    b.setAttribute('aria-label',osc()?'Cambiar a tema claro':'Cambiar a tema oscuro');
  }
  b.addEventListener('click',function(){r.dataset.tema=osc()?'claro':'oscuro';try{localStorage.setItem('sitio-tema',r.dataset.tema)}catch(e){}pinta()});
  m.addEventListener&&m.addEventListener('change',pinta);pinta();
  addEventListener('keydown',function(e){if(e.key==='Escape'&&c.open){c.open=false;c.querySelector('summary').focus()}});
})();
