// --- LOGIKA SWITCH TAB ---
function switchForm(formName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.form-section').forEach(form => form.classList.remove('active'));

    document.getElementById('form-' + formName).classList.add('active');
    
    const buttons = document.querySelectorAll('.tab-btn');
    if(formName === 'login') buttons[0].classList.add('active');
    else buttons[1].classList.add('active');
}

// --- SIMULASI LOGIN ---
function handleLogin(e) {
    e.preventDefault(); 
    const btn = e.target.querySelector('button[type="submit"]');
    const emailInput = e.target.querySelector('input[type="email"]').value;
    
    btn.innerText = "Memproses...";
    btn.style.opacity = "0.7";
    
    setTimeout(() => {
        // 1. Cek data pendaftaran sementara
        const registeredData = JSON.parse(localStorage.getItem('tempRegisterData'));
        
        let namaUser = "Siswa";
        let roleUser = "Guru"; // Default role jika login tanpa register dulu

        // Jika email cocok dengan data yang baru didaftarkan
        if (registeredData && registeredData.email === emailInput) {
            namaUser = registeredData.nama;
            roleUser = registeredData.role;
        }

        // 2. Buat Data Session & Seed Avatar
        const randomSeed = emailInput ? emailInput : "Felix"; 

        const userDummy = {
            nama: namaUser,
            email: emailInput || "user@sekolah.com",
            role: roleUser,
            foto: `https://api.dicebear.com/9.x/avataaars/svg?seed=${randomSeed}` 
        };

        // 3. Simpan Session
        localStorage.setItem('userKuisSeru', JSON.stringify(userDummy));

        // --- ALERT MENARIK (SWEETALERT) ---
        Swal.fire({
            title: 'Login Berhasil!',
            text: `Halo ${namaUser}, selamat datang di KuisSeru!`,
            icon: 'success',
            confirmButtonText: 'Mulai Belajar',
            confirmButtonColor: '#6a11cb',
            timer: 2000,
            timerProgressBar: true
        }).then((result) => {
            window.location.href = 'index.html'; 
        });

        // Kembalikan tampilan tombol (jika user menekan back/cancel)
        btn.innerText = "Masuk Sekarang";
        btn.style.opacity = "1";

    }, 1000);
}

// --- SIMULASI REGISTER ---
function handleRegister(e) {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button[type="submit"]');
    
    const namaInput = form.querySelector('input[type="text"]').value;
    const emailInput = form.querySelector('input[type="email"]').value;
    const roleInput = form.querySelector('select').value;

    btn.innerText = "Mendaftarkan...";
    btn.style.opacity = "0.7";
    
    setTimeout(() => {
        const newData = {
            nama: namaInput,
            email: emailInput,
            role: roleInput
        };
        localStorage.setItem('tempRegisterData', JSON.stringify(newData));

        // --- ALERT MENARIK (SWEETALERT) ---
        Swal.fire({
            title: 'Pendaftaran Berhasil!',
            text: `Akun ${roleInput} Anda siap digunakan. Silakan masuk.`,
            icon: 'success',
            confirmButtonText: 'Oke, Login Sekarang',
            confirmButtonColor: '#6a11cb'
        }).then(() => {
            switchForm('login'); // Pindah tab otomatis
            document.querySelector('#form-login input[type="email"]').value = emailInput; // Isi email otomatis
            
            btn.innerText = "Daftar Akun";
            btn.style.opacity = "1";
            form.reset(); 
        });

    }, 1000);
}