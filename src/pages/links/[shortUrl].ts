import { getLinkUrl } from '@/models/links';
import {validateRole} from '@/models/users';
import type { APIRoute } from "astro";



export const GET: APIRoute = async ({ params }) => {
    const { shortUrl } = params;
    const link = await getLinkUrl(shortUrl);

  if (!link) {
    return new Response(null, {
      status: 404,
      statusText: 'No encontrado'
    });
  };
   
  //redirect to the original url
    return Response.redirect(link.url, 301);
  
}
