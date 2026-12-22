import { Alfa_Slab_One, Bangers, Newsreader } from "next/font/google";

// Comic magazine type: a slab masthead, comic lettering, and a newsprint serif for reading.
const slab = Alfa_Slab_One({ variable: "--font-slab", weight: "400", preload: false, subsets: ["latin"] });
const comic = Bangers({ variable: "--font-comic", weight: "400", preload: false, subsets: ["latin"] });
const news = Newsreader({ variable: "--font-news", preload: false, subsets: ["latin"], style: ["normal", "italic"] });

export const coverFonts = [slab.variable, comic.variable].join(" ");

/** Wrapper class for every printed page. The résumé homepage is set in homeFont.ts instead. */
export const gow = `gow ${coverFonts} ${news.variable}`;
