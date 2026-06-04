import apiClient from './api';

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  thumbnail: string | null;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'ALL_LEVELS';
  category: string;
  tags: string[];
  price: number;
  isPublished: boolean;
  instructor: {
    id: string;
    name: string;
  };
}

export interface CourseFilters {
  page?: number;
  limit?: number;
  category?: string;
  level?: string;
  search?: string;
  sort?: string;
  order?: 'asc' | 'desc';
}

export const courseService = {
  getAllCourses: async (filters: CourseFilters = {}) => {
    const response = await apiClient.get('/courses', { params: filters });
    return response.data;
  },

  getCourseBySlug: async (slug: string) => {
    const response = await apiClient.get(`/courses/${slug}`);
    return response.data;
  },

  createCourse: async (data: Partial<Course>) => {
    const response = await apiClient.post('/courses', data);
    return response.data;
  },

  updateCourse: async (id: string, data: Partial<Course>) => {
    const response = await apiClient.put(`/courses/${id}`, data);
    return response.data;
  },

  deleteCourse: async (id: string) => {
    const response = await apiClient.delete(`/courses/${id}`);
    return response.data;
  },

  publishCourse: async (id: string, publish: boolean) => {
    const response = await apiClient.patch(`/courses/${id}/publish`, { publish });
    return response.data;
  },
};
