/* The words every dashboard logo shares: the site's name over the dashboard's. (The city line is only on the hub's logo.)
 * T holds letter outlines, so no font is needed. c: { name, data, sub }. size: height of the dashboard's name. */
module.exports = function (T, type, c, size) {
  const put = (t, x, y, z, f) => `<path transform="translate(${x.toFixed(1)} ${y}) scale(${z / 100})" d="${T[t].d}" fill="${f}"/>`, N = 34, a = (T['Columbia Heights'].w + 19) * N / 100;   // 19: the space before Data, a little tighter than a normal one
  return { w: Math.max(a + T.Data.w * N / 100, T[type].w * size / 100),
    svg: put('Columbia Heights', 0, 53, N, c.name) + put('Data', a, 53, N, c.data) + put(type, 0, 103, size, c.sub) };
};
