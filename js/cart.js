const T=$("#lignes");
function rendre(){const p=lire(),s=somme(),l=livr(s,"standard");
T.innerHTML=Object.keys(p).map(i=>{const x=P[i-1];return `<tr><td><img src="images/${x.img}" alt=""> ${x.nom}</td><td>${fmt(x.prix)}</td><td><input type="number" min="1" max="20" value="${p[i]}" data-q="${i}" aria-label="Quantité"></td><td>${fmt(x.prix*p[i])}</td><td><button data-s="${i}" aria-label="Supprimer ${x.nom}">✕</button></td></tr>`}).join("")||'<tr><td colspan="5">Votre panier est vide. <a href="catalogue.html">Voir le catalogue</a></td></tr>';
$("#st").textContent=fmt(s);$("#lv").textContent=l?fmt(l):"Offerte";$("#total").textContent=fmt(s+l)}
if(T){T.onchange=e=>{const i=e.target.dataset.q;if(i){const p=lire();p[i]=Math.min(20,Math.max(1,+e.target.value||1));ecrire(p);rendre()}};
T.onclick=e=>{const i=e.target.dataset.s;if(i){const p=lire();delete p[i];ecrire(p);rendre()}};rendre()}
const F=$("#cmd");
if(F){const s=somme(),maj=()=>{const l=livr(s,F.livraison.value);$("#recap").textContent=`Sous-total ${fmt(s)} + livraison ${fmt(l)} = ${fmt(s+l)}`};
F.onchange=maj;maj();if(USER){F.prenom.value=USER.prenom;F.nom.value=USER.nom;F.email.value=USER.email}
F.onsubmit=e=>{e.preventDefault();if(!s)return alert("Votre panier est vide.");const n=F.prenom.value.replace(/</g,"&lt;");localStorage.removeItem("panier");badge();$("#recap").remove();F.outerHTML=`<p class="ok">Merci ${n} ! Votre commande n°${Date.now().toString().slice(-6)} est enregistrée (paiement fictif).</p>`}}
