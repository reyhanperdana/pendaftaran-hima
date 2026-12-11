(function () {
  const form = document.getElementById("formDaftar");
  const notif = document.getElementById("notif");
  const fields = ["nama", "nim", "email", "prodi", "alasan"];
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const KEY = "pendaftar-hima";

  // Aturan validasi per field: mengembalikan pesan error atau "" jika valid
  const rules = {
    nama: v => !v ? "Nama lengkap wajib diisi." : v.length < 3 ? "Nama minimal 3 karakter." : "",
    nim: v => !v ? "NIM wajib diisi." : !/^\d{8,12}$/.test(v) ? "NIM harus berupa 8–12 angka." : "",
    email: v => !v ? "Email wajib diisi." : !emailRe.test(v) ? "Format email tidak valid, contoh: nama@mail.com." : "",
    prodi: v => !v ? "Pilih program studi." : "",
    alasan: v => !v ? "Alasan bergabung wajib diisi." : v.length < 20 ? "Alasan minimal 20 karakter." : ""
  };

  function validate(id) {
    const el = document.getElementById(id);
    const msg = rules[id](el.value.trim());
    document.getElementById("err-" + id).textContent = msg;
    el.classList.toggle("invalid", !!msg);
    el.classList.toggle("valid", !msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  // Validasi real-time: saat kehilangan fokus dan saat mengetik (setelah field pernah diperiksa)
  fields.forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("blur", () => validate(id));
    el.addEventListener("input", () => { if (el.classList.contains("invalid")) validate(id); });
  });

  function show(type, text) {
    notif.className = "notif " + type;
    notif.textContent = text;
    notif.hidden = false;
    notif.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }

  function render() {
    const data = load();
    const wrap = document.getElementById("daftarWrap");
    wrap.hidden = data.length === 0;
    document.getElementById("jumlah").textContent = data.length;
    const ul = document.getElementById("daftarList");
    ul.innerHTML = "";
    data.forEach(d => {
      const li = document.createElement("li");
      li.textContent = d.nama + " (" + d.nim + ") – " + d.prodi;  // textContent mencegah XSS
      ul.appendChild(li);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const results = fields.map(validate);
    if (results.includes(false)) {
      show("fail", "Pendaftaran belum terkirim. Perbaiki kolom yang bertanda merah.");
      document.querySelector(".invalid").focus();
      return;
    }
    const entry = {};
    fields.forEach(id => entry[id] = document.getElementById(id).value.trim());
    const data = load();
    if (data.some(d => d.nim === entry.nim)) {
      show("fail", "NIM " + entry.nim + " sudah terdaftar.");
      return;
    }
    entry.waktu = new Date().toISOString();
    data.push(entry);
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    show("success", "Pendaftaran berhasil! Terima kasih, " + entry.nama + ". Panitia akan menghubungi lewat email.");
    form.reset();
    fields.forEach(id => document.getElementById(id).classList.remove("valid", "invalid"));
    render();
  });

  // Menu mobile
  const btn = document.getElementById("menuBtn"), nav = document.getElementById("nav");
  btn.addEventListener("click", () => btn.setAttribute("aria-expanded", nav.classList.toggle("open")));
  nav.addEventListener("click", () => { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); });

  render();
})();
