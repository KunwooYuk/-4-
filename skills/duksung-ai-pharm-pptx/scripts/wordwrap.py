"""Make Korean text wrap at word boundaries: set eaLnBrk="0" on every paragraph in slides/layouts."""
import re, shutil, sys, zipfile

src = sys.argv[1]
tmp = src + ".tmp"
with zipfile.ZipFile(src) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)
        if re.match(r"ppt/(slides|slideLayouts)/slide(Layout)?\d+\.xml$", item.filename):
            x = data.decode("utf-8")
            # existing pPr: add attribute
            x = re.sub(r"<a:pPr(?![^>]*eaLnBrk)", '<a:pPr eaLnBrk="0"', x)
            # paragraphs without pPr
            x = re.sub(r"<a:p>(?!<a:pPr)", '<a:p><a:pPr eaLnBrk="0"/>', x)
            x = x.replace('lang="en-US"', 'lang="ko-KR" altLang="en-US"')
            data = x.encode("utf-8")
        zout.writestr(item, data)
shutil.move(tmp, src)
print("patched", src)
