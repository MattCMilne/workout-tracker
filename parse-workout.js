const fs = require('fs');
const html = fs.readFileSync('/Users/savvy/.clawdbot/media/inbound/8ba83f30-0dfd-449f-85af-2d338915f8e5', 'utf-8');

// Extract all workout days
const workouts = [];
const dayRegex = /id="W(\d+)D(\d+)"[\s\S]*?<th[^>]*>Exercise Week \d+ \/ Day \d+<\/th>[\s\S]*?(?=id="W\d+D\d+"|<\/tbody>)/g;

let match;
while ((match = dayRegex.exec(html)) !== null) {
  const week = parseInt(match[1]);
  const day = parseInt(match[2]);
  const section = match[0];
  
  // Extract exercises from this section
  const exercises = [];
  const exerciseRegex = /<a href="([^"]*)"[^>]*>([^<]+)<\/a>(?:<p class="WU">([^<]*)<\/p>)?[\s\S]*?<td>\s*(\d+)\s*<\/td>\s*<td>\s*(\d+)\s*<\/td>\s*<td>\s*(\d+)\s*<\/td>/g;
  
  let exMatch;
  while ((exMatch = exerciseRegex.exec(section)) !== null) {
    exercises.push({
      name: exMatch[2].trim(),
      videoUrl: exMatch[1] || null,
      warmup: exMatch[3] ? exMatch[3].replace(/&amp;/g, '&').replace('WU: ', '') : null,
      sets: parseInt(exMatch[4]),
      reps: parseInt(exMatch[5]),
      weight: parseInt(exMatch[6])
    });
  }
  
  if (exercises.length > 0) {
    workouts.push({ week, day, exercises });
  }
}

console.log(JSON.stringify(workouts, null, 2));
