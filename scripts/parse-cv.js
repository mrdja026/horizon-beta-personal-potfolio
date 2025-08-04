/* One-time CV parser (ESM imports suppressed from lint using inline disable for Node-style requires) */
/* eslint-disable @typescript-eslint/no-var-requires, import/no-commonjs, @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");

async function main() {
  const projectRoot = path.resolve(__dirname, "..");
  const inputPdf = path.resolve(projectRoot, "..", "Mrdjan Stajic SDE.pdf");
  const outputJson = path.resolve(projectRoot, "content", "cv.json");

  if (!fs.existsSync(inputPdf)) {
    console.error("Input PDF not found at:", inputPdf);
    process.exit(1);
  }

  const buf = fs.readFileSync(inputPdf);
  const parsed = await pdfParse(buf);
  const text = parsed.text || "";

  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  const result = {
    summary: "",
    skills: [],
    experience: [],
    projects: [],
    education: [],
    certifications: [],
  };

  let section = "summary";
  for (const raw of lines) {
    const line = raw.trim();
    const low = line.toLowerCase();

    if (/^skills?\b/.test(low)) { section = "skills"; continue; }
    if (/^(experience|work)\b/.test(low)) { section = "experience"; continue; }
    if (/^projects?\b/.test(low)) { section = "projects"; continue; }
    if (/^education\b/.test(low)) { section = "education"; continue; }
    if (/^certifications?\b/.test(low)) { section = "certifications"; continue; }

    switch (section) {
      case "summary":
        result.summary += (result.summary ? " " : "") + line;
        break;
      case "skills":
        {
          const parts = line.split(/[,;•·\u2022]/).map((s) => s.trim()).filter(Boolean);
          if (parts.length) result.skills.push(...parts);
        }
        break;
      case "experience":
        {
          if (/ - /.test(line)) {
            const [role, company] = line.split(" - ").map((s) => s.trim());
            result.experience.push({ company, role });
          } else if (result.experience.length) {
            const last = result.experience[result.experience.length - 1];
            last.bullets = last.bullets || [];
            last.bullets.push(line);
          }
        }
        break;
      case "projects":
        result.projects.push({ name: line });
        break;
      case "education":
        result.education.push({ school: line });
        break;
      case "certifications":
        result.certifications.push(line);
        break;
    }
  }

  fs.mkdirSync(path.dirname(outputJson), { recursive: true });
  fs.writeFileSync(outputJson, JSON.stringify(result, null, 2));
  console.log("Wrote", outputJson);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});