import api  from './api';

// Tüm dersleri al
export const getCourses = async () => {
  const res = await api.get('/courses');
  return res.data;
};

// Derse kayıt ol
export const enrollCourse = async (data) => {
  const res = await api.post('/enroll', data);
  return res.data;
};

export const createCourse = async (courseData) => {
  const response = await api.post('/courses', courseData);
  return response.data;
};