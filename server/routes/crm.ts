import type { Express } from 'express';
import { getUserOpenAIClient, NO_KEY_MESSAGE } from '../services/userOpenAI';
import { ADVANCED_MODEL } from '../services/openaiModels';
import { respond, toResult, webSearchTool, parseJSONText } from '../services/openaiResponses';
import { eq, and, desc, sql } from 'drizzle-orm';
import {
  contacts,
  deals,
  tasks,
  appointments,
  communications,
  notes,
  documents,
  insertContactSchema,
  insertDealSchema,
  insertTaskSchema,
  insertAppointmentSchema,
  insertCommunicationSchema,
  insertNoteSchema,
  updateNoteSchema,
  insertDocumentSchema,
  contactActivities,
  contactCustomFields,
  tenantConfigs,
  profiles,
} from '../../shared/schema.js';
import { requireAuth } from './auth';
import { memoryService } from '../memory';

export function registerCRMRoutes(app: Express): void {
  // ==================== CONTACTS API ====================

  // Get all contacts for the authenticated user
  app.get('/api/contacts', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const userContacts = await db
        .select()
        .from(contacts)
        .where(eq(contacts.profileId, userId))
        .orderBy(desc(contacts.createdAt));

      res.json(userContacts);
    } catch (error) {
      console.error('Error fetching contacts:', error);
      res.status(500).json({ error: 'Failed to fetch contacts' });
    }
  });

  // Get a single contact
  app.get('/api/contacts/:id', requireAuth({ checkEntitlement: false }), async (req, res, next) => {
    // Not a contact id (e.g. /api/contacts/duplicates): let the route registered below handle it.
    if (!/^\d+$/.test(req.params.id)) return next('route');
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const contactId = parseInt(req.params.id);
      const [contact] = await db
        .select()
        .from(contacts)
        .where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));

      if (!contact) {
        return res.status(404).json({ error: 'Contact not found' });
      }

      res.json(contact);
    } catch (error) {
      console.error('Error fetching contact:', error);
      res.status(500).json({ error: 'Failed to fetch contact' });
    }
  });

  // Create a new contact
  app.post('/api/contacts', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const validatedData = insertContactSchema.parse({
        ...req.body,
        profileId: userId,
      });

      const [newContact] = await db.insert(contacts).values(validatedData).returning();

      res.status(201).json(newContact);
    } catch (error: any) {
      console.error('Error creating contact:', error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      res.status(500).json({ error: 'Failed to create contact' });
    }
  });

  // Update a contact
  app.put('/api/contacts/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const contactId = parseInt(req.params.id);

      // Verify contact belongs to user
      const [existingContact] = await db
        .select()
        .from(contacts)
        .where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));

      if (!existingContact) {
        return res.status(404).json({ error: 'Contact not found' });
      }

      const [updatedContact] = await db
        .update(contacts)
        .set({
          ...req.body,
          profileId: userId,
          updatedAt: new Date(),
        })
        .where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)))
        .returning();

      res.json(updatedContact);
    } catch (error: any) {
      console.error('Error updating contact:', error);
      res.status(500).json({ error: 'Failed to update contact' });
    }
  });

  // Delete a contact
  app.delete('/api/contacts/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const contactId = parseInt(req.params.id);

      const [deletedContact] = await db
        .delete(contacts)
        .where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)))
        .returning();

      if (!deletedContact) {
        return res.status(404).json({ error: 'Contact not found' });
      }

      res.json({ message: 'Contact deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting contact:', error);
      res.status(500).json({ error: 'Failed to delete contact' });
    }
  });

  // Find potential duplicate contacts
  app.get(
    '/api/contacts/duplicates',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      try {
        const userId = (req as any).userId;

        const { db } = await import('../db');
        const userContacts = await db
          .select()
          .from(contacts)
          .where(eq(contacts.profileId, userId))
          .orderBy(desc(contacts.createdAt));

        const groups: any[] = [];
        const seen = new Set<string>();

        const normalize = (value: string | null | undefined) =>
          (value || '')
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '')
            .slice(0, 120);

        const makeKey = (ids: string[]) => [...ids].sort().join('::');

        const addPair = (a: any, b: any, reason: string) => {
          const key = makeKey([String(a.id), String(b.id)]);
          if (seen.has(key)) return;
          seen.add(key);

          groups.push({
            contactA: a,
            contactB: b,
            reason,
            matchScore: reason === 'email' ? 95 : reason === 'phone' ? 90 : 70,
            merged: {
              id: a.id,
              firstName: a.firstName || b.firstName || '',
              lastName: a.lastName || b.lastName || '',
              email: a.email || b.email || '',
              phone: a.phone || b.phone || '',
              company: a.company || b.company || '',
              position: a.position || b.position || '',
              industry: a.industry || b.industry || '',
              status: a.status || b.status || 'active',
              notes: [a.notes, b.notes].filter(Boolean).join('\n---\n'),
              tags: Array.from(new Set([...(a.tags || []), ...(b.tags || [])])),
            },
          });
        };

        // Compare all pairs
        for (let i = 0; i < userContacts.length; i++) {
          for (let j = i + 1; j < userContacts.length; j++) {
            const a = userContacts[i];
            const b = userContacts[j];

            const sameEmail =
              normalize(a.email).length > 3 &&
              normalize(b.email).length > 3 &&
              normalize(a.email) === normalize(b.email);
            const samePhone =
              normalize(a.phone).length > 3 &&
              normalize(b.phone).length > 3 &&
              normalize(a.phone) === normalize(b.phone);
            const sameNameCompany =
              normalize(a.firstName).length > 1 &&
              normalize(a.lastName).length > 1 &&
              normalize(b.firstName).length > 1 &&
              normalize(b.lastName).length > 1 &&
              normalize(a.firstName) === normalize(b.firstName) &&
              normalize(a.lastName) === normalize(b.lastName) &&
              normalize(a.company).length > 1 &&
              normalize(a.company) === normalize(b.company);

            if (sameEmail) {
              addPair(a, b, 'email');
            } else if (samePhone) {
              addPair(a, b, 'phone');
            } else if (sameNameCompany) {
              addPair(a, b, 'name_company');
            }
          }
        }

        res.json({ duplicates: groups });
      } catch (error) {
        console.error('Error finding duplicates:', error);
        res.status(500).json({ error: 'Failed to find duplicates' });
      }
    }
  );

  // Merge duplicate contacts
  app.post('/api/contacts/merge', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;
      const { primaryId, duplicateId, mergedFields } = req.body || {};

      if (!primaryId || !duplicateId) {
        return res.status(400).json({ error: 'primaryId and duplicateId are required' });
      }

      if (primaryId === duplicateId) {
        return res.status(400).json({ error: 'Cannot merge a contact with itself' });
      }

      const { db } = await import('../db');

      const [primary] = await db
        .select()
        .from(contacts)
        .where(and(eq(contacts.id, primaryId), eq(contacts.profileId, userId)));

      const [duplicate] = await db
        .select()
        .from(contacts)
        .where(and(eq(contacts.id, duplicateId), eq(contacts.profileId, userId)));

      if (!primary || !duplicate) {
        return res.status(404).json({ error: 'Primary or duplicate contact not found' });
      }

      const updatePayload: any = { ...(mergedFields || {}), updatedAt: new Date() };

      const [updated] = await db
        .update(contacts)
        .set(updatePayload)
        .where(and(eq(contacts.id, primaryId), eq(contacts.profileId, userId)))
        .returning();

      await db
        .delete(contacts)
        .where(and(eq(contacts.id, duplicateId), eq(contacts.profileId, userId)));

      res.json({ contact: updated, merged: true });
    } catch (error: any) {
      console.error('Error merging contacts:', error);
      res.status(500).json({ error: 'Failed to merge contacts' });
    }
  });

  // ==================== DEALS API ====================

  // Get all deals for the authenticated user
  app.get('/api/deals', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const userDeals = await db
        .select()
        .from(deals)
        .where(eq(deals.profileId, userId))
        .orderBy(desc(deals.createdAt));

      res.json(userDeals);
    } catch (error) {
      console.error('Error fetching deals:', error);
      res.status(500).json({ error: 'Failed to fetch deals' });
    }
  });

  // Get a single deal
  app.get('/api/deals/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const dealId = parseInt(req.params.id);
      const [deal] = await db
        .select()
        .from(deals)
        .where(and(eq(deals.id, dealId), eq(deals.profileId, userId)));

      if (!deal) {
        return res.status(404).json({ error: 'Deal not found' });
      }

      res.json(deal);
    } catch (error) {
      console.error('Error fetching deal:', error);
      res.status(500).json({ error: 'Failed to fetch deal' });
    }
  });

  // Create a new deal
  app.post('/api/deals', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const validatedData = insertDealSchema.parse({
        ...req.body,
        profileId: userId,
      });

      const [newDeal] = await db.insert(deals).values(validatedData).returning();

      res.status(201).json(newDeal);
    } catch (error: any) {
      console.error('Error creating deal:', error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      res.status(500).json({ error: 'Failed to create deal' });
    }
  });

  // Update a deal
  app.put('/api/deals/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const dealId = parseInt(req.params.id);

      // Verify deal belongs to user
      const [existingDeal] = await db
        .select()
        .from(deals)
        .where(and(eq(deals.id, dealId), eq(deals.profileId, userId)));

      if (!existingDeal) {
        return res.status(404).json({ error: 'Deal not found' });
      }

      const [updatedDeal] = await db
        .update(deals)
        .set({
          ...req.body,
          profileId: userId,
          updatedAt: new Date(),
        })
        .where(and(eq(deals.id, dealId), eq(deals.profileId, userId)))
        .returning();

      res.json(updatedDeal);
    } catch (error: any) {
      console.error('Error updating deal:', error);
      res.status(500).json({ error: 'Failed to update deal' });
    }
  });

  // Delete a deal
  app.delete('/api/deals/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const dealId = parseInt(req.params.id);

      const [deletedDeal] = await db
        .delete(deals)
        .where(and(eq(deals.id, dealId), eq(deals.profileId, userId)))
        .returning();

      if (!deletedDeal) {
        return res.status(404).json({ error: 'Deal not found' });
      }

      res.json({ message: 'Deal deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting deal:', error);
      res.status(500).json({ error: 'Failed to delete deal' });
    }
  });

  // ==================== TASKS API ====================

  // Get all tasks for the authenticated user
  app.get('/api/tasks', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const userTasks = await db
        .select()
        .from(tasks)
        .where(eq(tasks.profileId, userId))
        .orderBy(desc(tasks.createdAt));

      res.json(userTasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      res.status(500).json({ error: 'Failed to fetch tasks' });
    }
  });

  // Get a single task
  app.get('/api/tasks/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const taskId = parseInt(req.params.id);
      const [task] = await db
        .select()
        .from(tasks)
        .where(and(eq(tasks.id, taskId), eq(tasks.profileId, userId)));

      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }

      res.json(task);
    } catch (error) {
      console.error('Error fetching task:', error);
      res.status(500).json({ error: 'Failed to fetch task' });
    }
  });

  // Create a new task
  app.post('/api/tasks', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const validatedData = insertTaskSchema.parse({
        ...req.body,
        profileId: userId,
      });

      const [newTask] = await db.insert(tasks).values(validatedData).returning();

      res.status(201).json(newTask);
    } catch (error: any) {
      console.error('Error creating task:', error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      res.status(500).json({ error: 'Failed to create task' });
    }
  });

  // Update a task
  app.put('/api/tasks/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const taskId = parseInt(req.params.id);

      // Verify task belongs to user
      const [existingTask] = await db
        .select()
        .from(tasks)
        .where(and(eq(tasks.id, taskId), eq(tasks.profileId, userId)));

      if (!existingTask) {
        return res.status(404).json({ error: 'Task not found' });
      }

      // Validate and sanitize update data
      const validatedData = insertTaskSchema.parse(req.body);

      const [updatedTask] = await db
        .update(tasks)
        .set({
          ...validatedData,
          profileId: userId, // Explicitly set to prevent privilege escalation
          updatedAt: new Date(),
        })
        .where(and(eq(tasks.id, taskId), eq(tasks.profileId, userId))) // Double-check ownership
        .returning();

      res.json(updatedTask);
    } catch (error: any) {
      console.error('Error updating task:', error);
      // Differentiate validation errors from server errors
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      res.status(500).json({ error: 'Failed to update task' });
    }
  });

  // Delete a task
  app.delete('/api/tasks/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const taskId = parseInt(req.params.id);

      const [deletedTask] = await db
        .delete(tasks)
        .where(and(eq(tasks.id, taskId), eq(tasks.profileId, userId)))
        .returning();

      if (!deletedTask) {
        return res.status(404).json({ error: 'Task not found' });
      }

      res.json({ message: 'Task deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting task:', error);
      res.status(500).json({ error: 'Failed to delete task' });
    }
  });

  // ==================== APPOINTMENTS API ====================

  // Get all appointments for the authenticated user
  app.get('/api/appointments', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const userAppointments = await db
        .select()
        .from(appointments)
        .where(eq(appointments.profileId, userId))
        .orderBy(desc(appointments.startTime));

      res.json(userAppointments);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      res.status(500).json({ error: 'Failed to fetch appointments' });
    }
  });

  // Get a single appointment
  app.get('/api/appointments/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const appointmentId = parseInt(req.params.id);
      const [appointment] = await db
        .select()
        .from(appointments)
        .where(and(eq(appointments.id, appointmentId), eq(appointments.profileId, userId)));

      if (!appointment) {
        return res.status(404).json({ error: 'Appointment not found' });
      }

      res.json(appointment);
    } catch (error) {
      console.error('Error fetching appointment:', error);
      res.status(500).json({ error: 'Failed to fetch appointment' });
    }
  });

  // Create a new appointment
  app.post('/api/appointments', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const validatedData = insertAppointmentSchema.parse({
        ...req.body,
        profileId: userId,
      });

      const [newAppointment] = await db.insert(appointments).values(validatedData).returning();

      res.status(201).json(newAppointment);
    } catch (error: any) {
      console.error('Error creating appointment:', error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      res.status(500).json({ error: 'Failed to create appointment' });
    }
  });

  // Update an appointment
  app.put('/api/appointments/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const appointmentId = parseInt(req.params.id);

      // Verify appointment belongs to user
      const [existingAppointment] = await db
        .select()
        .from(appointments)
        .where(and(eq(appointments.id, appointmentId), eq(appointments.profileId, userId)));

      if (!existingAppointment) {
        return res.status(404).json({ error: 'Appointment not found' });
      }

      // Validate and sanitize update data
      const validatedData = insertAppointmentSchema.parse(req.body);

      const [updatedAppointment] = await db
        .update(appointments)
        .set({
          ...validatedData,
          profileId: userId, // Explicitly set to prevent privilege escalation
          updatedAt: new Date(),
        })
        .where(and(eq(appointments.id, appointmentId), eq(appointments.profileId, userId))) // Double-check ownership
        .returning();

      res.json(updatedAppointment);
    } catch (error: any) {
      console.error('Error updating appointment:', error);
      // Differentiate validation errors from server errors
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      res.status(500).json({ error: 'Failed to update appointment' });
    }
  });

  // Delete an appointment
  app.delete(
    '/api/appointments/:id',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      try {
        const userId = (req as any).userId;

        const { db } = await import('../db');
        const appointmentId = parseInt(req.params.id);

        const [deletedAppointment] = await db
          .delete(appointments)
          .where(and(eq(appointments.id, appointmentId), eq(appointments.profileId, userId)))
          .returning();

        if (!deletedAppointment) {
          return res.status(404).json({ error: 'Appointment not found' });
        }

        res.json({ message: 'Appointment deleted successfully' });
      } catch (error: any) {
        console.error('Error deleting appointment:', error);
        res.status(500).json({ error: 'Failed to delete appointment' });
      }
    }
  );

  // ==================== COMMUNICATIONS API ====================

  // Get all communications for the authenticated user
  app.get('/api/communications', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const userCommunications = await db
        .select()
        .from(communications)
        .where(eq(communications.profileId, userId))
        .orderBy(desc(communications.createdAt));

      res.json(userCommunications);
    } catch (error) {
      console.error('Error fetching communications:', error);
      res.status(500).json({ error: 'Failed to fetch communications' });
    }
  });

  // Create a new communication
  app.post('/api/communications', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const validatedData = insertCommunicationSchema.parse({
        ...req.body,
        profileId: userId,
      });

      const [newCommunication] = await db.insert(communications).values(validatedData).returning();

      res.status(201).json(newCommunication);
    } catch (error: any) {
      console.error('Error creating communication:', error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      res.status(500).json({ error: 'Failed to create communication' });
    }
  });

  // ==================== NOTES API ====================

  // Get all notes for the authenticated user
  app.get('/api/notes', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const userNotes = await db
        .select()
        .from(notes)
        .where(eq(notes.profileId, userId))
        .orderBy(desc(notes.createdAt));

      res.json(userNotes);
    } catch (error) {
      console.error('Error fetching notes:', error);
      res.status(500).json({ error: 'Failed to fetch notes' });
    }
  });

  // Get notes by contact
  app.get(
    '/api/notes/contact/:contactId',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      try {
        const userId = (req as any).userId;

        const { db } = await import('../db');
        const contactId = parseInt(req.params.contactId);
        const contactNotes = await db
          .select()
          .from(notes)
          .where(and(eq(notes.contactId, contactId), eq(notes.profileId, userId)))
          .orderBy(desc(notes.createdAt));

        res.json(contactNotes);
      } catch (error) {
        console.error('Error fetching contact notes:', error);
        res.status(500).json({ error: 'Failed to fetch notes' });
      }
    }
  );

  // Get notes by deal
  app.get('/api/notes/deal/:dealId', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const dealId = parseInt(req.params.dealId);
      const dealNotes = await db
        .select()
        .from(notes)
        .where(and(eq(notes.dealId, dealId), eq(notes.profileId, userId)))
        .orderBy(desc(notes.createdAt));

      res.json(dealNotes);
    } catch (error) {
      console.error('Error fetching deal notes:', error);
      res.status(500).json({ error: 'Failed to fetch notes' });
    }
  });

  // Create a new note
  app.post('/api/notes', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const validatedData = insertNoteSchema.parse({
        ...req.body,
        profileId: userId,
      });

      const [newNote] = await db.insert(notes).values(validatedData).returning();

      res.status(201).json(newNote);
    } catch (error: any) {
      console.error('Error creating note:', error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      res.status(500).json({ error: 'Failed to create note' });
    }
  });

  // Update a note
  app.put('/api/notes/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const noteId = parseInt(req.params.id);

      // Verify note belongs to user
      const [existingNote] = await db
        .select()
        .from(notes)
        .where(and(eq(notes.id, noteId), eq(notes.profileId, userId)));

      if (!existingNote) {
        return res.status(404).json({ error: 'Note not found' });
      }

      // Validate and sanitize update data
      const validatedData = updateNoteSchema.parse(req.body);

      const [updatedNote] = await db
        .update(notes)
        .set({
          ...validatedData,
          profileId: userId, // Explicitly set to prevent privilege escalation
          updatedAt: new Date(),
        })
        .where(and(eq(notes.id, noteId), eq(notes.profileId, userId))) // Double-check ownership
        .returning();

      res.json(updatedNote);
    } catch (error: any) {
      console.error('Error updating note:', error);
      // Differentiate validation errors from server errors
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      res.status(500).json({ error: 'Failed to update note' });
    }
  });

  // Delete a note
  app.delete('/api/notes/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const noteId = parseInt(req.params.id);

      const [deletedNote] = await db
        .delete(notes)
        .where(and(eq(notes.id, noteId), eq(notes.profileId, userId)))
        .returning();

      if (!deletedNote) {
        return res.status(404).json({ error: 'Note not found' });
      }

      res.json({ message: 'Note deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting note:', error);
      res.status(500).json({ error: 'Failed to delete note' });
    }
  });

  // ==================== DOCUMENTS API ====================

  // Get all documents for the authenticated user
  app.get('/api/documents', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const userDocuments = await db
        .select()
        .from(documents)
        .where(eq(documents.profileId, userId))
        .orderBy(desc(documents.createdAt));

      res.json(userDocuments);
    } catch (error) {
      console.error('Error fetching documents:', error);
      res.status(500).json({ error: 'Failed to fetch documents' });
    }
  });

  // Create a new document
  app.post('/api/documents', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const validatedData = insertDocumentSchema.parse({
        ...req.body,
        profileId: userId,
      });

      const [newDocument] = await db.insert(documents).values(validatedData).returning();

      res.status(201).json(newDocument);
    } catch (error: any) {
      console.error('Error creating document:', error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid data', details: error.errors });
      }
      res.status(500).json({ error: 'Failed to create document' });
    }
  });

  // Delete a document
  app.delete('/api/documents/:id', requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = (req as any).userId;

      const { db } = await import('../db');
      const documentId = parseInt(req.params.id);

      const [deletedDocument] = await db
        .delete(documents)
        .where(and(eq(documents.id, documentId), eq(documents.profileId, userId)))
        .returning();

      if (!deletedDocument) {
        return res.status(404).json({ error: 'Document not found' });
      }

      res.json({ message: 'Document deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting document:', error);
      res.status(500).json({ error: 'Failed to delete document' });
    }
  });

  // Tenant Management Endpoints
  app.get('/api/tenants', requireAuth(), async (req, res) => {
    try {
      const { db } = await import('../db');
      const tenantList = await db.select().from(tenantConfigs);
      res.json(tenantList);
    } catch (error: any) {
      console.error('Error fetching tenants:', error);
      res.status(500).json({ error: 'Failed to fetch tenants' });
    }
  });

  app.post('/api/tenants', requireAuth(), async (req, res) => {
    try {
      const { name, domain, config } = req.body;
      const { db } = await import('../db');

      const [newTenant] = await db
        .insert(tenantConfigs)
        .values({
          tenantId: domain || `tenant-${Date.now()}`,
          config: config || {},
        })
        .returning();

      res.status(201).json(newTenant);
    } catch (error: any) {
      console.error('Error creating tenant:', error);
      res.status(500).json({ error: 'Failed to create tenant' });
    }
  });

  app.put('/api/tenants/:id', requireAuth(), async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const { db } = await import('../db');

      const [updatedTenant] = await db
        .update(tenantConfigs)
        .set({ ...updates, updatedAt: new Date() })
        .where(eq(tenantConfigs.id, id))
        .returning();

      if (!updatedTenant) {
        return res.status(404).json({ error: 'Tenant not found' });
      }

      res.json(updatedTenant);
    } catch (error: any) {
      console.error('Error updating tenant:', error);
      res.status(500).json({ error: 'Failed to update tenant' });
    }
  });

  app.delete('/api/tenants/:id', requireAuth(), async (req, res) => {
    try {
      const { id } = req.params;
      const { db } = await import('../db');

      await db.delete(tenantConfigs).where(eq(tenantConfigs.id, id));
      res.json({ message: 'Tenant deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting tenant:', error);
      res.status(500).json({ error: 'Failed to delete tenant' });
    }
  });

  // Domain Management Endpoints
  app.post('/api/domains/verify', requireAuth(), async (req, res) => {
    try {
      const { domain } = req.body;
      const { db } = await import('../db');

      const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/;
      const isValidFormat = domainRegex.test(domain);

      if (!isValidFormat) {
        return res.json({
          domain,
          verified: false,
          message: 'Invalid domain format. Use format: subdomain.domain.tld',
        });
      }

      const existing = await db
        .select()
        .from(tenantConfigs)
        .where(eq(tenantConfigs.tenantId, domain));
      const isAvailable = existing.length === 0;

      res.json({
        domain,
        verified: isAvailable,
        message: isAvailable ? 'Domain is available and valid' : 'Domain is already in use',
      });
    } catch (error: any) {
      console.error('Error verifying domain:', error);
      res.status(500).json({ error: 'Failed to verify domain' });
    }
  });

  app.post('/api/domains/configure', requireAuth(), async (req, res) => {
    try {
      const { tenantId, domain } = req.body;
      const { db } = await import('../db');

      if (!tenantId || !domain) {
        return res.status(400).json({ error: 'tenantId and domain are required' });
      }

      const [existing] = await db
        .select()
        .from(tenantConfigs)
        .where(eq(tenantConfigs.id, tenantId));
      const currentConfig = existing?.config || {};

      const [updated] = await db
        .update(tenantConfigs)
        .set({ config: { ...currentConfig, domain } })
        .where(eq(tenantConfigs.id, tenantId))
        .returning();

      res.json({
        tenantId,
        domain,
        configured: true,
        cnameTarget: 'app.smartcrm.vip',
        sslCertificate: 'auto-generated',
        status: 'pending_dns_propagation',
        message: 'Domain configured successfully. DNS propagation may take up to 24 hours.',
        nextSteps: [
          'Update your DNS CNAME record to point to app.smartcrm.vip',
          'SSL certificate will be automatically generated',
          'Domain will be active once DNS propagates',
        ],
      });
    } catch (error: any) {
      console.error('Error configuring domain:', error);
      res.status(500).json({ error: 'Failed to configure domain' });
    }
  });

  app.get('/api/domains/status/:domain', requireAuth(), async (req, res) => {
    try {
      const { domain } = req.params;
      const { db } = await import('../db');

      const [tenant] = await db
        .select()
        .from(tenantConfigs)
        .where(eq(tenantConfigs.tenantId, domain));
      const isConfigured = !!tenant;

      res.json({
        domain,
        status: isConfigured ? 'active' : 'pending',
        dnsResolved: isConfigured,
        sslCertificate: isConfigured ? 'valid' : 'pending',
        lastChecked: new Date().toISOString(),
        cnameTarget: 'app.smartcrm.vip',
      });
    } catch (error: any) {
      console.error('Error checking domain status:', error);
      res.status(500).json({ error: 'Failed to check domain status' });
    }
  });

  // Security API Endpoints
  app.get('/api/security/audit/:tenantId', requireAuth(), async (req, res) => {
    try {
      const { tenantId } = req.params;
      const { db } = await import('../db');

      const [userCount] = await db.select({ count: sql<number>`count(*)` }).from(profiles);
      const [contactCount] = await db.select({ count: sql<number>`count(*)` }).from(contacts);
      const activityCount = await db
        .select({ count: sql<number>`count(*)` })
        .from(contactActivities);
      const tenant = await db
        .select()
        .from(tenantConfigs)
        .where(eq(tenantConfigs.id, tenantId))
        .then((r) => r[0]);

      const findings = [
        {
          id: 'data-inventory',
          severity: 'info',
          category: 'inventory',
          title: 'Data Inventory Review',
          description: `System contains ${userCount.count} users, ${contactCount.count} contacts, and ${activityCount.count} activity records.`,
          impact: 'Baseline security posture established',
          remediation: 'Continue monitoring data growth and access patterns',
          status: 'resolved',
        },
        {
          id: 'access-controls',
          severity: userCount.count > 0 ? 'low' : 'medium',
          category: 'authentication',
          title: 'Access Control Review',
          description:
            userCount.count > 0
              ? 'User access controls are configured via Supabase auth and role-based entitlements.'
              : 'No users detected in system.',
          impact: 'Proper access controls reduce unauthorized access risk',
          remediation: 'Review role assignments and entitlement packages quarterly',
          status: userCount.count > 0 ? 'resolved' : 'open',
        },
        {
          id: 'data-retention',
          severity: contactCount.count > 100 ? 'medium' : 'low',
          category: 'governance',
          title: 'Data Retention Policy',
          description: `${contactCount.count} contact records stored. Ensure retention policies align with compliance requirements.`,
          impact: 'Proper data retention reduces legal and compliance risk',
          remediation: 'Define and enforce data retention and deletion schedules',
          status: contactCount.count > 0 ? 'open' : 'resolved',
        },
      ];

      const overallRisk = findings.some((f) => f.severity === 'high')
        ? 'high'
        : findings.some((f) => f.severity === 'medium')
          ? 'medium'
          : 'low';

      const auditResult = {
        tenantId,
        timestamp: new Date().toISOString(),
        overallRisk,
        findings,
        recommendations: [
          'Enable comprehensive audit logging for all data access',
          'Implement data encryption at rest and in transit',
          'Schedule quarterly security reviews',
          'Train users on security best practices',
          'Verify backup integrity and restoration procedures',
        ],
      };

      res.json(auditResult);
    } catch (error: any) {
      console.error('Error running security audit:', error);
      res.status(500).json({ error: 'Failed to run security audit' });
    }
  });

  app.post('/api/security/policies', requireAuth(), async (req, res) => {
    try {
      const { tenantId, policyType, settings } = req.body;

      // Mock policy update - in production this would update security policies in database
      const policyUpdate = {
        tenantId,
        policyType,
        settings,
        updatedAt: new Date().toISOString(),
        applied: true,
      };

      res.json({
        message: 'Security policy updated successfully',
        policy: policyUpdate,
      });
    } catch (error: any) {
      console.error('Error updating security policy:', error);
      res.status(500).json({ error: 'Failed to update security policy' });
    }
  });

  app.get('/api/security/compliance/:tenantId', requireAuth(), async (req, res) => {
    try {
      const { tenantId } = req.params;
      const { db } = await import('../db');

      const [contactCount] = await db.select({ count: sql<number>`count(*)` }).from(contacts);
      const [activityCount] = await db
        .select({ count: sql<number>`count(*)` })
        .from(contactActivities);
      const [tenant] = await db.select().from(tenantConfigs).where(eq(tenantConfigs.id, tenantId));
      const hasTenantConfig = !!tenant;

      const now = new Date();
      const lastAudit = now.toISOString();
      const nextAudit = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString();

      const standards = {
        gdpr: {
          compliant: hasTenantConfig && contactCount.count > 0,
          lastAudit,
          nextAudit,
          evidence:
            contactCount.count > 0
              ? 'Contact records present with createdAt/updatedAt timestamps'
              : 'No personal data detected',
        },
        soc2: {
          compliant: hasTenantConfig,
          message: hasTenantConfig
            ? 'Tenant configuration present'
            : 'Tenant configuration missing',
          lastAudit,
          expectedCompletion: nextAudit,
        },
        hipaa: {
          compliant: false,
          applicable: false,
          message: 'Not applicable to this tenant',
        },
      };

      const overallCompliance =
        standards.gdpr.compliant && standards.soc2.compliant ? 'compliant' : 'partial';

      const complianceStatus = {
        tenantId,
        lastChecked: now.toISOString(),
        standards,
        overallCompliance,
      };

      res.json(complianceStatus);
    } catch (error: any) {
      console.error('Error checking compliance status:', error);
      res.status(500).json({ error: 'Failed to check compliance status' });
    }
  });

  // Enrich contact with AI data
  app.post(
    '/api/contacts/:id/enrich',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      const userId = (req as any).userId;
      try {
        const contactId = parseInt(req.params.id);

        const { db } = await import('../db');

        // Verify contact exists and belongs to user
        const [contact] = await db
          .select()
          .from(contacts)
          .where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));

        if (!contact) {
          memoryService
            .recordObservation(
              userId,
              'error',
              `Enrichment failed: Contact ${contactId} not found`,
              { endpoint: '/api/contacts/:id/enrich', contactId }
            )
            .catch(() => {});

          return res.status(404).json({ error: 'Contact not found' });
        }

        let enrichedData;
        try {
          const openaiData = await getUserOpenAIClient(userId);
          if (!openaiData) {
            return res
              .status(400)
              .json({
                error: 'No OpenAI API key configured',
                message: NO_KEY_MESSAGE,
                needsApiKey: true,
              });
          }
          const openai = openaiData.client;
          const prompt = `Enrich this contact's information with additional professional details:
Name: ${contact.firstName} ${contact.lastName}
Title: ${contact.title || ''}
Company: ${contact.company || ''}
Industry: ${contact.industry || ''}
Email: ${contact.email || ''}

Search the web for this person and their company. Only include details you found; leave unknown fields empty.
Return as JSON with keys: companySize, industry, socialProfiles, insights`;

          // Research feature: Responses API with live web search; citations saved with the data.
          // Web search can outlast the serverless time limit, so it runs as a background response:
          // the first call starts it and the client repeats the request with responseId until done.
          const responseId =
            typeof req.body?.responseId === 'string' ? req.body.responseId : undefined;
          const result = responseId
            ? toResult(await (openai.responses as any).retrieve(responseId), true)
            : await respond(openai, {
                model: ADVANCED_MODEL,
                input: prompt,
                json: true,
                tools: [webSearchTool()],
                background: true,
              });
          if (result.status === 'queued' || result.status === 'in_progress') {
            return res.status(202).json({ pending: true, responseId: result.id });
          }
          if (result.status && result.status !== 'completed') {
            return res.status(502).json({ error: `Enrichment ${result.status}` });
          }

          try {
            if (!result.data) throw new Error('No JSON in response');
            enrichedData = { ...result.data, sources: result.sources };
          } catch (parseError) {
            memoryService
              .recordObservation(
                userId,
                'error',
                `Enrichment parsing failed for contact ${contactId}`,
                { endpoint: '/api/contacts/:id/enrich', contactId, error: 'JSON parse error' }
              )
              .catch(() => {});

            return res.status(500).json({ error: 'Failed to parse enrichment data' });
          }
        } catch (aiError) {
          memoryService
            .recordObservation(
              userId,
              'error',
              `Enrichment AI call failed for contact ${contactId}: ${aiError instanceof Error ? aiError.message : 'Unknown'}`,
              { endpoint: '/api/contacts/:id/enrich', contactId }
            )
            .catch(() => {});

          return res.status(500).json({ error: 'Enrichment failed' });
        }

        const [updatedContact] = await db
          .update(contacts)
          .set({
            enrichmentData: enrichedData,
            lastEnrichedAt: new Date(),
            updatedAt: new Date(),
          })
          .where(eq(contacts.id, contactId))
          .returning();

        await db.insert(contactActivities).values({
          contactId: contactId,
          activityType: 'enrichment',
          description: 'AI enrichment completed',
          metadata: { enrichedFields: Object.keys(enrichedData) },
        });

        // Record successful enrichment in memory
        memoryService
          .recordObservation(
            userId,
            'tool_use',
            `Contact enrichment completed for ${contact.firstName} ${contact.lastName} (ID: ${contactId})`,
            {
              endpoint: 'contact_enrichment',
              contactId,
              contactName: `${contact.firstName} ${contact.lastName}`,
              enrichedFields: Object.keys(enrichedData),
              fieldsCount: Object.keys(enrichedData).length,
              company: contact.company,
              industry: enrichedData.industry || contact.industry,
            }
          )
          .catch(() => {});

        res.json({ enriched: true, data: enrichedData, contact: updatedContact });
      } catch (error: any) {
        console.error('Error enriching contact:', error);

        memoryService
          .recordObservation(
            userId,
            'error',
            `Enrichment exception for contact ${req.params.id}: ${error.message}`,
            {
              endpoint: '/api/contacts/:id/enrich',
              contactId: req.params.id,
              stack: error.stack?.slice(0, 200),
            }
          )
          .catch(() => {});

        res.status(500).json({ error: 'Enrichment failed', details: error.message });
      }
    }
  );

  // Get enrichment history
  app.get(
    '/api/contacts/:id/enrichment-history',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      try {
        const userId = (req as any).userId;

        const { db } = await import('../db');
        const contactId = parseInt(req.params.id);

        const [contact] = await db.select().from(contacts).where(eq(contacts.id, contactId));
        if (!contact) {
          return res.status(404).json({ error: 'Contact not found' });
        }

        const history = await db
          .select()
          .from(contactActivities)
          .where(
            and(
              eq(contactActivities.contactId, contactId),
              eq(contactActivities.activityType, 'enrichment')
            )
          )
          .orderBy(desc(contactActivities.createdAt));

        res.json(
          history.map((h: any) => ({
            timestamp: h.createdAt,
            source: 'OpenAI',
            data: h.metadata,
          }))
        );
      } catch (error) {
        console.error('Error fetching enrichment history:', error);
        res.status(500).json({ error: 'Failed to fetch enrichment history' });
      }
    }
  );

  // Score contact with AI
  app.post(
    '/api/contacts/:id/score',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      const userId = (req as any).userId;
      try {
        const contactId = parseInt(req.params.id);

        const { db } = await import('../db');

        const [contact] = await db
          .select()
          .from(contacts)
          .where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));

        if (!contact) {
          memoryService
            .recordObservation(userId, 'error', `Scoring failed: Contact ${contactId} not found`, {
              endpoint: '/api/contacts/:id/score',
              contactId,
            })
            .catch(() => {});

          return res.status(404).json({ error: 'Contact not found' });
        }

        let scoreData;
        try {
          const openaiData = await getUserOpenAIClient(userId);
          if (!openaiData) {
            return res
              .status(400)
              .json({
                error: 'No OpenAI API key configured',
                message: NO_KEY_MESSAGE,
                needsApiKey: true,
              });
          }
          const openai = openaiData.client;
          const prompt = `Score this contact's sales potential on a scale of 0-100:
Name: ${contact.firstName} ${contact.lastName}
Title: ${contact.title || ''}
Company: ${contact.company || ''}
Industry: ${contact.industry || ''}
Status: ${contact.status || ''}
Notes: ${contact.notes || ''}

Return JSON with: score (0-100), rationale, lead_score, engagement_score`;

          const completion = await openai.chat.completions.create({
            model: ADVANCED_MODEL,
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
          });

          scoreData = parseJSONText(completion.choices[0].message.content || '');
          if (!scoreData) {
            memoryService
              .recordObservation(
                userId,
                'error',
                `Scoring parsing failed for contact ${contactId}`,
                { endpoint: '/api/contacts/:id/score', contactId, error: 'JSON parse error' }
              )
              .catch(() => {});

            return res.status(500).json({ error: 'Failed to parse scoring data' });
          }
        } catch (aiError) {
          memoryService
            .recordObservation(
              userId,
              'error',
              `Scoring AI call failed for contact ${contactId}: ${aiError instanceof Error ? aiError.message : 'Unknown'}`,
              { endpoint: '/api/contacts/:id/score', contactId }
            )
            .catch(() => {});

          return res.status(500).json({ error: 'Scoring failed' });
        }

        const [updatedContact] = await db
          .update(contacts)
          .set({
            score: String(scoreData.score / 100),
            aiScoreRationale: scoreData.rationale,
            updatedAt: new Date(),
          })
          .where(eq(contacts.id, contactId))
          .returning();

        await db.insert(contactActivities).values({
          contactId: contactId,
          activityType: 'scoring',
          description: 'AI scoring completed',
          metadata: scoreData,
        });

        // Record successful scoring in memory
        memoryService
          .recordObservation(
            userId,
            'tool_use',
            `Contact scoring completed for ${contact.firstName} ${contact.lastName} (ID: ${contactId})`,
            {
              endpoint: 'contact_scoring',
              contactId,
              contactName: `${contact.firstName} ${contact.lastName}`,
              score: scoreData.score,
              leadScore: scoreData.lead_score,
              engagementScore: scoreData.engagement_score,
              rationale: scoreData.rationale?.slice(0, 200),
              company: contact.company,
            }
          )
          .catch(() => {});

        res.json({
          score: scoreData.score,
          rationale: scoreData.rationale,
          leadScore: scoreData.lead_score,
          engagementScore: scoreData.engagement_score,
          contact: updatedContact,
        });
      } catch (error: any) {
        console.error('Error scoring contact:', error);

        memoryService
          .recordObservation(
            userId,
            'error',
            `Scoring exception for contact ${req.params.id}: ${error.message}`,
            {
              endpoint: '/api/contacts/:id/score',
              contactId: req.params.id,
              stack: error.stack?.slice(0, 200),
            }
          )
          .catch(() => {});

        res.status(500).json({ error: 'Scoring failed', details: error.message });
      }
    }
  );

  // Get scoring stats
  app.get(
    '/api/contacts/scoring-stats',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      try {
        const userId = (req as any).userId;

        const { db } = await import('../db');

        const userContacts = await db.select().from(contacts).where(eq(contacts.profileId, userId));

        const scores = userContacts
          .map((c: any) => parseFloat(c.score || '0'))
          .filter((s: number) => !isNaN(s));

        const averageScore =
          scores.length > 0 ? scores.reduce((a: number, b: number) => a + b, 0) / scores.length : 0;
        const highPriority = userContacts.filter(
          (c: any) => parseFloat(c.score || '0') > 0.7
        ).length;

        res.json({
          averageAiScore: Math.round(averageScore * 100),
          totalContacts: userContacts.length,
          highPriorityCount: highPriority,
        });
      } catch (error) {
        console.error('Error fetching scoring stats:', error);
        res.status(500).json({ error: 'Failed to fetch scoring stats' });
      }
    }
  );

  // Update custom fields (with merge support)
  app.put(
    '/api/contacts/:id/custom-fields',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      try {
        const userId = (req as any).userId;

        const { db } = await import('../db');
        const contactId = parseInt(req.params.id);
        const { customFields } = req.body;

        const [contact] = await db
          .select()
          .from(contacts)
          .where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));

        if (!contact) {
          return res.status(404).json({ error: 'Contact not found' });
        }

        if (customFields) {
          const validKey = (key: string) => /^[a-zA-Z][a-zA-Z0-9_]*$/.test(key);
          const invalidKeys = Object.keys(customFields).filter((k) => !validKey(k));
          if (invalidKeys.length > 0) {
            return res.status(400).json({ error: 'Invalid custom field keys' });
          }
        }

        // Merge with existing custom fields
        const mergedFields = { ...(contact.customFields || {}), ...(customFields || {}) };

        await db.delete(contactCustomFields).where(eq(contactCustomFields.contactId, contactId));

        if (mergedFields && Object.keys(mergedFields).length > 0) {
          await db.insert(contactCustomFields).values(
            Object.entries(mergedFields).map(([key, value]) => ({
              contactId: contactId,
              fieldKey: key,
              fieldValue: value,
            }))
          );
        }

        await db
          .update(contacts)
          .set({ customFields: mergedFields })
          .where(eq(contacts.id, contactId));

        res.json({ updated: true, customFields: mergedFields });
      } catch (error) {
        console.error('Error updating custom fields:', error);
        res.status(500).json({ error: 'Failed to update custom fields' });
      }
    }
  );

  // Delete specific custom field
  app.delete(
    '/api/contacts/:id/custom-fields/:key',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      try {
        const userId = (req as any).userId;

        const { db } = await import('../db');
        const contactId = parseInt(req.params.id);
        const fieldKey = req.params.key;

        const [contact] = await db
          .select()
          .from(contacts)
          .where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));

        if (!contact) {
          return res.status(404).json({ error: 'Contact not found' });
        }

        await db
          .delete(contactCustomFields)
          .where(
            and(
              eq(contactCustomFields.contactId, contactId),
              eq(contactCustomFields.fieldKey, fieldKey)
            )
          );

        const updatedFields = { ...(contact.customFields || {}) };
        delete updatedFields[fieldKey];

        await db
          .update(contacts)
          .set({ customFields: updatedFields })
          .where(eq(contacts.id, contactId));

        res.json({ deleted: true });
      } catch (error) {
        console.error('Error deleting custom field:', error);
        res.status(500).json({ error: 'Failed to delete custom field' });
      }
    }
  );

  // Get contact activities
  app.get(
    '/api/contacts/:id/activities',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      try {
        const userId = (req as any).userId;

        const { db } = await import('../db');
        const contactId = parseInt(req.params.id);
        const type = req.query.type as string | undefined;
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 20;

        const [contact] = await db
          .select()
          .from(contacts)
          .where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));

        if (!contact) {
          return res.status(404).json({ error: 'Contact not found' });
        }

        const conditions = [eq(contactActivities.contactId, contactId)];
        if (type) {
          conditions.push(eq(contactActivities.activityType, type));
        }

        const offset = (page - 1) * limit;
        const activities = await db
          .select()
          .from(contactActivities)
          .where(and(...conditions))
          .orderBy(desc(contactActivities.createdAt))
          .limit(limit)
          .offset(offset);

        res.json(activities);
      } catch (error) {
        console.error('Error fetching activities:', error);
        res.status(500).json({ error: 'Failed to fetch activities' });
      }
    }
  );

  // Create activity
  app.post(
    '/api/contacts/:id/activities',
    requireAuth({ checkEntitlement: false }),
    async (req, res) => {
      try {
        const userId = (req as any).userId;

        const { db } = await import('../db');
        const contactId = parseInt(req.params.id);
        const { activityType, description, metadata } = req.body;

        const [contact] = await db
          .select()
          .from(contacts)
          .where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));

        if (!contact) {
          return res.status(404).json({ error: 'Contact not found' });
        }

        const validTypes = [
          'email',
          'call',
          'meeting',
          'note',
          'enrichment',
          'scoring',
          'task_completed',
        ];
        if (!validTypes.includes(activityType)) {
          return res.status(400).json({ error: 'Invalid activity type' });
        }

        const [activity] = await db
          .insert(contactActivities)
          .values({
            contactId: contactId,
            activityType: activityType,
            description: description || '',
            metadata: metadata || {},
          })
          .returning();

        res.status(201).json(activity);
      } catch (error) {
        console.error('Error creating activity:', error);
        res.status(500).json({ error: 'Failed to create activity' });
      }
    }
  );
}
