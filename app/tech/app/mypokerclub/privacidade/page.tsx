import type { Metadata } from "next";
import { documentos } from "../_lib/legal";
import { textos } from "../_lib/textos";
import { PaginaDocumento } from "../_components/documento";

const d = documentos.privacidade.pt;

export const metadata: Metadata = { title: `${d.titulo} · MyPokerClub` };

export default function Pagina() {
  return <PaginaDocumento t={textos.pt} d={d} />;
}
