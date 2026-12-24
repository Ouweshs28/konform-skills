import postgres from 'postgres';

const sql = postgres(process.env.DATABASE_URL!, { ssl: 'require' });

export type Booking = { id: number; public_token: string; room: string; arrival: string; departure: string; name: string; email: string };

export const db = {
  booking: {
    create: async (b: Record<string, unknown>) => (await sql`INSERT INTO booking ${sql(b)} RETURNING *`)[0],
    findByToken: async (token: string) => (await sql<Booking[]>`SELECT *, arrival::text AS arrival, departure::text AS departure FROM booking WHERE public_token = ${token}`)[0],
    findMany: async ({ email }: { email: string }) => sql`SELECT * FROM booking WHERE email = ${email}`,
  },
  rateLimit: {
    hit: async (key: string, { max, windowSeconds }: { max: number; windowSeconds: number }) =>
      (await sql`SELECT rate_limit_hit(${key}, ${windowSeconds}) AS n`)[0].n <= max,
  },
  consent: {
    create: async (c: Record<string, unknown>) => sql`INSERT INTO consent ${sql(c)}`,
  },
};
