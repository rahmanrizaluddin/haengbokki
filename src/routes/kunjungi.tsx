import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
export const Route = createFileRoute("/kunjungi")({ component: KunjungiRedirect });
function KunjungiRedirect() { useEffect(() => { window.location.replace("/#ruang-makan"); }, []); return <main className="redirect-page">Informasi ruang makan tersedia di beranda… <a href="/#ruang-makan">Lanjutkan</a></main>; }
