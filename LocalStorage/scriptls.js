function simpanBarang() {
    const namaBarang = document.getElementById('namaBarang').value;
    const jumlah = document.getElementById('jumlah').value;
    const keterangan = document.getElementById('keterangan').value;
    const imageUrl = document.getElementById('imageUrl').value;

    if (!namaBarang || !jumlah || !keterangan || !imageUrl) {
        alert('Semua field harus diisi!');
        return;
    }

    const barang = {
        id: Date.now(),
        nama: namaBarang,
        jumlah: jumlah,
        keterangan: keterangan,
        imageUrl: imageUrl
    };

    let daftarBarang = JSON.parse(localStorage.getItem('daftarBarang')) || [];
    
    daftarBarang.push(barang);
    
    localStorage.setItem('daftarBarang', JSON.stringify(daftarBarang));

    document.getElementById('namaBarang').value = '';
    document.getElementById('jumlah').value = '';
    document.getElementById('keterangan').value = '';


    tampilkanBarang();
}

function tampilkanBarang() {
    const daftarBarang = JSON.parse(localStorage.getItem('daftarBarang')) || [];
    const container = document.getElementById('daftarBarang');
    
    container.innerHTML = '';

    if (daftarBarang.length === 0) {
        container.innerHTML = '<p class="text-center">Belum ada data barang</p>';
        return;
    }

    daftarBarang.forEach(barang => {
        const card = `
            <div class="col-lg-3 col-md-6 col-sm-12 mb-4">
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h5 class="card-title">${barang.nama}</h5>
                        <p class="card-text"><strong>Jumlah:</strong> ${barang.jumlah}</p>
                        <p class="card-text"><strong>Keterangan:</strong> ${barang.keterangan}</p>
                    </div>
                    <div class="card-footer bg-white">
                        <button class="btn btn-danger btn-sm w-100" onclick="hapusBarang(${barang.id})">Hapus</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

function hapusBarang(id) {
    if (confirm('Yakin ingin menghapus barang ini?')) {
        let daftarBarang = JSON.parse(localStorage.getItem('daftarBarang')) || [];
        daftarBarang = daftarBarang.filter(barang => barang.id !== id);
        localStorage.setItem('daftarBarang', JSON.stringify(daftarBarang));
        tampilkanBarang();
    }
}

// Tampilkan barang saat halaman dimuat
window.addEventListener('load', tampilkanBarang);