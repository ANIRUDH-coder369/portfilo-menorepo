import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { PHONEDELETE_REQUEST, PHONEGET_RESPONSE, PHONEPOST_REQUEST, PHONEUPDATE_REQUEST } from "@repo/types"

export const AuthApi = createApi({
    reducerPath: "AuthApi",
    baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000/api/auth", credentials: "include" }),
    endpoints: (builder) => {
        return {
            phoneGet: builder.query<PHONEGET_RESPONSE, void>({
                query: () => {
                    return {
                        url: "/get",
                        method: "GET"
                    }
                },
            }),
            phonePost: builder.mutation<void, PHONEPOST_REQUEST>({
                query: userData => {
                    return {
                        url: "/post",
                        method: "POST",
                        body: userData
                    }
                },
            }),
            phoneUpdate: builder.mutation<void, PHONEUPDATE_REQUEST>({
                query: userData => {
                    return {
                        url: "/update/" + userData.id,
                        method: "PUT",
                        body: userData
                    }
                },
            }),
            phoneDelete: builder.mutation<void, PHONEDELETE_REQUEST>({
                query: userData => {
                    return {
                        url: "/delete/" + userData.id,
                        method: "DELETE",
                    }
                },
            }),

        }
    }
})

export const { usePhonePostMutation, usePhoneGetQuery, usePhoneUpdateMutation, usePhoneDeleteMutation } = AuthApi
