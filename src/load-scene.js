   if(!window.startCampus)await new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.onload=resolve;script.onerror=reject;script.src='tour.js?v=14';document.body.appendChild(script)
   });
