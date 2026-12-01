const P=[
["Suspension Infinie","suspension",289,"pen1.jpg","24 W","Laiton doré, LED","Moderne","Ruban LED sculptural. Ce luminaire en laiton doré diffuse une lumière chaude et douce au-dessus d'une table ou dans un salon."],
["Suspension Ruban","suspension",249,"pen1.jpg","18 W","Métal doré, silicone","Design","Boucle lumineuse élégante. Sa lumière enveloppante met en valeur un coin lecture ou une entrée."],
["Lampe Cristal","table",139,"tab.jpg","40 W","Laiton, cristal, tissu","Classique","Lampe de chevet raffinée. Pied en cristal facetté et abat-jour en tissu pour une ambiance chaleureuse."],
["Lampe Opale","table",99,"tab.jpg","25 W","Métal doré, tissu","Chic","Lampe de table lumineuse. Abat-jour liseré d'or et base lestée, parfaite pour un bureau ou une chambre."],
["Applique Ondulée","applique",219,"03.png","12 W","Néon LED flexible","Contemporain","Trait de lumière mural. Ce néon flexible dessine une courbe douce derrière un lit ou un canapé."],
["Applique Cerf","applique",179,"bth.jpg","14 W","Laiton massif","Nordique","Applique de miroir en laiton. Bras orientable et bois de cerf décoratif pour la salle de bain."],
["Applique Nuage","applique",459,"02.avif","30 W","Papier washi, métal","Artisanal","Sculpture lumineuse murale. Une pièce signature qui illumine un grand mur de sa lueur dorée."],
["Applique Halo","applique",189,"03.png","10 W","Néon LED, silicone","Moderne","Cadre lumineux discret. Sa lumière indirecte crée une atmosphère apaisante."]
].map((a,i)=>({id:i+1,nom:a[0],cat:a[1],prix:a[2],img:a[3],w:a[4],mat:a[5],style:a[6],desc:a[7]}));
const $=s=>document.querySelector(s),fmt=n=>n.toFixed(2).replace(".",",")+" TND",
lire=()=>{try{return JSON.parse(localStorage.getItem("panier"))||{}}catch(e){return{}}},
somme=()=>Object.entries(lire()).reduce((a,[i,q])=>a+P[i-1].prix*q,0),
livr=(s,m)=>m=="express"?15:(s>=300||!s?0:7);
function ecrire(p){localStorage.setItem("panier",JSON.stringify(p));badge()}
function ajouter(id,q=1){const p=lire();p[id]=(p[id]||0)+q;ecrire(p)}
function badge(){const b=$("#badge");if(b)b.textContent=Object.values(lire()).reduce((a,n)=>a+n,0)}
const carte=p=>`<article class="carte"><a href="produit.html?id=${p.id}"><img src="images/${p.img}" alt="${p.nom}" loading="lazy"></a><h3>${p.nom}</h3><small>${p.w} · ${p.mat} · ${p.style}</small><p>${p.desc.split(". ")[0]}.</p><p class="prix">${fmt(p.prix)}</p><button data-id="${p.id}">Ajouter au panier</button></article>`;
$("header").innerHTML=`<a href="index.html"><img src="images/01.jpg" alt="Gooba Lighting" class="logo"></a><nav><a href="index.html">Accueil</a><a href="catalogue.html">Catalogue</a><a href="panier.html">Panier (<span id="badge">0</span>)</a></nav>`;
$("footer").innerHTML=`<p>© 2026 Gooba Shop · <a href="mailto:iyed.goubaa07@gmail.com">iyed.goubaa07@gmail.com</a> · +216 50 224 870</p>`;
badge();
document.addEventListener("click",e=>{const b=e.target.closest("button[data-id]");if(b){ajouter(+b.dataset.id);b.textContent="Ajouté ✓"}});
