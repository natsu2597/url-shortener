import api  from "./api";



export const authApi = {
    login : (data) => api.post("/api/auth/public/login", data),

    register : (data) => api.post("/api/auth/public/register", data),

    validate : () => api.get("/api/auth/public/validate"),
}