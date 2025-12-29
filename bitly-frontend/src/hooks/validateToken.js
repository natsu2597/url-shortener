import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../stores/authStore"
import { authApi } from "../api/authApi";



export const validateToken = () => {
    const logout = useAuthStore((state) => state.logout);

    return useQuery({
        queryKey : ["validate-token"],
        queryFn : authApi.validate,
        retry : false,
        enabled : !!useAuthStore.getState().token,
        onError: () => {
            logout();
        },
    })
}