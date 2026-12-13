views.dashboard=function(){
  var top=S.skills.slice().sort(function(a,b){return b.lvl-a.lvl}).slice(0,6);
  var avg=S.skills.length?Math.round(S.skills.reduce(function(s,x){return s+x.lvl},0)/S.skills.length):0;
  return"<div class='head'><div><h1>Hello, "+esc(S.user.name.split(" ")[0])+"</h1><p>Here is where your skills stand today.</p></div></div>"+
  "<div class='stats'>"+[["Skills",S.skills.length],["Certifications",S.certs.length],["Achievements",S.wins.length],["Skill score",avg+"%"]].map(function(s){return"<div class='panel stat'><b>"+s[1]+"</b><span>"+s[0]+"</span></div>"}).join("")+"</div>"+
  "<div class='two'><div class='panel'><h2>Skill progress</h2>"+(top.length?"<div class='bars'>"+top.map(function(s){return"<div class='bar'><span>"+esc(s.name)+"</span><div class='track'><div class='fill' style='width:"+s.lvl+"%'></div></div><span>"+s.lvl+"%</span></div>"}).join("")+"</div>":"<p class='muted'>Add your first skill to see progress here.</p>")+"</div>"+
  "<div class='panel'><h2>Recent activity</h2><ul class='feed'>"+(S.log.length?S.log.map(function(l){return"<li>"+esc(l)+"</li>"}).join(""):"<li class='muted'>No activity yet.</li>")+"</ul></div></div>"};
