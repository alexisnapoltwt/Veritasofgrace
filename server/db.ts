import { eq, desc, and, ilike } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, leads, InsertLead, Lead } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Lead queries
export async function createLead(lead: InsertLead): Promise<Lead | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create lead: database not available");
    return null;
  }

  try {
    const result = await db.insert(leads).values(lead);
    if (result[0].insertId) {
      const createdLead = await db
        .select()
        .from(leads)
        .where(eq(leads.id, Number(result[0].insertId)))
        .limit(1);
      return createdLead.length > 0 ? createdLead[0] : null;
    }
    return null;
  } catch (error) {
    console.error("[Database] Failed to create lead:", error);
    throw error;
  }
}

export async function getLeads(
  limit: number = 50,
  offset: number = 0,
  status?: string,
  search?: string
): Promise<Lead[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get leads: database not available");
    return [];
  }

  try {
    const conditions: any[] = [];

    if (status) {
      conditions.push(eq(leads.status, status as any));
    }

    if (search) {
      conditions.push(
        ilike(leads.name, `%${search}%`)
      );
    }

    let query = db.select().from(leads);
    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }

    const result = await (query as any)
      .orderBy(desc(leads.createdAt))
      .limit(limit)
      .offset(offset);

    return result;
  } catch (error) {
    console.error("[Database] Failed to get leads:", error);
    return [];
  }
}

export async function getLeadById(id: number): Promise<Lead | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get lead: database not available");
    return null;
  }

  try {
    const result = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
    return result.length > 0 ? result[0] : null;
  } catch (error) {
    console.error("[Database] Failed to get lead:", error);
    return null;
  }
}

export async function updateLeadStatus(
  id: number,
  status: string,
  notes?: string
): Promise<Lead | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot update lead: database not available");
    return null;
  }

  try {
    const updateData: any = { status };
    if (notes !== undefined) {
      updateData.notes = notes;
    }
    if (status === "contacted") {
      updateData.contactedAt = new Date();
    }

    await db.update(leads).set(updateData).where(eq(leads.id, id));
    return await getLeadById(id);
  } catch (error) {
    console.error("[Database] Failed to update lead:", error);
    throw error;
  }
}

export async function getLeadCount(status?: string): Promise<number> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get lead count: database not available");
    return 0;
  }

  try {
    let query = db.select().from(leads);
    if (status) {
      query = query.where(eq(leads.status, status as any)) as any;
    }
    const result = await (query as any);
    return result.length;
  } catch (error) {
    console.error("[Database] Failed to get lead count:", error);
    return 0;
  }
}

// TODO: add feature queries here as your schema grows.
