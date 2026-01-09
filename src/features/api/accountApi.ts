import {createApi} from "@reduxjs/toolkit/query/react";
import {fetchBaseQuery} from "@reduxjs/toolkit/query";
import {base_url} from "../../utils/constants.ts";
import type {UserData, UserProfile, UserRegister} from "../../utils/types";

export const accountApi = createApi({
    reducerPath: '/account',
    baseQuery: fetchBaseQuery({baseUrl: base_url}),
    endpoints: (builder) => ({
        registerUser: builder.mutation<UserProfile, UserRegister>({
            query: user => ({
                url: '/account/register',
                method: 'POST',
                body: user
            })
        }),
        fetchUser: builder.query<UserProfile, string>({
            query: token => ({
                url: '/account/login',
                method: 'POST',
                headers: {
                    Authorization: token
                }
            })
        }),
        updateUser: builder.mutation<UserProfile, { login: string, token: string, user: Omit<UserData, 'login'> }>({
            query: ({user, login, token}) => ({
                url: `/account/user/${login}`,
                method: 'PATCH',
                body: user,
                headers: {
                    Authorization: token
                }
            })
        }),
        changePassword: builder.mutation<void, { token: string, newPassword: string}>({
            query: ({token, newPassword}) => ({
                url: `/account/password`,
                method: 'PATCH',
                body: {password: newPassword},
                headers: {
                    Authorization: token
                }
            })
        })
    })
})

export const {useFetchUserQuery, useLazyFetchUserQuery,useUpdateUserMutation, useChangePasswordMutation, useRegisterUserMutation} = accountApi;