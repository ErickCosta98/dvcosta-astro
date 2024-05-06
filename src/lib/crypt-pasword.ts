import  {
    scryptSync,
} from 'crypto';
import {secret} from '@/utils/const';

export const hashPassword = (password: string) => {
    const hash = scryptSync(password, secret, 64).toString('hex');
    return  hash ;
}


export const comparePassword = (password: string, hash: string) => {
    return scryptSync(password, secret, 64).toString('hex') === hash;
}