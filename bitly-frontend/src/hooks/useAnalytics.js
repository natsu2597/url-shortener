import { useQuery } from "@tanstack/react-query"
import { analyticsApi } from "../api/analyticsApi"



export const useUserAnalytics = (shortCode, startDate, endDate) => {
    return useQuery({
        queryKey : ["urlAnalytics", shortCode, startDate, endDate],
        queryFn : () => analyticsApi.getUrlAnalytics({shortUrl : shortCode, startDate, endDate }),
        enabled : !!shortCode && !!startDate && !!endDate
    })
}