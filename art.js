"use strict";
/* Garage Street parts: photos of a real car taken by the developer, cut out and retouched,
   plus small hardware modelled for the game. 5 families x 8 levels. */
const NAMES = {
  en: [["Screw","Nut","Bolt","Washer","Spanner","Fuse","Bulb","Belt buckle"],
       ["Spark plug","Piston","Belt","Oil filter","Turbo","Coolant tank","Air box","Engine"],
       ["Valve","Wheel bolt","Brake pad","Brake disc","Brake caliper","Tyre","Rim","Wheel"],
       ["Knob","Air vent","Dial","Gear lever","Pedal","Steering wheel","Seat","Back seat"],
       ["Antenna","Fuel cap","Door handle","Mirror","Headlight","Tail light","Exhaust","Door"]],
  fr: [["Vis","Écrou","Boulon","Rondelle","Clé plate","Fusible","Ampoule","Boucle de ceinture"],
       ["Bougie","Piston","Courroie","Filtre à huile","Turbo","Vase d'expansion","Boîte à air","Moteur"],
       ["Valve","Boulon de roue","Plaquette","Disque de frein","Étrier","Pneu","Jante","Roue"],
       ["Bouton","Aération","Compteur","Levier de vitesse","Pédale","Volant","Siège","Banquette"],
       ["Antenne","Trappe à essence","Poignée","Rétroviseur","Phare","Feu arrière","Échappement","Portière"]]
};
const ART = [0,1,2,3,4].map(c => [1,2,3,4,5,6,7,8].map(l => '<img src="p/' + c + '_' + l + '.png" alt="" draggable="false">'));

const FACE = i => { /* six regulars */
  const k = ["#f7c9a0", "#8a5a3c", "#f3b98a", "#c98d5e", "#ffdcc0", "#6d4530"][i], h = ["#5b3a29", "#2b1d1a", "#d9a066", "#3a2a4a", "#b9b4c9", "#2b1d1a"][i], s = ["#3fb6a8", "#f5b93a", "#e4475b", "#5b8def", "#8f7be8", "#f59ac0"][i];
  const hair = ["M12 26C10 4 54 4 52 26c-8-10-30-12-40 0z", "M11 30C4 2 60 2 53 30c-3-14-38-16-42 0z", "M12 24C14 2 50 2 52 24 44 14 22 22 12 24z", "M10 44C6 2 58 2 54 44l-5-18c-10-8-24-8-34 0z", "M13 25C8 10 20 2 32 5s24 4 19 20c-8-10-28-12-38 0z", "M10 24c2-8 10-16 22-16s20 8 22 16z"][i];
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 66c0-18 48-18 48 0z" fill="${s}" stroke="#4a2c3d" stroke-width="2.5"/><circle cx="32" cy="30" r="20" fill="${k}" stroke="#4a2c3d" stroke-width="2.5"/><path d="${hair}" fill="${h}" stroke="#4a2c3d" stroke-width="2.5" stroke-linejoin="round"/><circle cx="25" cy="31" r="2.600" fill="#33202b"/><circle cx="39" cy="31" r="2.600" fill="#33202b"/>${i === 4 ? '<path d="M18 31a7 7 0 0014 0 7 7 0 00-14 0zm14 0a7 7 0 0014 0 7 7 0 00-14 0z" fill="none" stroke="#33202b" stroke-width="2"/>' : ""}<path d="M26 39c3 4 9 4 12 0" fill="none" stroke="#33202b" stroke-width="2.500" stroke-linecap="round"/></svg>`;
};
