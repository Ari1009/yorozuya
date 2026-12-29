type Ink = "pink" | "yellow" | "teal" | "blue";
type Weather = "rain" | "snow" | "storm" | "sparks";

/** Old woodblock prints, all free to use. scripts/print.mjs turns them into two inks. */
export const covers: Record<string, { by: string; title: string; from: string; ink: Ink; weather?: Weather }> = {
  shops: { by: "Utagawa Hiroshige", title: "A street of shops, from One Hundred Famous Views of Edo", from: "https://commons.wikimedia.org/wiki/File:100_views_edo_007.jpg", ink: "pink" },
  bridge: { by: "Utagawa Hiroshige", title: "Sudden Shower over Shin-Ōhashi Bridge and Atake", from: "https://clevelandart.org/art/1921.318", ink: "blue", weather: "rain" },
  line: { by: "Utagawa Hiroshige", title: "Driving Rain at Shōno", from: "https://clevelandart.org/art/1948.306", ink: "yellow", weather: "rain" },
  gate: { by: "Katsushika Hokusai", title: "The Weir at Senju in Musashi Province", from: "https://clevelandart.org/art/1924.964", ink: "teal" },
  cats: { by: "Utagawa Kuniyoshi", title: "Cats suggested as the fifty-three stations of the Tōkaidō", from: "https://commons.wikimedia.org/wiki/File:Cats_suggested_as_the_fifty-three_stations_of_the_Tokaido.jpg", ink: "pink" },
  storm: { by: "Katsushika Hokusai", title: "Rain Below the Mountain", from: "https://clevelandart.org/art/1940.1002", ink: "yellow", weather: "storm" },
  snow: { by: "Utagawa Hiroshige", title: "Meguro Drum Bridge and Sunset Hill", from: "https://clevelandart.org/art/1924.971", ink: "blue", weather: "snow" },
  inn: { by: "Utagawa Hiroshige", title: "Shimosuwa", from: "https://clevelandart.org/art/1985.322", ink: "yellow" },
  fireworks: { by: "Utagawa Hiroshige", title: "Fireworks at Ryōgoku", from: "https://clevelandart.org/art/1940.986", ink: "pink", weather: "sparks" },
  lake: { by: "Katsushika Hokusai", title: "The Surface of Lake Misaka in Kai Province", from: "https://clevelandart.org/art/1985.325", ink: "teal" },
  river: { by: "Katsushika Hokusai", title: "Fuji seen from Kanaya on the Tōkaidō", from: "https://commons.wikimedia.org/wiki/File:T%C5%8Dkaid%C5%8D_kanaya_no_fuji_LCCN2008660823.jpg", ink: "blue" },
  night: { by: "Utagawa Hiroshige", title: "Nagakubo", from: "https://clevelandart.org/art/1942.144", ink: "teal" },
  parade: { by: "Utagawa Hiroshige", title: "A parade past the shops, from One Hundred Famous Views of Edo", from: "https://commons.wikimedia.org/wiki/File:100_views_edo_074.jpg", ink: "pink" },
  panorama: { by: "Utagawa Hiroshige", title: "Eight Views of Kanazawa at Night", from: "https://clevelandart.org/art/1924.967", ink: "pink" },
  moon: { by: "Utagawa Hiroshige", title: "Full Moon on Kanazawa, Musashi", from: "https://clevelandart.org/art/1924.967.c", ink: "blue" },
};
