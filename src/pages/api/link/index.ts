import { getLinks } from "@/models/links";

import type { APIRoute } from "astro";

import { getUser } from "@/models/users";

import { validateRole, validateToken } from "@/utils/tokenValidation";

export const GET: APIRoute = async ({ request }) => {

    try{
        var token = request.headers.get("Authorization");

        await validateToken(token);

        await validateRole(token, 1);

        const user = await getUser(token);

        return getLinks(user.id);

    }catch(error){
        return new Response(error.message, {status: 500});
    }

}