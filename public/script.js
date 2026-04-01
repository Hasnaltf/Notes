const API = "http://localhost:3000/notes";

// pindah halaman
function keList() {
  window.location.href = "list.html";
}

function keHome() {
  window.location.href = "index.html";
}

// tambah data
function tambah() {
  const judul = document.getElementById("judul").value;
  const isi = document.getElementById("isi").value;

  if (!judul || !isi) {
    alert("Isi semua field!");
    return;
  }

  fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ judul, isi }),
  })
    .then((res) => res.json())
    .then(() => {
      alert("Berhasil tambah!");
      document.getElementById("judul").value = "";
      document.getElementById("isi").value = "";
    })
    .catch((err) => console.log(err));
}

// load data
function loadData() {
  fetch(API)
    .then((res) => res.json())
    .then((data) => {
      let html = "";

      data.forEach((n) => {
        html += `
        <div class="card">
          <div class="note-title">${n.judul}</div>
          <div class="note-date">
            ${new Date(n.tanggal_dibuat).toLocaleString()}
          </div>
          <div class="note-content">${n.isi}</div>

          <br>

          <button class="btn-edit" onclick="edit(${n.id})">Edit</button>
          <button class="btn-delete" onclick="hapus(${n.id})">Hapus</button>
        </div>
        `;
      });

      document.getElementById("list").innerHTML = html;
    })
    .catch((err) => console.log(err));
}

// edit
function edit(id) {
  const judul = prompt("Judul baru:");
  const isi = prompt("Isi baru:");

  fetch(API + "/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ judul, isi }),
  }).then(() => loadData());
}

// hapus
function hapus(id) {
  fetch(API + "/" + id, {
    method: "DELETE",
  }).then(() => loadData());
}

// auto load
if (window.location.pathname.includes("list.html")) {
  loadData();
}
