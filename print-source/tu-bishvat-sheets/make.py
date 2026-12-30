# בונה את דפי ט״ו בשבט. מריצים: python3 print-source/tu-bishvat-sheets/make.py
import os,shutil,subprocess,tempfile,qrcode
from playwright.sync_api import sync_playwright as P
B=os.path.dirname(os.path.abspath(__file__));O=B+'/../../site/tu-bishvat/print/';os.makedirs(O,exist_ok=True)
qrcode.make('https://sunny-tv.co.il/go/tu-bishvat/qr',border=2,box_size=12).save(B+'/qr.png')
T=tempfile.mkdtemp();shutil.copytree(B,T,dirs_exist_ok=True)
for f in('Fredoka-700.ttf','logo.webp'): shutil.copy(B+'/../'+f,T)
os.chdir(T);U='file://'+T+'/sheet.html'
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
    g=b.new_page(viewport={'width':794,'height':1123},device_scale_factor=1);g.on('pageerror',lambda e:print('ERR',e))
    g.goto(U);g.wait_for_timeout(900);K=g.evaluate('Object.keys(PG)');print('mazes',g.evaluate('MZ'))
    g.pdf(path=O+'all.pdf',prefer_css_page_size=True,print_background=True)
    for i,k in enumerate(K): g.locator('.p').nth(i).screenshot(path=k+'.png')
    for k in K:
        h=b.new_page();h.goto(U+'#'+k);h.wait_for_timeout(400);h.pdf(path=O+k+'.pdf',prefer_css_page_size=True,print_background=True);h.close()
print(subprocess.run(f'pdfinfo {O}all.pdf | grep Pages; du -sh {O}',shell=True,capture_output=True,text=True).stdout)
for k in K: subprocess.run(['convert',k+'.png','-resize','360x509!','-colorspace','Gray','-colors','16','-define','png:compression-level=9',O+k+'.png'],check=True)
