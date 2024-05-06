import { db,links,eq } from "astro:db";



export const getLinkUrl = async (shortUrl: string) => {
    const link = await db.select({url:links.url}).from(links).where(eq(links.shortUrl, shortUrl));
    if (!link) {
        return null;
    }
    return link[0];
}

export const createLink = async (url: string, shortUrl: string, userId:number) => {

    try{
        await db.insert(links).values([
            {
                url,
                shortUrl,
                user_id: userId,
                created_at: new Date(),
                updated_at: new Date(),
                deleted_at: null
            }
        ]);
        const response = {
            "message": "Link created",
            "shortUrl": shortUrl,
        }
        
        return new Response(JSON.stringify(response), {status: 200});

    }catch(error: any){
        throw new Error(error?.message);
    }
}

//obtener todos los links de un usuario
export const getLinks = async (userId:number) => {
    try{
        const linksList = await db.select().from(links).where(eq(links.user_id, userId));
        return new Response(JSON.stringify(linksList), {status: 200});
    }
    catch(error: any){
        throw new Error(error?.message);
    }
}