const generateBtn = document.getElementById("generate");
const qrContainer = document.getElementById("qrcode");
const textInput = document.getElementById("text");
const downloadBtn = document.getElementById("downloadBtn");

generateBtn.addEventListener("click", () => {
  const text = textInput.value.trim();
  qrContainer.innerHTML = ""; // clear old QR

  if (text === "") {
    alert("Please enter text to generate QR code!");
    return;
  }

  new QRCode(qrContainer, {
    text: text,
    width: 250,
    height: 250,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H,
  });

  setTimeout(() => {
    downloadBtn.style.display = "block";
  }, 500);
});

downloadBtn.addEventListener("click", () => {
  const img =
    qrContainer.querySelector("img") || qrContainer.querySelector("canvas");
  if (!img) return alert("Generate a QR code first!");

  const link = document.createElement("a");
  link.href = img.src || img.toDataURL("image/png");
  link.download = "QRCode.png";
  link.click();
});
