/* NEXORA DEMO SITE — front-end only. See README.txt before production use. */
(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  // Mobile navigation
  const menuToggle = $('#menuToggle'), mainNav = $('#mainNav');
  if (menuToggle && mainNav) menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('#mainNav a').forEach(a => a.addEventListener('click', () => mainNav?.classList.remove('open')));

  // Subtle cursor-water ripple on hero. Lightweight canvas; respects reduced-motion.
  const canvas = $('#waterCanvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let w=0,h=0,ripples=[];
    const resize=()=>{const dpr=Math.min(devicePixelRatio||1,1.5);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};
    resize();window.addEventListener('resize',resize,{passive:true});
    canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();if(Math.random()>.58)ripples.push({x:e.clientX-r.left,y:e.clientY-r.top,r:2,a:.22})},{passive:true});
    const draw=()=>{ctx.clearRect(0,0,w,h);ripples.forEach(p=>{p.r+=.9;p.a*=.965;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.max(.1,p.r*.12),Math.PI*2);ctx.strokeStyle=`rgba(145,205,255,${p.a})`;ctx.lineWidth=1;ctx.stroke()});ripples=ripples.filter(p=>p.a>.018&&p.r<90);requestAnimationFrame(draw)};
    draw();
  }

  // Count-up figures when visible
  const counters=$$('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      const el=entry.target,target=Number(el.dataset.count),start=performance.now(),duration=1100;
      const tick=now=>{const p=Math.min((now-start)/duration,1);el.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};
      requestAnimationFrame(tick);observer.unobserve(el);
    }),{threshold:.5});
    counters.forEach(el=>observer.observe(el));
  }

  // Local demo contact form — saves entries in this browser, not to a server.
  const contactForm=$('#contactForm');
  if(contactForm) contactForm.addEventListener('submit',e=>{
    e.preventDefault();const data=Object.fromEntries(new FormData(contactForm).entries());
    const leads=JSON.parse(localStorage.getItem('nexora_leads')||'[]');
    leads.unshift({...data,date:new Date().toISOString()});
    localStorage.setItem('nexora_leads',JSON.stringify(leads));
    $('#formNote').textContent='Thank you! Your demo inquiry has been saved in this browser.';
    contactForm.reset();
  });

  // Demo property reservation flow — records a timestamped request in this browser.
  const bookingForm=$('#bookingForm');
  $$('.reserve-btn').forEach(btn=>btn.addEventListener('click',()=>{
    const select=$('#bookingProperty');if(select)select.value=btn.dataset.property;
    $('#bookingFormShell')?.scrollIntoView({behavior:'smooth',block:'start'});
    setTimeout(()=>$('#bookingForm input[name="name"]')?.focus(),450);
  }));
  if(bookingForm) bookingForm.addEventListener('submit',e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(bookingForm).entries());
    const bookings=JSON.parse(localStorage.getItem('nexora_bookings')||'[]');
    bookings.push({...data,id:'NX-'+Date.now(),createdAt:new Date().toISOString(),status:'Pending review'});
    localStorage.setItem('nexora_bookings',JSON.stringify(bookings));
    $('#bookingNote').textContent='Booking request received! Your request has been added to the demo queue. The property team must confirm availability.';
    bookingForm.reset();
  });

  // FAQ-style assistant. This is a scripted demo, not a connected LLM.
  const panel=$('#chatPanel'),launcher=$('#chatLauncher'),close=$('#chatClose'),messages=$('#chatMessages');
  const openChat=()=>{panel?.classList.add('open');panel?.setAttribute('aria-hidden','false');$('#chatInput')?.focus()};
  const closeChat=()=>{panel?.classList.remove('open');panel?.setAttribute('aria-hidden','true')};
  launcher?.addEventListener('click',openChat);close?.addEventListener('click',closeChat);
  const answers=[
    {keys:['service','offer','do you do','কী কাজ','সার্ভিস'],reply:'Nexora demo offers four service areas: Business Strategy, Digital Experiences, Technology & AI, and Growth & Marketing. We can shape a package around your business goals.'},
    {keys:['process','work','how do','কীভাবে'],reply:'Our sample process has four steps: 1) Discovery call to understand your goals, 2) Strategy and scope, 3) Design and development with your feedback, and 4) Launch, handover and ongoing support.'},
    {keys:['price','cost','quote','budget','দাম','খরচ'],reply:'Project pricing depends on pages, features, integrations and content. Share your requirements through the contact form and our team can prepare a tailored estimate. This demo does not generate real quotations.'},
    {keys:['website','web site','build','develop','ওয়েবসাইট','ওয়েবসাইট'],reply:'Yes — the demo team can discuss a responsive corporate website with a content structure, contact forms, SEO-ready markup and optional admin tools. Tell us what your business does and what you need.'},
    {keys:['ai','automation','chatbot','এআই'],reply:'We can plan customer-support chatbots and workflow automation. A production AI assistant needs a secure server-side API connection, business knowledge and testing; this sample assistant is rule-based.'},
    {keys:['contact','email','talk','যোগাযোগ'],reply:'Use the inquiry form on this page. Add your name, email and project details, and the team can follow up. In this static demo, form entries are stored only in your browser.'}
  ];
  function replyTo(text){
    const q=text.toLowerCase();const found=answers.find(a=>a.keys.some(k=>q.includes(k)));
    return found?.reply||'Thanks for your question! I can help with our services, website projects, process, pricing approach and AI automation. Could you share a little more about what you want to achieve? You can also send a project inquiry using the contact form.';
  }
  function addMessage(text,cls){const div=document.createElement('div');div.className=cls;div.textContent=text;messages.appendChild(div);messages.scrollTop=messages.scrollHeight}
  function sendChat(text){if(!text.trim())return;addMessage(text,'user-message');const count=Number(localStorage.getItem('nexora_chat_sessions')||0);localStorage.setItem('nexora_chat_sessions',String(count+1));setTimeout(()=>addMessage(replyTo(text),'bot-message'),350)}
  $('#chatForm')?.addEventListener('submit',e=>{e.preventDefault();const input=$('#chatInput');sendChat(input.value);input.value=''});
  $$('.quick-questions button').forEach(b=>b.addEventListener('click',()=>sendChat(b.dataset.question)));

  // Admin dashboard: chronological booking queue and automatic rule-based insights.
  if($('#leadRows')){
    const leads=JSON.parse(localStorage.getItem('nexora_leads')||'[]');
    const bookings=JSON.parse(localStorage.getItem('nexora_bookings')||'[]').sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt));
    const chatMessages=Number(localStorage.getItem('nexora_chat_sessions')||0);
    $('#totalInquiries').textContent=leads.length;
    $('#totalBookings').textContent=bookings.length;
    $('#chatSessions').textContent=chatMessages;
    if($('#adminDate'))$('#adminDate').textContent=new Date().toLocaleDateString(undefined,{weekday:'short',day:'2-digit',month:'short',year:'numeric'}).toUpperCase();

    const bookingBody=$('#bookingRows');
    if(bookings.length){
      bookingBody.innerHTML='';
      bookings.forEach((b,i)=>{
        const tr=document.createElement('tr');
        const values=[String(i+1).padStart(2,'0'),`${b.name||''} · ${b.phone||''} · ${b.email||''}`,b.property||'',b.visitDate||'—',new Date(b.createdAt).toLocaleString(),b.status||'Pending review'];
        values.forEach((value,j)=>{
          const td=document.createElement('td');
          if(j===0){const badge=document.createElement('span');badge.className='queue-number';badge.textContent=value;td.appendChild(badge)}
          else if(j===5){const badge=document.createElement('span');badge.className='booking-status';badge.textContent=value;td.appendChild(badge)}
          else td.textContent=value;
          tr.appendChild(td);
        });
        bookingBody.appendChild(tr);
      });
    }
    const leadBody=$('#leadRows');
    if(leads.length){
      leadBody.innerHTML='';
      leads.forEach(lead=>{
        const tr=document.createElement('tr');
        [lead.name,lead.interest,lead.message||'—',new Date(lead.date).toLocaleString()].forEach(value=>{const td=document.createElement('td');td.textContent=value;tr.appendChild(td)});
        leadBody.appendChild(tr);
      });
    }
    // Transparent local heuristics, not generative AI.
    const propertyCounts={};bookings.forEach(b=>propertyCounts[b.property]=(propertyCounts[b.property]||0)+1);
    const topProperty=Object.entries(propertyCounts).sort((a,b)=>b[1]-a[1])[0];
    $('#bookingInsight').textContent=bookings.length
      ? `${bookings.length} request${bookings.length===1?'':'s'} received. The queue is sorted by original submission time. First in line: ${bookings[0].name} — ${bookings[0].property}.`
      : 'No booking requests yet. New reservations will be arranged automatically in arrival order.';
    const interests={};leads.forEach(l=>{const k=l.interest||'Other';interests[k]=(interests[k]||0)+1});
    const topInterest=Object.entries(interests).sort((a,b)=>b[1]-a[1])[0];
    $('#interestInsight').textContent=leads.length
      ? `${leads.length} contact lead${leads.length===1?'':'s'} received. Most selected interest: ${topInterest[0]} (${topInterest[1]}). Review customer details and follow up.`
      : 'Inquiry trends will appear here when customers submit the contact form.';
    $('#actionInsight').textContent=bookings.length
      ? `Contact ${bookings[0].name} first to verify availability for ${bookings[0].property}. Then work down the chronological queue.`
      : leads.length ? `Follow up with ${leads[0].name} about ${leads[0].interest||'their inquiry'} and invite them to book a viewing.`
      : 'Share the website with prospective customers and invite them to request a viewing.';
    const makeCsv=(filename,rows)=>{
      const csv=rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n');
      const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);
    };
    $('#exportBookings')?.addEventListener('click',()=>makeCsv('nexora-bookings.csv',[
      ['Queue','Name','Phone','Email','Property','Visit date','Booking type','Message','Created at','Status'],
      ...bookings.map((b,i)=>[i+1,b.name,b.phone,b.email,b.property,b.visitDate,b.bookingType,b.message,b.createdAt,b.status])
    ]));
    $('#exportLeads')?.addEventListener('click',()=>makeCsv('nexora-inquiries.csv',[
      ['Name','Email','Interest','Message','Date'],...leads.map(l=>[l.name,l.email,l.interest,l.message,l.date])
    ]));
  }
})();
