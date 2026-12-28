// const BASE = window.location.hostname === "rillh.github.io"
  // ? "/HMFC-Investigative-Identification-Lineup/"
  // : "/";
// for local use, use YOUR repo filepath
const BASE = "C:/Users/golde/Documents/GitHub/HMFC-Investigative-Identification-Lineup/";

class myNav extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <nav>
        <ul>
          <li><a href = "${BASE}index.html">Home</a></li>
          <li><a href = "${BASE}src/pages/entity_list.html">Entities</a></li>
          <li>
            <label class="switch">
              <input type="checkbox" id = "darkmode-toggle">
              <span class="slider"></span>
            </label>
          </li>
        </ul>
      </nav>
    `;
    const toggle = document.getElementById("darkmode-toggle");
    const saved = localStorage.getItem("dark-mode");

    if (saved === "true") {
      document.body.classList.add("dark-mode");
      toggle.checked = true;
    }

    toggle.addEventListener("change", () => {
      const isDark = toggle.checked;
      document.body.classList.toggle("dark-mode", isDark);
      localStorage.setItem("dark-mode", String(isDark));
    });
  }
}
customElements.define('my-nav', myNav);
