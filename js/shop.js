const v=$("#vedette");if(v)v.innerHTML=P.slice(0,4).map(carte).join("");
const g=$("#grille");
if(g){const q=$("#q"),c=$("#cat"),aff=()=>{const t=q.value.trim().toLowerCase(),l=P.filter(p=>(!c.value||p.cat==c.value)&&p.nom.toLowerCase().includes(t));g.innerHTML=l.map(carte).join("")||"<p>Aucun produit trouvé.</p>"};
c.value=new URLSearchParams(location.search).get("cat")||"";q.oninput=c.onchange=aff;aff()}
const f=$("#fiche");
if(f){const p=P[(new URLSearchParams(location.search).get("id")||1)-1]||P[0];document.title=p.nom+" – Gooba Shop";
f.innerHTML=`<img src="images/${p.img}" alt="${p.nom}"><div><h1>${p.nom}</h1><p class="prix">${fmt(p.prix)}</p><p>${p.desc}</p><ul><li>Puissance : ${p.w}</li><li>Matière : ${p.mat}</li><li>Style : ${p.style}</li></ul><label>Quantité <input id="qte" type="number" min="1" max="20" value="1"></label><br><button id="add">Ajouter au panier</button></div>`;
$("#add").onclick=e=>{ajouter(p.id,Math.min(20,Math.max(1,+$("#qte").value||1)));e.target.textContent="Ajouté ✓"}}
