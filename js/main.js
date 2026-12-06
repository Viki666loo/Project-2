const recipeList = document.querySelector("#recipeList");
//Creates one bread card.
function cardHTML(item) {
    let recipeLink = "";

    if (item.id === 1) {
        recipeLink = `
            <a class="btn-solid theme-primary" href="detail.html">View Recipe</a>
            `;
    }else {
        recipeLink = `
            <button type="button" class="btn-subtle theme-secondary" disabled> Recipe Coming Soon </button>
            `;
    }
    return `
        <div class="col-12 md:col-6 lg:col-4">
            <article class="card h-100">
                <img src="${item.image}" alt="${item.title}">
                <div class="card-body d-flex flex-column">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <p>${item.category}</p>
                    <p>Difficulty: ${item.difficulty}</p>
                    <p>Servings: ${item.servings}</p>

                    <div class="d-flex flex-wrap gap-2 mt-auto">
                        ${recipeLink}
                        <button type="button" class="btn-subtle theme-secondary save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
                    </div>
                </div>
            </article>
        </div>
    `;
}  

if (recipeList) {
    recipeList.innerHTML = items.map(cardHTML).join("");
}

const themeBtn=document.querySelector("#themeBtn");
const html=document.querySelector("html");

//Switches between light and dark mode.
function toggleTheme() {
    if (html.getAttribute("data-bs-theme") === "light"){
        html.setAttribute("data-bs-theme","dark");
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute("aria-pressed","true");
    } else {
        html.setAttribute("data-bs-theme","light");
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute("aria-pressed","false");
    }
}

    if (themeBtn) {
        themeBtn.addEventListener("click", toggleTheme);
    }

const savedCount = document.querySelector("#savedCount");

// Save button
function toggleSave(event) {
    const button = event.target.closest(".save-btn");

    if (!button) {
        return;
    }

    const card = button.closest(".card");
    card.classList.toggle("is-saved");

    if (card.classList.contains("is-saved")) {
        button.textContent = "Saved";
        button.setAttribute("aria-pressed", "true");
    } else {
        button.textContent = "Save";
        button.setAttribute("aria-pressed", "false");
    }

    savedCount.textContent = recipeList.querySelectorAll(".is-saved").length;
}

if (recipeList) {
    recipeList.addEventListener("click", toggleSave);
}

const readMoreBtn = document.querySelector("#readMoreBtn");
const moreInfo = document.querySelector("#moreInfo");

//Shows and hides button
function toggleReadMore() {
    moreInfo.classList.toggle("d-none");

    if (moreInfo.classList.contains("d-none")) {
        readMoreBtn.textContent = "Read More";
        readMoreBtn.setAttribute("aria-expanded", "false");
    } else {
        readMoreBtn.textContent = "Read Less";
        readMoreBtn.setAttribute("aria-expanded", "true");
    }
}

if (readMoreBtn && moreInfo) {
    readMoreBtn.addEventListener("click", toggleReadMore);
}

const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

//Updates character count for contact form.
function updateCharCount() {
    charCount.textContent = message.value.length;
}

if (message && charCount) {
    message.addEventListener("input", updateCharCount);
    updateCharCount();
}

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

//shows a demo message
function handleFormSubmit(event) {
    event.preventDefault();
    formStatus.textContent = "Thank you for your message! This is a class project, so the form does not send messages.";
}

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", handleFormSubmit);
}