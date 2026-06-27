let btnState = "all";
let extensions = [];
let isDark = false;

// Dark mode toggle
const modeBtn = document.getElementById("mode-btn");
const modeIcon = document.getElementById("mode-icon");
const modeLogo = document.getElementById("mode-logo");

modeBtn.addEventListener("click", () => {
  isDark = !isDark;
  document.body.classList.toggle("dark", isDark);
  modeIcon.src = isDark
    ? "./assets/images/icon-sun.svg"
    : "./assets/images/icon-moon.svg";
  modeIcon.alt = isDark ? "sun" : "moon";
  modeLogo.src = isDark
    ? "./assets/images/logo-dark.svg"
    : "./assets/images/logo.svg";
});

// Fetch and render data from JSON
async function loadExtensions() {
  const res = await fetch("./data.json");
  extensions = await res.json();
  renderCards(extensions);
}

// Render cards based on filter
function renderCards(data) {
  const list = document.getElementById("list");
  list.innerHTML = "";

  const filtered = data.filter((ext) => {
    if (btnState === "active") return ext.isActive === true;
    if (btnState === "inactive") return ext.isActive === false;
    return true;
  });

  filtered.forEach((ext, index) => {
    const li = document.createElement("li");
    li.classList.add("card");

    li.innerHTML = `
      <div class="extension-card">
        <div>
          <img src="${ext.logo}" alt="${ext.name}" width="50" />
        </div>
        <div>
          <h2>${ext.name}</h2>
          <p>${ext.description}</p>
        </div>
      </div>
      <div class="btn-container">
        <button class="remove-btn" data-index="${index}">Remove</button>
        <div class="toggle-btn ${ext.isActive ? "active" : ""}" data-index="${index}">
          <div class="white-circle"></div>
        </div>
      </div>
    `;

    list.appendChild(li);
  });

  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const i = e.target.dataset.index;
      extensions.splice(i, 1);
      renderCards(extensions);
    });
  });

  document.querySelectorAll(".toggle-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const i = e.currentTarget.dataset.index;
      extensions[i].isActive = !extensions[i].isActive;
      renderCards(extensions);
    });
  });
}

// Filter buttons
const buttons = document.querySelectorAll(".btn");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    btnState = btn.textContent.toLowerCase();
    renderCards(extensions);
  });
});

loadExtensions();