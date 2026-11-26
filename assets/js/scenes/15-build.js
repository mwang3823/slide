/* 15 · Một Trợ lý số được tạo ra như thế nào? — 3 ý
 * 1: quy trình có kiểm soát — năm bước hiện liền một mạch
 * 2: bước 04–05 có con người xác nhận → lõi hiện thành Trợ lý số chuyên môn
 * 3: đúng việc · đúng dữ liệu · đúng quyền */
E.def(14, (S) => {
  const { t, $$ } = S, b = S.beat;
  const end = (sel) => t(sel, [[0.945, { o: 1 }], [1.03, { o: 0 }]]);

  // ý 1
  t('.head', [[-0.06, { o: 0, y: 30 }], [0.06, { o: 1, y: 0 }]]);
  end('.head');
  t('.bplat', [[b(1, 0.05), { o: 0, sx: 0.3 }], [b(1, 0.35), { o: 1, sx: 1 }, 'o']]);
  end('.bplat');
  $$('.bs').forEach((el, k) => {
    const u = b(1, 0.15 + k * 0.14);
    t([el], [[u, { o: 0, y: '6vh', s: 0.92 }], [u + 0.04, { o: 1, y: 0, s: 1 }, 'o']]);
    end([el]);
  });
  $$('.bar').forEach((el, k) => {
    const u = k < 4 ? b(1, 0.27 + k * 0.14) : b(2, 0.3);
    t([el], [[u, { o: 0, x: -12 }], [u + 0.012, { o: 1, x: 0 }]]);
    end([el]);
  });

  // ý 2 — con người xác nhận ở bước 04, 05 → thành Trợ lý số chuyên môn (lõi: core.js)
  $$('.bs').slice(3).forEach((el) => t([el], [[b(2, 0.02), { on: 0 }], [b(2, 0.05), { on: 1 }], [b(3, 0), { on: 1 }], [b(3, 0.05), { on: 0 }]]));
  t('.bh-br', [[b(2, 0), { o: 0, y: 12 }], [b(2, 0.2), { o: 1, y: 0 }]]);
  t('.bh', [[b(2, 0.08), { o: 0, s: 0.6 }], [b(2, 0.3), { o: 1, s: 1 }, 'b']]);
  end('.bh-br'); end('.bh');
  t('.bres', [[b(2, 0.65), { o: 0, y: 16 }], [b(2, 0.9), { o: 1, y: 0 }, 'o']]);
  end('.bres');

  // ý 3 — kết luận
  $$('.bchk li').forEach((el, k) => t([el], [[b(3, 0.05 + k * 0.12), { o: 0, s: 0.6 }], [b(3, 0.2 + k * 0.12), { o: 1, s: 1 }, 'b']]));
  end('.bchk');
  t('.tag', [[b(3, 0.4), { o: 0, y: 20 }], [b(3, 0.75), { o: 1, y: 0 }], [0.95, { o: 1 }], [1.02, { o: 0 }]]);
});
