import {sqliteTable, integer, text} from 'drizzle-orm/sqlite-core';
import {edificios} from 'src/edificios/schema';
import {usuarios} from 'src/usuarios/schema';

export const tareas = sqliteTable('tareas', {

    id_tarea: integer('id_tarea').primaryKey(),
    id_edif: integer('id_edif').notNull().references(() => edificios.id_edif),
    id_usu: integer('id_usu').notNull().references(() => usuarios.id_usu),
    desc_tarea: text('desc_tarea').notNull(),
    fechasig_tarea: text('fechasig_tarea').notNull(),
    fechlimit_tarea: text('fechlimit_tarea').notNull()
});

