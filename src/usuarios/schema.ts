import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const usuarios = sqliteTable('usuarios', {
  id_usu: integer('id_usu').primaryKey(),
  nom_usu: text('nom_usu').notNull(),
  apellido_usu: text('apellido_usu').notNull(),
  correo_usu: text('correo_usu').unique().notNull(),
  clave_usu: text('clave_usu').notNull(),
  type_usu: text('type_usu', { enum: ['administrador', 'usuario'] })
    .default('usuario')
    .notNull(),
  estat_usu: integer('estat_usu').default(1).notNull(),
});

export type Usuario = typeof usuarios.$inferSelect;
export type NuevoUsuario = typeof usuarios.$inferInsert;

