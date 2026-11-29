import urllib.request,re
from pathlib import Path
url='https://fonts.googleapis.com/css?family=Montserrat:400,700|Kaushan+Script|Droid+Serif:400,700|Roboto+Slab:400,100,300,700&display=swap'
request=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 Chrome/120.0.0.0 Safari/537.36'})
css=urllib.request.urlopen(request).read().decode()
Path('public/fonts').mkdir(exist_ok=True)
for i,url in enumerate(dict.fromkeys(re.findall(r'url\((https://[^)]+)\)',css))):
 name='font-'+str(i)+'.'+url.split('.')[-1]
 Path('public/fonts/'+name).write_bytes(urllib.request.urlopen(url).read())
 css=css.replace(url,'/fonts/'+name)
Path('public/fonts/fonts.css').write_text(css,encoding='utf-8')
print('Fonts downloaded')
