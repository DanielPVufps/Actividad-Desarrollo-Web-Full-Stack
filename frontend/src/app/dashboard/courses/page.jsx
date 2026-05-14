"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
} from "@/services/courses.service";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCourse, setEditingCourse] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const loadCourses = async () => {
    try {
      setLoading(true);

      const data = await getCourses();

      setCourses(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const onSubmit = async (data) => {
    try {
      if (editingCourse) {
        await updateCourse(editingCourse.id, data);
      } else {
        await createCourse(data);
      }

      reset();

      setEditingCourse(null);

      loadCourses();
    } catch (error) {
      console.log(error);

      alert("Error saving course");
    }
  };

  const handleEdit = (course) => {
    setEditingCourse(course);

    reset(course);
  };

  const handleDelete = async (id) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    try {
      await deleteCourse(id);

      loadCourses();
    } catch (error) {
      console.log(error);

      alert("Error deleting course");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "40px",
            fontWeight: "bold",
            marginBottom: "30px",
            color: "#111827",
          }}
        >
          📚 Módulo de Cursos
        </h1>

        <div
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            marginBottom: "40px",
          }}
        >
          <h2
            style={{
              fontSize: "28px",
              marginBottom: "20px",
            }}
          >
            {editingCourse
              ? "Editar Curso"
              : "Crear Curso"}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "20px",
              }}
            >
              <div>
                <label>Nombre</label>

                <input
                  type="text"
                  placeholder="Nombre del curso"
                  {...register("name", {
                    required:
                      "El nombre es obligatorio",
                  })}
                  style={inputStyle}
                />

                {errors.name && (
                  <p style={errorStyle}>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label>Descripción</label>

                <input
                  type="text"
                  placeholder="Descripción"
                  {...register("description")}
                  style={inputStyle}
                />
              </div>

              <div>
                <label>
                  Duración en horas
                </label>

                <input
                  type="number"
                  {...register("duration_hours", {
                    required:
                      "La duración es obligatoria",
                  })}
                  style={inputStyle}
                />

                {errors.duration_hours && (
                  <p style={errorStyle}>
                    {
                      errors.duration_hours
                        .message
                    }
                  </p>
                )}
              </div>

              <div>
                <label>Precio</label>

                <input
                  type="number"
                  step="0.01"
                  {...register("price", {
                    required:
                      "El precio es obligatorio",
                  })}
                  style={inputStyle}
                />

                {errors.price && (
                  <p style={errorStyle}>
                    {errors.price.message}
                  </p>
                )}
              </div>

              <div>
                <label>Nivel</label>

                <select
                  {...register("level")}
                  style={inputStyle}
                >
                  <option value="basic">
                    Básico
                  </option>

                  <option value="intermediate">
                    Intermedio
                  </option>

                  <option value="advanced">
                    Avanzado
                  </option>
                </select>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginTop: "30px",
                }}
              >
                <input
                  type="checkbox"
                  {...register("is_active")}
                />

                <label>Activo</label>
              </div>
            </div>

            <button
              type="submit"
              style={{
                marginTop: "30px",
                backgroundColor: "#2563eb",
                color: "white",
                padding:
                  "12px 25px",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              {editingCourse
                ? "Actualizar Curso"
                : "Crear Curso"}
            </button>
          </form>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{
              fontSize: "28px",
              marginBottom: "20px",
            }}
          >
            Lista de Cursos
          </h2>

          {loading ? (
            <p>Cargando...</p>
          ) : (
            <table
              style={{
                width: "100%",
                borderCollapse:
                  "collapse",
              }}
            >
              <thead>
                <tr
                  style={{
                    backgroundColor:
                      "#2563eb",
                    color: "white",
                  }}
                >
                  <th style={tableHeader}>
                    Nombre
                  </th>
                  <th style={tableHeader}>
                    Descripción
                  </th>
                  <th style={tableHeader}>
                    Duración
                  </th>
                  <th style={tableHeader}>
                    Precio
                  </th>
                  <th style={tableHeader}>
                    Nivel
                  </th>
                  <th style={tableHeader}>
                    Estado
                  </th>
                  <th style={tableHeader}>
                    Acciones
                  </th>
                </tr>
              </thead>

              <tbody>
                {courses.map((course) => (
                  <tr
                    key={course.id}
                    style={{
                      borderBottom:
                        "1px solid #ddd",
                    }}
                  >
                    <td style={tableCell}>
                      {course.name}
                    </td>

                    <td style={tableCell}>
                      {
                        course.description
                      }
                    </td>

                    <td style={tableCell}>
                      {
                        course.duration_hours
                      }
                    </td>

                    <td style={tableCell}>
                      ${course.price}
                    </td>

                    <td style={tableCell}>
                      {course.level}
                    </td>

                    <td style={tableCell}>
                      {course.is_active
                        ? "Activo"
                        : "Inactivo"}
                    </td>

                    <td style={tableCell}>
                      <button
                        onClick={() =>
                          handleEdit(
                            course
                          )
                        }
                        style={{
                          backgroundColor:
                            "#2563eb",
                          color: "white",
                          border: "none",
                          padding:
                            "8px 14px",
                          borderRadius:
                            "8px",
                          marginRight:
                            "10px",
                          cursor: "pointer",
                        }}
                      >
                        Editar
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(
                            course.id
                          )
                        }
                        style={{
                          backgroundColor:
                            "#dc2626",
                          color: "white",
                          border: "none",
                          padding:
                            "8px 14px",
                          borderRadius:
                            "8px",
                          cursor: "pointer",
                        }}
                      >
                        Borrar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "15px",
};

const errorStyle = {
  color: "red",
  fontSize: "14px",
  marginTop: "5px",
};

const tableHeader = {
  padding: "15px",
  textAlign: "left",
};

const tableCell = {
  padding: "15px",
};