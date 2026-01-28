import  api  from './api';

// Derse ait ödevleri al
export const getAssignments = async (course_id) => {
  const res = await api.get(`/courses/${course_id}/assignments`);
  return res.data;
};

// Ödev gönder
export const submitAssignment = async (data) => {
  const res = await api.post('/submissions', data);
  return res.data;
};
