// ===========================================================
// storage.js - PENGELOLA PENYIMPANAN KHUSUS PER USER
// ===========================================================

const UserActivityManager = {
    KEY: 'kuisseru_global_activities', // Satu wadah besar untuk semua user

    // 1. FUNGSI PENTING: Ambil Email User yang sedang Login
    getCurrentUserEmail: function() {
        const session = localStorage.getItem('userKuisSeru');
        if (!session) return null;
        return JSON.parse(session).email;
    },

    // 2. Inisialisasi (Hanya memastikan wadah penyimpanan ada)
    init: function() {
        // Cek apakah penyimpanan global sudah ada? Jika belum, buat array kosong.
        if (!localStorage.getItem(this.KEY)) {
            localStorage.setItem(this.KEY, JSON.stringify([]));
        }
        
        // KITA TIDAK LAGI MENAMBAHKAN DATA DUMMY DI SINI
        // User baru akan mulai dengan riwayat kosong.
    },

    // 3. Ambil Data (HANYA MILIK USER YANG LOGIN)
    getAll: function() {
        const email = this.getCurrentUserEmail();
        if (!email) return []; // Kalau gak login, balikin array kosong

        this.init(); 

        const allData = JSON.parse(localStorage.getItem(this.KEY)) || [];
        
        // --- FILTER: Hanya ambil yang emailnya cocok ---
        return allData.filter(item => item.userEmail === email);
    },

    // 4. Simpan Data (LABELI DENGAN EMAIL)
    save: function(activityObj) {
        const email = this.getCurrentUserEmail();
        if (!email) {
            alert("Anda harus login untuk menyimpan progres!");
            return false;
        }

        let allData = JSON.parse(localStorage.getItem(this.KEY)) || [];
        
        // Tempelkan label kepemilikan (Email User)
        activityObj.userEmail = email; 

        // Masukkan ke paling atas (terbaru)
        allData.unshift(activityObj);
        
        localStorage.setItem(this.KEY, JSON.stringify(allData));
        return true;
    }
};

// Jalankan inisialisasi otomatis saat file dimuat
UserActivityManager.init();