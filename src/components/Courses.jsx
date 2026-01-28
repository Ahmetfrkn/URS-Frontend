import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCourses, enrollCourse } from '../api/courses';

export default function Courses() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['courses'],
    queryFn: getCourses,
  });

  const mutation = useMutation({
    mutationFn: enrollCourse,
    onSuccess: () => {
      alert('Derse kayıt başarılı!');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });

  const handleEnroll = (course_id) => {
    mutation.mutate({ course_id, student_id: 1 });
  };

  if (isLoading) return <p>Loading...</p>;
  if (!data || data.length === 0) return <p>Henüz hiç kurs eklenmemiş.</p>;
  return (
    <ul>
      {data?.map(course => (
        <li key={course.course_id}>
          {course.title} ({course.code})
          <button onClick={() => handleEnroll(course.course_id)}>
            Enroll
          </button>
        </li>
      ))}
    </ul>
  );
}
