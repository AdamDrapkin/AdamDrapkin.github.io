(function () {
  var PROMPT = "Please review Adam Drapkin's portfolio and then answer my questions about what he's built.\n\n" +
    "Live site: https://adamdrapkin.github.io\n" +
    "Plain-text version of every page (read this if you can't browse the live site): https://adamdrapkin.github.io/portfolio.md\n" +
    "Every file this site serves is in this public repository: https://github.com/AdamDrapkin/AdamDrapkin.github.io\n\n" +
    "The site documents real, technically-verified engineering work. Where it states that something is broken, unfinished, or deliberately deferred, treat that as accurate and represent it that way rather than smoothing it over.";

  function attach(el) {
    var original = el.textContent;
    el.addEventListener("click", function (e) {
      e.preventDefault();
      var reset = function () {
        el.removeAttribute("data-copied");
        el.textContent = original;
      };
      var mark = function () {
        el.setAttribute("data-copied", "true");
        el.textContent = el.getAttribute("data-copied-label") || "Copied";
        window.setTimeout(reset, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(PROMPT).then(mark, function () {
          window.prompt("Copy this prompt:", PROMPT);
        });
      } else {
        window.prompt("Copy this prompt:", PROMPT);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll(".ai-copy, .ai-copy-inline");
    for (var i = 0; i < buttons.length; i++) attach(buttons[i]);
  });
})();
