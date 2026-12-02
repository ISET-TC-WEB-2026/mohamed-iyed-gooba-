const k=$("#cats"),sel=$("#cat"),v=$("#vedette"),g=$("#grille"),f=$("#fiche");
if(k)k.append(...CATS.map(c=>el("a",{href:"catalogue.html?cat="+c[0]},el("img",{src:"images/"+c[2],alt:""}),el("span",{},c[1]))));
if(sel)CATS.forEach(c=>sel.append(el("option",{value:c[0]},c[1])));
if(v)v.append(...P.slice(0,4).map(carte));
if(g){const q=$("#q");
const aff=()=>{const t=q.value.trim().toLowerCase(),l=P.filter(p=>(!sel.value||p.cat==sel.value)&&p.nom.toLowerCase().includes(t));
g.replaceChildren(...(l.length?l.map(carte):[el("p",{},"Aucun produit trouvé.")]))};
sel.value=new URLSearchParams(location.search).get("cat")||"";
q.addEventListener("input",aff);sel.addEventListener("change",aff);aff()}
if(f){const p=P[(new URLSearchParams(location.search).get("id")||1)-1]||P[0];document.title=p.nom+" – Gooba Shop";
const qte=el("input",{id:"qte",type:"number",min:1,max:20,value:1}),b=el("button",{},"Ajouter au panier"),
ul=el("ul",{},el("li",{},"Puissance : "+p.w),el("li",{},"Matière : "+p.mat),el("li",{},"Style : "+p.style));
f.append(el("img",{src:"images/"+p.img,alt:p.nom}),el("div",{},el("h1",{},p.nom),el("p",{class:"prix"},fmt(p.prix)),el("p",{},p.desc),ul,el("label",{},"Quantité ",qte),el("br"),b));
b.addEventListener("click",()=>{ajouter(p.id,Math.min(20,Math.max(1,+qte.value||1)));b.textContent="Ajouté ✓"})}
