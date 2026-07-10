import Database from "libsql";
import path from "path";

function createRawClient() {
  const dbPath = path.join(process.cwd(), "dev.db");
  return new Database(dbPath);
}

const globalForRawDb = globalThis as unknown as { rawDb?: Database };

export const rawDb = globalForRawDb.rawDb ?? createRawClient();

if (process.env.NODE_ENV !== "production") globalForRawDb.rawDb = rawDb;
