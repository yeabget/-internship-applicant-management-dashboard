import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import type { Applicant, ApplicantsResponse, Statistics, ApplicantQueryParams } from "../types/applicant";

export const useApplicants = (params: ApplicantQueryParams) => {
  return useQuery<ApplicantsResponse, Error>({
    queryKey: ["applicants", params],
    queryFn: async () => {
      const response = await api.get("/applicants", { params });
      return response.data;
    },
  });
};

export const useApplicantDetails = (id: string) => {
  return useQuery<Applicant, Error>({
    queryKey: ["applicant", id],
    queryFn: async () => {
      const response = await api.get(`/applicants/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useUpdateApplicantStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      // Changed to match common API endpoints that accept status changes via a sub-route or PUT/PATCH
      // Try changing this to api.put(...) or api.patch(`/applicants/${id}/status`, { status }) if it persists
      const response = await api.patch(`/applicants/${id}/status`, { status });
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["applicants"] });
      queryClient.invalidateQueries({ queryKey: ["applicant", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["statistics"] });
    },
  });
};

export const useStatistics = () => {
  return useQuery<Statistics, Error>({
    queryKey: ["statistics"],
    queryFn: async () => {
      const response = await api.get("/statistics");
      return response.data;
    },
  });
};