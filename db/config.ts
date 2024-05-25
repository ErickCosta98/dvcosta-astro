import { defineDb, defineTable, column, sql } from 'astro:db';


//tabla de usuarios 
const users = defineTable({
  columns: {
    id: column.number({primaryKey: true, autoIncrement: true,unique: true}),
    name: column.text({optional: false}),
    email: column.text({unique: true, optional: false}),
    password: column.text({optional: false}),
    role_id: column.number({references: () => roles.columns.id}),
    created_at: column.date({optional: false}),
    updated_at: column.date({optional: false}),
    deleted_at: column.date({optional: true}),
  }
});

//roles de usuarios
const roles = defineTable({
  columns: {
    id: column.number({primaryKey: true, autoIncrement: true,unique: true}),
    name: column.text({optional: false}),
    created_at: column.date({optional: false}),
    updated_at: column.date({optional: false}),
    deleted_at: column.date({optional: true}),
  },
});

//links para shortUrl
const links = defineTable({
  columns: {
    id: column.number({primaryKey: true, autoIncrement: true,unique: true}),
    user_id: column.number({references: () => users.columns.id}),
    url: column.text({optional: false}),
    shortUrl: column.text({unique: true,optional: false}),
    created_at: column.date({optional: false}),
    updated_at: column.date({optional: false}),
    deleted_at: column.date({optional: true}),
  },
});


//tablas para Todo 
const todos = defineTable({
  columns: {
    id: column.number({primaryKey: true, autoIncrement: true,unique: true}),
    uuid: column.text({unique: true}),
    title: column.text({optional: false}),
    completed: column.boolean({default: sql`false`}),
    user_id: column.number({references: () => users.columns.id}),
    created_at: column.date({optional: false}),
    updated_at: column.date({optional: false}),
    deleted_at: column.date({optional: true}),
  }
});
//anotaciones para todos
const annotations = defineTable({
  columns: {
    id: column.number({primaryKey: true, autoIncrement: true,unique: true}),
    todo_id: column.number({references: () => todos.columns.id, optional: false}),
    text: column.text({optional: false}),
    created_at: column.date({optional: false}),
    updated_at: column.date({optional: false}),
    deleted_at: column.date({optional: true}),
  }
});

//sublist para todos
const sublists = defineTable({
  columns: {
    id: column.number({primaryKey: true, autoIncrement: true,unique: true}),
    todo_id: column.number({references: () => todos.columns.id,optional: false}),
    text: column.text({optional: false}),
    completed: column.boolean({default: sql`false`}),
    created_at: column.date({optional: false}),
    updated_at: column.date({optional: false}),
    deleted_at: column.date({optional: true}),
  }
});
//deadline para todos
const deadlines = defineTable({
  columns: {
    id: column.number({primaryKey: true, autoIncrement: true,unique: true}),
    todo_id: column.number({references: () => todos.columns.id,optional: false}),
    date: column.date({optional: false}),
    created_at: column.date({optional: false}),
    updated_at: column.date({optional: false}),
    deleted_at: column.date({optional: true}),
  }
});





// https://astro.build/db/config
export default defineDb({
  tables: {
    roles,
    users,
    links,
    todos,
    annotations,
    sublists,
    deadlines
  }
});
