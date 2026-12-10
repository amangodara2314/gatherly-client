import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../constants/queryKeys";
import { landingPageService } from "../../services/landingPageService";

function invalidateLandingPage(queryClient, eventId) {
  return Promise.all([
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.LANDING_PAGE.DETAIL(eventId),
    }),
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.EVENTS.DETAIL(eventId),
    }),
  ]);
}

export function useUpdateLandingPageTheme(eventId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) =>
      landingPageService.updateTheme({ eventId, payload }),
    onSuccess: () => invalidateLandingPage(queryClient, eventId),
  });
}

export function useReplaceLandingPageSections(eventId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (sections) =>
      landingPageService.replaceSections({ eventId, sections }),
    onSuccess: () => invalidateLandingPage(queryClient, eventId),
  });
}

export function useUpdateLandingPageSection(eventId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ sectionId, payload }) =>
      landingPageService.updateSection({ eventId, sectionId, payload }),
    onSuccess: () => invalidateLandingPage(queryClient, eventId),
  });
}

export function useUploadLandingPageImage(eventId) {
  return useMutation({
    mutationFn: ({ file, onUploadProgress }) =>
      landingPageService.uploadImage({ eventId, file, onUploadProgress }),
  });
}
