import Credentials  from "@auth/core/providers/credentials";
import { defineConfig } from "auth-astro"
import { getUserFromDb } from '@/models/users';
import { CredentialsSignin } from "@auth/core/errors";

class InvalidLoginError extends CredentialsSignin {
    code = "Invalid identifier or password";
    message = "Invalid identifier or password";
  }
   

export default defineConfig({
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {},
                
            },
            authorize: async (credentials: any)  =>  { 
                //si usuario y contraseña son null
                if (!credentials.email || !credentials.password) {
                    throw new InvalidLoginError();
                }
                const user = await getUserFromDb(credentials.email, credentials.password);

                if (!user) {
                    throw new InvalidLoginError();
                }
                return user;
            },
        }),
    ],
    session: {
        //una hora
       maxAge: 60 * 60,
       updateAge: 60,
    },
});