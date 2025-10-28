const generateBtn = document.querySelector(".btn-generate");
const palettes = document.querySelector(".palettes");
const message = document.querySelector(".message");
const colorVal = document.getElementById("ColorVal");

// Function to generate random palette
const generatePalette = () => {
  palettes.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    let randomColor = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0");
    randomColor = `#${randomColor}`;

    const palette = document.createElement("div");
    palette.classList.add("palette");
    palette.innerHTML = `
      <div class="color" style="background-color: ${randomColor};"></div>
      <h3>${randomColor}</h3>
    `;

    // Add click listener with palette reference
    palette.addEventListener("click", () => copyColor(randomColor, palette));

    palettes.appendChild(palette);
  }
};

// Function to copy color and make text bold
const copyColor = (color, paletteElement) => {
  navigator.clipboard.writeText(color).then(() => {
    colorVal.innerText = color;
    message.style.transform = "scale(1)";
    setTimeout(() => (message.style.transform = "scale(0)"), 3000);

    // Make clicked palette's text bold
    const colorText = paletteElement.querySelector("h3");
    colorText.style.fontWeight = "700"; 

    // Remove bold from other palettes
    document.querySelectorAll(".palette h3").forEach((el) => {
      if (el !== colorText) el.style.fontWeight = "400"; 
    });
  });
};


generateBtn.addEventListener("click", generatePalette);
document.body.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    generatePalette();
  }
});

// Initialize on load
generatePalette();
