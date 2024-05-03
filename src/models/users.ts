import jsonwebtoken from 'jsonwebtoken';
import  bcrypt  from 'bcrypt'
import {db,users,eq, sql} from 'astro:db';
import { secret } from "@/utils/const";
import type { LoginRequest } from '@/interfaces/login';



export  const  login = async (req: LoginRequest) => {

    const user = await db.select().from(users).where(sql` email = ${req.email} AND deleted_at IS NULL`);
    
    if (!user[0]) {
        return new Response('User not found', {status: 404});
    }
    
    if(await bcrypt.compare(req.password, user[0].password) === false){
        return new Response('Invalid password', {status: 401});
    }
    const token = jsonwebtoken.sign({id: user[0].id, name: user[0].name,email: user[0].email,role:user[0].role_id}, secret, {expiresIn: '1h'});
    return new Response(JSON.stringify({
        user: {
            id: user[0].id,
            name: user[0].name,
            email: user[0].email,
        },
        token
    }), {status: 200});
}



export const getUser = async(token: string) => {
    token = token.split(' ')[1];
    const decoded:any = jsonwebtoken.verify(token, secret);
    const user = await db.select().from(users).where(eq(users.id, decoded.id));
    if (!user[0]) {
        throw new Error('User not found');
    }
    return user[0];
}
