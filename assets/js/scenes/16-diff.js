/* 16 · Điểm khác biệt WAO — 5 ý
 * 1 nhiều nền tảng đã tạo được Agent · 2 WAO bắt đầu từ nghiệp vụ cấp nước · 3 kinh nghiệm dùng chung
 * 4 kiểm chứng được là đúng · 5 đóng gói thành Trợ lý số */
E.def(15, (S) => {
  const { t, $$ } = S, b = S.beat;
  const num = (el, v) => parseFloat(getComputedStyle(el).getPropertyValue(v)) || 0;
  const end = (sel) => t(sel, [[0.945, { o: 1 }], [1.03, { o: 0 }]]);

  t('.hB', [[-0.06, { o: 0, y: 30 }], [0.06, { o: 1, y: 0 }]]);
  end('.hB');

  // ý 1 — nhiều nền tảng đã làm được: tạo Agent, API, phân quyền… nhưng bộ công cụ trống
  t('.gen', [[b(1, 0.1), { o: 0, x: '-5vw' }], [b(1, 0.4), { o: 1, x: 0 }, 'o'], [b(2, 0), { o: 1 }], [b(2, 0.3), { o: 0.4 }], [b(5, 0), { o: 0.4 }], [b(5, 0.2), { o: 0 }]]);
  $$('.gchips span').forEach((el, k) => t([el], [[b(1, 0.35 + k * 0.1), { o: 0, s: 0.6 }], [b(1, 0.5 + k * 0.1), { o: 1, s: 1 }, 'b']]));
  t('.empty', [[b(1, 0.75), { o: 0, y: 10 }], [b(1, 0.92), { o: 1, y: 0 }]]);

  // ý 2 — 01: bắt đầu từ nghiệp vụ cấp nước — năng lực theo từng bài toán bay vào nền tảng
  t('.d1l', [[b(2, 0), { o: 0, y: 14 }], [b(2, 0.2), { o: 1, y: 0 }]]);
  end('.d1l');
  t('.plat-cap', [[b(2, 0.05), { o: 0 }], [b(2, 0.25), { o: 1 }]]);
  end('.plat-cap');
  $$('.dm').forEach((el, k) => {
    const X = num(el, '--x'), Y = num(el, '--y');
    t([el], [[b(2, 0.15 + k * 0.07), { o: 0, x: -33 - X + 'vw', y: -1 - Y + 'vh', s: 0.5 }], [b(2, 0.4 + k * 0.07), { o: 1, x: 0, y: 0, s: 1 }, 'o']]);
    end([el]);
  });
  t('.dout .base', [[b(2, 0.75), { dash: 0 }], [b(2, 0.88), { dash: 1 }], [0.945, { dash: 1 }], [1.0, { dash: 0 }]]);
  t('.dout .pulse', [[b(2, 0.85), { o: 0, flow: 0 }], [b(2, 0.92), { o: 1 }], [0.945, { o: 1 }], [0.98, { o: 0, flow: 6 }, 'l']]);
  t('.outp', [[b(2, 0.8), { o: 0, x: '4vw', s: 0.9 }], [b(2, 1), { o: 1, x: 0, s: 1 }, 'b']]);
  end('.outp');

  // ý 3 — 02: kinh nghiệm của người giỏi thành năng lực dùng chung
  t('.d2', [[b(3, 0), { o: 0, y: 30 }], [b(3, 0.25), { o: 1, y: 0 }, 'o']]);
  end('.d2');
  t('.xe', [[b(3, 0.25), { s: 0.4, o: 0 }], [b(3, 0.38), { s: 1, o: 1 }, 'b']]);
  t('.xs', [[b(3, 0.42), { s: 0.4, o: 0 }], [b(3, 0.55), { s: 1, o: 1 }, 'b']]);
  $$('.ppl i').forEach((el, k) => t([el], [[b(3, 0.6 + k * 0.08), { s: 0, o: 0 }], [b(3, 0.7 + k * 0.08), { s: 1, o: 1 }, 'b']]));

  // ý 4 — 03: kiểm chứng được là trả lời đúng
  t('.d3', [[b(4, 0), { o: 0, y: 30 }], [b(4, 0.25), { o: 1, y: 0 }, 'o']]);
  end('.d3');
  $$('.vchk li').forEach((el, k) => {
    const u = b(4, 0.35 + k * 0.13);
    t([el], [[u - 0.001, { on: 0 }], [u, { on: 1 }], [u, { s: 1 }], [u + 0.015, { s: 1.06 }], [u + 0.03, { s: 1 }]]);
  });

  // ý 5 — kết luận: nền tảng đóng gói nghiệp vụ, tri thức, kinh nghiệm
  t('.outp', [[b(5, 0.1), { s: 1 }], [b(5, 0.3), { s: 1.08 }, 'b'], [b(5, 0.5), { s: 1.04 }]]);
  t('.tag', [[b(5, 0.35), { o: 0, y: 20 }], [b(5, 0.7), { o: 1, y: 0 }], [0.95, { o: 1 }], [1.02, { o: 0 }]]);
});
