const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const marked = require('marked');
const hljs = require('highlight.js');

// Config
const mdFilePath = process.argv[2];
const outputFilePath = process.argv[3] || 'output.png';
const theme = process.argv[4] || 'default';

if (!mdFilePath) {
    console.error('Usage: node md2img.js <input.md> [output.png] [theme]');
    process.exit(1);
}

// Read markdown
const markdownText = fs.readFileSync(path.resolve(process.cwd(), mdFilePath), 'utf8');

// Configure marked with highlight.js
marked.setOptions({
    highlight: function (code, lang) {
        if (lang && hljs.getLanguage(lang)) {
            return hljs.highlight(code, { language: lang }).value;
        }
        return hljs.highlightAuto(code).value;
    }
});

const htmlContent = marked.parse(markdownText);
let fullHtml = "";

if (theme === 'warm') {
    fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown to Image</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/github-markdown-css/5.2.0/github-markdown-light.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/styles/github.min.css">
    <style>
        body {
            background-color: #ffd8c4;
            margin: 0;
            padding: 0;
            width: 1242px;
            height: 1660px;
            font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
            overflow: hidden;
        }
        .container {
            position: absolute;
            top: 35px;
            left: 35px;
            right: 35px;
            bottom: 35px;
            display: flex;
            flex-direction: column;
        }
        /* Top decorations */
        .decor-triangle {
            position: absolute;
            left: -25px;
            top: 180px;
            width: 0;
            height: 0;
            border-top: 25px solid transparent;
            border-bottom: 25px solid transparent;
            border-right: 40px solid #fedb72;
            z-index: 0;
            transform: rotate(-10deg);
        }
        .decor-triangle-inner {
            position: absolute;
            left: 8px;
            top: -15px;
            width: 0;
            height: 0;
            border-top: 15px solid transparent;
            border-bottom: 15px solid transparent;
            border-right: 24px solid #ffd8c4;
            z-index: 1;
        }
        .decor-book {
            position: absolute;
            right: -15px;
            top: 200px;
            font-size: 60px;
            transform: rotate(15deg);
            z-index: 10;
        }
        .spiral-binding {
            position: relative;
            height: 50px;
            flex-shrink: 0;
            background: #fff;
            border-radius: 12px 12px 0 0;
            display: flex;
            justify-content: space-evenly;
            align-items: center;
            padding: 0 45px;
            z-index: 2;
        }
        .hole {
            position: relative;
            width: 14px;
            height: 14px;
            background-color: #ffd8c4;
            border-radius: 50%;
            box-shadow: inset 0px 4px 6px rgba(0,0,0,0.1), inset 0px -2px 4px rgba(255,255,255,0.8);
        }
        .spiral-connector {
            position: absolute;
            top: -10px;
            left: 4px;
            width: 6px;
            height: 26px;
            background: linear-gradient(to right, #e0e0e0, #ffffff, #e0e0e0);
            border-radius: 4px;
            box-shadow: 1px 2px 3px rgba(0,0,0,0.1);
        }
        .card {
            position: relative;
            background: #fef8f4;
            border-radius: 0 0 12px 12px;
            padding: 30px 50px 40px 50px;
            box-sizing: border-box;
            z-index: 2;
            flex: 1; /* STRETCH to fill remaining height */
            display: flex;
            flex-direction: column;
        }
        /* Markdown overrides */
        .markdown-body {
            box-sizing: border-box;
            background: transparent;
            min-width: 200px;
            max-width: 100%;
            margin: 0 auto;
            width: 100%;
            color: #6a5746;
            flex: 1; /* content area also stretches */
        }
        .markdown-body h1 {
            border-bottom: none;
            text-align: center;
            font-size: 4.8em;
            margin-top: 10px;
            margin-bottom: 20px;
            color: #fc8951; /* matched flat orange */
            font-weight: 900;
            letter-spacing: 2px;
            text-shadow: none;
            -webkit-text-stroke: 1px #fc8951; 
        }
        .markdown-body blockquote {
            border-left: none;
            color: #fff;
            background: #fc8951;
            padding: 16px 50px;
            border-radius: 50px;
            margin: 10px auto 40px auto;
            text-align: center;
            font-weight: bold;
            font-size: 2.2em;
            display: inline-block;
            box-shadow: none;
            position: relative;
            left: 50%;
            transform: translateX(-50%);
            letter-spacing: 2px;
        }
        /* Adding little decorations to the blockquote */
        .markdown-body blockquote::before {
            content: "-";
        }
        .markdown-body blockquote::after {
            content: "-";
        }
        .markdown-body blockquote p {
            margin: 0;
            display: inline;
            color: #fff;
        }
        
        .markdown-body h2 {
            border-bottom: none;
            color: #fff;
            background: #ffa163;
            padding: 14px 32px;
            border-radius: 20px 20px 20px 0;
            display: inline-block;
            font-size: 2.2em;
            margin-top: 30px;
            margin-bottom: 25px;
            box-shadow: 0 4px 12px rgba(255,161,99,0.3);
            position: relative;
        }
        .markdown-body h2::before {
            content: "- ";
        }
        .markdown-body h2::after {
            content: " -";
        }

        .markdown-body ul, .markdown-body ol {
            background: #fdf2e8; /* very light orange bg */
            padding: 35px 45px;
            border-radius: 12px;
            margin-bottom: 25px;
            box-shadow: none;
            list-style-position: inside;
        }
        .markdown-body li {
            margin-bottom: 14px;
            line-height: 1.8;
            font-size: 1.8em;
            color: #5c4a3d;
            font-weight: 500;
        }
        .markdown-body li::marker {
            color: #fa8f54;
            font-weight: bold;
        }
        .markdown-body p {
            font-size: 1.8em;
            line-height: 1.8;
            color: #6a5746;
        }
        .markdown-body em, .markdown-body strong {
            color: #e56b26;
        }
        .footer {
            margin-top: 10px;
            text-align: center;
            position: relative;
            z-index: 5;
        }
        .footer-tag {
            background: #fa8f54;
            color: #fff;
            padding: 8px 30px;
            border-radius: 25px;
            font-weight: bold;
            font-size: 1.8em;
            display: inline-block;
            box-shadow: 0 5px 15px rgba(250,143,84,0.4);
            letter-spacing: 1px;
        }
    </style>
</head>
<body>
    <div class="container" id="card">
        <div class="decor-triangle">
            <div class="decor-triangle-inner"></div>
        </div>
        <div class="decor-book">📖</div>
        
        <div class="spiral-binding">
            <!-- Generate 12 holes -->
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
            <div class="hole"><div class="spiral-connector"></div></div>
        </div>
        <div class="card">
            <article class="markdown-body">
                ${htmlContent}
            </article>
            <div class="footer">
                <span class="footer-tag">建议收藏！✨</span>
            </div>
        </div>
    </div>
</body>
</html>`;
} else {
    // Default theme
    fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown to Image</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/github-markdown-css/5.2.0/github-markdown-light.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/styles/github.min.css">
    <style>
        body {
            background-color: #f3f4f6;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            padding: 40px;
            margin: 0;
            font-family: -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;
        }
        .card {
            background: #ffffff;
            border-radius: 16px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
            width: 800px;
            max-width: 100%;
            padding: 50px 60px;
            box-sizing: border-box;
            overflow: hidden;
        }
        .markdown-body {
            box-sizing: border-box;
            min-width: 200px;
            max-width: 980px;
            margin: 0 auto;
        }
        .markdown-body h1 {
            border-bottom: none;
            text-align: center;
            font-size: 2.2em;
            margin-bottom: 24px;
            color: #1f2937;
        }
        .markdown-body > p:first-of-type {
            font-size: 1.1em;
            color: #4b5563;
            line-height: 1.6;
        }
        .markdown-body img {
            max-width: 100%;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.05);
            margin: 20px auto;
            display: block;
        }
        .markdown-body blockquote {
            border-left: 4px solid #3b82f6;
            color: #6b7280;
            background: #eff6ff;
            padding: 16px 20px;
            border-radius: 0 8px 8px 0;
            margin: 20px 0;
        }
        .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            text-align: center;
            color: #9ca3af;
            font-size: 0.85em;
        }
    </style>
</head>
<body>
    <div class="card" id="card">
        <article class="markdown-body">
            ${htmlContent}
        </article>
        <div class="footer">
            Generated with AI Markdown-to-Image Skill &bull; ${new Date().toLocaleDateString()}
        </div>
    </div>
</body>
</html>`;
}

(async () => {
    // Launch puppeteer
    const browser = await puppeteer.launch({
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    const viewportConfig = theme === 'warm'
        ? { width: 1242, height: 1660, deviceScaleFactor: 1 }
        : { width: 840, height: 100, deviceScaleFactor: 2 };

    await page.setViewport(viewportConfig);

    // Set content and wait for network idle to ensure remote CSS/fonts load
    await page.setContent(fullHtml, { waitUntil: 'networkidle0' });

    // Select the card element to screenshot just that instead of the whole body
    const cardElement = await page.$('#card');

    if (cardElement) {
        // Screenshot just the card element
        await page.screenshot({
            path: path.resolve(process.cwd(), outputFilePath),
            fullPage: true,
            type: 'png'
        });
        console.log(`Poster generated successfully at: ${outputFilePath}`);
    } else {
        console.error('Could not find the card element to screenshot.');
    }

    await browser.close();
})();
