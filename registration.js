// Fungsi untuk menampilkan tab pendaftaran
function showRegisterTab() {
    const registerTab = new bootstrap.Tab(document.getElementById('register-tab'));
    registerTab.show();
}

// Fungsi untuk handle pendaftaran
function handleRegistration(formData) {
    const parentName = formData.get('parentName');
    const parentPhone = formData.get('parentPhone');
    const parentEmail = formData.get('parentEmail');
    const studentName = formData.get('studentName');
    const username = formData.get('username');
    const password = formData.get('password');
    
    // Simpan data ke Firebase
    const newRegistrationRef = database.ref('registrations').push();
    return newRegistrationRef.set({
        parentName: parentName,
        parentPhone: parentPhone,
        parentEmail: parentEmail,
        studentName: studentName,
        username: username,
        status: 'pending',
        timestamp: firebase.database.ServerValue.TIMESTAMP
    }).then(() => {
        // Buat akun pengguna
        return auth.createUserWithEmailAndPassword(username + '@ponpesdarulizzi.com', password);
    }).then((userCredential) => {
        // Simpan info tambahan ke user profile
        return userCredential.user.updateProfile({
            displayName: studentName
        });
    });
}

// Event listener untuk form pendaftaran
document.addEventListener('DOMContentLoaded', function() {
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            
            handleRegistration(formData)
                .then(() => {
                    alert('Pendaftaran berhasil! Silakan login untuk melihat status pendaftaran.');
                    this.reset();
                    
                    // Tampilkan tab status
                    const statusTab = new bootstrap.Tab(document.getElementById('status-tab'));
                    statusTab.show();
                })
                .catch((error) => {
                    console.error('Error:', error);
                    alert('Terjadi kesalahan: ' + error.message);
                });
        });
    }
});