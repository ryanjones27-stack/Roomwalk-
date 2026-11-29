"""Creates the odd-format photos the import test needs, from test/data/room2_2k.jpg:
a 4:1 strip, the same strip with Google panorama (GPano) metadata, a PNG, a small file, and a portrait photo that is not 360.

    python3 tools/make-test-fixtures.py
"""
from PIL import Image
import io, os, struct

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, '..', 'test', 'data')
OUT = os.path.join(DATA, 'imports')
os.makedirs(OUT, exist_ok=True)

src = Image.open(os.path.join(DATA, 'room2_2k.jpg')).convert('RGB')
W, H = src.size
strip = src.crop((0, H // 4, W, H * 3 // 4))                 # 2048 x 512: covers +-45 degrees of the sphere
strip.save(os.path.join(OUT, 'strip_4to1.jpg'), quality=92)
src.save(os.path.join(OUT, 'full.png'))
src.resize((W // 2, H // 2)).save(os.path.join(OUT, 'small_full.jpg'), quality=90)
Image.new('RGB', (1000, 1500), (90, 120, 160)).save(os.path.join(OUT, 'portrait.jpg'), quality=90)


def with_xmp(img, xmp):
    buf = io.BytesIO()
    img.save(buf, 'JPEG', quality=92)
    b = buf.getvalue()
    payload = b'http://ns.adobe.com/xap/1.0/\x00' + xmp.encode('utf-8')
    seg = b'\xff\xe1' + struct.pack('>H', len(payload) + 2) + payload
    return b[:2] + seg + b[2:]


xmp = ('<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">'
       '<rdf:Description rdf:about="" xmlns:GPano="http://ns.google.com/photos/1.0/panorama/" GPano:UsePanoramaViewer="True" GPano:ProjectionType="equirectangular" '
       'GPano:FullPanoWidthPixels="2048" GPano:FullPanoHeightPixels="1024" GPano:CroppedAreaImageWidthPixels="2048" GPano:CroppedAreaImageHeightPixels="512" '
       'GPano:CroppedAreaLeftPixels="0" GPano:CroppedAreaTopPixels="256"/></rdf:RDF></x:xmpmeta><?xpacket end="w"?>')
with open(os.path.join(OUT, 'gpano_cropped.jpg'), 'wb') as f:
    f.write(with_xmp(strip, xmp))
print('wrote', sorted(os.listdir(OUT)))
