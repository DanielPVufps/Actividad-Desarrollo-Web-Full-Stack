"use client";

import { useState, useRef } from "react";

export default function UploadPictureModal({
  student,
  onClose,
  onSuccess,
}) {

  const [selectedFile, setSelectedFile] = useState(null);

  const [preview, setPreview] = useState(null);

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const [cameraOpen, setCameraOpen] = useState(false);

  const videoRef = useRef(null);

  const canvasRef = useRef(null);

  const streamRef = useRef(null);

  const handleFileChange = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setSelectedFile(file);

    setPreview(URL.createObjectURL(file));
  };

  const openCamera = async () => {

    try {

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      streamRef.current = stream;

      setCameraOpen(true);

      setTimeout(() => {

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

      }, 100);

    } catch (err) {

      setError("No se pudo acceder a la cámara");
    }
  };

  const capturePhoto = () => {

    const canvas = canvasRef.current;

    const video = videoRef.current;

    const context = canvas.getContext("2d");

    canvas.width = video.videoWidth;

    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0);

    canvas.toBlob((blob) => {

      const file = new File(
        [blob],
        "camera-photo.jpg",
        { type: "image/jpeg" }
      );

      setSelectedFile(file);

      setPreview(URL.createObjectURL(file));

    }, "image/jpeg");
  };

  const closeCamera = () => {

    if (streamRef.current) {

      streamRef.current.getTracks().forEach(track => track.stop());
    }

    setCameraOpen(false);
  };

  const handleUpload = async () => {

    if (!selectedFile) {

      setError("Selecciona una imagen");

      return;
    }

    try {

      setLoading(true);

      setError("");

      const formData = new FormData();

      formData.append(
        "profile_picture",
        selectedFile
      );

      const response = await fetch(

        `http://127.0.0.1:8000/api/students/${student.id}/`,
        {
          method: "PATCH",
          body: formData,
        }
      );

      if (!response.ok) {

        throw new Error("Error al subir imagen");
      }

      onSuccess();

      onClose();

    } catch (err) {

      setError("Error al subir imagen");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-[450px] rounded-xl p-6 relative">

        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-3xl"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold mb-4">
          Foto de perfil
        </h2>

        {
          preview && (
            <div className="flex justify-center mb-4">
              <img
                src={preview}
                alt="preview"
                className="w-40 h-40 rounded-full object-cover border-4 border-blue-500"
              />
            </div>
          )
        }

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="mb-4 w-full border p-2 rounded"
        />

        <button
          onClick={openCamera}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full mb-4"
        >
          Abrir cámara
        </button>

        {
          cameraOpen && (
            <div className="mb-4">

              <video
                ref={videoRef}
                autoPlay
                className="w-full rounded"
              />

              <canvas
                ref={canvasRef}
                className="hidden"
              />

              <div className="flex gap-2 mt-2">

                <button
                  onClick={capturePhoto}
                  className="bg-green-600 text-white px-4 py-2 rounded w-full"
                >
                  Capturar
                </button>

                <button
                  onClick={closeCamera}
                  className="bg-red-600 text-white px-4 py-2 rounded w-full"
                >
                  Cerrar cámara
                </button>

              </div>

            </div>
          )
        }

        {
          error && (
            <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
              {error}
            </div>
          )
        }

        <button
          onClick={handleUpload}
          disabled={loading}
          className="bg-black text-white px-4 py-3 rounded w-full"
        >
          {
            loading
              ? "Subiendo..."
              : "Guardar imagen"
          }
        </button>

      </div>

    </div>
  );
}