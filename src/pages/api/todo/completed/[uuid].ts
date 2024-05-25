import {completeTodo,uncompleteTodo } from "@/models/todo";
import type { APIRoute } from "astro";
import { getUser } from "@/models/users";
import { getSession } from "auth-astro/server";


export const PUT: APIRoute = async ({ request }) => {
    
    try{
        const session = await getSession(request);

        if (!session) {
            return new Response('Unauthorized', {status: 401});
        }

        const user = await getUser(session.user?.email!);

        if(!user){
            return new Response('Unauthorized', {status: 401});
        }

        const {uuid} = await request.json();

        if(!uuid){
            return new Response('No uuid provided', {status: 400});
        }

        const todo = await completeTodo(uuid);

        if(!todo){
            return new Response('No todo found', {status: 404});
        }
    
        return new Response(JSON.stringify(todo), {status: 200});
    
    }catch(error:any){
        return new Response(error.message, {status: 400});
    }
}


export const DELETE: APIRoute = async ({ request }) => {
    
    try{
        const session = await getSession(request);

        if (!session) {
            return new Response('Unauthorized', {status: 401});
        }

        const user = await getUser(session.user?.email!);

        if(!user){
            return new Response('Unauthorized', {status: 401});
        }

        const {uuid} = await request.json();

        if(!uuid){
            return new Response('No uuid provided', {status: 400});
        }

        const todo = await uncompleteTodo(uuid);

        if(!todo){
            return new Response('No todo found', {status: 404});
        }
    
        return new Response(JSON.stringify(todo), {status: 200});
    
    }catch(error:any){
        return new Response(error.message, {status: 400});
    }
}
