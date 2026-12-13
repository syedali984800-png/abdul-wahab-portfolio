// The owner's websites, in display order. The first three are the ones featured on the home page.
import baitUlNoorShot from "@/assets/projects/bait-ul-noor-website.jpg.asset.json";
import heartsMark from "@/assets/projects/hearts-of-islam-mark.png.asset.json";
import heartsShot from "@/assets/projects/hearts-of-islam-website.jpg.asset.json";
import islamicHopeMark from "@/assets/projects/islamic-hope-mark.png.asset.json";
import islamicHopeShot from "@/assets/projects/islamic-hope-website.jpg.asset.json";
import loverOfDeenMark from "@/assets/projects/lover-of-deen-mark.png.asset.json";
import loverOfDeenShot from "@/assets/projects/lover-of-deen-website.jpg.asset.json";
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
    name: "Islamic World",
    kind: "Islamic knowledge",
    text: "A space for exploring the teachings, history and wisdom of Islam, with seerah, duas and hadiths.",
    url: "https://heartsofislam.netlify.app/",
    image: heartsShot.url,
    logo: { src: heartsMark.url, width: 600, height: 119 },
  },
  {
    name: "Islamic Hope",
    kind: "Islamic resources",
    text: "Articles, resources and a blog on key Islamic topics, with the Quran to read and listen to.",
    url: "https://islamicwayofdeen.netlify.app/",
    image: islamicHopeShot.url,
    logo: { src: islamicHopeMark.url, width: 600, height: 175 },
  },
  {
    name: "Bait ul Noor",
    kind: "Guide to Islam",
    text: "A modern guide to Islam: a contemporary resource for exploring its beauty and wisdom.",
    url: "https://baitulnoor.netlify.app/",
    image: baitUlNoorShot.url,
  },
];

/** Address without "https://", "www." or the trailing slash, for showing next to a link. */
export function siteHost(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}
