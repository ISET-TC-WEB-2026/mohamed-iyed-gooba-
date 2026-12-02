const T=$("#lignes");
function rendre(){
const p=lire(),s=somme(),l=livr(s,"standard"),td=(...c)=>el("td",{},...c);
const rows=Object.keys(p).map(i=>{const x=P[i-1],q=el("input",{type:"number",min:1,max:20,value:p[i],"aria-label":"Quantité"}),d=el("button",{"aria-label":"Supprimer "+x.nom},"✕");
q.addEventListener("change",()=>{const m=lire();m[i]=Math.min(20,Math.max(1,+q.value||1));ecrire(m);rendre()});
d.addEventListener("click",()=>{const m=lire();delete m[i];ecrire(m);rendre()});
return el("tr",{},td(el("img",{src:"images/"+x.img,alt:""})," "+x.nom),td(fmt(x.prix)),td(q),td(fmt(x.prix*p[i])),td(d))});
if(!rows.length)rows.push(el("tr",{},el("td",{colspan:5},"Votre panier est vide. ",el("a",{href:"catalogue.html"},"Voir le catalogue"))));
T.replaceChildren(...rows);
$("#st").textContent=fmt(s);$("#lv").textContent=l?fmt(l):"Offerte";$("#total").textContent=fmt(s+l)}
if(T)rendre();
const F=$("#cmd");
if(F){const s=somme(),rec=$("#recap"),maj=()=>{const l=livr(s,F.livraison.value);rec.textContent="Sous-total "+fmt(s)+" + livraison "+fmt(l)+" = "+fmt(s+l)};
if(USER){F.prenom.value=USER.prenom;F.nom.value=USER.nom;F.email.value=USER.email}
F.addEventListener("change",maj);maj();
F.addEventListener("submit",e=>{e.preventDefault();if(!s)return alert("Votre panier est vide.");
localStorage.removeItem("panier");badge();rec.remove();
F.replaceWith(el("p",{class:"ok"},"Merci "+F.prenom.value+" ! Votre commande n°"+Date.now().toString().slice(-6)+" est enregistrée (paiement fictif)."))})}
