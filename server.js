// const express = require("express");
// const mysql = require("mysql2");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "",
//   database: "notes_db"
// });

// db.connect(err => {
//   if (err) console.log(err);
//   else console.log("Database terkoneksi");
// });

// // GET
// app.get("/notes", (req, res) => {
//   db.query("SELECT * FROM notes", (err, result) => {
//     res.json(result);
//   });
// });

// // POST
// app.post("/notes", (req, res) => {
//   const { judul, isi } = req.body;
//   db.query(
//     "INSERT INTO notes (judul, isi) VALUES (?, ?)",
//     [judul, isi],
//     () => res.send("Berhasil tambah")
//   );
// });

// // PUT (EDIT) ✅ TAMBAHAN
// app.put("/notes/:id", (req, res) => {
//   const { judul, isi } = req.body;
//   db.query(
//     "UPDATE notes SET judul=?, isi=? WHERE id=?",
//     [judul, isi, req.params.id],
//     () => res.send("Berhasil update")
//   );
// });

// // DELETE
// app.delete("/notes/:id", (req, res) => {
//   db.query(
//     "DELETE FROM notes WHERE id=?",
//     [req.params.id],
//     () => res.send("Berhasil hapus")
//   );
// });

// app.listen(3000, () => {
//   console.log("Server jalan di http://localhost:3000");
// });

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // ✅ penting

// koneksi database
const db = mysql.createConnection({
  host: "34.27.183.63",
  user: "admin_notes",
  password: "Adminrahasia!",
  database: "notes_db",
});

db.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("Database MySQL Terhubung!");
});

// route utama
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// GET
app.get("/notes", (req, res) => {
  db.query("SELECT * FROM notes ORDER BY tanggal_dibuat DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// POST
app.post("/notes", (req, res) => {
  const { judul, isi } = req.body;

  db.query(
    "INSERT INTO notes (judul, isi) VALUES (?, ?)",
    [judul, isi],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Berhasil tambah" });
    }
  );
});

// PUT
app.put("/notes/:id", (req, res) => {
  const { judul, isi } = req.body;
  const { id } = req.params;

  db.query(
    "UPDATE notes SET judul=?, isi=? WHERE id=?",
    [judul, isi, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Berhasil update" });
    }
  );
});

// DELETE
app.delete("/notes/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM notes WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Berhasil hapus" });
  });
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});
