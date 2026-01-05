import api from "./axiosInstance"

export const getMyProfile = () => {
  return api.get("/profile/me")
}
