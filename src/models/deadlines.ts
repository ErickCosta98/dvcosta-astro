import {db,deadlines,sql} from 'astro:db';


//create a deadline
export const createDeadline = async (todo_id: number,date:Date) => {
    return await db.insert(deadlines).values([
        {
            todo_id,
            date,
            created_at: new Date(),
            updated_at: new Date(),
            deleted_at: null
        }
    ]).returning();
}