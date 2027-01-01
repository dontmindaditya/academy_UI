import fs from "node:fs";
import path from "node:path";

if (process.env.NODE_ENV === "production") {
  console.error("Refusing to run cleanup-demo in production.");
  process.exit(1);
}

const outPath = path.join(process.cwd(), "scripts", ".demo-seed-snapshot.json");
if (fs.existsSync(outPath)) {
  fs.rmSync(outPath, { force: true });
  console.log("Removed demo seed snapshot:", outPath);
} else {
  console.log("No demo seed snapshot found.");
}
