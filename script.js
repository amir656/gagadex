// Language tabs for the banana example. No network requests; data is inline.
(function () {
  var data = {
    en: { word: "banana", roman: "buh-NAN-uh", says: "Elias says “nana!”", dir: "ltr" },
    es: { word: "plátano", roman: "also: banana, banano", says: "Elias says “tano!”", dir: "ltr" },
    ar: { word: "موز", roman: "mawz", says: "Same card, Arabic tab", dir: "rtl" },
    ja: { word: "バナナ", roman: "banana", says: "Same card, Japanese tab", dir: "ltr" },
    zh: { word: "香蕉", roman: "xiāngjiāo", says: "A little-kid way to say it: “蕉蕉”", dir: "ltr" },
    fa: { word: "موز", roman: "moz", says: "Same card, Farsi tab", dir: "rtl" }
  };

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.lang-tabs [role="tab"]'));
  var panel = document.getElementById("lang-panel");
  var word = document.getElementById("lang-word");
  var roman = document.getElementById("lang-roman");
  var says = document.getElementById("lang-says");
  if (!tabs.length || !panel) return;

  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    var d = data[tab.getAttribute("data-lang")];
    word.textContent = d.word;
    word.setAttribute("lang", tab.getAttribute("data-lang"));
    word.setAttribute("dir", d.dir);
    roman.textContent = d.roman;
    says.textContent = d.says;
    panel.setAttribute("aria-labelledby", tab.id);
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { select(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === "Home") next = tabs[0];
      else if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  });
})();
