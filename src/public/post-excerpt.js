// Home: il testo delle card. Mette nel primo paragrafo il testo di tutto il post e lo taglia alla fine della quarta riga con i puntini, così l'anteprima è piena e si capisce che il post continua.
// Il testo diventa semplice: link e corsivi nelle card si perdono. Senza JavaScript la card mostra il primo paragrafo, fermo alla quarta riga e senza puntini.
(() => {
    const excerpts = [...document.querySelectorAll(".post-preview")].flatMap((preview) => {
        const [text, ...rest] = preview.querySelectorAll(":scope > p");
        if (!text) return [];
        const words = [text, ...rest].map((p) => p.textContent).join(" ").split(/\s+/).filter(Boolean);
        rest.forEach((p) => p.remove());
        // Dopo i paragrafi il post ha altro (un elenco, del codice, un titolo) che la card non mostra: i puntini ci vogliono anche se il testo sta tutto.
        const more = text.nextElementSibling !== null;
        return [{ text, words, more }];
    });

    // Mostra le prime n parole e dice se stanno nelle quattro righe (2px di tolleranza per gli arrotondamenti).
    // Il confronto è con il max-height e non con l'altezza del paragrafo: con una riga sola il capolettera sporge sotto e sembrerebbe che il testo non stia.
    const show = ({ text, words, more }, n) => {
        const cut = n < words.length || more;
        text.textContent = cut ? words.slice(0, n).join(" ").replace(/[.,;:!?]+$/, "") + "…" : words.join(" ");
        const limit = parseFloat(getComputedStyle(text).maxHeight) || Infinity;
        return text.scrollHeight < limit + 2;
    };

    // Ricerca binaria del numero massimo di parole che stanno nelle quattro righe.
    const fit = (excerpt) => {
        if (show(excerpt, excerpt.words.length)) return;
        let fits = 0, overflows = excerpt.words.length;
        while (overflows - fits > 1) {
            const n = (fits + overflows) >> 1;
            if (show(excerpt, n)) fits = n;
            else overflows = n;
        }
        show(excerpt, fits);
    };

    // Le righe cambiano quando arrivano i font e quando cambia la larghezza della pagina.
    const fitAll = () => excerpts.forEach(fit);
    fitAll();
    document.fonts.addEventListener("loadingdone", fitAll);
    document.fonts.ready.then(fitAll);
    addEventListener("resize", fitAll);
})();
