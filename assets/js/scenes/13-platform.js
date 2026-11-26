/* 13 · WAO AI Agent Platform — 5 ý
 * 1: giới thiệu nền tảng (lõi ở giữa) · 2: tạo · kết nối · quản trị
 * 3: khai thác nghiệp vụ, dữ liệu, hệ thống sẵn có → nhiều trợ lý chuyên môn
 * 4: không thay thế phần mềm, thêm một lớp trí tuệ · 5: một nền tảng → nhiều trợ lý số */
E.def(12, (S) => {
  const { t, $$ } = S, b = S.beat;
  const end = (sel, d = 0) => t(sel, [[0.945 + d, { o: 1 }], [1.03 + d, { o: 0 }]]);
  const draw = (sel, u0, u1) => t(sel, [[u0, { dash: 0 }], [u1, { dash: 1 }], [0.945, { dash: 1 }], [1.0, { dash: 0 }]]);
  const pulse = (sel, u0) => t(sel, [[u0, { o: 0, flow: 0 }], [u0 + 0.02, { o: 1 }], [0.945, { o: 1 }], [0.97, { o: 0, flow: 5 }, 'l']]);

  // ý 1
  t('.head', [[-0.06, { o: 0, y: 30 }], [0.06, { o: 1, y: 0 }]]);
  end('.head');
  t('.plat-cap', [[b(1, 0.3), { o: 0, y: 12 }], [b(1, 0.6), { o: 1, y: 0 }]]);
  end('.plat-cap');

  // ý 2 — ba năng lực của nền tảng
  $$('.pf-c').forEach((el, k) => {
    t([el], [[b(2, 0.05 + k * 0.15), { o: 0, y: -24, s: 0.9 }], [b(2, 0.35 + k * 0.15), { o: 1, y: 0, s: 1 }, 'b']]);
    end([el], k * 0.006);
  });
  $$('.pf-ln .cap').forEach((el, k) => draw([el], b(2, 0.3 + k * 0.15), b(2, 0.55 + k * 0.15)));

  // ý 3 — cái doanh nghiệp đã có → nền tảng → nhiều trợ lý chuyên môn
  $$('.pf-in .pf-t').forEach((el, k) => t([el], [[b(3, 0.02 + k * 0.08), { o: 0, x: '-5vw' }], [b(3, 0.3 + k * 0.08), { o: 1, x: 0 }, 'o']]));
  t('.pf-lb.l', [[b(3, 0.2), { o: 0, y: 10 }], [b(3, 0.4), { o: 1, y: 0 }]]);
  draw('.pf-ln .base.in', b(3, 0.35), b(3, 0.5));
  pulse('.pf-ln .pulse.in', b(3, 0.5));
  draw('.pf-ln .base.out', b(3, 0.5), b(3, 0.62));
  pulse('.pf-ln .pulse.out', b(3, 0.62));
  $$('.pf-out .pf-t').forEach((el, k) => t([el], [[b(3, 0.55 + k * 0.08), { o: 0, s: 0.4 }], [b(3, 0.72 + k * 0.08), { o: 1, s: 1 }, 'b']]));
  t('.pf-lb.r', [[b(3, 0.8), { o: 0, y: 10 }], [b(3, 0.98), { o: 1, y: 0 }]]);
  ['.pf-in', '.pf-out', '.pf-lb'].forEach((s) => end(s));

  // ý 4 — không thay thế, thêm một lớp trí tuệ
  const kp = $$('.pf-keep > span');
  kp.forEach((el, k) => t([el], [[b(4, 0.1 + k * 0.3), { o: 0, y: 18 }], [b(4, 0.4 + k * 0.3), { o: 1, y: 0 }, 'o'], [b(5, 0), { o: 1, y: 0 }], [b(5, 0.25), { o: 0, y: -14 }]]));

  // ý 5 — một nền tảng → nhiều trợ lý số chuyên môn
  t('.pf-tl', [[b(5, 0.2), { o: 0, y: 24 }], [b(5, 0.55), { o: 1, y: 0 }, 'o']]);
  t('.pf-sub', [[b(5, 0.5), { o: 0, y: 14 }], [b(5, 0.8), { o: 1, y: 0 }]]);
  end('.pf-tl'); end('.pf-sub');
});
