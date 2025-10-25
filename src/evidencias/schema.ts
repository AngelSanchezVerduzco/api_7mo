import {sqliteTable, integer, text} from 'drizzle-orm/sqlite-core';
import {tareas} from 'src/tareas/schema';

export const evidencias = sqliteTable('evidencias', {

    id_evidencia: integer('id_evidencia').primaryKey(),
    imagen_evidencia: text('imagen_evidencia').notNull(),
    fecha_evidencia: text('fecha_evidencia').notNull(),
    id_tarea: integer('id_tarea').notNull().references(() => tareas.id_tarea)
});
