import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Client lazy: NÃO inicializar no topo do módulo. O Next avalia código de
// módulo em build time, e DATABASE_URL pode não existir ainda nesse momento
// (ex: primeiro build antes da integration terminar de provisionar).
let _db: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDb() {
  if (!_db) {
    const sql = neon(process.env.DATABASE_URL!);
    _db = drizzle(sql, { schema });
  }
  return _db;
}
