import api from "./axiosInstance"

export const getCaseEvidences = (caseId) =>
  api.get(`/evidence/case/${caseId}`)

export const uploadEvidence = (formData) =>
  api.post("/evidence/upload", formData)

export const verifyEvidence = (evidenceId) =>
  api.get(`/evidence/verify/${evidenceId}`)

export const viewEvidence = (evidenceId) =>
  api.get(`/evidence/view/${evidenceId}`)
