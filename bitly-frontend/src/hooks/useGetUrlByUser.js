import { useQuery } from "@tanstack/react-query"
import { analyticsApi } from "../api/analyticsApi"



export const useGetUrlByUser = () => {
    return useQuery({
        queryKey : ["getUrlByUser"],
        queryFn : () => analyticsApi.getUrlsByUser(),
    })
}