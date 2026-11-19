"""Dependency-free source contracts. Run from the website root."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import re,json,math
class Page(HTMLParser):
 def __init__(self,path):
  super().__init__(convert_charrefs=True);self.path=path;self.tags=[];self.text=[];self.json=[];self.capture=False;self.chunk='';self.feed(path.read_text())
 def handle_starttag(self,tag,attrs):
  a=dict(attrs);self.tags.append((tag,a));
  if tag=='script' and a.get('type')=='application/ld+json':self.capture=True;self.chunk=''
 def handle_endtag(self,tag):
  if tag=='script' and self.capture:self.json.append(json.loads(self.chunk));self.capture=False
 def handle_data(self,data):
  if self.capture:self.chunk+=data
  else:self.text.append(data)
paths=[Path(p) for p in ['index.html','404.html','contact/index.html','privacy/index.html','about/index.html','how-it-works/index.html','blog/index.html','services/index.html','blog/missed-calls-are-a-process-problem/index.html','blog/ai-with-a-person-in-charge/index.html','blog/the-free-look/index.html']]
pages={p:Page(p) for p in paths};fail=[];checks=0
def check(ok,msg):
 global checks
 checks+=1
 if not ok:fail.append(msg)
for p,page in pages.items():
 raw=p.read_text();ids=[a['id'] for t,a in page.tags if 'id' in a];meta={a.get('name',a.get('property')):a.get('content') for t,a in page.tags if t=='meta'}
 title=re.search(r'<title>(.*?)</title>',raw,re.S).group(1)
 check(meta.get('og:title')==title and meta.get('twitter:title')==title,f'{p}: title agreement')
 check(bool(meta.get('description')),f'{p}: description')
 check(raw.count('<h1')==1,f'{p}: one main heading')
 check(len(ids)==len(set(ids)),f'{p}: duplicate ids')
 check('clockout815@gmail.com' not in raw and 'hello@clockout.us' not in raw,f'{p}: public address')
 check('Animate cube' not in raw and 'Animate the Clockout' not in raw,f'{p}: animation control')
 check('translateY(115%)' not in raw,f'{p}: no-js headings')
 for tag,a in page.tags:
  if a.get('href','').startswith('tel:'):check(a['href']=='tel:+16087131651',f'{p}: phone')
  if tag=='form':check('data-newsletter' in a,f'{p}: unhandled form')
  link=a.get('href') if tag in ['a','link'] else a.get('src') if tag in ['script','img'] else None
  if not link:continue
  u=urlsplit(link)
  if u.scheme or u.netloc:continue
  if not u.path:target=p
  else:
   target=Path(unquote(u.path.lstrip('/'))) if u.path.startswith('/') else p.parent/unquote(u.path)
   if target.is_dir():target=target/'index.html'
   elif not target.suffix:target=target/'index.html'
  check(target.exists(),f'{p}: missing {link}')
  if u.fragment and target in pages:
   targetids={a.get('id') for t,a in pages[target].tags}
   check(u.fragment in targetids,f'{p}: missing fragment {link}')
 if p.parent.parent==Path('blog'):
  check('id="newsletter"' not in raw,f'{p}: standalone newsletter removed')
  ld=next((x for x in page.json if x.get('@type')=='BlogPosting'),{})
  check(ld.get('author',{}).get('@type')=='Person',f'{p}: Person author')
  from datetime import datetime
  date=ld.get('datePublished','')
  visible=' '.join(page.text)
  check(bool(date) and datetime.fromisoformat(date).strftime('%B %-d, %Y') in visible,f'{p}: article date')
  check('class="article-closer"' in raw,f'{p}: closer')
  check('2 min read' in visible,f'{p}: static reading time')
check('"rewrites"' not in Path('vercel.json').read_text(),'404: no catchall rewrite')
for alias in ['how','layers','agents','traces']:
 check(f'id="{alias}"' in Path('services/index.html').read_text(),f'services alias {alias}')
check(Path('blog/index.html').read_text().count('data-newsletter=')==2,'blog and footer newsletters')
if fail:
 print('\n'.join(fail));raise SystemExit(f'{len(fail)} failures / {checks} checks')
print(f'{checks} static checks passed across {len(pages)} routes')
