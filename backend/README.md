# Eyerish Backend (FastAPI)

Backend API untuk integrasi aplikasi Eyerish React + Vite.

## Struktur

```text
backend/
├── main.py
├── requirements.txt
├── .env.example
└── model/
    └── PUT_MODEL_FILE_HERE.txt
```

Letakkan model terlatih di:

`backend/model/eyerish_efficientnetb0.keras`

API tetap dapat dinyalakan jika file model belum tersedia. `GET /` akan menunjukkan
`model_loaded: false`, sedangkan `POST /predict` mengembalikan HTTP 503 sampai
model diletakkan di lokasi tersebut.

## Setup Windows (PowerShell)

Dari root proyek:

```powershell
cd backend
py -3.11 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Jika PowerShell memblokir aktivasi, jalankan:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

Alternatif Command Prompt:

```bat
cd backend
py -3.11 -m venv venv
venv\Scripts\activate.bat
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Buka `http://localhost:8000/` untuk health check dan
`http://localhost:8000/docs` untuk Swagger UI.

## Sambungkan frontend

Buat file `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
```

Restart Vite setelah mengubah `.env`:

```bash
cd frontend
npm run dev
```

## Preprocessing harus sama dengan training

Default pada backend adalah:

```env
EYERISH_PREPROCESS=efficientnet
EYERISH_BEN_GRAHAM=false
```

Pilihan `EYERISH_PREPROCESS`:
- `efficientnet`: `tf.keras.applications.efficientnet.preprocess_input`.
- `rescale`: membagi nilai piksel dengan 255.
- `none`: tidak melakukan normalisasi tambahan.

Atur environment variable sebelum menjalankan Uvicorn jika pipeline training
menggunakan metode lain. Jangan memilih berdasarkan perkiraan: konfirmasi kepada
anggota tim yang melatih model. Pada implementasi EfficientNet Keras standar,
`preprocess_input` merupakan pass-through karena preprocessing/rescaling dapat
sudah menjadi bagian dari arsitektur model.

Jika training menggunakan Ben Graham preprocessing yang diimplementasikan
dengan OpenCV, install paket opsional:

```bash
pip install opencv-python-headless==4.10.0.84
```

Lalu set `EYERISH_BEN_GRAHAM=true`. Implementasi ini adalah contoh circle mask,
Gaussian blur, dan image enhancement; parameter harus disamakan dengan pipeline
training yang sebenarnya.

## Kontrak API

`POST /predict` menerima `multipart/form-data` dengan field `file` dan
mengembalikan:

```json
{
  "predicted_grade": 2,
  "confidence": 0.874,
  "probabilities": [0.021, 0.054, 0.874, 0.036, 0.015],
  "model_version": "eyerish-efficientnetb0-v1"
}
```

Nilai pada contoh di atas hanya ilustrasi. Nilai aktual berasal dari inferensi
model. Urutan probabilitas adalah Grade 0, 1, 2, 3, 4.

## Catatan

- Model harus menerima batch tensor `(1, 224, 224, 3)` dan menghasilkan 5 nilai.
- Jika model sudah memiliki output Softmax, probabilitas dipakai langsung.
  Jika output model berupa logits, backend menerapkan Softmax.
- API memvalidasi format JPEG/PNG/WEBP dan file gambar yang rusak. Validasi
  apakah gambar benar-benar fundus tetap merupakan tanggung jawab guardrail
  frontend/model; backend ini tidak mengklaim dapat memastikan diagnosis.
- Eyerish adalah prototipe akademik untuk skrining edukasi, bukan alat diagnosis.
