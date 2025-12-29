import { useMutation, useQuery } from "@tanstack/react-query"
import { analyticsApi } from "../api/analyticsApi"



export const useShortenUrl = () => {
    return useMutation({
        mutationFn : analyticsApi.shortenUrl,
    })
}