import sys, zipfile, io, os, xml.dom.minidom
import ezdxf, trimesh
from ezdxf import recover
zpath, outdir = sys.argv[1], sys.argv[2]
os.makedirs(outdir, exist_ok=True)
z = zipfile.ZipFile(zpath)
assert z.testzip() is None, 'zip CRC failure'
print('zip ok:', len(z.namelist()), 'entries')
z.extractall(outdir)

# DXF
doc = ezdxf.readfile(os.path.join(outdir, 'test-room.dxf'))
auditor = doc.audit()
msp = doc.modelspace()
kinds = {}
for e in msp: kinds[e.dxftype()] = kinds.get(e.dxftype(), 0) + 1
print('dxf entities:', kinds, '| audit errors:', len(auditor.errors), '| fixes:', len(auditor.fixes))
assert not auditor.errors
faces = [e for e in msp if e.dxftype() == '3DFACE']
zs = [v.z for f in faces for v in f.wcs_vertices()]
print('dxf z range:', round(min(zs), 3), round(max(zs), 3), '(floor 0, ceiling 2.6 expected)')
assert abs(min(zs)) < 1e-6 and abs(max(zs) - 2.6) < 1e-3
xs = [v.x for f in faces for v in f.wcs_vertices()]; ys = [v.y for f in faces for v in f.wcs_vertices()]
print('dxf footprint size: %.3f x %.3f' % (max(xs) - min(xs), max(ys) - min(ys)), '(5.0 x 3.6 expected)')
assert abs((max(xs) - min(xs)) - 5.0) < 1e-3 and abs((max(ys) - min(ys)) - 3.6) < 1e-3
poly = [e for e in msp if e.dxftype() == 'POLYLINE'][0]
print('footprint closed:', poly.is_closed, 'vertices:', len(list(poly.vertices)))
texts = sorted(e.dxf.text for e in msp if e.dxftype() == 'TEXT')
print('wall letters:', texts)

# GLB
scene = trimesh.load(os.path.join(outdir, 'test-room.glb'), force='scene')
print('glb geometry:', len(scene.geometry), 'meshes; bounds:', scene.bounds.round(3).tolist())
b = scene.bounds
assert abs((b[1][0]-b[0][0]) - 5.0) < 1e-3 and abs((b[1][1]-b[0][1]) - 2.6) < 1e-3 and abs((b[1][2]-b[0][2]) - 3.6) < 1e-3, 'glb dims'
assert abs(b[0][1]) < 1e-6, 'floor at y=0'
for name, g in scene.geometry.items():
    vis = g.visual
    tex = getattr(getattr(vis, 'material', None), 'baseColorTexture', None)
    print('  ', name, 'faces', len(g.faces), 'uv', None if vis.uv is None else vis.uv.shape, 'tex', None if tex is None else tex.size)

# OBJ
obj = trimesh.load(os.path.join(outdir, 'test-room.obj'), force='scene')
print('obj geometry:', len(obj.geometry), '| bounds extent:', (obj.bounds[1]-obj.bounds[0]).round(3).tolist())

# SVG
dom = xml.dom.minidom.parse(os.path.join(outdir, 'test-room-plan.svg'))
print('svg ok:', dom.documentElement.tagName, dom.documentElement.getAttribute('viewBox'))
print('ALL FORMAT CHECKS PASSED')
