# RoboFlow AI

An automated retinal fundus screening web application designed to assist in grading Diabetic Retinopathy severity across five clinical stages using deep learning.

## Overview

RoboFlow AI evaluates retinal fundus photographs and outputs a transparent probability distribution across every severity grade from Grade 0 (No Diabetic Retinopathy) to Grade 4 (Proliferative Diabetic Retinopathy). Developed as an Artificial Intelligence final project at President University, the platform pairs an EfficientNetB0 computer vision pipeline with an editorial web interface.

## Key Features

- **Five Grade Severity Classification:** Predicts clinical severity levels (No DR, Mild, Moderate, Severe, and Proliferative DR) alongside per class confidence scores.
- **Retinal Fundus Validation:** Built in client side canvas verification checks spectral color characteristics and circular vignette borders to reject non retinal images before inference.
- **Interactive Editorial Interface:** Fluid scroll driven animations built with GSAP and ScrollTrigger across all views, paired with a custom SVG retinal iris visualization.
- **Transparent Next Steps:** Provides clear educational guidance and clinical disclaimers tailored to each predicted severity level.

## Technology Stack

- **Frontend:** React, Vite, Tailwind CSS v4, GSAP (ScrollTrigger), Lucide Icons
- **Backend:** FastAPI, TensorFlow, Keras (EfficientNetB0 architecture)
- **Dataset:** APTOS 2019 Blindness Detection (3,662 clinician graded retinal fundus images)

## Project Structure

```text
RoboFlow-AI/
├── backend/              FastAPI inference server and model weights
└── frontend/             React and Vite web application
    ├── src/
    │   ├── components/   Reusable UI elements, dropzone, result card, and animations
    │   ├── data/         Clinical grade definitions and team metadata
    │   ├── pages/        Home, Scan Retina, and About Us views
    │   ├── services/     API client and demo fallback handler
    │   └── utils/        Client side retinal fundus image validator
    └── package.json

1. Clone the repository: git clone https://github.com/hnfdzz/RoboFlow-AI.git
cd RoboFlow-AI/frontend
2. Install Depedencies: npm install
3. Start the development server: npm run dev
4. Open the local URL displayed in your terminal (typically http://localhost:5173) in your browser.



