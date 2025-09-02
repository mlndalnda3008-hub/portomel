function showInfo(type) {
    const info = document.getElementById('infoText');
  
    if (type === 'resume') {
      info.innerHTML = `
        <p>Perkenalkan saya melinda nur hikmah seorang pelajar yang ber sekolah di SMKS PANGERAN WIJAYA KUSUMA, umur saya sekarang menginjak 17 tahun, saya tinggal di jakarta utara.</p>
        <p>hobi saya sehari-hari yaitu membaca novel di waktu santai maupaun luang saya terkadang saya juga menulis novel private hanya untuk diri saya sendiri.</p>
      `;
    } else if (type === 'projects') {
      info.innerHTML = `
        <p>✨ saya pernah pkl di jakarta barat di PT.SUMBER CAHAYA PRIMA</p>
        <p>✨ job saya di tempat pkl yaitu memindahkan data atau mentransfer data terutama pada posisi data entry atau spesialis migrasi data</p>
        <p>✨ tepatnya di City resort ruko malibu blok no 1 39 cengkareng</p>
        <p>✨ phone : +62 21 2295 2239</p>
        <p>✨ E-mail : general@sumbercahayaprima.com</p>
      `;
    }
  }
  