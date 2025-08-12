import { json } from "@sveltejs/kit";
import fs from "fs";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function GET() {
   try {
      const staticPath = path.resolve(__dirname, "../../../../static/fetchCategory.json");
      const data = fs.readFileSync(staticPath, "utf-8");
      const records = JSON.parse(data);

      return json(records);
   } catch (error) {
      return json({ error: error.message }, { status: 500 });
   }
}
