# elvisperlika.github.io

Blog scritto con [Quarkdown](https://quarkdown.com), pubblicato su https://elvisperlika.github.io a ogni push su `main`.

## Scrivere un post

Crea un file in `src/blog/` con la data davanti al nome (i post sono ordinati per nome, dal più recente), ad esempio `src/blog/2026-12-10-titolo.qd`:

```
.docname {Titolo del post}
.include {../post.qd}
.post date:{10 dicembre 2026}

Testo del post...
```

## Anteprima in locale

```
quarkdown c src/main.qd -o out --out-name site -p -w
```
