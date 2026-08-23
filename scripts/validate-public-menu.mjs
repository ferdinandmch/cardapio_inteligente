import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const baseUrl = process.argv[2] ?? "http://localhost:3000";

const routes = [
  {
    slug: "demo-restaurante",
    expected: ["Atelie do Sabor", "Entradas", "Croquete de costela", "Indisponivel", "Sem imagem", "Falar no WhatsApp"],
  },
  {
    slug: "demo-vazio",
    expected: ["esta sem itens disponiveis agora", "Falar no WhatsApp"],
  },
  {
    slug: "demo-indisponivel",
    expected: ["Cardapio temporariamente indisponivel", "Falar no WhatsApp"],
  },
  {
    slug: "demo-erro",
    expected: ["Nao foi possivel exibir o cardapio", "Tentar novamente", "Falar no WhatsApp"],
  },
  {
    slug: "nao-existe",
    expected: ["Cardapio nao encontrado"],
  },
];

mkdirSync("artifacts", { recursive: true });

async function waitForRoute(url, timeoutMs = 45_000) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.status >= 200 && response.status < 600) {
        return;
      }
    } catch {
      // Keep polling until the route is really ready.
    }

    await new Promise((resolve) => setTimeout(resolve, 1_000));
  }

  throw new Error(`Route did not become ready in time: ${url}`);
}

const browser = await chromium.launch({ headless: true });

try {
  for (const route of routes) {
    const routeUrl = `${baseUrl}/${route.slug}`;

    console.log(`validating:${route.slug}`);
    await waitForRoute(routeUrl);

    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });

    await page.goto(routeUrl, {
      waitUntil: "commit",
    });

    for (const text of route.expected) {
      await page.getByText(text, { exact: false }).first().waitFor({ state: "visible" });
    }

    try {
      await page.screenshot({
        path: `artifacts/${route.slug}.png`,
        fullPage: true,
        timeout: 10_000,
      });
    } catch (error) {
      console.warn(`screenshot-skipped:${route.slug}`, error instanceof Error ? error.message : error);
    }

    await page.close();
  }

  console.log("public-menu-validation:ok");
} finally {
  await browser.close();
}
