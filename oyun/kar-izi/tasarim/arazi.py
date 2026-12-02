"""Bake adaptive cross-sections into the browser's racing and rendering mesh."""
from math import sin, cos, tanh, exp, pi
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TARGET = 200_000
TRACKS = 20


def clamp(x):
    return min(1, max(0, x))


def profile(track, z):
    region, index = divmod(track, 5)
    phase = track * 1.71
    amp = 6 + region * 1.5 + index * .8
    center = amp * sin(z / (76 - region * 5) + phase) + .43 * amp * sin(z / 34 + phase * 2)
    grade = .126 + region * .022 + index * .007
    drop = grade*z + 1.22*(sin(z/48+phase)-sin(phase)) + .64*(cos(z/27+phase)-cos(phase))
    width = 14.1 - .6*region -.32*index + 1.25*sin(z/74+phase)
    return center, drop, width


def snow(track, z, x, width):
    region, index = divmod(track, 5)
    phase = track * 1.71
    edge = clamp((abs(x)-width+.8)/9)
    wave = sin(z/17 + x/6 + phase) * cos(z/44 - x/7)
    bank = sin(z/53 + phase)*.034 + .012*cos(z/21-phase)
    berm = max(0, abs(x)-width)
    height = x*bank + .16*wave + edge*(berm*(.10+.057*sin(z/34+x/17))+1.7*sin(z/25+x/11+phase)) + .038*cos(z/5+x/3)
    ice = clamp((wave + .51* sin(x/5 - z/29 + .7*phase) - (.38 if region==1 else .76))*1.8) * (1-.62*edge)
    powder = clamp(.07 + edge*.8 + .13*sin(z/9 + x/7) + .09*cos(x/5-phase))
    if region==2: powder=clamp(powder+.11*clamp(wave))
    light = clamp(.54 + .17*sin(z/29 + x/10 + phase) + .13*cos(x/7 - z/33) + .06*wave - edge*.13)
    packed = round(light*255) | (round(ice*255)<<8) | (round(powder*255)<<16)
    return round(height*100), packed


def station_plan():
    plan = []
    for track in range(TRACKS):
        region, index = divmod(track, 5)
        length = 780 + region*135 + index*108
        count = round(length/3.2) + 1
        for j in range(count):
            z = length * j/(count-1)
            c, d, width = profile(track,z)
            # Add lateral samples first where the interpolated surface has most curvature.
            curvature = 0
            for x in range(-52,53,8):
                a=snow(track,z,x-2,width)
                b=snow(track,z,x,width)
                e=snow(track,z,x+2,width)
                curvature += abs(a[0]+e[0]-2*b[0])
                curvature += .025*abs(((a[1]>>8)&255)+((e[1]>>8)&255)-2*((b[1]>>8)&255))
            plan.append([track,z,c,d,width,curvature,0])
    return plan


def main():
    directory = ROOT / "pistler"
    directory.mkdir(exist_ok=True)
    # Budget source, authoring tools and executable mesh together. Tests are separate.
    authored = [*ROOT.glob("*.js"), *ROOT.glob("*.css"), *ROOT.glob("*.html"), *Path(__file__).parent.glob("*.py")]
    lines = sum(len(p.read_bytes().splitlines()) for p in authored)
    plan = station_plan()
    vertex_budget = TARGET - lines - 2*TRACKS - len(plan)
    per_row, extra = divmod(vertex_budget,len(plan))
    if per_row < 16:
        raise ValueError("Insufficient mesh resolution")
    dense = set(sorted(range(len(plan)),key=lambda i: -plan[i][5])[:extra])
    for i,row in enumerate(plan):
        row[6] = per_row + (i in dense)
    for track in range(TRACKS):
        with (directory / f"pist-{track+1:02}.js").open("w", encoding="utf-8",newline="\n") as out:
            out.write(f"KarAtlas.add({track}, (row, vertex) => {{\n")
            for number,z,center,drop,width,_,count in plan:
                if number != track:
                    continue
                out.write(f"  row({round(center*100)}, {round(drop*100)}, {round(width*100)}, {count});\n")
                for k in range(count):
                    h, material = snow(track,z,-64+128*k/(count-1),width)
                    out.write(f"  vertex({h}, {material});\n")
            out.write("});\n")
    print(f"{lines} authored lines, {len(plan)} stations, {vertex_budget} vertices, {TARGET} total")


if __name__ == "__main__":
    main()
