/* Şehir ve tabiat. Baskı kalıpları 420 birimlik bir çalışma alanında çizilir. */
const PrintArtB = (() => {
  const path = (s) => new Path2D(s);
  const shape = (c, s) => c.fill(path(s));
  function stroke(c, s, width = 2) {
    c.lineWidth = width;
    c.stroke(path(s));
  }
  function disk(c, x, y, rx, ry = rx, tilt = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, tilt, 0, 2 * Math.PI);
    c.fill();
  }
  function ring(c, x, y, radius, width) {
    c.lineWidth = width;
    c.beginPath();
    c.arc(x, y, radius, 0, 2 * Math.PI);
    c.stroke();
  }
  function cut(c, draw) {
    c.save();
    c.globalCompositeOperation = 'destination-out';
    draw();
    c.restore();
  }
  function clip(c, outline, draw) {
    c.save();
    c.clip(path(outline));
    draw();
    c.restore();
  }
  function lines(c, segments, width = 2) {
    c.beginPath();
    for (const [x, y, x2, y2] of segments) {
      c.moveTo(x, y);
      c.lineTo(x2, y2);
    }
    c.lineWidth = width;
    c.stroke();
  }
  function hatching(c, outline, spacing, angle, width, bend = 0) {
    clip(c, outline, () => {
      c.save();
      c.translate(210, 210);
      c.rotate(angle);
      c.beginPath();
      for (let i = -322; i <= 322; i += spacing) {
        c.moveTo(i, -325);
        c.quadraticCurveTo(i + bend, -36, i - bend, 325);
      }
      c.lineWidth = width;
      c.stroke();
      c.restore();
    });
  }
  const sheet = (draw) => (c, plate) => {
    c.save();
    c.beginPath();
    c.rect(14, 14, 392, 392);
    c.clip();
    c.lineJoin = 'round';
    c.lineCap = 'round';
    draw(c, plate);
    c.restore();
  };

  // The tram nose is seen from below. The three window rows share the
  // vanishing point of the side panel and the rails continue that perspective.
  const tram = sheet((c, plate) => {
    const flank = 'M50 167 L224 104 Q244 100 257 112 L265 292 62 323Z';
    const nose =
      'M225 113 Q280 100 329 130 Q342 136 346 152 L355 290 Q350 315 332 325 L252 336 231 310Z';
    if (plate === 0) {
      disk(c, 284, 140, 112);
      cut(c, () => {
        for (let i = 0; i < 10; i++)
          stroke(
            c,
            'M173 ' + (148 + i * 10) + ' Q259 ' + (150 + i * 10) + ' 393 ' + (141 + i * 10),
            1 + i * 0.32,
          );
      });
      shape(
        c,
        'M15 334 59 313 148 311 138 323 27 369 15 370ZM16 396 194 319 227 319 50 404 16 405ZM141 405 305 314 319 314 181 405Z',
      );
      hatching(c, 'M75 97 125 49 153 46 109 94Z', 7, 0.71, 2);
    } else if (plate === 1) {
      shape(c, flank);
      shape(c, nose);
      cut(c, () => {
        shape(c, 'M237 139 Q277 132 326 145 L331 149 333 217 242 226Z');
        for (let i = 0; i < 6; i++) {
          const x = 61 + i * 26,
            y = 167 - i * 9.3;
          shape(c, 'M' + x + ' ' + y + 'l17 -6 3 54 -17 5Z');
        }
        shape(c, 'M65 281 229 244 230 249 66 286ZM251 293 345 277 346 282 252 299Z');
        for (let i = 0; i < 9; i++) stroke(c, 'M67 ' + (291 + i * 2.1) + 'l50 -9', 0.8);
      });
      shape(c, 'M155 131 180 116 190 114 171 130ZM274 342 347 324 324 343 256 358Z');
      for (const [x, y] of [
        [259, 254],
        [323, 245],
      ])
        disk(c, x, y, 9, 12, -0.1);
    } else {
      shape(c, 'M43 165 Q113 131 227 100 Q283 91 338 123 L350 140 Q294 117 234 124 L50 184Z');
      shape(
        c,
        'M60 318 226 285 241 307 252 314 351 294 351 309 Q328 325 253 337 L231 332 221 311 67 339Z',
      );
      stroke(c, 'M249 221 241 148 Q279 134 328 148 L335 211Z', 5);
      stroke(c, 'M288 143 293 216', 4);
      shape(c, 'M249 150 268 145 249 171ZM300 145 324 149 326 167 303 186Z');
      for (let i = 0; i < 6; i++) {
        const x = 59 + i * 26,
          y = 174 - i * 9.2;
        stroke(c, 'M' + x + ' ' + y + 'l2 58 19 -5 -3 -60', 2.7);
      }
      stroke(c, 'M83 257 85 315M194 225 199 288', 3);
      for (const [x, y] of [
        [259, 254],
        [323, 245],
      ]) {
        ring(c, x, y, 10.8, 2.4);
        disk(c, x - 1, y + 3, 3.2);
      }
      for (const [x, y] of [
        [84, 337],
        [195, 314],
      ]) {
        disk(c, x, y, 11, 14, 0.2);
        cut(c, () => disk(c, x + 1, y - 1, 4, 7));
      }
      lines(
        c,
        [
          [19, 111, 404, 26],
          [175, 116, 222, 69],
          [222, 69, 235, 66],
          [211, 74, 252, 103],
          [15, 391, 162, 336],
          [181, 405, 302, 339],
        ],
        2.5,
      );
      for (let i = 0; i < 5; i++) stroke(c, 'M267 ' + (265 + i * 3.4) + 'l41 -7', 1);
    }
  });

  const bridge = sheet((c, plate) => {
    const water = 'M16 285 Q70 269 136 279 T258 271 404 256 L404 405 16 405Z';
    const tower =
      'M101 128 107 127 105 103 116 101 120 123 152 119 150 98 160 96 166 116 174 115 194 305 175 310 160 167 Q146 153 128 172 L142 321 122 327Z';
    if (plate === 0) {
      disk(c, 275, 136, 91);
      shape(c, water);
      cut(c, () => {
        for (let j = 0; j < 17; j++) {
          const y = 298 + j * 6.2;
          stroke(
            c,
            'M17 ' +
              y +
              ' Q67 ' +
              (y - 12) +
              ' 110 ' +
              (y - 4) +
              'T225 ' +
              (y - 8) +
              ' 337 ' +
              (y - 13) +
              ' 417 ' +
              (y - 14),
            j % 3 === 0 ? 2.4 : 1.25,
          );
        }
      });
      hatching(c, 'M16 243 Q56 215 77 225 T134 228 L134 247 16 272Z', 5, -0.48, 1.25);
    } else if (plate === 1) {
      shape(
        c,
        'M16 269 Q81 239 127 248 T234 224 Q272 212 315 211 Q352 198 404 203 L404 250 Q319 250 263 269 T128 281 Q65 271 16 295Z',
      );
      shape(c, tower);
      shape(
        c,
        'M308 136 314 135 313 125 320 124 322 133 336 131 335 121 342 120 345 131 350 131 361 228 352 230 344 153 326 156 334 236 323 239Z',
      );
      cut(c, () => {
        hatching(c, tower, 6, 0.67, 1.3);
        shape(c, 'M109 138 162 131 164 138 110 145Z');
      });
      for (let j = 0; j < 3; j++) stroke(c, 'M260 ' + (330 + j * 7) + 'q22 -4 34 -3t22 -3', 2);
    } else {
      shape(c, 'M14 284 404 199 405 207 16 304Z');
      stroke(c, 'M14 273 402 195', 2);
      stroke(c, 'M16 211 Q65 183 113 123 Q183 240 322 134 Q361 167 404 162', 4);
      stroke(c, 'M15 215 Q77 186 153 119 Q227 219 341 130 Q364 154 404 154', 2.7);
      stroke(c, 'M101 128 121 326 140 322 124 167 Q142 144 161 163 L176 311', 4);
      stroke(c, 'M313 136 325 237M343 132 353 228', 3);
      // Sample the same quadratic in the cable and the hangers.
      const cable = (a, b, d, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * d;
      for (const [a, b, d, count] of [
        [[16, 211], [65, 183], [113, 123], 7],
        [[113, 123], [183, 240], [322, 134], 18],
        [[322, 134], [361, 167], [404, 162], 8],
      ]) {
        for (let j = 1; j < count; j++) {
          const t = j / count,
            x = cable(a[0], b[0], d[0], t),
            y = cable(a[1], b[1], d[1], t);
          stroke(c, 'M' + x + ' ' + y + 'L' + (x + 3) + ' ' + (284 - (x + 3 - 14) * 0.218), 1.45);
        }
      }
      for (let j = 0; j < 7; j++)
        stroke(c, 'M' + (19 + j * 7) + ' ' + (366 + j * 4) + 'q30 -5 48 -4', 1.7);
      for (const [x, y] of [
        [218, 75],
        [241, 64],
        [365, 85],
      ])
        stroke(c, 'M' + x + ' ' + y + 'q6 -3 11 3q3 -6 10 -6', 2);
    }
  });

  const cycle = sheet((c, plate) => {
    const front = { x: 305, y: 271, r: 76 },
      rear = { x: 108, y: 271, r: 74 };
    if (plate === 0) {
      shape(c, 'M19 188 185 27 268 27 29 258 19 257ZM15 277 280 26 301 26 15 303Z');
      disk(c, 324, 94, 37);
      shape(c, 'M37 352 381 351 342 361 56 363ZM83 376 294 372 265 380 95 383Z');
      cut(c, () => hatching(c, 'M16 169 184 26 218 26 16 214Z', 7, -0.6, 1.3));
    } else if (plate === 1) {
      // Open triangles are wide separate strokes, like a lugged steel frame.
      stroke(c, 'M108 271 165 169 197 273 277 171 165 169 111 269 197 273', 10);
      stroke(c, 'M279 164 305 271M276 163 268 140', 9);
      shape(c, 'M139 157 Q155 149 179 152 Q187 155 176 160 L151 164Z');
      stroke(c, 'M159 160 165 172', 6);
      shape(c, 'M19 285 68 285 68 293 17 295ZM16 240 74 233 66 240 16 245Z');
      for (const v of [front, rear]) ring(c, v.x, v.y, v.r - 4, 3.8);
      ring(c, 198, 272, 21, 5);
      disk(c, 259, 115, 12);
      stroke(c, 'M281 139Q295 146 286 157', 3);
    } else {
      for (const v of [front, rear]) {
        ring(c, v.x, v.y, v.r, 7);
        disk(c, v.x, v.y, 5.6);
        for (let j = 0; j < 24; j++) {
          const a = ((j + 0.32) * Math.PI) / 12,
            ox = 4 * Math.cos(a + 0.72),
            oy = 4 * Math.sin(a + 0.72);
          lines(
            c,
            [[v.x + ox, v.y + oy, v.x + Math.cos(a) * (v.r - 7), v.y + Math.sin(a) * (v.r - 7)]],
            1.03,
          );
        }
      }
      stroke(c, 'M201 251 106 264 Q96 269 106 278 L197 292', 2.3);
      ring(c, 198, 272, 15, 2.8);
      disk(c, 198, 272, 4.2);
      stroke(c, 'M180 289 198 272 215 253', 4);
      lines(
        c,
        [
          [170, 290, 185, 290],
          [211, 251, 224, 251],
        ],
        4,
      );
      stroke(c, 'M269 142 Q253 131 259 120 Q264 113 275 117 L286 123', 5);
      shape(c, 'M135 154 Q148 147 178 149 Q190 150 181 157 L153 160Z');
      for (let j = 0; j < 6; j++)
        lines(c, [[19 + j * 9, 205 - j * 7, 54 + j * 9, 196 - j * 7]], 1.5);
      stroke(c, 'M71 351 Q118 346 160 351M283 351 Q319 348 349 350', 2.4);
    }
  });

  const express = sheet((c, plate) => {
    const boiler =
      'M86 211 260 152 Q284 141 310 151 Q346 166 355 216 Q360 247 341 257 L147 301 84 272Z';
    if (plate === 0) {
      disk(c, 283, 186, 115);
      shape(c, 'M18 343 176 277 247 266 470 342 404 354 242 294 174 307 35 382Z');
      // Block-cut smoke grows from the funnel and breaks up into the margin.
      shape(
        c,
        'M249 148 Q250 126 234 125 Q209 128 198 111 Q176 118 161 101 Q139 108 122 90 Q95 101 79 82 Q59 85 46 67 Q22 72 15 59 L15 36 Q36 24 53 37 Q68 25 82 42 Q103 29 120 51 Q146 41 158 64 Q178 56 189 73 Q215 64 222 89 Q244 92 245 108 Q259 117 251 147Z',
      );
      cut(c, () => {
        for (let j = 0; j < 7; j++)
          stroke(
            c,
            'M24 ' +
              (52 + j * 3) +
              'Q59 ' +
              (36 + j * 4) +
              ' 89 ' +
              (57 + j * 3) +
              'T147 ' +
              (74 + j * 3),
            1.2,
          );
      });
    } else if (plate === 1) {
      shape(c, boiler);
      shape(c, 'M35 202 86 181 126 188 145 274 65 301 38 280Z');
      shape(c, 'M44 293 319 238 352 254 380 299 176 349 48 328Z');
      shape(c, 'M239 172 228 128 248 122 257 163ZM226 126 222 114 249 107 254 119Z');
      for (const [x, y] of [
        [81, 310],
        [137, 305],
        [198, 289],
        [254, 278],
      ])
        disk(c, x, y, 23, 28, -0.3);
      cut(c, () => {
        shape(c, 'M47 209 75 198 80 232 50 243ZM86 194 111 191 118 222 91 230Z');
        for (let j = 0; j < 7; j++) stroke(c, 'M162 ' + (226 + j * 5) + 'l70 -19', 1.3);
      });
    } else {
      shape(c, 'M29 202 79 177 121 180 132 187 77 188 34 211Z');
      shape(c, 'M38 282 68 295 149 273 153 282 68 306 40 298Z');
      disk(c, 316, 204, 40, 55, -0.29);
      cut(c, () => {
        c.save();
        c.translate(316, 204);
        c.rotate(-0.28);
        c.scale(0.69, 1);
        ring(c, 0, 0, 43, 2.6);
        disk(c, -13, -19, 11);
        c.restore();
      });
      for (const [x, y, r] of [
        [80, 307, 18],
        [135, 302, 22],
        [198, 288, 23],
        [254, 275, 18],
      ]) {
        ring(c, x, y, r, 4);
        disk(c, x, y, 4.5);
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4 + 0.3;
          lines(c, [[x, y, x + (r - 3) * Math.cos(a), y + (r - 3) * Math.sin(a)]], 1.7);
        }
      }
      stroke(c, 'M77 316 138 312 202 298 257 287', 5.5);
      shape(c, 'M290 257 353 239 376 285 379 305 315 318Z');
      cut(c, () => {
        for (let j = 0; j < 7; j++)
          lines(c, [[302 + j * 7, 259 - j * 1.7, 318 + j * 8, 310 - j * 1.7]], 2.1);
      });
      stroke(c, 'M159 185 Q183 199 184 263M212 165 Q241 194 240 246', 3);
      shape(c, 'M222 114 249 105 255 119 228 128Z');
      for (let j = 0; j < 7; j++)
        stroke(c, 'M' + (79 + j * 40) + ' ' + (340 - j * 0.6) + 'l-23 21', 3);
    }
  });

  // Petals are separate silhouettes with trailing, tapered beards. The
  // vertical leaf blades echo the long gouge marks in the flower itself.
  const iris = sheet((c, plate) => {
    const top = 'M209 198 Q177 162 180 114 Q181 74 210 31 Q239 56 248 92 Q258 144 220 190Z';
    const left =
      'M206 186 Q173 153 135 149 Q102 142 82 113 Q61 127 64 146 Q47 164 67 190 Q74 219 121 221 Q159 224 198 205Z';
    const right =
      'M219 179 Q240 133 276 113 Q302 100 326 78 Q346 109 336 140 Q345 169 320 187 Q297 208 248 202Z';
    const fall =
      'M197 193 Q167 197 142 217 Q120 235 97 231 Q122 258 150 257 Q169 279 195 267 Q223 258 230 225L238 201Z';
    if (plate === 0) {
      disk(c, 191, 154, 110);
      cut(c, () => {
        for (let j = 0; j < 15; j++) stroke(c, 'M68 ' + (57 + j * 11) + 'l217 -38', 0.8);
      });
      shape(c, 'M49 388 Q73 325 131 280 Q116 342 73 393Z');
      shape(c, 'M262 388 Q282 314 359 257 Q337 332 289 390Z');
      hatching(c, 'M289 377 375 280 388 287 322 378Z', 5, 0.55, 1.45);
    } else if (plate === 1) {
      shape(c, top);
      shape(c, left);
      shape(c, right);
      shape(c, fall);
      shape(c, 'M184 389 Q159 327 142 290 Q174 303 204 383Z');
      cut(c, () => {
        for (let j = 0; j < 8; j++) {
          stroke(
            c,
            'M' +
              (209 + j * 0.8) +
              ' 179 Q' +
              (183 + j * 5) +
              ' 135 ' +
              (193 + j * 4) +
              ' ' +
              (78 - j * 1.8),
            1.45,
          );
          stroke(
            c,
            'M204 195 Q' +
              (143 - j * 2) +
              ' ' +
              (172 + j * 2.5) +
              ' ' +
              (82 + j * 2) +
              ' ' +
              (138 + j * 5),
            1.55,
          );
          stroke(
            c,
            'M229 191 Q267 ' + (152 + j * 2.2) + ' ' + (320 - j) + ' ' + (114 + j * 5),
            1.45,
          );
        }
        for (let j = 0; j < 7; j++)
          stroke(
            c,
            'M211 204 Q' +
              (202 - j * 4) +
              ' ' +
              (235 + j * 2) +
              ' ' +
              (146 + j * 2.3) +
              ' ' +
              (240 + j * 1.8),
            1.35,
          );
      });
    } else {
      shape(c, 'M198 392 Q209 301 209 224 L219 195 227 202 Q219 300 214 393Z');
      shape(c, 'M207 376 Q229 268 288 228 Q265 317 218 379Z');
      shape(c, 'M201 374 Q183 310 159 273 Q195 292 211 343Z');
      shape(
        c,
        'M200 207 Q185 188 171 184 Q190 180 208 188 Q205 165 216 149 Q221 174 217 190 Q237 158 264 154 Q240 172 225 197 Q252 187 272 199 Q242 199 227 207 Q215 222 204 241 Q206 218 200 207Z',
      );
      cut(c, () => {
        stroke(c, 'M218 369 Q246 277 276 245', 1.8);
        stroke(c, 'M210 223Q215 212 223 206', 2);
      });
      for (let j = 0; j < 9; j++) {
        const a = j * 0.41;
        disk(c, 214 + Math.cos(a) * 13, 196 + Math.sin(a) * 8, 1.6 + 0.35 * (j % 2));
      }
      stroke(c, 'M127 210 Q151 215 183 207M251 199 Q280 206 309 189M213 61 Q209 88 211 113', 1.8);
      for (let j = 0; j < 5; j++)
        stroke(c, 'M' + (284 + j * 8) + ' ' + (98 - j * 5) + 'l13 -11', 1.5);
    }
  });

  const fig = sheet((c, plate) => {
    const leaf =
      'M43 210 Q66 187 105 171 Q74 159 66 146 Q98 132 133 142 Q103 117 114 88 Q144 99 167 125 Q161 88 185 47 Q207 93 202 127 Q232 101 257 105 Q248 141 217 165 Q250 158 276 170 Q250 194 211 201 Q247 217 250 238 Q208 239 170 221 Q128 256 104 250 Q110 223 131 207 Q81 225 43 210Z';
    const whole =
      'M81 319 Q81 283 108 263 Q135 243 153 207 Q163 187 160 176 L176 177 Q172 204 183 229 Q202 253 210 282 Q223 326 185 352 Q150 376 110 358 Q85 348 81 319Z';
    const half =
      'M222 329 Q204 297 226 263 Q247 233 271 217 Q299 198 308 169 L323 172 Q317 203 333 229 Q357 259 360 294 Q365 334 325 356 Q270 382 233 349Z';
    if (plate === 0) {
      disk(c, 130, 273, 103);
      shape(
        c,
        'M38 352 Q136 381 232 333 Q302 316 381 334 L375 348 Q299 341 230 358 Q133 392 42 370Z',
      );
      shape(c, 'M309 69 356 48 389 67 344 80Z');
      hatching(c, 'M285 101 Q333 64 393 75 L376 96 Q330 98 292 116Z', 6, 0.58, 1.5);
    } else if (plate === 1) {
      shape(c, whole);
      shape(c, half);
      cut(c, () => {
        shape(
          c,
          'M236 325 Q222 297 243 273 Q260 250 282 233 Q301 218 312 198 Q315 222 330 244 Q351 272 346 301 Q340 332 311 341 Q269 358 236 325Z',
        );
        for (let j = 0; j < 10; j++)
          stroke(
            c,
            'M' +
              (119 + j * 4) +
              ' ' +
              (266 - j * 1.8) +
              'Q' +
              (84 + j * 7) +
              ' ' +
              (302 + j) +
              ' ' +
              (116 + j * 3) +
              ' ' +
              (345 + j * 0.4),
            1.6,
          );
      });
      for (let j = 0; j < 43; j++) {
        const a = j * 2.39996,
          r = Math.sqrt((j + 1) / 43);
        const x = 289 + Math.cos(a) * 43 * r + (1 - r) * 8,
          y = 293 + Math.sin(a) * 45 * r - 7;
        disk(c, x, y, 2.2, 3.4, 0.5 * Math.cos(a));
      }
    } else {
      shape(c, leaf);
      cut(c, () => {
        stroke(c, 'M75 206 Q139 197 170 170 Q183 125 185 75', 3);
        const veins = [
          'M107 148Q143 157 168 174',
          'M123 111Q150 144 171 168',
          'M228 123Q211 150 178 170',
          'M254 173Q216 176 169 185',
          'M227 222Q194 206 161 191',
          'M119 233Q140 207 157 194',
        ];
        for (const s of veins) stroke(c, s, 2.2);
        for (let j = 0; j < 7; j++)
          stroke(c, 'M' + (166 + j * 3) + ' ' + (149 - j * 8) + 'l-12 -12', 1);
      });
      stroke(c, 'M160 193 Q186 169 218 157 Q275 135 308 107', 6.3);
      shape(c, 'M155 179 163 160 173 165 171 185ZM307 178 311 158 324 157 322 176Z');
      stroke(c, 'M224 314 Q236 348 265 351 M345 260 Q351 282 345 296', 2.6);
      for (let j = 0; j < 47; j++) {
        const a = j * 2.39996 + 0.75,
          r = Math.sqrt((j + 1) / 47);
        const x = 290 + Math.cos(a) * 42 * r,
          y = 288 + Math.sin(a) * 46 * r;
        disk(c, x, y, 1.1, 2.1, 0.6 * Math.cos(a));
      }
      for (let j = 0; j < 6; j++) stroke(c, 'M' + (80 + j * 5) + ' ' + (335 + j * 3) + 'l6 6', 1.5);
    }
  });

  const beetle = sheet((c, plate) => {
    if (plate === 0) {
      disk(c, 221, 205, 131);
      cut(c, () => {
        for (let i = 0; i < 15; i++)
          stroke(c, 'M85 ' + (91 + i * 16) + 'L356 ' + (72 + i * 16), 1.05);
      });
      shape(c, 'M27 340 36 300 59 333 60 363Z M351 115 373 64 384 43 381 83Z');
      hatching(c, 'M296 337 362 277 390 289 326 350Z', 6, 0.8, 2);
    }
    c.save();
    c.translate(215, 222);
    c.rotate(0.42);
    const left = 'M-5 -16 Q-36 -31 -57 1 Q-76 45 -49 94 Q-34 123 -6 134 Q1 76 -1 18Z';
    const right = 'M4 -16 Q33 -33 53 0 Q74 47 52 94 Q36 125 4 134 Q-1 73 1 12Z';
    const shell =
      'M-50 -9 Q-62 -39 -42 -61 Q-30 -78 0 -76 Q33 -77 48 -54 Q63 -29 49 -9 Q22 -24 0 -17 Q-20 -26 -50 -9Z';
    if (plate === 1) {
      shape(c, left);
      shape(c, right);
      shape(c, shell);
      cut(c, () => {
        for (let j = 0; j < 8; j++)
          for (const s of [-1, 1])
            stroke(
              c,
              'M' +
                s * (13 + j * 4.7) +
                ' ' +
                (-9 + j * 0.8) +
                'Q' +
                s * (22 + j * 6) +
                ' ' +
                (45 + j) +
                ' ' +
                s * (8 + j * 3.1) +
                ' ' +
                (118 - j * 3),
              1.6,
            );
        for (let j = 0; j < 9; j++)
          stroke(c, 'M' + (-45 + j * 3) + ' ' + (-38 - j * 3.3) + 'q10 -17 24 -17', 1.4);
      });
      for (let side of [-1, 1]) {
        c.save();
        c.scale(side, 1);
        stroke(c, 'M47 -38 75 -67 80 -100', 7);
        stroke(c, 'M57 17 87 6 105 -14', 6);
        stroke(c, 'M55 63 85 84 93 106', 6);
        c.restore();
      }
    } else if (plate === 2) {
      shape(
        c,
        'M-29 -66 Q-33 -88 -15 -98 Q-7 -112 -8 -131 Q-12 -150 -23 -153 Q-8 -156 1 -145 Q15 -129 11 -106 Q20 -115 25 -125 Q29 -108 15 -92 Q36 -89 32 -67 Q12 -79 -5 -77Z',
      );
      stroke(c, 'M-48 -9 Q-28 -24 -5 -16 L-4 124 M48 -10 Q23 -25 3 -15 L4 124', 2.9);
      for (let side of [-1, 1]) {
        c.save();
        c.scale(side, 1);
        shape(
          c,
          'M48 -42 65 -48 77 -70 80 -104 85 -119 84 -95 91 -104 85 -81 89 -86 81 -62 60 -36Z',
        );
        shape(c, 'M53 14 78 6 98 -10 112 -36 111 -20 120 -28 108 -5 111 -8 86 13 57 22Z');
        shape(c, 'M51 60 81 75 91 93 97 109 111 119 100 117 112 133 94 117 84 97 74 86 49 68Z');
        stroke(c, 'M21 -87 45 -99 50 -113M49 -111 58 -116M48 -108 57 -109', 2.5);
        c.restore();
      }
      const rng = (i, x) => (Math.sin(i * 77.137 + x) * 139.71) % 1;
      clip(c, shell, () => {
        for (let j = 0; j < 125; j++) {
          const x = rng(j, 12) * 55,
            y = -43 + rng(j, 71) * 35;
          disk(c, x, y, 0.65 + Math.abs(rng(j, 8)) * 0.7);
        }
      });
      for (let j = 0; j < 6; j++)
        stroke(c, 'M' + (17 + j * 4) + ' ' + (79 - j * 2) + 'l-3 11', 1.6);
    }
    c.restore();
  });

  const mushrooms = sheet((c, plate) => {
    const bigCap =
      'M44 194 Q66 171 87 136 Q112 94 151 91 Q191 87 224 121 Q249 150 277 160 Q247 186 170 198 Q93 214 44 194Z';
    const smallCap =
      'M213 254 Q244 224 261 204 Q287 179 306 190 Q332 204 345 223 Q357 235 373 240 Q346 258 304 265 Q249 277 213 254Z';
    const bigStem =
      'M139 192 Q150 212 143 247 Q139 287 132 328 Q146 350 175 336 Q189 330 193 318 Q175 281 176 241 Q176 215 186 187Z';
    const smallStem =
      'M268 259 Q277 280 275 309 Q269 329 261 344 Q278 355 304 340 Q298 314 300 287 L309 261Z';
    if (plate === 0) {
      disk(c, 254, 175, 108);
      shape(c, 'M19 265 Q35 209 78 180 Q69 214 37 265Z M339 167 Q350 116 393 84 Q386 129 355 157Z');
      cut(c, () => {
        for (let j = 0; j < 9; j++) stroke(c, 'M144 ' + (115 + j * 15) + 'q120 -33 229 -8', 1.4);
      });
      shape(
        c,
        'M17 355 Q74 330 119 339 Q190 347 229 337 Q305 314 401 328 L401 343 Q295 334 228 352 Q153 366 101 352 Q47 348 17 368Z',
      );
      hatching(
        c,
        'M30 377 Q101 352 153 363 T277 358 L263 379 Q181 396 112 378 L45 390Z',
        6,
        0.56,
        1.9,
      );
    } else if (plate === 1) {
      shape(c, bigCap);
      shape(c, smallCap);
      shape(c, bigStem);
      shape(c, smallStem);
      cut(c, () => {
        shape(c, 'M53 191 Q87 185 106 185 Q177 176 257 163 Q220 187 154 195 Q84 209 53 191Z');
        shape(c, 'M226 252 Q263 249 289 245 Q322 240 357 239 Q334 257 294 262 Q251 270 226 252Z');
        for (let j = 0; j < 9; j++)
          stroke(
            c,
            'M' +
              (148 + j * 3) +
              ' 206 Q' +
              (159 + j) +
              ' 244 ' +
              (140 + j * 4) +
              ' ' +
              (320 + j * 0.8),
            1.3,
          );
        for (let j = 0; j < 5; j++) stroke(c, 'M' + (278 + j * 4) + ' 275q8 28 -5 59', 1.4);
        for (const [x, y, rx, ry] of [
          [113, 126, 12, 5],
          [144, 106, 7, 2.4],
          [168, 124, 11, 5],
          [92, 153, 6, 3],
          [146, 151, 13, 4],
          [206, 144, 8, 3],
          [195, 158, 4, 2],
          [277, 215, 7, 2.4],
          [300, 201, 4, 2],
          [317, 222, 7, 2.7],
          [269, 233, 3, 1.7],
        ])
          disk(c, x, y, rx, ry, -0.28);
      });
    } else {
      shape(c, 'M45 193 Q98 183 146 178 Q219 172 271 162 Q243 182 177 195 Q104 209 66 201Z');
      shape(c, 'M218 253 Q285 250 366 239 Q331 258 304 263 Q248 274 218 253Z');
      cut(c, () => {
        for (let j = 0; j < 23; j++) {
          const x = 56 + j * 9;
          stroke(
            c,
            'M159 178 Q' +
              (125 + x * 0.17) +
              ' 178 ' +
              x +
              ' ' +
              (201 - Math.max(0, x - 115) * 0.195),
            1.25,
          );
        }
        for (let j = 0; j < 15; j++) {
          const x = 228 + j * 9;
          stroke(c, 'M293 246 Q282 250 ' + x + ' ' + (264 - Math.max(0, x - 278) * 0.25), 1.1);
        }
      });
      for (let j = 0; j < 7; j++)
        stroke(c, 'M' + (147 + j * 4) + ' ' + (205 + j * 1.2) + 'q4 16 -1 36', 1.4);
      shape(
        c,
        'M17 338 Q51 323 74 304 Q61 321 66 330 Q90 314 97 292 Q101 310 91 330 Q111 323 126 305 Q121 321 110 331 L137 330 Q115 345 89 343 Q48 341 17 351Z',
      );
      shape(
        c,
        'M303 335 Q324 324 339 305 Q333 322 330 326 Q354 312 365 293 Q368 308 353 326 Q380 318 400 321 Q373 331 359 337 Q335 343 306 342Z',
      );
      for (const [x, y] of [
        [55, 288],
        [64, 263],
        [332, 163],
        [355, 143],
        [75, 235],
        [245, 111],
        [248, 99],
        [343, 182],
      ])
        disk(c, x, y, 1.6, 2.5, -0.38);
      stroke(c, 'M126 339 Q145 347 174 335 M258 348 Q280 352 302 342', 2.4);
    }
  });

  return [tram, bridge, cycle, express, iris, fig, beetle, mushrooms];
})();
