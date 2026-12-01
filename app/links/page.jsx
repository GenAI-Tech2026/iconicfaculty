import { getActiveLinks } from "../../lib/links-store";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { LinksBoard } from "./LinksBoard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Iconic Faculty — Free PDFs & Official Links",
  description: "All Iconic Faculty links, lectures, formula PDFs & WhatsApp channels in one place.",
  alternates: { canonical: "/links" },
};

export default async function LinksPage() {
  const links = await getActiveLinks();
  return (
    <>
      <Navbar />
      <LinksBoard links={links} />
      <Footer />
    </>
  );
}
