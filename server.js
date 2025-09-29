// server.js

const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

// Sajikan file statis dari folder 'public'
app.use(express.static('public'));

// Endpoint API untuk mengambil data gempa
app.get('/api/gempa', async (req, res) => {
    try {
        // URL API publik dari BMKG
        const bmkgUrl = 'https://data.bmkg.go.id/DataMKG/TEWS/gempadirasakan.json';
        
        const response = await axios.get(bmkgUrl);
        const gempaData = response.data.Infogempa.gempa;

        // Kirim data gempa ke client
        res.json(gempaData);

    } catch (error) {
        console.error('Error fetching data from BMKG:', error.message);
        res.status(500).json({ message: 'Gagal mengambil data dari server BMKG.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});