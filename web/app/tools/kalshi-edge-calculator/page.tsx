// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { pageMetadata } from "@/lib/metadata";
import CalculatorPage from "../CalculatorPage";

export const metadata = pageMetadata({
  canonical: "/tools/kalshi-edge-calculator",
  title: "Kalshi edge calculator · Expected value and sensitivity",
  description: "Compare a probability estimate with the full cost of a binary contract. See how fees and forecast error affect expected value.",
});

export default function Page() {
  return <CalculatorPage mode="edge" />;
}
