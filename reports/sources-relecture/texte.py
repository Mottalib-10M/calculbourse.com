# Texte visible d'une page de dist (relecture naïve) : balises marquées h1/h2/h3/label/button/summary.
import sys, re
from html.parser import HTMLParser
class T(HTMLParser):
    def __init__(s):
        super().__init__(); s.skip = 0; s.out = []
    def handle_starttag(s, t, a):
        if t in ('script', 'style', 'svg', 'noscript', 'template'): s.skip += 1
        if t in ('h1', 'h2', 'h3', 'summary', 'label', 'button', 'th', 'li', 'p', 'tr', 'footer', 'header', 'nav', 'main', 'dt', 'details', 'table', 'a'):
            s.out.append(f"\n[{t}] " if t not in ('a',) else ' <a> ')
    def handle_endtag(s, t):
        if t in ('script', 'style', 'svg', 'noscript', 'template'): s.skip -= 1
    def handle_data(s, d):
        if not s.skip and d.strip(): s.out.append(re.sub(r'\s+', ' ', d))
p = T(); p.feed(open(sys.argv[1], encoding='utf-8').read())
print(re.sub(r'\n(\[\w+\] \s*)+\n', '\n', ''.join(p.out)))
