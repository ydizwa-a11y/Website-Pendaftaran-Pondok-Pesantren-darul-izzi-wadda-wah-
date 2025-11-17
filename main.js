// Event listener untuk login user
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('loginUsername').value;
            const password = document.getElementById('loginPassword').value;
            
            loginUser(username, password)
                .then((userCredential) => {
                    // Cari data pendaftaran berdasarkan username
                    return database.ref('registrations').orderByChild('username').equalTo(username).once('value');
                })
                .then((snapshot) => {
                    if (snapshot.exists()) {
                        const data = Object.values(snapshot.val())[0];
                        showUserStatus(data);
                    } else {
                        alert('Data pendaftaran tidak ditemukan.');
                    }
                })
                .catch((error) => {
                    console.error('Error:', error);
                    alert('Login gagal: ' + error.message);
                });
        });
    }

    // Event listener untuk logout user
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            logoutUser().then(() => {
                document.getElementById('loginSection').style.display = 'block';
                document.getElementById('statusSection').style.display = 'none';
                document.getElementById('loginForm').reset();
            });
        });
    }

    // Event listener untuk login admin
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const adminUsername = document.getElementById('adminUsername').value;
            const adminPassword = document.getElementById('adminPassword').value;
            
            if (!loginAdmin(adminUsername, adminPassword)) {
                alert('Username atau password admin salah.');
            }
        });
    }

    // Event listener untuk logout admin
    const adminLogoutBtn = document.getElementById('adminLogoutBtn');
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', function() {
            logoutAdmin();
        });
    }

    // Event listener untuk tombol cetak
    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }

    // Cek status login saat halaman dimuat
    checkAuthState();
});