import re
L=open('legacy/index.v2b.html').read().split('\n')
W='src/'
r=lambda f:open(W+f).read()
def lines(a,b): return '\n'.join(L[a-1:b])
assert L[338].startswith('/* ---------- data'), L[338]
assert L[438].startswith('const GI='), L[438][:30]
assert L[535].startswith('/* ---------- state'), L[535]
assert L[747].startswith('/* ask'), L[747]
assert L[886].startswith('/* boot'), L[886]
head='''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Clicked</title>\n<link rel="icon" href="vendor/mark.svg">
<meta name="description" content="Clicked: tech, data and AI explained in plain words for people who don't code: 111 ideas in three steps each, with 3D pictures, guided paths, a puzzle and a fit check.">
<meta name="claude:search" content="A learning site that explains tech, data and AI ideas in plain words for people without a tech background. Each of 111 ideas has three plain steps and a 3D picture that changes with each step, using one example app, QuickCart, a grocery delivery app. Two guided paths (working professionals and students), an Ask box for work topics and documents, a builder puzzle, a role fit and fluency check, and daily insights. Warm paper background with orange, teal and blue accents.">
<link href="vendor/fonts/fonts.css" rel="stylesheet">
<style>
'''+r('style.css')+r('foldwise.css')+r('motion.css')+r('overdrive.css')+'''
.row{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-bottom:16px}
</style>
</head>'''
merge='''
C.push(...NEWC);
'''+r('feed-check.js')+r('weekly.js')+L[438]+'''
C.forEach(c=>{if(EX19[c.id])c.ex={any:EX19[c.id]};if(c.ex.any)FIXEX.forEach(([a,b])=>{c.ex.any=c.ex.any.replace(a,b)});if(VOVR[c.id])c.v=VOVR[c.id];c.s=STEPS[c.id]});'''
script=lines(339,438)+'\n'+r('extra.js')+'\n'+r('steps.js')+merge+'\n'+lines(440,535)+'\n'+r('mid.js')+'\n'+r('paper-kit.js')+'\n'+''.join(r(f) for f in sorted(__import__('os').listdir('src')) if f.startswith('scenes-'))+r('specscene.js')+r('unfold.js')+r('practice.js')+r('motion.js')+'''
$("#fitRoleSel").innerHTML=Object.entries(ROLES).map(([k,v])=>`<option value="${k}">${esc(v[0])}</option>`).join("");
function syncSetup(){$("#fitRoleSel").value=S.role}
$("#askCtx").addEventListener("input",e=>{S.ctx=e.target.value;save()});
'''+lines(748,886)+'''
/* boot */
syncSetup();buildHero();
'''+r('foldwise.js')+r('od-core.js')+'const OD_REPOS0='+__import__('json').dumps(__import__('json').load(open('../feed/concepts.json')).get('repos',[]),ensure_ascii=False).replace('</','<\\/')+';\n'+r('overdrive-data.js')+r('od-scenes.js')+r('overdrive.js')+'''
route();
}
</script>
</body>
</html>
'''
ask=script
reps=[
("it answers any topic for ${esc(coName())}.","it answers any topic you bring."),
("Answer for their company and role.","Answer for their work and goal as described; if they gave none, use everyday examples and QuickCart, a 10-minute grocery delivery app."),
("Written by Claude for ${esc(coName())}.","Written by Claude."),
("written for your exact question and company.","written for your exact question and work."),
("Make a level from my company","Make a level from my work"),
("use examples for ${esc(coName())}.","use QuickCart examples."),
("writing a problem from your company","writing a problem from your work"),
("Claude made this level from your company.","Claude made this level from your work."),
("writes a fresh insight about AI at ${esc(coName())}.","writes a fresh insight about AI in your line of work."),
("#ff7a1a","#e2552b"),("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/","vendor/"),("#4fb3e8","#2563eb"),
]
for a,b in reps:
    n=script.count(a)
    if n==0: print('MISSING',a)
    script=script.replace(a,b)
mid=L[208:]  # not used
body=r('body.html')
out=head+'\n'+body+'\n<script src="vendor/three.min.js"></script>\n<script>\n{\n'+script
open('index.html','w').write(out)
print(len(out))

