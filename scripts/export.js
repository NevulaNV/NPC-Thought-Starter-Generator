document.getElementById("close-text-export").addEventListener("click", () => {closeModal("text-export-lightbox")});
//document.getElementById("export-text").addEventListener("click", exportText());

function closeModal(lightbox) {
    document.getElementById(lightbox).style.display = "none";
    document.getElementById("lightbox-screen").style.display = "none";
}

function openModal(lightbox) {
    document.getElementById(lightbox).style.display = "block";
    document.getElementById("lightbox-screen").style.display = "block";
}

function closeLightboxes() {
    let lightboxes = document.getElementsByClassName("lightbox");
    for (let i = 0; i < lightboxes.length; i++) {
        closeModal(lightboxes[i].id);
    }
}


function exportText() {
    // Gather generated content. Locked results are included (they used to be left out).
    let toGen = {};
    generators.forEach(e => {
        let pre = e["prefix"];
        if (!document.getElementById(pre + "-check").checked || !generatedPrefixes.has(pre)) return;
        let category = e["category"];
        let toAdd = [displayName(pre), document.getElementById(pre).innerHTML];
        if (!toGen.hasOwnProperty(category)) {
            toGen[category] = [];
        }
        if (pre == "element") {
            toAdd[1] += " " + document.getElementById("element-description").innerHTML;
        }
        if (pre == "tarot") {
            toAdd[1] += " (" + document.getElementById("tarot-description").innerHTML + ")";
        }
        toGen[category].push(toAdd);
        (e["child-generators"] || []).forEach(c => {
            toGen[category].push([c["name"], document.getElementById(c["prefix"]).innerHTML]);
        });
    });

    const heading = key => key.replace(/-/g, " ").toUpperCase();
    // "<ul><li>a</li><li>b</li></ul>" -> ["a", "b"]; anything else -> a single string
    const listItems = html => {
        if (!html.includes("<li>")) return null;
        return html.split("<li>").slice(1).map(x => x.replace(/<\/li>.*$/s, "").trim());
    };
    const toText = html => {
        const d = document.createElement("div");
        d.innerHTML = html;
        return d.textContent.trim();
    };

    let prompt = document.getElementById("prompt").value;
    let link = shareURL();

    // Formatted
    let rtf = "";
    if (prompt != "") {
        rtf += `<div><h4>PROMPT</h4><div>${escapeHTML(prompt)}</div></div><br>`
    }
    for (const [key, value] of Object.entries(toGen)) {
        rtf += `<div><h4>${heading(key)}</h4>`
        value.forEach(e => {
            rtf += `<div><strong>${titleCase(e[0])}</strong>: ${e[1]}</div>`;
        });
        rtf += `</div><br>`
    }
    rtf += `<div><a href="${escapeHTML(link)}">Open this NPC in the generator</a></div>`;

    // Plain text
    let plain = "";
    if (prompt != "") {
        plain += `PROMPT\n${prompt}\n\n`
    }
    for (const [key, value] of Object.entries(toGen)) {
        plain += `${heading(key)}\n`
        value.forEach(e => {
            let items = listItems(e[1]);
            let plainValue = items ? items.map(i => "\n- " + toText(i)).join("") : toText(e[1]);
            plain += `${titleCase(e[0])}: ${plainValue}\n`;
        });
        plain += `\n`
    }
    plain += `Link: ${link}`;

    // Markdown
    let md = "";
    let name = generatedPrefixes.has("nameroot") && document.getElementById("nameroot-check").checked
        ? document.getElementById("nameroot").textContent : "NPC";
    md += `# ${name}\n\n`;
    if (prompt != "") {
        md += `> ${prompt.replace(/\n/g, "\n> ")}\n\n`;
    }
    for (const [key, value] of Object.entries(toGen)) {
        md += `## ${titleCase(key.replace(/-/g, " "))}\n\n`;
        value.forEach(e => {
            let items = listItems(e[1]);
            if (items) {
                md += `- **${titleCase(e[0])}**:\n` + items.map(i => `  - ${toText(i)}`).join("\n") + "\n";
            } else {
                md += `- **${titleCase(e[0])}**: ${toText(e[1])}\n`;
            }
        });
        md += "\n";
    }
    md += `[Open in the generator](${link})\n`;

    // JSON
    let data = { prompt: prompt || null, link: link, results: {} };
    for (const [key, value] of Object.entries(toGen)) {
        data.results[key] = {};
        value.forEach(e => {
            let items = listItems(e[1]);
            data.results[key][e[0]] = items ? items.map(toText) : toText(e[1]);
        });
    }

    document.getElementById("rtf").innerHTML = rtf;
    document.getElementById("plaintext").textContent = plain.trim();
    document.getElementById("markdown").textContent = md.trim();
    document.getElementById("json").textContent = JSON.stringify(data, null, 2);
    openModal("text-export-lightbox");
}


/// COPY AND PASTE

document.getElementById("copy-rtf").addEventListener('click', () => {autoCopy("rtf")});
document.getElementById("copy-plaintext").addEventListener('click', () => {autoCopy("plaintext")});
document.getElementById("copy-markdown").addEventListener('click', () => {autoCopy("markdown")});
document.getElementById("copy-json").addEventListener('click', () => {autoCopy("json")});

function autoCopy(divId) {
    let textToCopy = document.getElementById(divId);
    let alert = document.getElementById("alert-" + divId);
    if (navigator.clipboard && window.ClipboardItem && divId == "rtf") {
        const html = new Blob([textToCopy.innerHTML], {type: "text/html"});
        const text = new Blob([textToCopy.innerText], {type: "text/plain"});
        navigator.clipboard.write([new ClipboardItem({"text/html": html, "text/plain": text})]).catch(() => legacyCopy(textToCopy));
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy.textContent).catch(() => legacyCopy(textToCopy));
    } else {
        legacyCopy(textToCopy);
    }
    alert.classList.add("show");
    alert.classList.remove("hide");
    setTimeout(() => {
        alert.classList.add("hide");
        alert.classList.remove("show");
    },5000)
}

function legacyCopy(el) {
    window.getSelection().selectAllChildren(el);
    document.execCommand("copy");
    window.getSelection().removeAllRanges();
}
