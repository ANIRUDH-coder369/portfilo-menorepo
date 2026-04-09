import { configureStore } from "@reduxjs/toolkit";
import { AdminLoginApi } from "./api/adminLogin.api";
import { AboutApi } from "./api/about.apis";
import { AuthApi } from "./api/auth.apis";
import { infromationApi } from "./api/infromation.apis";
import { InputApi } from "./api/input.apis";
import { input02Api } from "./api/headline.apis";
import { messageApi } from "./api/Message.apis";
import { skillApi } from "./api/skill.apis";
import { projectApi } from "./api/project.api";


const reduxStore = configureStore({
    reducer: {
        [AdminLoginApi.reducerPath]: AdminLoginApi.reducer,
        [AboutApi.reducerPath]: AboutApi.reducer,
        [AuthApi.reducerPath]: AuthApi.reducer,
        [infromationApi.reducerPath]: infromationApi.reducer,
        [InputApi.reducerPath]: InputApi.reducer,
        [input02Api.reducerPath]: input02Api.reducer,
        [messageApi.reducerPath]: messageApi.reducer,
        [skillApi.reducerPath]: skillApi.reducer,
        [projectApi.reducerPath]: projectApi.reducer,

    },
    middleware: def => def().concat(AdminLoginApi.middleware, AboutApi.middleware, AuthApi.middleware, infromationApi.middleware, InputApi.middleware, input02Api.middleware, messageApi.middleware, skillApi.middleware, projectApi.middleware)
})

export default reduxStore