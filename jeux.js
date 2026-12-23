// La liste des jeux du site, dans l'ordre d'affichage.
// Pour ajouter un jeu : mets son fichier dans jeux/, une image 16:9 dans images/,
// puis copie un bloc ci-dessous. "id" = nom des deux fichiers (jeux/ID.html et images/ID.jpg).
const JEUX = [
  { id: "mini-chef", titre: "Mini Chef",
    texte: "Un robot minuscule, une cuisine géante et des clients affamés. Jouable à deux." },
  { id: "sauve-qui-glisse", titre: "Sauve qui glisse !",
    texte: "Pousse les autres pingouins à l'eau. Contre des bots ou à deux." },
  { id: "taupe-secrete", titre: "Taupe Secrète",
    texte: "Creuse sous terre et vole les trésors du roi Gontran." },
  { id: "fantome-a-louer", titre: "Fantôme à louer",
    texte: "Hante la maison et fais fuir tout le monde avant le lever du soleil." },
  { id: "dernier-colis", titre: "Dernier Colis",
    texte: "Un livreur, un colis et une tour à grimper." },
  { id: "cassette-7", titre: "Cassette 7",
    texte: "Celui-là fait peur : une maison vue au caméscope.",
    attention: "Cris, sursauts et images clignotantes : déconseillé en cas d'épilepsie." },
  { id: "ranique", titre: "RANIQUE",
    texte: "Un petit rat, une grande pizzeria et zéro hygiène. Fais des bêtises devant les clients." },
  { id: "prof-en-petard", titre: "PROF EN PÉTARD",
    texte: "Mets le bazar en classe dès que le prof a le dos tourné, puis prends un air innocent." },
  { id: "aerostyle", titre: "AEROSTYLE",
    texte: "Une cabane, une piste en herbe et une chèvre : fais-en un vrai aéroport." },
  { id: "hard-delivery", titre: "HARD DELIVERY",
    texte: "Livre des pizzas en scooter, du voisin d'en face jusqu'au 100e étage." },
  { id: "super-nul", titre: "SUPER NUL",
    texte: "Un héros raté, des pouvoirs périmés et une ville à sauver quand même." }
];
