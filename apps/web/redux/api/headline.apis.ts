import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { INPUT_CREATE, INPUT_DELETE, INPUT_GET, INPUT_UPDATE } from "@repo/types"

export const input02Api = createApi({
    reducerPath: "input02Api",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/headline",
        credentials: "include"
    }),
    endpoints: (builder) => {
        return {
            getInput: builder.query<INPUT_GET, void>({
                query: () => {
                    return {
                        url: "/get",
                        method: "GET"
                    }
                },
            }),
            addinput: builder.mutation<void, INPUT_CREATE>({
                query: userData => {
                    return {
                        url: "/post",
                        method: "POST",
                        body: userData
                    }
                },
            }),
            updateInput: builder.mutation<void, INPUT_UPDATE>({
                query: userData => {
                    return {
                        url: "/update/" + userData.id,
                        method: "PUT",
                        body: userData
                    }
                },
            }),
            delteInput: builder.mutation<void, INPUT_DELETE>({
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

export const { useAddinputMutation, useGetInputQuery, useUpdateInputMutation, useDelteInputMutation } = input02Api
