// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { pageMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import ui from "@/components/home.module.css";

export const metadata = pageMetadata({
  canonical: "/replay",
  title: "Strategy replay · KalshiBot",
  description: "Compare simulated bots across six fictional samples. Inspect draws, trading fees and AI costs, then repeat the example in Python.",
});

export default function Replay() {
  return <main className={ui.home}><Hero /></main>;
}
