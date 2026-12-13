views.profile=function(){var u=S.user;
  return"<div class='head'><div><h1>Profile</h1><p>"+esc(u.role)+" account</p></div><button class='btn noprint' id='pr'>Edit details</button></div>"+
  "<div class='two'><div class='panel'><h2>"+esc(u.name)+"</h2><p class='muted'>"+esc(u.usn)+" · "+esc(u.branch)+" · Semester "+esc(u.sem)+"</p>"+
  "<h3 style='margin-top:1rem'>Skills</h3><p>"+(S.skills.map(function(s){return esc(s.name)+" ("+lvlName(s.lvl)+")"}).join(", ")||"None yet")+"</p>"+
  "<h3>Certifications</h3><p>"+(S.certs.map(function(c){return esc(c.name)}).join(", ")||"None yet")+"</p>"+
  "<h3>Achievements</h3><p>"+(S.wins.map(function(w){return esc(w.title)}).join(", ")||"None yet")+"</p>"+
  "<p class='noprint'><button class='btn ghost' id='rep'>Download report as PDF</button></p></div>"+
  "<div class='panel'><h2>Project team</h2><ul class='team' style='padding-left:1.1rem'><li>Prathik (4AL25CS116)</li><li>Priyanka Rathod (4AL25CS117)</li><li>Punya H V (4AL25CS118)</li><li>Rajesh M R (4AL25CS119)</li><li>Rakesh (4AL25CS120)</li></ul></div></div>"};
binders.profile=function(){
  $("pr").onclick=function(){modal("Edit details",[{k:"name",l:"Full name",req:1},{k:"branch",l:"Branch",req:1},{k:"sem",l:"Semester",req:1}],S.user,function(o){S.user.name=o.name;S.user.branch=o.branch;S.user.sem=o.sem})};
  $("rep").onclick=function(){$("rep").outerHTML="<span class='muted'>Open the artifact menu, choose Export, then PDF.</span>"}};

