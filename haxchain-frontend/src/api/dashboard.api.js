import api from "./axios"

export const getDashboardStats = () =>
  api.get("/dashboard/stats")

export const getAllCases = () =>
  api.get("/cases")

export const getCaseById = (id) =>
  api.get(`/cases/${id}`)

export const getCaseEvidences = (caseId) =>
  api.get(`/evidences/case/${caseId}`)
