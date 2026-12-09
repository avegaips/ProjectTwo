const themeBtn = document.querySelector("#themeBtn");
if (themeBtn){
    themeBtn.addEventListener("click", () => {
        const root = document.documentElement;
        const goDark = root.getAttribute("data-bs-theme") !== "dark";
        root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
        themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
        themeBtn.setAttribute("aria-pressed", goDark);
    });
}
//Card HTML function to generate the HTML for each item in the items array
function cardHTML(item) {
    return `
        <div class="col-12 md:col-6 lg:col-3">
            <div class="card h-100">
                <div class="card-body d-flex flex-column">
                    <h2 class="card-title">${item.title}</h2>
                    <p class="card-text">(${item.category})</p>
                    <img class="rounded-5" src="${item.image || 'images/placeholder.jpg'}" alt="${item.title}">
                    <p class="card-text">${item.description || ''}</p>
                    <p class="card-text">Prep Time: ${item.prepTime || ''}</p>
                    <p class="card-text">Flavours: ${item.flavour || ''}</p>
                    <button type="button" class="btn-solid theme-primary mt-auto save-btn" 
                        data-id="${item.id}" aria-pressed="false">Save</button>
                </div>
            </div>
        </div>`;
}

const recipeList = document.querySelector("#recipeList");

if (recipeList) {
    recipeList.innerHTML = items.map(cardHTML).join("");


    const savedIds = [];
    const savedCount = document.querySelector("#savedCount");

    recipeList.addEventListener("click", (event) => {
        const btn = (event.target.closest(".save-btn"));
        if (!btn) return;

        const id = Number(btn.dataset.id);
        const isSaved = btn.classList.toggle("is-saved");
        btn.textContent = isSaved ? "Saved" : "Save";
        btn.setAttribute("aria-pressed", isSaved);

        if (isSaved) {
            savedIds.push(id);
        } else {
            savedIds.splice(savedIds.indexOf(id), 1);
        }
        savedCount.textContent = savedIds.length;
    });
}

//Live Character Count for Contact Form

const textArea = document.querySelector("#textArea");
const charCount = document.querySelector("#charCount");

if (textArea && charCount) {
    textArea.addEventListener("input", () => {
        charCount.textContent = textArea.value.length;
    });
}
//Hide Details/Ingredients Button on details page

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

if (note && noteBtn) {
    noteBtn.addEventListener("click", () => {
        const isHidden = note.classList.toggle("d-none");

        noteBtn.textContent = isHidden ? "Show Ingredients" : "Hide Ingredients";
        noteBtn.setAttribute("aria-expanded", !isHidden);
    });
}   
