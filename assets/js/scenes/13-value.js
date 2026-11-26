/* 13 · Giá trị — 6 ý
 * 1 câu hỏi giá trị · 2–5 bốn giá trị · 6 "không phải có AI" */
E.def(12, (S) => {
  const { t, $$ } = S, b = S.beat;
  const num = (el, v) => parseFloat(getComputedStyle(el).getPropertyValue(v)) || 0;
  const end = (sel) => t(sel, [[0.945, { o: 1 }], [1.03, { o: 0 }]]);

  t('.hA', [[-0.06, { o: 0, y: 30 }], [0.06, { o: 1, y: 0 }], [0.945, { o: 1, y: 0 }], [1.03, { o: 0, y: '-3vh' }]]);
  $$('.val').forEach((el, k) => {
    const sx = Math.sign(num(el, '--x')), sy = Math.sign(num(el, '--y'));
    const far = { o: 0, x: sx * 22 + 'vw', y: sy * 26 + 'vh', r: sx * 8, s: 1 };
    t([el], [[b(k + 2, 0), far], [b(k + 2, 0.6), { o: 1, x: 0, y: 0, r: 0 }, 'o'],
      [0.945, { o: 1, x: 0, y: 0, s: 1 }], [1.04, { ...far, s: 0.9, r: 0 }, 'i']]);
  });
  t('.vflow', [[b(6, 0), { o: 0, y: 20 }], [b(6, 0.3), { o: 1, y: 0 }]]);
  end('.vflow');
  $$('.vf-l b').forEach((el, k) => t([el], [[b(6, 0.25 + k * 0.25), { sx: 0 }], [b(6, 0.5 + k * 0.25), { sx: 1 }]]));
  t('.vflow .gold', [[b(6, 0.7), { s: 0.85 }], [b(6, 0.85), { s: 1 }, 'b']]);
  t('.vwords', [[b(6, 0.5), { o: 0, y: 16 }], [b(6, 0.85), { o: 1, y: 0 }]]);
  end('.vwords');
});
