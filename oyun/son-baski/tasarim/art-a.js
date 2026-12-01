// Music and coast plates for the Son Baskı hand press. Coordinates are in artboard units.
const PrintArtA = (() => {
  const turn = Math.PI * 2;
  function fill(c, path) {
    c.fill(new Path2D(path));
  }
  function stroke(c, path, width = 2) {
    c.save();
    c.lineWidth = width;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.stroke(new Path2D(path));
    c.restore();
  }
  function oval(c, x, y, rx, ry = rx, rotation = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rotation, 0, turn);
    c.fill();
  }
  function ring(c, x, y, rx, ry, width, rotation = 0) {
    c.save();
    c.lineWidth = width;
    c.beginPath();
    c.ellipse(x, y, rx, ry, rotation, 0, turn);
    c.stroke();
    c.restore();
  }
  function erase(c, drawer) {
    c.save();
    c.globalCompositeOperation = 'destination-out';
    drawer();
    c.restore();
  }
  function clip(c, path, drawer) {
    c.save();
    c.clip(new Path2D(path));
    drawer();
    c.restore();
  }
  function strokes(c, lines, width = 2) {
    for (const s of lines) stroke(c, s, width);
  }
  function hatch(c, shape, step, rise, width = 1.5, lo = -220, hi = 680) {
    clip(c, shape, () => {
      c.save();
      c.lineWidth = width;
      c.beginPath();
      for (let x = lo; x <= hi; x += step) {
        c.moveTo(x, 0);
        c.lineTo(x + rise, 420);
      }
      c.stroke();
      c.restore();
    });
  }
  function star(c, x, y, radius) {
    c.save();
    c.translate(x, y);
    c.scale(radius, radius);
    fill(c, 'M0 -1 L.17 -.2 L1 0 L.18 .17 L0 1 L-.17 .19 L-1 0 L-.19 -.18Z');
    c.restore();
  }
  function scratchArc(c, x, y, rx, ry, a, b, width = 1) {
    c.save();
    c.lineWidth = width;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, a, b);
    c.stroke();
    c.restore();
  }

  function jazz(c, ink) {
    // The bent reed, brass bow, bell flare, pad cups and cam rods are separate marks.
    const body =
      'M123 76 Q147 69 169 70 C191 72 200 84 204 108 L212 147 L245 252 Q253 275 265 272 Q283 266 274 239 L254 192 Q245 175 232 162 Q255 166 276 157 Q293 151 306 136 Q302 156 304 174 Q305 189 317 221 C340 280 320 324 280 333 C250 340 223 322 209 289 L166 131 Q158 104 156 98 Q151 88 130 89 L112 91Z';
    if (ink === 0) {
      oval(c, 192, 197, 169, 164, -0.14);
      erase(c, () => {
        fill(c, 'M0 284 L154 237 L190 421 L0 421Z');
        strokes(
          c,
          [
            'M26 144 L57 135',
            'M24 153 L57 144',
            'M249 57 L294 39',
            'M258 63 L305 46',
            'M260 70 L316 51',
          ],
          2.6,
        );
        hatch(c, 'M38 248 Q91 344 187 352 L235 348 L67 385Z', 6, 138, 2);
      });
      fill(c, 'M40 336 L123 307 L133 324 L52 353Z');
      fill(c, 'M61 365 L158 333 L163 340 L72 372Z');
    } else if (ink === 1) {
      fill(c, body);
      fill(c, 'M92 76 L123 69 L145 70 L137 83 L110 91 L89 88Z');
      oval(c, 269, 151, 44, 11, -0.33);
      erase(c, () => {
        stroke(c, 'M201 166 L230 267 Q238 291 252 302', 3);
        stroke(c, 'M282 193 Q291 216 300 243', 4);
        stroke(c, 'M287 201 L297 226', 1.5);
        stroke(c, 'M174 100 L180 126', 3.2);
        for (let j = 0; j < 5; j++)
          stroke(c, 'M' + (244 + j * 6) + ' ' + (157 - j * 1.2) + 'l14 -4', 1.7);
      });
      fill(c, 'M38 231 L88 211 L77 222 L98 217 L48 241 L60 230Z');
      fill(c, 'M319 98 L350 58 L340 83 L360 68 L322 111 L333 88Z');
      oval(c, 364, 138, 8, 5, -0.28);
      stroke(c, 'M371 136 L367 109 L379 107', 2.7);
    } else {
      fill(c, 'M87 85 L97 78 L133 71 L129 81 L104 87 L91 90Z');
      fill(
        c,
        'M204 174 L239 284 Q251 308 266 309 Q297 313 309 286 Q313 278 314 264 C311 300 301 319 278 325 Q242 334 222 296Z',
      );
      oval(c, 269, 151, 39, 5.2, -0.32);
      stroke(c, 'M236 165 Q269 167 303 141', 2);
      stroke(c, 'M174 107 L201 201 L227 279', 2.9);
      stroke(c, 'M180 102 L208 200 L232 270', 1.6);
      for (let j = 0; j < 7; j++) {
        const x = 180 + j * 6.4,
          y = 131 + j * 19;
        stroke(c, 'M' + (x - 8) + ' ' + (y + 3) + 'l17 -5', 2.6);
        oval(c, x - 9, y + 3, 5.3, 4.2, -0.28);
        oval(c, x + 8, y - 2, 2.4);
      }
      stroke(c, 'M169 133 L163 143 L192 240 L199 244', 3);
      for (let j = 0; j < 4; j++)
        stroke(c, 'M' + (281 + j * 5) + ' ' + (307 - j * 3.2) + 'l7 -9', 1.2);
      for (const [x, y, r] of [
        [69, 109, 8],
        [319, 55, 5],
        [346, 187, 6],
        [73, 282, 4],
      ])
        star(c, x, y, r);
      fill(c, 'M58 173 l12 -22 l4 4 l-7 11 l8 -3 l-13 22 l3 -14Z');
    }
  }

  function record(c, ink) {
    const deck =
      'M45 102 L320 45 Q327 44 330 52 L392 304 Q394 312 385 315 L104 380 Q94 382 91 372 L36 112 Q34 105 45 102Z';
    if (ink === 0) {
      fill(c, deck);
      erase(c, () => {
        stroke(c, 'M54 116 L311 62 L368 292', 4);
        stroke(c, 'M110 358 L270 321', 2);
        for (let j = 0; j < 5; j++)
          stroke(c, 'M' + (285 + j * 11) + ' ' + (319 - j * 2.5) + 'l5 18', 4.5);
      });
      fill(c, 'M21 274 L49 267 L53 277 L22 287Z M25 292 L55 283 L57 292 L28 301Z');
    } else if (ink === 1) {
      oval(c, 177, 204, 113, 108, -0.25);
      erase(c, () => {
        for (const [j, r] of [101, 95, 82, 76, 69, 52].entries()) {
          scratchArc(
            c,
            177,
            204,
            r,
            r * 0.96,
            2.72 + j * 0.055,
            4.74 - j * 0.09,
            j === 2 ? 3.5 : 1.3,
          );
          scratchArc(c, 177, 204, r, r * 0.96, -0.35 + j * 0.04, 1.48 - j * 0.07, 1.4);
        }
        oval(c, 177, 204, 33, 32, -0.25);
      });
      fill(c, 'M117 331 l75 -17 l3 10 l-76 17Z');
      oval(c, 300, 99, 19, 18);
      oval(c, 343, 278, 13);
    } else {
      for (const r of [110, 107, 58])
        scratchArc(c, 177, 204, r, r * 0.96, -1.65, 1.46, r === 110 ? 2.7 : 1.3);
      oval(c, 177, 204, 20, 19);
      erase(c, () => {
        oval(c, 177, 204, 4.1);
        stroke(c, 'M165 197 l17 -4', 1.6);
      });
      fill(
        c,
        'M289 95 L306 86 L314 101 L307 112 L301 115 L319 194 Q321 203 310 215 L257 271 L248 266 L299 204 Q306 199 304 194 L285 109Z',
      );
      fill(c, 'M247 260 L262 272 L238 294 L226 283Z');
      stroke(c, 'M226 283 L219 290', 2.4);
      stroke(c, 'M292 109 L310 196 Q312 201 306 209 L259 260', 1.8);
      oval(c, 300, 99, 8);
      erase(c, () => {
        oval(c, 300, 99, 3);
        stroke(c, 'M235 280 l8 -9', 1.6);
      });
      for (const [x, y] of [
        [55, 122],
        [105, 355],
        [314, 61],
        [372, 295],
      ]) {
        oval(c, x, y, 3.4);
        erase(c, () => stroke(c, 'M' + (x - 1.7) + ' ' + (y + 1.2) + 'l4 -2.4', 0.9));
      }
      for (let j = 0; j < 7; j++)
        stroke(c, 'M' + (119 + j * 11) + ' ' + (345 - j * 2.5) + 'l2 5', 1.5);
      for (let j = 0; j < 4; j++)
        stroke(c, 'M' + (228 + j * 10) + ' ' + (70 - j * 2) + 'q-15 -9 -24 -31', 2.2);
    }
  }

  function bassInstrument(c, x, y, s, r, detail) {
    const body =
      'M-9 -29 Q-32 -62 -47 -46 C-65 -31 -40 -18 -42 -4 C-43 8 -64 10 -59 36 Q-56 60 -26 65 Q6 76 29 63 C56 52 57 33 45 19 C35 8 20 9 21 -2 C20 -16 39 -19 32 -34 Q24 -51 3 -42 L-3 -36Z';
    c.save();
    c.translate(x, y);
    c.rotate(r);
    c.scale(s, s);
    if (!detail) {
      fill(c, body);
      fill(c, 'M-10 -27 L-2 -129 Q0 -143 7 -144 L11 -140 L10 -128 L2 -25Z');
      oval(c, 6, -141, 6, 9, -0.25);
      stroke(c, 'M-7 63 L-9 83', 3);
      for (let j = 0; j < 3; j++) {
        stroke(c, 'M0 ' + (-135 + j * 5) + 'l13 2', 1.5);
        oval(c, 13, -133 + j * 5, 2, 1.7);
      }
      erase(c, () => {
        stroke(c, 'M-49 31 Q-50 51 -29 56', 2.6);
        stroke(c, 'M22 -32 Q28 -25 18 -16', 1.5);
      });
    } else {
      fill(c, 'M-7 -108 L3 -107 L-4 4 L-14 4Z M-15 32 L4 34 L-7 62 L-14 58Z');
      stroke(c, 'M-21 23 L8 27', 3);
      for (let j = 0; j < 4; j++)
        stroke(c, 'M' + (-0.7 + j * 1.5) + ' -127 L' + (-13 + j * 2.7) + ' 38', 0.9);
      stroke(
        c,
        'M-29 3 Q-37 -5 -38 3 Q-38 7 -32 6 Q-30 8 -34 17 Q-40 23 -35 26 Q-32 28 -30 24',
        2.6,
      );
      stroke(c, 'M14 4 Q17 -2 21 2 Q24 7 17 9 Q15 11 16 20 Q18 28 12 27 Q9 26 10 23', 2.6);
    }
    c.restore();
  }
  function bass(c, ink) {
    if (ink === 0) {
      fill(c, 'M29 46 L351 29 L389 93 L271 190 L52 233Z');
      erase(c, () => {
        for (let j = 0; j < 8; j++) stroke(c, 'M' + (63 + j * 15) + ' 42 l-24 50', 2.8);
      });
      bassInstrument(c, 98, 257, 0.89, -0.26, false);
      bassInstrument(c, 310, 256, 1.01, 0.19, false);
    } else if (ink === 1) {
      bassInstrument(c, 160, 287, 1.14, -0.13, false);
      bassInstrument(c, 257, 260, 1.27, 0.11, false);
      stroke(c, 'M69 350 L319 176', 4.3);
      stroke(c, 'M71 356 L322 182', 1);
      fill(c, 'M61 349 l19 -13 l5 7 l-19 15Z');
    } else {
      bassInstrument(c, 98, 257, 0.89, -0.26, true);
      bassInstrument(c, 310, 256, 1.01, 0.19, true);
      bassInstrument(c, 160, 287, 1.14, -0.13, true);
      bassInstrument(c, 257, 260, 1.27, 0.11, true);
      fill(c, 'M188 72 L212 48 L194 76 L214 66 L180 100 L194 75Z');
      for (let j = 0; j < 4; j++) stroke(c, 'M' + (77 + j * 15) + ' 369 l66 -7', 1.2);
      for (const [x, y, r] of [
        [60, 131, 5],
        [340, 124, 5],
        [203, 138, 3],
      ])
        star(c, x, y, r);
    }
  }

  function percussion(c, ink) {
    const shell = 'M93 215 Q167 258 278 201 L300 296 C240 349 136 355 112 320Z';
    if (ink === 0) {
      oval(c, 217, 200, 158, 158);
      erase(c, () => {
        for (let j = 0; j < 12; j++)
          stroke(c, 'M' + (37 + j * 9) + ' ' + (268 + j * 3) + 'l-14 35', 3);
        fill(c, 'M304 40 L350 74 L265 169Z');
      });
      fill(c, 'M28 155 L100 171 L92 180 L29 164Z M26 176 L79 186 L75 192 L25 182Z');
    } else if (ink === 1) {
      fill(c, shell);
      oval(c, 184, 204, 94, 35, -0.11);
      oval(c, 299, 115, 66, 12, -0.16);
      fill(c, 'M290 111 Q294 91 302 105 L308 114Z');
      erase(c, () => {
        stroke(c, 'M95 212 Q171 246 276 201', 3.7);
        stroke(c, 'M113 309 Q181 348 296 289', 2.6);
        for (let j = 0; j < 6; j++)
          stroke(c, 'M' + (113 + j * 30) + ' ' + (233 + Math.sin(j * 0.7) * 5) + 'l9 68', 2.5);
      });
      fill(c, 'M68 78 L89 93 L189 182 Q195 188 190 191 Q187 193 184 190 L79 104Z');
    } else {
      stroke(c, 'M93 209 Q169 248 274 202', 6);
      stroke(c, 'M112 320 Q167 360 300 299', 5);
      for (let j = 0; j < 6; j++) {
        const x = 105 + j * 31,
          y = 221 + Math.sin(j * 0.72) * 11;
        stroke(c, 'M' + x + ' ' + y + 'l20 76 l10 -78', 2.5);
        oval(c, x, y, 3.7);
      }
      strokes(c, ['M300 100 L323 286 L336 340', 'M322 283 L287 346', 'M322 283 L357 321'], 3.4);
      fill(c, 'M85 133 L93 127 L208 188 Q212 188 213 192 Q213 196 209 196Z');
      scratchArc(c, 185, 201, 81, 25, 3.28, 5.65, 1.6);
      for (let j = 0; j < 5; j++)
        stroke(c, 'M' + (253 + j * 10) + ' ' + (119 - j * 1.1) + 'l18 -3.2', 1.3);
      for (let j = 0; j < 3; j++)
        stroke(c, 'M' + (286 + j * 11) + ' ' + (79 - j * 3) + 'l3 -17', 2);
      for (let j = 0; j < 5; j++)
        stroke(c, 'M' + (127 + j * 13) + ' ' + (350 + (j % 2) * 4) + 'l24 -2', 1.5);
    }
  }

  function ferry(c, ink) {
    const hull =
      'M40 247 Q118 251 191 240 L377 215 L365 232 Q348 260 299 275 L125 293 Q71 286 46 267Z';
    if (ink === 0) {
      oval(c, 290, 119, 78);
      erase(c, () => {
        for (let j = 0; j < 8; j++) stroke(c, 'M197 ' + (138 + j * 7) + 'l145 -9', 2 + j * 0.18);
      });
      fill(
        c,
        'M30 225 L74 215 L74 202 L83 202 L84 195 L90 202 L90 213 L99 215 L100 207 L111 207 L112 186 L115 181 L116 160 L119 180 L122 184 L123 210 L140 210 L142 201 L148 201 L150 211 L162 207 L162 197 L169 189 L174 197 L176 207 L180 207 L184 199 L191 199 L191 210 L210 204 L210 229 L30 239Z',
      );
      fill(
        c,
        'M29 317 Q112 300 175 311 T381 280 L374 301 Q302 324 223 324 L178 336 L99 334 L28 350Z',
      );
    } else if (ink === 1) {
      fill(c, hull);
      fill(
        c,
        'M69 246 L72 213 L124 209 L128 191 L176 189 L181 174 L254 166 L261 185 L313 179 L335 219Z',
      );
      fill(c, 'M166 186 L158 147 L169 145 L170 138 L184 136 L194 181Z');
      erase(c, () => {
        for (let j = 0; j < 9; j++) {
          const x = 89 + j * 23,
            y = 221 - j * 2.35;
          fill(c, 'M' + x + ' ' + y + 'l15 -1.5 l1 9 l-15 1.5Z');
        }
        for (let j = 0; j < 4; j++) {
          const x = 193 + j * 15,
            y = 178 - j * 1.3;
          fill(c, 'M' + x + ' ' + y + 'l9 -1 l2 8 l-10 1Z');
        }
        stroke(c, 'M63 259 Q131 268 242 247 L353 230', 2.4);
      });
      for (let j = 0; j < 4; j++)
        stroke(
          c,
          'M' + (44 + j * 26) + ' ' + (350 + j * 4) + 'q44 -9 87 -7t113 -12',
          j === 1 ? 3 : 1.5,
        );
    } else {
      fill(c, 'M45 258 Q118 277 199 257 L367 229 Q342 260 294 271 L128 288 Q71 282 45 258Z');
      erase(c, () => {
        for (let j = 0; j < 11; j++) oval(c, 107 + j * 17, 271 - Math.max(0, j - 1) * 1.8, 2.4);
      });
      stroke(c, 'M70 214 L312 185', 3.2);
      stroke(c, 'M125 192 L252 176', 2.1);
      strokes(
        c,
        [
          'M120 210 L124 152 L128 205',
          'M123 155 L196 186',
          'M125 160 L75 214',
          'M282 186 L275 138',
          'M275 138 L316 180',
        ],
        1.7,
      );
      fill(c, 'M124 151 L145 156 L125 161Z M271 140 L252 146 L274 150Z');
      fill(c, 'M157 147 L183 138 L187 147 L161 154Z');
      fill(
        c,
        'M165 132 Q154 126 140 128 Q127 125 127 119 Q111 119 102 108 Q92 106 82 99 Q101 104 111 102 Q129 104 136 112 Q157 109 158 119 Q174 120 174 130Z',
      );
      for (const [x, y, s] of [
        [53, 119, 1],
        [77, 89, 0.65],
        [218, 75, 0.7],
      ])
        stroke(
          c,
          'M' +
            x +
            ' ' +
            y +
            'q' +
            6 * s +
            ' ' +
            -5 * s +
            ' ' +
            13 * s +
            ' ' +
            1 * s +
            'q' +
            5 * s +
            ' ' +
            -8 * s +
            ' ' +
            13 * s +
            ' ' +
            -8 * s,
          2.2,
        );
      for (let j = 0; j < 4; j++)
        stroke(c, 'M' + (221 + j * 23) + ' ' + (299 + j * 5) + 'l46 -6', 1.6);
    }
  }

  function lighthouse(c, ink) {
    const tower = 'M194 323 L214 155 L252 155 L279 317Z';
    if (ink === 0) {
      fill(c, 'M34 91 L220 136 L30 203Z M256 135 L390 72 L390 181Z');
      oval(c, 117, 108, 50);
      erase(c, () => {
        for (let j = 0; j < 6; j++) stroke(c, 'M46 ' + (121 + j * 7) + 'l139 -8', 1.8);
      });
      fill(c, 'M23 315 Q103 280 184 212 Q148 267 122 288 Q176 270 201 262 L184 312 L25 351Z');
      for (let j = 0; j < 5; j++)
        stroke(c, 'M' + (283 + j * 7) + ' ' + (272 + j * 13) + 'l76 -20', 4);
    } else if (ink === 1) {
      fill(c, tower);
      fill(c, 'M205 155 L205 120 L252 118 L256 157Z M201 116 L226 92 L234 88 L259 116Z');
      fill(
        c,
        'M21 359 L84 328 L127 320 L155 301 L194 299 L214 283 L253 293 L280 283 L317 299 L344 296 L397 322 L397 365 L22 390Z',
      );
      erase(c, () => {
        fill(c, 'M202 235 L267 208 L269 227 L201 257Z M207 194 L258 173 L261 187 L206 211Z');
        for (let j = 0; j < 10; j++)
          stroke(c, 'M' + (132 + j * 16) + ' ' + (337 + Math.sin(j) * 8) + 'l19 -9', 2.8);
      });
    } else {
      fill(
        c,
        'M231 90 L254 106 L262 119 L201 119 L203 113 L232 112Z M248 124 L254 124 L256 149 L250 150Z',
      );
      fill(c, 'M247 156 L253 155 L277 312 L259 309Z');
      stroke(c, 'M201 153 L261 153', 5);
      stroke(c, 'M199 161 L263 161', 3);
      strokes(
        c,
        ['M209 123 L210 148', 'M222 123 L222 149', 'M237 123 L237 149', 'M231 93 L230 75'],
        2.3,
      );
      fill(
        c,
        'M222 292 L222 273 Q229 263 236 271 L239 290Z M227 230 L227 217 Q231 214 234 217 L235 228Z M227 187 L227 181 L232 180 L232 186Z',
      );
      fill(
        c,
        'M55 364 L111 340 L161 332 L130 350 L181 338 L209 339 L161 359 L87 376Z M252 327 L290 307 L320 313 L306 321 L335 318 L353 327 L303 340Z',
      );
      for (const [x, y, r] of [
        [70, 64, 5],
        [164, 69, 3.5],
        [304, 74, 4.2],
      ])
        star(c, x, y, r);
      for (let j = 0; j < 4; j++)
        stroke(c, 'M' + (35 + j * 16) + ' ' + (283 - j * 8) + 'q26 4 45 -3', 2.2);
    }
  }

  function regatta(c, ink) {
    const jib = 'M209 66 L193 266 L71 285 Q146 191 209 66Z';
    const main = 'M219 70 Q239 148 306 232 L210 261Z';
    if (ink === 0) {
      oval(c, 267, 112, 64);
      erase(c, () => {
        for (let j = 0; j < 6; j++) stroke(c, 'M197 ' + (124 + j * 7) + 'l149 -16', 2.4);
      });
      fill(
        c,
        'M23 319 Q104 288 173 308 Q222 325 274 294 Q316 269 392 259 L395 283 Q331 294 290 315 Q233 345 165 332 Q102 320 25 348Z',
      );
      fill(c, 'M296 208 L338 113 L330 202Z');
      fill(c, 'M23 201 L129 162 L109 177 L27 207Z M29 214 L116 192 L84 204Z');
    } else if (ink === 1) {
      fill(c, jib);
      fill(c, main);
      erase(c, () => {
        stroke(c, 'M194 112 Q154 206 102 266', 2.4);
        stroke(c, 'M119 245 Q148 239 197 218', 2);
        stroke(c, 'M164 174 Q177 169 202 158', 1.9);
        fill(c, 'M218 185 L273 164 L280 177 L216 204Z');
        fill(c, 'M215 222 L285 195 L293 205 L214 236Z');
      });
      fill(c, 'M44 319 Q64 304 89 303 Q65 311 46 326Z');
      fill(c, 'M333 200 L342 126 L368 191Z M288 212 L374 195 L361 209 L303 222Z');
      for (let j = 0; j < 4; j++)
        stroke(c, 'M' + (245 + j * 18) + ' ' + (347 - j * 8) + 'q35 -13 72 -15', 2.1);
    } else {
      fill(c, 'M57 292 Q149 285 216 265 L324 238 Q296 268 259 281 L131 309 L68 306Z');
      erase(c, () => {
        stroke(c, 'M78 297 Q169 291 273 260', 2);
      });
      strokes(
        c,
        ['M194 277 L213 59 L217 54', 'M214 63 L313 240', 'M212 69 L63 292', 'M207 260 L303 235'],
        2.7,
      );
      fill(c, 'M214 56 L254 52 L237 61 L215 65Z');
      stroke(c, 'M306 205 L337 111', 1.65);
      stroke(c, 'M336 110 L346 109 L339 114', 1.65);
      for (const [x, y, r] of [
        [185, 258, 4],
        [200, 254, 3.5],
      ]) {
        oval(c, x, y, r);
        fill(c, 'M' + (x - 1) + ' ' + (y + 5) + 'l10 10 l-17 4Z');
      }
      for (let j = 0; j < 6; j++)
        stroke(c, 'M' + (27 + j * 12) + ' ' + (337 + j * 4) + 'q29 -9 58 -8', 1.6);
      for (let j = 0; j < 3; j++)
        stroke(c, 'M' + (323 + j * 6) + ' ' + (81 - j * 10) + 'l42 -16', 1.7);
    }
  }

  function fish(c, x, y, s, angle, style) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(s, s);
    const body = 'M-45 -2 C-23 -22 19 -25 50 -2 C28 15 -7 24 -46 3 L-69 20 L-65 -3 L-70 -18Z';
    if (style === 0) {
      fill(c, body);
      fill(c, 'M-16 -15 L-4 -28 L12 -19Z');
      erase(c, () => {
        stroke(c, 'M27 -12 Q17 -1 26 10', 2.3);
        oval(c, 35, -4, 3.2);
        stroke(c, 'M-54 1 L-64 11', 1.5);
      });
    } else if (style === 1) {
      fill(
        c,
        'M-47 1 Q-5 10 27 2 L49 -2 Q21 22 -16 13Z M-56 1 L-68 15 L-65 2Z M-12 12 L4 21 L12 13Z',
      );
      for (let i = 0; i < 4; i++) stroke(c, 'M' + (-23 + i * 9) + ' -11 q6 6 0 13', 1.5);
      oval(c, 35, -4, 1.7);
    } else {
      for (let j = 0; j < 4; j++) stroke(c, 'M' + (-30 + j * 11) + ' -5 l4 2 l-3 3', 1.3);
    }
    c.restore();
  }
  function current(c, ink) {
    const school = [
      [106, 146, 0.72, -0.28],
      [215, 99, 0.58, -0.19],
      [297, 134, 0.84, -0.15],
      [165, 205, 1.07, -0.21],
      [289, 221, 0.69, -0.27],
      [90, 260, 0.66, -0.12],
      [221, 287, 0.91, -0.22],
      [319, 295, 0.54, -0.23],
      [122, 328, 0.46, -0.19],
    ];
    if (ink === 0) {
      fill(
        c,
        'M26 141 C84 44 207 32 302 52 C207 49 154 68 103 107 C170 69 227 69 289 76 C168 83 100 126 40 209Z',
      );
      fill(c, 'M55 350 C162 394 301 331 393 239 L392 300 Q248 429 63 375Z');
      for (let j = 0; j < 11; j++) {
        const x = 43 + j * 17,
          y = 203 - 63 * Math.sin(j * 0.21);
        oval(c, x, y, 1.9 + (j % 2));
      }
      for (const n of [0, 2, 4, 8]) fish(c, ...school[n], 0);
    } else if (ink === 1) {
      for (const n of [1, 3, 5, 6, 7]) fish(c, ...school[n], 0);
      for (let j = 0; j < 6; j++)
        stroke(c, 'M' + (32 + j * 4) + ' ' + (248 + j * 9) + 'C88 259 106 235 151 230', 1.4);
      clip(c, 'M297 343 Q342 321 389 276 L389 311 Q357 344 300 364Z', () => {
        for (let j = 0; j < 9; j++) stroke(c, 'M271 ' + (355 + j * 4) + 'q70 -25 139 -89', 1.7);
      });
    } else {
      for (const entry of school) fish(c, ...entry, 1);
      for (const n of [2, 3, 6]) fish(c, ...school[n], 2);
      for (let j = 0; j < 3; j++)
        stroke(c, 'M' + (33 + j * 3) + ' ' + (123 + j * 6) + 'Q114 36 229 ' + (36 + j * 3), 1.5);
      for (let j = 0; j < 4; j++)
        stroke(c, 'M' + (148 + j * 8) + ' ' + (378 - j * 2) + 'q84 -1 142 -39', 1.5);
      for (const [x, y, r] of [
        [342, 202, 6],
        [354, 189, 3],
        [203, 158, 4],
        [78, 214, 3],
        [345, 250, 2.6],
      ])
        ring(c, x, y, r, r, 1.5);
    }
  }

  // Isolate each implementation so rotation, compositing and caps never leak to another plate.
  return [jazz, record, bass, percussion, ferry, lighthouse, regatta, current].map(
    (draw) => (ctx, plate) => {
      ctx.save();
      try {
        draw(ctx, plate);
      } finally {
        ctx.restore();
      }
    },
  );
})();
