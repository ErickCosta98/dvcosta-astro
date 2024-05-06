import jsonwebtoken from 'jsonwebtoken';
import { secret } from "@/utils/const";
import type { User } from '@auth/core/types';

export const validateRole = async(userdb: any, role: number) => {

    //quirtar bearer del token
    if (userdb.role_id !== role) {
        throw new Error('Unauthorized');
    }
}


    export const validateToken = async(token: string)=> {
        token = token.split(' ')[1];
        const decoded:any = jsonwebtoken.verify(token, secret);
        //si el token ya expiró se lanza un error
        if (decoded.exp <= Date.now() / 1000) {
            throw new Error('Token expired');
        }
    }
