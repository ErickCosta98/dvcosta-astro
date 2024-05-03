import { db,users,roles } from 'astro:db';
import { secret } from "@/utils/const";
//importar el encriptador de contraseñas
import  bcrypt  from 'bcrypt'
// https://astro.build/db/seed
export default async function seed() {

	// Seed roles
	await db.insert(roles).values([
		{
			name: 'Admin',
			created_at: new Date(),
			updated_at: new Date(),
			deleted_at: null
		},
		{
			name: 'User',
			created_at: new Date(),
			updated_at: new Date(),
			deleted_at: null
		}
	  ])
	// Seed users	
	await db.insert(users).values([
		{
			name: 'Admin',
			email: 'erickhcosta98@gmail.com',
			password: await bcrypt.hash('Ulili1998@', 10),
			role_id: 1,
			created_at: new Date(),
			updated_at: new Date(),
			deleted_at: null
		},
	  ])
}
