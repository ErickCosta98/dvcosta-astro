import {login} from "@/models/users";
import type { LoginRequest } from '@/interfaces/login';
import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ request }) => {
    if (request.headers.get("Content-Type") === "application/json") {
    const body = await request.json();
    const req: LoginRequest = {
      email: body.email,
      password: body.password,
    };
        return login(req);
    }
    return new Response("Invalid request", { status: 400 });
  }



