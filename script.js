// scroll animation
const items = document.querySelectorAll(".media");

function reveal() {
  items.forEach(item => {
    const top = item.getBoundingClientRect().top;
    const h = window.innerHeight;
    if (top < h - 80) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// popup
function openPopup(id) {
  document.getElementById(id).style.display = "flex";
}

function closePopup(id) {
  document.getElementById(id).style.display = "none";

  

  
}
