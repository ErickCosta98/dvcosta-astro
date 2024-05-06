//endpoint para registrar un link
import { createLink } from "@/models/links";
import type { APIRoute } from "astro";
import { getUser } from "@/models/users";
import { validateRole } from "@/utils/tokenValidation";
import { getSession } from "auth-astro/server";
export const POST: APIRoute = async ({ request }) => {
      try{
            if (request.headers.get("Content-Type") !== "application/json") {
            throw new Error("Invalid request");
            }
            const session = await getSession(request);
    
   
            if (!session) {
                return new Response('Unauthorized', {status: 401});
            }
            const user = await getUser(session.user?.email!);

            if (!user) {
                return new Response('User not found', {status: 404});
            }

            await validateRole(user, 1);
            
            

            const body = await request.json();
            const req = {
            url: body.url,
            shortUrl: body.shortUrl,
            };
            if(req.shortUrl == null || req.shortUrl == '')
            {
                req.shortUrl = Math.random().toString(36).substring(2, 7);
            }
            return createLink(req.url, req.shortUrl, user.id);
      }catch(error:any){
        return new Response(error.message, {status: 400});
      }

  }



