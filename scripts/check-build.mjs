// Fails the build if a published file lost its 'use client' directive, or if the stylesheet is
// missing. The Next.js app needs the directive on every client component the package ships.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const directive = /^\s*(['"])use client\1/;
const problems = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.tsx?$/.test(name) && !/\.(test|stories)\.|\.d\.ts$/.test(name)) check(path);
  }
}

function check(source) {
  if (!directive.test(readFileSync(source, 'utf8'))) return;
  const built = join('dist', relative('src', source)).replace(/\.tsx?$/, '.js');
  if (!existsSync(built)) problems.push(`${built} is missing`);
  else if (!directive.test(readFileSync(built, 'utf8')))
    problems.push(`${built} lost its 'use client' directive`);
}

walk('src');
if (!existsSync('dist/theme.css')) problems.push('dist/theme.css is missing');
if (!existsSync('dist/index.js')) problems.push('dist/index.js is missing');

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
