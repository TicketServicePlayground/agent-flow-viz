"""python3 render.py page.html out.mp4 [seconds] [w] [h]: canvas page with render(t) -> H.264, 30 fps. Four browsers share the frames."""
import base64,os,subprocess,sys,tempfile
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
src,out=sys.argv[1:3]; sec=float((sys.argv+[0]*3)[3] or 15); N=int(sec*30); d=tempfile.mkdtemp(); K=4
def part(k):
    with sync_playwright() as p:
        b=p.chromium.launch(channel="chrome"); pg=b.new_page(); pg.goto("file://"+os.path.abspath(src)+"#r"); pg.wait_for_timeout(300)
        for i in range(k,N,K):
            s=pg.evaluate("t=>{render(t);return c.toDataURL('image/jpeg',.95)}",i/30); open(f"{d}/{i:05}.jpg","wb").write(base64.b64decode(s.split(",")[1]))
        b.close()
with ThreadPoolExecutor(K) as x: list(x.map(part,range(K)))
subprocess.run(["ffmpeg","-v","error","-y","-framerate","30","-i",d+"/%05d.jpg","-c:v","libx264","-crf","17","-pix_fmt","yuv420p","-movflags","+faststart",out],check=True); print(out,N)
