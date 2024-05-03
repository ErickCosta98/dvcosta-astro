//endpoint para registrar un link
import { createLink } from "@/models/links";
import type { APIRoute } from "astro";
import { getUser } from "@/models/users";
import { validateRole, validateToken } from "@/utils/tokenValidation";

export const POST: APIRoute = async ({ request }) => {
      try{
            if (request.headers.get("Content-Type") !== "application/json") {
            throw new Error("Invalid request");
            }
    
            var token = request.headers.get("Authorization");
    
            await validateToken(token);
    
            await validateRole(token, 1);
            
            const user = await getUser(token);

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
      }catch(error){
        return new Response(error.message, {status: 500});
      }

  }



