(() => {
  "use strict";

  // The figure is drawn on a 120-unit rig. Cache its fixed contours across frames.
  const paths = new Map();
  function contour(d) {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    return paths.get(d);
  }

  const ink = "#442922", glove = "#fff3ce", silver = "#c2e1ed";

  window.drawWorker = function drawWorker(ctx, x, y, height, opts = {}) {
    const { dir = 1, moving = false, time = 0, gear = 0, load = 0 } = opts;
    const size = height / 120, fill = Math.min(1, Math.max(0, load));
    const step = moving ? Math.sin(time * 12) : 0;
    const breath = Math.sin(time * 3.65);
    const lift = moving ? 3.8 * Math.abs(step) : 0.95 * breath;

    function paint(shape, color, width = 0, edge = ink) {
      if (color) {
        ctx.fillStyle = color;
        ctx.fill(shape);
      }
      if (width) {
        ctx.strokeStyle = edge;
        ctx.lineWidth = width;
        ctx.stroke(shape);
      }
    }
    const path = (d, ...style) => paint(contour(d), ...style);
    const stroke = (d, color, width) => path(d, null, width, color);
    function oval(cx, cy, rx, ry, ...style) {
      const p = new Path2D();
      p.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      paint(p, ...style);
    }
    function joint(cx, cy, angle, draw) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      draw();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir < 0 ? -size : size, size);
    ctx.lineJoin = ctx.lineCap = "round";
    oval(-1, -1, 37 - lift, 7, "rgba(54,34,27,.13)");
    oval(-1, -1, 28 - lift, 4.7, "rgba(54,34,27,.22)");
    ctx.translate(0, -120);

    // Offset the feet in opposing arcs. Only the airborne foot lifts.
    for (const side of [-1, 1]) {
      const stride = step * side;
      joint(side * 11 + 5.8 * stride, 94 - 6 * Math.max(0, stride), stride * .2, () => {
        path("M-9 0H9L10 15H-9Z", "#205198", 4);
        path("M-10 13Q-8 9 4 10L10 12Q18 13 17 22Q16 26 10 26H-7Q-12 26-11 20Z", "#8b452b", 4);
        path("M-8 15Q-6 11 3 13L6 16L-8 18Z", "#bc6840");
        stroke("M-8 22Q3 24 14 21", "#532617", 3.4);
        stroke("M7 16Q10 15 12 17", "#ffd28a", 2.8);
      });
    }

    ctx.translate(1.4 * step, -lift);

    // The top of the basket and its contents are behind the helmet and shoulder.
    joint(-32, 77, -.12 - step * .065, () => {
      path("M-17-12L16-16L13 19Q11 26-11 22Z", "#b36232", 4.1);
      const bottle = (bx, by, tilt, glass, band) => joint(bx, by, tilt, () => {
        path("M-3-17H4V-11L7-6V8Q6 12 0 11Q-7 12-7 8V-6L-3-11Z", glass, 2.7);
        path("M-7-4H7V4H-7Z", "#fffdcc");
        path("M-4-19H5V-14H-4Z", band, 2);
        stroke("M-3-7L-1-9", "#fff", 2.4);
      });
      if (fill > 0) bottle(-14, -11 - 9 * fill, -.38, "#54dcd9", "#f85638");
      if (fill > .32) bottle(-4, -15 - 10 * fill, .13, "#9ce452", "#27876e");
      if (fill > .65) bottle(-9, -12, -.05, "#64baff", "#ffe051");
      path("M-18-10L13-11L10 19Q-2 24-14 19Z", "#e9933c", 3.5);
      path("M-14-7L-9-7L-7 18L-11 17Z", "#ffcf66");
      stroke("M-15 3L11 3M-13 12L10 12", "#995525", 2.6);
      path("M-21-14Q-21-17-17-17L13-17V-9L-18-7Q-21-7-21-10Z", "#ffc34f", 3.2);
    });

    joint(-20, 73, .22 + .47 * step, () => {
      path("M-5-4Q-13-1-12 14L0 17L9 3Z", "#ff9d2e", 4);
      path("M-12 10L2 12L1 18L-12 17Z", "#fa642b", 3);
      path("M-13 15Q-18 26-9 29Q-1 31 2 24Q7 20 1 16Z", glove, 3.7);
      stroke("M-8 25L-4 26", "#d39255", 2.6);
    });

    // Padded work shirt and bib overalls.
    path("M-16 66Q-25 71-22 96L-17 103H19Q26 96 22 76L15 66Z", "#ffac35", 4.5);
    path("M-18 70L-11 69L-6 82L11 81L14 69L21 70L20 86L23 94Q24 103 14 104H-12Q-22 103-22 95L-21 87L-15 85Z", "#216ccd", 3.6);
    path("M-19 90L-11 88Q-10 98 2 101H-14Q-20 100-19 90Z", "#173979");
    path("M-6 87L13 86L12 95Q2 102-5 96Z", "#3999e7", 2.4, "#143c72");
    stroke("M-3 89L10 88", "#94e4ff", 1.8);
    oval(-10, 82, 3, 3, "#ffdb58", 1.7);
    oval(15, 81, 3, 3, "#ffdb58", 1.7);

    // The head counter-rotates to keep the eyes steady on each step.
    joint(1, 65, -.043 * step + .014 * breath, () => {
      ctx.translate(0, -65);
      path("M-32 45Q-39 25-20 15Q19-4 34 24Q40 32 35 52L-27 59Z", "#643527", 4);
      oval(-30, 52, 8.4, 8.4, "#ffaf75", 3.6);
      path("M-28 38Q-33 63-12 69Q7 75 25 67Q40 61 35 36Q33 20 6 23Q-20 22-28 38Z", "#ffd39a", 4.2);
      path("M-26 38Q-26 53-20 60Q-12 69 10 69Q-23 72-26 57Z", "#f4a265");
      path("M-29 37Q-20 43-23 52Q-29 50-31 45Z", "#673621");
      path("M-25 36L34 35L35 46Q15 41-24 47Z", "#f7ab62");
      oval(-17, 57, 6.4, 3.7, "#ff8b72");
      oval(27.5, 56, 5.5, 3.6, "#ff8b72");
      for (const ex of [-9, 21]) {
        if (time % 4.72 > 4.59) {
          stroke(ex < 0 ? "M-13 53Q-9 50-5 53" : "M17 53Q21 50 25 53", ink, 3.3);
        } else {
          oval(ex, 51.6, 4.5, 6.3, "#291f22");
          oval(ex - 1, 49.2, 1.8, 2, "#fffdf2");
        }
      }
      path("M.5 58Q6 60 12 57Q12 65 6 65Q1 65 .5 58Z", "#692942", 2.3);
      path("M3 62Q6 60 9 62Q6 66 3 62Z", "#ff8a86");

      // Molded helmet with a raised ridge, flared visor and enamel emblem.
      path("M-36 35Q-38 8-8 3Q31-3 37 32L37 37L-34 40Z", "#ffb317", 4.4);
      path("M-32 28Q-30 10-10 7Q15 2 28 19Q-3 15-32 28Z", "#ffde37");
      path("M-4 31Q-7 7-12 4Q-8 0 2 1Q9 5 9 30Z", "#ffd136", 3.1, "#b46214");
      stroke("M-7 5Q-3 10-2 19M-26 21Q-24 15-18 13", "#fff8aa", 4.6);
      path("M-37 32Q-4 25 36 29L42 34Q45 41 30 41Q9 39-22 43Q-41 45-40 37Q-40 34-37 32Z", "#ff9410", 4);
      path("M-36 34Q-8 28 34 31L38 35Q3 32-36 39Z", "#ffdc39");
      stroke("M-29 35L-16 33", "#fffaa6", 2.8);
      oval(9, 19, 13.2, 12.6, "#fff8cd", 2.5, "#bc671b");
      joint(9, 19, -.04, () => {
        for (let i = 0; i < 3; i++) {
          path("M-6-4L-3-9Q-1-12 1-9L4-5L6-6L5 0L-1-2L1-3L-2-7L-4-3Z", "#15885c");
          ctx.rotate(Math.PI * 2 / 3);
        }
      });
    });

    // Tool pivots at the palm, keeping the grip aligned at any speed.
    joint(21, 75, -.23 - step * (gear ? .13 : .49), () => {
      path("M-5 9Q-4 0 2-3Q10-4 14 12L8 18L-2 16Z", "#ffb336", 3.6);
      path("M-2 11L11 7L15 15L1 20Z", "#f26d26", 3);
      joint(9, 19, .23 + .04 * breath, () => {
        if (gear === 1) {
          stroke("M-5 7L31-19", ink, 8.5);
          stroke("M-5 7L31-19", silver, 4.1);
          path("M28-18L30-34L40-40L39-34L35-31L34-17L48-16L53-20L55-15L48-9L31-12Z", "#79c4df", 3);
          oval(31, -16, 5.2, 5.2, "#ffee7a", 2.6);
        } else if (gear === 2) {
          joint(24, -12, -.6, () => {
            path("M23-19H-4A19 19 0 0 0-4 19H23V6H-4A6 6 0 0 1-4-6H23Z", "#f44735", 4);
            path("M9-19H23V-6H9ZM9 6H23V19H9Z", silver, 3.3);
            stroke("M-16-8Q-13-15-4-15H3", "#ffb791", 3.4);
            stroke("M13-15H19M13 10H19", "#fff", 2.6);
          });
        } else if (gear === 3) {
          joint(12, -10, -.27, () => {
            path("M-14 0L9 4L0 20H-10Z", "#49546a", 3.6);
            path("M-12-14H12L20-9H39V10H18L12 13H-10Q-19 3-12-14Z", "#557997", 4);
            path("M-10-13H10L14-6V8H-12Z", "#ffba25", 2.6);
            path("M-1-10L-7 0H-2L-4 7L6-4H1L4-10Z", ink);
            for (const dx of [19, 27, 35]) {
              oval(dx, 0, 4.5, 12.8, "#33e4ed", 2.8, "#23526d");
              oval(dx, -6, 2, 4, "#edffff");
            }
            path("M38-12L48-17V17L38 12Z", "#afdcf0", 3.8);
            oval(48, 0, 5, 16.8, "#14506d", 3.1);
            oval(48, 0, 2.6, 11 + Math.sin(time * 9), "#7bffff");
          });
        }
        path("M-10 1Q-9-5-5-4Q-2-13 5-7Q9-8 11-3Q14 8 3 11Q-8 13-10 1Z", glove, 3.6);
        stroke("M-6 3Q-4 9 3 7", "#e4aa62", 2.7);
        stroke("M-6-3L-2-1", "#9c6744", 2.5);
      });
    });
    ctx.restore();
  };
})();
