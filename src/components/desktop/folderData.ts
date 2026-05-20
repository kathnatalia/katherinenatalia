import type { FolderData } from "@/components/desktop/DesktopFolder";
import lulladreamThumb from "@/assets/lulladream-hero.png";
import speakeasyThumb from "@/assets/speakeasy-hero.png";
import booksnapThumb from "@/assets/booksnap-hero.png";
import kimeeThumb from "@/assets/kimee-hero.png";
import gwsThumb from "@/assets/gws-hero.png";

// Horizontal row layout: 5 folders left-aligned, ~92px apart, starting at x=0
const ROW_SPACING = 92;
const ROW_Y = 0;

export const FOLDERS: FolderData[] = [
  {
    id: "lulladream",
    label: "LullaDream",
    sublabel: "AI Bedtime Stories",
    description: "AI-powered sleep companion for new parents",
    thumbnail: lulladreamThumb,
    color: "#C8B8E8",
    tabColor: "#A898C8",
    rotation: 0,
    defaultPos: { x: 0 * ROW_SPACING, y: ROW_Y },
    peek: [],
    year: "2024",
    role: "Product Design",
  },
  {
    id: "speakeasy",
    label: "SpeakEasy",
    sublabel: "Learn Language with AI",
    description: "Language learning app with real-time AI coaching",
    thumbnail: speakeasyThumb,
    color: "#B8D8B8",
    tabColor: "#98C098",
    rotation: 0,
    defaultPos: { x: 1 * ROW_SPACING, y: ROW_Y },
    peek: [],
    year: "2024",
    role: "UX Design",
  },
  {
    id: "booksnap",
    label: "BookSnap",
    sublabel: "Bite-Sized Reading Summary",
    description: "Snap a book cover, get instant AI-powered summaries",
    thumbnail: booksnapThumb,
    color: "#F5D4A8",
    tabColor: "#E0B878",
    rotation: 0,
    defaultPos: { x: 2 * ROW_SPACING, y: ROW_Y },
    peek: [],
    year: "2024",
    role: "Product Design",
  },
  {
    id: "kimee",
    label: "Kimee",
    sublabel: "AI Educational Platform",
    description: "Interactive EdTech platform designed for kids",
    thumbnail: kimeeThumb,
    color: "#F0C4C4",
    tabColor: "#D8A0A0",
    rotation: 0,
    defaultPos: { x: 3 * ROW_SPACING, y: ROW_Y },
    peek: [],
    year: "2024",
    role: "UX Design",
  },
  {
    id: "getwellsoon",
    label: "GetWellSoon",
    sublabel: "Healthtech Localization",
    description: "HealthTech solution for rural Laos communities",
    thumbnail: gwsThumb,
    color: "#B8D8E8",
    tabColor: "#90B8D0",
    rotation: 0,
    defaultPos: { x: 4 * ROW_SPACING, y: ROW_Y },
    peek: [],
    year: "2024",
    role: "PM · UX",
  },
];
