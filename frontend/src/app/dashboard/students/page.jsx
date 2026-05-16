"use client";

import { useEffect, useState } from "react";
import { studentsService } from "@/services/students.service";
import UploadPictureModal from "@/components/students/UploadPictureModal";

export default function StudentsPage() {

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
  });

  const [selectedStudent, setSelectedStudent] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadStudents = async () => {

    try {

      const response = await studentsService.getAll();

      setStudents(response.data);

    } catch (error) {

      console.error(error);

    }
  };

  useEffect(() => {

    loadStudents();

  }, []);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await studentsService.create(formData);

      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
      });

      loadStudents();

    } catch (error) {

      console.error(error);

    }
  };

  const openUploadModal = (student) => {

    setSelectedStudent(student);

    setIsModalOpen(true);

  };

  const closeUploadModal = () => {

    setSelectedStudent(null);

    setIsModalOpen(false);

  };

  const handleUploadSuccess = () => {

    loadStudents();

    closeUploadModal();

  };

  return (

    <div className="min-h-screen bg-gray-100">

      <header className="bg-white border-b shadow-sm">

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div>

            <h1 className="text-3xl font-bold">
              AutoSchool
            </h1>

            <p className="text-gray-500">
              Sistema de gestión académica
            </p>

          </div>

          <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl">
            Cerrar sesión
          </button>

        </div>

      </header>

      <main className="max-w-7xl mx-auto p-8">

        <div className="mb-10">

          <h2 className="text-5xl font-bold mb-2">
            Gestión de Estudiantes
          </h2>

          <p className="text-gray-600 text-lg">
            Administra estudiantes y sus fotos de perfil
          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="bg-white rounded-3xl shadow-md border p-8">

            <h3 className="text-2xl font-bold mb-2">
              Crear estudiante
            </h3>

            <p className="text-gray-500 mb-8">
              Registra nuevos estudiantes en el sistema
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <div>

                <label className="block mb-2 font-semibold">
                  Nombre
                </label>

                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  className="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  required
                />

              </div>

              <div>

                <label className="block mb-2 font-semibold">
                  Apellido
                </label>

                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  className="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  required
                />

              </div>

              <div>

                <label className="block mb-2 font-semibold">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  required
                />

              </div>

              <div>

                <label className="block mb-2 font-semibold">
                  Teléfono
                </label>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                />

              </div>

              <button
                type="submit"
                className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-2xl font-bold text-lg transition"
              >
                Guardar estudiante
              </button>

            </form>

          </div>

          <div className="lg:col-span-2 bg-white rounded-3xl shadow-md border p-8 overflow-auto">

            <div className="flex justify-between items-center mb-8">

              <div>

                <h3 className="text-2xl font-bold">
                  Lista de estudiantes
                </h3>

                <p className="text-gray-500">
                  Gestiona fotos y datos de estudiantes
                </p>

              </div>

            </div>

            <table className="w-full">

              <thead>

                <tr className="border-b bg-gray-50">

                  <th className="text-left p-4">
                    Foto
                  </th>

                  <th className="text-left p-4">
                    Nombre
                  </th>

                  <th className="text-left p-4">
                    Email
                  </th>

                  <th className="text-left p-4">
                    Teléfono
                  </th>

                  <th className="text-left p-4">
                    Acciones
                  </th>

                </tr>

              </thead>

              <tbody>

                {students.map((student) => (

                  <tr
                    key={student.id}
                    className="border-b hover:bg-gray-50 transition"
                  >

                    <td className="p-4">

                      <img
                        src={
                          student.profile_picture
                            ? student.profile_picture.startsWith("http")
                              ? student.profile_picture
                              : `http://127.0.0.1:8000${student.profile_picture}`
                            : "https://via.placeholder.com/60"
                        }
                        alt="foto"
                        className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                      />

                    </td>

                    <td className="p-4 font-semibold">

                      {student.first_name} {student.last_name}

                    </td>

                    <td className="p-4">
                      {student.email}
                    </td>

                    <td className="p-4">
                      {student.phone}
                    </td>

                    <td className="p-4">

                      <button
                        onClick={() => openUploadModal(student)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-semibold transition"
                      >
                        Subir Foto
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </main>

      {isModalOpen && selectedStudent && (

        <UploadPictureModal
          student={selectedStudent}
          onClose={closeUploadModal}
          onSuccess={handleUploadSuccess}
        />

      )}

    </div>

  );
}