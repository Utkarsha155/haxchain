import api from "./axiosInstance"

export const addCollaborator = (data) =>
  api.post("/collaborator/add", data)

export const removeCollaborator = (data) =>
  api.post("/collaborator/remove", data)

export const getCollaborators = (caseId) =>
  api.get(`/collaborator/${caseId}`)

export const getMyCollaboratorCases = () =>
  api.get("/collaborator/my-cases")
