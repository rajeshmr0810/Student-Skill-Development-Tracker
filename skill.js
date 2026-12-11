views.skills=function(){return"<div class='head'><div><h1>Skills</h1><p>Rate yourself honestly and update as you improve.</p></div><button class='btn' id='add'>Add skill</button></div>"+
  "<div class='toolbar'><input id='q' placeholder='Search skills' aria-label='Search skills'><select id='cf' aria-label='Filter by category'><option value=''>All categories</option><option>Technical</option><option>Soft skill</option><option>Domain</option></select></div><div class='grid' id='list'></div>"};
var skillFields=[{k:"name",l:"Skill name",req:1},{k:"cat",l:"Category",opts:["Technical","Soft skill","Domain"]},{k:"lvl",l:"Proficiency (0 to 100)",range:1}];
function skillList(){
  var q=$("q").value.toLowerCase(),c=$("cf").value;
  var l=S.skills.filter(function(s){return s.name.toLowerCase().indexOf(q)>-1&&(!c||s.cat===c)});
  $("list").innerHTML=l.length?l.map(function(s){return"<div class='panel'><div class='row'><h3>"+esc(s.name)+"</h3><span class='tag'>"+s.cat+"</span></div><p class='muted' style='margin:.3rem 0'>"+lvlName(s.lvl)+" · "+s.lvl+"%</p><div class='track'><div class='fill' style='width:"+s.lvl+"%'></div></div><div class='acts' style='justify-content:flex-start'><button class='btn ghost sm' data-e='"+s.id+"'>Edit</button><button class='btn ghost sm del' data-d='"+s.id+"'>Delete</button></div></div>"}).join(""):"<p class='muted'>No skills match. Try another search or add a new skill.</p>";
  $("list").querySelectorAll("[data-e]").forEach(function(b){b.onclick=function(){var s=S.skills.find(function(x){return x.id==b.dataset.e});modal("Edit skill",skillFields,s,function(o){s.name=o.name;s.cat=o.cat;s.lvl=+o.lvl;note("Updated skill "+o.name)})}});
  $("list").querySelectorAll("[data-d]").forEach(function(b){b.onclick=function(){S.skills=S.skills.filter(function(x){return x.id!=b.dataset.d});note("Deleted a skill");save();route()}})}
binders.skills=function(){skillList();$("q").oninput=skillList;$("cf").onchange=skillList;
  $("add").onclick=function(){modal("Add skill",skillFields,{lvl:50},function(o){S.skills.push({id:nid(S.skills),name:o.name,cat:o.cat,lvl:+o.lvl});note("Added skill "+o.name)})}};
