import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Plugin } from "vite";

import { createResumeMarkdown } from "./resumeMarkdown";
import { generateResumePdf } from "./resumePdf";

/**
 * Publishes `RESUME.md` and a PDF generated from it. Builds emit both as
 * static files; the dev server renders them per request so edits show up.
 */
export function resumeAssets(): Plugin {
	let resumePath = "";

	return {
		name: "resume-assets",
		configResolved(config) {
			resumePath = resolve(config.root, "RESUME.md");
		},
		configureServer(server) {
			server.middlewares.use("/resume.pdf", (_req, res, next) => {
				readFile(resumePath, "utf8")
					.then(generateResumePdf)
					.then((pdf) => {
						res.setHeader("Content-Type", "application/pdf");
						res.end(pdf);
					})
					.catch(next);
			});
			server.middlewares.use((req, res, next) => {
				// Exact match: `/RESUME.md?raw` is a module import for Vite.
				if (req.url !== "/RESUME.md") return next();

				readFile(resumePath, "utf8")
					.then((markdown) => {
						res.setHeader("Content-Type", "text/markdown; charset=utf-8");
						res.end(createResumeMarkdown(markdown));
					})
					.catch(next);
			});
		},
		async generateBundle() {
			const markdown = await readFile(resumePath, "utf8");
			this.emitFile({
				type: "asset",
				fileName: "RESUME.md",
				source: createResumeMarkdown(markdown),
			});
			this.emitFile({
				type: "asset",
				fileName: "resume.pdf",
				source: await generateResumePdf(markdown),
			});
		},
	};
}
