import { getAllTodos,createTodo } from "@/models/todo";
import {createDeadline} from "@/models/deadlines";
import type { APIRoute } from "astro";
import { getUser } from "@/models/users";
import { getSession } from "auth-astro/server";
import type { todoDTO } from "@/interfaces/todos";


export const GET: APIRoute = async ({ request }) => {
    
        try{
            const session = await getSession(request);
    
            if (!session) {
                return new Response('Unauthorized', {status: 401});
            }
    
            const user = await getUser(session.user?.email!);

            if(!user){
                return new Response('Unauthorized', {status: 401});
            }

            const todos = await getAllTodos(user.id);

            if(!todos){
                return new Response('No todos found', {status: 404});
            }
    
            return new Response(JSON.stringify(todos), {status: 200});
    
        }catch(error:any){
            return new Response(error.message, {status: 400});
        }
}


export const POST: APIRoute = async ({ request }) => {
    
    try{
        const session = await getSession(request);

        if (!session) {
            return new Response('Unauthorized', {status: 401});
        }

        const user = await getUser(session.user?.email!);

        if(!user){
            return new Response('Unauthorized', {status: 401});
        }

        const {title,dueDate} = await request.json();

        if(!title){
            return new Response('No title provided', {status: 400});
        }

        const todo = await createTodo(user.id,title);

        if(!todo){
            return new Response('Error creating todo', {status: 400});
        }

        if(dueDate){
            //create deadline
            const deadline = await createDeadline(todo[0].id,dueDate);
            if(!deadline){
                return new Response('Error creating deadline', {status: 400});
            }
        }

        const todoDTO:todoDTO = {
            title:todo[0].title,
            isCompleted:todo[0].completed,
            uuid:todo[0].uuid,
            dueDate:dueDate,
        }

        return new Response(JSON.stringify(todoDTO), {status: 200});

    }catch(error:any){
        return new Response(error.message, {status: 400});
    }
}

