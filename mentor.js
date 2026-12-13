/* Mentor / Admin view - Rakesh */
var roster=[
{n:"Priyanka Rathod",u:"4AL25CS117",score:72,pending:1},
{n:"Punya H V",u:"4AL25CS118",score:64,pending:0},
{n:"Rajesh M R",u:"4AL25CS119",score:81,pending:2},
{n:"Rakesh",u:"4AL25CS120",score:58,pending:1}];
views.mentor=function(){
  if(S.user.role==="Student")return"<div class='head'><div><h1>Mentor view</h1><p>This page is for Mentor and Admin accounts. Sign out and choose a different role to see it.</p></div></div>";
  var avg=S.skills.length?Math.round(S.skills.reduce(function(s,x){return s+x.lvl},0)/S.skills.length):0;
  var mine=S.certs.filter(function(c){return c.status!=="Verified"}).length;
  var rows=[{n:S.user.name,u:S.user.usn,score:avg,pending:mine}].concat(roster).sort(function(a,b){return b.score-a.score});
  return"<div class='head'><div><h1>Mentor view</h1><p>Ranked by skill score. Verify certificates from the Certifications page.</p></div></div>"+
  "<div class='panel tablewrap'><input id='mq' placeholder='Search by name or USN' aria-label='Search students'><table><thead><tr><th>Rank</th><th>Student</th><th>USN</th><th>Skill score</th><th>Pending certificates</th></tr></thead><tbody id='mrows'>"+
  rows.map(function(r,i){return"<tr><td>"+(i+1)+"</td><td>"+esc(r.n)+"</td><td>"+esc(r.u)+"</td><td>"+r.score+"%</td><td>"+r.pending+"</td></tr>"}).join("")+"</tbody></table></div>"};
binders.mentor=function(){var q=$("mq");if(!q)return;q.oninput=function(){var v=q.value.toLowerCase();
  document.querySelectorAll("#mrows tr").forEach(function(tr){tr.classList.toggle("hidden",tr.textContent.toLowerCase().indexOf(v)<0)})}};
