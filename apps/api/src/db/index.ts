import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

export type UbicaDb = PostgresJsDatabase<typeof schema>;

export function createDb(connectionString: string): UbicaDb {
  const client = postgres(connectionString, { max: 10 });
  return drizzle(client, { schema });
}
