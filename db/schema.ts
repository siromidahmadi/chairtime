import {sqliteTable,text} from 'drizzle-orm/sqlite-core'
export const bookings=sqliteTable('bookings',{status:text('status').notNull().default('confirmed'),slot:text('slot').primaryKey(),service:text('service').notNull(),id:text('id').unique().notNull()})
