// Aligns each bio margin note with the phrase that cites it and draws the leader lines.
(function () {
  const home = document.getElementById("home");
  const notesBox = home && home.querySelector(".margin-notes");
  if (!notesBox) return;

  const bio = home.querySelector(".bio");
  const svg = home.querySelector(".leaders");
  const notes = [...notesBox.querySelectorAll(".note")];
  const anchors = notes.map((note) => bio.querySelector(`a[data-paper="${note.dataset.paper}"]:not(.inote)`));
  const GAP = 16;
  const ANCHOR = 9;

  function place() {
    if (getComputedStyle(notesBox).display === "none") return;
    const homeRect = home.getBoundingClientRect();
    const boxRect = notesBox.getBoundingClientRect();
    const bioRect = bio.getBoundingClientRect();

    const items = notes.map((note, i) => {
      const line = anchors[i].getClientRects()[0];
      const mid = line.top + line.height / 2 - boxRect.top;
      return { note, mid, want: mid - ANCHOR, h: note.offsetHeight };
    });

    // Merge colliding notes into clusters centred on their anchors, so a stack sits beside its lines.
    const clusters = items.map((item) => ({ items: [item], top: item.want, h: item.h }));
    for (let merged = true; merged; ) {
      merged = false;
      for (const c of clusters) {
        let offset = 0;
        let sum = 0;
        for (const item of c.items) {
          sum += item.want - offset;
          offset += item.h + GAP;
        }
        c.top = Math.max(0, sum / c.items.length);
        c.h = offset - GAP;
      }
      for (let i = 0; i + 1 < clusters.length; i++) {
        if (clusters[i].top + clusters[i].h + GAP > clusters[i + 1].top) {
          clusters[i].items.push(...clusters[i + 1].items);
          clusters.splice(i + 1, 1);
          merged = true;
          break;
        }
      }
    }

    const x0 = bioRect.right - homeRect.left + 14;
    const x1 = boxRect.left - homeRect.left - 10;
    const dy = boxRect.top - homeRect.top;
    let paths = "";
    let bottom = 0;
    for (const c of clusters) {
      let top = c.top;
      for (const item of c.items) {
        item.note.style.top = top + "px";
        paths += `<path data-paper="${item.note.dataset.paper}" d="M${x0} ${item.mid + dy} H${x1 - 16} L${x1} ${top + ANCHOR + dy}"/>`;
        top += item.h + GAP;
      }
      bottom = top - GAP;
    }
    notesBox.style.minHeight = bottom + "px";
    svg.innerHTML = paths;
  }

  const light = (event, on) => {
    const target = event.target.closest("[data-paper]");
    if (!target) return;
    home.querySelectorAll(`[data-paper="${target.dataset.paper}"]`).forEach((el) => el.toggleAttribute("data-lit", on));
  };
  home.addEventListener("pointerover", (e) => light(e, true));
  home.addEventListener("pointerout", (e) => light(e, false));
  home.addEventListener("focusin", (e) => light(e, true));
  home.addEventListener("focusout", (e) => light(e, false));

  window.addEventListener("resize", place);
  document.fonts.ready.then(place);
  place();
})();
