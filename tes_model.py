import cv2
import numpy as np
import tensorflow as tf

model = tf.keras.models.load_model("backend/model/eyerish_efficientnetb0.keras")

LABELS = {
    0: "No DR (Mata Sehat)",
    1: "Mild DR (Ringan)",
    2: "Moderate DR (Sedang)",
    3: "Severe DR (Berat)",
    4: "Proliferative DR (Sangat Berat)"
}

def crop_image_from_gray(img, tol=7):
    gray_img = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)
    mask = gray_img > tol
    if img[:, :, 0][np.ix_(mask.any(1), mask.any(0))].shape[0] == 0:
        return img
    return np.stack([
        img[:, :, 0][np.ix_(mask.any(1), mask.any(0))],
        img[:, :, 1][np.ix_(mask.any(1), mask.any(0))],
        img[:, :, 2][np.ix_(mask.any(1), mask.any(0))]
    ], axis=-1)

def predict_retina(image_path):
    img = cv2.imread(image_path)
    if img is None:
        raise FileNotFoundError(f"Gambar tidak ditemukan: {image_path}")
    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    img = crop_image_from_gray(img)
    img = cv2.resize(img, (224, 224))
    img = cv2.addWeighted(img, 4, cv2.GaussianBlur(img, (0, 0), 10), -4, 128)

    probs = model.predict(np.expand_dims(img, axis=0), verbose=0)[0]
    pred_class = int(np.argmax(probs))

    print("\n=== HASIL ANALISIS RETINA EYERISH ===")
    print(f"Diagnosis  : {LABELS[pred_class]}")
    print(f"Keyakinan  : {probs[pred_class]*100:.2f}%\n")
    print("Rincian Probabilitas:")
    for i in range(5):
        print(f"  - {LABELS[i]}: {probs[i]*100:.2f}%")

predict_retina("Diabetic-retinopathy-UWF-scaled.jpg")
