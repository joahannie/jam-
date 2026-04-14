function updateJam() {
    let sekarang = new Date();

    let tanggal = sekarang.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    let jam = sekarang.toLocaleTimeString('id-ID');

    document.getElementById("tanggal").innerHTML = tanggal;
    document.getElementById("jam").innerHTML = jam;
}

setInterval(updateJam, 1000);
updateJam();