import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
export const Route = createFileRoute("/menu")({ component: MenuRedirect });
function MenuRedirect() { useEffect(() => { window.location.replace("https://haengbokki.pages.dev/"); }, []); return <main className="redirect-page">Menu dan harga tersedia di website pemesanan Haengbokki… <a href="https://haengbokki.pages.dev/">Lanjutkan</a></main>; }
