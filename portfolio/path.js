const btn = document.querySelector(".download");
btn.addEventListener("click", () => {
  alert("Your CV will download soon!");
});

toggle.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";

function changeBtnText(btn) {
  btn.textContent = "Clicked!";
}