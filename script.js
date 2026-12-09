const pokemon = [
[1,"Bulbasaur",["Planta","Veneno"],"Un Pokémon semilla. La planta de su espalda crece a medida que absorbe energía solar."],
[2,"Ivysaur",["Planta","Veneno"],"Cuando el bulbo de su espalda crece, parece que está a punto de florecer."],
[3,"Venusaur",["Planta","Veneno"],"Su flor libera un aroma relajante y obtiene energía de la luz del sol."],
[4,"Charmander",["Fuego"],"La llama de su cola indica su estado de salud y energía."],
[5,"Charmeleon",["Fuego"],"Tiene un carácter combativo y su cola arde con una llama intensa."],
[6,"Charizard",["Fuego","Volador"],"Un poderoso Pokémon que puede volar y lanzar llamas muy calientes."],
[7,"Squirtle",["Agua"],"Se protege con su caparazón y lanza chorros de agua con precisión."],
[8,"Wartortle",["Agua"],"Su cola grande y peluda es símbolo de longevidad."],
[9,"Blastoise",["Agua"],"Dispara potentes chorros de agua desde los cañones de su caparazón."],
[10,"Caterpie",["Bicho"],"Se camufla entre las hojas y se desplaza usando sus pequeñas patas."],
[12,"Butterfree",["Bicho","Volador"],"Sus alas están cubiertas de un polvo que repele el agua."],
[13,"Weedle",["Bicho","Veneno"],"Tiene un pequeño aguijón venenoso en la cabeza para defenderse."],
[15,"Beedrill",["Bicho","Veneno"],"Vuela a gran velocidad y utiliza sus aguijones para protegerse."],
[16,"Pidgey",["Normal","Volador"],"Un Pokémon tranquilo que suele evitar los conflictos."],
[18,"Pidgeot",["Normal","Volador"],"Vuela a gran velocidad y tiene una vista excepcional."],
[19,"Rattata",["Normal"],"Es muy adaptable y puede vivir prácticamente en cualquier lugar."],
[25,"Pikachu",["Eléctrico"],"Almacena electricidad en sus mejillas y la libera cuando se siente amenazado."],
[26,"Raichu",["Eléctrico"],"Su cola le sirve para descargar la electricidad acumulada."],
[27,"Sandshrew",["Tierra"],"Se enrolla formando una bola para protegerse de los ataques."],
[37,"Vulpix",["Fuego"],"Nace con una cola que se divide en seis cuando crece."],
[38,"Ninetales",["Fuego"],"Un Pokémon elegante conocido por sus nueve colas."],
[39,"Jigglypuff",["Normal","Hada"],"Canta una melodía que puede hacer dormir a quienes la escuchan."],
[41,"Zubat",["Veneno","Volador"],"Se orienta en la oscuridad mediante ondas ultrasónicas."],
[42,"Golbat",["Veneno","Volador"],"Vuela de noche y utiliza sus colmillos para alimentarse."],
[43,"Oddish",["Planta","Veneno"],"Durante el día se oculta bajo tierra y por la noche sale a caminar."],
[45,"Vileplume",["Planta","Veneno"],"Sus pétalos liberan polen que puede provocar alergias."],
[46,"Paras",["Bicho","Planta"],"Dos hongos crecen sobre su espalda y obtienen nutrientes de él."],
[48,"Venonat",["Bicho","Veneno"],"Sus grandes ojos funcionan como un radar para detectar movimientos."],
[50,"Diglett",["Tierra"],"Pasa casi toda su vida bajo tierra y deja pequeños montículos."],
[52,"Meowth",["Normal"],"Le encantan los objetos brillantes y las monedas."],
[54,"Psyduck",["Agua"],"Sufre dolores de cabeza que pueden desencadenar poderes psíquicos."],
[55,"Golduck",["Agua"],"Es un nadador veloz que destaca en el agua."],
[58,"Growlithe",["Fuego"],"Es leal y valiente, y protege con energía a su entrenador."],
[59,"Arcanine",["Fuego"],"Es admirado por su velocidad, elegancia y valentía."],
[63,"Abra",["Psíquico"],"Duerme muchas horas y puede teletransportarse para escapar."],
[65,"Alakazam",["Psíquico"],"Posee una inteligencia extraordinaria y grandes poderes mentales."],
[66,"Machop",["Lucha"],"Entrena constantemente para fortalecer sus músculos."],
[68,"Machamp",["Lucha"],"Sus cuatro brazos le permiten realizar movimientos muy poderosos."],
[74,"Geodude",["Roca","Tierra"],"Parece una piedra y suele encontrarse en zonas montañosas."],
[77,"Ponyta",["Fuego"],"Corre con gran velocidad y tiene una crin de fuego."],
[78,"Rapidash",["Fuego"],"Es un corredor veloz que galopa con llamas en su cuerpo."],
[79,"Slowpoke",["Agua","Psíquico"],"Es conocido por su lentitud y su carácter despreocupado."],
[80,"Slowbro",["Agua","Psíquico"],"La unión con un Shellder transforma su comportamiento."],
[92,"Gastly",["Fantasma","Veneno"],"Está formado principalmente por gas y puede atravesar paredes."],
[94,"Gengar",["Fantasma","Veneno"],"Le gusta esconderse en las sombras y sorprender a los demás."],
[95,"Onix",["Roca","Tierra"],"Su cuerpo está formado por grandes segmentos de roca."],
[129,"Magikarp",["Agua"],"Es famoso por su escasa fuerza, pero puede evolucionar en un Pokémon poderoso."],
[130,"Gyarados",["Agua","Volador"],"Un Pokémon imponente conocido por su temperamento feroz."],
[131,"Lapras",["Agua","Hielo"],"Es amable y puede transportar personas sobre el agua."],
[133,"Eevee",["Normal"],"Tiene una genética especial que le permite evolucionar de distintas maneras."],
[143,"Snorlax",["Normal"],"Puede dormir durante gran parte del día y tiene un apetito enorme."],
[144,"Articuno",["Hielo","Volador"],"Un ave legendaria asociada con el hielo y la nieve."],
[145,"Zapdos",["Eléctrico","Volador"],"Un ave legendaria que aparece acompañada de tormentas eléctricas."],
[146,"Moltres",["Fuego","Volador"],"Un ave legendaria rodeada de llamas brillantes."],
[149,"Dragonite",["Dragón","Volador"],"Es un Pokémon poderoso y amable capaz de volar alrededor del mundo."],
[150,"Mewtwo",["Psíquico"],"Un Pokémon creado mediante experimentos científicos y con enormes poderes."],
[151,"Mew",["Psíquico"],"Un Pokémon singular que contiene la información genética de muchas especies."]
].filter(p => Array.isArray(p));

const colors = {
  "Planta":["#e8f7ed","#32865a"],"Veneno":["#f3e8fb","#9254ad"],"Fuego":["#fff0e6","#e87936"],
  "Agua":["#e6f3ff","#3987ce"],"Bicho":["#f0f5df","#7b9639"],"Normal":["#eff1f4","#727d8b"],
  "Volador":["#edf0ff","#7585c4"],"Eléctrico":["#fff8d9","#bd941d"],"Tierra":["#f5ecdf","#a47b43"],
  "Hada":["#ffebf4","#d66c9e"],"Psíquico":["#ffe9ef","#d65b80"],"Lucha":["#ffebe7","#c45a43"],
  "Roca":["#f0eee6","#91845c"],"Fantasma":["#eeeafd","#7563a8"],"Hielo":["#e5faff","#4d9db4"],"Dragón":["#ece9ff","#6855b5"]
};
const grid = document.getElementById("pokemon-grid");
const search = document.getElementById("search");
const typeFilter = document.getElementById("type-filter");
const favoritesToggle = document.getElementById("favorites-toggle");
const count = document.getElementById("result-count");
const empty = document.getElementById("empty-state");
const modal = document.getElementById("pokemon-modal");
let favorites = JSON.parse(localStorage.getItem("pokedex-favorites") || "[]");
let onlyFavorites = false;

function imageUrl(id){return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;}
function typeMarkup(types){return types.map(t=>`<span class="type" style="--type-bg:${(colors[t]||["#eee","#555"])[0]};--type-color:${(colors[t]||["#eee","#555"])[1]}">${t}</span>`).join("");}
function render(){
  const term=search.value.trim().toLowerCase(), type=typeFilter.value;
  const filtered=pokemon.filter(p=>(p[1].toLowerCase().includes(term)||String(p[0]).includes(term))&&(type==="all"||p[2].includes(type))&&(!onlyFavorites||favorites.includes(p[0])));
  count.textContent=`${filtered.length} Pokémon encontrados`;
  empty.hidden=filtered.length!==0;
  grid.innerHTML=filtered.map(p=>{
    const tint=(colors[p[2][0]]||["#f2f4f8"])[0];
    return `<article class="pokemon-card" data-id="${p[0]}" tabindex="0" role="button" aria-label="Ver detalles de ${p[1]}">
      <button class="heart ${favorites.includes(p[0])?"saved":""}" data-fav="${p[0]}" aria-label="Añadir ${p[1]} a favoritos">${favorites.includes(p[0])?"♥":"♡"}</button>
      <div class="card-art" style="--tint:${tint}"><img src="${imageUrl(p[0])}" alt="${p[1]}" loading="lazy" onerror="this.style.opacity='.2'"></div>
      <div class="poke-id">N.º ${String(p[0]).padStart(3,"0")}</div><div class="poke-name">${p[1]}</div><div class="types">${typeMarkup(p[2])}</div>
    </article>`;
  }).join("");
}
function showDetails(id){
  const p=pokemon.find(x=>x[0]===id); if(!p)return;
  const tint=(colors[p[2][0]]||["#f2f4f8"])[0];
  document.getElementById("modal-content").innerHTML=`<img class="modal-image" style="--tint:${tint}" src="${imageUrl(p[0])}" alt="${p[1]}"><div class="modal-id">N.º ${String(p[0]).padStart(3,"0")}</div><h2 class="modal-name">${p[1]}</h2><div class="types" style="justify-content:center">${typeMarkup(p[2])}</div><p class="modal-description">${p[3]}</p><div class="modal-label">REGIÓN DE KANTO · GENERACIÓN I</div>`;
  modal.showModal();
}
grid.addEventListener("click",e=>{
  const fav=e.target.closest("[data-fav]");
  if(fav){e.stopPropagation();const id=Number(fav.dataset.fav);favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem("pokedex-favorites",JSON.stringify(favorites));render();return;}
  const card=e.target.closest(".pokemon-card");if(card)showDetails(Number(card.dataset.id));
});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("pokemon-card")){e.preventDefault();showDetails(Number(e.target.dataset.id));}});
search.addEventListener("input",render);typeFilter.addEventListener("change",render);
favoritesToggle.addEventListener("click",()=>{onlyFavorites=!onlyFavorites;favoritesToggle.classList.toggle("active",onlyFavorites);favoritesToggle.textContent=onlyFavorites?"♥ Ver todos":"♡ Favoritos";render();});
document.getElementById("modal-close").addEventListener("click",()=>modal.close());
modal.addEventListener("click",e=>{if(e.target===modal)modal.close();});
render();