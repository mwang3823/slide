/* 19 · Cảm ơn & Hỏi đáp — 1 ý: hiện toàn bộ
 * Animation chạy theo thời gian (CSS, lớp .play) khi tới cảnh, không phụ thuộc scroll. */
E.def(18, (S) => {
  const st = S.stage;
  E.sceneChange.push((i) => st.classList.toggle('play', i === S.i));
});
