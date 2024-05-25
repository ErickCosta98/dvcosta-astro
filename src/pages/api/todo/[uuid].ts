import { deleteTodo, getOneTodo, updateTodo } from "@/models/todo";

import type { APIRoute } from "astro";

import { getUser } from "@/models/users";

import { getSession } from "auth-astro/server";


export const GET: APIRoute = async ({ request,params }) => {

    try{
        const { uuid } = params;
        if (!uuid) {
            return new Response('No uuid provided', {status: 400});
        }
        const session = await getSession(request);

        if (!session) {
            return new Response('Unauthorized', {status: 401});
        }

        const user = await getUser(session.user?.email!);

        if(!user){
            return new Response('Unauthorized', {status: 401});
        }

        const todo = await getOneTodo(uuid,user.id);

        if(!todo){
            return new Response('No todo found', {status: 404});
        }

        return new Response(JSON.stringify(todo), {status: 200});

    }catch(error:any){
        return new Response(error.message, {status: 400});
    }

}


//update a todo
export const PUT: APIRoute = async ({ request,params }) => {
    
    try{
        const { uuid } = params;
        if (!uuid) {
            return new Response('No uuid provided', {status: 400});
        }
        const session = await getSession(request);

        if (!session) {
            return new Response('Unauthorized', {status: 401});
        }

        const user = await getUser(session.user?.email!);

        if(!user){
            return new Response('Unauthorized', {status: 401});
        }

        const {title} = await request.json();

        if(!title){
            return new Response('No title provided', {status: 400});
        }

        const todo = await updateTodo(uuid,title);

        if(!todo){
            return new Response('Error updating todo', {status: 400});
        }

        return new Response(JSON.stringify(todo), {status: 200});

    }catch(error:any){
        return new Response(error.message, {status: 400});
    }
}

//delete a todo
export const DELETE: APIRoute = async ({ request,params }) => {
    
    try{
        const { uuid } = params;
        if (!uuid) {
            return new Response('No uuid provided', {status: 400});
        }
        const session = await getSession(request);

        if (!session) {
            return new Response('Unauthorized', {status: 401});
        }

        const user = await getUser(session.user?.email!);

        if(!user){
            return new Response('Unauthorized', {status: 401});
        }

        const todo = await deleteTodo(uuid);

        if(!todo){
            return new Response('Error deleting todo', {status: 400});
        }

        return new Response(JSON.stringify(todo), {status: 200});

    }catch(error:any){
        return new Response(error.message, {status: 400});
    }
}