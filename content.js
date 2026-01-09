const button = document.createElement("button");
button.id = "backToTopBtn";
button.setAttribute("aria-label", "Back to top");

const iconUrl = chrome.runtime.getURL("button.png");
button.style.backgroundImage = `url("${iconUrl}")`;

button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

document.body.appendChild(button);

const toggle = () => {
    button.style.display = window.scrollY > 200 ? "block" : "none";
};

toggle();
window.addEventListener("scroll", toggle);
