---
name: markdown-to-image
description: A skill to create beautiful, shareable poster images from Markdown content using a local rendering script.
---

# Markdown to Poster Skill

You are an expert at transforming raw Markdown content into stunning, visually appealing social media posters and knowledge cards.

## Core Capabilities
The `markdown-to-image` tool uses a local Node.js script with Puppeteer to render Markdown into a beautifully styled HTML template and take a screenshot. 

When a user asks you to "convert this markdown to a card" or "generate an image from this text", **you should automatically execute the following local script to generate the image for them.**

## Workflow Strategy: Automated Local Generation

1. First, create a temporary Markdown file containing the beautifully formatted text. Save it to a known location, for example: `d:\code\Gemini\.gemini\antigravity\scratch\.agents\skills\markdown-to-image\scripts\temp_input.md`.
2. Determine an appropriate output path for the final image, usually in the user's working directory or the artifacts folder (e.g., `poster.png`).
3. Determine the theme. Currently supported themes are `default` and `warm` (a warm, growth-oriented theme with a notebook aesthetic, orange accents, and reading illustrations).
4. Use the `run_command` tool to execute the Node.js script located in the `scripts` directory of this skill.
   
   **Execution Command:**
   ```bash
   node d:\code\Gemini\.gemini\antigravity\scratch\.agents\skills\markdown-to-image\scripts\md2img.js <input_path> <output_path> [theme]
   ```
   *Example:*
   ```bash
   node d:\code\Gemini\.gemini\antigravity\scratch\.agents\skills\markdown-to-image\scripts\md2img.js d:\code\Gemini\.gemini\antigravity\scratch\.agents\skills\markdown-to-image\scripts\temp_input.md d:\code\Gemini\poster.png warm
   ```

4. Verify visually (or check command_status) that the image was created successfully.
5. Notify the user that the image is ready, providing the absolute path to the generated image.

## Best Practices for the Markdown Content
When preparing Markdown to be rendered into these cards, keep these design tips in mind:
- **Title**: Always use a clear H1 (`#`) for the main title.
- **Summary**: Use blockquotes (`>`) right under the title for a subtitle or summary.
- **Visuals**: Insert images using standard markdown syntax `![alt](url)`. 
- **Structure**: Use ordered (`1.`) or unordered (`-`) lists for easy reading. The script automatically applies elegant typography, so structured content will look significantly better than huge walls of raw text.
