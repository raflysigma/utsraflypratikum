// VALIDASI FORM
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  let nama = document.getElementById("nama").value;
  let email = document.getElementById("email").value;
  let pesan = document.getElementById("pesan").value;

  let valid = true;

  if(nama === ""){
    document.getElementById("errNama").innerText = "Nama wajib diisi";
    valid = false;
  } else {
    document.getElementById("errNama").innerText = "";
  }

  if(email === ""){
    document.getElementById("errEmail").innerText = "Email wajib diisi";
    valid = false;
  } else {
    document.getElementById("errEmail").innerText = "";
  }

  if(pesan === ""){
    document.getElementById("errPesan").innerText = "Pesan wajib diisi";
    valid = false;
  } else {
    document.getElementById("errPesan").innerText = "";
  }

  if(valid){
    alert("Pesan berhasil dikirim!");
  }
});

// LIST DINAMIS
function tambahItem(){
  let input = document.getElementById("itemInput");
  let list = document.getElementById("itemList");

  if(input.value !== ""){
    let div = document.createElement("div");
    div.innerText = input.value;

    list.appendChild(div);
    input.value = "";
  }
}

// ==========================
// DARK MODE
// ==========================
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// LOAD THEME
if(localStorage.getItem("theme") === "dark"){
  document.body.classList.add("dark");
}


// ==========================
// LOCAL STORAGE LIST
// ==========================
let items = JSON.parse(localStorage.getItem("items")) || [
  {nama: "Membuat Website Biodata"},
  {nama: "Belajar JavaScript"},
];

function saveData(){
  localStorage.setItem("items", JSON.stringify(items));
}


// ==========================
// RENDER LIST
// ==========================
function render(){
  const list = document.getElementById("itemList");
  list.innerHTML = "";

  items.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "list-item";

    div.innerHTML = `
      <span>${item.nama}</span>
      <button class="delete-btn" onclick="hapusItem(${index})">Hapus</button>
    `;

    list.appendChild(div);
  });

  saveData();
}


// ==========================
// TAMBAH ITEM
// ==========================
function tambahItem(){
  const input = document.getElementById("itemInput");
  const value = input.value.trim();

  if(value !== ""){
    items.push({nama: value});
    input.value = "";
    render();
  }
}


// ==========================
// HAPUS ITEM
// ==========================
function hapusItem(index){
  items.splice(index, 1);
  render();
}


// ==========================
// VALIDASI FORM
// ==========================
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  let valid = true;

  let nama = document.getElementById("nama").value.trim();
  let email = document.getElementById("email").value.trim();
  let pesan = document.getElementById("pesan").value.trim();

  document.querySelectorAll(".error").forEach(el => el.textContent = "");

  if(nama === ""){
    document.getElementById("errNama").textContent = "Nama wajib diisi";
    valid = false;
  }

  let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!regex.test(email)){
    document.getElementById("errEmail").textContent = "Email tidak valid";
    valid = false;
  }

  if(pesan === ""){
    document.getElementById("errPesan").textContent = "Pesan wajib diisi";
    valid = false;
  }

  if(valid){
    alert("Pesan berhasil dikirim!");
    document.getElementById("contactForm").reset();
  }
});


// LOAD AWAL
render();