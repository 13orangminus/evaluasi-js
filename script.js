// SELECT ELEMENTS
const namaInput = document.querySelector("#nama");
const umurInput = document.querySelector("#umur");
const kelasSelect = document.querySelector("#kelas");
const komitmenBox = document.querySelector("#komitmen");
const btn = document.querySelector("#btn");
const resultBox = document.querySelector("#result");

btn.addEventListener("click", handleSubmit);

function handleSubmit() {
  // CLEAR result before processing new
  resultBox.style.display = "none";
  resultBox.innerHTML = "";

  // DISABLE & Processing simulation
  btn.innerText = "Memproses...";
  btn.disabled = true;

  setTimeout(() => {
    validateAndShow();
    btn.innerText = "Daftar Kelas";
    btn.disabled = false;
  }, 2000);
}

function validateAndShow() {
  const nama = namaInput.value.trim();
  const umur = parseInt(umurInput.value);
  const kelas = kelasSelect.value;
  const komitmen = komitmenBox.checked;

  const errors = [];

  if (!nama) errors.push("Nama tidak boleh kosong");
  if (!umur || umur <= 0) errors.push("Umur tidak valid");
  if (!komitmen) errors.push("Harap setujui komitmen kelas");
  if (umur < 12) errors.push("Usia belum memenuhi syarat mengikuti kelas");

  if (errors.length) {
    resultBox.style.display = "block";
    resultBox.innerHTML = errors.join("<br>");
    resultBox.className = "";
    return;
  }

  let status = "";
  if (umur >= 18) status = "DITERIMA";
  else if (umur >= 15) status = "CADANGAN";
  else status = "DITOLAK";

  showResult(nama, kelas, status);
}

function showResult(nama, kelas, status) {
  resultBox.style.display = "block";

  let colorClass = "";
  if (status === "DITERIMA") colorClass = "hijau";
  if (status === "CADANGAN") colorClass = "kuning";
  if (status === "DITOLAK") colorClass = "merah";

  resultBox.innerHTML = `
    Halo, <strong>${nama}</strong><br>
    Kelas: <strong>${kelas}</strong><br>
    Status Pendaftaran: <span class="status ${colorClass}">${status}</span>
  `;

  // reset logic
  if (status === "DITERIMA" || status === "CADANGAN") {
    namaInput.value = "";
    umurInput.value = "";
    kelasSelect.value = "";
    komitmenBox.checked = false;
  }
}

// INTERACTION: clear result when umur changes
umurInput.addEventListener("input", () => {
  resultBox.style.display = "none";
  resultBox.innerHTML = "";
});
