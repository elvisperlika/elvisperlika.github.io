// Home: l'indice a destra nasce da tutti i titoli della pagina, compresi quelli dei post inclusi (e nascosti) nelle anteprime.
// Lo sistemo prima che Quarkdown lo mostri: sotto "Blog" restano solo i titoli dei post e i sottotitoli nascosti spariscono.
(() => {
    const template = document.getElementById("sidebar-template");
    if (!template) return;

    const toc = template.content;
    const entry = (id) => id && toc.querySelector(`li[data-target-id="${CSS.escape(id)}"]`);

    // La voce del titolo di sezione (h2) che precede l'elemento.
    const sectionEntry = (el) => {
        while (el && el.tagName !== "H2") el = el.previousElementSibling;
        return el && entry(el.id);
    };

    const fill = (parent, items) => {
        if (!parent || !items.length) return;
        let list = parent.querySelector(":scope > ol");
        if (!list) {
            list = document.createElement("ol");
            parent.append(list);
        }
        list.replaceChildren(...items);
    };

    // Post: stacca le voci dei titoli dei post (senza i loro sottotitoli), poi toglie le voci dei titoli nascosti.
    const titles = [...document.querySelectorAll(".post-preview > h3:first-of-type")].map((h) => entry(h.id)).filter(Boolean);
    titles.forEach((li) => { li.querySelector("ol")?.remove(); li.remove(); });
    document.querySelectorAll(".post-preview :is(h1, h2, h3, h4, h5, h6)").forEach((h) => entry(h.id)?.remove());
    fill(sectionEntry(document.querySelector(".post-item")), titles);
})();
