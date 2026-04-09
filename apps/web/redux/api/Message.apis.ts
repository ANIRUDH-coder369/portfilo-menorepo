import { CREATE_MESSAGE_REQUEST, DELETE_MESSAGE_REQUEST, READ_MESSAGE_RESPONSE, UPDATE_MESSAGE_REQUEST } from "@repo/types"
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const messageApi = createApi({
    reducerPath: "messageApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/message",
        credentials: "include"
    }),
    endpoints: (builder) => {
        return {
            readMessage: builder.query<READ_MESSAGE_RESPONSE, void>({
                query: () => {
                    return {
                        url: "/get",
                        method: "GET"
                    }
                },
            }),
            createMessage: builder.mutation<void, CREATE_MESSAGE_REQUEST>({
                query: userData => {
                    return {
                        url: "/post",
                        method: "POST",
                        body: userData
                    }
                },
            }),

            updateMessage: builder.mutation<void, UPDATE_MESSAGE_REQUEST>({
                query: userData => {
                    return {
                        url: "/update/" + userData.id,
                        method: "PUT",
                        body: userData
                    }
                },
            }),
            deleteMessage: builder.mutation<void, DELETE_MESSAGE_REQUEST>({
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

export const { useCreateMessageMutation, useReadMessageQuery,
    useUpdateMessageMutation,
    useDeleteMessageMutation
} = messageApi
