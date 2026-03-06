const form = document.querySelector("form");
const fileInput = document.querySelector(".file-input");
const resultBox = document.querySelector(".result-box");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const file = fileInput.files[0];
  if (!file) {
    alert("Please upload an image first!");
    return;
  }

  resultBox.innerHTML = "<p>Processing image...</p>";

  const formData = new FormData();
  formData.append("image", file);

  // Intha fetch part-ah mattum replace pannu da
try {
    const response = await fetch("https://praveenkumar17-forgery-detector.hf.space/detect", {
      method: "POST",
      body: formData,
      mode: 'cors',
      // Intha headers sethuko, appo thaan request correct-ah pogum
      headers: {
        "Accept": "application/json"
      }
    });

    if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    resultBox.innerHTML = `
      <p style="color: ${data.status === 'Forged' ? '#ef4444' : '#22c55e'}">
        <strong>Status:</strong> ${data.status}
      </p>
      <p><strong>Confidence Score:</strong> ${data.confidence}%</p>
    `;
} catch (error) {
    resultBox.innerHTML = "<p>Error: Connection failed. Check if Space is Running.</p>";
    console.error("Fetch error:", error);
}
});