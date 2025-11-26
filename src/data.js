// src/data.js
// initial sample anime data
export const sampleAnime = [
  {
    id: 1,
    title: "Black Clover",
    year: 2017,
    synopsis: "Asta and Yuno aim to become the Wizard King despite their very different magical abilities.",
    image: "bc.jpg",
    favorite: true
  },
  {
    id: 2,
    title: "Spy x Family",
    year: 2022,
    synopsis: "A spy, an assassin, and a telepath form a fake family to complete a top-secret mission.",
    favorite: true,
    image: "sxf.jpg"
  },
  {
    id: 3,
    title: "Hunter x Hunter",
    year: 2011,
    synopsis: "Gon Freecss becomes a Hunter to search for his father while meeting powerful friends and enemies.",
    favorite: true,
    image: "hxh.jpg"
  },
  {
    id: 4,
    title: "Attack on Titan",
    year: 2013,
    synopsis: "Humanity fights for survival inside massive walls against man-eating Titans.",
    favorite: true,
    image: "aot.jpg"
  }
];


// persist & read helpers
export function loadAnime() {
  const raw = localStorage.getItem("anime-list");
  if (!raw) {
    localStorage.setItem("anime-list", JSON.stringify(sampleAnime));
    return sampleAnime;
  }
  return JSON.parse(raw);
}

export function saveAnime(list) {
  localStorage.setItem("anime-list", JSON.stringify(list));
}
