import { defineDb, defineTable, column } from 'astro:db';


//tabla de usuarios 
const users = defineTable({
  columns: {
    id: column.number({primaryKey: true, autoIncrement: true,unique: true}),
    name: column.text(),
    email: column.text({unique: true}),
    password: column.text(),
    role_id: column.number({references: () => roles.columns.id}),
    created_at: column.date(),
    updated_at: column.date(),
    deleted_at: column.date({optional: true}),
  }
});

//roles de usuarios
const roles = defineTable({
  columns: {
    id: column.number({primaryKey: true, autoIncrement: true,unique: true}),
    name: column.text(),
    created_at: column.date(),
    updated_at: column.date(),
    deleted_at: column.date({optional: true}),
  },
});

//links para shortUrl
const links = defineTable({
  columns: {
    id: column.number({primaryKey: true, autoIncrement: true,unique: true}),
    user_id: column.number({references: () => users.columns.id}),
    url: column.text(),
    shortUrl: column.text({unique: true}),
    created_at: column.date(),
    updated_at: column.date(),
    deleted_at: column.date({optional: true}),
  },
});





// https://astro.build/db/config
export default defineDb({
  tables: {
    roles,
    users,
    links
  }
});
