const hh=async s=>window.crypto&&crypto.subtle?[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,"0")).join(""):btoa(encodeURIComponent(s)),
users=()=>{try{return JSON.parse(localStorage.getItem("users"))||{}}catch(e){return{}}},
ouvrir=x=>{localStorage.setItem("session",JSON.stringify({prenom:x.prenom,nom:x.nom,email:x.email}));const n=new URLSearchParams(location.search).get("next");location.href=/^\w+\.html$/.test(n)?n:"index.html"};
if(USER){$("main").innerHTML=`<h1>Connexion</h1><p class="intro">Vous êtes connecté(e) en tant que ${esc(USER.prenom)} ${esc(USER.nom)}.</p><p class="intro"><a class="btn" href="logout.html">Se déconnecter</a></p>`}
else{const L=$("#login"),S=$("#signup");
$("#bascule").onclick=e=>{e.preventDefault();const c=S.hidden;S.hidden=!c;L.hidden=c;$("#titre").textContent=c?"Créer un compte":"Connexion";e.target.textContent=c?"Déjà un compte ? Se connecter":"Pas de compte ? Créer un compte"};
L.onsubmit=async e=>{e.preventDefault();const em=L.email.value.trim().toLowerCase(),x=users()[em];
if(!x||x.h!==await hh(L.mdp.value))return $("#e1").textContent="E-mail ou mot de passe incorrect.";ouvrir({...x,email:em})};
S.onsubmit=async e=>{e.preventDefault();const em=S.email.value.trim().toLowerCase(),us=users();
if(us[em])return $("#e2").textContent="Un compte existe déjà avec cet e-mail.";
us[em]={prenom:S.prenom.value.trim(),nom:S.nom.value.trim(),h:await hh(S.mdp.value)};localStorage.setItem("users",JSON.stringify(us));ouvrir({...us[em],email:em})}}
