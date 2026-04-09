import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { INFROMATION_CREATE, INFROMATION_GET, INFROMATION_REMOVE, INFROMATION_UPDATE } from "@repo/types"

export const infromationApi = createApi({
    reducerPath: "infromationApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/infromation",
        credentials: "include"
    }),
    endpoints: (builder) => {
        return {
            get: builder.query<INFROMATION_GET, void>({
                query: () => {
                    return {
                        url: "/get",
                        method: "GET"
                    }
                },
            }),
            add: builder.mutation<void, INFROMATION_CREATE>({
                query: userData => {
                    return {
                        url: "/post",
                        method: "POST",
                        body: userData
                    }
                },
            }),
            update: builder.mutation<void, INFROMATION_UPDATE>({
                query: userData => {
                    return {
                        url: "/update/" + userData.id,
                        method: "PUT",
                        body: userData
                    }
                },
            }),
            remove: builder.mutation<void, INFROMATION_REMOVE>({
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

export const { useGetQuery, useAddMutation, useUpdateMutation, useRemoveMutation } = infromationApi
