const taskForm = document.getElementById('taskForm');
const status = document.getElementById('statusMessage');

taskForm.addEventListener('submit', function(e) {
    // Mencegah form memuat ulang halaman
    e.preventDefault(); 
    
    const formData = new FormData(this);
    status.innerText = "⏳ Sedang menyimpan...";
    
    // Mengirim data menggunakan Fetch API
    fetch('https://script.google.com/macros/s/AKfycbyggIgDtXpYecx4xXjo57dkrNwq_iSA-yedZwgst44FFn3-QzwHrhw-UAkN0zNCLW8x/exec', { 
        method: 'POST',
        body: formData
    })
    .then(res => {
        status.innerText = "✅ Data berhasil masuk ke Spreadsheet!";
        taskForm.reset(); // Mengosongkan form
    }) 
    .catch(err => {
        status.innerText = "❌ Waduh, ada error!";
        console.error(err);
    });
});