# בונה את דפי הצביעה. מריצים: python3 print-source/four.py, או רק שיר אחד: python3 print-source/four.py color-train
import os,re,sys,qrcode,cv2,shutil,subprocess
from playwright.sync_api import sync_playwright as P
B=os.path.dirname(os.path.abspath(__file__));os.chdir(B);S=os.path.dirname(B)+'/site/'
PG={'tu-bishvat':('coloring.html','qr.png','טו טו טו בשבט','sunny-tu-bishvat-coloring'),'body':('col_guf.html','qr_guf.png','זה הגוף שלי','sunny-body-coloring'),'seasons':('col_onot.html','qr_onot.png','עונות השנה','sunny-seasons-coloring'),'color-train':('col_train.html','qr_train.png','רכבת הצבעים','sunny-color-train-coloring')}
SEAS=[('סתיו','1080 400'),('חורף','80 400'),('אביב','1080 1470'),('קיץ','80 1470')]
SC='<svg class="sc {c}" viewBox="-14 -14 60 28"><g fill="none" stroke="#111" stroke-width="3"><circle cx="-5" cy="-7" r="5"/><circle cx="-5" cy="7" r="5"/><path d="M0 -4L40 9M0 4L40 -9" stroke-linecap="round"/></g></svg>'
CSS='''
.sheet{position:absolute;inset:0}.v,.h{position:absolute;border:0 dashed #444}.v{left:105mm;top:0;bottom:0;border-left-width:.5mm;margin-left:-.25mm}.h{top:148.5mm;left:0;right:0;border-top-width:.5mm;margin-top:-.25mm}
.sc{position:absolute;inset:auto;width:12mm;height:5.6mm;background:#fff}.sc.a{left:14mm;top:145.7mm}.sc.b{left:99mm;top:14mm;transform:rotate(90deg)}
.c{position:absolute;width:105mm;height:148.5mm;padding:7mm 7mm 6mm}
.c>svg{position:static;width:91mm;height:108mm;display:block}
.c .ft{position:absolute;left:7mm;right:7mm;bottom:6mm;height:25mm;display:flex;align-items:center;gap:3mm}
.c .ft .q{width:25mm;height:25mm;flex:none}.c .ft .l{height:17mm;flex:none}.c .ft div{flex:1;text-align:center}.c .ft b{font-size:12.5pt;line-height:1.15;display:block}.c .ft span{font-size:9.5pt;direction:ltr;display:block;margin-top:1mm}
'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
    for k,(f,q,t,out) in PG.items():
        if sys.argv[1:] and k not in sys.argv[1:]: continue
        url=f'https://sunny-tv.co.il/go/{k}/qr';qrcode.make(url,border=2,box_size=12).save(q)
        h=open(f).read()
        def go(html,name,pdf):
            open('_t.html','w').write(html);g=b.new_page(viewport={'width':794,'height':1123},device_scale_factor=2);g.on('pageerror',lambda e:print('ERR',e))
            g.goto('file://'+B+'/_t.html');g.wait_for_timeout(700);g.screenshot(path=S+k+'/'+name+'.png');g.pdf(path=pdf,prefer_css_page_size=True,print_background=True);g.close()
        go(h,'coloring',out+'.pdf')
        cards=''
        for i in range(4):
            vb=f'{SEAS[i][1]} 940 1010' if k=='seasons' else '0 0 2100 2650'
            cards+=f'<div class="c" style="top:{148.5*(i//2)}mm;right:{105*(i%2)}mm"><svg class="art" viewBox="{vb}" fill="#fff" stroke="#111" stroke-width="{7 if k=="seasons" else 13}" stroke-linecap="round" stroke-linejoin="round"></svg><div class="ft"><img class="q" src="{q}"><div><b>סורקים ושרים<br>עם סאני!</b><span>sunny-tv.co.il</span></div><img class="l" src="logo.webp"></div></div>'
        sheet=f'<div class="sheet">{cards}<div class="v"></div><div class="h"></div>{SC.format(c="a")}{SC.format(c="b")}</div>'
        h4=h.replace('</style>',CSS+'</style>',1)
        h4=re.sub(r'<div class="foot">.*?</div></div>|<div class="foot">.*?webp"></div>','',h4,flags=re.S)
        h4=h4.replace('<script>',sheet+'<script>',1).replace('</script>','\ndocument.querySelectorAll(".art").forEach(a=>a.innerHTML=s.innerHTML);s.remove();</script>',1)
        go(h4,'coloring-4',out+'-4.pdf')
        for n,o in(('coloring.pdf',out+'.pdf'),('coloring-4.pdf',out+'-4.pdf')): shutil.move(o,S+k+'/'+n)
        im=cv2.imread(S+k+'/coloring-4.png');H,W=im.shape[:2]
        print(k,[cv2.QRCodeDetector().detectAndDecode(im[y*H//2:(y+1)*H//2,x*W//2:(x+1)*W//2])[0] for y in(0,1) for x in(0,1)],cv2.QRCodeDetector().detectAndDecode(cv2.imread(S+k+'/coloring.png'))[0],subprocess.run(['pdfinfo',S+k+'/coloring-4.pdf'],capture_output=True,text=True).stdout.split('Pages:')[1].split()[0])
os.remove('_t.html')
