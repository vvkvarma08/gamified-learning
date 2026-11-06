/**
 * Script to check all library resource links, video override links,
 * and verify that every course module has a valid video link.
 */
import { books } from '../src/lib/library-data.ts';
import { videoOverrides } from '../src/lib/video-overrides.ts';
import { courses, getModuleVideo } from '../src/lib/curriculum.ts';

async function checkUrl(name, url) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (res.ok || (res.status >= 300 && res.status < 400)) {
      console.log(`[OK ${res.status}] ${name} -> ${url}`);
      return true;
    } else {
      console.warn(`[WARN ${res.status}] ${name} -> ${url}`);
      return false;
    }
  } catch (err) {
    console.warn(`[ERROR] ${name} (${url}) unreachable: ${err.message}`);
    return false;
  }
}

async function run() {
  console.log('--- STARTING LIBRARY & RESOURCE LINK VERIFICATION ---');
  let errors = 0;

  // 1. Verify every module of every course has a video link
  console.log('\nChecking video links for all curriculum modules...');
  let missingLinksCount = 0;
  for (const course of courses) {
    for (const mod of course.modules) {
      const video = getModuleVideo(course, mod, 'en');
      if (!video || typeof video !== 'string' || video.trim().length === 0) {
        console.error(`[MISSING LINK] Course: ${course.id}, Module: ${mod.id} is missing a video link!`);
        missingLinksCount++;
        errors++;
      }
    }
  }
  if (missingLinksCount === 0) {
    console.log('✅ ALL modules across all courses have valid video links.');
  } else {
    console.error(`❌ ${missingLinksCount} module(s) missing video links!`);
  }

  // 2. Check curated school library items
  console.log(`\nChecking ${books.length} curated school library items...`);
  for (const item of books) {
    const ok = await checkUrl(`[Library: ${item.subject}] ${item.title}`, item.url);
    if (!ok) errors++;
  }

  // 3. Check video override links
  const vEntries = Object.entries(videoOverrides);
  if (vEntries.length > 0) {
    console.log(`\nChecking ${vEntries.length} video override links...`);
    for (const [key, url] of vEntries) {
      const ok = await checkUrl(`[Video Override] ${key}`, url);
      if (!ok) errors++;
    }
  }

  console.log('----------------------------------------------------');
  if (errors > 0) {
    console.warn(`Link check completed with ${errors} warning/error(s).`);
  } else {
    console.log('ALL VERIFIED LINKS RESPONDED SUCCESSFULLY!');
  }
}

run().catch((err) => {
  console.log('Check script error:', err);
});
