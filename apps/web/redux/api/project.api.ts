import { PROJECT_CREATE, PROJECT_DELETE, PROJECT_GET, PROJECT_UPDATE } from "@repo/types"
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const projectApi = createApi({
    reducerPath: "projectApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/project",
        credentials: "include"
    }),
    endpoints: (builder) => {
        return {
            getProject: builder.query<PROJECT_GET, void>({
                query: () => {
                    return {
                        url: "/get",
                        method: "GET"
                    }
                },
            }),
            create_02: builder.mutation<void, PROJECT_CREATE>({
                query: userData => {
                    return {
                        url: "/post",
                        method: "POST",
                        body: userData
                    }
                },
            }),
            updateProject: builder.mutation<void, PROJECT_UPDATE>({
                query: userData => {
                    return {
                        url: "/update/" + userData.id,
                        method: "PUT",
                        body: userData
                    }
                },
            }),
            delete_project: builder.mutation<void, PROJECT_DELETE>({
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

export const { useCreate_02Mutation, useGetProjectQuery, useUpdateProjectMutation, useDelete_projectMutation } = projectApi
