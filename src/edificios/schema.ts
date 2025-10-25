import {sqliteTable, integer, text} from 'drizzle-orm/sqlite-core';

export const edificios = sqliteTable('edificios', {

    id_edif: integer('id_edif').primaryKey(),
    nom_edificio: text('nom_edificio').notNull()
});

