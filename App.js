import React, { useState, useEffect, useRef } from "react";
import { db } from "./firebase";
import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  onSnapshot,
} from "firebase/firestore";

// ─── FLAGS ────────────────────────────────────────────────────────────────────
const FLAG = {
  México: "🇲🇽",
  Sudáfrica: "🇿🇦",
  "Corea del Sur": "🇰🇷",
  Chequia: "🇨🇿",
  Canadá: "🇨🇦",
  "Bosnia y Herzegovina": "🇧🇦",
  Qatar: "🇶🇦",
  Suiza: "🇨🇭",
  Brasil: "🇧🇷",
  Marruecos: "🇲🇦",
  Haití: "🇭🇹",
  Escocia: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  "EE.UU.": "🇺🇸",
  Paraguay: "🇵🇾",
  Australia: "🇦🇺",
  Turquía: "🇹🇷",
  Alemania: "🇩🇪",
  Curazao: "🇨🇼",
  "Costa de Marfil": "🇨🇮",
  Ecuador: "🇪🇨",
  "Países Bajos": "🇳🇱",
  Japón: "🇯🇵",
  Suecia: "🇸🇪",
  Túnez: "🇹🇳",
  Bélgica: "🇧🇪",
  Egipto: "🇪🇬",
  Irán: "🇮🇷",
  "Nueva Zelanda": "🇳🇿",
  España: "🇪🇸",
  "Cabo Verde": "🇨🇻",
  "Arabia Saudí": "🇸🇦",
  Uruguay: "🇺🇾",
  Francia: "🇫🇷",
  Senegal: "🇸🇳",
  Iraq: "🇮🇶",
  Noruega: "🇳🇴",
  Argentina: "🇦🇷",
  Argelia: "🇩🇿",
  Austria: "🇦🇹",
  Jordania: "🇯🇴",
  Portugal: "🇵🇹",
  "R.D. Congo": "🇨🇩",
  Uzbekistán: "🇺🇿",
  Colombia: "🇨🇴",
  Inglaterra: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  Croacia: "🇭🇷",
  Ghana: "🇬🇭",
  Panamá: "🇵🇦",
  "Por determinar": "🏳️",
};
const F = (t) => FLAG[t] || "🏳️";

const GROUPS = {
  A: ["México", "Sudáfrica", "Corea del Sur", "Chequia"],
  B: ["Canadá", "Bosnia y Herzegovina", "Qatar", "Suiza"],
  C: ["Brasil", "Marruecos", "Haití", "Escocia"],
  D: ["EE.UU.", "Paraguay", "Australia", "Turquía"],
  E: ["Alemania", "Curazao", "Costa de Marfil", "Ecuador"],
  F: ["Países Bajos", "Japón", "Suecia", "Túnez"],
  G: ["Bélgica", "Egipto", "Irán", "Nueva Zelanda"],
  H: ["España", "Cabo Verde", "Arabia Saudí", "Uruguay"],
  I: ["Francia", "Senegal", "Iraq", "Noruega"],
  J: ["Argentina", "Argelia", "Austria", "Jordania"],
  K: ["Portugal", "R.D. Congo", "Uzbekistán", "Colombia"],
  L: ["Inglaterra", "Croacia", "Ghana", "Panamá"],
};

const GROUP_MATCHES = [
  { group: "A", home: "México", away: "Sudáfrica", date: "2026-06-11", md: 1 },
  {
    group: "A",
    home: "Corea del Sur",
    away: "Chequia",
    date: "2026-06-11",
    md: 1,
  },
  {
    group: "B",
    home: "Canadá",
    away: "Bosnia y Herzegovina",
    date: "2026-06-12",
    md: 1,
  },
  { group: "D", home: "EE.UU.", away: "Paraguay", date: "2026-06-12", md: 1 },
  { group: "B", home: "Qatar", away: "Suiza", date: "2026-06-13", md: 1 },
  { group: "C", home: "Brasil", away: "Marruecos", date: "2026-06-13", md: 1 },
  { group: "C", home: "Haití", away: "Escocia", date: "2026-06-13", md: 1 },
  { group: "D", home: "Australia", away: "Turquía", date: "2026-06-13", md: 1 },
  { group: "E", home: "Alemania", away: "Curazao", date: "2026-06-14", md: 1 },
  {
    group: "F",
    home: "Países Bajos",
    away: "Japón",
    date: "2026-06-14",
    md: 1,
  },
  {
    group: "E",
    home: "Costa de Marfil",
    away: "Ecuador",
    date: "2026-06-14",
    md: 1,
  },
  { group: "F", home: "Suecia", away: "Túnez", date: "2026-06-14", md: 1 },
  { group: "H", home: "España", away: "Cabo Verde", date: "2026-06-15", md: 1 },
  { group: "G", home: "Bélgica", away: "Egipto", date: "2026-06-15", md: 1 },
  {
    group: "H",
    home: "Arabia Saudí",
    away: "Uruguay",
    date: "2026-06-15",
    md: 1,
  },
  {
    group: "G",
    home: "Irán",
    away: "Nueva Zelanda",
    date: "2026-06-15",
    md: 1,
  },
  { group: "I", home: "Francia", away: "Senegal", date: "2026-06-16", md: 1 },
  { group: "J", home: "Argentina", away: "Argelia", date: "2026-06-16", md: 1 },
  { group: "I", home: "Iraq", away: "Noruega", date: "2026-06-16", md: 1 },
  { group: "J", home: "Austria", away: "Jordania", date: "2026-06-16", md: 1 },
  {
    group: "K",
    home: "Portugal",
    away: "R.D. Congo",
    date: "2026-06-17",
    md: 1,
  },
  {
    group: "L",
    home: "Inglaterra",
    away: "Croacia",
    date: "2026-06-17",
    md: 1,
  },
  {
    group: "K",
    home: "Uzbekistán",
    away: "Colombia",
    date: "2026-06-17",
    md: 1,
  },
  { group: "L", home: "Ghana", away: "Panamá", date: "2026-06-17", md: 1 },
  { group: "A", home: "Chequia", away: "Sudáfrica", date: "2026-06-18", md: 2 },
  {
    group: "A",
    home: "México",
    away: "Corea del Sur",
    date: "2026-06-18",
    md: 2,
  },
  {
    group: "B",
    home: "Bosnia y Herzegovina",
    away: "Qatar",
    date: "2026-06-19",
    md: 2,
  },
  { group: "B", home: "Suiza", away: "Canadá", date: "2026-06-19", md: 2 },
  { group: "C", home: "Marruecos", away: "Haití", date: "2026-06-20", md: 2 },
  { group: "C", home: "Escocia", away: "Brasil", date: "2026-06-20", md: 2 },
  {
    group: "D",
    home: "Paraguay",
    away: "Australia",
    date: "2026-06-21",
    md: 2,
  },
  { group: "D", home: "Turquía", away: "EE.UU.", date: "2026-06-21", md: 2 },
  {
    group: "E",
    home: "Curazao",
    away: "Costa de Marfil",
    date: "2026-06-22",
    md: 2,
  },
  { group: "E", home: "Ecuador", away: "Alemania", date: "2026-06-22", md: 2 },
  { group: "F", home: "Japón", away: "Suecia", date: "2026-06-23", md: 2 },
  {
    group: "F",
    home: "Túnez",
    away: "Países Bajos",
    date: "2026-06-23",
    md: 2,
  },
  { group: "G", home: "Egipto", away: "Irán", date: "2026-06-24", md: 2 },
  {
    group: "G",
    home: "Nueva Zelanda",
    away: "Bélgica",
    date: "2026-06-24",
    md: 2,
  },
  {
    group: "H",
    home: "Cabo Verde",
    away: "Arabia Saudí",
    date: "2026-06-25",
    md: 2,
  },
  { group: "H", home: "Uruguay", away: "España", date: "2026-06-25", md: 2 },
  { group: "I", home: "Senegal", away: "Iraq", date: "2026-06-26", md: 2 },
  { group: "I", home: "Noruega", away: "Francia", date: "2026-06-26", md: 2 },
  { group: "J", home: "Argelia", away: "Austria", date: "2026-06-27", md: 2 },
  {
    group: "J",
    home: "Jordania",
    away: "Argentina",
    date: "2026-06-27",
    md: 2,
  },
  {
    group: "K",
    home: "R.D. Congo",
    away: "Uzbekistán",
    date: "2026-06-28",
    md: 2,
  },
  { group: "K", home: "Colombia", away: "Portugal", date: "2026-06-28", md: 2 },
  { group: "L", home: "Croacia", away: "Ghana", date: "2026-06-29", md: 2 },
  { group: "L", home: "Panamá", away: "Inglaterra", date: "2026-06-29", md: 2 },
  { group: "A", home: "Chequia", away: "México", date: "2026-06-24", md: 3 },
  {
    group: "A",
    home: "Sudáfrica",
    away: "Corea del Sur",
    date: "2026-06-24",
    md: 3,
  },
  {
    group: "B",
    home: "Bosnia y Herzegovina",
    away: "Suiza",
    date: "2026-06-25",
    md: 3,
  },
  { group: "B", home: "Qatar", away: "Canadá", date: "2026-06-25", md: 3 },
  { group: "C", home: "Brasil", away: "Haití", date: "2026-06-26", md: 3 },
  { group: "C", home: "Marruecos", away: "Escocia", date: "2026-06-26", md: 3 },
  { group: "D", home: "EE.UU.", away: "Australia", date: "2026-06-27", md: 3 },
  { group: "D", home: "Paraguay", away: "Turquía", date: "2026-06-27", md: 3 },
  {
    group: "E",
    home: "Alemania",
    away: "Costa de Marfil",
    date: "2026-06-28",
    md: 3,
  },
  { group: "E", home: "Ecuador", away: "Curazao", date: "2026-06-28", md: 3 },
  {
    group: "F",
    home: "Países Bajos",
    away: "Suecia",
    date: "2026-06-29",
    md: 3,
  },
  { group: "F", home: "Japón", away: "Túnez", date: "2026-06-29", md: 3 },
  { group: "G", home: "Bélgica", away: "Irán", date: "2026-06-30", md: 3 },
  {
    group: "G",
    home: "Egipto",
    away: "Nueva Zelanda",
    date: "2026-06-30",
    md: 3,
  },
  { group: "H", home: "España", away: "Uruguay", date: "2026-07-01", md: 3 },
  {
    group: "H",
    home: "Cabo Verde",
    away: "Arabia Saudí",
    date: "2026-07-01",
    md: 3,
  },
  { group: "I", home: "Francia", away: "Iraq", date: "2026-07-02", md: 3 },
  { group: "I", home: "Senegal", away: "Noruega", date: "2026-07-02", md: 3 },
  { group: "J", home: "Argentina", away: "Austria", date: "2026-07-03", md: 3 },
  { group: "J", home: "Argelia", away: "Jordania", date: "2026-07-03", md: 3 },
  { group: "K", home: "Portugal", away: "Colombia", date: "2026-07-04", md: 3 },
  {
    group: "K",
    home: "R.D. Congo",
    away: "Uzbekistán",
    date: "2026-07-04",
    md: 3,
  },
  { group: "L", home: "Inglaterra", away: "Ghana", date: "2026-07-05", md: 3 },
  { group: "L", home: "Croacia", away: "Panamá", date: "2026-07-05", md: 3 },
];

const ALL_TEAMS = Object.values(GROUPS).flat();

// ── LISTAS DE PREMIOS ─────────────────────────────────────────────────────────
const TOP50_SCORERS = [
  "Lionel Messi",
  "Lautaro Martínez",
  "Kylian Mbappé",
  "Marcus Thuram",
  "Vinicius Jr.",
  "Endrick",
  "Harry Kane",
  "Marcus Rashford",
  "Cristiano Ronaldo",
  "Rafael Leão",
  "Álvaro Morata",
  "Lamine Yamal",
  "Kai Havertz",
  "Florian Wirtz",
  "Cody Gakpo",
  "Memphis Depay",
  "Erling Haaland",
  "Alexander Sørloth",
  "Darwin Núñez",
  "Giorgian De Arrascaeta",
  "Julián Álvarez",
  "Ángel Di María",
  "Rodrygo",
  "Raphinha",
  "Phil Foden",
  "Bukayo Saka",
  "Jude Bellingham",
  "Jamal Musiala",
  "Leroy Sané",
  "Antoine Griezmann",
  "Ousmane Dembélé",
  "Bruno Fernandes",
  "João Félix",
  "Pedri",
  "Dani Olmo",
  "Xavi Simons",
  "Son Heung-min",
  "Mohamed Salah",
  "Achraf Hakimi",
  "Hakim Ziyech",
  "Christian Pulisic",
  "Sadio Mané",
  "Santiago Giménez",
  "Luis Díaz",
  "James Rodríguez",
  "Viktor Gyökeres",
  "Arda Güler",
  "Kerem Aktürkoglu",
  "Yoane Wissa",
  "Enner Valencia",
];

const TOP50_ASSISTS = [
  "Lionel Messi",
  "Rodrigo De Paul",
  "Antoine Griezmann",
  "Theo Hernández",
  "Lucas Paquetá",
  "Bruno Guimarães",
  "Trent Alexander-Arnold",
  "Phil Foden",
  "Bernardo Silva",
  "João Cancelo",
  "Pedri",
  "Gavi",
  "Joshua Kimmich",
  "Florian Wirtz",
  "Frenkie de Jong",
  "Xavi Simons",
  "Martin Ødegaard",
  "Kristian Thorstvedt",
  "Federico Valverde",
  "Giorgian De Arrascaeta",
  "Lamine Yamal",
  "Dani Olmo",
  "Jude Bellingham",
  "Declan Rice",
  "Bukayo Saka",
  "Kevin De Bruyne",
  "Kylian Mbappé",
  "Ousmane Dembélé",
  "Son Heung-min",
  "Lee Kang-in",
  "Achraf Hakimi",
  "Hakim Ziyech",
  "Moisés Caicedo",
  "James Rodríguez",
  "Alexis Mac Allister",
  "Luka Modrić",
  "Christian Pulisic",
  "Sadio Mané",
  "Arda Güler",
];

const GOALKEEPERS = [
  "Emiliano Martínez",
  "Mike Maignan",
  "Alisson Becker",
  "Jordan Pickford",
  "Diogo Costa",
  "David Raya",
  "Manuel Neuer",
  "Bart Verbruggen",
  "Ørjan Nyland",
  "Sergio Rochet",
  "Thibaut Courtois",
  "Yann Sommer",
  "Dominik Livaković",
  "Mohammed Al-Owais",
  "Édouard Mendy",
  "Altay Bayındır",
  "Robin Olsen",
  "Mathew Ryan",
  "Ali Beiranvand",
  "Rais M'Bolhi",
];

const TOP50_BOOKED = [
  "Cristian Romero",
  "Rodrigo De Paul",
  "N'Golo Kanté",
  "Aurélien Tchouaméni",
  "Casemiro",
  "Éder Militão",
  "Declan Rice",
  "Trent Alexander-Arnold",
  "Rúben Dias",
  "Danilo Pereira",
  "Rodri",
  "Marcos Llorente",
  "Antonio Rüdiger",
  "Joshua Kimmich",
  "Virgil van Dijk",
  "Frenkie de Jong",
  "Sander Berge",
  "Andreas Hanche-Olsen",
  "José María Giménez",
  "Rodrigo Bentancur",
  "Granit Xhaka",
  "Sofyan Amrabat",
  "Achraf Hakimi",
  "Thomas Partey",
  "Idrissa Gueye",
  "Edson Álvarez",
  "Moisés Caicedo",
  "Wilmar Barrios",
  "Hakan Çalhanoğlu",
  "Marcel Sabitzer",
  "Mateo Kovačić",
  "Luka Modrić",
  "Kyle Walker",
  "Kieran Tierney",
  "Kim Min-jae",
  "Davinson Sánchez",
  "Jan Vertonghen",
  "Chancel Mbemba",
  "Noussair Mazraoui",
  "Romain Saïss",
  "Lionel Messi",
  "Romelu Lukaku",
  "Yusuf Yazıcı",
  "Okay Yokuşlu",
];

const TOP20_MVP = [
  "Kylian Mbappé",
  "Erling Haaland",
  "Vinicius Jr.",
  "Jude Bellingham",
  "Lamine Yamal",
  "Florian Wirtz",
  "Phil Foden",
  "Bukayo Saka",
  "Pedri",
  "Jamal Musiala",
  "Lionel Messi",
  "Harry Kane",
  "Lautaro Martínez",
  "Rodrygo",
  "Cody Gakpo",
  "Gavi",
  "Rafael Leão",
  "Xavi Simons",
  "Julián Álvarez",
  "Bernardo Silva",
];

const YOUNG_PLAYERS = [
  "Lamine Yamal",
  "Florian Wirtz",
  "Jamal Musiala",
  "Endrick",
  "Warren Zaïre-Emery",
  "Gavi",
  "Xavi Simons",
  "Arda Güler",
  "Bilal El Khannouss",
  "Kenan Yildiz",
  "Alejandro Garnacho",
  "Evan Ferguson",
  "Mathys Tel",
  "Désiré Doué",
  "Jorrel Hato",
  "Kobbie Mainoo",
  "Archie Gray",
  "Manu Koné",
  "Fiston Mayele",
  "Pedri",
];

const SCORE_H = [
  { h: 1, a: 0 },
  { h: 2, a: 0 },
  { h: 2, a: 1 },
  { h: 3, a: 0 },
  { h: 3, a: 1 },
  { h: 3, a: 2 },
  { h: 4, a: 0 },
  { h: 4, a: 1 },
];
const SCORE_D = [
  { h: 0, a: 0 },
  { h: 1, a: 1 },
  { h: 2, a: 2 },
  { h: 3, a: 3 },
];
const SCORE_A = [
  { h: 0, a: 1 },
  { h: 0, a: 2 },
  { h: 1, a: 2 },
  { h: 0, a: 3 },
  { h: 1, a: 3 },
  { h: 2, a: 3 },
  { h: 0, a: 4 },
  { h: 1, a: 4 },
];

const ADMIN_PASS = "admin2026spsp";
const MAX_WILDCARDS = 3;
const WILDCARD_MULT = 0.25;
const DEADLINE = new Date("2026-06-11T19:00:00");

// ─── FIREBASE HELPERS ─────────────────────────────────────────────────────────
async function fbGetUsers() {
  try {
    const snap = await getDocs(collection(db, "users"));
    const result = {};
    snap.forEach((d) => {
      result[d.id] = d.data();
    });
    return result;
  } catch {
    return {};
  }
}

async function fbSaveUser(key, data) {
  try {
    await setDoc(doc(db, "users", key), data);
  } catch (e) {
    console.error(e);
  }
}

async function fbGetRealData() {
  try {
    const snap = await getDoc(doc(db, "admin", "realdata"));
    return snap.exists() ? snap.data() : initRealData();
  } catch {
    return initRealData();
  }
}

async function fbSaveRealData(data) {
  try {
    await setDoc(doc(db, "admin", "realdata"), data);
  } catch (e) {
    console.error(e);
  }
}

async function fbGetUserPred(key) {
  try {
    const snap = await getDoc(doc(db, "predictions", key));
    return snap.exists() ? snap.data() : { pred: initPred(), submitted: false };
  } catch {
    return { pred: initPred(), submitted: false };
  }
}

async function fbSaveUserPred(key, data) {
  try {
    await setDoc(doc(db, "predictions", key), data);
  } catch (e) {
    console.error(e);
  }
}

// ─── GAME LOGIC ───────────────────────────────────────────────────────────────
function calcStandings(gKey, gm) {
  const teams = GROUPS[gKey];
  const s = {};
  teams.forEach((t) => {
    s[t] = { pts: 0, gf: 0, ga: 0, gd: 0, played: 0 };
  });
  GROUP_MATCHES.forEach((m, i) => {
    if (m.group !== gKey) return;
    const h = parseInt(gm[i]?.home),
      a = parseInt(gm[i]?.away);
    if (isNaN(h) || isNaN(a)) return;
    s[m.home].gf += h;
    s[m.home].ga += a;
    s[m.home].gd += h - a;
    s[m.home].played++;
    s[m.away].gf += a;
    s[m.away].ga += h;
    s[m.away].gd += a - h;
    s[m.away].played++;
    if (h > a) s[m.home].pts += 3;
    else if (h < a) s[m.away].pts += 3;
    else {
      s[m.home].pts += 1;
      s[m.away].pts += 1;
    }
  });
  return [...teams]
    .sort((a, b) =>
      s[b].pts !== s[a].pts
        ? s[b].pts - s[a].pts
        : s[b].gd !== s[a].gd
        ? s[b].gd - s[a].gd
        : s[b].gf - s[a].gf
    )
    .map((t) => ({ team: t, ...s[t] }));
}

function getQualified(gm) {
  const r = {};
  Object.keys(GROUPS).forEach((g) => {
    const st = calcStandings(g, gm);
    r[g] = [st[0].team, st[1].team];
  });
  return r;
}

function buildR16Pairs(qualified) {
  const q = qualified;
  const pd = "Por determinar";
  return [
    {
      home: q.A?.[0] || pd,
      away: q.B?.[1] || pd,
      label: "1ºA vs 2ºB",
      date: "2026-06-28",
    },
    {
      home: q.B?.[0] || pd,
      away: q.A?.[1] || pd,
      label: "1ºB vs 2ºA",
      date: "2026-06-28",
    },
    {
      home: q.C?.[0] || pd,
      away: q.D?.[1] || pd,
      label: "1ºC vs 2ºD",
      date: "2026-06-29",
    },
    {
      home: q.D?.[0] || pd,
      away: q.C?.[1] || pd,
      label: "1ºD vs 2ºC",
      date: "2026-06-29",
    },
    {
      home: q.E?.[0] || pd,
      away: q.F?.[1] || pd,
      label: "1ºE vs 2ºF",
      date: "2026-06-30",
    },
    {
      home: q.F?.[0] || pd,
      away: q.E?.[1] || pd,
      label: "1ºF vs 2ºE",
      date: "2026-06-30",
    },
    {
      home: q.G?.[0] || pd,
      away: q.H?.[1] || pd,
      label: "1ºG vs 2ºH",
      date: "2026-07-01",
    },
    {
      home: q.H?.[0] || pd,
      away: q.G?.[1] || pd,
      label: "1ºH vs 2ºG",
      date: "2026-07-01",
    },
    {
      home: q.I?.[0] || pd,
      away: q.J?.[1] || pd,
      label: "1ºI vs 2ºJ",
      date: "2026-07-02",
    },
    {
      home: q.J?.[0] || pd,
      away: q.I?.[1] || pd,
      label: "1ºJ vs 2ºI",
      date: "2026-07-02",
    },
    {
      home: q.K?.[0] || pd,
      away: q.L?.[1] || pd,
      label: "1ºK vs 2ºL",
      date: "2026-07-03",
    },
    {
      home: q.L?.[0] || pd,
      away: q.K?.[1] || pd,
      label: "1ºL vs 2ºK",
      date: "2026-07-03",
    },
    {
      home: pd,
      away: pd,
      label: "Mejor 3º (Gr.A/B/C)",
      date: "2026-07-04",
      isBest3: true,
    },
    {
      home: pd,
      away: pd,
      label: "Mejor 3º (Gr.D/E/F)",
      date: "2026-07-04",
      isBest3: true,
    },
    {
      home: pd,
      away: pd,
      label: "Mejor 3º (Gr.G/H/I)",
      date: "2026-07-05",
      isBest3: true,
    },
    {
      home: pd,
      away: pd,
      label: "Mejor 3º (Gr.J/K/L)",
      date: "2026-07-05",
      isBest3: true,
    },
  ];
}

const ELIM_DATES = {
  qf: [
    "2026-07-09",
    "2026-07-09",
    "2026-07-10",
    "2026-07-10",
    "2026-07-11",
    "2026-07-11",
    "2026-07-12",
    "2026-07-12",
  ],
  sf: ["2026-07-14", "2026-07-15", "2026-07-16", "2026-07-17"],
  semi: ["2026-07-14", "2026-07-15"],
  final: ["2026-07-19"],
};

function initPred() {
  const gm = {};
  GROUP_MATCHES.forEach((_, i) => {
    gm[i] = { home: "", away: "" };
  });
  return {
    groupMatches: gm,
    r16Matches: Array(16)
      .fill(null)
      .map(() => ({ scoreH: "", scoreA: "", penWinner: null })),
    qfMatches: Array(8)
      .fill(null)
      .map(() => ({ scoreH: "", scoreA: "", penWinner: null })),
    sfMatches: Array(4)
      .fill(null)
      .map(() => ({ scoreH: "", scoreA: "", penWinner: null })),
    semiMatches: Array(2)
      .fill(null)
      .map(() => ({ scoreH: "", scoreA: "", penWinner: null })),
    finalMatch: { scoreH: "", scoreA: "", penWinner: null },
    champion: null,
    topScorer1: null,
    topScorer2: null,
    topScorer3: null,
    topAssist: null,
    youngPlayer: null,
    mvp: null,
    bestGK: null,
    mostBooked: null,
    mostGoalsGroup: null,
    bestDefense: null,
    topScorerChamp: null,
    wildcardGroupMatches: {},
    wildcardCount: 0,
  };
}

function initRealData() {
  const gm = {};
  GROUP_MATCHES.forEach((_, i) => {
    gm[i] = { home: "", away: "" };
  });
  return {
    groupMatches: gm,
    groupPhaseComplete: false,
    r16Matches: Array(16)
      .fill(null)
      .map(() => ({ scoreH: "", scoreA: "", penWinner: null })),
    qfMatches: Array(8)
      .fill(null)
      .map(() => ({ scoreH: "", scoreA: "", penWinner: null })),
    sfMatches: Array(4)
      .fill(null)
      .map(() => ({ scoreH: "", scoreA: "", penWinner: null })),
    semiMatches: Array(2)
      .fill(null)
      .map(() => ({ scoreH: "", scoreA: "", penWinner: null })),
    finalMatch: { scoreH: "", scoreA: "", penWinner: null },
    awards: {
      topScorer1: null,
      topScorer2: null,
      topScorer3: null,
      topAssist: null,
      youngPlayer: null,
      mvp: null,
      bestGK: null,
      mostBooked: null,
      mostGoalsGroup: null,
      bestDefense: null,
      topScorerChamp: null,
      champion: null,
    },
  };
}

function calcPct(p) {
  let f = 0,
    t = 0;
  GROUP_MATCHES.forEach((_, i) => {
    t += 2;
    if (p.groupMatches[i]?.home !== "") f++;
    if (p.groupMatches[i]?.away !== "") f++;
  });
  [p.r16Matches, p.qfMatches, p.sfMatches, p.semiMatches].forEach((arr) => {
    arr.forEach((m) => {
      t += 2;
      if (m.scoreH !== "") f++;
      if (m.scoreA !== "") f++;
    });
  });
  t += 2;
  if (p.finalMatch?.scoreH !== "") f++;
  if (p.finalMatch?.scoreA !== "") f++;
  t++;
  if (p.champion) f++;
  [
    "topScorer1",
    "topScorer2",
    "topScorer3",
    "topAssist",
    "youngPlayer",
    "mvp",
    "bestGK",
    "mostBooked",
    "mostGoalsGroup",
    "bestDefense",
    "topScorerChamp",
  ].forEach((k) => {
    t++;
    if (p[k]) f++;
  });
  return Math.round((f / t) * 100);
}

function scoreGroup(up, rr) {
  const uh = parseInt(up?.home),
    ua = parseInt(up?.away),
    rh = parseInt(rr?.home),
    ra = parseInt(rr?.away);
  if (isNaN(uh) || isNaN(ua) || isNaN(rh) || isNaN(ra)) return 0;
  if (uh === rh && ua === ra) return 4;
  if ((uh > ua && rh > ra) || (uh < ua && rh < ra) || (uh === ua && rh === ra))
    return 2;
  return 0;
}

function calcTotalScore(pred, realData) {
  let gPts = 0,
    exact = 0,
    correct = 0;
  GROUP_MATCHES.forEach((_, i) => {
    const s = scoreGroup(pred.groupMatches[i], realData.groupMatches[i]);
    const mult = pred.wildcardGroupMatches?.[i] ? WILDCARD_MULT : 1;
    gPts += s * mult;
    if (s === 4) {
      exact++;
      correct++;
    } else if (s === 2) correct++;
  });
  let ePts = 0;
  const rds = [
    { uk: "r16Matches", pts: 2 },
    { uk: "qfMatches", pts: 4 },
    { uk: "sfMatches", pts: 7 },
    { uk: "semiMatches", pts: 11 },
  ];
  rds.forEach(({ uk, pts }) => {
    (pred[uk] || []).forEach((um, i) => {
      const rm = (realData[uk] || [])[i];
      if (!um || !rm || um.scoreH === "") return;
      const uh = parseInt(um.scoreH),
        ua = parseInt(um.scoreA),
        rh = parseInt(rm.scoreH || ""),
        ra = parseInt(rm.scoreA || "");
      if (isNaN(uh) || isNaN(rh)) return;
      if (uh === rh && ua === ra) ePts += pts * 2;
      else if ((uh > ua && rh > ra) || (uh < ua && rh < ra)) ePts += pts;
      if (um.penWinner && rm.penWinner && um.penWinner === rm.penWinner)
        ePts += 1;
    });
  });
  const fm = pred.finalMatch,
    rfm = realData.finalMatch;
  if (fm && rfm && fm.scoreH !== "") {
    const uh = parseInt(fm.scoreH),
      ua = parseInt(fm.scoreA),
      rh = parseInt(rfm.scoreH || ""),
      ra = parseInt(rfm.scoreA || "");
    if (!isNaN(uh) && !isNaN(rh)) {
      if (uh === rh && ua === ra) ePts += 32;
      else if ((uh > ua && rh > ra) || (uh < ua && rh < ra)) ePts += 16;
    }
  }
  if (
    pred.champion &&
    realData.awards?.champion &&
    pred.champion === realData.awards.champion
  )
    ePts += 16;
  const AW = {
    topScorer1: 10,
    topScorer2: 8,
    topScorer3: 6,
    topAssist: 8,
    youngPlayer: 8,
    mvp: 10,
    bestGK: 7,
    mostBooked: 6,
    mostGoalsGroup: 5,
    bestDefense: 5,
    topScorerChamp: 6,
  };
  const cross = [
    [10, 5, 3],
    [5, 8, 4],
    [3, 4, 6],
  ];
  let awPts = 0;
  const userG = [pred.topScorer1, pred.topScorer2, pred.topScorer3];
  const realG = [
    realData.awards?.topScorer1,
    realData.awards?.topScorer2,
    realData.awards?.topScorer3,
  ];
  userG.forEach((u, ui) => {
    if (!u) return;
    realG.forEach((r, ri) => {
      if (u === r) awPts += cross[ui][ri];
    });
  });
  [
    "topAssist",
    "youngPlayer",
    "mvp",
    "bestGK",
    "mostBooked",
    "mostGoalsGroup",
    "bestDefense",
    "topScorerChamp",
  ].forEach((k) => {
    if (pred[k] && realData.awards?.[k] && pred[k] === realData.awards[k])
      awPts += AW[k];
  });
  return {
    total: Math.round((gPts + ePts + awPts) * 10) / 10,
    groups: Math.round(gPts * 10) / 10,
    elim: Math.round(ePts * 10) / 10,
    awards: awPts,
    exact,
    correct,
  };
}

function getCountdown() {
  const now = new Date();
  const diff = DEADLINE - now;
  if (diff <= 0) return null;
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
  };
}
const DAYS = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];
const MONS = [
  "",
  "ENE",
  "FEB",
  "MAR",
  "ABR",
  "MAY",
  "JUN",
  "JUL",
  "AGO",
  "SEP",
  "OCT",
  "NOV",
  "DIC",
];
function fmtDate(d) {
  const [y, m, day] = d.split("-").map(Number);
  const dt = new Date(y, m - 1, day);
  return `${DAYS[dt.getDay()]} ${day} ${MONS[m]}`;
}

// ─── CSS ─────────────────────────────────────────────────────────────────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--g:#2E7D32;--gl:#43A047;--gbg:#E8F5E9;--gdk:#1B5E20;--gray:#F3F4F6;--gm:#E5E7EB;--brd:#E5E7EB;--tx:#111827;--tx2:#374151;--tx3:#6B7280;--red:#DC2626;--gold:#F59E0B;--sh:0 1px 3px rgba(0,0,0,.06),0 4px 10px rgba(0,0,0,.04)}
body{font-family:'Inter',sans-serif;background:#F3F4F6;color:var(--tx);min-height:100vh}
.app{min-height:100vh;background:#F3F4F6;padding-bottom:68px}
.auth-bg{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#1B5E20,#2E7D32 50%,#43A047);padding:1.5rem}
.acard{background:#fff;border-radius:20px;padding:2.5rem 2rem;width:100%;max-width:380px;box-shadow:0 20px 60px rgba(0,0,0,.2)}
.alogo{text-align:center;margin-bottom:1.7rem}
.alogo .cup{font-size:2.7rem;display:block;margin-bottom:.3rem}
.alogo h1{font-size:1.3rem;font-weight:900;color:var(--g)}
.alogo .sub{font-size:.7rem;color:var(--tx3);margin-top:.18rem;letter-spacing:2px;text-transform:uppercase}
.atabs{display:flex;background:var(--gray);border-radius:10px;padding:.2rem;margin-bottom:1.35rem}
.atab{flex:1;padding:.52rem;background:transparent;border:none;color:var(--tx3);cursor:pointer;font-family:'Inter',sans-serif;font-size:.84rem;font-weight:500;border-radius:8px;transition:all .15s}
.atab.on{background:#fff;color:var(--g);font-weight:700;box-shadow:0 1px 4px rgba(0,0,0,.1)}
.field{margin-bottom:.9rem}
.field label{display:block;font-size:.7rem;font-weight:700;color:var(--tx2);margin-bottom:.3rem;text-transform:uppercase;letter-spacing:.5px}
.field input{width:100%;padding:.75rem .9rem;background:var(--gray);border:1.5px solid transparent;border-radius:10px;color:var(--tx);font-family:'Inter',sans-serif;font-size:.9rem;outline:none;transition:all .15s}
.field input:focus{background:#fff;border-color:var(--g)}
.btn-lg{width:100%;padding:.85rem;background:var(--g);border:none;border-radius:10px;color:#fff;font-family:'Inter',sans-serif;font-size:.92rem;font-weight:700;cursor:pointer}
.btn-lg:hover{background:var(--gl)}
.btn-lg:disabled{background:var(--gm);color:var(--tx3);cursor:not-allowed}
.aerr{background:#FEF2F2;border:1px solid #FECACA;border-radius:8px;padding:.52rem .85rem;font-size:.77rem;color:var(--red);margin-bottom:.88rem}
.loading{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#1B5E20,#2E7D32);color:white;font-family:'Inter',sans-serif;font-size:1.1rem;font-weight:700;flex-direction:column;gap:1rem}
.spinner{width:40px;height:40px;border:3px solid rgba(255,255,255,.3);border-top-color:white;border-radius:50%;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.topbar{background:#fff;border-bottom:1px solid var(--brd);padding:.7rem .95rem;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:50;box-shadow:0 1px 3px rgba(0,0,0,.05)}
.tb-brand{display:flex;flex-direction:column;line-height:1.1}
.tb-name{font-weight:900;font-size:.88rem;color:var(--g)}
.tb-sub{font-size:.56rem;color:var(--tx3);letter-spacing:2px;text-transform:uppercase}
.tb-right{display:flex;align-items:center;gap:.38rem}
.av{width:30px;height:30px;border-radius:50%;background:var(--g);color:#fff;font-weight:800;font-size:.8rem;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center}
.tag{font-size:.6rem;font-weight:700;padding:.12rem .42rem;border-radius:99px}
.t-sent{background:var(--gbg);color:var(--g)}
.t-wc{background:#FEF3C7;color:#92400E}
.bnav{position:fixed;bottom:0;left:0;right:0;background:#fff;border-top:1px solid var(--brd);display:flex;z-index:100;padding:.18rem 0 .3rem}
.bni{flex:1;display:flex;flex-direction:column;align-items:center;gap:.1rem;padding:.28rem;background:none;border:none;cursor:pointer;font-family:'Inter',sans-serif;color:var(--tx3);font-size:.55rem;font-weight:600}
.bni.on{color:var(--g)}
.bni-ico{font-size:1.15rem;line-height:1}
.stabs{display:flex;gap:.36rem;padding:.62rem .88rem .36rem;overflow-x:auto;scrollbar-width:none;background:#fff;border-bottom:1px solid var(--brd)}
.stabs::-webkit-scrollbar{display:none}
.stab{display:flex;align-items:center;gap:.26rem;padding:.4rem .82rem;border-radius:99px;border:1.5px solid var(--brd);background:#fff;color:var(--tx3);font-family:'Inter',sans-serif;font-size:.77rem;font-weight:600;cursor:pointer;white-space:nowrap;transition:all .15s}
.stab .sn{width:17px;height:17px;border-radius:50%;background:var(--gm);color:var(--tx3);font-size:.6rem;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.stab.on{background:var(--g);border-color:var(--g);color:#fff}
.stab.on .sn{background:rgba(255,255,255,.25);color:#fff}
.gtabs{display:flex;gap:.25rem;padding:.4rem .88rem;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid var(--brd);background:#fff}
.gtabs::-webkit-scrollbar{display:none}
.gtab{width:29px;height:29px;border-radius:7px;background:var(--gray);border:1.5px solid transparent;color:var(--tx3);font-weight:700;font-size:.78rem;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:all .15s;position:relative}
.gtab.on{background:var(--g);color:#fff}
.gtab.done::after{content:'✓';position:absolute;top:-5px;right:-5px;width:12px;height:12px;background:var(--g);color:#fff;border-radius:50%;font-size:.44rem;display:flex;align-items:center;justify-content:center;border:2px solid #F3F4F6}
.pw{padding:.46rem .88rem;background:#fff;border-bottom:1px solid var(--brd)}
.pr{display:flex;justify-content:space-between;font-size:.67rem;color:var(--tx3);margin-bottom:.25rem}
.po{height:5px;background:var(--gm);border-radius:99px;overflow:hidden}
.pi{height:100%;background:var(--g);border-radius:99px;transition:width .4s}
.card{background:#fff;border-radius:13px;box-shadow:var(--sh);margin:0 .88rem .7rem;overflow:hidden}
.card-hdr{padding:.8rem .95rem .4rem;font-size:.98rem;font-weight:800}
.sr{display:grid;grid-template-columns:22px 1fr 35px 29px 29px 37px;align-items:center;gap:.17rem;padding:.43rem .85rem;border-bottom:1px solid var(--brd)}
.sr:last-child{border-bottom:none}
.sr.shdr{background:#FAFAFA;padding:.28rem .85rem}
.sr.shdr span{font-size:.58rem;font-weight:700;color:var(--tx3);text-align:center;letter-spacing:.5px}
.sr.shdr span:nth-child(2){text-align:left}
.srk{font-weight:800;font-size:.85rem;text-align:center}
.stm{display:flex;align-items:center;gap:.27rem;font-size:.79rem;font-weight:600;min-width:0}
.sf{font-size:.86rem;flex-shrink:0}
.snn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sv{text-align:center;font-size:.79rem;color:var(--tx2)}
.sp{text-align:center;font-weight:800;font-size:.85rem;color:var(--g)}
.ql{border-bottom:2px dashed rgba(46,125,50,.27)!important}
.jlbl{padding:.6rem .88rem .18rem;font-size:.61rem;font-weight:700;color:var(--tx3);letter-spacing:1.5px;text-transform:uppercase}
.mc{background:#fff;border-radius:11px;box-shadow:var(--sh);margin:0 .88rem .56rem;overflow:hidden;cursor:pointer;transition:transform .1s}
.mc:active{transform:scale(.98)}
.mc-dt{font-size:.64rem;color:var(--tx3);font-weight:500;text-align:center;padding:.4rem;border-bottom:1px solid var(--brd)}
.mc-b{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:.3rem;padding:.56rem .85rem}
.mc-h{display:flex;align-items:center;justify-content:flex-end;gap:.26rem;font-size:.78rem;font-weight:600;min-width:0}
.mc-a{display:flex;align-items:center;gap:.26rem;font-size:.78rem;font-weight:600;min-width:0}
.mc-tn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mc-sc{display:flex;align-items:center;gap:.19rem;flex-shrink:0}
.sb{width:33px;height:31px;background:var(--gray);border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:.98rem;font-weight:800}
.sb.ok{background:var(--gbg);color:var(--g)}
.sb.wc{background:#FFFBEB;color:#92400E}
.vs-b{background:var(--g);color:#fff;border-radius:5px;font-size:.6rem;font-weight:800;padding:.17rem .3rem}
.mc-pen{font-size:.6rem;color:#92400E;font-weight:700;text-align:center;padding:.18rem .88rem .4rem;background:#FFFBEB;border-top:1px solid #FDE68A}
.mc-wc{font-size:.6rem;color:#92400E;font-weight:700;text-align:center;padding:.12rem .88rem;background:#FFFBEB}
.mo-ov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:200;display:flex;align-items:flex-end;justify-content:center}
.mo{background:#fff;border-radius:20px 20px 0 0;width:100%;max-width:480px;animation:slideUp .22s ease;display:flex;flex-direction:column;max-height:92vh}
.mo-hdr{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:.85rem .95rem .65rem;border-bottom:1px solid var(--brd);flex-shrink:0}
.mo-cancel{background:none;border:none;color:var(--tx3);cursor:pointer;font-family:'Inter',sans-serif;font-size:.84rem;font-weight:500}
.mo-title{font-size:.84rem;font-weight:800;text-align:center}
.mo-save{background:none;border:none;color:var(--g);cursor:pointer;font-family:'Inter',sans-serif;font-size:.84rem;font-weight:800;text-align:right}
.mo-sc{overflow-y:auto;flex:1;-webkit-overflow-scrolling:touch}
.mo-teams{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:.3rem;padding:.78rem 1.05rem .6rem}
.mo-team{display:flex;flex-direction:column;align-items:center;gap:.2rem}
.mo-flag{font-size:1.65rem;line-height:1}
.mo-tn{font-size:.74rem;font-weight:700;text-align:center;line-height:1.2}
.mo-nums{display:flex;align-items:center;gap:.33rem}
.mo-num{width:44px;height:44px;background:var(--gray);border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:1.35rem;font-weight:900}
.mo-num.f{background:var(--gbg);color:var(--g)}
.mo-dash{font-size:1.1rem;font-weight:300;color:var(--tx3)}
.mo-desc{font-size:.66rem;color:var(--tx3);text-align:center;padding:0 .95rem .5rem;line-height:1.4}
.mo-ot{display:flex;gap:.28rem;padding:.07rem .88rem .6rem}
.mo-otab{flex:1;padding:.43rem;border-radius:8px;border:1.5px solid var(--brd);background:#fff;color:var(--tx3);font-family:'Inter',sans-serif;font-size:.68rem;font-weight:700;text-align:center}
.mo-otab.h.on{background:#F0FDF4;border-color:var(--g);color:var(--g)}
.mo-otab.d.on{background:#F3F4F6;border-color:#374151;color:#111}
.mo-otab.a.on{background:#EFF6FF;border-color:#3B82F6;color:#1D4ED8}
.mo-sg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.34rem;padding:0 .85rem .85rem}
.mo-sb{padding:.58rem .36rem;border-radius:9px;border:1.5px solid var(--brd);background:#fff;color:var(--tx2);cursor:pointer;font-family:'Inter',sans-serif;font-size:.8rem;font-weight:600;text-align:center;transition:all .12s}
.mo-sb:hover{border-color:var(--g)}
.mo-sb.on{background:var(--g);border-color:var(--g);color:#fff;font-weight:800}
.mo-sb.hc{background:#F0FDF4}
.mo-sb.ac{background:#EFF6FF}
.pw-sec{border-top:2px solid #FDE68A;background:#FFFBEB;padding:.7rem .88rem .92rem;flex-shrink:0}
.pw-t{font-size:.74rem;font-weight:800;color:#92400E;margin-bottom:.52rem}
.pw-btns{display:flex;gap:.42rem}
.pw-btn{flex:1;display:flex;align-items:center;justify-content:center;gap:.28rem;padding:.6rem .42rem;border-radius:10px;border:2px solid var(--gm);background:#fff;color:var(--tx2);cursor:pointer;font-family:'Inter',sans-serif;font-size:.78rem;font-weight:700;transition:all .15s;-webkit-tap-highlight-color:transparent}
.pw-btn:active{transform:scale(.97)}
.pw-btn.on{background:#FEF3C7;border-color:var(--gold);color:#92400E}
.rtabs{display:flex;gap:.3rem;padding:.55rem .88rem;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid var(--brd);background:#fff}
.rtabs::-webkit-scrollbar{display:none}
.rtab{display:flex;align-items:center;gap:.23rem;padding:.38rem .75rem;border-radius:99px;border:1.5px solid var(--brd);background:var(--gray);color:var(--tx3);font-family:'Inter',sans-serif;font-size:.72rem;font-weight:700;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:all .15s}
.rtab.on{background:var(--g);border-color:var(--g);color:#fff}
.em{background:#fff;border-radius:11px;box-shadow:var(--sh);margin:0 .88rem .56rem;overflow:hidden;cursor:pointer;transition:transform .1s}
.em:active{transform:scale(.98)}
.em-lbl{font-size:.58rem;font-weight:700;color:var(--tx3);letter-spacing:1px;padding:.48rem .88rem .24rem;border-bottom:1px solid var(--brd);text-transform:uppercase;display:flex;justify-content:space-between;align-items:flex-start}
.em-dt{font-size:.62rem;color:var(--tx3);font-weight:500}
.em-body{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:.3rem;padding:.56rem .88rem}
.em-team{display:flex;align-items:center;gap:.26rem;font-size:.78rem;font-weight:700;min-width:0}
.em-team.r{flex-direction:row-reverse}
.em-tn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.em-pen{font-size:.6rem;color:#92400E;font-weight:700;text-align:center;padding:.17rem .88rem .4rem;background:#FFFBEB;border-top:1px solid #FDE68A}
.rnd-hdr{padding:.8rem .88rem .26rem;font-size:.98rem;font-weight:900}
.rnd-desc{padding:0 .88rem .58rem;font-size:.73rem;color:var(--tx3);line-height:1.4}
.info-note{background:var(--gbg);border-left:3px solid var(--g);padding:.4rem .7rem;margin:.2rem .88rem .56rem;border-radius:0 8px 8px 0;font-size:.7rem;color:var(--tx2);line-height:1.4}
.champ{background:linear-gradient(135deg,#1B5E20,#2E7D32);border-radius:13px;margin:.36rem .88rem .85rem;padding:1.2rem;text-align:center;color:#fff}
.champ h3{font-size:.93rem;font-weight:800;margin-bottom:.18rem}
.champ p{font-size:.7rem;opacity:.8;margin-bottom:.8rem}
.champ-sel{width:100%;padding:.63rem;background:rgba(255,255,255,.15);border:1.5px solid rgba(255,255,255,.3);border-radius:9px;color:#fff;font-family:'Inter',sans-serif;font-size:.84rem;font-weight:600;outline:none;appearance:none;cursor:pointer}
.champ-sel option{background:#1B5E20}
.champ-show{display:flex;align-items:center;justify-content:center;gap:.4rem;margin-top:.6rem;font-size:.9rem;font-weight:800}
.psec{padding:.36rem .88rem 0}
.psec-t{font-size:.62rem;font-weight:700;color:var(--tx3);letter-spacing:1.5px;text-transform:uppercase;margin:.85rem 0 .46rem}
.pcard{background:#fff;border-radius:11px;box-shadow:var(--sh);margin-bottom:.46rem;padding:.76rem .88rem;display:flex;align-items:flex-start;gap:.56rem}
.pico{font-size:1.2rem;flex-shrink:0;margin-top:.1rem}
.pinfo{flex:1;min-width:0}
.plbl{font-size:.78rem;font-weight:700;display:flex;justify-content:space-between;align-items:center}
.ppts{font-size:.66rem;color:var(--g);font-weight:600}
.psel{width:100%;padding:.4rem .6rem;background:var(--gray);border:1.5px solid transparent;border-radius:8px;color:var(--tx);font-family:'Inter',sans-serif;font-size:.79rem;font-weight:500;outline:none;appearance:none;cursor:pointer;margin-top:.3rem}
.psel:focus{border-color:var(--g);background:#fff}
.psel option{background:#fff}
.pval{font-size:.76rem;font-weight:700;margin-top:.25rem}
.wc-banner{background:#FFFBEB;border:1.5px solid #FDE68A;border-radius:12px;margin:.48rem .88rem .68rem;padding:.88rem .95rem}
.wc-t{font-size:.86rem;font-weight:800;color:#92400E;margin-bottom:.28rem}
.wc-d{font-size:.73rem;color:#92400E;margin-bottom:.65rem;line-height:1.4}
.wc-dots{display:flex;gap:.38rem;margin-bottom:.65rem;align-items:center}
.wc-dot{width:26px;height:26px;border-radius:50%;border:2px solid #F59E0B;display:flex;align-items:center;justify-content:center;font-size:.78rem}
.wc-dot.used{background:#F59E0B}
.tut-ov{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:300;display:flex;align-items:flex-end;justify-content:center}
.tut{background:#fff;border-radius:20px 20px 0 0;width:100%;max-width:480px;padding:1.8rem 1.4rem 2.3rem;animation:slideUp .25s ease}
.tut h2{font-size:1.15rem;font-weight:900;margin-bottom:.35rem;text-align:center}
.tut-sub{font-size:.79rem;color:var(--tx3);text-align:center;margin-bottom:1.4rem}
.tut-step{display:flex;align-items:flex-start;gap:.7rem;margin-bottom:1rem}
.tut-num{width:30px;height:30px;border-radius:50%;background:var(--g);color:#fff;font-weight:800;font-size:.85rem;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.tut-step h4{font-size:.85rem;font-weight:700;margin-bottom:.18rem}
.tut-step p{font-size:.76rem;color:var(--tx3);line-height:1.38}
.tut-pts{background:var(--gbg);border-radius:10px;padding:.66rem .88rem;margin-bottom:1.15rem}
.tut-pts p{font-size:.73rem;color:var(--tx2);margin-bottom:.18rem}
.tut-pts strong{color:var(--g)}
.cd{background:linear-gradient(135deg,#1B5E20,#2E7D32);border-radius:12px;margin:.48rem .88rem .68rem;padding:.85rem .95rem;display:flex;align-items:center;justify-content:space-between}
.cd-lbl{font-size:.68rem;font-weight:700;color:rgba(255,255,255,.7);letter-spacing:1px;text-transform:uppercase}
.cd-nums{display:flex;gap:.45rem}
.cd-u{text-align:center}
.cd-v{font-size:1.35rem;font-weight:900;color:#fff;line-height:1}
.cd-ul{font-size:.55rem;color:rgba(255,255,255,.6);letter-spacing:.5px}
.cd-exp{font-size:.76rem;color:rgba(255,255,255,.8);font-weight:600}
.rk-top{background:#fff;border:2px solid var(--g);border-radius:15px;margin:.7rem .88rem .56rem;padding:1.2rem;text-align:center;box-shadow:var(--sh)}
.rk-av-lg{width:53px;height:53px;border-radius:50%;background:var(--g);color:#fff;font-weight:900;font-size:1.3rem;display:flex;align-items:center;justify-content:center;margin:0 auto .36rem}
.rk-top-name{font-size:.9rem;font-weight:800}
.rk-top-pts{font-size:1.8rem;font-weight:900;color:var(--g);line-height:1.1}
.rk-top-sub{font-size:.63rem;color:var(--tx3);letter-spacing:1px;font-weight:700;margin-bottom:.26rem}
.rk-mini{font-size:.7rem;color:var(--tx3);margin-top:.18rem}
.rk-row{background:#fff;border-radius:11px;box-shadow:var(--sh);margin:0 .88rem .4rem;padding:.6rem .88rem;display:flex;align-items:center;gap:.5rem}
.rk-pos{font-size:.72rem;font-weight:800;color:var(--tx3);width:19px;text-align:center;flex-shrink:0}
.rk-av{width:31px;height:31px;border-radius:50%;background:var(--g);color:#fff;font-weight:800;font-size:.8rem;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.rk-name{font-size:.8rem;font-weight:700}
.you{background:var(--g);color:#fff;font-size:.53rem;font-weight:700;padding:.06rem .3rem;border-radius:99px;margin-left:.2rem}
.rk-stats{text-align:right;margin-left:auto}
.rk-ptv{font-size:.86rem;font-weight:900;color:var(--g)}
.rk-ptc{font-size:.63rem;color:var(--tx3)}
.home{padding:.92rem .88rem}
.home-hi{font-size:1.27rem;font-weight:900;margin-bottom:.15rem}
.home-sub{font-size:.78rem;color:var(--tx3);margin-bottom:1.15rem}
.home-sec{font-size:.63rem;font-weight:700;color:var(--tx3);letter-spacing:1.2px;text-transform:uppercase;margin-bottom:.48rem}
.porra-card{background:#fff;border-radius:13px;box-shadow:var(--sh);padding:.88rem}
.porra-top{display:flex;align-items:center;gap:.56rem;margin-bottom:.6rem}
.porra-ico{width:37px;height:37px;border-radius:9px;background:var(--g);color:#fff;font-weight:900;font-size:.92rem;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.porra-name{font-size:.86rem;font-weight:800}
.porra-meta{font-size:.67rem;color:var(--tx3)}
.porra-priv{font-size:.58rem;font-weight:700;padding:.1rem .38rem;border-radius:99px;background:#FEE2E2;color:var(--red);margin-left:auto;white-space:nowrap}
.btn-gf{width:100%;padding:.66rem;background:var(--g);border:none;border-radius:9px;color:#fff;font-family:'Inter',sans-serif;font-size:.84rem;font-weight:700;cursor:pointer}
.sub-page{padding:1.1rem .88rem;text-align:center}
.sub-card{background:#fff;border-radius:15px;box-shadow:var(--sh);padding:1.65rem 1.25rem}
.sub-pct{font-size:2.9rem;font-weight:900;color:var(--g)}
.sub-lbl{font-size:.77rem;color:var(--tx3);margin-bottom:1.18rem}
.sent-badge{display:inline-flex;align-items:center;gap:.36rem;background:#F0FDF4;border:1.5px solid var(--g);border-radius:99px;padding:.46rem 1.1rem;color:var(--g);font-weight:700;font-size:.84rem;margin-top:.4rem}
.sent-banner{background:#F0FDF4;border-bottom:1px solid #A7F3D0;padding:.46rem .88rem;font-size:.74rem;color:var(--g);font-weight:600}
.adm-page{padding:.88rem}
.adm-sec{background:#fff;border-radius:13px;box-shadow:var(--sh);margin-bottom:.75rem;overflow:hidden}
.adm-sh{padding:.72rem .95rem;font-size:.8rem;font-weight:800;background:#FFFBEB;border-bottom:1px solid #FDE68A;display:flex;justify-content:space-between;align-items:center}
.adm-m{display:grid;grid-template-columns:1fr 34px 13px 34px 1fr;align-items:center;gap:.28rem;padding:.47rem .88rem;border-bottom:1px solid var(--brd)}
.adm-m:last-child{border-bottom:none}
.adm-tn{font-size:.74rem;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.adm-th{text-align:right}
.adm-inp{width:34px;height:31px;background:var(--gray);border:1.5px solid transparent;border-radius:7px;text-align:center;font-family:'Inter',sans-serif;font-size:.92rem;font-weight:800;color:var(--tx);outline:none;-moz-appearance:textfield}
.adm-inp::-webkit-outer-spin-button,.adm-inp::-webkit-inner-spin-button{-webkit-appearance:none}
.adm-inp:focus{border-color:var(--g);background:#fff}
.adm-dash{text-align:center;color:var(--tx3);font-size:.78rem}
.adm-sel{width:100%;padding:.4rem .58rem;background:var(--gray);border:1.5px solid transparent;border-radius:8px;color:var(--tx);font-family:'Inter',sans-serif;font-size:.76rem;outline:none;appearance:none;cursor:pointer;margin-top:.28rem}
.adm-sel:focus{border-color:var(--g);background:#fff}
.adm-sel option{background:#fff}
.adm-aw{display:flex;align-items:center;gap:.58rem;padding:.47rem .88rem;border-bottom:1px solid var(--brd)}
.adm-aw:last-child{border-bottom:none}
.adm-al{font-size:.74rem;font-weight:600;flex:1}
.btn-adm-save{width:100%;padding:.76rem;background:var(--g);border:none;border-radius:10px;color:#fff;font-family:'Inter',sans-serif;font-size:.88rem;font-weight:700;cursor:pointer;margin-top:.48rem}
.adm-cb{padding:.38rem .68rem;background:var(--g);border:none;border-radius:7px;color:#fff;font-family:'Inter',sans-serif;font-size:.7rem;font-weight:700;cursor:pointer}
.adm-cb.done{background:var(--gold)}
.rv-sec{margin:0 .88rem .68rem}
.rv-t{font-size:.7rem;font-weight:700;color:var(--tx3);letter-spacing:1.2px;text-transform:uppercase;margin:.86rem 0 .48rem}
.rv-row{display:flex;justify-content:space-between;align-items:center;padding:.43rem .78rem;background:#fff;border-radius:9px;box-shadow:var(--sh);margin-bottom:.3rem;font-size:.78rem}
.rv-k{color:var(--tx3);font-weight:500}
.rv-v{font-weight:700;color:var(--tx)}
.rv-v.ok{color:var(--g)}
.rv-v.mis{color:var(--tx3);font-style:italic}
.toast{position:fixed;bottom:72px;left:50%;transform:translateX(-50%);background:#1B5E20;color:#fff;padding:.46rem .98rem;border-radius:99px;font-size:.74rem;font-weight:600;z-index:999;animation:fadeUp .18s ease;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.18)}
@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
@keyframes fadeUp{from{opacity:0;transform:translateX(-50%) translateY(6px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
`;

// ─── SEARCH FIELD ─────────────────────────────────────────────────────────────
function SearchField({
  fieldKey,
  label,
  pts,
  icon,
  list,
  value,
  onChange,
  locked,
}) {
  const [q, setQ] = useState(value || "");
  const [open, setOpen] = useState(false);
  const [otro, setOtro] = useState(false);
  const [otroVal, setOtroVal] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    if (value) {
      if (list.includes(value)) {
        setQ(value);
        setOtro(false);
      } else {
        setOtroVal(value);
        setOtro(true);
        setQ("");
      }
    }
  }, [value]);

  useEffect(() => {
    function h(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const filtered =
    q.length > 0
      ? list
          .filter((n) => n.toLowerCase().includes(q.toLowerCase()))
          .slice(0, 8)
      : list.slice(0, 10);

  function pick(name) {
    setQ(name);
    setOpen(false);
    setOtro(false);
    onChange(fieldKey, name);
  }
  function clear() {
    setQ("");
    setOtroVal("");
    setOtro(false);
    setOpen(false);
    onChange(fieldKey, null);
  }
  function activateOtro() {
    setOtro(true);
    setOpen(false);
    setQ("");
  }
  function backToList() {
    setOtro(false);
    setOtroVal("");
    setQ("");
    onChange(fieldKey, null);
  }

  if (locked)
    return (
      <div className="pcard">
        <span className="pico">{icon}</span>
        <div className="pinfo">
          <div className="plbl">
            <span>{label}</span>
            <span className="ppts">{pts}</span>
          </div>
          <div
            style={{ marginTop: ".35rem", fontSize: ".82rem", fontWeight: 600 }}
          >
            {value || (
              <span
                style={{
                  color: "var(--tx3)",
                  fontStyle: "italic",
                  fontWeight: 400,
                }}
              >
                Sin elegir
              </span>
            )}
          </div>
        </div>
      </div>
    );

  return (
    <div
      className="pcard"
      ref={ref}
      style={{ flexDirection: "column", gap: 0 }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: ".56rem",
          width: "100%",
        }}
      >
        <span className="pico" style={{ marginTop: ".1rem" }}>
          {icon}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="plbl">
            <span>{label}</span>
            <span className="ppts">{pts}</span>
          </div>
          {!otro ? (
            <div style={{ marginTop: ".32rem", position: "relative" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "var(--gray)",
                  border: "1.5px solid " + (open ? "var(--g)" : "transparent"),
                  borderRadius: 8,
                }}
              >
                <span
                  style={{
                    padding: "0 .4rem",
                    fontSize: ".9rem",
                    opacity: 0.5,
                  }}
                >
                  🔍
                </span>
                <input
                  type="text"
                  placeholder="Escribe para buscar..."
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setOpen(true);
                  }}
                  onFocus={() => setOpen(true)}
                  onBlur={() => setTimeout(() => setOpen(false), 180)}
                  style={{
                    flex: 1,
                    padding: ".42rem .2rem .42rem 0",
                    background: "transparent",
                    border: "none",
                    fontFamily: "'Inter',sans-serif",
                    fontSize: ".8rem",
                    color: "var(--tx)",
                    outline: "none",
                    minWidth: 0,
                  }}
                />
                {(q || value) && (
                  <button
                    onMouseDown={clear}
                    style={{
                      padding: "0 .5rem",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--tx3)",
                      fontSize: ".95rem",
                      lineHeight: 1,
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
              {open && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 2px)",
                    left: 0,
                    right: 0,
                    background: "white",
                    border: "1.5px solid var(--g)",
                    borderRadius: 10,
                    boxShadow: "0 8px 28px rgba(0,0,0,.15)",
                    zIndex: 999,
                    overflow: "hidden",
                  }}
                >
                  {filtered.length === 0 && (
                    <div
                      style={{
                        padding: ".6rem .8rem",
                        fontSize: ".78rem",
                        color: "var(--tx3)",
                      }}
                    >
                      Sin resultados para "{q}"
                    </div>
                  )}
                  {filtered.map((n) => (
                    <div
                      key={n}
                      onMouseDown={() => pick(n)}
                      style={{
                        padding: ".52rem .8rem",
                        fontSize: ".82rem",
                        fontWeight: 500,
                        cursor: "pointer",
                        borderBottom: "1px solid #F3F4F6",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#F0FDF4")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "white")
                      }
                    >
                      {n}
                    </div>
                  ))}
                  <div
                    onMouseDown={activateOtro}
                    style={{
                      padding: ".52rem .8rem",
                      fontSize: ".8rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      color: "var(--g)",
                      borderTop: "2px solid var(--gm)",
                      background: "var(--gbg)",
                      display: "flex",
                      alignItems: "center",
                      gap: ".4rem",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#C8E6C9")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "var(--gbg)")
                    }
                  >
                    <span>✏️</span> Escribir nombre (no está en la lista)
                  </div>
                </div>
              )}
              {value && list.includes(value) && !open && (
                <div
                  style={{
                    marginTop: ".28rem",
                    fontSize: ".8rem",
                    fontWeight: 700,
                    color: "var(--g)",
                  }}
                >
                  ✅ {value}
                </div>
              )}
            </div>
          ) : (
            <div style={{ marginTop: ".32rem" }}>
              <div
                style={{
                  fontSize: ".72rem",
                  color: "var(--g)",
                  fontWeight: 600,
                  marginBottom: ".25rem",
                }}
              >
                ✏️ Escribe el nombre del jugador
              </div>
              <input
                type="text"
                placeholder="Nombre completo..."
                value={otroVal}
                autoFocus
                onChange={(e) => {
                  setOtroVal(e.target.value);
                  onChange(fieldKey, e.target.value || null);
                }}
                style={{
                  width: "100%",
                  padding: ".42rem .62rem",
                  background: "white",
                  border: "1.5px solid var(--g)",
                  borderRadius: 8,
                  fontFamily: "'Inter',sans-serif",
                  fontSize: ".8rem",
                  color: "var(--tx)",
                  outline: "none",
                }}
              />
              <button
                onClick={backToList}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--tx3)",
                  fontSize: ".72rem",
                  cursor: "pointer",
                  marginTop: ".2rem",
                  padding: 0,
                  fontFamily: "'Inter',sans-serif",
                }}
              >
                ← Volver a la lista
              </button>
              {otroVal.length > 1 && (
                <div
                  style={{
                    marginTop: ".25rem",
                    fontSize: ".8rem",
                    fontWeight: 700,
                    color: "var(--g)",
                  }}
                >
                  ✅ {otroVal}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── SCORE MODAL ─────────────────────────────────────────────────────────────
function ScoreModal({
  homeTeam,
  awayTeam,
  title,
  value,
  isKO,
  isWC,
  onSave,
  onClose,
}) {
  const init = value || { scoreH: "", scoreA: "", penWinner: null };
  const [h, setH] = useState(init.scoreH === "" ? "" : Number(init.scoreH));
  const [a, setA] = useState(init.scoreA === "" ? "" : Number(init.scoreA));
  const [pen, setPen] = useState(init.penWinner || null);
  const has = h !== "" && a !== "";
  const isDraw = has && h === a;
  const out = !has ? "?" : h > a ? "h" : h < a ? "a" : "d";
  function pick(sh, sa) {
    setH(sh);
    setA(sa);
    if (sh !== sa) setPen(null);
  }
  function save() {
    onSave({
      scoreH: h === "" ? "" : h,
      scoreA: a === "" ? "" : a,
      penWinner: isDraw ? pen : null,
    });
    onClose();
  }
  return (
    <div
      className="mo-ov"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mo" onClick={(e) => e.stopPropagation()}>
        <div className="mo-hdr">
          <button className="mo-cancel" onClick={onClose}>
            Cancelar
          </button>
          <span className="mo-title">
            {title}
            {isWC ? " 🃏" : ""}
          </span>
          <button className="mo-save" onClick={save}>
            Guardar ✓
          </button>
        </div>
        <div className="mo-sc">
          <div className="mo-teams">
            <div className="mo-team">
              <span className="mo-flag">{F(homeTeam)}</span>
              <span className="mo-tn">{homeTeam}</span>
            </div>
            <div className="mo-nums">
              <div className={`mo-num ${has ? "f" : ""}`}>
                {h === "" ? "·" : h}
              </div>
              <span className="mo-dash">-</span>
              <div className={`mo-num ${has ? "f" : ""}`}>
                {a === "" ? "·" : a}
              </div>
            </div>
            <div className="mo-team">
              <span className="mo-flag">{F(awayTeam)}</span>
              <span className="mo-tn">{awayTeam}</span>
            </div>
          </div>
          {isWC && (
            <div
              className="mo-desc"
              style={{
                color: "#92400E",
                background: "#FFFBEB",
                padding: ".38rem .95rem .48rem",
                margin: "0 0 .28rem",
              }}
            >
              🃏 Comodín activo — puntúa al 25%
            </div>
          )}
          {isKO && (
            <div className="mo-desc">
              ⏱️ Resultado a 120 min. Si hay empate, elige quién pasa en
              penaltis.
            </div>
          )}
          <div className="mo-ot">
            <div className={`mo-otab h ${out === "h" ? "on" : ""}`}>
              🏠 LOCAL
            </div>
            <div className={`mo-otab d ${out === "d" ? "on" : ""}`}>
              🤝 EMPATE
            </div>
            <div className={`mo-otab a ${out === "a" ? "on" : ""}`}>
              ✈️ VISIT.
            </div>
          </div>
          <div className="mo-sg">
            {SCORE_H.map((s, i) => (
              <button
                key={`h${i}`}
                className={`mo-sb hc ${h === s.h && a === s.a ? "on" : ""}`}
                onClick={() => pick(s.h, s.a)}
              >
                {s.h}-{s.a}
              </button>
            ))}
            {SCORE_D.map((s, i) => (
              <button
                key={`d${i}`}
                className={`mo-sb ${h === s.h && a === s.a ? "on" : ""}`}
                onClick={() => pick(s.h, s.a)}
              >
                {s.h}-{s.a}
              </button>
            ))}
            {SCORE_A.map((s, i) => (
              <button
                key={`a${i}`}
                className={`mo-sb ac ${h === s.h && a === s.a ? "on" : ""}`}
                onClick={() => pick(s.h, s.a)}
              >
                {s.h}-{s.a}
              </button>
            ))}
          </div>
        </div>
        {isKO && isDraw && (
          <div className="pw-sec">
            <div className="pw-t">🟡 Empate — ¿Quién pasa en penaltis?</div>
            <div className="pw-btns">
              <button
                className={`pw-btn ${pen === homeTeam ? "on" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setPen(homeTeam);
                }}
              >
                <span style={{ fontSize: "1.1rem" }}>{F(homeTeam)}</span>
                <span>{homeTeam}</span>
              </button>
              <button
                className={`pw-btn ${pen === awayTeam ? "on" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setPen(awayTeam);
                }}
              >
                <span style={{ fontSize: "1.1rem" }}>{F(awayTeam)}</span>
                <span>{awayTeam}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── TUTORIAL ─────────────────────────────────────────────────────────────────
function Tutorial({ onClose }) {
  return (
    <div className="tut-ov">
      <div className="tut">
        <h2>🏆 Bienvenido a MISTER SPSP</h2>
        <div className="tut-sub">¿Cómo funciona la quiniela?</div>
        <div className="tut-step">
          <div className="tut-num">1</div>
          <div>
            <h4>⚽ Predice los 72 partidos de grupos</h4>
            <p>
              Toca cada partido para elegir el marcador. La tabla se actualiza
              sola.
            </p>
          </div>
        </div>
        <div className="tut-step">
          <div className="tut-num">2</div>
          <div>
            <h4>⚔️ Rellena las eliminatorias</h4>
            <p>Desde dieciseisavos hasta la final, con prórroga y penaltis.</p>
          </div>
        </div>
        <div className="tut-step">
          <div className="tut-num">3</div>
          <div>
            <h4>🌟 Elige los premios individuales</h4>
            <p>Goleadores, MVP, portero, tarjetas y más.</p>
          </div>
        </div>
        <div className="tut-step">
          <div className="tut-num">4</div>
          <div>
            <h4>🚀 Envía antes del 11 Jun 19:00h</h4>
            <p>
              Una vez enviado queda bloqueado. Después puedes usar comodines.
            </p>
          </div>
        </div>
        <div className="tut-pts">
          <p>
            🎯 <strong>Marcador exacto</strong> = 4 pts · ✅{" "}
            <strong>Solo ganador/empate</strong> = 2 pts
          </p>
          <p>
            🏅 <strong>Eliminatorias</strong>: 2→4→7→11→16 pts por
            equipo/partido
          </p>
          <p>
            🃏 <strong>Comodín tras grupos</strong> = 25% de los puntos normales
          </p>
        </div>
        <button className="btn-lg" onClick={onClose}>
          ¡Entendido, a jugar! ⚽
        </button>
      </div>
    </div>
  );
}

// ─── COUNTDOWN ────────────────────────────────────────────────────────────────
function Countdown() {
  const [cd, setCd] = useState(getCountdown());
  useEffect(() => {
    const t = setInterval(() => setCd(getCountdown()), 60000);
    return () => clearInterval(t);
  }, []);
  if (!cd)
    return (
      <div className="cd">
        <span className="cd-exp">⏰ Fase de predicciones cerrada</span>
      </div>
    );
  return (
    <div className="cd">
      <div>
        <div className="cd-lbl">⏰ Cierra en</div>
      </div>
      <div className="cd-nums">
        {[
          { v: cd.d, l: "DÍAS" },
          { v: cd.h, l: "HORAS" },
          { v: cd.m, l: "MIN" },
        ].map((u) => (
          <div key={u.l} className="cd-u">
            <div className="cd-v">{String(u.v).padStart(2, "0")}</div>
            <div className="cd-ul">{u.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── GRUPOS ───────────────────────────────────────────────────────────────────
function GruposPage({ p, onChange, locked, realData }) {
  const [g, setG] = useState("A");
  const [modal, setModal] = useState(null);
  const pct = calcPct(p);
  const gpComplete = realData?.groupPhaseComplete || false;
  function isDone(grp) {
    return GROUP_MATCHES.filter((m) => m.group === grp).every((m) => {
      const i = GROUP_MATCHES.indexOf(m);
      return p.groupMatches[i]?.home !== "" && p.groupMatches[i]?.away !== "";
    });
  }
  const st = calcStandings(g, p.groupMatches);
  const gm = GROUP_MATCHES.map((m, i) => ({ ...m, idx: i })).filter(
    (m) => m.group === g
  );
  const byMd = {};
  gm.forEach((m) => {
    (byMd[m.md] || (byMd[m.md] = [])).push(m);
  });
  function isWc(idx) {
    return p.wildcardGroupMatches?.[idx] === true;
  }
  const wcLeft = MAX_WILDCARDS - (p.wildcardCount || 0);
  return (
    <div>
      <div className="pw">
        <div className="pr">
          <span>📊 Progreso</span>
          <span style={{ fontWeight: 700, color: "var(--g)" }}>{pct}%</span>
        </div>
        <div className="po">
          <div className="pi" style={{ width: `${pct}%` }} />
        </div>
      </div>
      {gpComplete && locked && wcLeft > 0 && (
        <div className="wc-banner">
          <div className="wc-t">🃏 Comodines de reenganche</div>
          <div className="wc-d">
            La fase de grupos terminó. Tienes {wcLeft} comodín
            {wcLeft !== 1 ? "es" : ""} para cambiar predicciones que fallaste
            (valen el 25%).
          </div>
          <div className="wc-dots">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`wc-dot ${
                  i < (p.wildcardCount || 0) ? "used" : "avail"
                }`}
              >
                {i < (p.wildcardCount || 0) ? "🃏" : "○"}
              </div>
            ))}
            <span
              style={{
                fontSize: ".73rem",
                color: "#92400E",
                marginLeft: ".38rem",
              }}
            >
              {p.wildcardCount || 0}/{MAX_WILDCARDS} usados
            </span>
          </div>
        </div>
      )}
      <div className="gtabs">
        {Object.keys(GROUPS).map((k) => (
          <button
            key={k}
            className={`gtab ${g === k ? "on" : ""} ${isDone(k) ? "done" : ""}`}
            onClick={() => setG(k)}
          >
            {k}
          </button>
        ))}
      </div>
      <div style={{ height: ".58rem" }} />
      <div className="card">
        <div className="card-hdr">
          📋 Grupo {g} —{" "}
          {GROUPS[g].map((t) => `${F(t)} ${t.split(" ")[0]}`).join(" · ")}
        </div>
        <div className="sr shdr">
          <span>#</span>
          <span>Selección</span>
          <span>PTS</span>
          <span>GF</span>
          <span>GC</span>
          <span>DG</span>
        </div>
        {st.map((s, i) => (
          <div key={s.team} className={`sr ${i === 1 ? "ql" : ""}`}>
            <span className="srk">{i + 1}</span>
            <div className="stm">
              <span className="sf">{F(s.team)}</span>
              <span className="snn">{s.team}</span>
            </div>
            <span className="sp">{s.pts}</span>
            <span className="sv">{s.gf}</span>
            <span className="sv">{s.ga}</span>
            <span
              className="sv"
              style={{
                color:
                  s.gd > 0
                    ? "var(--g)"
                    : s.gd < 0
                    ? "var(--red)"
                    : "var(--tx3)",
              }}
            >
              {s.gd > 0 ? `+${s.gd}` : s.gd}
            </span>
          </div>
        ))}
      </div>
      {[1, 2, 3].map((jd) => {
        const ms = byMd[jd] || [];
        if (!ms.length) return null;
        return (
          <div key={jd}>
            <div className="jlbl">⚽ Jornada {jd}</div>
            {ms.map((m) => {
              const hv = p.groupMatches[m.idx]?.home,
                av = p.groupMatches[m.idx]?.away;
              const ok =
                hv !== "" && hv !== undefined && av !== "" && av !== undefined;
              const wc = isWc(m.idx);
              const canEdit = !locked || (gpComplete && wcLeft > 0);
              return (
                <div
                  key={m.idx}
                  className="mc"
                  onClick={() => canEdit && setModal(m)}
                >
                  <div className="mc-dt">📅 {fmtDate(m.date)}</div>
                  <div className="mc-b">
                    <div className="mc-h">
                      <span className="mc-tn">{m.home}</span>
                      <span style={{ fontSize: ".92rem" }}>{F(m.home)}</span>
                    </div>
                    <div className="mc-sc">
                      <div className={`sb ${ok ? (wc ? "wc" : "ok") : ""}`}>
                        {ok ? hv : "·"}
                      </div>
                      <div className="vs-b">VS</div>
                      <div className={`sb ${ok ? (wc ? "wc" : "ok") : ""}`}>
                        {ok ? av : "·"}
                      </div>
                    </div>
                    <div className="mc-a">
                      <span style={{ fontSize: ".92rem" }}>{F(m.away)}</span>
                      <span className="mc-tn">{m.away}</span>
                    </div>
                  </div>
                  {wc && (
                    <div className="mc-wc">🃏 Comodín activo — 25% pts</div>
                  )}
                </div>
              );
            })}
          </div>
        );
      })}
      {modal && (
        <ScoreModal
          homeTeam={modal.home}
          awayTeam={modal.away}
          title={`⚽ J${modal.md} · Gr.${modal.group}`}
          value={p.groupMatches[modal.idx]}
          isKO={false}
          isWC={gpComplete && locked}
          onSave={(v) => {
            const newGM = {
              ...p.groupMatches,
              [modal.idx]: { home: v.scoreH, away: v.scoreA },
            };
            if (gpComplete && locked) {
              onChange("wildcardGroupMatches", {
                ...p.wildcardGroupMatches,
                [modal.idx]: true,
              });
              onChange("wildcardCount", (p.wildcardCount || 0) + 1);
            }
            onChange("groupMatches", newGM);
          }}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

// ─── ELIMINATORIAS ────────────────────────────────────────────────────────────
function EliminPage({ p, onChange, locked }) {
  const [round, setRound] = useState("r16");
  const qualified = getQualified(p.groupMatches);
  const r16Pairs = buildR16Pairs(qualified);
  const RDEFS = [
    {
      key: "r16",
      lbl: "1/16",
      icon: "⚔️",
      arr: "r16Matches",
      cnt: 16,
      pts: 2,
      title: "Dieciseisavos de Final",
    },
    {
      key: "qf",
      lbl: "Octavos",
      icon: "⚔️",
      arr: "qfMatches",
      cnt: 8,
      pts: 4,
      title: "Octavos de Final",
    },
    {
      key: "sf",
      lbl: "Cuartos",
      icon: "⚔️",
      arr: "sfMatches",
      cnt: 4,
      pts: 7,
      title: "Cuartos de Final",
    },
    {
      key: "semi",
      lbl: "Semis",
      icon: "🥊",
      arr: "semiMatches",
      cnt: 2,
      pts: 11,
      title: "Semifinales",
    },
    {
      key: "final",
      lbl: "Final",
      icon: "🏆",
      arr: "finalMatch",
      cnt: 1,
      pts: 16,
      title: "Gran Final",
    },
  ];
  function getPairs(k) {
    if (k === "r16") return r16Pairs;
    return Array.from({ length: 16 }).map((_, i) => ({
      home: "Por determinar",
      away: "Por determinar",
      label: `P${i + 1}`,
    }));
  }

  function RoundView({ def }) {
    const [modal, setModal] = useState(null);
    const pairs = getPairs(def.key);
    const isArr = def.arr !== "finalMatch";
    const matches = isArr
      ? (p[def.arr] || []).slice(0, def.cnt)
      : [p.finalMatch];
    const dates = ELIM_DATES[def.key] || [];
    function save(i, v) {
      if (!isArr) {
        onChange("finalMatch", v);
        return;
      }
      const arr = [...(p[def.arr] || [])];
      arr[i] = v;
      onChange(def.arr, arr);
    }
    return (
      <div>
        <div className="rnd-hdr">
          {def.icon} {def.title}
        </div>
        <div className="rnd-desc">
          ⏱️ Resultado a 120 min. Si hay empate, elige quién pasa.{" "}
          <strong style={{ color: "var(--g)" }}>+{def.pts} pts</strong> por
          equipo/resultado acertado.
        </div>
        {matches.map((m, i) => {
          const pair = pairs[i] || {
            home: "Por determinar",
            away: "Por determinar",
          };
          const ok =
            m?.scoreH !== "" &&
            m?.scoreH !== undefined &&
            m?.scoreA !== "" &&
            m?.scoreA !== undefined;
          const isDraw = ok && Number(m.scoreH) === Number(m.scoreA);
          const dt = pair.date
            ? fmtDate(pair.date)
            : dates[i]
            ? fmtDate(dates[i])
            : "";
          const isBest3 = pair.isBest3 || false;
          return (
            <div key={i} className="em" onClick={() => !locked && setModal(i)}>
              <div className="em-lbl">
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: ".1rem",
                  }}
                >
                  <span>
                    PARTIDO {i + 1} · {pair.label || ""}
                  </span>
                  {isBest3 && (
                    <span
                      style={{
                        fontSize: ".58rem",
                        color: "var(--gold)",
                        fontWeight: 600,
                      }}
                    >
                      ⭐ Cruce se decide el 27 Jun
                    </span>
                  )}
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: ".45rem",
                    flexShrink: 0,
                  }}
                >
                  {dt && <span className="em-dt">📅 {dt}</span>}
                  <span style={{ color: "var(--g)", fontWeight: 700 }}>
                    +{def.pts} pts
                  </span>
                </div>
              </div>
              <div className="em-body">
                <div className="em-team">
                  <span style={{ fontSize: ".9rem", flexShrink: 0 }}>
                    {F(pair.home)}
                  </span>
                  <span className="em-tn">{pair.home}</span>
                </div>
                <div className="mc-sc">
                  <div className={`sb ${ok ? "ok" : ""}`}>
                    {ok ? m.scoreH : "·"}
                  </div>
                  <div className="vs-b">VS</div>
                  <div className={`sb ${ok ? "ok" : ""}`}>
                    {ok ? m.scoreA : "·"}
                  </div>
                </div>
                <div className="em-team r">
                  <span style={{ fontSize: ".9rem", flexShrink: 0 }}>
                    {F(pair.away)}
                  </span>
                  <span className="em-tn">{pair.away}</span>
                </div>
              </div>
              {isDraw && m.penWinner && (
                <div className="em-pen">
                  🟡 Pasa: {F(m.penWinner)} {m.penWinner}
                </div>
              )}
            </div>
          );
        })}
        {modal !== null &&
          (() => {
            const pair = pairs[modal] || {
              home: "Por determinar",
              away: "Por determinar",
            };
            const mv = isArr ? (p[def.arr] || [])[modal] : p.finalMatch;
            return (
              <ScoreModal
                key={`${def.key}-${modal}`}
                homeTeam={pair.home}
                awayTeam={pair.away}
                title={`${def.icon} ${def.title} · P${modal + 1}`}
                value={mv}
                isKO={true}
                isWC={false}
                onSave={(v) => save(modal, v)}
                onClose={() => setModal(null)}
              />
            );
          })()}
      </div>
    );
  }

  const activeDef = RDEFS.find((r) => r.key === round) || RDEFS[0];
  return (
    <div>
      <div className="rtabs">
        {RDEFS.map((r) => (
          <button
            key={r.key}
            className={`rtab ${round === r.key ? "on" : ""}`}
            onClick={() => setRound(r.key)}
          >
            {r.icon} {r.lbl}
          </button>
        ))}
      </div>
      <div style={{ height: ".43rem" }} />
      <RoundView key={round} def={activeDef} />
      {round === "final" && (
        <div className="champ">
          <h3>🏆 Campeón del Mundo</h3>
          <p>+16 pts si aciertas</p>
          <select
            className="champ-sel"
            disabled={locked}
            value={p.champion || ""}
            onChange={(e) => onChange("champion", e.target.value || null)}
          >
            <option value="">— Selecciona el campeón —</option>
            {ALL_TEAMS.map((t) => (
              <option key={t} value={t}>
                {F(t)} {t}
              </option>
            ))}
          </select>
          {p.champion && (
            <div className="champ-show">
              <span style={{ fontSize: "1.6rem" }}>{F(p.champion)}</span>
              {p.champion}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── PREMIOS ─────────────────────────────────────────────────────────────────
function PremiosPage({ p, onChange, locked }) {
  return (
    <div>
      <div className="psec">
        <div className="psec-t">⚽ Máximos Goleadores</div>
        <div className="info-note">
          Al abrir aparecen los 2 mejores goleadores de las 10 selecciones
          favoritas. Escribe para buscar cualquier otro.
        </div>
        <SearchField
          fieldKey="topScorer1"
          label="1er Máximo Goleador"
          pts="10 pts"
          icon="🥇"
          list={TOP50_SCORERS}
          value={p.topScorer1 || ""}
          onChange={onChange}
          locked={locked}
        />
        <SearchField
          fieldKey="topScorer2"
          label="2º Máximo Goleador"
          pts="8 pts"
          icon="🥈"
          list={TOP50_SCORERS}
          value={p.topScorer2 || ""}
          onChange={onChange}
          locked={locked}
        />
        <SearchField
          fieldKey="topScorer3"
          label="3er Máximo Goleador"
          pts="6 pts"
          icon="🥉"
          list={TOP50_SCORERS}
          value={p.topScorer3 || ""}
          onChange={onChange}
          locked={locked}
        />
        <SearchField
          fieldKey="topScorerChamp"
          label="Máx. Goleador Campeón"
          pts="6 pts"
          icon="⚽"
          list={TOP50_SCORERS}
          value={p.topScorerChamp || ""}
          onChange={onChange}
          locked={locked}
        />
      </div>
      <div className="psec">
        <div className="psec-t">🎯 Máximo Asistente</div>
        <div className="info-note">
          Los 2 mejores asistentes de las 10 selecciones favoritas. Escribe para
          buscar cualquier otro.
        </div>
        <SearchField
          fieldKey="topAssist"
          label="Máximo Asistente"
          pts="8 pts"
          icon="🎯"
          list={TOP50_ASSISTS}
          value={p.topAssist || ""}
          onChange={onChange}
          locked={locked}
        />
      </div>
      <div className="psec">
        <div className="psec-t">🧤 Mejor Portero</div>
        <div className="info-note">
          Porteros titulares de las 10 mejores selecciones. Escribe para buscar
          cualquier otro.
        </div>
        <SearchField
          fieldKey="bestGK"
          label="Mejor Portero del Torneo"
          pts="7 pts"
          icon="🧤"
          list={GOALKEEPERS}
          value={p.bestGK || ""}
          onChange={onChange}
          locked={locked}
        />
      </div>
      <div className="psec">
        <div className="psec-t">🟨 Jugador Más Amonestado (roja=×2)</div>
        <div className="info-note">
          Los 2 más propensos a tarjetas de cada top 10. Escribe para buscar
          cualquier otro.
        </div>
        <SearchField
          fieldKey="mostBooked"
          label="Jugador Más Amonestado"
          pts="6 pts"
          icon="🟨"
          list={TOP50_BOOKED}
          value={p.mostBooked || ""}
          onChange={onChange}
          locked={locked}
        />
      </div>
      <div className="psec">
        <div className="psec-t">🏅 Balón de Oro & Joven</div>
        <div className="info-note">
          Top 20 jugadores por valor de mercado. Escribe para buscar cualquier
          otro.
        </div>
        <SearchField
          fieldKey="mvp"
          label="Balón de Oro del Torneo (MVP)"
          pts="10 pts"
          icon="🏅"
          list={TOP20_MVP}
          value={p.mvp || ""}
          onChange={onChange}
          locked={locked}
        />
        <SearchField
          fieldKey="youngPlayer"
          label="Mejor Jugador Joven (≤21 años)"
          pts="8 pts"
          icon="⭐"
          list={YOUNG_PLAYERS}
          value={p.youngPlayer || ""}
          onChange={onChange}
          locked={locked}
        />
      </div>
      <div className="psec">
        <div className="psec-t">📊 Estadísticas de equipo</div>
        {[
          {
            key: "mostGoalsGroup",
            label: "Equipo con Más Goles en Grupos",
            pts: "5 pts",
            icon: "🔥",
          },
          {
            key: "bestDefense",
            label: "Portería Más Sólida (menos goles)",
            pts: "5 pts",
            icon: "🛡️",
          },
        ].map((item) => (
          <div key={item.key} className="pcard">
            <span className="pico">{item.icon}</span>
            <div className="pinfo">
              <div className="plbl">
                <span>{item.label}</span>
                <span className="ppts">{item.pts}</span>
              </div>
              <select
                className="psel"
                disabled={locked}
                value={p[item.key] || ""}
                onChange={(e) => onChange(item.key, e.target.value || null)}
              >
                <option value="">— Selecciona equipo —</option>
                {ALL_TEAMS.map((t) => (
                  <option key={t} value={t}>
                    {F(t)} {t}
                  </option>
                ))}
              </select>
              {p[item.key] && (
                <div className="pval">
                  {F(p[item.key])} {p[item.key]}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div style={{ height: "1.5rem" }} />
    </div>
  );
}

// ─── REVIEW ───────────────────────────────────────────────────────────────────
function ReviewPage({ p }) {
  const filled = GROUP_MATCHES.filter(
    (_, i) => p.groupMatches[i]?.home !== "" && p.groupMatches[i]?.away !== ""
  ).length;
  const missing = GROUP_MATCHES.length - filled;
  const eFilled = [
    ...p.r16Matches,
    ...p.qfMatches,
    ...p.sfMatches,
    ...p.semiMatches,
    [p.finalMatch],
  ].filter((m) => m?.scoreH !== "").length;
  const aw = [
    "topScorer1",
    "topScorer2",
    "topScorer3",
    "topAssist",
    "youngPlayer",
    "mvp",
    "bestGK",
    "mostBooked",
    "mostGoalsGroup",
    "bestDefense",
    "topScorerChamp",
    "champion",
  ].filter((k) => p[k]).length;
  return (
    <div style={{ padding: ".88rem 0" }}>
      <div
        style={{
          padding: "0 .88rem .38rem",
          fontSize: ".92rem",
          fontWeight: 900,
        }}
      >
        📋 Resumen antes de enviar
      </div>
      <div className="rv-sec">
        <div className="rv-t">⚽ Fase de grupos</div>
        <div className="rv-row">
          <span className="rv-k">Partidos rellenados</span>
          <span
            className={`rv-v ${filled === GROUP_MATCHES.length ? "ok" : ""}`}
          >
            {filled} / {GROUP_MATCHES.length}
          </span>
        </div>
        <div className="rv-row">
          <span className="rv-k">Pendientes</span>
          <span className={`rv-v ${missing === 0 ? "ok" : "mis"}`}>
            {missing === 0 ? "✅ Ninguno" : `⚠️ ${missing} sin rellenar`}
          </span>
        </div>
      </div>
      <div className="rv-sec">
        <div className="rv-t">⚔️ Eliminatorias</div>
        <div className="rv-row">
          <span className="rv-k">Predicciones rondas</span>
          <span className={`rv-v ${eFilled > 0 ? "ok" : "mis"}`}>
            {eFilled} rellenadas
          </span>
        </div>
        <div className="rv-row">
          <span className="rv-k">Campeón elegido</span>
          <span className={`rv-v ${p.champion ? "ok" : "mis"}`}>
            {p.champion ? `${F(p.champion)} ${p.champion}` : "Sin elegir"}
          </span>
        </div>
      </div>
      <div className="rv-sec">
        <div className="rv-t">🌟 Premios</div>
        <div className="rv-row">
          <span className="rv-k">Premios rellenados</span>
          <span className={`rv-v ${aw === 12 ? "ok" : aw > 0 ? "ok" : "mis"}`}>
            {aw} / 12
          </span>
        </div>
        <div className="rv-row">
          <span className="rv-k">MVP</span>
          <span className={`rv-v ${p.mvp ? "ok" : "mis"}`}>
            {p.mvp || "Sin elegir"}
          </span>
        </div>
      </div>
      <div className="rv-sec">
        <div className="rv-t">🃏 Comodines</div>
        <div className="rv-row">
          <span className="rv-k">Disponibles tras grupos</span>
          <span className="rv-v ok">
            {MAX_WILDCARDS - (p.wildcardCount || 0)} restantes
          </span>
        </div>
      </div>
      <div style={{ height: "1rem" }} />
    </div>
  );
}

// ─── RANKING ─────────────────────────────────────────────────────────────────
function RankingPage({ user, realData }) {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen to predictions collection in real time
    const unsub = onSnapshot(collection(db, "predictions"), async (snap) => {
      try {
        const usersSnap = await getDocs(collection(db, "users"));
        const users = {};
        usersSnap.forEach((d) => {
          users[d.id] = d.data();
        });
        const entries = [];
        snap.forEach((d) => {
          const { pred } = d.data();
          if (!pred) return;
          const score = calcTotalScore(pred, realData || initRealData());
          entries.push({
            key: d.id,
            name: users[d.id]?.displayName || d.id,
            pct: calcPct(pred),
            ...score,
          });
        });
        setList(entries.sort((a, b) => b.total - a.total || b.pct - a.pct));
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    });
    return () => unsub();
  }, [realData]);

  const medals = ["🥇", "🥈", "🥉"];
  if (loading)
    return (
      <div
        style={{ padding: "2rem", textAlign: "center", color: "var(--tx3)" }}
      >
        Cargando ranking... ⏳
      </div>
    );
  return (
    <div style={{ paddingBottom: "1rem" }}>
      <div
        style={{
          padding: ".7rem .88rem .26rem",
          fontSize: 0.98 + "rem",
          fontWeight: 900,
        }}
      >
        🏆 Ranking en vivo
      </div>
      {list.length === 0 && (
        <div
          style={{ padding: "2rem", textAlign: "center", color: "var(--tx3)" }}
        >
          Aún no hay participantes
        </div>
      )}
      {list.length > 0 && (
        <div className="rk-top">
          <div
            style={{
              fontSize: ".73rem",
              fontWeight: 700,
              color: "var(--tx3)",
              marginBottom: ".26rem",
            }}
          >
            🥇 1° PUESTO
          </div>
          <div className="rk-av-lg">{list[0].name[0].toUpperCase()}</div>
          <div className="rk-top-name">
            {list[0].name}
            {list[0].key === user.key && <span className="you">TÚ</span>}
          </div>
          <div className="rk-top-pts">{list[0].total}</div>
          <div className="rk-top-sub">PUNTOS</div>
          <div className="rk-mini">
            ⚽ {list[0].groups} grupos · ⚔️ {list[0].elim} elim. · 🌟{" "}
            {list[0].awards} premios
          </div>
          <div className="rk-mini">
            🎯 {list[0].exact} exactos · ✅ {list[0].correct} correctos · 📋{" "}
            {list[0].pct}%
          </div>
        </div>
      )}
      {list.map((u, i) => (
        <div key={u.key} className="rk-row">
          <span className="rk-pos">{medals[i] || `${i + 1}º`}</span>
          <div className="rk-av">{u.name[0].toUpperCase()}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="rk-name">
              {u.name}
              {u.key === user.key && <span className="you">TÚ</span>}
            </div>
            <div
              style={{
                fontSize: ".62rem",
                color: "var(--tx3)",
                marginTop: ".06rem",
              }}
            >
              🎯 {u.exact} exactos · 📋 {u.pct}%
            </div>
          </div>
          <div className="rk-stats">
            <div className="rk-ptv">{u.total} pts</div>
            <div className="rk-ptc">
              ⚽{u.groups} · ⚔️{u.elim} · 🌟{u.awards}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── ADMIN AWARD FIELD — búsqueda + texto libre ───────────────────────────────
function AdminAwardField({ fieldKey, label, list, value, onChange }) {
  const [q, setQ] = useState(value || "");
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setQ(value || "");
  }, [value]);

  useEffect(() => {
    function h(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const filtered =
    q.length > 0
      ? list
          .filter((n) => n.toLowerCase().includes(q.toLowerCase()))
          .slice(0, 8)
      : list.slice(0, 8);

  function pick(name) {
    setQ(name);
    setOpen(false);
    onChange(name);
  }
  function clear() {
    setQ("");
    setOpen(false);
    onChange(null);
  }

  return (
    <div
      ref={ref}
      className="adm-aw"
      style={{
        flexDirection: "column",
        alignItems: "stretch",
        gap: ".3rem",
        position: "relative",
      }}
    >
      <span className="adm-al">{label}</span>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "var(--gray)",
          border: "1.5px solid " + (open ? "var(--g)" : "transparent"),
          borderRadius: 8,
          position: "relative",
        }}
      >
        <span style={{ padding: "0 .35rem", fontSize: ".85rem", opacity: 0.5 }}>
          🔍
        </span>
        <input
          type="text"
          placeholder="Escribe para buscar o introduce nombre..."
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            onChange(e.target.value || null);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 180)}
          style={{
            flex: 1,
            padding: ".4rem .2rem .4rem 0",
            background: "transparent",
            border: "none",
            fontFamily: "'Inter',sans-serif",
            fontSize: ".78rem",
            color: "var(--tx)",
            outline: "none",
            minWidth: 0,
          }}
        />
        {q && (
          <button
            onMouseDown={clear}
            style={{
              padding: "0 .45rem",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--tx3)",
              fontSize: ".9rem",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        )}
      </div>
      {open && filtered.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "white",
            border: "1.5px solid var(--g)",
            borderRadius: 8,
            boxShadow: "0 6px 20px rgba(0,0,0,.12)",
            zIndex: 999,
            overflow: "hidden",
            maxHeight: 200,
            overflowY: "auto",
          }}
        >
          {filtered.map((n) => (
            <div
              key={n}
              onMouseDown={() => pick(n)}
              style={{
                padding: ".48rem .75rem",
                fontSize: ".8rem",
                fontWeight: 500,
                cursor: "pointer",
                borderBottom: "1px solid #F3F4F6",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#F0FDF4")
              }
              onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
            >
              {FLAG[n] ? `${FLAG[n]} ${n}` : n}
            </div>
          ))}
        </div>
      )}
      {value && !open && (
        <div style={{ fontSize: ".75rem", fontWeight: 700, color: "var(--g)" }}>
          ✅ {FLAG[value] ? `${FLAG[value]} ` : ""}
          {value}
        </div>
      )}
    </div>
  );
}

// ─── ADMIN ────────────────────────────────────────────────────────────────────
function AdminPage({ onLogout }) {
  const [rd, setRd] = useState(initRealData());
  const [ag, setAg] = useState("A");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fbGetRealData().then((d) => {
      setRd(d);
      setLoading(false);
    });
  }, []);

  function ugm(i, f, v) {
    const gm = { ...rd.groupMatches };
    gm[i] = { ...gm[i], [f]: v };
    setRd((d) => ({ ...d, groupMatches: gm }));
  }
  function uem(k, i, f, v) {
    if (k === "finalMatch") {
      setRd((d) => ({ ...d, finalMatch: { ...d.finalMatch, [f]: v } }));
      return;
    }
    const arr = [...(rd[k] || [])];
    arr[i] = { ...arr[i], [f]: v };
    setRd((d) => ({ ...d, [k]: arr }));
  }
  function uaw(k, v) {
    setRd((d) => ({ ...d, awards: { ...d.awards, [k]: v } }));
  }
  async function saveAll() {
    await fbSaveRealData(rd);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }
  const gms = GROUP_MATCHES.map((m, i) => ({ ...m, idx: i })).filter(
    (m) => m.group === ag
  );

  if (loading)
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>Cargando... ⏳</div>
    );

  return (
    <div className="adm-page">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: ".95rem",
        }}
      >
        <div style={{ fontWeight: 900, fontSize: "1.05rem" }}>
          ⚙️ Panel Admin
        </div>
        <button
          onClick={onLogout}
          style={{
            background: "none",
            border: "1.5px solid var(--brd)",
            borderRadius: 8,
            padding: ".32rem .65rem",
            cursor: "pointer",
            fontSize: ".75rem",
            fontWeight: 600,
          }}
        >
          Salir
        </button>
      </div>
      {/* Group phase toggle */}
      <div className="adm-sec" style={{ marginBottom: ".75rem" }}>
        <div className="adm-sh">
          <span>🏁 Estado fase de grupos</span>
          <button
            className={`adm-cb ${rd.groupPhaseComplete ? "done" : ""}`}
            onClick={() =>
              setRd((d) => ({
                ...d,
                groupPhaseComplete: !d.groupPhaseComplete,
              }))
            }
          >
            {rd.groupPhaseComplete ? "✅ Terminada" : "Marcar terminada"}
          </button>
        </div>
        <div
          style={{
            padding: ".55rem .95rem",
            fontSize: ".73rem",
            color: "var(--tx3)",
          }}
        >
          {rd.groupPhaseComplete
            ? "Comodines ACTIVOS (3 por persona, 25% pts)."
            : "Al marcar terminada se activarán los comodines."}
        </div>
      </div>
      {/* Group results */}
      <div className="adm-sec">
        <div className="adm-sh">
          <span>⚽ Resultados fase de grupos</span>
        </div>
        <div
          style={{
            display: "flex",
            gap: ".25rem",
            padding: ".38rem .88rem",
            overflowX: "auto",
            scrollbarWidth: "none",
            borderBottom: "1px solid var(--brd)",
          }}
        >
          {Object.keys(GROUPS).map((k) => (
            <button
              key={k}
              onClick={() => setAg(k)}
              style={{
                padding: ".28rem .55rem",
                borderRadius: 7,
                border: "1.5px solid var(--brd)",
                background: ag === k ? "var(--g)" : "var(--gray)",
                color: ag === k ? "#fff" : "var(--tx3)",
                fontWeight: 700,
                fontSize: ".73rem",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              {k}
            </button>
          ))}
        </div>
        {gms.map((m) => (
          <div key={m.idx} className="adm-m">
            <div className="adm-tn adm-th">
              {F(m.home)} {m.home}
            </div>
            <input
              type="number"
              min="0"
              max="20"
              className="adm-inp"
              value={rd.groupMatches[m.idx]?.home ?? ""}
              onChange={(e) => ugm(m.idx, "home", e.target.value)}
            />
            <div className="adm-dash">-</div>
            <input
              type="number"
              min="0"
              max="20"
              className="adm-inp"
              value={rd.groupMatches[m.idx]?.away ?? ""}
              onChange={(e) => ugm(m.idx, "away", e.target.value)}
            />
            <div className="adm-tn">
              {F(m.away)} {m.away}
            </div>
          </div>
        ))}
      </div>
      {/* Elim rounds */}
      {[
        { k: "r16Matches", lbl: "⚔️ Dieciseisavos", cnt: 16 },
        { k: "qfMatches", lbl: "⚔️ Octavos", cnt: 8 },
        { k: "sfMatches", lbl: "⚔️ Cuartos", cnt: 4 },
        { k: "semiMatches", lbl: "🥊 Semifinales", cnt: 2 },
      ].map((r) => (
        <div key={r.k} className="adm-sec">
          <div className="adm-sh">
            <span>{r.lbl}</span>
          </div>
          {Array.from({ length: r.cnt }).map((_, i) => {
            const m = (rd[r.k] || [])[i] || {
              scoreH: "",
              scoreA: "",
              penWinner: null,
            };
            const isDraw =
              m.scoreH !== "" &&
              m.scoreA !== "" &&
              Number(m.scoreH) === Number(m.scoreA);
            return (
              <div
                key={i}
                style={{
                  padding: ".42rem .88rem",
                  borderBottom: "1px solid var(--brd)",
                  display: "flex",
                  alignItems: "center",
                  gap: ".45rem",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontSize: ".68rem",
                    color: "var(--tx3)",
                    fontWeight: 700,
                    minWidth: 25,
                  }}
                >
                  P{i + 1}
                </span>
                <input
                  type="number"
                  min="0"
                  max="20"
                  className="adm-inp"
                  value={m.scoreH ?? ""}
                  onChange={(e) => uem(r.k, i, "scoreH", e.target.value)}
                />
                <span style={{ color: "var(--tx3)" }}>-</span>
                <input
                  type="number"
                  min="0"
                  max="20"
                  className="adm-inp"
                  value={m.scoreA ?? ""}
                  onChange={(e) => uem(r.k, i, "scoreA", e.target.value)}
                />
                {isDraw && (
                  <select
                    className="adm-sel"
                    style={{ flex: 1, minWidth: 120, marginTop: 0 }}
                    value={m.penWinner || ""}
                    onChange={(e) => uem(r.k, i, "penWinner", e.target.value)}
                  >
                    <option value="">¿Quién pasa en penaltis?</option>
                    {ALL_TEAMS.map((t) => (
                      <option key={t} value={t}>
                        {F(t)} {t}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            );
          })}
        </div>
      ))}
      {/* Final */}
      <div className="adm-sec">
        <div className="adm-sh">
          <span>🏆 Gran Final (19 Jul)</span>
        </div>
        <div
          style={{
            padding: ".42rem .88rem",
            display: "flex",
            alignItems: "center",
            gap: ".45rem",
            flexWrap: "wrap",
          }}
        >
          <input
            type="number"
            min="0"
            max="20"
            className="adm-inp"
            value={rd.finalMatch?.scoreH ?? ""}
            onChange={(e) => uem("finalMatch", 0, "scoreH", e.target.value)}
          />
          <span style={{ color: "var(--tx3)" }}>-</span>
          <input
            type="number"
            min="0"
            max="20"
            className="adm-inp"
            value={rd.finalMatch?.scoreA ?? ""}
            onChange={(e) => uem("finalMatch", 0, "scoreA", e.target.value)}
          />
          {rd.finalMatch?.scoreH !== "" &&
            rd.finalMatch?.scoreA !== "" &&
            Number(rd.finalMatch?.scoreH) === Number(rd.finalMatch?.scoreA) && (
              <select
                className="adm-sel"
                style={{ flex: 1, minWidth: 140, marginTop: 0 }}
                value={rd.finalMatch?.penWinner || ""}
                onChange={(e) =>
                  uem("finalMatch", 0, "penWinner", e.target.value)
                }
              >
                <option value="">¿Campeón en penaltis?</option>
                {ALL_TEAMS.map((t) => (
                  <option key={t} value={t}>
                    {F(t)} {t}
                  </option>
                ))}
              </select>
            )}
        </div>
      </div>
      {/* Awards — with search + free text */}
      <div className="adm-sec">
        <div className="adm-sh">
          <span>🌟 Premios reales del torneo</span>
        </div>
        <div
          style={{
            padding: ".4rem .88rem .2rem",
            fontSize: ".7rem",
            color: "var(--tx3)",
          }}
        >
          Escribe para buscar en la lista o introduce cualquier nombre
          libremente.
        </div>
        {[
          { k: "topScorer1", lbl: "🥇 1er Goleador", list: TOP50_SCORERS },
          { k: "topScorer2", lbl: "🥈 2º Goleador", list: TOP50_SCORERS },
          { k: "topScorer3", lbl: "🥉 3er Goleador", list: TOP50_SCORERS },
          { k: "topAssist", lbl: "🎯 Máx. Asistente", list: TOP50_ASSISTS },
          { k: "mvp", lbl: "🏅 Balón de Oro", list: TOP20_MVP },
          { k: "youngPlayer", lbl: "⭐ Mejor Joven", list: YOUNG_PLAYERS },
          { k: "bestGK", lbl: "🧤 Mejor Portero", list: GOALKEEPERS },
          { k: "mostBooked", lbl: "🟨 Más Amonestado", list: TOP50_BOOKED },
          { k: "mostGoalsGroup", lbl: "🔥 Más Goles Grupos", list: ALL_TEAMS },
          { k: "bestDefense", lbl: "🛡️ Portería Sólida", list: ALL_TEAMS },
          {
            k: "topScorerChamp",
            lbl: "⚽ Goleador Campeón",
            list: TOP50_SCORERS,
          },
          { k: "champion", lbl: "🏆 Campeón", list: ALL_TEAMS },
        ].map((a) => (
          <AdminAwardField
            key={a.k}
            fieldKey={a.k}
            label={a.lbl}
            list={a.list}
            value={rd.awards?.[a.k] || ""}
            onChange={(v) => uaw(a.k, v)}
          />
        ))}
      </div>
      <button className="btn-adm-save" onClick={saveAll}>
        {saved
          ? "✅ ¡Guardado en Firebase!"
          : "💾 Guardar todos los resultados"}
      </button>
      <div style={{ height: "2rem" }} />
    </div>
  );
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────
function Auth({ onLogin, onAdmin }) {
  const [tab, setTab] = useState("in");
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  async function go() {
    if (!name.trim() || !pass.trim()) {
      setErr("Completa todos los campos");
      return;
    }
    setLoading(true);
    try {
      const users = await fbGetUsers();
      if (tab === "reg") {
        if (users[name.toLowerCase()]) {
          setErr("Ese nombre ya existe");
          setLoading(false);
          return;
        }
        await fbSaveUser(name.toLowerCase(), { displayName: name, pass });
        onLogin({ displayName: name, key: name.toLowerCase() });
      } else {
        const f = users[name.toLowerCase()];
        if (!f || f.pass !== pass) {
          setErr("Usuario o contraseña incorrectos");
          setLoading(false);
          return;
        }
        onLogin({ displayName: f.displayName, key: name.toLowerCase() });
      }
    } catch (e) {
      setErr("Error de conexión. Verifica tu Firebase.");
      setLoading(false);
    }
  }
  return (
    <div className="auth-bg">
      <div className="acard">
        <div className="alogo">
          <span className="cup">🏆</span>
          <h1>MISTER SPSP</h1>
          <div className="sub">⚡ LEAGUE · MUNDIAL 2026</div>
        </div>
        <div className="atabs">
          <button
            className={`atab ${tab === "in" ? "on" : ""}`}
            onClick={() => {
              setTab("in");
              setErr("");
            }}
          >
            Entrar
          </button>
          <button
            className={`atab ${tab === "reg" ? "on" : ""}`}
            onClick={() => {
              setTab("reg");
              setErr("");
            }}
          >
            Registrarse
          </button>
        </div>
        {err && <div className="aerr">⚠️ {err}</div>}
        <div className="field">
          <label>👤 Nombre</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            onKeyDown={(e) => e.key === "Enter" && go()}
          />
        </div>
        <div className="field">
          <label>🔒 Contraseña</label>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="••••••••"
            onKeyDown={(e) => e.key === "Enter" && go()}
          />
        </div>
        <button className="btn-lg" onClick={go} disabled={loading}>
          {loading
            ? "Conectando..."
            : tab === "in"
            ? "→ Entrar"
            : "✓ Crear cuenta"}
        </button>
        <button
          onClick={onAdmin}
          style={{
            width: "100%",
            marginTop: ".55rem",
            background: "none",
            border: "none",
            color: "var(--tx3)",
            fontFamily: "'Inter',sans-serif",
            fontSize: ".76rem",
            cursor: "pointer",
            padding: ".38rem",
          }}
        >
          ⚙️ Soy administrador
        </button>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [page, setPage] = useState("home");
  const [pred, setPred] = useState(initPred());
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(null);
  const [showTut, setShowTut] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [adminErr, setAdminErr] = useState(false);
  const [realData, setRealData] = useState(initRealData());
  const [appLoading, setAppLoading] = useState(false);
  const saveTimer = useRef(null);

  // Load user predictions when login
  useEffect(() => {
    if (!user) return;
    setAppLoading(true);
    fbGetUserPred(user.key).then((d) => {
      setPred(d.pred || initPred());
      setSubmitted(d.submitted || false);
      setAppLoading(false);
    });
    // Check tutorial
    const seen = localStorage.getItem(`tut_${user.key}`);
    if (!seen) setShowTut(true);
  }, [user]);

  // Subscribe to realData in real time
  useEffect(() => {
    const unsub = onSnapshot(doc(db, "admin", "realdata"), (snap) => {
      if (snap.exists()) setRealData(snap.data());
    });
    return () => unsub();
  }, []);

  // Auto-save with debounce
  useEffect(() => {
    if (!user) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      fbSaveUserPred(user.key, { pred, submitted });
    }, 1500);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [pred, submitted, user]);

  function showToast(m) {
    setToast(m);
    setTimeout(() => setToast(null), 1400);
  }
  function change(field, val) {
    setPred((p) => ({ ...p, [field]: val }));
    showToast("✓ Guardado");
  }
  function handleTut() {
    localStorage.setItem(`tut_${user.key}`, "1");
    setShowTut(false);
  }
  function tryAdmin() {
    if (adminPass === ADMIN_PASS) {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setAdminPass("");
    } else {
      setAdminErr(true);
      setTimeout(() => setAdminErr(false), 2000);
    }
  }

  if (!user)
    return (
      <div>
        <style>{css}</style>
        {showAdminLogin ? (
          <div className="auth-bg">
            <div className="acard">
              <div className="alogo">
                <span className="cup">⚙️</span>
                <h1>PANEL ADMIN</h1>
                <div className="sub">MISTER SPSP LEAGUE</div>
              </div>
              {adminErr && <div className="aerr">⚠️ Contraseña incorrecta</div>}
              <div className="field">
                <label>🔑 Contraseña admin</label>
                <input
                  type="password"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="••••••••"
                  onKeyDown={(e) => e.key === "Enter" && tryAdmin()}
                />
              </div>
              <button className="btn-lg" onClick={tryAdmin}>
                Entrar como admin
              </button>
              <button
                onClick={() => setShowAdminLogin(false)}
                style={{
                  width: "100%",
                  marginTop: ".55rem",
                  background: "none",
                  border: "none",
                  color: "var(--tx3)",
                  fontFamily: "'Inter',sans-serif",
                  fontSize: ".78rem",
                  cursor: "pointer",
                }}
              >
                ← Volver
              </button>
            </div>
          </div>
        ) : (
          <Auth
            onLogin={(u) => setUser(u)}
            onAdmin={() => setShowAdminLogin(true)}
          />
        )}
      </div>
    );

  if (isAdmin)
    return (
      <div>
        <style>{css}</style>
        <AdminPage onLogout={() => setIsAdmin(false)} />
      </div>
    );

  if (appLoading)
    return (
      <div className="loading">
        <style>{css}</style>
        <div className="spinner" />
        <div>Cargando tus predicciones...</div>
      </div>
    );
  if (showAdminLogin)
    return (
      <div>
        <style>{css}</style>
        <div className="auth-bg">
          <div className="acard">
            <div className="alogo">
              <span className="cup">⚙️</span>
              <h1>PANEL ADMIN</h1>
              <div className="sub">MISTER SPSP LEAGUE</div>
            </div>
            {adminErr && <div className="aerr">⚠️ Contraseña incorrecta</div>}
            <div className="field">
              <label>🔑 Contraseña admin</label>
              <input
                type="password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                placeholder="••••••••"
                onKeyDown={(e) => e.key === "Enter" && tryAdmin()}
              />
            </div>
            <button className="btn-lg" onClick={tryAdmin}>
              Entrar como admin
            </button>
            <button
              onClick={() => setShowAdminLogin(false)}
              style={{
                width: "100%",
                marginTop: ".55rem",
                background: "none",
                border: "none",
                color: "var(--tx3)",
                fontFamily: "'Inter',sans-serif",
                fontSize: ".78rem",
                cursor: "pointer",
              }}
            >
              ← Volver
            </button>
          </div>
        </div>
      </div>
    );

  const pct = calcPct(pred);
  const isPred = ["grupos", "eliminatorias", "premios"].includes(page);
  const deadline = getCountdown();
  const isLocked = submitted || !deadline;
  const nav = [
    { key: "home", lbl: "Inicio", ico: "🏠" },
    { key: "grupos", lbl: "Predicción", ico: "🎯" },
    { key: "ranking", lbl: "Ranking", ico: "🏆" },
    { key: "enviar", lbl: "Enviar", ico: "🚀" },
  ];

  return (
    <div>
      <style>{css}</style>
      {showTut && <Tutorial onClose={handleTut} />}
      <div className="app">
        <div className="topbar">
          <div className="tb-brand">
            <span className="tb-name">🏆 MISTER SPSP</span>
            <span className="tb-sub">⚡ LEAGUE · MUNDIAL 2026</span>
          </div>
          <div className="tb-right">
            {submitted && <span className="tag t-sent">✅ Enviado</span>}
            {realData.groupPhaseComplete && (
              <span className="tag t-wc">🃏 Comodines</span>
            )}
            <button className="av" onClick={() => setUser(null)} title="Salir">
              {user.displayName[0].toUpperCase()}
            </button>
          </div>
        </div>
        {isPred && (
          <div className="stabs">
            <button
              className={`stab ${page === "grupos" ? "on" : ""}`}
              onClick={() => setPage("grupos")}
            >
              <span className="sn">1</span>⚽ Grupos
            </button>
            <button
              className={`stab ${page === "eliminatorias" ? "on" : ""}`}
              onClick={() => setPage("eliminatorias")}
            >
              <span className="sn">2</span>⚔️ Eliminatorias
            </button>
            <button
              className={`stab ${page === "premios" ? "on" : ""}`}
              onClick={() => setPage("premios")}
            >
              <span className="sn">3</span>🌟 Premios
            </button>
          </div>
        )}
        {submitted && page !== "enviar" && (
          <div className="sent-banner">
            ✅ Enviado
            {realData.groupPhaseComplete ? " · 🃏 Comodines disponibles" : ""}
          </div>
        )}

        {page === "home" && (
          <div className="home">
            <div className="home-hi">👋 Hola, {user.displayName}</div>
            <div className="home-sub">
              Predice el Mundial 2026 y compite con tus amigos 🌍
            </div>
            <Countdown />
            <div className="home-sec">📋 Mi porra</div>
            <div className="porra-card">
              <div className="porra-top">
                <div className="porra-ico">⚽</div>
                <div>
                  <div className="porra-name">MISTER SPSP LEAGUE</div>
                  <div className="porra-meta">
                    {submitted ? "✅ Enviada" : "🔄 En curso"}
                  </div>
                </div>
                <span className="porra-priv">🔒 PRIVADA</span>
              </div>
              <div style={{ marginBottom: ".3rem" }}>
                <div className="pr">
                  <span style={{ fontSize: ".7rem", color: "var(--tx3)" }}>
                    Progreso
                  </span>
                  <span
                    style={{
                      fontSize: ".7rem",
                      fontWeight: 700,
                      color: "var(--g)",
                    }}
                  >
                    {pct}%
                  </span>
                </div>
                <div className="po">
                  <div className="pi" style={{ width: `${pct}%` }} />
                </div>
              </div>
              <div style={{ height: ".48rem" }} />
              <button className="btn-gf" onClick={() => setPage("grupos")}>
                Abrir predicciones →
              </button>
            </div>
            <div style={{ marginTop: ".9rem" }}>
              <button
                onClick={() => setShowTut(true)}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--g)",
                  fontFamily: "'Inter',sans-serif",
                  fontSize: ".78rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                ❓ Ver tutorial de puntuación
              </button>
            </div>
          </div>
        )}
        {page === "grupos" && (
          <GruposPage
            p={pred}
            onChange={change}
            locked={isLocked}
            realData={realData}
          />
        )}
        {page === "eliminatorias" && (
          <EliminPage p={pred} onChange={change} locked={isLocked} />
        )}
        {page === "premios" && (
          <PremiosPage p={pred} onChange={change} locked={isLocked} />
        )}
        {page === "ranking" && <RankingPage user={user} realData={realData} />}
        {page === "review" && <ReviewPage p={pred} />}
        {page === "enviar" && (
          <div className="sub-page">
            <div className="sub-card">
              <div style={{ fontSize: "2.2rem", marginBottom: ".36rem" }}>
                🏆
              </div>
              <div className="sub-pct">{pct}%</div>
              <div className="sub-lbl">completado</div>
              <div
                style={{
                  width: "100%",
                  height: 7,
                  background: "var(--gm)",
                  borderRadius: 99,
                  overflow: "hidden",
                  marginBottom: "1.2rem",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: "var(--g)",
                    borderRadius: 99,
                    transition: "width .4s",
                  }}
                />
              </div>
              <button
                style={{
                  width: "100%",
                  padding: ".68rem",
                  background: "var(--gbg)",
                  border: "1.5px solid var(--g)",
                  borderRadius: 10,
                  color: "var(--g)",
                  fontFamily: "'Inter',sans-serif",
                  fontSize: ".84rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  marginBottom: ".55rem",
                }}
                onClick={() => setPage("review")}
              >
                📋 Ver resumen antes de enviar
              </button>
              {submitted ? (
                <div className="sent-badge">✅ ¡Pronósticos enviados!</div>
              ) : (
                <button
                  className="btn-lg"
                  onClick={async () => {
                    setSubmitted(true);
                    await fbSaveUserPred(user.key, { pred, submitted: true });
                    showToast("🏆 ¡Enviados!");
                  }}
                  disabled={pct < 5}
                >
                  {pct < 5
                    ? "⚠️ Completa más predicciones"
                    : "🚀 Enviar y bloquear"}
                </button>
              )}
              {submitted && (
                <p
                  style={{
                    marginTop: ".75rem",
                    color: "var(--tx3)",
                    fontSize: ".76rem",
                  }}
                >
                  ¡Que empiece el Mundial! ⚽🌍
                </p>
              )}
              <div
                style={{
                  marginTop: ".95rem",
                  borderTop: "1px solid var(--brd)",
                  paddingTop: ".75rem",
                }}
              >
                <button
                  onClick={() => setShowAdminLogin(true)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--tx3)",
                    fontFamily: "'Inter',sans-serif",
                    fontSize: ".73rem",
                    cursor: "pointer",
                  }}
                >
                  ⚙️ Acceso administrador
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="bnav">
        {nav.map((n) => (
          <button
            key={n.key}
            className={`bni ${
              page === n.key || (n.key === "grupos" && isPred) ? "on" : ""
            }`}
            onClick={() => setPage(n.key)}
          >
            <span className="bni-ico">{n.ico}</span>
            {n.lbl}
          </button>
        ))}
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
