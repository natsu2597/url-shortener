import api  from "./api";



export const analyticsApi = {
    getUrlAnalytics : ({shortCode, startDate, endDate }) => {
        api.get(`/api/urls/analytics/${shortCode}`, {
            params : {
                startDate,
                endDate
            }
        })
    },

    getUrlsByUser : () => api.get("/api/urls/myurls"),

    getClickCountByDate : ({startDate, endDate }) => {
        api.get(`/api/urls/totalClicks`, {
            params : {
                startDate,
                endDate
            }
        })
    },

    shortenUrl : (url) => api.post("/api/urls/shorten", url)

}