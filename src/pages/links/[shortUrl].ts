import { getLinkUrl } from '@/models/links';
import type { APIRoute } from "astro";



export const GET: APIRoute = async ({ params }) => {
    const { shortUrl } = params;

    if (!shortUrl) {
      return Response.redirect('/404', 404);
    }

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
