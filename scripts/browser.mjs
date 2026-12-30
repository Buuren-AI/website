// Zoekt een Chrome op deze computer. Zet CHROME_PATH als hij ergens anders staat.
import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';
const found = [process.env.CHROME_PATH, '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));
export const launch = () => chromium.launch({ executablePath: found });
