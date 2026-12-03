# elvisperlika.github.io

Blog scritto con [Quarkdown](https://quarkdown.com), pubblicato su https://elvisperlika.github.io a ogni push su `main`.

## Scrivere un post

Crea un file in `src/blog/` con la data davanti al nome (i post sono ordinati per nome, dal più recente), ad esempio `src/blog/2026-12-10-titolo.qd`:

```
.docname {Titolo del post}
.include {../post.qd}
.post date:{December 10, 2026}

Testo del post...
```

## Progetti

Sono elencati in `src/main.qd`, sotto `## Projects`: per aggiungerne uno copia un elemento della lista e cambia nome, link, linguaggio e descrizione. Come linguaggi metti quelli che su GitHub pesano almeno il 10% della repo, al massimo tre, separati da virgole (`.text {Vue, TypeScript} classname:{lang}`).

## Esperienze e contatti

Le esperienze vanno in `src/main.qd`, sotto `## Experience` (per ora vuota): un elemento della lista per ognuna, dalla più recente, dentro un container `experience`, con ruolo e azienda in grassetto, le date in `.text {...} classname:{when}` e una riga di descrizione sotto:

```
.container classname:{experience}
    - **Role, Company** .text {2024 – now} classname:{when}

      One or two lines on what you did there.
```

I contatti sono in `src/main.qd`, sotto `## Let's connect`.

## Tema

Colori, font e stile sono in `src/public/theme.css`, che viene copiato nella radice del sito e importato da ogni pagina. Il sito ha solo il tema chiaro.

## Anteprima in locale

```
quarkdown c src/main.qd -o out --out-name site -p -w
```
