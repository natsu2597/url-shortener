import { useAuthStore } from "../stores/authStore"
import { authApi } from "../api/authApi"
import { useMutation } from "@tanstack/react-query"
import toast from "react-hot-toast";




export const useLogin = () => {
    const login = useAuthStore((state) => state.login);

    return useMutation({
        mutationFn : authApi.login,

        onSuccess : (res) => {
            console.log("LOGIN RESPONSE", res.data);
            const token = res.data?.token || res.data
            
            if(!token){
                toast.error("Invalid login response");
                return
            }

            login(token)
            toast.success("User logged in successfully")
        },

        onError: (error) => {
            toast.error("Failed to authenticate user")
    },
    })
}