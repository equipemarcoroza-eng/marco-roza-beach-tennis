import { createFileRoute } from "@tanstack/react-router";

// Porta de entrada do Estudo Beach Park (confidencial): leva ao sistema da Equipe,
// onde ficam o login e os dados. Fora do sitemap e dos buscadores.
const DESTINO = "https://equipemr.marcoroza.com.br/beachpark";

export const Route = createFileRoute("/beachpark")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () =>
        new Response(null, {
          status: 302,
          headers: {
            Location: DESTINO,
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow",
          },
        }),
    },
  },
});
