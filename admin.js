// Fungsi untuk login admin
function loginAdmin(username, password) {
    // Login admin sederhana (dalam produksi, gunakan Firebase Auth dengan role admin)
    if (username === 'admin' && password === 'admin123') {
        document.getElementById('adminLoginSection').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        loadAdminData();
        return true;
    }
    return false;
}

// Fungsi untuk memuat data admin
function loadAdminData() {
    database.ref('registrations').on('value', (snapshot) => {
        const tableBody = document.getElementById('adminTableBody');
        tableBody.innerHTML = '';
        
        let index = 1;
        snapshot.forEach((childSnapshot) => {
            const data = childSnapshot.val();
            const key = childSnapshot.key;
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index}</td>
                <td>${data.studentName}</td>
                <td>${data.parentName}</td>
                <td>${data.parentPhone}</td>
                <td>${data.parentEmail}</td>
                <td>
                    <select class="form-select status-select" data-key="${key}">
                        <option value="pending" ${data.status === 'pending' ? 'selected' : ''}>Menunggu Konfirmasi</option>
                        <option value="confirmed" ${data.status === 'confirmed' ? 'selected' : ''}>Terkonfirmasi</option>
                        <option value="payment" ${data.status === 'payment' ? 'selected' : ''}>Menunggu Pembayaran</option>
                        <option value="completed" ${data.status === 'completed' ? 'selected' : ''}>Selesai</option>
                    </select>
                </td>
                <td>
                    <button class="btn btn-sm btn-info view-details" data-key="${key}">Lihat Detail</button>
                </td>
            `;
            tableBody.appendChild(row);
            index++;
        });
        
        // Tambahkan event listener untuk perubahan status
        document.querySelectorAll('.status-select').forEach(select => {
            select.addEventListener('change', function() {
                const key = this.getAttribute('data-key');
                const newStatus = this.value;
                
                database.ref('registrations/' + key).update({
                    status: newStatus
                }).then(() => {
                    alert('Status berhasil diperbarui.');
                }).catch((error) => {
                    alert('Terjadi kesalahan: ' + error.message);
                });
            });
        });
        
        // Tambahkan event listener untuk tombol lihat detail
        document.querySelectorAll('.view-details').forEach(button => {
            button.addEventListener('click', function() {
                const key = this.getAttribute('data-key');
                // Dalam implementasi nyata, ini akan menampilkan modal dengan detail lengkap
                alert('Fitur lihat detail akan menampilkan informasi lengkap dan file yang diupload.');
            });
        });
    });
}

// Fungsi untuk logout admin
function logoutAdmin() {
    document.getElementById('adminLoginSection').style.display = 'block';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('adminLoginForm').reset();
}