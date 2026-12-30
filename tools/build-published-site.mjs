import {checkEducation} from './education.mjs';
// Rebuild the published repository from its editable sources; no dependencies.
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
const root = path.resolve(import.meta.dirname, '..');
const [html, css, data, studioData, residence, studio, main] = await Promise.all(['source.html','styles.css','content.js','studio-data.js','residence.js','studio.js','site.js'].map(p=>fs.readFile(p==='content.js'&&process.env.BUILD_CONTENT_PATH?path.resolve(process.env.BUILD_CONTENT_PATH):path.join(root,p),'utf8')));
const script = [residence,studio,main].join('\n');
const ctx = {window:{}}; vm.runInNewContext(data+'\n'+studioData,ctx,{timeout:1000});
checkEducation(ctx.window.ACUMELO);
for (const key of ['curricula','videos','cases']) {
  ctx.window.ACUMELO[key] = ctx.window.ACUMELO[key].filter(item => item.status === 'approved');
}
const inlineData = 'window.ACUMELO = ' + JSON.stringify(ctx.window.ACUMELO).replace(/</g,'\\u003c') + ';';
const preparedHtml = html.replace(/((?:src|href)="assets\/brand\/[^"?]+)\?[^\"]*(")/g,'$1$2');
// Keep font paths relative to the document even in viewers that inline stylesheets.
const fonts = (await fs.readFile(path.join(root,'assets/fonts/fonts.css'),'utf8'))
  .replaceAll('url("','url("assets/fonts/');
const output = preparedHtml
  .replace('<link rel="stylesheet" href="assets/fonts/fonts.css">','<style>'+fonts+'</style>')
  .replace('<link rel="stylesheet" href="styles.css">','<style>\n'+css+'\n</style>')
  .replace(/<script defer src="(?:content|studio-data|residence|studio|site)\.js"><\/script>/g,'')
  .replace('</body>',()=>'<script>\n'+inlineData+'\n</script>\n<script>\n'+script+'\n</script>\n</body>');
await fs.writeFile(process.env.BUILD_OUTPUT_PATH?path.resolve(process.env.BUILD_OUTPUT_PATH):path.join(root,'index.html'),output);
console.log('Rebuilt index.html. Videos remain separate on-demand assets.');
