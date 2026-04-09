import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { ABOUT_CREATE_REQUEST, ABOUT_DELETE_REQUEST, ABOUT_GET_RESPONSE, ABOUT_UPDATE_REQUEST } from "@repo/types"

export const AboutApi = createApi({
    reducerPath: "AboutApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/about",
        credentials: "include"
    }),
    endpoints: (builder) => {
        return {
            getAbout: builder.query<ABOUT_GET_RESPONSE, void>({
                query: () => {
                    return {
                        url: "/get",
                        method: "GET"
                    }
                },
            }),
            addAbout: builder.mutation<void, ABOUT_CREATE_REQUEST>({
                query: userData => {
                    return {
                        url: "/post",
                        method: "POST",
                        body: userData
                    }
                },
            }),
            addUpdate: builder.mutation<void, ABOUT_UPDATE_REQUEST>({
                query: userData => {
                    return {
                        url: "/update/" + userData.id,
                        method: "PUT",
                        body: userData
                    }
                },
            }),
            addDelete: builder.mutation<void, ABOUT_DELETE_REQUEST>({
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

export const { useAddAboutMutation, useAddDeleteMutation, useAddUpdateMutation, useGetAboutQuery } = AboutApi
