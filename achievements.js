views.wins=function(){var l=S.wins.slice().sort(function(a,b){return b.date.localeCompare(a.date)});
  return"<div class='head'><div><h1>Achievements</h1><p>Hackathons, awards, projects and competitions.</p></div><button class='btn' id='add'>Add achievement</button></div>"+
  (l.length?"<div class='tl'>"+l.map(function(w){return"<div class='panel'><div class='row'><h3>"+esc(w.title)+"</h3><span class='tag'>"+w.level+"</span></div><p class='muted' style='margin:.2rem 0'>"+esc(w.date)+"</p><p style='margin:.3rem 0'>"+esc(w.desc)+"</p><button class='btn ghost sm del' data-d='"+w.id+"'>Delete</button></div>"}).join("")+"</div>":"<p class='muted'>No achievements yet. Add your first win.</p>")};
binders.wins=function(){
  $("add").onclick=function(){modal("Add achievement",[{k:"title",l:"Title",req:1},{k:"level",l:"Level",opts:["College","State","National"]},{k:"date",l:"Date",t:"date",req:1},{k:"desc",l:"What did you do?",area:1}],{},function(o){o.id=nid(S.wins);S.wins.push(o);note("Added achievement "+o.title)})};
  document.querySelectorAll("[data-d]").forEach(function(b){b.onclick=function(){S.wins=S.wins.filter(function(x){return x.id!=b.dataset.d});note("Deleted an achievement");save();route()}})};

