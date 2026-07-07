# KrajobrazMC ItemShop

Nowoczesny sklep internetowy dla serwera Minecraft **KrajobrazMC**, zintegrowany
z systemem płatności **YShop** przez REST API. Zbudowany w React + TypeScript +
Vite + Tailwind CSS + Framer Motion.

## Szybki start

```bash
npm install
cp .env.example .env    # uzupełnij własnymi danymi z panelu YShop
npm run dev
```

Build produkcyjny:

```bash
npm run build
npm run preview
```

## Konfiguracja YShop

Dane API znajdują się w `src/config.ts` (z fallbackiem na zmienne środowiskowe
z `.env`):

```ts
export const YSHOP_CONFIG = {
  API_URL: "...",
  API_KEY: "...",
  SHOP_ID: "...",
};
```

**Zalecenie bezpieczeństwa:** klucz API w kodzie frontendowym jest widoczny w
przeglądarce. Dla produkcji rozważ postawienie prostego proxy backendowego,
które trzyma `API_KEY` po swojej stronie, a frontend odpytuje tylko to proxy.

### Endpointy używane przez frontend (`src/api/yshop.ts`)

| Akcja | Endpoint |
|---|---|
| Lista kategorii | `GET /shops/{shopId}/categories` |
| Lista produktów | `GET /shops/{shopId}/products?category=...` |
| Szczegóły produktu | `GET /shops/{shopId}/products/{id}` |
| Utworzenie zamówienia | `POST /shops/{shopId}/orders` |
| Statystyki (panel admina) | `GET /shops/{shopId}/stats` |
| Dodanie produktu (panel admina) | `POST /shops/{shopId}/products` |

Jeśli Twoje realne API YShop ma inne ścieżki lub kształt odpowiedzi, wystarczy
zmienić stałe `ENDPOINTS` oraz typy w `src/types/index.ts` — reszta aplikacji
korzysta wyłącznie z tej jednej warstwy.

### Webhooki

Frontend **nie** odbiera webhooków (to zadanie backendu). Szkielet obsługi
webhooka YShop (weryfikacja podpisu, aktualizacja zamówienia, nadanie rangi na
serwerze) znajduje się w komentarzu na dole pliku `src/api/yshop.ts`.

## Struktura projektu

```
src/
  api/yshop.ts          — cały klient REST API YShop
  config.ts              — API_URL / API_KEY / SHOP_ID + dane serwera
  context/                — CartContext (koszyk), AuthContext (nick MC)
  hooks/                  — useProducts, useCategories, useCheckout
  components/
    layout/               — Navbar, Footer, Layout
    home/                 — Hero, CategoryGrid
    product/               — ProductCard, ProductGrid
    cart/                  — CartItemRow, DiscountForm
    ui/                    — Loader, ErrorState, GlowCard
  pages/                  — Home, Categories, Category, Product, Cart,
                             Login, FAQ, Contact, Terms, Privacy, 404
  pages/admin/             — panel administracyjny (statystyki, produkty,
                             kategorie, dodawanie produktu)
```

## Panel admina

Dostępny pod `/admin` (w produkcji warto dodać do niego uwierzytelnianie —
obecnie jest to szkielet UI korzystający z tych samych endpointów API co sklep).

## Wydajność

- Code splitting per-strona (`React.lazy` + `Suspense`) i per-vendor (Vite
  `manualChunks`).
- `loading="lazy"` na wszystkich obrazach produktów.
- Minimalne, atomowe komponenty — łatwe do dalszego tree-shakingu.

## SEO

Meta title, meta description, Open Graph i favicon skonfigurowane w
`index.html`. Podmień `og-image.png` w `public/` na własną grafikę promocyjną
sklepu (zalecane 1200×630px).
