import { db,users,roles } from 'astro:db';
import {hashPassword} from '@/lib/crypt-pasword';
//importar el encriptador de contraseñas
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
			password: hashPassword('Ulili1998@'),
			role_id: 1,
			created_at: new Date(),
			updated_at: new Date(),
			deleted_at: null
		},
	  ])
}
