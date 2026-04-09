import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { INPUT_CREATE_REQUEST, INPUT_DELETE_REQUEST, INPUT_GET_RESPONSE, INPUT_UPDATE_REQUEST } from "@repo/types"

export const InputApi = createApi({
    reducerPath: "InputApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/input",
        credentials: "include"
    }),
    endpoints: (builder) => {
        return {
            getInput: builder.query<INPUT_GET_RESPONSE, void>({
                query: () => {
                    return {
                        url: "/get",
                        method: "GET"
                    }
                },
            }),
            createInput: builder.mutation<void, INPUT_CREATE_REQUEST>({
                query: userData => {
                    return {
                        url: "/post",
                        method: "POST",
                        body: userData
                    }
                },
            }),
            updateInput: builder.mutation<void, INPUT_UPDATE_REQUEST>({
                query: userData => {
                    return {
                        url: "/update/" + userData.id,
                        method: "PUT",
                        body: userData
                    }
                },
            }),
            deleteInput: builder.mutation<void, INPUT_DELETE_REQUEST>({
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

export const { useCreateInputMutation, useGetInputQuery, useUpdateInputMutation, useDeleteInputMutation } = InputApi
