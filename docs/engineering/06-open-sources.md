# Open sources: how the museum reads the web

Notes of P-09a, 28 December 2026, for whoever looks for open sources after it.

1. **robots.txt comes first.** Before any host is opened, its robots.txt is read. A host that names ClaudeBot or
   anthropic-ai and disallows it is no source: the page may be linked, never read by our programs. These hosts stand
   in `schema/closed-sites.json` with the day of the reading.
2. **Bot checks are not passed.** Several hosts (Taylor & Francis, Oxford Academic, CORE, the Prime Minister of
   India's site) answer a program or a scripted browser with a bot check. Nobody passes one; the host goes into
   `schema/closed-sites.json` and the text is looked for elsewhere.
3. **Reading in a browser.** Pages that no program may fetch are read in Chrome, driven through the Mac interface:
   a temporary window is opened, the text is selected and copied, and the copy is verified against the page before
   it is used. MDPI's consent overlay defeats this method; PDFs in the browser viewer give no text. Where the same
   text is in the harvest (`MUSEUM_RAW`), the harvest copy is read instead, with `pdftotext`.
4. **What may be kept.** Only files under CC0, CC BY, CC BY-SA or out of copyright are copied into `MUSEUM_OWN_RAW`,
   each with a line in `ingest/own-manifest.jsonl`. Everything else is read and cited, no copy.
5. **Al Jazeera** (aljazeera.com) names ClaudeBot and anthropic-ai in its robots.txt and disallows both. No article
   of theirs is a source; a row that rested on one was removed on 28 December 2026.
