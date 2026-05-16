import { api } from "@/lib/api";

export const studentsService = {

  getAll: async () => {
    return await api.get("/students/");
  },

  create: async (data) => {
    return await api.post("/students/", data);
  },

  uploadPicture: async (studentId, formData) => {

    return await api.patch(
      `/students/${studentId}/`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
  },

};