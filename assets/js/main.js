(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function activeTheme() {
    return root.dataset.theme || (mediaQuery.matches ? "dark" : "light");
  }

  function updateToggle(theme) {
    if (!toggle) return;
    var isDark = theme === "dark";
    toggle.setAttribute("aria-label", isDark ? "切换浅色模式" : "切换深色模式");
    toggle.setAttribute("title", isDark ? "切换浅色模式" : "切换深色模式");
    toggle.setAttribute("aria-pressed", String(isDark));
  }

  function updateThemeColor(theme) {
    if (themeColor) {
      themeColor.setAttribute("content", theme === "dark" ? "#121514" : "#f7f4ee");
    }
  }

  if (toggle) {
    updateToggle(activeTheme());
    updateThemeColor(activeTheme());

    toggle.addEventListener("click", function () {
      var nextTheme = activeTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      updateToggle(nextTheme);
      updateThemeColor(nextTheme);
      try {
        localStorage.setItem("theme", nextTheme);
      } catch (error) {}
    });
  }

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", function () {
      if (!root.dataset.theme) {
        updateToggle(activeTheme());
        updateThemeColor(activeTheme());
      }
    });
  }

  document.querySelectorAll(".article-content pre").forEach(function (pre) {
    var wrapper = document.createElement("div");
    wrapper.className = "code-block";
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-code";
    button.textContent = "复制";
    button.setAttribute("aria-label", "复制代码");
    wrapper.appendChild(button);

    button.addEventListener("click", function () {
      var code = pre.querySelector("code");
      var text = code ? code.innerText : pre.innerText;

      if (!navigator.clipboard) {
        button.textContent = "复制失败";
        return;
      }

      navigator.clipboard.writeText(text).then(function () {
        button.textContent = "已复制";
        window.setTimeout(function () {
          button.textContent = "复制";
        }, 1600);
      }).catch(function () {
        button.textContent = "复制失败";
      });
    });
  });

  document.querySelectorAll('.article-content a[href^="http"]').forEach(function (link) {
    if (link.hostname !== window.location.hostname) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
})();
