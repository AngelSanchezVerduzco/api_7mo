import {sqliteTable, integer, text} from 'drizzle-orm/sqlite-core';
import {usuarios} from 'src/usuarios/schema';

export const avisos = sqliteTable('avisos', {

    id_aviso: integer('id_aviso').primaryKey(),
    tit_aviso: text('tit_aviso').notNull(),
    desc_aviso: text('desc_aviso').notNull(),
    fech_aviso: text('fech_aviso').notNull(),
    fechalimite_aviso: text('fechalimite_aviso').notNull(),
    id_usu: integer('id_usu').notNull().references(() => usuarios.id_usu)
});

