import { getLinks } from "@/models/links";

import type { APIRoute } from "astro";

import { getUser } from "@/models/users";

import { getSession } from "auth-astro/server";


export const GET: APIRoute = async ({ request }) => {

    try{
        const session = await getSession(request);

        if (!session) {
            return new Response('Unauthorized', {status: 401});
        }

        const user = await getUser(session.user?.email!);

        return getLinks(user.id);

    }catch(error:any){
        return new Response(error.message, {status: 400});
    }

}