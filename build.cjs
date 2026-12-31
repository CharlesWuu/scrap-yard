'use strict';
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8');
const background = fs.readFileSync(path.join(__dirname,'yard.png')).toString('base64');
const css = read('yard.css').replace("url('yard.png')",'url("data:image/png;base64,'+background+'")');
const html = read('index.html')
  .replace('<link rel="stylesheet" href="yard.css">',()=>'<style>\n'+css+'\n</style>')
  .replace(/<script src="([\w.-]+\.js)"><\/script>/g,(_,file)=>'<script>\n'+read(file)+'\n</script>');
fs.writeFileSync(path.join(__dirname,'开局一个废品站.html'),html);
