import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAssignments, submitAssignment } from '../api/assignments';

export default function Assignments({ course_id }) {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['assignments', course_id],
    queryFn: () => getAssignments(course_id),
    enabled: !!course_id,
  });

  const mutation = useMutation({
    mutationFn: submitAssignment,
    onSuccess: () => {
      alert('Ödev gönderildi!');
      queryClient.invalidateQueries({
        queryKey: ['assignments', course_id],
      });
    },
  });

  const handleSubmit = (assignment_id) => {
    mutation.mutate({
      assignment_id,
      student_id: 1,
      content_url: 'https://example.com/solution.pdf',
    });
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <ul>
      {data?.map(a => (
        <li key={a.assignment_id}>
          {a.title} (Max: {a.max_points})
          <button onClick={() => handleSubmit(a.assignment_id)}>
            Submit
          </button>
        </li>
      ))}
    </ul>
  );
}
