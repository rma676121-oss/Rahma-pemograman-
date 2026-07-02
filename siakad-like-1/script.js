// ============================
// DATA
// ============================

const jadwalHariIni = [
  {
    nama: "Pemrograman Web",
    waktu: "08.00 - 09.40",
    ruang: "Lab Komputer",
    status: "Hari Ini"
  },
  {
    nama: "Basis Data",
    waktu: "10.00 - 11.40",
    ruang: "Ruang A2",
    status: "Hari Ini"
  },
  {
    nama: "Jaringan Komputer",
    waktu: "13.00 - 14.40",
    ruang: "Lab Jaringan",
    status: "Hari Ini"
  }
];

const daftarMatkul = [
  {
    kode: "PTI101",
    nama: "Pemrograman Web",
    sks: 3,
    status: "Sedang Diambil",
    dosen: "Bapak Andi, M.Kom",
    deskripsi: "Mempelajari HTML, CSS, JavaScript dan Bootstrap."
  },
  {
    kode: "PTI102",
    nama: "Basis Data",
    sks: 3,
    status: "Lulus",
    dosen: "Ibu Rina, M.Kom",
    deskripsi: "Konsep database dan SQL."
  },
  {
    kode: "PTI103",
    nama: "Jaringan Komputer",
    sks: 3,
    status: "Sedang Diambil",
    dosen: "Bapak Dedi, M.Kom",
    deskripsi: "Dasar jaringan komputer dan Cisco."
  },
  {
    kode: "PTI104",
    nama: "Algoritma",
    sks: 3,
    status: "Lulus",
    dosen: "Ibu Sari, M.Kom",
    deskripsi: "Logika pemrograman dan algoritma."
  }
];

// ============================
// LOGIN
// ============================

const formLogin = document.getElementById("formLogin");

if (formLogin) {

  formLogin.addEventListener("submit", function(e) {

    e.preventDefault();

    const nim = document.getElementById("inputNim").value;
    const password = document.getElementById("inputPassword").value;
    const error = document.getElementById("pesanError");

    if (nim === "250212080" && password === "123456789") {

      localStorage.setItem("namaMahasiswa", "Mahasiswa");

      window.location.href = "dashboard.html";

    } else {

      error.classList.remove("d-none");

    }

  });

}

// ============================
// DASHBOARD
// ============================

const isiTabel = document.getElementById("isiTabel");

if (isiTabel) {

  const nama = localStorage.getItem("namaMahasiswa");

  if (nama) {
    document.getElementById("namaHalaman").textContent = nama;
  }

  jadwalHariIni.forEach(function(item, index){

    isiTabel.innerHTML += `
      <tr>
        <td>${index+1}</td>
        <td>${item.nama}</td>
        <td>${item.waktu}</td>
        <td>${item.ruang}</td>
        <td><span class="badge bg-success">${item.status}</span></td>
      </tr>
    `;

  });

}

// ============================
// MATA KULIAH
// ============================

const tabelMatkul = document.getElementById("tabelMatkul");

function tampilMatkul(filter = "semua"){

  if(!tabelMatkul) return;

  tabelMatkul.innerHTML = "";

  daftarMatkul.forEach(function(item){

    if(
      filter === "semua" ||
      (filter === "lulus" && item.status==="Lulus") ||
      (filter==="proses" && item.status==="Sedang Diambil")
    ){

      tabelMatkul.innerHTML += `
      <tr>
      <td>${item.kode}</td>
      <td>${item.nama}</td>
      <td>${item.sks}</td>
      <td>${item.status}</td>
      <td>
      <button class="btn btn-primary btn-sm"
      onclick="lihatDetail('${item.kode}')">
      Detail
      </button>
      </td>
      </tr>
      `;

    }

  });

}

if(tabelMatkul){

  tampilMatkul();

  document.querySelectorAll("[data-filter]").forEach(function(btn){

    btn.addEventListener("click",function(){

      tampilMatkul(this.dataset.filter);

    });

  });

}

function lihatDetail(kode){

  const mk = daftarMatkul.find(item=>item.kode===kode);

  document.getElementById("judulModal").innerHTML = mk.nama;

  document.getElementById("isiModal").innerHTML=`

  <p><b>Kode :</b> ${mk.kode}</p>
  <p><b>SKS :</b> ${mk.sks}</p>
  <p><b>Status :</b> ${mk.status}</p>
  <p><b>Dosen :</b> ${mk.dosen}</p>
  <p>${mk.deskripsi}</p>

  `;

  const modal = new bootstrap.Modal(document.getElementById("modalDetail"));

  modal.show();

}
// ===============================
// FITUR PENCARIAN MATA KULIAH
// ===============================

let cariMatkul = document.getElementById("cariMatkul");

if (cariMatkul) {

    cariMatkul.addEventListener("keyup", function () {

        let kataKunci = cariMatkul.value.toLowerCase();

        let baris = document.querySelectorAll("#tabelMatkul tr");

        baris.forEach(function (data) {

            let isi = data.innerText.toLowerCase();

            if (isi.includes(kataKunci)) {
                data.style.display = "";
            } else {
                data.style.display = "none";
            }

        });

    });

}

// ============================
// FORM DATA
// ============================

const formData = document.getElementById("formData");

if(formData){

formData.addEventListener("submit",function(e){

e.preventDefault();

const nama=document.getElementById("inputNama");
const email=document.getElementById("inputEmail");
const jurusan=document.getElementById("inputJurusan");

let valid=true;

if(nama.value==""){
nama.classList.add("is-invalid");
valid=false;
}else{
nama.classList.remove("is-invalid");
}

if(email.value==""){
email.classList.add("is-invalid");
valid=false;
}else{
email.classList.remove("is-invalid");
}

if(jurusan.value==""){
jurusan.classList.add("is-invalid");
valid=false;
}else{
jurusan.classList.remove("is-invalid");
}

if(valid){

document.getElementById("pesanSukses").classList.remove("d-none");

localStorage.setItem("namaMahasiswa",nama.value);

document.getElementById("pratinjauData").classList.remove("d-none");

document.getElementById("isiPratinjau").innerHTML=`
<p><b>Nama :</b> ${nama.value}</p>
<p><b>Email :</b> ${email.value}</p>
<p><b>No HP :</b> ${document.getElementById("inputHp").value}</p>
<p><b>Jurusan :</b> ${jurusan.value}</p>
<p><b>Alamat :</b> ${document.getElementById("inputAlamat").value}</p>
`;

}

});

}
// Animasi angka dashboard

let counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    let target = parseFloat(counter.getAttribute("data-target"));
    let angka = 0;

    let interval = setInterval(() => {

        angka += target / 50;

        if (angka >= target) {
            angka = target;
            clearInterval(interval);
        }

        if(target % 1 !== 0){
            counter.innerHTML = angka.toFixed(2);
        } 
        else {
            counter.innerHTML = Math.floor(angka);
        }

    }, 30);

});