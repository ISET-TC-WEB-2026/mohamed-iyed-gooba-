const P=[
["Suspension Infinie","plafond",289,"pen1.jpg","24 W","Laiton doré, LED","Moderne","Ruban LED sculptural. Ce luminaire en laiton doré diffuse une lumière chaude et douce au-dessus d'une table ou dans un salon."],
["Suspension Orbe","plafond",259,"orb.jpg","20 W","Métal noir, verre opalin","Design","Sphère lumineuse suspendue. Son orbe ambré, tenu par un fin tube noir, se détache joliment dans un angle de la pièce."],
["Lampe Cristal","table",139,"tab.jpg","40 W","Laiton, cristal, tissu","Classique","Lampe de chevet raffinée. Pied en cristal facetté et abat-jour en tissu pour une ambiance chaleureuse."],
["Lampe Opale","table",99,"donut.jpg","12 W","Verre opalin, base blanche","Doux","Lampe de table ronde et douce. Son verre opalin diffuse une lueur orangée chaleureuse sur une étagère ou un buffet."],
["Applique Ondulée","applique",219,"03.jpg","12 W","Néon LED flexible","Contemporain","Trait de lumière mural. Ce néon flexible dessine une courbe douce derrière un lit ou un canapé."],
["Applique Cerf","applique",179,"bth.jpg","14 W","Laiton massif","Nordique","Applique de miroir en laiton. Bras orientable et bois de cerf décoratif pour la salle de bain."],
["Applique Nuage","applique",459,"rm.jpg","30 W","Papier washi, métal","Artisanal","Sculpture lumineuse murale. Une pièce signature qui illumine un grand mur de sa lueur dorée."],
["Lampe Galets","chambre",169,"pebbles.jpg","10 W","Albâtre, laiton","Naturel","Pile de galets lumineux. Cette lampe de chevet diffuse une lumière douce, idéale pour lire avant de dormir."],
["Lampadaire Spots Couleur","sol",329,"floor-rgb.jpg","21 W","Métal noir, LED RVB","Moderne","Lampadaire à trois spots orientables. Ses LED changent de couleur pour créer l'ambiance d'un bureau ou d'un salon."],
["Lampadaire Bois LED","sol",269,"floor-wood.jpg","18 W","Chêne massif, LED","Scandinave","Colonne lumineuse en bois. Sa lumière douce et verticale réchauffe un coin salon."],
["Lampadaire d'Angle","sol",149,"corner.jpg","15 W","Aluminium, LED","Minimaliste","Barre lumineuse d'angle. Elle souligne un mur et agrandit visuellement la pièce."],
["Liseuse Flexible","lecture",59,"reading.jpg","4 W","Métal, col flexible","Pratique","Lampe de lecture à pince. Son col flexible dirige la lumière sur la page sans déranger les autres."],
["Lampe de Chevet Laiton","lecture",129,"bedside-gold.jpg","40 W","Laiton brossé, verre côtelé","Vintage","Lampe de chevet élégante. Son verre côtelé et son ampoule à filament offrent une lumière idéale pour lire."],
["Veilleuse Étoilée","chambre",79,"star.jpg","5 W","Bois, papier découpé","Poétique","Veilleuse projetant des étoiles. Elle transforme les murs de la chambre en ciel nocturne."],
["Lampe Globe Ambiance","chambre",89,"room-green.jpg","8 W","Verre opalin, bois","Contemporain","Globe lumineux de chevet. Sa lumière douce crée une ambiance apaisante pour dormir."],
["Trio de Suspensions","plafond",349,"ceiling.jpg","3 × 25 W","Noyer, verre ambré","Mid-century","Trois suspensions à ampoules à filament. Leur verre ambré diffuse une lumière dorée au-dessus d'une table."],
["Lampe Lune","table",199,"moon.jpg","8 W","Noyer sculpté, sphère lunaire","Artisanal","Lune lumineuse tenue par une main en noyer. Une pièce décorative qui apporte une lumière douce et poétique."],
["Lampadaire Sculpture Flamme","sol",489,"sculpt1.jpg","30 W","Noyer massif sculpté","Artisanal","Sculpture lumineuse en bois. Ses ouvertures laissent filtrer une lumière chaude et dessinent des ombres sur les murs."],
["Lampadaire Cylindre Violet","sol",179,"floor-violet.jpg","12 W","Métal noir, tissu, LED RVB","Moderne","Lampadaire à abat-jour cylindrique. Ses LED changent de couleur pour créer l'ambiance voulue dans une chambre ou un salon."],
["Lampadaire Sculpture Noyer","sol",459,"sculpt2.jpg","28 W","Noyer massif sculpté","Artisanal","Pièce unique en bois. Sa forme organique habille un coin de salon et diffuse une lumière dorée."]
].map((a,i)=>({id:i+1,nom:a[0],cat:a[1],prix:a[2],img:a[3],w:a[4],mat:a[5],style:a[6],desc:a[7]}));
const CATS=[["plafond","Plafonniers & suspensions","ceiling.jpg"],["sol","Lampadaires","floor-wood.jpg"],["lecture","Lampes de lecture","reading.jpg"],["chambre","Éclairage de chambre","star.jpg"],["table","Lampes de table","tab.jpg"],["applique","Appliques","03.jpg"]];
const $=s=>document.querySelector(s),fmt=n=>n.toFixed(2).replace(".",",")+" TND",
lire=()=>{try{return JSON.parse(localStorage.getItem("panier"))||{}}catch(e){return{}}},
somme=()=>Object.entries(lire()).reduce((a,[i,q])=>a+P[i-1].prix*q,0),
livr=(s,m)=>m=="express"?15:(s>=300||!s?0:7);
function ecrire(p){localStorage.setItem("panier",JSON.stringify(p));badge()}
function ajouter(id,q=1){const p=lire();p[id]=(p[id]||0)+q;ecrire(p)}
function badge(){const b=$("#badge");if(b)b.textContent=Object.values(lire()).reduce((a,n)=>a+n,0)}
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const n in a)e.setAttribute(n,a[n]);e.append(...k);return e};
const lien=(h,t)=>el("a",{href:h},t);
const carte=p=>{const b=el("button",{},"Ajouter au panier");
b.addEventListener("click",()=>{ajouter(p.id);b.textContent="Ajouté ✓"});
return el("article",{class:"carte"},el("a",{href:"produit.html?id="+p.id},el("img",{src:"images/"+p.img,alt:p.nom,loading:"lazy"})),el("h3",{},p.nom),el("small",{},p.w+" · "+p.mat+" · "+p.style),el("p",{},p.desc.split(". ")[0]+"."),el("p",{class:"prix"},fmt(p.prix)),b)};
const USER=(()=>{try{return JSON.parse(localStorage.getItem("session"))}catch(e){return null}})();
const panierLien=lien("panier.html","Panier (");panierLien.append(el("span",{id:"badge"},"0"),")");
$("header").append(lien("index.html","").appendChild(el("img",{src:"images/01.jpg",alt:"Gooba Lighting",class:"logo"})).parentNode,
el("nav",{},lien("index.html","Accueil"),lien("catalogue.html","Catalogue"),panierLien,USER?lien("logout.html","Déconnexion ("+USER.prenom+")"):lien("login.html","Connexion")));
$("footer").append(el("p",{},"© 2026 Gooba Shop · ",lien("mailto:iyed.goubaa07@gmail.com","iyed.goubaa07@gmail.com")," · +216 50 224 870"));
badge();
