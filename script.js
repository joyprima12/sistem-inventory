const form = document.getElementById("itemForm");
const tableBody = document.getElementById("tableBody");

const totalBarang = document.getElementById("totalBarang");
const stokMenipis = document.getElementById("stokMenipis");

const searchInput = document.getElementById("searchInput");
const filterStok = document.getElementById("filterStok");

// ================= DATA STORAGE =================
let data = JSON.parse(localStorage.getItem("inventory")) || [];

// ================= SAVE =================
function saveData() {
  localStorage.setItem("inventory", JSON.stringify(data));
}

// ================= UPDATE DASHBOARD =================
function updateDashboard() {
  totalBarang.textContent = data.length;

  const lowStock = data.filter(item => item.stok < 10).length;
  stokMenipis.textContent = lowStock;
}

// ================= RENDER TABLE =================
function renderTable(filteredData = data) {
  tableBody.innerHTML = "";

  if (filteredData.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center; color:#6b7280;">
          Tidak ada data
        </td>
      </tr>
    `;
    return;
  }

  filteredData.forEach((item, index) => {
    const status = item.stok < 10
      ? `<span class="badge red">Menipis</span>`
      : `<span class="badge green">Aman</span>`;

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${item.nama}</td>
      <td>${item.stok}</td>
      <td>Rp ${Number(item.harga).toLocaleString("id-ID")}</td>
      <td>${status}</td>
      <td>${item.tanggal}</td>
      <td>
        <button onclick="editItem(${index})">Edit</button>
        <button class="danger" onclick="deleteItem(${index})">Hapus</button>
      </td>
    `;

    tableBody.appendChild(row);
  });

  updateDashboard();
}

// ================= ADD ITEM =================
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const stok = document.getElementById("stok").value;
  const harga = document.getElementById("harga").value;

  const newItem = {
    nama,
    stok: Number(stok),
    harga: Number(harga),
    tanggal: new Date().toLocaleDateString("id-ID")
  };

  data.push(newItem);

  saveData();
  renderTable();

  form.reset();
});

// ================= DELETE ITEM =================
function deleteItem(index) {
  data.splice(index, 1);
  saveData();
  renderTable();
}

// ================= EDIT ITEM =================
function editItem(index) {
  const item = data[index];

  document.getElementById("nama").value = item.nama;
  document.getElementById("stok").value = item.stok;
  document.getElementById("harga").value = item.harga;

  data.splice(index, 1);
  saveData();
  renderTable();
}

// ================= SEARCH =================
searchInput.addEventListener("input", function () {
  const keyword = this.value.toLowerCase();

  const filtered = data.filter(item =>
    item.nama.toLowerCase().includes(keyword)
  );

  renderTable(filtered);
});

// ================= FILTER STOK =================
filterStok.addEventListener("change", function () {
  const value = this.value;

  let filtered = data;

  if (value === "low") {
    filtered = data.filter(item => item.stok < 10);
  }

  if (value === "safe") {
    filtered = data.filter(item => item.stok >= 10);
  }

  renderTable(filtered);
});

// ================= INIT =================
renderTable();
updateDashboard();