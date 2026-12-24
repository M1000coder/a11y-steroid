const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const m=html.match(/<script id="logic">([\s\S]*?)<\/script>/);
assert(m,'logic script found');
assert(!/<script[^>]+src=|<link[^>]+href=["']https?:/i.test(html),'no external scripts or styles');
const Logic=new Function(m[1]+';return Logic;')();
let n=0; const t=(name,fn)=>{fn();n++;console.log('ok -',name)};

t('black on white is 21',()=>assert(Math.abs(Logic.contrastRatio('#000000','#ffffff')-21)<0.01));
t('same colour is 1',()=>assert(Math.abs(Logic.contrastRatio('#123456','#123456')-1)<1e-9));
t('ratio is symmetric',()=>assert(Math.abs(Logic.contrastRatio('#777777','#ffffff')-Logic.contrastRatio('#ffffff','#777777'))<1e-9));
t('#777 on white fails AA normal',()=>{const v=Logic.verdict(Logic.contrastRatio('#777777','#ffffff'));assert(!v.aaNormal&&v.aaLarge)});
t('verdict grades',()=>{assert.strictEqual(Logic.verdict(8).grade,'AAA');assert.strictEqual(Logic.verdict(2).grade,'Fail')});
t('fix suggestion passes',()=>{const f=Logic.suggestFixes('#777777','#ffffff');assert(f.length&&f.every(x=>x.ratio>=4.5))});
t('already passing returns itself',()=>assert.strictEqual(Logic.suggestFixes('#000000','#ffffff')[0].hex,'#000000'));
t('shade darkens',()=>assert(Logic.luminance(Logic.shade('#888888',-0.5))<Logic.luminance('#888888')));
t('parse headings strips tags',()=>{const h=Logic.parseHeadings('<h2>Hello <em>world</em></h2>');assert.deepStrictEqual(h,[{level:2,text:'Hello world'}])});
t('audit catches skip and empty',()=>{const a=Logic.auditHeadings(Logic.SAMPLE_HTML);assert(!a.ok);assert(a.issues.some(i=>i.message.includes('Skipped')));assert(a.issues.some(i=>i.message.includes('Empty')))});
t('audit clean outline',()=>assert(Logic.auditHeadings('<h1>A</h1><h2>B</h2><h3>C</h3><h2>D</h2>').ok));
t('audit missing h1',()=>assert(Logic.auditHeadings('<h2>A</h2>').issues.some(i=>i.message.includes('Missing h1'))));
t('checklist score',()=>assert.strictEqual(Logic.checklistScore(3,12),25));

console.log(`\n${n} tests passed for a11y-steroid`);
