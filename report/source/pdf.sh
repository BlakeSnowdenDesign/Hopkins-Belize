cd "$(dirname "$0")"; ../v/bin/python -I build.py | tail -1; rm -f r.pdf
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --user-data-dir=$PWD/chrA --no-pdf-header-footer --allow-file-access-from-files --virtual-time-budget=4000 --print-to-pdf=$PWD/r.pdf "file://$PWD/report.html" >/dev/null 2>&1 & c=$!
for i in $(seq 40); do sleep 1; [ -s r.pdf ] && break; done; sleep 1; kill $c 2>/dev/null
../v/bin/python -I -c "
import pymupdf
d=pymupdf.open('r.pdf');print(len(d))
for i,p in enumerate(d,1): p.get_pixmap(dpi=110).save(f'q{i:02d}.png')"
