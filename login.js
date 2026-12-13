/* login */
var reg=false;
$("lswap").onclick=function(){reg=!reg;$("nameWrap").classList.toggle("hidden",!reg);$("ltitle").textContent=reg?"Create account":"Sign in";$("lgo").textContent=reg?"Create account":"Sign in";$("lswap").textContent=reg?"I already have an account":"Create an account";$("lerr").textContent=""};
$("lgo").onclick=function(){
  var id=$("lusn").value.trim(),pw=$("lpw").value,nm=$("lname").value.trim(),e="";
  if(reg&&!nm)e="Enter your full name.";
  else if(!id)e="Enter your USN or email.";
  else if(!/^4AL\d{2}[A-Z]{2}\d{3}$/i.test(id)&&!/^\S+@\S+\.\S+$/.test(id))e="Use a USN like 4AL25CS116 or a valid email.";
  else if(pw.length<6)e="Password needs at least 6 characters.";
  $("lerr").textContent=e;if(e)return;
  S.user={name:nm||S.user&&S.user.name||"Prathik",usn:id.toUpperCase(),role:document.querySelector("input[name=role]:checked").value,branch:"Computer Science",sem:"3"};
  save();enter()};
function enter(){$("login").classList.add("hidden");$("app").classList.remove("hidden");route()}
$("out").onclick=function(){S.user=null;save();$("app").classList.add("hidden");$("login").classList.remove("hidden");$("lpw").value=""};

