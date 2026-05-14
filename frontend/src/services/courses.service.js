import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/courses/";

export const getCourses = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createCourse = async (courseData) => {
  const response = await axios.post(API_URL, courseData);
  return response.data;
};

export const updateCourse = async (id, courseData) => {
  const response = await axios.put(`${API_URL}${id}/`, courseData);
  return response.data;
};

export const deleteCourse = async (id) => {
  const response = await axios.delete(`${API_URL}${id}/`);
  return response.data;
};