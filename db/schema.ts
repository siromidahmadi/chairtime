import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core'
export const bookings=sqliteTable('bookings',{customer:text('customer'),note:text('note'),reference:text('reference'),rating:integer('rating'),review:text('review'),contact:text('contact'),reminder:text('reminder'),nickname:text('nickname'),amount:integer('amount'),paid:text('paid'),status:text('status').notNull().default('confirmed'),slot:text('slot').primaryKey(),service:text('service').notNull(),id:text('id').unique().notNull()})
export const devices=sqliteTable('devices',{endpoint:text('endpoint').primaryKey(),role:integer('role').notNull()})
export const limits=sqliteTable('limits',{id:text('id').primaryKey(),until:integer('until').notNull()})
export const profiles=sqliteTable('profiles',{id:text('id').primaryKey(),data:text('data').notNull()})
