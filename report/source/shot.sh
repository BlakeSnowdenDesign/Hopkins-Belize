# usage: shot.sh out id...
cd "$(dirname "$0")"; o=$1; shift; ids=$(printf "'%s'," "$@")
cat > ../sv4/t.html <<H
<body style="margin:0;background:#888;white-space:nowrap"><script>for(const id of[$ids]){const f=document.createElement('iframe');f.style='border:0;width:375px;height:1500px;vertical-align:top;margin-right:8px';f.src='index.html';f.onload=()=>setTimeout(()=>f.contentDocument.querySelector('#'+id).scrollIntoView(),1000);document.body.append(f)}</script>
H
rm -f $o; "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --allow-file-access-from-files --user-data-dir=$PWD/chrC --virtual-time-budget=9000 --window-size=$((383*$#)),1500 --screenshot=$PWD/$o "file://$PWD/../sv4/t.html" >/dev/null 2>&1 & Q=$!
for i in $(seq 40); do sleep 1; [ -s $o ] && break; done; sleep 1; kill $Q 2>/dev/null; rm ../sv4/t.html
