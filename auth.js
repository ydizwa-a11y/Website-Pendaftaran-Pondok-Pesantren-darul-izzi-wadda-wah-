// Fungsi untuk login user
function loginUser(username, password) {
    return auth.signInWithEmailAndPassword(username + '@ponpesdarulizzi.com', password);
}

// Fungsi untuk logout user
function logoutUser() {
    return auth.signOut();
}

// Fungsi untuk cek status login
function checkAuthState() {
    auth.onAuthStateChanged((user) => {
        if (user) {
            // User sudah login, tampilkan status
            const username = user.email.split('@')[0];
            
            database.ref('registrations').orderByChild('username').equalTo(username).once('value')
                .then((snapshot) => {
                    if (snapshot.exists()) {
                        const data = Object.values(snapshot.val())[0];
                        showUserStatus(data);
                    }
                });
        }
    });
}

// Fungsi untuk menampilkan status user
function showUserStatus(data) {
    document.getElementById('statusStudentName').textContent = data.studentName;
    document.getElementById('statusValue').textContent = 
        data.status === 'pending' ? 'Menunggu Konfirmasi' : 
        data.status === 'confirmed' ? 'Terkonfirmasi' : 
        data.status === 'payment' ? 'Menunggu Pembayaran' : data.status;
    
    // Update class status
    const statusElement = document.getElementById('statusValue');
    statusElement.className = '';
    if (data.status === 'pending') statusElement.classList.add('status-pending');
    if (data.status === 'confirmed') statusElement.classList.add('status-confirmed');
    if (data.status === 'payment') statusElement.classList.add('status-payment');
    
    // Tampilkan info pembayaran jika status payment
    if (data.status === 'payment') {
        document.getElementById('paymentInfo').style.display = 'block';
        document.getElementById('statusNote').textContent = 'Pendaftaran Anda telah dikonfirmasi. Silakan lakukan pembayaran.';
    } else if (data.status === 'confirmed') {
        document.getElementById('statusNote').textContent = 'Pendaftaran Anda telah dikonfirmasi. Silakan menunggu informasi lebih lanjut.';
    } else {
        document.getElementById('statusNote').textContent = 'Data pendaftaran Anda sedang dalam proses verifikasi oleh admin.';
    }
    
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('statusSection').style.display = 'block';
}