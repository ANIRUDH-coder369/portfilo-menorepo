import { SKILL_CREATE, SKILL_DELETE, SKILL_GET, SKILL_UPDATE } from "@repo/types"
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const skillApi = createApi({
    reducerPath: "skillApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/skill",
        credentials: "include"
    }),
    endpoints: (builder) => {
        return {
            getSkill: builder.query<SKILL_GET, void>({
                query: () => {
                    return {
                        url: "/get",
                        method: "GET"
                    }
                },
            }),
            addSkill: builder.mutation<void, SKILL_CREATE>({
                query: userData => {
                    return {
                        url: "/post",
                        method: "POST",
                        body: userData
                    }
                },
            }),
            updateSkill: builder.mutation<void, SKILL_UPDATE>({
                query: userData => {
                    return {
                        url: "/update/" + userData.id,
                        method: "PUT",
                        body: userData
                    }
                },
            }),
            deleteSkill: builder.mutation<void, SKILL_DELETE>({
                query: userData => {
                    return {
                        url: "/delete/" + userData.id,
                        method: "DELETE",
                        body: userData
                    }
                },
            }),

        }
    }
})

export const { useAddSkillMutation, useGetSkillQuery, useDeleteSkillMutation, useUpdateSkillMutation } = skillApi
