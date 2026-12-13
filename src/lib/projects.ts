// The owner's websites, in display order. The first three are the ones featured on the home page.
import euphoriaShot from "@/assets/projects/euphoria-website.jpg.asset.json";
import loverOfDeenMark from "@/assets/projects/lover-of-deen-mark.png.asset.json";
import loverOfDeenShot from "@/assets/projects/lover-of-deen-website.jpg.asset.json";
import noorShot from "@/assets/projects/noor-e-hayat-website.jpg.asset.json";
import qalbShot from "@/assets/projects/qalb-digital-website.jpg.asset.json";
import raahMark from "@/assets/projects/raah-e-hidayath-mark.png.asset.json";
import raahShot from "@/assets/projects/raah-e-hidayath-website.jpg.asset.json";
import shreeRamaMark from "@/assets/projects/shree-rama-mark.png.asset.json";
import shreeRamaShot from "@/assets/projects/shree-rama-website.jpg.asset.json";

export type Project = {
  name: string;
  kind: string;
  text: string;
  /** Live address of the website. */
  url: string;
  /** Picture of the website; every picture is 1440 x 900. */
  image: string;
  /** The website's own logo, when it has one as a picture. */
  logo?: { src: string; width: number; height: number };
};

export const SHOT_WIDTH = 1440;
export const SHOT_HEIGHT = 900;

export const projects: Project[] = [
  {
    name: "Shree Rama Ready Mix Concrete",
    kind: "Business website",
    text: "A company website for a ready mix concrete supplier in Mahabubnagar District, with its products, projects and a quick way to ask for a quote.",
    url: "https://www.shreeramareadymixconcrete.com/",
    image: shreeRamaShot.url,
    logo: { src: shreeRamaMark.url, width: 480, height: 171 },
  },
  {
    name: "Lover of Deen Institution",
    kind: "Online institute",
    text: "An online Islamic learning institution with programmes such as Tajweed, Qur'an with translation, Namaz training and workshops.",
    url: "https://www.loverofdeeninstitution.org/",
    image: loverOfDeenShot.url,
    logo: { src: loverOfDeenMark.url, width: 240, height: 181 },
  },
  {
    name: "Raah e Hidayath",
    kind: "Islamic web app",
    text: "The Quran with audio, translation and tafseer, hadith books, prayer times, Qibla and duas, in many languages.",
    url: "https://www.raahehidayath.online/",
    image: raahShot.url,
    logo: { src: raahMark.url, width: 240, height: 240 },
  },
  {
    name: "Euphoria",
    kind: "Islamic web app",
    text: "A calm space for a peaceful heart, with prayer times, a digital Mushaf, sadaqah and gentle reminders chosen for how you feel.",
    url: "https://euphoriabysawaa.netlify.app/",
    image: euphoriaShot.url,
  },
  {
    name: "Al-Mumin",
    kind: "Islamic knowledge",
    text: "An elegant archive on family life in Islam: the rights of parents, the bonds of kinship, marriage and raising children.",
    url: "https://qalbdigital.netlify.app/",
    image: qalbShot.url,
  },
  {
    name: "Noor e Hayat",
    kind: "Personal Islamic site",
    text: "The Way of Life: my personal Islamic page with a favourite dua, hadith and quote, and reflections on the beauty of Islam.",
    url: "https://noorehayat.netlify.app/",
    image: noorShot.url,
  },
];

/** Address without "https://", "www." or the trailing slash, for showing next to a link. */
export function siteHost(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}
