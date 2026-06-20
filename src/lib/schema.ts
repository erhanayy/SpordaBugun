import {
  pgTable,
  serial,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  uniqueIndex,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ---------------------------
// 1. System & Tenants
// ---------------------------

export const systemParameters = pgTable('system_parameters', {
  id: serial('id').primaryKey(),
  type: text('type').notNull(), // 'PERIOD', 'CLASS_TYPE', 'SPORT_BRANCH'
  name: text('name').notNull(), // e.g. "2026 İlkbahar", "U6", "Futbol"
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const tenants = pgTable('tenants', {
  id: serial('id').primaryKey(),
  parentId: integer('parent_id'), // Self-referencing for hierarchy
  name: text('name').notNull(), // e.g. "Fenerbahçe Sarıyer Şubesi"
  branchId: integer('branch_id').references(() => systemParameters.id),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const tenantSettings = pgTable('tenant_settings', {
  id: serial('id').primaryKey(),
  tenantId: integer('tenant_id').references(() => tenants.id, { onDelete: 'cascade' }).notNull().unique(),
  businessModel: text('business_model').notNull().default('B2C2B'), // 'B2B' or 'B2C2B'
  b2bExpiryDate: timestamp('b2b_expiry_date'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ---------------------------
// 2. Users & Relationships (RBAC)
// ---------------------------

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  tenantId: integer('tenant_id').references(() => tenants.id), // Null for SuperAdmin
  role: text('role').notNull(), // 'SUPERADMIN', 'ADMIN', 'HOCA', 'VELI', 'SPORCU'
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  name: text('name').notNull(),
  hasAcceptedKvkk: boolean('has_accepted_kvkk').default(false).notNull(),
  kvkkAcceptedAt: timestamp('kvkk_accepted_at'),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const students = pgTable('students', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  tenantId: integer('tenant_id').references(() => tenants.id, { onDelete: 'cascade' }).notNull(),
  birthDate: timestamp('birth_date'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const studentParents = pgTable('student_parents', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => students.id, { onDelete: 'cascade' }).notNull(),
  parentId: integer('parent_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  relationType: text('relation_type').notNull(), // 'Anne', 'Baba', 'Dayı' vb.
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const parentSubscriptions = pgTable('parent_subscriptions', {
  id: serial('id').primaryKey(),
  tenantId: integer('tenant_id').references(() => tenants.id, { onDelete: 'cascade' }).notNull(),
  studentId: integer('student_id').references(() => students.id, { onDelete: 'cascade' }).notNull(),
  payerParentId: integer('payer_parent_id').references(() => users.id).notNull(),
  startDate: timestamp('start_date').defaultNow().notNull(),
  endDate: timestamp('end_date').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
});

// ---------------------------
// 3. Operational Tables (Classes, Training, Attendance)
// ---------------------------

export const classes = pgTable('classes', {
  id: serial('id').primaryKey(),
  tenantId: integer('tenant_id').references(() => tenants.id, { onDelete: 'cascade' }).notNull(),
  periodId: integer('period_id').references(() => systemParameters.id).notNull(),
  classTypeId: integer('class_type_id').references(() => systemParameters.id).notNull(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const classStudents = pgTable('class_students', {
  id: serial('id').primaryKey(),
  classId: integer('class_id').references(() => classes.id, { onDelete: 'cascade' }).notNull(),
  studentId: integer('student_id').references(() => students.id, { onDelete: 'cascade' }).notNull(),
  periodId: integer('period_id').references(() => systemParameters.id).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (t) => ({
  unq_student_period: uniqueIndex('unq_student_period').on(t.studentId, t.periodId), // A student can be in only ONE class per period
}));

export const trainingTemplates = pgTable('training_templates', {
  id: serial('id').primaryKey(),
  tenantId: integer('tenant_id').references(() => tenants.id, { onDelete: 'cascade' }).notNull(),
  name: text('name').notNull(), // e.g. "Futbol Hücum Programı"
  metrics: jsonb('metrics').notNull(), // Array of metric names e.g. ["Pas", "Şut", "Koordinasyon"]
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const trainingSessions = pgTable('training_sessions', {
  id: serial('id').primaryKey(),
  tenantId: integer('tenant_id').references(() => tenants.id, { onDelete: 'cascade' }).notNull(),
  classId: integer('class_id').references(() => classes.id, { onDelete: 'cascade' }).notNull(),
  templateId: integer('template_id').references(() => trainingTemplates.id).notNull(),
  coachId: integer('coach_id').references(() => users.id).notNull(),
  date: timestamp('date').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const attendances = pgTable('attendances', {
  id: serial('id').primaryKey(),
  sessionId: integer('session_id').references(() => trainingSessions.id, { onDelete: 'cascade' }).notNull(),
  studentId: integer('student_id').references(() => students.id, { onDelete: 'cascade' }).notNull(),
  status: text('status').notNull(), // 'PRESENT', 'ABSENT', 'EXCUSED'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const evaluations = pgTable('evaluations', {
  id: serial('id').primaryKey(),
  sessionId: integer('session_id').references(() => trainingSessions.id, { onDelete: 'cascade' }).notNull(),
  studentId: integer('student_id').references(() => students.id, { onDelete: 'cascade' }).notNull(),
  coachId: integer('coach_id').references(() => users.id).notNull(),
  note: text('note'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (t) => ({
  unq_eval: uniqueIndex('unq_eval_session_student').on(t.sessionId, t.studentId),
}));

export const evaluationMetrics = pgTable('evaluation_metrics', {
  id: serial('id').primaryKey(),
  evaluationId: integer('evaluation_id').references(() => evaluations.id, { onDelete: 'cascade' }).notNull(),
  metricName: text('metric_name').notNull(),
  score: integer('score').notNull(), // 1 to 5
});

export const trainingMedia = pgTable('training_media', {
  id: serial('id').primaryKey(),
  sessionId: integer('session_id').references(() => trainingSessions.id, { onDelete: 'cascade' }).notNull(),
  url: text('url').notNull(),
  type: text('type').notNull(), // 'PHOTO' or 'VIDEO'
  sizeBytes: integer('size_bytes'),
  uploadedById: integer('uploaded_by_id').references(() => users.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// ---------------------------
// 4. Relations Configuration
// ---------------------------

export const tenantsRelations = relations(tenants, ({ one, many }) => ({
  parent: one(tenants, { fields: [tenants.parentId], references: [tenants.id] }),
  children: many(tenants, { relationName: 'tenantChildren' }),
  settings: one(tenantSettings, { fields: [tenants.id], references: [tenantSettings.tenantId] }),
  users: many(users),
  classes: many(classes),
  trainingTemplates: many(trainingTemplates),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  tenant: one(tenants, { fields: [users.tenantId], references: [tenants.id] }),
  studentProfile: one(students, { fields: [users.id], references: [students.userId] }),
  parents: many(studentParents, { relationName: 'userParents' }),
}));

export const studentsRelations = relations(students, ({ one, many }) => ({
  user: one(users, { fields: [students.userId], references: [users.id] }),
  tenant: one(tenants, { fields: [students.tenantId], references: [tenants.id] }),
  parents: many(studentParents),
  classes: many(classStudents),
  attendances: many(attendances),
  evaluations: many(evaluations),
}));

export const studentParentsRelations = relations(studentParents, ({ one }) => ({
  student: one(students, { fields: [studentParents.studentId], references: [students.id] }),
  parent: one(users, { fields: [studentParents.parentId], references: [users.id], relationName: 'userParents' }),
}));

export const classesRelations = relations(classes, ({ one, many }) => ({
  tenant: one(tenants, { fields: [classes.tenantId], references: [tenants.id] }),
  students: many(classStudents),
  trainingSessions: many(trainingSessions),
}));
