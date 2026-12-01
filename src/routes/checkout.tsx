import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
export const Route = createFileRoute("/checkout")({ component: CheckoutRedirect });
function CheckoutRedirect() { useEffect(() => { window.location.replace("https://haengbokki.pages.dev/"); }, []); return <main className="redirect-page">Pemesanan dipindahkan ke website Haengbokki… <a href="https://haengbokki.pages.dev/">Lanjutkan</a></main>; }
