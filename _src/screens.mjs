import {writeFileSync} from 'node:fs';
const dest='../Published.design/';
const screens=[];
let x=0;
function screen(id,name,url,width,height){
  const file=id==='letter'?'index.html':id+'.html';
  if(file!==url)writeFileSync(dest+file,`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name}</title><style>body{margin:0}iframe{display:block;border:0;width:100%;height:100dvh}</style></head>
<body><iframe src="${url}" title="${name}"></iframe></body></html>
`);
  screens.push({id,name,file,width,height,x,y:0});
  x+=width+72;
}
for(const [id,name,url,desktop,mobile] of [
  ['letter','Letter','index.html',1565,1678],
  ['agi','But What After AGI','blog/but-what-after-agi/index.html',3130,3610],
  ['writing','Writing','blog/index.html',1080,980],
  ['hello','Hello World','blog/hello-world/index.html',1070,1000],
  ['projects','Projects','projects/index.html',2070,2015],
  ['contact','Contact','contact/index.html',850,844]
]){
  screen(id,name,url,1440,desktop);
  screen(id==='letter'?'mobile':id+'-mobile',name+' mobile',url,390,mobile);
}
screen('preview','Project preview','index.html?peek=atman',1440,1000);
screen("stamps","Stamp book","projects/index.html?stamps",1280,800);
screen('postcard','A little post office','contact/index.html?postcard',1280,850);
screen('postcard-mobile','Postcard mobile','index.html?postcard',390,844);
writeFileSync(dest+'design.json',JSON.stringify({version:1,screens},null,2)+'\n');
