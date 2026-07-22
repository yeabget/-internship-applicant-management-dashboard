import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://infnova-intern.vercel.app/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export interface Applicant {
  id: string;
  fullName: string;
  email: string;
  country: string;
  track: string;
  status: 'pending' | 'shortlisted' | 'accepted' | 'rejected';
  university?: string;
  applicationDate?: string;
}

interface ApplicantsResponse {
  data: Applicant[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface DashboardSummary {
  totalApplicants: number;
  byStatus: Record<string, number>;
  byTrack: Record<string, number>;
}

export const useApplicants = (params?: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  track?: string;
  country?: string;
  experienceLevel?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}) => {
  return useQuery<ApplicantsResponse>({
    queryKey: ["applicants", params],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/applicants`, {
        ...getAuthHeaders(),
        params,
      });
      return response.data;
    },
    placeholderData: (previousData) => previousData,
  });
};

export const useApplicant = (id: string) => {
  return useQuery<Applicant>({
    queryKey: ["applicant", id],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/applicants/${id}`, getAuthHeaders());
      return response.data;
    },
    enabled: !!id,
  });
};

// Maps to the exact backend summary endpoint
export const useStatistics = () => {
  return useQuery<DashboardSummary>({
    queryKey: ["dashboard-summary"],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/dashboard/summary`, getAuthHeaders());
      return response.data;
    },
  });
};

export const useUpdateApplicantStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await axios.patch(
        `${API_BASE_URL}/applicants/${id}/status`,
        { status },
        getAuthHeaders()
      );
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["applicants"] });
      queryClient.invalidateQueries({ queryKey: ["applicant", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-summary"] });
    },
  });
};