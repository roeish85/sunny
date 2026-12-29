import subprocess,sys
from playwright.sync_api import sync_playwright as P
O='/home/claude/sunny/site/tu-bishvat/print/';import os;os.makedirs(O,exist_ok=True)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
    g=b.new_page(viewport={'width':794,'height':1123},device_scale_factor=1);g.on('pageerror',lambda e:print('ERR',e))
    g.goto('file:///home/claude/sheets/sheet.html');g.wait_for_timeout(900);K=g.evaluate('Object.keys(PG)');print('mazes',g.evaluate('MZ'))
    g.pdf(path=O+'all.pdf',prefer_css_page_size=True,print_background=True)
    for i,k in enumerate(K): g.locator('.p').nth(i).screenshot(path=k+'.png')
    for k in K:
        h=b.new_page();h.goto('file:///home/claude/sheets/sheet.html#'+k);h.wait_for_timeout(400);h.pdf(path=O+k+'.pdf',prefer_css_page_size=True,print_background=True);h.close()
print(subprocess.run(f'pdfinfo {O}all.pdf | grep Pages; du -sh {O}',shell=True,capture_output=True,text=True).stdout)
subprocess.run(['montage']+[k+'.png' for k in K]+['-tile','4x','-geometry','500x+8+8','-background','#88a','all.jpg'])
