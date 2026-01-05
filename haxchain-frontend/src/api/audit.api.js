import api from "./axiosInstance"

export const getCaseAuditTimeline = (caseId) =>
  api.get(`/audit/case/${caseId}`)

export const getEvidenceAuditTimeline = (evidenceId) =>
  api.get(`/audit/evidence/${evidenceId}`)

export const downloadAuditReport = (caseId) =>
  api.get(`/report/audit/${caseId}`, {
    responseType: "blob"
  })
