/**
 * Base de données des joueurs.
 * Chaque trait doit correspondre EXACTEMENT à une entrée de ATTRIBUTES.
 */
export const PLAYERS = [
  { name: "Rafael Nadal", traits: ["Espagnol","A gagné Roland-Garros","A gagné Wimbledon","A gagné l'US Open","A gagné l'Open d'Australie","A complété le Grand Chelem en carrière","A été N°1 mondial","A gagné l'or olympique en simple","A gagné la Coupe Davis","Gaucher","A pris sa retraite","Né dans les années 1980","A joué une finale de Grand Chelem"] },
  { name: "Roger Federer", traits: ["Suisse","A gagné Roland-Garros","A gagné Wimbledon","A gagné l'US Open","A gagné l'Open d'Australie","A complété le Grand Chelem en carrière","A été N°1 mondial","A gagné la Coupe Davis","Joue avec un revers à une main","A pris sa retraite","Né dans les années 1980","A joué une finale de Grand Chelem"] },
  { name: "Novak Djokovic", traits: ["Serbe","A gagné Roland-Garros","A gagné Wimbledon","A gagné l'US Open","A gagné l'Open d'Australie","A complété le Grand Chelem en carrière","A été N°1 mondial","A gagné l'or olympique en simple","Né dans les années 1980","A plus de 20 titres du Grand Chelem","A joué une finale de Grand Chelem"] },
  { name: "Carlos Alcaraz", traits: ["Espagnol","A gagné Roland-Garros","A gagné Wimbledon","A gagné l'US Open","A été N°1 mondial","Né dans les années 2000","A joué une finale de Grand Chelem"] },
  { name: "Jannik Sinner", traits: ["Italien","A gagné l'US Open","A gagné l'Open d'Australie","A été N°1 mondial","A gagné la Coupe Davis","Né dans les années 2000","A joué une finale de Grand Chelem"] },
  { name: "Andy Murray", traits: ["Britannique","A gagné Wimbledon","A gagné l'US Open","A été N°1 mondial","A gagné l'or olympique en simple","A gagné la Coupe Davis","A pris sa retraite","Né dans les années 1980","A joué une finale de Grand Chelem"] },
  { name: "Stan Wawrinka", traits: ["Suisse","A gagné Roland-Garros","A gagné l'US Open","A gagné l'Open d'Australie","A gagné la Coupe Davis","Joue avec un revers à une main","Né dans les années 1980","A joué une finale de Grand Chelem"] },
  { name: "Daniil Medvedev", traits: ["Russe / Bélarusse","A gagné l'US Open","A été N°1 mondial","Né dans les années 1990","A joué une finale de Grand Chelem","Mesure plus d'1m95"] },
  { name: "Alexander Zverev", traits: ["Allemand","A gagné l'or olympique en simple","Né dans les années 1990","A joué une finale de Grand Chelem","Mesure plus d'1m95"] },
  { name: "Stefanos Tsitsipas", traits: ["Grec","Joue avec un revers à une main","Né dans les années 1990","A joué une finale de Grand Chelem"] },
  { name: "Casper Ruud", traits: ["Né dans les années 1990","A joué une finale de Grand Chelem"] },
  { name: "Dominic Thiem", traits: ["A gagné l'US Open","Joue avec un revers à une main","A pris sa retraite","Né dans les années 1990","A joué une finale de Grand Chelem"] },
  { name: "Marin Čilić", traits: ["A gagné l'US Open","A gagné la Coupe Davis","Né dans les années 1980","A joué une finale de Grand Chelem","Mesure plus d'1m95"] },
  { name: "Juan Martín del Potro", traits: ["Argentin","A gagné l'US Open","A gagné la Coupe Davis","A pris sa retraite","Né dans les années 1980","A joué une finale de Grand Chelem","Mesure plus d'1m95"] },
  { name: "Gaël Monfils", traits: ["Français","Né dans les années 1980"] },
  { name: "Richard Gasquet", traits: ["Français","Joue avec un revers à une main","A pris sa retraite","Né dans les années 1980"] },
  { name: "Jo-Wilfried Tsonga", traits: ["Français","A pris sa retraite","Né dans les années 1980","A joué une finale de Grand Chelem"] },
  { name: "Pete Sampras", traits: ["Américain","A gagné Wimbledon","A gagné l'US Open","A gagné l'Open d'Australie","A été N°1 mondial","A gagné la Coupe Davis","A pris sa retraite","A joué une finale de Grand Chelem"] },
  { name: "Andre Agassi", traits: ["Américain","A gagné Roland-Garros","A gagné Wimbledon","A gagné l'US Open","A gagné l'Open d'Australie","A complété le Grand Chelem en carrière","A été N°1 mondial","A gagné l'or olympique en simple","A pris sa retraite","A joué une finale de Grand Chelem"] },
  { name: "Björn Borg", traits: ["A gagné Roland-Garros","A gagné Wimbledon","A été N°1 mondial","A pris sa retraite","A joué une finale de Grand Chelem"] },
  { name: "John McEnroe", traits: ["Américain","A gagné Wimbledon","A gagné l'US Open","A été N°1 mondial","A gagné la Coupe Davis","Gaucher","A pris sa retraite","A joué une finale de Grand Chelem"] },
  { name: "Iga Świątek", traits: ["A gagné Roland-Garros","A gagné l'US Open","A été N°1 mondial","Né dans les années 2000","A joué une finale de Grand Chelem"] },
  { name: "Aryna Sabalenka", traits: ["Russe / Bélarusse","A gagné l'US Open","A gagné l'Open d'Australie","A été N°1 mondial","Né dans les années 1990","A joué une finale de Grand Chelem"] },
  { name: "Coco Gauff", traits: ["Américain","A gagné Roland-Garros","A gagné l'US Open","A été N°1 mondial","Né dans les années 2000","A joué une finale de Grand Chelem"] },
  { name: "Serena Williams", traits: ["Américain","A gagné Roland-Garros","A gagné Wimbledon","A gagné l'US Open","A gagné l'Open d'Australie","A complété le Grand Chelem en carrière","A été N°1 mondial","A gagné l'or olympique en simple","A gagné la Coupe Davis","A pris sa retraite","Né dans les années 1980","A plus de 20 titres du Grand Chelem","A joué une finale de Grand Chelem"] },
  { name: "Amélie Mauresmo", traits: ["Français","A gagné Wimbledon","A gagné l'Open d'Australie","A été N°1 mondial","A gagné la Coupe Davis","A pris sa retraite","Né dans les années 1980"] },
];