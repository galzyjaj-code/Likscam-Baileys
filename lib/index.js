import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from 'chalk';

const CYAN = chalk.hex('#22d3ee');
const PURPLE = chalk.hex('#a855f7');
const INDIGO = chalk.hex('#818cf8').bold;
const WHITE = chalk.white.bold;
const GREEN = chalk.hex('#34d399').bold;
const GRAY = chalk.gray;
const DIM = chalk.dim;

const WIDTH = 58;
const side = CYAN('║');
const row = (plain = '', colored = plain) =>
  `${side}   ${colored}${' '.repeat(WIDTH - 3 - plain.length)}${side}`;

const logoTop = '█░░ █ █▄▀ █▀ █▀▀ ▄▀█ █▀▄▀█';
const logoBottom = '█▄▄ █ █░█ ▄█ █▄▄ █▀█ █░▀░█';

const banner = [
  CYAN(`╔${'═'.repeat(WIDTH)}╗`),
  row(),
  row(logoTop, INDIGO(logoTop)),
  row(logoBottom, PURPLE.bold(logoBottom)),
  row(),
  CYAN(`╠${'═'.repeat(WIDTH)}╣`),
  row('Likscam Baileys · ready', `${WHITE('Likscam Baileys')} ${DIM('·')} ${GREEN('ready')}`),
  row('A Baileys-based WhatsApp Web library', GRAY('A Baileys-based WhatsApp Web library')),
  CYAN(`╚${'═'.repeat(WIDTH)}╝`)
].join('\n');

console.log(`\n${banner}`);
console.log(`${CYAN('→')} ${chalk.cyan.underline('https://t.me/likscam')}\n`);

export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export * from './Builder/ButtonV2.js';
export * from './Builder/CarouselV2.js';
export * from './Builder/ViewOnceAndEphemeral.js';
export * from './Builder/PollV2V3.js';
export * from './Builder/InteractiveV2.js';
export * from './Builder/UnsupportedFix.js';
export * from './Builder/AIRich.js';
export * from './Builder/GroupManager.js';
export * from './Builder/VCard.js';
export * from './Builder/MenuBuilder.js';
export * from './Builder/comment-metadata.js';
export { makeWASocket };
export default makeWASocket;
