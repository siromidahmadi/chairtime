import {sqliteTable,text} from 'drizzle-orm/sqlite-core'
export const bookings=sqliteTable('bookings',{slot:text('slot').primaryKey(),service:text('service').notNull(),id:text('id').unique().notNull()})
