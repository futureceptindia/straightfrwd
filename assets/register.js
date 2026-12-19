(function(){
  var f=document.getElementById('reg-form'); if(!f) return;
  var note=document.getElementById('reg-note'), btn=f.querySelector('button');
  function err(el,msg){ note.textContent=msg; if(el&&el.focus) el.focus(); return false; }
  f.addEventListener('submit',function(e){
    e.preventDefault(); note.textContent='';
    if(f.website.value) return;
    var name=f.name.value.trim(), mob=f.mobile.value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,''), email=f.email.value.trim();
    var picks=[].slice.call(f.querySelectorAll('input[name=interest]:checked')).map(function(c){return c.value});
    if(name.length<2) return err(f.name,'Please enter your name.');
    if(!/^[6-9]\d{9}$/.test(mob)) return err(f.mobile,'Please enter a valid 10-digit Indian mobile number.');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return err(f.email,'Please enter a valid email.');
    if(!picks.length) return err(f.querySelector('input[name=interest]'),'Pick at least one product.');
    if(!f.consent.checked) return err(f.consent,'Please tick the consent box so we can message you.');
    btn.disabled=true; btn.textContent='Saving…';
    var zf=new URLSearchParams({xnQsjsdp:'cbd916915fdb0b53200112a213b2d6ca58bfa1324651493de2d02a0c5edc5908',zc_gad:'',xmIwtLD:'4ec3a9e42a2d75de7a9946b034ef8967728af92145542f90bec7c498e820863c9e954d439c7a3758e1cc90dcdfa99c52',actionType:'TGVhZHM=',returnURL:'https://straightfrwd.com/',Company:'WhatsApp stock alert','Last Name':name.slice(0,80),Email:email,Mobile:'+91'+mob,'Lead Source':'Website - WhatsApp Register',LEADCF52:'on',LEADCF2:('WhatsApp +91'+mob+' | Interest: '+picks.join(', ')).slice(0,250),LEADCF3:location.href.slice(0,450),aG9uZXlwb3Q:''});
    var zoho=fetch('https://crm.zoho.in/crm/WebToLeadForm',{method:'POST',mode:'no-cors',body:zf});
    var mail=fetch('https://formsubmit.co/ajax/care@straightfrwd.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify({_subject:'WhatsApp stock alert: '+name,_template:'table',_captcha:'false',name:name,mobile:'+91'+mob,email:email,interest:picks.join(', '),consent:'yes'})}).catch(function(){});
    zoho.then(function(){
      document.getElementById('reg-name').textContent=name.split(' ')[0];
      f.hidden=true; document.getElementById('reg-done').hidden=false; document.getElementById('catalogue').hidden=false;
      document.getElementById('reg-done').scrollIntoView({behavior:'smooth',block:'start'});
    }).catch(function(){ note.textContent='That did not go through. Check your connection and try again.'; btn.disabled=false; btn.textContent='Notify me'; });
  });
})();
