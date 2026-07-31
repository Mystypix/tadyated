# Tady a Teď

Statický web v Astro bez CMS. Obsah stránek a seznam tatérek je přímo v `src/data/site.ts` a v jednotlivých Astro stránkách.

## Vývoj

```sh
pnpm install
pnpm dev
```

Produkční kontrola:

```sh
pnpm build
```

## Elektronické prohlášení

Formulář na `/prohlaseni` nejdříve ověřuje plnoletost. Po odeslání serverová funkce bezpečně pošle kopii vybrané tatérce a na `tetovanited@gmail.com`.

Před nasazením nastavte v Netlify proměnné z `.env.example`. Funkce používá [Resend](https://resend.com/) a adresa v `RESEND_FROM_EMAIL` musí být v Resend ověřená.

Všechny odeslané e-mailové adresy se navíc ukládají do Netlify Forms. V administraci Netlify lze odpovědi vyexportovat jako CSV pro následný dotazník spokojenosti. Ukládejte a používejte údaje pouze v souladu s platnými pravidly ochrany osobních údajů.
