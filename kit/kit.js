// Motion helpers shared by the graphic scenes. Every helper only adds seekable tweens to the
// timeline it is given: nothing here reads the clock or uses randomness.
(function () {
  if (window.K) return;
  // hand-drawn "boil": three displacement filters the scenes step through at 8 fps
  var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.setAttribute("style", "position:absolute;left:0;top:0;pointer-events:none");
  svg.setAttribute("aria-hidden", "true");
  var f = "";
  [3, 11, 27].forEach(function (seed, i) {
    f +=
      '<filter id="kwob' + i + '" x="-5%" y="-5%" width="110%" height="110%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="' + seed + '" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>';
  });
  svg.innerHTML = "<defs>" + f + "</defs>";
  (document.body || document.documentElement).appendChild(svg);

  var K = {
    // sticker pops on: playful spring (scale + a little rotation), never on opacity
    pop: function (tl, target, t, o) {
      o = o || {};
      tl.fromTo(target,
        { scale: 0, rotation: o.from == null ? -10 : o.from, opacity: 0 },
        { scale: 1, rotation: o.rot || 0, opacity: 1, duration: o.dur || 0.42, ease: o.ease || "back.out(1.9)" }, t);
      return K;
    },
    // slide in from a side with overshoot
    slide: function (tl, target, t, o) {
      o = o || {};
      tl.fromTo(target,
        { x: o.x == null ? 0 : o.x, y: o.y == null ? 120 : o.y, opacity: 0, rotation: o.from || 0 },
        { x: 0, y: 0, opacity: 1, rotation: o.rot || 0, duration: o.dur || 0.45, ease: o.ease || "back.out(1.5)" }, t);
      return K;
    },
    // leave in one clean move
    out: function (tl, target, t, o) {
      o = o || {};
      tl.to(target, { scale: o.scale == null ? 0.7 : o.scale, y: o.y || 0, x: o.x || 0, rotation: o.rot || 0, opacity: 0, duration: o.dur || 0.2, ease: "power2.in" }, t);
      return K;
    },
    // rubber-stamp hit: big -> 1, then the hit shakes whatever `shake` names
    stamp: function (tl, target, t, o) {
      o = o || {};
      tl.fromTo(target,
        { scale: o.fromScale || 2.6, rotation: (o.rot || 0) - 14, opacity: 0 },
        { scale: 1, rotation: o.rot || 0, opacity: 1, duration: 0.16, ease: "power3.in" }, t);
      if (o.shake) K.shake(tl, o.shake, t + 0.16, o.amp || 7);
      return K;
    },
    shake: function (tl, target, t, amp) {
      amp = amp || 8;
      tl.fromTo(target, { x: 0, y: 0 }, { keyframes: [{ x: amp, y: -amp * 0.5 }, { x: -amp * 0.8, y: amp * 0.4 }, { x: amp * 0.5, y: 0 }, { x: 0, y: 0 }], duration: 0.22, ease: "none" }, t);
      return K;
    },
    // draw an SVG stroke on (works on path/line/circle/rect/polyline)
    draw: function (tl, target, t, dur, ease) {
      gsap.utils.toArray(target).forEach(function (el) {
        el.setAttribute("pathLength", "1");
        el.style.strokeDasharray = "1";
        tl.fromTo(el, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: dur || 0.4, ease: ease || "power2.out", autoRound: false }, t);
      });
      return K;
    },
    // count a number in an element; fmt(v) -> string
    count: function (tl, target, from, to, t, dur, fmt) {
      var el = typeof target === "string" ? document.querySelector(target) : target;
      var p = { v: from };
      fmt = fmt || function (v) { return String(Math.round(v)); };
      tl.fromTo(p, { v: from }, { v: to, duration: dur || 0.8, ease: "power2.out", onUpdate: function () { el.textContent = fmt(p.v); } }, t);
      return K;
    },
    // hand-drawn line boil on `target` between t0 and t1 (8 steps a second)
    boil: function (tl, target, t0, t1) {
      var n = Math.ceil((t1 - t0) * 8);
      for (var i = 0; i <= n; i++) tl.set(target, { filter: "url(#kwob" + (i % 3) + ")" }, t0 + i / 8);
      return K;
    },
    // appear at once (no fade): for things that are drawn on or stamped right after
    show: function (tl, target, t) {
      tl.fromTo(target, { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, t);
      return K;
    },
    // the words of a scene, set from one list at the top of its script: { tag: "..." } fills #<id>-t-tag
    words: function (id, map) {
      Object.keys(map).forEach(function (k) {
        var el = document.getElementById(id + "-t-" + k);
        if (el) el.innerHTML = map[k];
      });
      return K;
    },
    // ── real B-roll inside a .scr window (docs/BROLL.md). A region is [x, y, w]: the left, top and width, in the picture's own pixels,
    // of the part that fills the window's view. data-w on the media is the picture's pixel width.
    // frame: show that region from second t on. push: move from region a to region b (a slow push-in, a scroll, a pan).
    _reg: function (el, r) {
      var pw = Number(el.getAttribute("data-w")), lw = parseFloat(el.style.width) || el.offsetWidth || pw; // picture pixels, laid-out pixels
      var s = (Number(el.getAttribute("data-vw")) || el.parentNode.clientWidth) / r[2];
      return { scale: s * (pw / lw), x: -r[0] * s, y: -r[1] * s };
    },
    frame: function (tl, target, t, r) {
      var el = typeof target === "string" ? document.querySelector(target) : target;
      tl.set(el, K._reg(el, r), t);
      return K;
    },
    push: function (tl, target, t, dur, a, b, ease) {
      var el = typeof target === "string" ? document.querySelector(target) : target;
      var to = K._reg(el, b);
      to.duration = dur; to.ease = ease || "power1.inOut";
      tl.fromTo(el, K._reg(el, a), to, t);
      return K;
    },
    // Scenes are authored against the first cut's timing (tools/cues.txt). When the speech is tightened or
    // sped up later, index.html provides window.RETIME[sceneId] = [[authoredFrom, authoredTo, newFrom, newTo], ...]
    // and the authored timeline is driven through those pieces, so every sticker still lands on its word.
    retime: function (id, tl) {
      var map = window.RETIME && window.RETIME[id];
      if (!map || !map.length) return tl;
      var w = gsap.timeline({ paused: true });
      map.forEach(function (p) {
        w.fromTo(tl, { time: p[0] }, { time: p[1], duration: Math.max(0.001, p[3] - p[2]), ease: "none", immediateRender: false }, p[2]);
      });
      return w;
    },
  };
  window.K = K;
})();
