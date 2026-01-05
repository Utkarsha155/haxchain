import api from "./axiosInstance"

export const createCase = (data) =>
  api.post("/case/create", data)

export const getAllCases = () =>
  api.get("/case")

export const getCaseById = (id) =>
  api.get(`/case/${id}`)
