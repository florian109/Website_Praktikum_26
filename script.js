document.getElementById("downloadbutton01").addEventListener("click", () => {
  const img = document.getElementById("picture01");
  const link = document.createElement("a");
  link.href = img.src;
  link.download = "image_website_florian_test.webp";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

document.getElementById("downloadbutton02").addEventListener("click", () => {
  const img = document.getElementById("picture02");
  const link = document.createElement("a");
  link.href = img.src;
  link.download = "letzter_versuch_website_florian.jpg";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

document.getElementById("downloadbutton03").addEventListener("click", () => {
  const img = document.getElementById("picture03");
  const link = document.createElement("a");
  link.href = img.src;
  link.download = "letzter_versuch_website_florian.jpg";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

const toggleButton = document.getElementById("darkmodebtn");
const icon = document.getElementById("darkmodeicon");
const text = document.getElementById("darkmodetext");
toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    icon.className = "bi bi-brightness-high";
    text.textContent = "Light Mode";
  } else {
    icon.className = "bi bi-moon";
    text.textContent = "Dark Mode";
  }
});
