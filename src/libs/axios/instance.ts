import environment from "@/config/environment";
import axios from "axios";
import { Session } from "next-auth";
import { getSession } from "next-auth/react";


interface CusotmSession extends Session {
    accessToken?: string;
}

const headers = {
    "Content-Type": "application/json"
}

const instance = axios.create ({
    baseURL: environment.API_URL,
    headers,
    timeout: 60 * 1000,
});

instance.interceptors.request.use(
    async (request) => {
        const session: CusotmSession | null = await getSession();
        if(session && session.accessToken) {
            request.headers.Authorization = `Bearer ${session.accessToken}`;
        }
        return request;
    },
    (error) => Promise.reject(error),
);

instance.interceptors.response.use(
   (Response) => Response,
   (error) => Promise.reject(error),
);

export default instance;