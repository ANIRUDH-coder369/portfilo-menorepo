import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { ADMIN_LOGIN_REQUEST, ADMIN_LOGIN_RESPONSE, ADMIN_LOGOUT_REQUEST } from "@repo/types"

export const AdminLoginApi = createApi({
    reducerPath: "AdminLoginApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/admin",
        credentials: "include"
    }),
    endpoints: (builder) => {
        return {
            getUsers: builder.query({
                query: () => {
                    return {
                        url: "/apiEndPoint",
                        method: "GET"
                    }
                },
            }),
            AdminLogin: builder.mutation<ADMIN_LOGIN_RESPONSE, ADMIN_LOGIN_REQUEST>({
                query: userData => {
                    return {
                        url: "/adminLogin",
                        method: "POST",
                        body: userData
                    }
                },
            }),
            AdminLogout: builder.mutation<void, ADMIN_LOGOUT_REQUEST>({
                query: userData => {
                    return {
                        url: "/adminLogout",
                        method: "POST",
                        body: userData
                    }
                },
            }),

        }
    }
})

export const { useAdminLoginMutation, useAdminLogoutMutation } = AdminLoginApi
