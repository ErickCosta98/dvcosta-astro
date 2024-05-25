import {db,todos,sql, deadlines} from 'astro:db';
import {randomUUID} from 'crypto';


//get all todos de un usuario
export const getAllTodos = async (user_id: number) => {
    return db.select().from(todos).leftJoin(deadlines, sql`todos.id = deadlines.todo_id`)
    .where(sql`todos.user_id = ${user_id} AND todos.deleted_at IS NULL ORDER BY todos.created_at DESC`);
}


//get one todo
export const getOneTodo = async (uuid: string, user_id:number) => {
    return db.select().from(todos).leftJoin(deadlines, sql`todos.id = deadlines.todo_id`)
    .where(sql`todos.id = ${uuid} and todos.uuid = ${user_id} AND todos.deleted_at IS NULL ADN deadlines.deleted_at IS NULL ORDER BY todos.created_at DESC`);
}

//create a todo
export const createTodo = async (user_id: number,title:string) => {
    const uuid = randomUUID();
    return await db.insert(todos).values([
        {
            user_id,
            title,
            uuid,
            completed: false,
            created_at: new Date(),
            updated_at: new Date(),
            deleted_at: null
        }
    ]).returning();
}

//update a todo
export const updateTodo = async (uuid: string,title:string) => {
    return await db.update(todos).set({title,updated_at: new Date()}).where(sql`uuid = ${uuid}`).returning();
}

//delete a todo
export const deleteTodo = async (uuid: string) => {
    return await db.update(todos).set({deleted_at: new Date()}).where(sql`uuid = ${uuid}`).returning();
}

//complete a todo
export const completeTodo = async (uuid: string) => {
    return await db.update(todos).set({completed: true,updated_at: new Date()}).where(sql`uuid = ${uuid}`).returning();
}

//uncomplete a todo
export const uncompleteTodo = async (uuid: string) => {
    return await db.update(todos).set({completed: false,updated_at: new Date()}).where(sql`uuid = ${uuid}`).returning();
}