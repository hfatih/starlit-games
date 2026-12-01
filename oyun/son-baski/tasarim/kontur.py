"""Convert ink masks to scalable executable Canvas paths. Coordinates are in paper units."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
import contourpy

src, dest = map(Path, sys.argv[1:3])
tolerance = float(sys.argv[3]) if len(sys.argv)>3 else .14
dest.mkdir(parents=True,exist_ok=True)

def simplify(points):
    # Ramer–Douglas–Peucker preserves edges and corners within the engraving tolerance.
    selected = {0, len(points)-1}
    stack = [(0,len(points)-1)]
    while stack:
        lo, hi = stack.pop()
        if hi-lo < 2:
            continue
        a, b = points[lo], points[hi]
        v = b-a
        inner = points[lo+1:hi]
        fractions = np.clip(np.sum((inner-a)*v,axis=1)/(v@v or 1.),0,1)
        diff = inner-(a+fractions[:,None]*v)
        square = np.sum(diff*diff,axis=1)
        best = int(square.argmax())
        if square[best] > tolerance*tolerance:
            ix = lo+best+1
            selected.add(ix)
            stack.extend([(lo,ix),(ix,hi)])
    return points[sorted(selected)]

def coord(n):
    return f'{n:.2f}'.rstrip('0').rstrip('.') if n else '0'

for chapter in range(6):
    lines = ['// Contours of the actual ink boundaries. Rendered with the even-odd fill rule.']
    for artwork in range(chapter*4,chapter*4+4):
        for layer in range(3):
            file=src/f'{artwork}-{layer}.png'
            alpha=np.pad(np.asarray(Image.open(file).convert('RGBA'))[:,:,3],1)
            contour=contourpy.contour_generator(z=alpha)
            lines.append(f'BaskiKaliplari[{artwork*3+layer}] = function() {{')
            lines.append('  const ink = new Path2D();')
            for loop in contour.lines(127.5):
                if len(loop)<5: continue
                points = simplify((loop-.5)/2)
                if len(points)<4: continue
                for i,(x,y) in enumerate(points[:-1]):
                    op='lineTo' if i else 'moveTo'
                    lines.append(f'  ink.{op}({coord(x)}, {coord(y)});')
                lines.append('  ink.closePath();')
            lines.extend(['  return ink;','};'])
    (dest/f'baski-{chapter+1}.js').write_text('\n'.join(lines)+'\n')
    print(chapter+1,len(lines),flush=True)
