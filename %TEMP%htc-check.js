(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // src/components/htc/HtcWarehouseModal.jsx
  var import_react3 = __toESM(__require("react"), 1);

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var import_react = __require("react");

  // node_modules/lucide-react/dist/esm/defaultAttributes.mjs
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react.forwardRef)(
      ({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, children, ...rest }, ref) => (0, import_react.createElement)(
        "svg",
        {
          ref,
          ...defaultAttributes,
          width: size,
          height: size,
          stroke: color,
          strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
          className: `lucide lucide-${toKebabCase(iconName)}`,
          ...rest
        },
        [
          ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
          ...(Array.isArray(children) ? children : [children]) || []
        ]
      )
    );
    Component.displayName = `${iconName}`;
    return Component;
  };
  var createLucideIcon$1 = createLucideIcon;

  // node_modules/lucide-react/dist/esm/icons/alert-triangle.mjs
  var AlertTriangle = createLucideIcon$1("AlertTriangle", [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",
        key: "c3ski4"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/ban.mjs
  var Ban = createLucideIcon$1("Ban", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/boxes.mjs
  var Boxes = createLucideIcon$1("Boxes", [
    [
      "path",
      {
        d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
        key: "lc1i9w"
      }
    ],
    ["path", { d: "m7 16.5-4.74-2.85", key: "1o9zyk" }],
    ["path", { d: "m7 16.5 5-3", key: "va8pkn" }],
    ["path", { d: "M7 16.5v5.17", key: "jnp8gn" }],
    [
      "path",
      {
        d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
        key: "8zsnat"
      }
    ],
    ["path", { d: "m17 16.5-5-3", key: "8arw3v" }],
    ["path", { d: "m17 16.5 4.74-2.85", key: "8rfmw" }],
    ["path", { d: "M17 16.5v5.17", key: "k6z78m" }],
    [
      "path",
      {
        d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
        key: "1xygjf"
      }
    ],
    ["path", { d: "M12 8 7.26 5.15", key: "1vbdud" }],
    ["path", { d: "m12 8 4.74-2.85", key: "3rx089" }],
    ["path", { d: "M12 13.5V8", key: "1io7kd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/check.mjs
  var Check = createLucideIcon$1("Check", [
    ["polyline", { points: "20 6 9 17 4 12", key: "10jjfj" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var ChevronDown = createLucideIcon$1("ChevronDown", [
    ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/clipboard-list.mjs
  var ClipboardList = createLucideIcon$1("ClipboardList", [
    [
      "rect",
      {
        width: "8",
        height: "4",
        x: "8",
        y: "2",
        rx: "1",
        ry: "1",
        key: "tgr4d6"
      }
    ],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ],
    ["path", { d: "M12 11h4", key: "1jrz19" }],
    ["path", { d: "M12 16h4", key: "n85exb" }],
    ["path", { d: "M8 11h.01", key: "1dfujw" }],
    ["path", { d: "M8 16h.01", key: "18s6g9" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/download.mjs
  var Download = createLucideIcon$1("Download", [
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
    ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/eraser.mjs
  var Eraser = createLucideIcon$1("Eraser", [
    [
      "path",
      {
        d: "m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",
        key: "182aya"
      }
    ],
    ["path", { d: "M22 21H7", key: "t4ddhn" }],
    ["path", { d: "m5 11 9 9", key: "1mo9qw" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/file-spreadsheet.mjs
  var FileSpreadsheet = createLucideIcon$1("FileSpreadsheet", [
    [
      "path",
      {
        d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",
        key: "1nnpy2"
      }
    ],
    ["polyline", { points: "14 2 14 8 20 8", key: "1ew0cm" }],
    ["path", { d: "M8 13h2", key: "yr2amv" }],
    ["path", { d: "M8 17h2", key: "2yhykz" }],
    ["path", { d: "M14 13h2", key: "un5t4a" }],
    ["path", { d: "M14 17h2", key: "10kma7" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var FileText = createLucideIcon$1("FileText", [
    [
      "path",
      {
        d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",
        key: "1nnpy2"
      }
    ],
    ["polyline", { points: "14 2 14 8 20 8", key: "1ew0cm" }],
    ["line", { x1: "16", x2: "8", y1: "13", y2: "13", key: "14keom" }],
    ["line", { x1: "16", x2: "8", y1: "17", y2: "17", key: "17nazh" }],
    ["line", { x1: "10", x2: "8", y1: "9", y2: "9", key: "1a5vjj" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/layout-grid.mjs
  var LayoutGrid = createLucideIcon$1("LayoutGrid", [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    [
      "rect",
      { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }
    ],
    [
      "rect",
      { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }
    ],
    [
      "rect",
      { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/list.mjs
  var List = createLucideIcon$1("List", [
    ["line", { x1: "8", x2: "21", y1: "6", y2: "6", key: "7ey8pc" }],
    ["line", { x1: "8", x2: "21", y1: "12", y2: "12", key: "rjfblc" }],
    ["line", { x1: "8", x2: "21", y1: "18", y2: "18", key: "c3b1m8" }],
    ["line", { x1: "3", x2: "3.01", y1: "6", y2: "6", key: "1g7gq3" }],
    ["line", { x1: "3", x2: "3.01", y1: "12", y2: "12", key: "1pjlvk" }],
    ["line", { x1: "3", x2: "3.01", y1: "18", y2: "18", key: "28t2mc" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/package.mjs
  var Package = createLucideIcon$1("Package", [
    ["path", { d: "M16.5 9.4 7.55 4.24", key: "10qotr" }],
    [
      "path",
      {
        d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",
        key: "yt0hxn"
      }
    ],
    ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
    ["line", { x1: "12", x2: "12", y1: "22", y2: "12", key: "a4e8g8" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/pen-line.mjs
  var PenLine = createLucideIcon$1("PenLine", [
    ["path", { d: "M12 20h9", key: "t2du7b" }],
    [
      "path",
      { d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z", key: "ymcmye" }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/plus.mjs
  var Plus = createLucideIcon$1("Plus", [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/printer.mjs
  var Printer = createLucideIcon$1("Printer", [
    ["polyline", { points: "6 9 6 2 18 2 18 9", key: "1306q4" }],
    [
      "path",
      {
        d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
        key: "143wyd"
      }
    ],
    ["rect", { width: "12", height: "8", x: "6", y: "14", key: "5ipwut" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var RefreshCw = createLucideIcon$1("RefreshCw", [
    [
      "path",
      { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }
    ],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    [
      "path",
      { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }
    ],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
  var RotateCcw = createLucideIcon$1("RotateCcw", [
    [
      "path",
      { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }
    ],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/search.mjs
  var Search = createLucideIcon$1("Search", [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/store.mjs
  var Store = createLucideIcon$1("Store", [
    [
      "path",
      {
        d: "m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7",
        key: "ztvudi"
      }
    ],
    ["path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", key: "1b2hhj" }],
    ["path", { d: "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4", key: "2ebpfo" }],
    ["path", { d: "M2 7h20", key: "1fcdvo" }],
    [
      "path",
      {
        d: "M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7",
        key: "jon5kx"
      }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/tags.mjs
  var Tags = createLucideIcon$1("Tags", [
    [
      "path",
      {
        d: "M9 5H2v7l6.29 6.29c.94.94 2.48.94 3.42 0l3.58-3.58c.94-.94.94-2.48 0-3.42L9 5Z",
        key: "gt587u"
      }
    ],
    ["path", { d: "M6 9.01V9", key: "1flxpt" }],
    ["path", { d: "m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19", key: "1cbfv1" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/trash-2.mjs
  var Trash2 = createLucideIcon$1("Trash2", [
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
    ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
    ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/upload.mjs
  var Upload = createLucideIcon$1("Upload", [
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
    ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/warehouse.mjs
  var Warehouse = createLucideIcon$1("Warehouse", [
    [
      "path",
      {
        d: "M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z",
        key: "gksnxg"
      }
    ],
    ["path", { d: "M6 18h12", key: "9pbo8z" }],
    ["path", { d: "M6 14h12", key: "4cwo0f" }],
    ["rect", { width: "12", height: "12", x: "6", y: "10", key: "apd30q" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/wrench.mjs
  var Wrench = createLucideIcon$1("Wrench", [
    [
      "path",
      {
        d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
        key: "cbrjhi"
      }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var X = createLucideIcon$1("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]);

  // src/components/htc/SignaturePad.jsx
  var import_react2 = __toESM(__require("react"), 1);
  var import_jsx_runtime = __require("react/jsx-runtime");
  var SignaturePad = ({ onChange, height = 120 }) => {
    const canvasRef = (0, import_react2.useRef)(null);
    const drawing = (0, import_react2.useRef)(false);
    const lastPoint = (0, import_react2.useRef)(null);
    const lastWidth = (0, import_react2.useRef)(2.2);
    const [signed, setSigned] = (0, import_react2.useState)(false);
    (0, import_react2.useEffect)(() => {
      const c = canvasRef.current;
      if (!c) return;
      const setup = () => {
        const ratio = window.devicePixelRatio || 1;
        const w = c.clientWidth;
        const h = c.clientHeight;
        if (!w || !h) return;
        c.width = w * ratio;
        c.height = h * ratio;
        const ctx = c.getContext("2d");
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = "#1e293b";
        ctx.fillStyle = "#1e293b";
      };
      setup();
      const ro = new ResizeObserver(setup);
      ro.observe(c);
      return () => ro.disconnect();
    }, []);
    const pos = (e) => {
      const r = canvasRef.current.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, t: e.timeStamp || performance.now(), p: e.pressure };
    };
    const strokeWidth = (pt, prev) => {
      const MIN_W = 0.8;
      const MAX_W = 3.4;
      let target;
      if (pt.p && pt.p > 0 && pt.p !== 0.5) {
        target = MIN_W + pt.p * (MAX_W - MIN_W);
      } else {
        const dt = Math.max(1, pt.t - prev.t);
        const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
        const speed = dist / dt;
        target = MAX_W - Math.min(1, speed / 3) * (MAX_W - MIN_W);
      }
      return lastWidth.current * 0.65 + target * 0.35;
    };
    const drawSegment = (ctx, a, b) => {
      const w = strokeWidth(b, a);
      lastWidth.current = w;
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(a.x, a.y, mid.x, mid.y);
      ctx.lineTo(mid.x, mid.y);
      ctx.stroke();
    };
    const onPointerDown = (e) => {
      if (e.button !== void 0 && e.button !== 0) return;
      e.preventDefault();
      try {
        canvasRef.current.setPointerCapture(e.pointerId);
      } catch {
      }
      drawing.current = true;
      const pt = pos(e);
      lastPoint.current = pt;
      lastWidth.current = 2.2;
      const ctx = canvasRef.current.getContext("2d");
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 1.1, 0, Math.PI * 2);
      ctx.fill();
      if (!signed) setSigned(true);
    };
    const onPointerMove = (e) => {
      if (!drawing.current) return;
      e.preventDefault();
      const ctx = canvasRef.current.getContext("2d");
      const events = typeof e.getCoalescedEvents === "function" && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e];
      for (const ev of events) {
        const pt = pos(ev);
        drawSegment(ctx, lastPoint.current, pt);
        lastPoint.current = pt;
      }
    };
    const onPointerUp = (e) => {
      if (!drawing.current) return;
      e.preventDefault();
      drawing.current = false;
      onChange?.(canvasRef.current.toDataURL("image/png"));
    };
    const clear = () => {
      const c = canvasRef.current;
      const ctx = c.getContext("2d");
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.restore();
      setSigned(false);
      onChange?.("");
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative border-2 border-dashed border-gray-300 rounded-lg bg-white overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "canvas",
          {
            ref: canvasRef,
            style: { height, width: "100%", touchAction: "none", cursor: "crosshair", display: "block" },
            onPointerDown,
            onPointerMove,
            onPointerUp,
            onPointerCancel: onPointerUp,
            onPointerLeave: onPointerUp
          }
        ),
        !signed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none text-gray-300 gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { size: 18 }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm", children: "Signer ici" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", onClick: clear, className: "mt-1 text-xs text-gray-500 hover:text-gray-800 inline-flex items-center gap-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eraser, { size: 12 }),
        " Effacer"
      ] })
    ] });
  };
  var SignaturePad_default = SignaturePad;

  // src/utils/feedback.js
  var counter = 0;
  var listeners = /* @__PURE__ */ new Set();
  var dismissTimers = /* @__PURE__ */ new Map();
  function emit(evt) {
    listeners.forEach((fn) => {
      try {
        fn(evt);
      } catch {
      }
    });
  }
  var DEFAULT_DURATION = {
    success: 5e3,
    info: 6e3,
    warning: 8e3,
    error: 9e3
  };
  function scheduleAutoDismiss(id, ms) {
    const prev = dismissTimers.get(id);
    if (prev) clearTimeout(prev);
    dismissTimers.set(
      id,
      setTimeout(() => {
        dismissTimers.delete(id);
        emit({ type: "dismiss", id });
      }, ms)
    );
  }
  function cancelAutoDismiss(id) {
    const prev = dismissTimers.get(id);
    if (prev) clearTimeout(prev);
    dismissTimers.delete(id);
  }
  var toast = {
    show(t) {
      const id = `toast-${++counter}`;
      const kind = t?.kind || "info";
      emit({
        type: "add",
        toast: {
          id,
          kind,
          title: String(t?.title || ""),
          detail: t?.detail != null ? String(t.detail) : "",
          progress: typeof t?.progress === "number" ? t.progress : null
        }
      });
      if (kind !== "running") scheduleAutoDismiss(id, t?.duration ?? DEFAULT_DURATION[kind] ?? 6e3);
      return id;
    },
    update(id, patch) {
      emit({ type: "update", id, patch });
      if (patch && patch.kind && patch.kind !== "running") {
        scheduleAutoDismiss(id, patch.duration ?? DEFAULT_DURATION[patch.kind] ?? 6e3);
      }
    },
    dismiss(id) {
      cancelAutoDismiss(id);
      emit({ type: "dismiss", id });
    },
    success(title, detail) {
      return this.show({ kind: "success", title, detail });
    },
    info(title, detail) {
      return this.show({ kind: "info", title, detail });
    },
    warning(title, detail) {
      return this.show({ kind: "warning", title, detail });
    },
    error(title, detail) {
      return this.show({ kind: "error", title, detail });
    },
    running(title, detail) {
      return this.show({ kind: "running", title, detail });
    }
  };
  function toastAlert(message) {
    const raw = String(message ?? "");
    const trimmed = raw.trim();
    let kind = "info";
    if (/^[✅✔]/u.test(trimmed)) kind = "success";
    else if (/^[⚠️⚠]/u.test(trimmed)) kind = "warning";
    else if (/^[❌⛔🚫]/u.test(trimmed) || /^erreur\b/i.test(trimmed)) kind = "error";
    else if (/^(vidange|intervention|planning|import|export)\b.*\b(effectuée?|envoyée?|généré|supprimé|terminé)/i.test(trimmed)) {
      kind = "success";
    }
    const title = trimmed.replace(/^[✅✔⚠️⚠❌⛔🚫ℹ️]+\s*/u, "") || trimmed;
    return toast.show({ kind, title });
  }

  // src/components/htc/HtcWarehouseModal.jsx
  var XLSX = __toESM(__require("xlsx"), 1);
  var import_jspdf = __require("jspdf");
  var import_html2canvas = __toESM(__require("html2canvas"), 1);
  var import_jsx_runtime2 = __require("react/jsx-runtime");
  var LOCATION_LABEL = { entrepot: "Entrep\xF4t", magasin: "Magasin (Buffer)" };
  var DIVERS_SITE_ID = "__DIVERS_SITES__";
  var DIVERS_SITE_LABEL = "DIVERS SITES";
  var TYPE_LABEL = { exit: "Sortie", entry: "Entr\xE9e", return: "Retour", recovery: "R\xE9cup\xE9ration", reinstatement: "R\xE9int\xE9gration", client_return: "Remise client", dotation: "Dotation", component: "Pr\xE9l\xE8vement", component_return: "Retour pr\xE9l\xE8v." };
  var TYPE_BON = { exit: "BON DE SORTIE", entry: "BON D'ENTR\xC9E", return: "BON DE RETOUR", recovery: "BON DE R\xC9CUP\xC9RATION", reinstatement: "BON DE R\xC9INT\xC9GRATION", client_return: "BON DE REMISE CLIENT", dotation: "FICHE DE DOTATION", component: "BON DE PR\xC9L\xC8VEMENT DE COMPOSANTS", component_return: "BON DE RETOUR DE COMPOSANTS" };
  var CONDITION_LABEL = { fonctionnel: "Fonctionnel", defectueux: "D\xE9fectueux", a_reparer: "\xC0 r\xE9parer", hs: "HS" };
  var STATUS_LABEL = {
    pending: "En attente",
    issued: "Trait\xE9e",
    rejected: "Refus\xE9e",
    cancelled: "Annul\xE9e",
    partial_return: "Retour partiel",
    returned: "Retourn\xE9e"
  };
  var STATUS_CLS = {
    pending: "bg-amber-100 text-amber-900 border-amber-200",
    issued: "bg-emerald-100 text-emerald-900 border-emerald-200",
    rejected: "bg-rose-100 text-rose-900 border-rose-200",
    cancelled: "bg-gray-100 text-gray-600 border-gray-200",
    partial_return: "bg-amber-100 text-amber-900 border-amber-200",
    returned: "bg-emerald-100 text-emerald-900 border-emerald-200"
  };
  var REQUESTER_ROLE_LABEL = {
    field_supervisor: "Field Supervisor",
    technician: "Technicien",
    htc_supervisor: "Superviseur Zonal HTC",
    htc_logistician: "Logisticien HTC",
    resp_ingenierie: "Responsable Ing\xE9nierie",
    service_ingenierie: "Service Ing\xE9nierie",
    resp_projets: "Responsable Projets",
    directeur_operations: "Directeur des Op\xE9rations",
    directeur_performance: "Directeur Performance",
    supplier_agent: "Agent fournisseur",
    manager: "Manager",
    warehouse: "Magasinier",
    admin: "Admin"
  };
  var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var fmtDate = (v) => {
    if (!v) return "\u2014";
    const d = new Date(String(v).length === 10 ? `${v}T00:00:00` : v);
    return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleDateString("fr-FR");
  };
  var BON_CSS = `
  *{box-sizing:border-box}
  body{font-family:'Segoe UI',Arial,sans-serif;color:#0f172a;padding:0;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .sheet{break-inside:avoid-page;page-break-inside:avoid}
  .top{display:flex;align-items:center;gap:14px;border:2.5px solid #1e3a5f;padding:8px 12px}
  .top img{height:104px;width:auto}
  .top .t{flex:1;text-align:center}
  .top .t .doc{font-size:19px;font-weight:800;color:#1e3a5f;letter-spacing:.3px}
  .top .t .sub{font-size:10.5px;color:#64748b;margin-top:2px}
  .num{text-align:right}
  .num .n{font-size:16px;font-weight:800;color:#b45309;font-family:Consolas,monospace}
  .num .d{font-size:10.5px;color:#64748b}
  .meta{display:grid;grid-template-columns:repeat(4,1fr);border:1.2px solid #475569;margin-top:14px}
  .meta>div{padding:6px 9px;border-right:1px solid #94a3b8}
  .meta>div:last-child{border-right:none}
  .meta .l{font-size:8.5px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;color:#64748b}
  .meta .v{font-size:11.5px;font-weight:700;margin-top:2px}
  table{width:100%;border-collapse:collapse;margin-top:14px;border:1.2px solid #475569}
  th{font-size:9px;text-transform:uppercase;letter-spacing:.6px;color:#1e293b;background:#eef2f7;text-align:center;padding:6px 9px;border-bottom:1.2px solid #475569}
  th.d{text-align:left}
  td{padding:6px 9px;font-size:11px;border-bottom:1px solid #e2e8f0;vertical-align:top}
  td.c{text-align:center}
  td.desig{text-align:justify;text-justify:inter-word}
  .reason{margin-top:12px;font-size:10.5px}
  .reason b{color:#1e293b}
  .sign{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-top:26px}
  .sign .b{border-top:1.2px solid #475569;padding-top:6px;font-size:9px;color:#475569;text-align:center;min-height:70px}
  .sign .b .signame{font-family:'Segoe Script','Brush Script MT',cursive;font-size:14px;color:#0f172a;margin-bottom:3px;min-height:18px}
  .sign .b .signer{font-size:8px;color:#64748b;margin-top:3px}
  .foot{margin-top:14px;font-size:8.5px;color:#94a3b8;text-align:center}
  tr{break-inside:avoid;page-break-inside:avoid}
  .meta,.sign,.foot{break-inside:avoid;page-break-inside:avoid}
  .cut{margin-top:4mm;padding-top:1.5mm;border-top:1.6px dashed #94a3b8;display:flex;align-items:center;justify-content:space-between;color:#94a3b8;break-inside:avoid}
  .cut .cis{font-size:15px;letter-spacing:2px}
  .cut .lbl{font-size:8px;letter-spacing:.8px;text-transform:uppercase}
`;
  function bonInnerHtml(mv) {
    const typeLabel = TYPE_BON[mv.type] || "BON";
    const senderLabel = mv.senderType === "htc" ? "Client HTC" : mv.senderType === "supplier" ? "Fournisseur" : "";
    const senderFull = [senderLabel, mv.requesterName].filter(Boolean).join(" \xB7 ") || "\u2014";
    const HEADS = {
      entry: ["Date", "D\xE9signation", "Quantit\xE9", "Client / Fournisseur", "N\xB0 SMR", "B\xE9n\xE9ficiaire"],
      exit: ["Date", "D\xE9signation", "Quantit\xE9", "Demandeur", "N\xB0 SWO", "Destination"],
      return: ["Date", "D\xE9signation", "Quantit\xE9", "Agent", "N\xB0 BS", "Provenance"],
      recovery: ["Date", "D\xE9signation", "Quantit\xE9", "Condition", "Site", "Ramen\xE9 par"],
      reinstatement: ["Date", "D\xE9signation", "Quantit\xE9", "\xC9tat d\u2019origine", "R\xE9par\xE9 par", "Destination"],
      client_return: ["Date", "D\xE9signation", "Quantit\xE9", "\xC9tat", "Remis par", "B\xE9n\xE9ficiaire"],
      dotation: ["Date", "D\xE9signation", "Quantit\xE9", "Agent dot\xE9", "Fonction", "N\xB0 SWO"],
      component: ["Date", "Composant", "Quantit\xE9", "GE source", "R\xE9f. GE", "Destination"],
      component_return: ["Date", "Composant", "Quantit\xE9", "GE source", "N\xB0 PC", "Provenance"]
    };
    const heads = HEADS[mv.type] || ["Date", "D\xE9signation", "Quantit\xE9", "Lieu", "", ""];
    const cells = (l) => {
      if (mv.type === "component" || mv.type === "component_return") {
        const base2 = `<td class="c">${esc(fmtDate(mv.movementDate))}</td><td class="desig">${esc(l.component)}</td><td class="c">${l.qty}</td>`;
        if (mv.type === "component") {
          const destTxt = l.dest === "stock" ? "Stock Entrep\xF4t" : l.dest === "mounted" ? `GE ${l.destItemName || "\u2014"}${l.destRef ? ` \xB7 ${l.destRef}` : ""}` : mv.beneficiary || mv.requesterName || "\u2014";
          return `${base2}<td class="c">${esc(l.sourceItemName || "\u2014")}</td><td class="c">${esc(l.sourceRef || "\u2014")}</td><td class="c">${esc(destTxt)}</td>`;
        }
        return `${base2}<td class="c">${esc(l.sourceItemName || "\u2014")}</td><td class="c">${esc(mv.returnOfNumber || "\u2014")}</td><td class="c">${esc(mv.provenance || mv.siteName || "\u2014")}</td>`;
      }
      const base = `<td class="c">${esc(fmtDate(mv.movementDate))}</td><td class="desig">${esc(l.itemName)}</td><td class="c">${l.qty}</td>`;
      if (mv.type === "entry") return `${base}<td class="c">${esc(senderFull)}</td><td class="c">${esc(mv.smrNumber || "\u2014")}</td><td class="c">${esc(mv.beneficiary || "Magasin STHIC")}</td>`;
      if (mv.type === "exit") return `${base}<td class="c">${esc(mv.requesterName || "\u2014")}</td><td class="c">${esc(mv.swoNumber || "\u2014")}</td><td class="c">${esc(mv.siteName || "\u2014")}</td>`;
      if (mv.type === "dotation") return `${base}<td class="c">${esc(mv.beneficiary || "\u2014")}</td><td class="c">${esc(REQUESTER_ROLE_LABEL[mv.beneficiaryRole] || mv.beneficiaryRole || "\u2014")}</td><td class="c">${esc(mv.swoNumber || "\u2014")}</td>`;
      if (mv.type === "return") return `${base}<td class="c">${esc(mv.agentName || mv.requesterName || "\u2014")}</td><td class="c">${esc(mv.returnOfNumber || "\u2014")}</td><td class="c">${esc(mv.provenance || mv.siteName || "\u2014")}</td>`;
      if (mv.type === "recovery") return `${base}<td class="c">${esc(CONDITION_LABEL[l.condition] || "Fonctionnel")}</td><td class="c">${esc(mv.siteName || "\u2014")}</td><td class="c">${esc(mv.agentName || mv.requesterName || "\u2014")}</td>`;
      if (mv.type === "reinstatement") return `${base}<td class="c">${esc(CONDITION_LABEL[l.condition] || "\u2014")}</td><td class="c">${esc(mv.agentName || "\u2014")}</td><td class="c">Stock disponible</td>`;
      if (mv.type === "client_return") return `${base}<td class="c">${esc(CONDITION_LABEL[l.condition] || "\u2014")}</td><td class="c">${esc(mv.agentName || "\u2014")}</td><td class="c">${esc(mv.beneficiary || "Client HTC")}</td>`;
      return `${base}<td class="c">${esc(LOCATION_LABEL[l.location] || l.location || "\u2014")}</td><td class="c" colspan="2"></td>`;
    };
    const isComp = mv.type === "component" || mv.type === "component_return";
    const rows = (isComp ? mv.componentLines || [] : mv.lines || []).map((l) => `<tr>${cells(l)}</tr>`).join("");
    const whoLabel = mv.type === "entry" ? "Exp\xE9diteur" : mv.type === "return" ? "Agent" : mv.type === "recovery" ? "Ramen\xE9 par" : mv.type === "reinstatement" ? "R\xE9par\xE9 par" : mv.type === "client_return" ? "Remis par" : mv.type === "dotation" ? "Dot\xE9 par" : mv.type === "component" ? "Pr\xE9lev\xE9 par" : mv.type === "component_return" ? "Retourn\xE9 par" : "Demandeur";
    const whoVal = mv.type === "entry" ? senderFull : mv.agentName || mv.requesterName || "\u2014";
    const destLabel = mv.type === "recovery" ? "Site de r\xE9cup\xE9ration" : mv.type === "return" ? "Provenance" : mv.type === "client_return" ? "B\xE9n\xE9ficiaire" : mv.type === "dotation" ? "Agent dot\xE9" : mv.type === "component" ? "Receveur / Destination" : mv.type === "component_return" ? "Retour de" : "Destination";
    const destVal = mv.type === "reinstatement" ? `Stock disponible \u2014 ${LOCATION_LABEL[mv.location] || mv.location || "Entrep\xF4t"}` : mv.type === "client_return" ? mv.beneficiary || "Client HTC" : mv.type === "dotation" ? [mv.beneficiary || "\u2014", REQUESTER_ROLE_LABEL[mv.beneficiaryRole] || mv.beneficiaryRole || ""].filter(Boolean).join(" \xB7 ") : mv.type === "component" ? [mv.beneficiary || mv.requesterName || "\u2014", mv.siteName || ""].filter(Boolean).join(" \u2192 ") : mv.type === "component_return" ? mv.returnOfNumber || "\u2014" : mv.provenance || mv.siteName || "\u2014";
    const roleVal = REQUESTER_ROLE_LABEL[mv.requesterRole] || mv.requesterRole || "\u2014";
    const metaCells = mv.type === "entry" ? [["Exp\xE9diteur", senderFull], ["Fonction", roleVal], ["B\xE9n\xE9ficiaire", mv.beneficiary || "Magasin STHIC"]] : mv.type === "reinstatement" ? [["Origine", "Entrep\xF4t (Retour Site)"], [whoLabel, whoVal], ["Fonction", roleVal], [destLabel, destVal]] : mv.type === "client_return" ? [["Lieu", "Entrep\xF4t (Retour Site)"], [whoLabel, whoVal], ["Fonction", roleVal], [destLabel, destVal]] : [["Lieu", LOCATION_LABEL[mv.location] || mv.location || "\u2014"], [whoLabel, whoVal], ["Fonction", roleVal], [destLabel, destVal]];
    const sig = mv.signatureImage ? `<img src="${mv.signatureImage}" alt="signature" style="max-height:52px;max-width:180px"/>` : mv.signatureName ? `<div class="signame">${esc(mv.signatureName)}</div>` : "\u2014";
    const firstSigLabel = mv.type === "recovery" ? "de qui ram\xE8ne" : mv.type === "return" ? "de l\u2019agent" : mv.type === "entry" ? "du r\xE9ceptionnaire" : mv.type === "reinstatement" ? "du r\xE9parateur" : mv.type === "client_return" ? "de l\u2019agent remiseur" : "du demandeur";
    const beneficiaryVal = mv.type === "entry" ? mv.beneficiary || "Magasin STHIC" : mv.type === "return" || mv.type === "component_return" || mv.type === "recovery" ? "Magasin STHIC" : mv.type === "reinstatement" ? "Stock STHIC" : mv.type === "client_return" ? mv.beneficiary || "Client HTC" : mv.beneficiary || mv.requesterName || "\u2014";
    const beneficiaryLabel = mv.type === "dotation" ? "de l\u2019agent b\xE9n\xE9ficiaire" : mv.type === "client_return" ? "du b\xE9n\xE9ficiaire HTC" : "du b\xE9n\xE9ficiaire";
    return `
  <div class="top">
    <img src="${location.origin}/Logo_sthic.png" alt="STHIC"/>
    <div class="t"><div class="doc">${esc(typeLabel)} \u2014 MAT\xC9RIEL HTC</div><div class="sub">STHIC \xB7 Magasin &amp; Stocks HTC</div></div>
    <div class="num"><div class="n">${esc(mv.number)}</div><div class="d">Date : ${esc(fmtDate(mv.movementDate))}</div></div>
  </div>
  <div class="meta" style="grid-template-columns:repeat(${metaCells.length},1fr)">
    ${metaCells.map(([l, v]) => `<div><div class="l">${l}</div><div class="v">${esc(v)}</div></div>`).join("")}
  </div>
  <table>
    <thead><tr>${heads.map((h, i) => `<th${i === 1 ? ' class="d"' : ""}>${h}</th>`).join("")}</tr></thead>
    <tbody>${rows}</tbody>
  </table>
  ${mv.reason ? `<div class="reason"><b>Motif :</b> ${esc(mv.reason)}</div>` : ""}
  ${mv.returnOfNumber ? `<div class="reason"><b>Retour de :</b> ${esc(mv.returnOfNumber)}</div>` : ""}
  <div class="sign">
    <div class="b">${sig}Signature ${firstSigLabel}</div>
    <div class="b"><div class="signame">&nbsp;</div>Signature ${beneficiaryLabel}<div class="signer">Nom : ${esc(beneficiaryVal)}</div></div>
    <div class="b"><div class="signame">&nbsp;</div>Signature du magasinier<div class="signer">Nom : ${esc(mv.createdByName || "\u2014")}</div></div>
  </div>
  <div class="foot">Document g\xE9n\xE9r\xE9 le ${esc((/* @__PURE__ */ new Date()).toLocaleDateString("fr-FR"))} \xB7 STHIC \u2014 Gestion Maintenance &amp; Vidanges</div>
  <div class="cut"><span class="cis">&#9986;</span><span class="lbl">Zone de d\xE9coupe</span><span class="cis">&#9986;</span></div>`;
  }
  function printBon(mv) {
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(mv.number)}</title><style>@page{size:A4;margin:9mm}
${BON_CSS}</style></head><body><div class="sheet">${bonInnerHtml(mv)}</div></body></html>`;
    const iframe = document.createElement("iframe");
    iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
    document.body.appendChild(iframe);
    iframe.contentDocument.open();
    iframe.contentDocument.write(html);
    iframe.contentDocument.close();
    setTimeout(() => {
      try {
        iframe.contentWindow.print();
      } finally {
        setTimeout(() => iframe.remove(), 800);
      }
    }, 250);
  }
  async function bonPdf(mv) {
    const iframe = document.createElement("iframe");
    iframe.style.cssText = "position:fixed;left:-10000px;top:0;width:740px;height:1200px;border:0;visibility:hidden";
    document.body.appendChild(iframe);
    try {
      iframe.contentDocument.open();
      iframe.contentDocument.write(
        `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BON_CSS}
.sheet{width:740px;overflow:hidden}</style></head><body><div class="sheet">${bonInnerHtml(mv)}</div></body></html>`
      );
      iframe.contentDocument.close();
      const idoc = iframe.contentDocument;
      await Promise.all([...idoc.images].map((img) => img.complete ? Promise.resolve() : new Promise((res) => {
        img.onload = res;
        img.onerror = res;
      })));
      const sheet = idoc.querySelector(".sheet");
      const canvas = await (0, import_html2canvas.default)(sheet, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
        logging: false,
        windowWidth: 740,
        width: sheet.offsetWidth
      });
      const sheetRect = sheet.getBoundingClientRect();
      const cut = idoc.querySelector(".cut");
      const cutBottom = cut ? cut.getBoundingClientRect().bottom - sheetRect.top : sheetRect.height;
      const cropPx = Math.min(canvas.height, Math.round(cutBottom * (canvas.height / sheetRect.height)));
      const out = document.createElement("canvas");
      out.width = canvas.width;
      out.height = cropPx;
      out.getContext("2d").drawImage(canvas, 0, 0, canvas.width, cropPx, 0, 0, canvas.width, cropPx);
      const wMm = 192;
      const hMm = out.height / out.width * wMm;
      const hPage = hMm + 18;
      const pdf = new import_jspdf.jsPDF({ orientation: hPage >= 210 ? "portrait" : "landscape", unit: "mm", format: [210, hPage] });
      pdf.addImage(out.toDataURL("image/jpeg", 0.92), "JPEG", 9, 9, wMm, hMm);
      const blob = pdf.output("blob");
      const url = URL.createObjectURL(blob);
      const win = window.open(url, "_blank");
      if (win) {
        setTimeout(() => URL.revokeObjectURL(url), 12e4);
        return;
      }
      URL.revokeObjectURL(url);
      const file = new File([blob], `${mv.number}.pdf`, { type: "application/pdf" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: mv.number });
          return;
        } catch {
        }
      }
      pdf.save(`${mv.number}.pdf`);
    } finally {
      iframe.remove();
    }
  }
  var compBlankSpec = () => ({ spec: { catId: "", subId: "", attrs: {} }, qty: 1 });
  var ComponentLinesEditor = ({ lines, setLines, disabled, inputCls, taxonomy, items, onAddOption }) => {
    const addLine = () => setLines([...lines, compBlankSpec()]);
    const setLine = (i, patch) => setLines(lines.map((l, idx) => idx === i ? { ...l, ...patch } : l));
    const removeLine = (i) => setLines(lines.filter((_, idx) => idx !== i));
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2", children: [
      lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-gray-200 rounded-lg p-2.5 bg-gray-50/60", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          ItemSpecPicker,
          {
            taxonomy,
            items,
            onAddOption,
            disabled,
            inputCls,
            value: l.spec,
            onChange: (spec) => setLine(i, { spec })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-2 mt-2 justify-end", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[10px] font-bold uppercase tracking-wide text-gray-400", children: "Qt\xE9" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "number", min: "1", className: `${inputCls} w-24 text-center`, value: l.qty, onChange: (e) => setLine(i, { qty: e.target.value }), disabled }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "text-gray-400 hover:text-rose-500 font-bold text-lg disabled:opacity-40", onClick: () => removeLine(i), disabled: disabled || lines.length <= 1, children: "\xD7" })
        ] })
      ] }, i)),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", onClick: addLine, disabled, className: "text-xs font-semibold text-indigo-700 hover:text-indigo-900 disabled:opacity-40", children: "+ Ajouter un composant" })
    ] });
  };
  var LinesEditor = ({ items, lines, setLines, disabled }) => {
    const addLine = () => setLines([...lines, { itemId: "", qty: 1 }]);
    const setLine = (i, patch) => setLines(lines.map((l, idx) => idx === i ? { ...l, ...patch } : l));
    const rmLine = (i) => setLines(lines.filter((_, idx) => idx !== i));
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col sm:flex-row gap-2 mb-2 sm:items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full sm:flex-1 sm:min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          ComboSelect,
          {
            className: "w-full border border-gray-300 rounded-lg px-2 py-2 text-sm bg-white disabled:opacity-60",
            value: l.itemId,
            disabled,
            onChange: (v) => setLine(i, { itemId: v }),
            placeholder: "\u2014 Choisir un article \u2014",
            options: items.map((it) => ({
              id: String(it.id),
              label: it.name,
              sub: `${LOCATION_LABEL[it.location] || it.location}${it.stock != null ? ` \xB7 stock ${it.stock}` : ""}`
            }))
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "sm:hidden text-[11px] font-bold uppercase tracking-wide text-gray-500", children: "Qt\xE9" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              type: "number",
              min: "1",
              max: "10000",
              value: l.qty,
              disabled,
              onChange: (e) => setLine(i, { qty: e.target.value }),
              className: "w-20 border border-gray-300 rounded-lg px-2 py-2 text-sm text-center"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              onClick: () => rmLine(i),
              disabled: disabled || lines.length <= 1,
              className: "p-2 text-gray-400 hover:text-rose-600 disabled:opacity-40",
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Trash2, { size: 16 })
            }
          )
        ] })
      ] }, i)),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          onClick: addLine,
          disabled,
          className: "text-sm text-indigo-700 font-semibold hover:underline inline-flex items-center gap-1 disabled:opacity-40",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Plus, { size: 14 }),
            " Ajouter un article"
          ]
        }
      )
    ] });
  };
  var RecoveryLinesEditor = ({ items, lines, setLines, disabled, inputCls, initial = false, taxonomy, onAddOption }) => {
    const blank = { mode: "existing", itemId: "", qty: 1, condition: "fonctionnel", location: "entrepot", spec: { catId: "", subId: "", attrs: {} }, newLocation: "entrepot" };
    const addLine = () => setLines([...lines, { ...blank }]);
    const setLine = (i, patch) => setLines(lines.map((l, idx) => idx === i ? { ...l, ...patch } : l));
    const rmLine = (i) => setLines(lines.filter((_, idx) => idx !== i));
    const sub = "block text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-0.5";
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2", children: [
      lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-gray-200 rounded-lg p-2.5 bg-gray-50/60", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "inline-flex rounded-md border border-gray-300 overflow-hidden text-[11px] font-semibold", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                disabled,
                onClick: () => setLine(i, { mode: "existing" }),
                className: `px-2.5 py-1 ${l.mode !== "new" ? "bg-indigo-600 text-white" : "bg-white text-gray-500"}`,
                children: "Article existant"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                disabled,
                onClick: () => setLine(i, { mode: "new" }),
                className: `px-2.5 py-1 ${l.mode === "new" ? "bg-indigo-600 text-white" : "bg-white text-gray-500"}`,
                children: "Nouvel article"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              onClick: () => rmLine(i),
              disabled: disabled || lines.length <= 1,
              className: "ml-auto p-1.5 text-gray-400 hover:text-rose-600 disabled:opacity-40",
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Trash2, { size: 15 })
            }
          )
        ] }),
        l.mode === "new" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            ItemSpecPicker,
            {
              taxonomy,
              items,
              onAddOption,
              disabled,
              inputCls,
              value: l.spec,
              onChange: (v) => setLine(i, { spec: v })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "grid sm:grid-cols-[9.5rem_1fr] gap-2 mt-2", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: sub, children: "Lieu" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "select",
              {
                className: inputCls,
                value: !initial || l.condition !== "fonctionnel" ? "entrepot" : l.newLocation,
                disabled: disabled || !initial || l.condition !== "fonctionnel",
                onChange: (e) => setLine(i, { newLocation: e.target.value }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "entrepot", children: "Entrep\xF4t" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "magasin", children: "Magasin (Buffer)" })
                ]
              }
            )
          ] }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-[1fr_9.5rem] gap-2 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: sub, children: "Article" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              ComboSelect,
              {
                className: inputCls,
                value: l.itemId,
                disabled,
                onChange: (v) => {
                  const it = items.find((x) => String(x.id) === String(v));
                  setLine(i, { itemId: v, location: it?.location || l.location || "entrepot" });
                },
                placeholder: "\u2014 Choisir un article \u2014",
                options: items.map((it) => ({ id: String(it.id), label: it.name, sub: LOCATION_LABEL[it.location] || it.location }))
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: sub, children: "Lieu d'entr\xE9e" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "select",
              {
                className: inputCls,
                value: !initial || l.condition !== "fonctionnel" ? "entrepot" : l.location || "entrepot",
                disabled: disabled || !initial || l.condition !== "fonctionnel",
                onChange: (e) => setLine(i, { location: e.target.value }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "entrepot", children: "Entrep\xF4t" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "magasin", children: "Magasin (Buffer)" })
                ]
              }
            ),
            !initial && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-gray-400 mt-0.5", children: "Tout retour de site va \xE0 l'Entrep\xF4t" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid grid-cols-[6rem_1fr] gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: sub, children: "Quantit\xE9" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "number", min: "1", max: "10000", className: `${inputCls} text-center`, value: l.qty, disabled, onChange: (e) => setLine(i, { qty: e.target.value }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: sub, children: "Condition" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("select", { className: inputCls, value: l.condition, disabled, onChange: (e) => setLine(i, { condition: e.target.value }), children: Object.entries(CONDITION_LABEL).map(([v, lab]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: v, children: lab }, v)) }),
            l.condition !== "fonctionnel" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] font-semibold text-stone-500 mt-1", children: "\u2192 stock\xE9 \xE0 l'Entrep\xF4t (Retour Site)" }),
            l.condition === "fonctionnel" && !initial && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] font-semibold text-stone-500 mt-1", children: "\u2192 Entrep\xF4t \u2014 seconde main distribuable" })
          ] })
        ] })
      ] }, i)),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          onClick: addLine,
          disabled,
          className: "text-sm text-indigo-700 font-semibold hover:underline inline-flex items-center gap-1 disabled:opacity-40",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Plus, { size: 14 }),
            " Ajouter une ligne"
          ]
        }
      )
    ] });
  };
  var EntryLinesEditor = ({ items, lines, setLines, disabled, inputCls, taxonomy, onAddOption }) => {
    const blank = { mode: "existing", itemId: "", qty: 1, location: "magasin", spec: { catId: "", subId: "", attrs: {} }, newLocation: "magasin" };
    const addLine = () => setLines([...lines, { ...blank }]);
    const setLine = (i, patch) => setLines(lines.map((l, idx) => idx === i ? { ...l, ...patch } : l));
    const rmLine = (i) => setLines(lines.filter((_, idx) => idx !== i));
    const sub = "block text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-0.5";
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2", children: [
      lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-gray-200 rounded-lg p-2.5 bg-gray-50/60", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "inline-flex rounded-md border border-gray-300 overflow-hidden text-[11px] font-semibold", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                disabled,
                onClick: () => setLine(i, { mode: "existing" }),
                className: `px-2.5 py-1 ${l.mode !== "new" ? "bg-indigo-600 text-white" : "bg-white text-gray-500"}`,
                children: "Article existant"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                disabled,
                onClick: () => setLine(i, { mode: "new" }),
                className: `px-2.5 py-1 ${l.mode === "new" ? "bg-indigo-600 text-white" : "bg-white text-gray-500"}`,
                children: "Nouvel article"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              onClick: () => rmLine(i),
              disabled: disabled || lines.length <= 1,
              className: "ml-auto p-1.5 text-gray-400 hover:text-rose-600 disabled:opacity-40",
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Trash2, { size: 15 })
            }
          )
        ] }),
        l.mode === "new" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            ItemSpecPicker,
            {
              taxonomy,
              items,
              onAddOption,
              disabled,
              inputCls,
              value: l.spec,
              onChange: (v) => setLine(i, { spec: v })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-[9.5rem_6rem] gap-2 mt-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: sub, children: "Lieu d'entr\xE9e" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: inputCls, value: l.newLocation, disabled, onChange: (e) => setLine(i, { newLocation: e.target.value }), children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "magasin", children: "Magasin (Buffer)" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "entrepot", children: "Entrep\xF4t" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-gray-400 mt-0.5", children: "Entrep\xF4t = exception mat\xE9riel volumineux" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: sub, children: "Quantit\xE9" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "input",
                {
                  type: "number",
                  min: "1",
                  max: "10000",
                  className: `${inputCls} text-center`,
                  value: l.qty,
                  disabled,
                  onChange: (e) => setLine(i, { qty: e.target.value })
                }
              )
            ] })
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-[1fr_9.5rem_6rem] gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: sub, children: "Article" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              ComboSelect,
              {
                className: inputCls,
                value: l.itemId,
                disabled,
                onChange: (v) => setLine(i, { itemId: v, location: l.location || "magasin" }),
                placeholder: "\u2014 Choisir un article \u2014",
                options: items.map((it) => ({
                  id: String(it.id),
                  label: it.name,
                  sub: `${LOCATION_LABEL[it.location] || it.location}${it.stock != null ? ` \xB7 stock ${it.stock}` : ""}`
                }))
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: sub, children: "Lieu d'entr\xE9e" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: inputCls, value: l.location || "magasin", disabled, onChange: (e) => setLine(i, { location: e.target.value }), children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "magasin", children: "Magasin (Buffer)" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "entrepot", children: "Entrep\xF4t" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-gray-400 mt-0.5", children: "Entrep\xF4t = exception mat\xE9riel volumineux" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: sub, children: "Quantit\xE9" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                type: "number",
                min: "1",
                max: "10000",
                className: `${inputCls} text-center`,
                value: l.qty,
                disabled,
                onChange: (e) => setLine(i, { qty: e.target.value })
              }
            )
          ] })
        ] })
      ] }, i)),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          onClick: addLine,
          disabled,
          className: "text-sm text-indigo-700 font-semibold hover:underline inline-flex items-center gap-1 disabled:opacity-40",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Plus, { size: 14 }),
            " Ajouter un article"
          ]
        }
      )
    ] });
  };
  var normTxt = (v) => String(v || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  var stockAtLocation = (it, loc) => {
    const v = it?.stockByLocation?.[loc];
    if (v !== void 0 && v !== null) return Number(v) || 0;
    return String(it?.location || "") === loc ? Number(it?.stock) || 0 : 0;
  };
  var ComboSelect = ({ options, value, onChange, placeholder = "\u2014 Choisir \u2014", className = "", disabled = false, onAddNew = null }) => {
    const [open, setOpen] = (0, import_react3.useState)(false);
    const [q, setQ] = (0, import_react3.useState)("");
    const boxRef = (0, import_react3.useRef)(null);
    const [adding, setAdding] = (0, import_react3.useState)(false);
    const selected = options.find((o) => String(o.id) === String(value));
    const filtered = q.trim() ? options.filter((o) => normTxt(o.label).includes(normTxt(q)) || normTxt(o.sub).includes(normTxt(q)) || normTxt(o.id).includes(normTxt(q))) : options;
    (0, import_react3.useEffect)(() => {
      if (!open) return void 0;
      const onDocDown = (e) => {
        if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
      };
      document.addEventListener("mousedown", onDocDown);
      document.addEventListener("touchstart", onDocDown);
      return () => {
        document.removeEventListener("mousedown", onDocDown);
        document.removeEventListener("touchstart", onDocDown);
      };
    }, [open]);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative", ref: boxRef, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            className,
            style: { paddingRight: "1.75rem" },
            placeholder,
            disabled,
            value: open ? q : selected?.label || "",
            onFocus: () => {
              if (!disabled) {
                setOpen(true);
                setQ("");
              }
            },
            onChange: (e) => {
              setQ(e.target.value);
              setOpen(true);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ChevronDown, { size: 14, className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" })
      ] }),
      open && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "absolute z-[70] mt-1 left-0 right-0 max-h-56 overflow-auto bg-white border border-gray-200 rounded-lg shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "w-full text-left px-3 py-2 text-xs text-gray-400 hover:bg-gray-50",
            onClick: () => {
              onChange("");
              setOpen(false);
            },
            children: placeholder
          }
        ),
        filtered.map((o) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            type: "button",
            className: `w-full text-left px-3 py-2 text-sm hover:bg-indigo-50 ${String(o.id) === String(value) ? "bg-indigo-50 font-semibold text-indigo-800" : "text-gray-800"}`,
            onClick: () => {
              onChange(String(o.id));
              setOpen(false);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "leading-tight", children: o.label }),
              o.sub ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-gray-400 leading-tight", children: o.sub }) : null
            ]
          },
          o.id
        )),
        onAddNew && q.trim() && !options.some((o) => normTxt(o.label) === normTxt(q)) && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            disabled: adding,
            className: "w-full text-left px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 border-t border-gray-100 disabled:opacity-50",
            onClick: async () => {
              setAdding(true);
              try {
                const v = await onAddNew(q.trim());
                if (v) {
                  onChange(v);
                  setOpen(false);
                  setQ("");
                }
              } finally {
                setAdding(false);
              }
            },
            children: adding ? "Ajout\u2026" : `+ Ajouter \xAB ${q.trim()} \xBB \xE0 la liste`
          }
        ),
        !filtered.length && !onAddNew && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "px-3 py-3 text-xs text-gray-400", children: "Aucun r\xE9sultat." })
      ] })
    ] });
  };
  var specSub = (spec, taxonomy) => {
    for (const c of taxonomy || []) {
      const s = (c.subcategories || []).find((x) => x.id === spec?.subId);
      if (s) return s;
    }
    return null;
  };
  var specName = (spec, taxonomy) => {
    const s = specSub(spec, taxonomy);
    if (!s) return "";
    return [s.label, ...(s.fields || []).map((f) => String(spec?.attrs?.[f.id] || "").trim()).filter(Boolean)].join(" ");
  };
  var specComplete = (spec, taxonomy) => {
    const s = specSub(spec, taxonomy);
    return !!s && (s.fields || []).every((f) => String(spec?.attrs?.[f.id] || "").trim());
  };
  var ItemSpecPicker = ({ taxonomy, value, onChange, items = [], onAddOption, disabled, inputCls }) => {
    const spec = value || { catId: "", subId: "", attrs: {} };
    const cat = (taxonomy || []).find((c) => c.id === spec.catId);
    const sub = specSub(spec, taxonomy);
    const fields = sub?.fields || [];
    const generated = specName(spec, taxonomy);
    const existing = specComplete(spec, taxonomy) ? items.find((i) => normTxt(i.name) === normTxt(generated)) : null;
    const subCls = "block text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-0.5";
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: subCls, children: "Cat\xE9gorie *" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "select",
            {
              className: inputCls,
              value: spec.catId || "",
              disabled,
              onChange: (e) => onChange({ catId: e.target.value, subId: "", attrs: {} }),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "", children: "\u2014 Choisir \u2014" }),
                (taxonomy || []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: c.id, children: c.label }, c.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: subCls, children: "Sous-cat\xE9gorie *" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            ComboSelect,
            {
              className: inputCls,
              value: spec.subId || "",
              disabled: disabled || !cat,
              onChange: (v) => onChange({ ...spec, subId: v, attrs: {} }),
              placeholder: "\u2014 Choisir \u2014",
              options: (cat?.subcategories || []).map((s) => ({ id: s.id, label: s.label, sub: s.unit !== "pi\xE8ce" ? `unit\xE9 : ${s.unit}` : "" }))
            }
          )
        ] })
      ] }),
      sub && fields.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `grid gap-2 ${fields.length > 1 ? "sm:grid-cols-2" : ""}`, children: fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: subCls, children: [
          f.label,
          " *"
        ] }),
        f.free ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            className: inputCls,
            value: spec.attrs?.[f.id] || "",
            disabled,
            placeholder: "Saisie libre",
            onChange: (e) => onChange({ ...spec, attrs: { ...spec.attrs || {}, [f.id]: e.target.value } })
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          ComboSelect,
          {
            className: inputCls,
            value: spec.attrs?.[f.id] || "",
            disabled,
            onChange: (v) => onChange({ ...spec, attrs: { ...spec.attrs || {}, [f.id]: v } }),
            placeholder: "\u2014 Choisir \u2014",
            options: (f.options || []).map((o) => ({ id: o.value, label: o.value })),
            onAddNew: onAddOption ? (q) => onAddOption(f.id, q) : null
          }
        )
      ] }, f.id)) }),
      generated && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[11px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "font-semibold text-gray-600", children: [
          "\u2192 D\xE9signation : \xAB ",
          generated,
          " \xBB"
        ] }),
        existing && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ml-2 font-bold text-amber-700", children: "D\xE9j\xE0 au catalogue \u2014 l'article existant sera utilis\xE9" })
      ] })
    ] });
  };
  var SignBlock = ({ sigImg, setSigImg, sigName, setSigName }) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SignaturePad_default, { onChange: setSigImg }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "input",
        {
          type: "text",
          value: sigName,
          onChange: (e) => setSigName(e.target.value),
          placeholder: "\u2026ou tapez le nom du signataire",
          className: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
        }
      ),
      sigImg && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[11px] text-emerald-700 mt-1", children: "Signature dessin\xE9e enregistr\xE9e \u2713" })
    ] })
  ] });
  var HtcWarehouseModal = ({ open, onClose, apiFetchJson, isManager, sites = [], initialTab = "stock", initialStockLoc = "entrepot", initialStockFilter = "all", initialMovementType = "all" }) => {
    const [tab, setTab] = (0, import_react3.useState)(initialTab);
    const [items, setItems] = (0, import_react3.useState)([]);
    const [requests, setRequests] = (0, import_react3.useState)([]);
    const [pendingCount, setPendingCount] = (0, import_react3.useState)(0);
    const [movements, setMovements] = (0, import_react3.useState)([]);
    const [stats, setStats] = (0, import_react3.useState)(null);
    const [busy, setBusy] = (0, import_react3.useState)(false);
    const [stockLoc, setStockLoc] = (0, import_react3.useState)(initialStockLoc);
    const [stockView, setStockView] = (0, import_react3.useState)("cards");
    const [stockQ, setStockQ] = (0, import_react3.useState)("");
    const [stockFilter, setStockFilter] = (0, import_react3.useState)(initialStockFilter);
    const [agents, setAgents] = (0, import_react3.useState)([]);
    const [expDs, setExpDs] = (0, import_react3.useState)("bons");
    const [expType, setExpType] = (0, import_react3.useState)("all");
    const [expFrom, setExpFrom] = (0, import_react3.useState)("");
    const [expTo, setExpTo] = (0, import_react3.useState)("");
    const [expBusy, setExpBusy] = (0, import_react3.useState)(false);
    const [mvType, setMvType] = (0, import_react3.useState)(initialMovementType);
    const [mvLoc, setMvLoc] = (0, import_react3.useState)("all");
    const [mvQ, setMvQ] = (0, import_react3.useState)("");
    const [mvFrom, setMvFrom] = (0, import_react3.useState)("");
    const [mvTo, setMvTo] = (0, import_react3.useState)("");
    const [formOpen, setFormOpen] = (0, import_react3.useState)(false);
    const [formLines, setFormLines] = (0, import_react3.useState)([{ itemId: "", qty: 1 }]);
    const [formSite, setFormSite] = (0, import_react3.useState)("");
    const [formSiteIds, setFormSiteIds] = (0, import_react3.useState)([]);
    const [formKind, setFormKind] = (0, import_react3.useState)("site");
    const [formComps, setFormComps] = (0, import_react3.useState)([compBlankSpec()]);
    const [dotAgentId, setDotAgentId] = (0, import_react3.useState)("");
    const [dotAgentName, setDotAgentName] = (0, import_react3.useState)("");
    const [dotOther, setDotOther] = (0, import_react3.useState)(false);
    const [dotOtherName, setDotOtherName] = (0, import_react3.useState)("");
    const [dotOtherRole, setDotOtherRole] = (0, import_react3.useState)("");
    const [formSigImg, setFormSigImg] = (0, import_react3.useState)("");
    const [formSigName, setFormSigName] = (0, import_react3.useState)("");
    const [formReason, setFormReason] = (0, import_react3.useState)("");
    const [formNotes, setFormNotes] = (0, import_react3.useState)("");
    const [onBehalf, setOnBehalf] = (0, import_react3.useState)(false);
    const [behalfRole, setBehalfRole] = (0, import_react3.useState)("htc_supervisor");
    const [behalfName, setBehalfName] = (0, import_react3.useState)("");
    const [pcOpen, setPcOpen] = (0, import_react3.useState)(false);
    const pcBlankLine = () => ({ sourceItemId: "", sourceRef: "", spec: { catId: "", subId: "", attrs: {} }, qty: 1, dest: "mounted", destItemId: "", destRef: "" });
    const [pcLines, setPcLines] = (0, import_react3.useState)([pcBlankLine()]);
    const [pcSite, setPcSite] = (0, import_react3.useState)("");
    const [pcBeneficiary, setPcBeneficiary] = (0, import_react3.useState)("");
    const [pcDate, setPcDate] = (0, import_react3.useState)("");
    const [pcReason, setPcReason] = (0, import_react3.useState)("");
    const [pcSigImg, setPcSigImg] = (0, import_react3.useState)("");
    const [pcSigName, setPcSigName] = (0, import_react3.useState)("");
    const [entryOpen, setEntryOpen] = (0, import_react3.useState)(false);
    const entryBlankLine = { mode: "existing", itemId: "", qty: 1, location: "magasin", spec: { catId: "", subId: "", attrs: {} }, newLocation: "magasin" };
    const [entryLines, setEntryLines] = (0, import_react3.useState)([entryBlankLine]);
    const [entryDate, setEntryDate] = (0, import_react3.useState)("");
    const [entryReason, setEntryReason] = (0, import_react3.useState)("");
    const [entrySupplier, setEntrySupplier] = (0, import_react3.useState)("");
    const [procReq, setProcReq] = (0, import_react3.useState)(null);
    const [procSources, setProcSources] = (0, import_react3.useState)({});
    const [procDate, setProcDate] = (0, import_react3.useState)("");
    const [procReason, setProcReason] = (0, import_react3.useState)("");
    const [procSigImg, setProcSigImg] = (0, import_react3.useState)("");
    const [procSigName, setProcSigName] = (0, import_react3.useState)("");
    const [recOpen, setRecOpen] = (0, import_react3.useState)(false);
    const recBlankLine = { mode: "existing", itemId: "", qty: 1, condition: "fonctionnel", location: "entrepot", spec: { catId: "", subId: "", attrs: {} }, newLocation: "entrepot" };
    const [recLines, setRecLines] = (0, import_react3.useState)([recBlankLine]);
    const [recSite, setRecSite] = (0, import_react3.useState)("");
    const [recInitial, setRecInitial] = (0, import_react3.useState)(false);
    const [recOrigin, setRecOrigin] = (0, import_react3.useState)("");
    const [recReturner, setRecReturner] = (0, import_react3.useState)("");
    const [recReturnerRole, setRecReturnerRole] = (0, import_react3.useState)("technician");
    const [recDate, setRecDate] = (0, import_react3.useState)("");
    const [recReason, setRecReason] = (0, import_react3.useState)("");
    const [recSigImg, setRecSigImg] = (0, import_react3.useState)("");
    const [recSigName, setRecSigName] = (0, import_react3.useState)("");
    const [transOpen, setTransOpen] = (0, import_react3.useState)(null);
    const [transItem, setTransItem] = (0, import_react3.useState)("");
    const [transCond, setTransCond] = (0, import_react3.useState)("a_reparer");
    const [transQty, setTransQty] = (0, import_react3.useState)(1);
    const [transAgent, setTransAgent] = (0, import_react3.useState)("");
    const [transBeneficiary, setTransBeneficiary] = (0, import_react3.useState)("Client HTC");
    const [transDestination, setTransDestination] = (0, import_react3.useState)("entrepot");
    const [transReason, setTransReason] = (0, import_react3.useState)("");
    const [transDate, setTransDate] = (0, import_react3.useState)("");
    const [transSigImg, setTransSigImg] = (0, import_react3.useState)("");
    const [transSigName, setTransSigName] = (0, import_react3.useState)("");
    const [importOpen, setImportOpen] = (0, import_react3.useState)(false);
    const [importText, setImportText] = (0, import_react3.useState)("");
    const [importResult, setImportResult] = (0, import_react3.useState)(null);
    const [importMode, setImportMode] = (0, import_react3.useState)("initial");
    const [retMv, setRetMv] = (0, import_react3.useState)(null);
    const [retLines, setRetLines] = (0, import_react3.useState)({});
    const [retDests, setRetDests] = (0, import_react3.useState)({});
    const [retDate, setRetDate] = (0, import_react3.useState)("");
    const [retSigImg, setRetSigImg] = (0, import_react3.useState)("");
    const [retSigName, setRetSigName] = (0, import_react3.useState)("");
    const [retAgent, setRetAgent] = (0, import_react3.useState)("");
    const [retProvenance, setRetProvenance] = (0, import_react3.useState)("");
    const [entrySenderType, setEntrySenderType] = (0, import_react3.useState)("htc");
    const [entrySenderRole, setEntrySenderRole] = (0, import_react3.useState)("htc_logistician");
    const [entrySmr, setEntrySmr] = (0, import_react3.useState)("");
    const [entryBeneficiary, setEntryBeneficiary] = (0, import_react3.useState)("Magasin STHIC");
    const [formSwo, setFormSwo] = (0, import_react3.useState)("");
    const [procSwo, setProcSwo] = (0, import_react3.useState)("");
    const [procBeneficiary, setProcBeneficiary] = (0, import_react3.useState)("");
    const [itemForm, setItemForm] = (0, import_react3.useState)({ id: "", name: "", category: "other", location: "magasin", unit: "pi\xE8ce", notes: "" });
    const [itemSpec, setItemSpec] = (0, import_react3.useState)({ catId: "", subId: "", attrs: {} });
    const [taxonomy, setTaxonomy] = (0, import_react3.useState)([]);
    const [taxInputs, setTaxInputs] = (0, import_react3.useState)({});
    const loadItems = (0, import_react3.useCallback)(async () => {
      const d = await apiFetchJson("/api/htc/items?all=1");
      setItems(d.items || []);
    }, [apiFetchJson]);
    const loadTaxonomy = (0, import_react3.useCallback)(async () => {
      try {
        const d = await apiFetchJson(`/api/htc/taxonomy${isManager ? "?all=1" : ""}`);
        setTaxonomy(d.categories || []);
      } catch {
        setTaxonomy([]);
      }
    }, [apiFetchJson, isManager]);
    const addTaxOption = (0, import_react3.useCallback)(async (fieldId, val) => {
      try {
        const res = await apiFetchJson("/api/htc/taxonomy", { method: "POST", body: JSON.stringify({ action: "add_option", fieldId, value: val }) });
        const opt = res?.option;
        if (opt?.value) {
          setTaxonomy((t) => t.map((c) => ({
            ...c,
            subcategories: (c.subcategories || []).map((s) => ({
              ...s,
              fields: (s.fields || []).map((f) => f.id === fieldId && !(f.options || []).some((o) => o.value === opt.value) ? { ...f, options: [...f.options || [], { id: opt.id || opt.value, value: opt.value }] } : f)
            }))
          })));
          return opt.value;
        }
      } catch (e) {
        toastAlert(e.message || "Ajout impossible.");
      }
      return "";
    }, [apiFetchJson]);
    const taxAction = async (payload) => {
      setBusy(true);
      try {
        await apiFetchJson("/api/htc/taxonomy", { method: "POST", body: JSON.stringify(payload) });
        await loadTaxonomy();
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const loadRequests = (0, import_react3.useCallback)(async () => {
      const d = await apiFetchJson("/api/htc/requests");
      setRequests(d.requests || []);
      setPendingCount(Number(d.pendingCount || 0));
    }, [apiFetchJson]);
    const loadMovements = (0, import_react3.useCallback)(async () => {
      if (!isManager) return;
      const p = new URLSearchParams();
      if (mvType !== "all") p.set("type", mvType);
      if (mvLoc !== "all") p.set("location", mvLoc);
      if (mvQ) p.set("q", mvQ);
      if (mvFrom) p.set("from", mvFrom);
      if (mvTo) p.set("to", mvTo);
      const d = await apiFetchJson(`/api/htc/movements?${p.toString()}`);
      setMovements(d.movements || []);
    }, [apiFetchJson, isManager, mvType, mvLoc, mvQ, mvFrom, mvTo]);
    const loadStats = (0, import_react3.useCallback)(async () => {
      if (!isManager) return;
      const d = await apiFetchJson("/api/htc/stats");
      setStats(d.stats || null);
    }, [apiFetchJson, isManager]);
    const loadAgents = (0, import_react3.useCallback)(async () => {
      try {
        const d = await apiFetchJson("/api/htc/agents");
        setAgents(d.agents || []);
      } catch {
        setAgents([]);
      }
    }, [apiFetchJson]);
    const exportXlsx = async () => {
      setExpBusy(true);
      try {
        const dateOk = (iso) => (!expFrom || String(iso || "").slice(0, 10) >= expFrom) && (!expTo || String(iso || "").slice(0, 10) <= expTo);
        const wb = XLSX.utils.book_new();
        const suffix = `_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`;
        if (expDs === "demandes") {
          const d = await apiFetchJson("/api/htc/requests");
          const reqs = (d.requests || []).filter((r) => dateOk(r.createdAt));
          const rows = [];
          for (const r of reqs) {
            const isCompReq = r.requestKind === "component";
            for (const l of isCompReq ? r.componentLines?.length ? r.componentLines : [null] : r.lines?.length ? r.lines : [null]) {
              rows.push({
                "N\xB0 demande": r.requestNumber,
                Statut: STATUS_LABEL[r.status] || r.status,
                Couloir: r.requestKind === "dotation" ? "Dotation" : isCompReq ? "Composant GE" : "Site",
                "Agent dot\xE9": r.requestKind === "dotation" ? r.beneficiaryName || "" : "",
                Demandeur: r.requesterName || "",
                Fonction: REQUESTER_ROLE_LABEL[r.requesterRole] || r.requesterRole || "",
                "Site destination": r.siteName || "",
                Article: isCompReq ? l?.component || "" : l?.itemName || "",
                "Qt\xE9 demand\xE9e": l?.qty ?? "",
                "N\xB0 SWO": r.swoNumber || "",
                "Cr\xE9\xE9e le": fmtDate(r.createdAt),
                Motif: r.reason || ""
              });
            }
          }
          XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), "Demandes");
          XLSX.writeFile(wb, `demandes_htc${suffix}.xlsx`);
        } else {
          const p = new URLSearchParams();
          if (!isManager) p.set("mine", "1");
          if (expType !== "all") p.set("type", expType);
          if (expFrom) p.set("from", expFrom);
          if (expTo) p.set("to", expTo);
          const d = await apiFetchJson(`/api/htc/movements?${p.toString()}`);
          const rows = [];
          for (const m of d.movements || []) {
            const isCompMv = m.type === "component" || m.type === "component_return";
            for (const l of isCompMv ? m.componentLines?.length ? m.componentLines : [null] : m.lines?.length ? m.lines : [null]) {
              rows.push({
                "N\xB0 bon": m.number,
                Type: TYPE_LABEL[m.type] || m.type,
                Date: fmtDate(m.movementDate),
                "Lieu de stockage": LOCATION_LABEL[m.location] || m.location || "",
                Site: m.siteName || "",
                "Demandeur / Agent": m.requesterName || m.agentName || "",
                "Fonction": REQUESTER_ROLE_LABEL[m.requesterRole] || m.requesterRole || "",
                Article: isCompMv ? l?.component || "" : l?.itemName || "",
                "Qt\xE9": l?.qty ?? "",
                "Qt\xE9 retourn\xE9e": l?.qtyReturned ?? "",
                "\xC9tat": l?.condition ? CONDITION_LABEL[l.condition] || l.condition : "",
                "GE source": isCompMv ? l?.sourceItemName || "" : "",
                "R\xE9f. GE": isCompMv ? l?.sourceRef || "" : "",
                "N\xB0 SMR": m.smrNumber || "",
                "N\xB0 SWO": m.swoNumber || "",
                "B\xE9n\xE9ficiaire / Destination": m.beneficiary || m.provenance || "",
                Statut: m.status || "",
                "Magasinier": m.createdByName || "",
                "Cr\xE9\xE9 par (ID)": m.createdBy || ""
              });
            }
          }
          XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), "Bons");
          XLSX.writeFile(wb, `bons_htc${suffix}.xlsx`);
        }
      } catch (e) {
        toastAlert(e.message || "Export impossible.");
      } finally {
        setExpBusy(false);
      }
    };
    const refresh = (0, import_react3.useCallback)(async () => {
      setBusy(true);
      try {
        await Promise.all([loadItems(), loadRequests(), loadMovements(), loadStats(), loadAgents(), loadTaxonomy()]);
      } catch (e) {
        toastAlert(e.message || "Erreur de chargement.");
      } finally {
        setBusy(false);
      }
    }, [loadItems, loadRequests, loadMovements, loadStats, loadAgents, loadTaxonomy]);
    (0, import_react3.useEffect)(() => {
      if (open) {
        setTab(isManager ? initialTab : ["stock", "demandes", "export"].includes(initialTab) ? initialTab : "demandes");
        setStockLoc(["all", "entrepot", "magasin"].includes(initialStockLoc) ? initialStockLoc : "all");
        setStockFilter(initialStockFilter);
        setMvType(initialMovementType);
        refresh();
      }
    }, [open]);
    (0, import_react3.useEffect)(() => {
      if (open && isManager) loadMovements().catch(() => {
      });
    }, [mvType, mvLoc, mvFrom, mvTo]);
    const itemsByLoc = (0, import_react3.useMemo)(() => {
      const visibleAt = (i, loc) => {
        const anyPhysical = stockAtLocation(i, "entrepot") !== 0 || stockAtLocation(i, "magasin") !== 0;
        return stockAtLocation(i, loc) !== 0 || !anyPhysical && i.location === loc;
      };
      return {
        all: items.filter((i) => i.active),
        // L'Entrepôt inclut sa zone Retour Site : le matériel en quarantaine y
        // est physiquement stocké — il doit être visible ici, badgé.
        entrepot: items.filter((i) => i.active && (visibleAt(i, "entrepot") || Number(i.stockSite) > 0)),
        magasin: items.filter((i) => i.active && visibleAt(i, "magasin"))
      };
    }, [items]);
    const stockList = (0, import_react3.useMemo)(() => {
      const q = normTxt(stockQ);
      const match = (it) => !q || normTxt(it.name).includes(q) || normTxt(it.category).includes(q) || normTxt(it.notes).includes(q);
      const rupt = (it) => stockFilter === "ruptures" ? Number(it.stock) <= 0 : true;
      return {
        all: itemsByLoc.all.filter((i) => match(i) && rupt(i)),
        entrepot: itemsByLoc.entrepot.filter((i) => match(i) && rupt(i)),
        magasin: itemsByLoc.magasin.filter((i) => match(i) && rupt(i))
      };
    }, [itemsByLoc, items, stockQ, stockFilter]);
    const dash = (0, import_react3.useMemo)(() => ({
      stockEntrepot: itemsByLoc.all.reduce((s, i) => s + stockAtLocation(i, "entrepot"), 0),
      stockMagasin: itemsByLoc.all.reduce((s, i) => s + stockAtLocation(i, "magasin"), 0),
      stockRetourSite: items.reduce((s, i) => s + (i.active ? Number(i.stockSite) || 0 : 0), 0),
      articles: items.filter((i) => i.active).length,
      ruptures: items.filter((i) => i.active && Number(i.stock) <= 0).length
    }), [items, itemsByLoc]);
    const sitesBzv = (0, import_react3.useMemo)(() => sites || [], [sites]);
    const siteLabel = (s) => [s?.idSite, s?.nameSite].filter(Boolean).join(" \u2014 ") || s?.name || s?.site_name || s?.idSite || s?.id || "";
    const siteOptions = (0, import_react3.useMemo)(() => [
      { id: DIVERS_SITE_ID, label: DIVERS_SITE_LABEL, sub: "Destination group\xE9e \u2014 sans \xE9num\xE9rer les sites" },
      ...sitesBzv.map((s) => ({
        id: String(s.id),
        label: siteLabel(s),
        sub: s.idSite && s.nameSite ? `ID : ${s.idSite}` : ""
      }))
    ], [sitesBzv]);
    const geOptions = (0, import_react3.useMemo)(() => {
      const ge = items.filter((it) => it.active && it.subcategoryId === "s_groupe_electrogene");
      const list = ge.length ? ge : items.filter((it) => it.active);
      return list.map((it) => ({
        id: it.id,
        label: it.name,
        sub: `${LOCATION_LABEL[it.location] || it.location}${it.subcategoryLabel ? ` \xB7 ${it.subcategoryLabel}` : ""}`
      }));
    }, [items]);
    const agentOptions = (0, import_react3.useMemo)(() => agents.map((a) => ({
      id: a.name,
      label: a.name,
      sub: a.roleLabel
    })), [agents]);
    const agentOptionsByRole = (0, import_react3.useCallback)((role) => agents.filter((a) => a.role === role).map((a) => ({ id: a.name, label: a.name, sub: a.roleLabel })), [agents]);
    const submitRequest = async () => {
      const isComp = formKind === "component";
      const lines = formLines.filter((l) => l.itemId && Number(l.qty) >= 1);
      const components = formComps.filter((l) => specComplete(l.spec, taxonomy) && Number(l.qty) >= 1);
      if (isComp && !components.length) return toastAlert("Ajoute au moins un composant.");
      if (!isComp && !lines.length) return toastAlert("Ajoute au moins un article.");
      const site = sitesBzv.find((s) => String(s.id) === String(formSite));
      const divers = formSiteIds.includes(DIVERS_SITE_ID);
      const realSiteIds = divers ? [] : formSiteIds;
      setBusy(true);
      try {
        await apiFetchJson("/api/htc/requests", {
          method: "POST",
          body: JSON.stringify({
            lines: isComp ? [] : lines.map((l) => ({ itemId: l.itemId, qty: Number(l.qty) })),
            ...isComp ? { components: components.map((l) => ({ spec: { subcategoryId: l.spec.subId, attrs: l.spec.attrs }, qty: Number(l.qty) })) } : {},
            siteId: divers ? "" : site?.id || "",
            siteName: divers ? DIVERS_SITE_LABEL : site ? siteLabel(site) : "",
            siteIds: realSiteIds,
            siteNames: realSiteIds.map((sid) => {
              const s = sitesBzv.find((x) => String(x.id) === String(sid));
              return s ? siteLabel(s) : "";
            }),
            requestKind: formKind,
            ...formKind === "dotation" ? dotOther ? { beneficiaryName: dotOtherName.trim(), beneficiaryRole: dotOtherRole.trim() } : { beneficiaryUserId: dotAgentId, beneficiaryName: dotAgentName } : {},
            signatureName: formSigName,
            signatureImage: formSigImg,
            reason: formReason,
            notes: formNotes,
            swoNumber: formSwo,
            ...onBehalf && isManager ? { onBehalf: { role: behalfRole, name: behalfName } } : {}
          })
        });
        setFormOpen(false);
        setFormLines([{ itemId: "", qty: 1 }]);
        setFormComps([compBlankSpec()]);
        setFormSite("");
        setFormSiteIds([]);
        setFormKind("site");
        setDotAgentId("");
        setDotAgentName("");
        setDotOther(false);
        setDotOtherName("");
        setDotOtherRole("");
        setFormSigImg("");
        setFormSigName("");
        setFormReason("");
        setFormNotes("");
        setFormSwo("");
        setOnBehalf(false);
        setBehalfName("");
        await loadRequests();
        toastAlert("Demande envoy\xE9e au magasinier.");
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const requestItem = (it) => {
      setFormLines((prev) => {
        const base = (formOpen ? prev : [{ itemId: "", qty: 1 }]).filter((l) => l.itemId);
        if (base.some((l) => String(l.itemId) === String(it.id))) return base.length ? base : [{ itemId: "", qty: 1 }];
        return [...base, { itemId: it.id, qty: 1 }];
      });
      setFormOpen(true);
      setTab("demandes");
    };
    const entryItem = (it) => {
      setEntryLines([{ ...entryBlankLine, itemId: it.id }]);
      setEntryOpen(true);
    };
    const cancelRequest = async (r) => {
      if (!window.confirm(`Annuler la demande ${r.requestNumber} ?`)) return;
      setBusy(true);
      try {
        await apiFetchJson(`/api/htc/requests/${r.id}`, { method: "PATCH", body: JSON.stringify({ action: "cancel" }) });
        await loadRequests();
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const smartSourceLoc = (l) => {
      const it = items.find((x) => String(x.id) === String(l.itemId));
      if (!it) return "magasin";
      const need = Number(l.qty) || 0;
      if (stockAtLocation(it, "magasin") >= need) return "magasin";
      if (stockAtLocation(it, "entrepot") >= need) return "entrepot";
      return "magasin";
    };
    const processRequest = async (force = false) => {
      if (!procReq) return;
      setBusy(true);
      try {
        if (procReq.mode === "reject") {
          if (!procReason.trim()) {
            toastAlert("Motif de refus requis.");
            setBusy(false);
            return;
          }
          await apiFetchJson(`/api/htc/requests/${procReq.request.id}/process`, {
            method: "POST",
            body: JSON.stringify({ action: "reject", rejectReason: procReason })
          });
        } else {
          const res = await apiFetchJson(`/api/htc/requests/${procReq.request.id}/process`, {
            method: "POST",
            body: JSON.stringify({
              action: "issue",
              movementDate: procDate || void 0,
              signatureName: procSigName,
              signatureImage: procSigImg,
              swoNumber: procSwo,
              beneficiaryName: procBeneficiary,
              force,
              ...procReq.request.requestKind === "component" ? {
                sources: Object.fromEntries((procReq.request.componentLines || []).map((cl) => [
                  cl.id,
                  {
                    itemId: procSources[cl.id]?.itemId || "",
                    ref: procSources[cl.id]?.ref || "",
                    dest: procSources[cl.id]?.dest || "mounted",
                    destItemId: procSources[cl.id]?.destItemId || "",
                    destRef: procSources[cl.id]?.destRef || ""
                  }
                ]))
              } : { lineSources: procSources }
            })
          });
          if (res?.movement) printBon(res.movement);
        }
        setProcReq(null);
        setProcReason("");
        setProcSigImg("");
        setProcSigName("");
        setProcDate("");
        setProcSources({});
        setProcBeneficiary("");
        await Promise.all([loadRequests(), loadMovements(), loadItems(), loadStats()]);
      } catch (e) {
        if (e?.data?.shortage && !force) {
          const msg = (e.data.shortages || []).map((s) => `\u2022 ${s.itemName} : demand\xE9 ${s.requested}, dispo ${s.available}`).join("\n");
          if (window.confirm(`Stock insuffisant :
${msg}

Forcer la sortie quand m\xEAme ?`)) {
            setBusy(false);
            return processRequest(true);
          }
        } else toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const submitEntry = async () => {
      const lines = entryLines.filter((l) => (l.mode === "new" ? specComplete(l.spec, taxonomy) : l.itemId) && Number(l.qty) >= 1);
      if (!lines.length) return toastAlert("Ajoute au moins un article.");
      setBusy(true);
      try {
        const res = await apiFetchJson("/api/htc/movements", {
          method: "POST",
          body: JSON.stringify({
            lines: lines.map((l) => l.mode === "new" ? { newItem: { subcategoryId: l.spec.subId, attrs: l.spec.attrs, location: l.newLocation }, qty: Number(l.qty) } : { itemId: l.itemId, qty: Number(l.qty), location: l.location || "entrepot" }),
            movementDate: entryDate || void 0,
            reason: entryReason,
            senderType: entrySenderType,
            supplierName: entrySupplier,
            requesterRole: entrySenderRole,
            smrNumber: entrySmr,
            beneficiary: entryBeneficiary
          })
        });
        setEntryOpen(false);
        setEntryLines([{ ...entryBlankLine }]);
        setEntryDate("");
        setEntryReason("");
        setEntrySupplier("");
        setEntrySmr("");
        setEntryBeneficiary("Magasin STHIC");
        setEntrySenderType("htc");
        setEntrySenderRole("htc_logistician");
        await Promise.all([loadMovements(), loadItems(), loadStats()]);
        if (res?.movement && window.confirm(`Bon ${res.movement.number} cr\xE9\xE9. Imprimer ?`)) printBon(res.movement);
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const submitPc = async () => {
      const valid = (l) => l.sourceItemId && specComplete(l.spec, taxonomy) && Number(l.qty) >= 1 && (l.dest === "stock" || l.dest === "mounted" && l.destItemId);
      const lines = pcLines.filter(valid);
      if (!lines.length) return toastAlert("Renseigne au moins un composant complet (GE source, composant, destination).");
      if (!pcSigImg && !pcSigName.trim()) return toastAlert("Signature requise.");
      const site = sitesBzv.find((s) => String(s.id) === String(pcSite));
      const pcDivers = String(pcSite) === DIVERS_SITE_ID;
      setBusy(true);
      try {
        const res = await apiFetchJson("/api/htc/movements", {
          method: "POST",
          body: JSON.stringify({
            type: "component",
            componentLines: lines.map((l) => ({
              sourceItemId: l.sourceItemId,
              sourceRef: l.sourceRef.trim(),
              spec: { subcategoryId: l.spec.subId, attrs: l.spec.attrs },
              qty: Number(l.qty),
              dest: l.dest,
              destItemId: l.dest === "mounted" ? l.destItemId : "",
              destRef: l.destRef.trim()
            })),
            movementDate: pcDate || void 0,
            reason: pcReason,
            siteId: pcDivers ? "" : site?.id || "",
            siteName: pcDivers ? DIVERS_SITE_LABEL : site ? siteLabel(site) : "",
            beneficiary: pcBeneficiary.trim(),
            signatureName: pcSigName,
            signatureImage: pcSigImg
          })
        });
        setPcOpen(false);
        setPcLines([pcBlankLine()]);
        setPcSite("");
        setPcBeneficiary("");
        setPcDate("");
        setPcReason("");
        setPcSigImg("");
        setPcSigName("");
        await Promise.all([loadMovements(), loadItems(), loadStats()]);
        if (res?.movement && window.confirm(`Bon de pr\xE9l\xE8vement ${res.movement.number} cr\xE9\xE9. Imprimer ?`)) printBon(res.movement);
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const submitRecovery = async () => {
      const lines = recLines.filter((l) => (l.mode === "new" ? specComplete(l.spec, taxonomy) : l.itemId) && Number(l.qty) >= 1);
      if (!lines.length) return toastAlert("Ajoute au moins une ligne valide.");
      if (!recInitial && !recSite) return toastAlert("Site de r\xE9cup\xE9ration requis.");
      if (!recInitial && !recReturner.trim()) return toastAlert("Indique qui ram\xE8ne le mat\xE9riel.");
      const site = sitesBzv.find((s) => String(s.id) === String(recSite));
      const recDivers = String(recSite) === DIVERS_SITE_ID;
      setBusy(true);
      try {
        const res = await apiFetchJson("/api/htc/recoveries", {
          method: "POST",
          body: JSON.stringify({
            initial: recInitial,
            siteId: recDivers ? "" : site?.id || "",
            siteName: recInitial ? recOrigin.trim() || "Inventaire initial" : recDivers ? DIVERS_SITE_LABEL : site ? siteLabel(site) : recSite,
            returnerName: recReturner.trim(),
            returnerRole: recInitial ? "warehouse" : recReturnerRole,
            movementDate: recDate || void 0,
            reason: recReason,
            signatureName: recSigName,
            signatureImage: recSigImg,
            lines: lines.map((l) => l.mode === "new" ? { newItem: { subcategoryId: l.spec.subId, attrs: l.spec.attrs, location: !recInitial || l.condition !== "fonctionnel" ? "entrepot" : l.newLocation }, qty: Number(l.qty), condition: l.condition } : { itemId: l.itemId, qty: Number(l.qty), condition: l.condition, location: !recInitial || l.condition !== "fonctionnel" ? "entrepot" : l.location || "entrepot" })
          })
        });
        setRecOpen(false);
        setRecLines([{ ...recBlankLine }]);
        setRecSite("");
        setRecInitial(false);
        setRecOrigin("");
        setRecReturner("");
        setRecDate("");
        setRecReason("");
        setRecSigImg("");
        setRecSigName("");
        await Promise.all([loadMovements(), loadItems(), loadStats()]);
        if (res?.movement && window.confirm(`Bon de r\xE9cup\xE9ration ${res.movement.number} cr\xE9\xE9. Imprimer ?`)) printBon(res.movement);
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const openTransition = (mode, item) => {
      const sc = item?.siteCond || {};
      const conds = (mode === "reinstatement" ? ["defectueux", "a_reparer"] : ["defectueux", "a_reparer", "hs"]).filter((c) => Number(sc[c] || 0) > 0);
      setTransOpen({ mode });
      setTransItem(item?.id || "");
      setTransCond(conds[0] || (mode === "reinstatement" ? "a_reparer" : "hs"));
      setTransQty(1);
      setTransAgent("");
      setTransBeneficiary("Client HTC");
      setTransDestination("entrepot");
      setTransReason("");
      setTransDate("");
      setTransSigImg("");
      setTransSigName("");
    };
    const transItemObj = items.find((i) => i.id === transItem);
    const transConds = transOpen ? (transOpen.mode === "reinstatement" ? ["defectueux", "a_reparer"] : ["defectueux", "a_reparer", "hs"]).filter((c) => Number(transItemObj?.siteCond?.[c] || 0) > 0) : [];
    const transRemaining = Number(transItemObj?.siteCond?.[transCond] || 0);
    const submitTransition = async () => {
      if (!transItemObj) return toastAlert("Choisis un article.");
      if (!transConds.includes(transCond)) return toastAlert("Condition sans quarantaine disponible.");
      const q = Math.floor(Number(transQty));
      if (!Number.isFinite(q) || q < 1 || q > transRemaining) return toastAlert(`Quantit\xE9 invalide (reste ${transRemaining} en quarantaine).`);
      if (!transAgent.trim()) return toastAlert(transOpen.mode === "reinstatement" ? "Indique qui a r\xE9par\xE9 le mat\xE9riel." : "Indique qui remet le mat\xE9riel.");
      setBusy(true);
      try {
        const res = await apiFetchJson("/api/htc/transitions", {
          method: "POST",
          body: JSON.stringify({
            type: transOpen.mode,
            itemId: transItem,
            qty: q,
            condition: transCond,
            agentName: transAgent.trim(),
            beneficiary: transBeneficiary.trim(),
            destination: transDestination,
            movementDate: transDate || void 0,
            reason: transReason,
            signatureName: transSigName,
            signatureImage: transSigImg
          })
        });
        setTransOpen(null);
        await Promise.all([loadMovements(), loadItems(), loadStats()]);
        if (res?.movement && window.confirm(`Bon ${res.movement.number} cr\xE9\xE9. Imprimer ?`)) printBon(res.movement);
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const parsedImport = (0, import_react3.useMemo)(() => {
      const norm = (s) => String(s || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      const LOC = { entrepot: "entrepot", e: "entrepot", warehouse: "entrepot", magasin: "magasin", m: "magasin", buffer: "magasin", "buffer stock": "magasin", "magasin buffer": "magasin", "magasin buffer stock": "magasin", "magasin (buffer)": "magasin" };
      const COND = { "": "fonctionnel", fonctionnel: "fonctionnel", f: "fonctionnel", ok: "fonctionnel", defectueux: "defectueux", def: "defectueux", "a reparer": "a_reparer", a_reparer: "a_reparer", reparer: "a_reparer", reparation: "a_reparer", rep: "a_reparer", hs: "hs", "hors service": "hs", ko: "hs" };
      return String(importText || "").split(/\r?\n/).map((raw) => {
        const line = raw.trim();
        if (!line) return null;
        const cells = (line.includes("	") ? line.split("	") : line.split(";")).map((c) => c.trim());
        const h0 = norm(cells[0]);
        const h1 = norm(cells[1]);
        const h2 = norm(cells[2]);
        if (/^(design|article|nom|name|libelle|materiel|item|ref|reference)\b/.test(h0) && (/lieu|location|emplacement|^loc$|^site$|^zone$/.test(h1) || /quant|qty|qte|nombre/.test(h2))) return null;
        const [name = "", locRaw = "", qtyRaw = "", condRaw = "", notesRaw = ""] = cells;
        const locN = norm(locRaw);
        let location2 = LOC[locN];
        if (!location2) {
          if (/magasin|buffer|boutique|reserve/.test(locN)) location2 = "magasin";
          else if (/entrepot|warehouse|depot/.test(locN)) location2 = "entrepot";
        }
        const qty = Math.floor(Number(String(qtyRaw).replace(/\s/g, "").replace(",", ".")));
        const condN = norm(condRaw);
        let condition = COND[condN];
        if (condition === void 0) {
          if (/fonc|^ok$|bon etat|bonne|nouv|neuf|^new$/.test(condN)) condition = "fonctionnel";
          else if (/def|panne|casse/.test(condN)) condition = "defectueux";
          else if (/rep/.test(condN)) condition = "a_reparer";
          else if (/hs|hors|ko|inutilisable|mort/.test(condN)) condition = "hs";
        }
        const isNew = /nouv|neuf|^new$/.test(condN);
        const notes = isNew ? `${condRaw}${notesRaw ? ` \u2014 ${notesRaw}` : ""}` : notesRaw;
        const err = !name ? "D\xE9signation vide" : !location2 ? `Lieu inconnu (\xAB ${locRaw} \xBB)` : !Number.isFinite(qty) || qty < 0 ? `Quantit\xE9 invalide (\xAB ${qtyRaw} \xBB)` : !condition ? `Condition inconnue (\xAB ${condRaw} \xBB)` : "";
        return { name, location: location2, qty: Number.isFinite(qty) ? qty : 0, condition: condition || "fonctionnel", notes, err };
      }).filter(Boolean);
    }, [importText]);
    const handleImportFile = async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        const buf = await file.arrayBuffer();
        const wb = XLSX.read(buf, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: "" });
        const text = rows.map((r) => (Array.isArray(r) ? r : []).map((c) => String(c ?? "").trim()).join(";")).filter((l) => l.replace(/;/g, "").trim()).join("\n");
        if (!text) return toastAlert("Fichier vide ou illisible.");
        setImportText(text);
        setImportResult(null);
      } catch {
        toastAlert("Impossible de lire ce fichier (formats accept\xE9s : .xlsx, .xls, .csv).");
      }
    };
    const submitImport = async () => {
      const rows = parsedImport.filter((r) => !r.err && r.qty > 0);
      if (!rows.length) return toastAlert("Aucune ligne valide \xE0 importer.");
      setBusy(true);
      try {
        const res = await apiFetchJson("/api/htc/import", {
          method: "POST",
          body: JSON.stringify({
            rows: rows.map((r) => ({ name: r.name, location: r.location, qty: r.qty, condition: r.condition, notes: r.notes }))
          })
        });
        setImportResult(res);
        setImportText("");
        await loadItems();
        await Promise.all([loadMovements(), loadItems(), loadStats()]);
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const submitReturn = async () => {
      if (!retMv) return;
      const lines = Object.entries(retLines).filter(([, q]) => Number(q) >= 1).map(([lineId, q]) => ({ lineId, qty: Number(q), location: retDests[lineId] || "" }));
      if (!lines.length) return toastAlert("S\xE9lectionne au moins une ligne \xE0 retourner.");
      setBusy(true);
      try {
        const res = await apiFetchJson(`/api/htc/movements/${retMv.id}/return`, {
          method: "POST",
          body: JSON.stringify({ lines, movementDate: retDate || void 0, signatureName: retSigName, signatureImage: retSigImg, agentName: retAgent, provenance: retProvenance })
        });
        setRetMv(null);
        setRetLines({});
        setRetDests({});
        setRetSigImg("");
        setRetSigName("");
        setRetDate("");
        setRetAgent("");
        setRetProvenance("");
        await Promise.all([loadMovements(), loadItems(), loadStats()]);
        if (res?.movement && window.confirm(`Bon de retour ${res.movement.number} cr\xE9\xE9. Imprimer ?`)) printBon(res.movement);
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const saveItem = async () => {
      if (itemForm.id ? !itemForm.name.trim() : !specComplete(itemSpec, taxonomy)) {
        return toastAlert(itemForm.id ? "D\xE9signation requise." : "Compl\xE9tez la sous-cat\xE9gorie et tous ses champs.");
      }
      setBusy(true);
      try {
        if (itemForm.id) {
          await apiFetchJson(`/api/htc/items/${itemForm.id}`, { method: "PATCH", body: JSON.stringify(itemForm) });
        } else {
          await apiFetchJson("/api/htc/items", { method: "POST", body: JSON.stringify({ subcategoryId: itemSpec.subId, attrs: itemSpec.attrs, location: itemForm.location, notes: itemForm.notes }) });
        }
        setItemForm({ id: "", name: "", category: "other", location: "magasin", unit: "pi\xE8ce", notes: "" });
        setItemSpec({ catId: "", subId: "", attrs: {} });
        await loadItems();
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const cancelMovement = async (mv) => {
      if (!window.confirm(`Annuler le bon ${mv.number} ?`)) return;
      setBusy(true);
      try {
        await apiFetchJson(`/api/htc/movements/${mv.id}`, { method: "PATCH", body: JSON.stringify({ action: "cancel" }) });
        await Promise.all([loadMovements(), loadItems(), loadRequests(), loadStats()]);
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const resetModule = async () => {
      if (!window.confirm("R\xE9initialiser TOUT le module HTC ?\n\nArticles, demandes et tous les bons seront d\xE9finitivement supprim\xE9s.")) return;
      const word = window.prompt("Tapez REINITIALISER pour confirmer la suppression totale :");
      if (String(word || "").trim().toUpperCase() !== "REINITIALISER") return toastAlert("Annul\xE9 \u2014 rien n'a \xE9t\xE9 supprim\xE9.");
      setBusy(true);
      try {
        const res = await apiFetchJson("/api/htc/reset", { method: "POST", body: JSON.stringify({ confirm: "REINITIALISER" }) });
        const d = res?.deleted || {};
        toastAlert(`Module r\xE9initialis\xE9.
Articles : ${d.items ?? 0} \xB7 Demandes : ${d.requests ?? 0} \xB7 Bons : ${d.movements ?? 0}`);
        setTab("stock");
        await Promise.all([loadMovements(), loadItems(), loadRequests(), loadStats()]);
      } catch (e) {
        toastAlert(e.message || "Erreur.");
      } finally {
        setBusy(false);
      }
    };
    const ruptureCount = stats?.ruptureCount ?? dash.ruptures;
    const visibleStockQty = (it) => stockLoc === "all" ? Number(it.stock) || 0 : stockAtLocation(it, stockLoc);
    if (!open) return null;
    const tabs = [
      { id: "stock", label: "Stock", icon: Boxes, group: "ops" },
      { id: "demandes", label: "Demandes", badge: isManager ? pendingCount : 0, icon: ClipboardList, group: "ops" },
      ...isManager ? [
        { id: "bons", label: "Bons", icon: FileText, group: "ops" },
        { id: "articles", label: "Articles", icon: Package, group: "admin" },
        { id: "taxonomie", label: "Taxonomie", icon: Tags, group: "admin" }
      ] : [],
      { id: "export", label: "Export", icon: FileSpreadsheet, group: isManager ? "admin" : "ops" }
    ];
    const inputCls = "border border-gray-300 rounded-lg px-3 py-2 text-sm w-full";
    const labelCls = "block text-[11px] font-bold uppercase tracking-wide text-gray-500 mb-1";
    const btnPrimary = "bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2";
    const btnGhost = "border border-gray-300 px-3 py-2 rounded-lg hover:bg-gray-50 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2";
    const renderNavItem = (t) => {
      const Icon = t.icon;
      const active = tab === t.id;
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          onClick: () => setTab(t.id),
          className: `w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${active ? "bg-indigo-600 text-white shadow-sm" : "text-gray-600 hover:bg-gray-200/70 hover:text-gray-900"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { size: 16, className: "shrink-0" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "flex-1 text-left truncate", children: t.label }),
            t.badge > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `text-[10px] font-extrabold rounded-full px-1.5 py-0.5 ${active ? "bg-white/25" : "bg-amber-500"} text-white`, children: t.badge })
          ]
        },
        t.id
      );
    };
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "fixed inset-0 bg-indigo-900/35 flex items-center justify-center z-50 p-0 sm:p-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bg-white w-full h-full sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-3 px-5 py-4 border-b bg-gradient-to-r from-indigo-600 via-sky-600 to-indigo-800 text-white", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Warehouse, { size: 20 }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-base", children: "Magasin & Stocks HTC" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[11px] text-white/75", children: "Mat\xE9riel client HTC \xB7 Entrep\xF4t & Buffer Stock \xB7 BZV/POOL" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { onClick: refresh, disabled: busy, className: "hover:bg-white/10 p-1.5 rounded", title: "Rafra\xEEchir", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RefreshCw, { size: 16, className: busy ? "animate-spin" : "" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { onClick: onClose, className: "hover:bg-white/10 p-1.5 rounded", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(X, { size: 18 }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex-1 flex min-h-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("aside", { className: "hidden sm:flex w-52 lg:w-60 shrink-0 flex-col border-r border-gray-200 bg-gray-50/70", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("nav", { className: "flex-1 overflow-y-auto px-2.5 py-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "px-2 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400", children: "Op\xE9rations" }),
              tabs.filter((t) => t.group === "ops").map((t) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                renderNavItem(t),
                t.id === "stock" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ml-5 mt-0.5 mb-1 space-y-0.5 border-l-2 border-gray-200 pl-2", children: [["all", "Tous"], ["entrepot", "Entrep\xF4t"], ["magasin", "Magasin (Buffer)"]].map(([loc, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "button",
                  {
                    onClick: () => {
                      setTab("stock");
                      setStockLoc(loc);
                    },
                    className: `w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${tab === "stock" && stockLoc === loc ? "bg-indigo-100 text-indigo-800" : "text-gray-500 hover:bg-gray-200/60 hover:text-gray-800"}`,
                    children: [
                      lbl,
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-[10px] opacity-70", children: [
                        "(",
                        itemsByLoc[loc]?.length ?? 0,
                        ")"
                      ] })
                    ]
                  },
                  loc
                )) })
              ] }, t.id)),
              tabs.some((t) => t.group === "admin") && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "px-2 pt-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400", children: "Administration" }),
                tabs.filter((t) => t.group === "admin").map((t) => renderNavItem(t))
              ] })
            ] }),
            isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border-t border-gray-200 p-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "px-1 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400", children: "Actions rapides" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "button",
                  {
                    onClick: () => setEntryOpen(true),
                    disabled: busy,
                    className: "w-full inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-600 text-white text-[13px] font-semibold hover:bg-indigo-700 disabled:opacity-60",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Plus, { size: 14 }),
                      " Bon d'entr\xE9e"
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "button",
                  {
                    onClick: () => setRecOpen(true),
                    disabled: busy,
                    className: "w-full inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-700 text-white text-[13px] font-semibold hover:bg-sky-800 disabled:opacity-60",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RotateCcw, { size: 14 }),
                      " R\xE9cup\xE9ration site"
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "button",
                  {
                    onClick: () => setPcOpen(true),
                    disabled: busy,
                    className: "w-full inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-600 text-white text-[13px] font-semibold hover:bg-amber-700 disabled:opacity-60",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Wrench, { size: 14 }),
                      " Pr\xE9l\xE8vement composant"
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "button",
                  {
                    onClick: () => {
                      setTab("demandes");
                      setFormOpen(true);
                    },
                    className: "w-full inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 text-[13px] font-semibold text-gray-600 hover:bg-gray-100",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ClipboardList, { size: 14 }),
                      " Nouvelle demande"
                    ]
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex-1 flex flex-col min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "sm:hidden border-b border-gray-200 bg-gray-50 px-2 py-1.5 overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex gap-1 w-max", children: tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "button",
                {
                  onClick: () => setTab(t.id),
                  className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold whitespace-nowrap rounded-lg ${active ? "bg-indigo-600 text-white shadow-sm" : "bg-gray-200/70 text-gray-500"}`,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { size: 13 }),
                    " ",
                    t.label
                  ]
                },
                t.id
              );
            }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex-1 overflow-y-auto p-4", children: [
              tab === "stock" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "button",
                    {
                      onClick: () => setTab("demandes"),
                      className: "border border-amber-300 bg-amber-50 rounded-xl p-3 text-left hover:bg-amber-100 transition-colors",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-wide text-amber-700", children: "Demandes en attente" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-2xl font-extrabold text-amber-800 mt-1", children: stats ? stats.pendingRequests : pendingCount }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-amber-600", children: "\xE0 traiter \u2192" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "button",
                    {
                      onClick: () => {
                        setTab("bons");
                        setMvType("dehors");
                      },
                      className: "border border-indigo-200 bg-indigo-50/60 rounded-xl p-3 text-left hover:bg-indigo-100 transition-colors",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-wide text-indigo-700", children: "Mat\xE9riel dehors" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-2xl font-extrabold text-indigo-800 mt-1", children: stats?.materialOutUnits ?? "\u2014" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[10px] text-indigo-500", children: [
                          stats?.openExitVouchers ?? 0,
                          " bon(s) ouvert(s) \u2192"
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "button",
                    {
                      onClick: () => {
                        setStockLoc("entrepot");
                        setStockFilter("all");
                      },
                      className: "border border-gray-200 bg-white rounded-xl p-3 text-left hover:bg-gray-50 transition-colors",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-wide text-gray-500", children: "Stock Entrep\xF4t" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-2xl font-extrabold text-indigo-800 mt-1", children: stats?.stockLocations?.entrepot ?? dash.stockEntrepot }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[10px] text-gray-400", children: [
                          "pi\xE8ce(s) dispo",
                          dash.stockRetourSite > 0 ? ` \xB7 ${dash.stockRetourSite} en Retour Site` : "",
                          " \xB7 ",
                          itemsByLoc.entrepot.length,
                          " article(s) \u2192"
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "button",
                    {
                      onClick: () => {
                        setStockLoc("magasin");
                        setStockFilter("all");
                      },
                      className: "border border-gray-200 bg-white rounded-xl p-3 text-left hover:bg-gray-50 transition-colors",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-wide text-gray-500", children: "Stock Magasin" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-2xl font-extrabold text-indigo-800 mt-1", children: stats?.stockLocations?.magasin ?? dash.stockMagasin }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[10px] text-gray-400", children: [
                          "buffer \xB7 ",
                          itemsByLoc.magasin.length,
                          " article(s) \u2192"
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "button",
                    {
                      onClick: () => {
                        setStockLoc("all");
                        setStockFilter("ruptures");
                      },
                      className: `border rounded-xl p-3 text-left transition-colors ${ruptureCount ? "border-rose-300 bg-rose-50 hover:bg-rose-100" : "border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100"}`,
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `text-[10px] font-bold uppercase tracking-wide ${ruptureCount ? "text-rose-700" : "text-emerald-700"}`, children: "Ruptures" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `text-2xl font-extrabold mt-1 ${ruptureCount ? "text-rose-700" : "text-emerald-700"}`, children: ruptureCount }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `text-[10px] ${ruptureCount ? "text-rose-500" : "text-emerald-600"}`, children: "article(s) en rupture \u2014 tous lieux \u2192" })
                      ]
                    }
                  )
                ] }),
                isManager && stats && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-gray-500 mb-4 px-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-semibold text-gray-600", children: "Bons ce mois :" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "text-emerald-700", children: stats.monthMovements?.entry ?? 0 }),
                    " entr\xE9e(s)"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "text-orange-700", children: stats.monthMovements?.exit ?? 0 }),
                    " sortie(s)"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "text-indigo-700", children: stats.monthMovements?.return ?? 0 }),
                    " retour(s)"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "text-sky-700", children: stats.monthMovements?.recovery ?? 0 }),
                    " r\xE9cup\xE9ration(s)"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "text-violet-700", children: stats.monthMovements?.component ?? 0 }),
                    " pr\xE9l\xE8vement(s)"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "text-teal-700", children: stats.monthMovements?.reinstatement ?? 0 }),
                    " r\xE9int\xE9gration(s)"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-stone-500", children: [
                    "Retour site : ",
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: stats?.siteReturnUnits ?? 0 }),
                    " u. non fonctionnelle(s)"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ml-auto", children: [
                    dash.articles,
                    " article(s) au catalogue"
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex gap-1.5 sm:hidden mb-3 overflow-x-auto", children: [["all", Boxes], ["entrepot", Warehouse], ["magasin", Store]].map(([loc, Icon]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "button",
                  {
                    onClick: () => setStockLoc(loc),
                    className: `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap ${stockLoc === loc ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-600 border-gray-300"}`,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { size: 13 }),
                      loc === "all" ? "Tous" : LOCATION_LABEL[loc],
                      " (",
                      itemsByLoc[loc].length,
                      ")"
                    ]
                  },
                  loc
                )) }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2 mb-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative self-center", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Search, { size: 14, className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "input",
                      {
                        className: "border border-gray-300 rounded-lg pl-8 pr-7 py-2 text-sm w-44 sm:w-64",
                        placeholder: "Rechercher un article\u2026",
                        value: stockQ,
                        onChange: (e) => setStockQ(e.target.value)
                      }
                    ),
                    stockQ && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "button",
                      {
                        type: "button",
                        onClick: () => setStockQ(""),
                        className: "absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 text-sm leading-none px-1",
                        children: "\xD7"
                      }
                    )
                  ] }),
                  stockFilter === "ruptures" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "self-center inline-flex items-center gap-1 text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200 rounded-full px-2.5 py-1.5", children: [
                    "Ruptures seulement",
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "text-rose-400 hover:text-rose-800", onClick: () => setStockFilter("all"), children: "\xD7" })
                  ] }),
                  dash.stockRetourSite > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "self-center text-[11px] font-semibold text-stone-500", title: "Zone de quarantaine \xE0 l'int\xE9rieur de l'Entrep\xF4t \u2014 visible dans l'entr\xE9e \xAB Entrep\xF4t \xBB du menu lat\xE9ral", children: [
                    "dont ",
                    dash.stockRetourSite,
                    " en zone Retour Site (Entrep\xF4t)"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "inline-flex rounded-lg border border-gray-300 overflow-hidden self-center", title: "Mode d'affichage", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "button",
                      {
                        onClick: () => setStockView("cards"),
                        title: "Vue cartes",
                        className: `px-2.5 py-2 ${stockView === "cards" ? "bg-indigo-600 text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`,
                        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(LayoutGrid, { size: 15 })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "button",
                      {
                        onClick: () => setStockView("list"),
                        title: "Vue liste",
                        className: `px-2.5 py-2 border-l border-gray-300 ${stockView === "list" ? "bg-indigo-600 text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`,
                        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(List, { size: 15 })
                      }
                    )
                  ] }),
                  isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid grid-cols-2 gap-2 w-full sm:hidden", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { onClick: () => {
                      setImportOpen(true);
                      setImportResult(null);
                    }, className: "justify-center border border-indigo-300 text-indigo-700 px-3 py-2 rounded-lg hover:bg-indigo-50 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Upload, { size: 15 }),
                      " Import"
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { onClick: () => setRecOpen(true), className: "justify-center bg-sky-700 text-white px-3 py-2 rounded-lg hover:bg-sky-800 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RotateCcw, { size: 15 }),
                      " R\xE9cup\xE9ration"
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { onClick: () => setPcOpen(true), className: "justify-center bg-amber-600 text-white px-3 py-2 rounded-lg hover:bg-amber-700 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Wrench, { size: 15 }),
                      " Pr\xE9l\xE8vement"
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { onClick: () => setEntryOpen(true), className: `${btnPrimary} justify-center`, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Plus, { size: 15 }),
                      " Bon d'entr\xE9e"
                    ] })
                  ] })
                ] }),
                stockList[stockLoc].length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-center text-gray-400 py-12 text-sm", children: stockQ || stockFilter !== "all" ? "Aucun article ne correspond \xE0 la recherche." : isManager ? "Aucun article dans ce lieu \u2014 ajoutez-en via l'onglet Articles." : "Aucun article disponible dans ce lieu." }) : stockView === "list" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "border border-gray-200 rounded-xl overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("table", { className: "w-full text-xs min-w-[540px]", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("thead", { className: "bg-gray-50 text-left text-gray-500", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "px-3 py-2", children: "Article" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "px-3 py-2 text-center", children: "Stock" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "px-3 py-2", children: "Quarantaine" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "px-3 py-2 text-right", children: "Action" })
                  ] }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: stockList[stockLoc].map((it) => {
                    const qOnly = visibleStockQty(it) <= 0 && Number(it.stockSite) > 0;
                    const sc = it.siteCond || {};
                    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { className: `border-t border-gray-100 ${qOnly ? "bg-stone-50/60" : visibleStockQty(it) <= 0 ? "bg-rose-50/40" : ""}`, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("td", { className: "px-3 py-2 font-semibold text-gray-800", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "inline-flex items-center gap-1.5", children: [
                          it.name,
                          visibleStockQty(it) <= 0 && !qOnly && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AlertTriangle, { size: 13, className: "text-rose-500" })
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[10px] text-gray-400 font-normal", children: [
                          it.category !== "other" ? it.category : "",
                          it.notes ? ` \xB7 ${it.notes}` : ""
                        ] })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("td", { className: `px-3 py-2 text-center font-extrabold ${qOnly ? "text-stone-500" : visibleStockQty(it) <= 0 ? "text-rose-600" : "text-indigo-700"}`, children: [
                        visibleStockQty(it),
                        " ",
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-[10px] font-semibold text-gray-400", children: [
                          it.unit,
                          "(s)"
                        ] }),
                        stockLoc === "all" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[9px] font-semibold text-gray-400", children: [
                          "E : ",
                          stockAtLocation(it, "entrepot"),
                          " \xB7 M : ",
                          stockAtLocation(it, "magasin")
                        ] })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "px-3 py-2 text-[10px] font-semibold text-stone-500", children: Number(it.stockSite) > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-1", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[9px] font-bold px-1.5 py-0.5 rounded bg-stone-200 text-stone-700 uppercase", children: "Retour Site" }),
                        Number(sc.defectueux) > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "px-1.5 py-0.5 rounded bg-amber-100 text-amber-800", children: [
                          "D\xE9f. ",
                          sc.defectueux
                        ] }),
                        Number(sc.a_reparer) > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "px-1.5 py-0.5 rounded bg-sky-100 text-sky-800", children: [
                          "R\xE9par. ",
                          sc.a_reparer
                        ] }),
                        Number(sc.hs) > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "px-1.5 py-0.5 rounded bg-rose-100 text-rose-800", children: [
                          "HS ",
                          sc.hs
                        ] })
                      ] }) : "\u2014" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "px-3 py-2 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "inline-flex flex-wrap gap-1.5 justify-end", children: [
                        isManager && Number(it.stockSite) > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                            "button",
                            {
                              onClick: () => openTransition("reinstatement", it),
                              className: "text-[11px] font-bold px-2 py-1 rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 inline-flex items-center gap-1",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Check, { size: 11 }),
                                " R\xE9int\xE9grer"
                              ]
                            }
                          ),
                          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                            "button",
                            {
                              onClick: () => openTransition("client_return", it),
                              className: "text-[11px] font-bold px-2 py-1 rounded-lg bg-purple-600 text-white hover:bg-purple-700 inline-flex items-center gap-1",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RotateCcw, { size: 11 }),
                                " Remise"
                              ]
                            }
                          )
                        ] }),
                        isManager ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                          "button",
                          {
                            onClick: () => entryItem(it),
                            className: "text-[11px] font-bold px-2 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 inline-flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Plus, { size: 11 }),
                              " Entr\xE9e"
                            ]
                          }
                        ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                          "button",
                          {
                            onClick: () => requestItem(it),
                            className: "text-[11px] font-bold px-2 py-1 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 inline-flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ClipboardList, { size: 11 }),
                              " Demander"
                            ]
                          }
                        )
                      ] }) })
                    ] }, it.id);
                  }) })
                ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3", children: stockList[stockLoc].map((it) => {
                  const qOnly = visibleStockQty(it) <= 0 && Number(it.stockSite) > 0;
                  const sc = it.siteCond || {};
                  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `border rounded-xl p-3.5 ${qOnly ? "border-stone-300 bg-stone-50" : visibleStockQty(it) <= 0 ? "border-rose-300 bg-rose-50/40" : "border-gray-200 bg-white"}`, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-start justify-between gap-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-semibold text-sm text-gray-800 leading-snug", children: it.name }),
                      visibleStockQty(it) <= 0 && !qOnly && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AlertTriangle, { size: 15, className: "text-rose-500 flex-shrink-0 mt-0.5" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[11px] text-gray-500 mt-0.5", children: [
                      it.category !== "other" ? it.category : "",
                      it.notes ? ` \xB7 ${it.notes}` : ""
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `text-2xl font-extrabold mt-2 ${qOnly ? "text-stone-500" : visibleStockQty(it) <= 0 ? "text-rose-600" : "text-indigo-700"}`, children: [
                      visibleStockQty(it),
                      " ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-xs font-semibold text-gray-400", children: [
                        it.unit,
                        "(s)"
                      ] })
                    ] }),
                    stockLoc === "all" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[10px] font-semibold text-gray-500", children: [
                      "Entrep\xF4t : ",
                      stockAtLocation(it, "entrepot"),
                      " \xB7 Magasin : ",
                      stockAtLocation(it, "magasin")
                    ] }),
                    Number(it.stockSite) > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-1 mt-1.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[9px] font-bold px-1.5 py-0.5 rounded bg-stone-200 text-stone-700 uppercase", children: "Retour Site" }),
                      Number(sc.defectueux) > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800", children: [
                        "D\xE9f. ",
                        sc.defectueux
                      ] }),
                      Number(sc.a_reparer) > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-100 text-sky-800", children: [
                        "R\xE9par. ",
                        sc.a_reparer
                      ] }),
                      Number(sc.hs) > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-800", children: [
                        "HS ",
                        sc.hs
                      ] })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap gap-2 mt-2.5", children: [
                      isManager && Number(it.stockSite) > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                          "button",
                          {
                            onClick: () => openTransition("reinstatement", it),
                            className: "text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 inline-flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Check, { size: 12 }),
                              " R\xE9int\xE9grer"
                            ]
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                          "button",
                          {
                            onClick: () => openTransition("client_return", it),
                            className: "text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-purple-600 text-white hover:bg-purple-700 inline-flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RotateCcw, { size: 12 }),
                              " Remise"
                            ]
                          }
                        )
                      ] }),
                      isManager ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                        "button",
                        {
                          onClick: () => entryItem(it),
                          className: "text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 inline-flex items-center gap-1",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Plus, { size: 12 }),
                            " Entr\xE9e"
                          ]
                        }
                      ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                        "button",
                        {
                          onClick: () => requestItem(it),
                          className: "text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 inline-flex items-center gap-1",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ClipboardList, { size: 12 }),
                            " Demander"
                          ]
                        }
                      )
                    ] })
                  ] }, it.id);
                }) })
              ] }),
              tab === "demandes" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2 mb-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-sm font-semibold text-gray-700", children: isManager ? `Demandes (${pendingCount} en attente)` : "Mes demandes de mat\xE9riel" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { onClick: () => setFormOpen(true), className: btnPrimary, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Plus, { size: 15 }),
                    " Nouvelle demande"
                  ] })
                ] }),
                formOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-indigo-200 bg-indigo-50/40 rounded-xl p-4 mb-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-sm text-indigo-900 mb-3", children: "Nouvelle demande de mat\xE9riel" }),
                  isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "flex items-center gap-2 text-sm mb-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: onBehalf, onChange: (e) => setOnBehalf(e.target.checked) }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Encoder pour un tiers (ex. Superviseur Zonal HTC sans compte)" })
                  ] }),
                  onBehalf && isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2 mb-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Fonction du demandeur" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: inputCls, value: behalfRole, onChange: (e) => setBehalfRole(e.target.value), children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "htc_supervisor", children: "Superviseur Zonal HTC" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "field_supervisor", children: "Field Supervisor" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "technician", children: "Technicien" })
                      ] })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Nom complet du demandeur *" }),
                      behalfRole === "htc_supervisor" ? (
                        // Client HTC : seul le magasinier saisit ce nom à la main —
                        // les agents STHIC se choisissent dans la liste.
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Nom et pr\xE9nom (personne HTC)", value: behalfName, onChange: (e) => setBehalfName(e.target.value) })
                      ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        ComboSelect,
                        {
                          className: inputCls,
                          options: agentOptionsByRole(behalfRole),
                          value: behalfName,
                          onChange: setBehalfName,
                          placeholder: "\u2014 Choisir un agent \u2014"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Objet de la demande" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "inline-flex rounded-lg border border-gray-300 overflow-hidden", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => setFormKind("site"),
                          className: `px-4 py-2 text-sm font-semibold ${formKind === "site" ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`,
                          children: "Remplacement site"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => setFormKind("dotation"),
                          className: `px-4 py-2 text-sm font-semibold border-l border-gray-300 ${formKind === "dotation" ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`,
                          children: "Dotation outillage (technicien)"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => setFormKind("component"),
                          className: `px-4 py-2 text-sm font-semibold border-l border-gray-300 ${formKind === "component" ? "bg-amber-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`,
                          children: "Composant GE (pr\xE9l\xE8vement)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "mt-3", children: formKind === "component" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "hidden sm:grid grid-cols-[1fr_5.5rem_2rem] gap-2 mb-1 px-0.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: labelCls, children: "Composant \xE0 pr\xE9lever sur un GE retour" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `${labelCls} text-center`, children: "Quantit\xE9" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {})
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ComponentLinesEditor, { lines: formComps, setLines: setFormComps, disabled: busy, inputCls, taxonomy, items: items.filter((i) => i.active), onAddOption: addTaxOption }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-gray-400 mt-1", children: "Le g\xE9n\xE9rateur source sera d\xE9sign\xE9 par le magasinier lors de la validation (article + r\xE9f\xE9rence de l'unit\xE9)." })
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "hidden sm:grid grid-cols-[1fr_5.5rem_2rem] gap-2 mb-1 px-0.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: labelCls, children: "Article" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `${labelCls} text-center`, children: "Quantit\xE9" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {})
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(LinesEditor, { items: items.filter((i) => i.active), lines: formLines, setLines: setFormLines, disabled: busy })
                  ] }) }),
                  formKind === "dotation" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Agent \xE0 doter *" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "inline-flex rounded-lg border border-gray-300 overflow-hidden mb-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => setDotOther(false),
                          className: `px-3 py-1.5 text-xs font-semibold ${!dotOther ? "bg-violet-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`,
                          children: "Agent de l'app"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => setDotOther(true),
                          className: `px-3 py-1.5 text-xs font-semibold border-l border-gray-300 ${dotOther ? "bg-violet-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`,
                          children: "Autres agents (hors maintenance)"
                        }
                      )
                    ] }),
                    dotOther ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Nom complet de l'agent *", value: dotOtherName, onChange: (e) => setDotOtherName(e.target.value) }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Fonction de l'agent * (ex. Logistique, HSE\u2026)", value: dotOtherRole, onChange: (e) => setDotOtherRole(e.target.value) })
                    ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      ComboSelect,
                      {
                        className: inputCls,
                        options: agents.filter((a) => ["technician", "field_supervisor"].includes(a.role)).map((a) => ({ id: a.id, label: a.name, sub: a.roleLabel })),
                        value: dotAgentId,
                        onChange: (v) => {
                          setDotAgentId(v);
                          const a = agents.find((x) => String(x.id) === String(v));
                          setDotAgentName(a?.name || "");
                        },
                        placeholder: "\u2014 Choisir le technicien / agent \u2014"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-gray-400 mt-1", children: "Fiche de dotation (DT-) \xE9mise \xE0 la validation \u2014 imprimable et exportable en PDF." })
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Site(s) de destination \u2014 plusieurs possibles" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex flex-wrap gap-1.5 mb-1.5", children: formSiteIds.map((sid) => {
                      const s = sitesBzv.find((x) => String(x.id) === String(sid));
                      return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "inline-flex items-center gap-1 text-xs font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200 rounded-full px-2.5 py-1", children: [
                        sid === DIVERS_SITE_ID ? DIVERS_SITE_LABEL : s ? siteLabel(s) : sid,
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "text-indigo-400 hover:text-indigo-800", onClick: () => setFormSiteIds(formSiteIds.filter((x) => x !== sid)), children: "\xD7" })
                      ] }, sid);
                    }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      ComboSelect,
                      {
                        className: inputCls,
                        options: siteOptions.filter((o) => !formSiteIds.includes(o.id)),
                        value: "",
                        onChange: (v) => {
                          if (!v) return;
                          if (v === DIVERS_SITE_ID) {
                            setFormSiteIds([DIVERS_SITE_ID]);
                            return;
                          }
                          const clean = formSiteIds.filter((x) => x !== DIVERS_SITE_ID);
                          if (!clean.includes(v)) setFormSiteIds([...clean, v]);
                        },
                        placeholder: "+ Ajouter un site (ou DIVERS SITES) \u2014"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2 mt-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Motif de la demande" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: formKind === "dotation" ? "Ex. dotation outillage r\xE9seau" : formKind === "component" ? "Ex. alternateur pour le GE de Mpila" : "Ex. remplacement batterie d\xE9fectueuse", value: formReason, onChange: (e) => setFormReason(e.target.value) })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "N\xB0 SWO (optionnel)" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Ordre de travail / SWO", value: formSwo, onChange: (e) => setFormSwo(e.target.value) })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Notes (optionnel)" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Pr\xE9cisions compl\xE9mentaires\u2026", value: formNotes, onChange: (e) => setFormNotes(e.target.value) })
                  ] }),
                  !(onBehalf && isManager) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Votre signature * (reprise sur le bon \xE0 la validation)" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SignBlock, { sigImg: formSigImg, setSigImg: setFormSigImg, sigName: formSigName, setSigName: setFormSigName })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 mt-3 justify-end", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnGhost, onClick: () => setFormOpen(false), children: "Annuler" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "button",
                      {
                        className: btnPrimary,
                        onClick: submitRequest,
                        disabled: busy || formKind === "dotation" && (dotOther ? !dotOtherName.trim() || !dotOtherRole.trim() : !dotAgentId) || formKind === "component" && !formComps.some((l) => specComplete(l.spec, taxonomy) && Number(l.qty) >= 1) || formKind !== "component" && !formLines.some((l) => l.itemId && Number(l.qty) >= 1) || onBehalf && !behalfName.trim() || !(onBehalf && isManager) && !formSigImg && !formSigName.trim(),
                        children: "Envoyer"
                      }
                    )
                  ] })
                ] }),
                requests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-center text-gray-400 py-12 text-sm", children: "Aucune demande." }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "space-y-2", children: requests.map((r) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-gray-200 rounded-xl p-3.5 bg-white", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-mono font-bold text-sm text-indigo-800", children: r.requestNumber }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `text-[11px] font-bold px-2 py-0.5 rounded-full border ${STATUS_CLS[r.status] || STATUS_CLS.pending}`, children: STATUS_LABEL[r.status] || r.status }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-xs text-gray-400 ml-auto", children: fmtDate(r.createdAt) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-sm mt-1.5 text-gray-700", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: r.requesterName }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-gray-400", children: [
                      "(",
                      REQUESTER_ROLE_LABEL[r.requesterRole] || r.requesterRole,
                      ")"
                    ] }),
                    r.requestKind === "dotation" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                      " \u2192 ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "inline-flex items-center gap-1 text-xs font-bold bg-violet-100 text-violet-800 border border-violet-200 rounded-full px-2 py-0.5", children: [
                        "Dotation \u2192 ",
                        r.beneficiaryName || "\u2014"
                      ] })
                    ] }) : r.requestKind === "component" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                      " \u2192 ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "inline-flex items-center gap-1 text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 rounded-full px-2 py-0.5", children: "Pr\xE9l\xE8vement composant" }),
                      r.siteName ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                        " \u2192 ",
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: r.siteName })
                      ] }) : null
                    ] }) : r.siteName ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                      " \u2192 ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: r.siteName })
                    ] }) : null
                  ] }),
                  (r.siteIds || []).length > 1 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[11px] text-indigo-600 mt-1", children: [
                    "Sites : ",
                    r.siteIds.map((sid) => {
                      const s = sitesBzv.find((x) => String(x.id) === String(sid));
                      return s ? siteLabel(s) : sid;
                    }).join(" \xB7 ")
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-xs text-gray-600 mt-1", children: r.requestKind === "component" ? (r.componentLines || []).map((l) => `${l.qty}\xD7 ${l.component}`).join(" \xB7 ") || /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-gray-400", children: "\u2014" }) : r.lines.map((l) => `${l.qty}\xD7 ${l.itemName}`).join(" \xB7 ") }),
                  r.reason ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs text-gray-500 mt-1", children: [
                    "Motif : ",
                    r.reason
                  ] }) : null,
                  r.swoNumber ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs text-gray-500 mt-0.5", children: [
                    "N\xB0 SWO : ",
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "font-mono", children: r.swoNumber })
                  ] }) : null,
                  r.rejectReason ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs text-rose-600 mt-1", children: [
                    "Refus : ",
                    r.rejectReason
                  ] }) : null,
                  r.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex flex-wrap gap-2 mt-2.5", children: isManager ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                      "button",
                      {
                        onClick: () => {
                          setProcReq({ mode: "issue", request: r });
                          setProcSources(r.requestKind === "component" ? {} : Object.fromEntries((r.lines || []).map((l) => [l.id, smartSourceLoc(l)])));
                          setProcDate("");
                          setProcSigImg("");
                          setProcSigName("");
                          setProcSwo(r.swoNumber || "");
                          setProcBeneficiary(r.requestKind === "dotation" ? r.beneficiaryName || "" : r.requesterName || "");
                        },
                        className: "text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-emerald-700 inline-flex items-center gap-1",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Check, { size: 13 }),
                          " ",
                          r.requestKind === "dotation" ? "Valider \u2192 fiche de dotation" : r.requestKind === "component" ? "Valider \u2192 bon de pr\xE9l\xE8vement" : "Valider \u2192 bon de sortie"
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                      "button",
                      {
                        onClick: () => {
                          setProcReq({ mode: "reject", request: r });
                          setProcReason("");
                        },
                        className: "text-xs bg-rose-600 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-rose-700 inline-flex items-center gap-1",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Ban, { size: 13 }),
                          " Refuser"
                        ]
                      }
                    )
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { onClick: () => cancelRequest(r), className: "text-xs border border-gray-300 px-3 py-1.5 rounded-lg font-semibold hover:bg-gray-50", children: "Annuler ma demande" }) })
                ] }, r.id)) })
              ] }),
              tab === "bons" && isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mb-3 space-y-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[10px] font-bold uppercase tracking-wide text-gray-400 w-10 shrink-0", children: "Vue" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "inline-flex border border-gray-300 rounded-lg overflow-hidden", children: [["all", "Tous"], ["dehors", "Dehors"]].map(([v, l], i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "button",
                      {
                        onClick: () => setMvType(v),
                        className: `px-3 py-1.5 text-xs font-semibold ${i ? "border-l border-gray-300" : ""} ${mvType === v ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`,
                        children: l
                      },
                      v
                    )) }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: "border border-gray-300 rounded-lg px-2 py-1.5 text-xs", value: mvLoc, onChange: (e) => setMvLoc(e.target.value), children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "all", children: "Tous lieux" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "entrepot", children: "Entrep\xF4t" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "magasin", children: "Magasin" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: "border border-gray-300 rounded-lg px-2 py-1.5 text-xs", value: mvFrom, onChange: (e) => setMvFrom(e.target.value) }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: "border border-gray-300 rounded-lg px-2 py-1.5 text-xs", value: mvTo, onChange: (e) => setMvTo(e.target.value) }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative flex-1 min-w-[140px]", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Search, { size: 14, className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "input",
                        {
                          className: "border border-gray-300 rounded-lg pl-8 pr-2 py-1.5 text-xs w-full",
                          placeholder: "N\xB0, demandeur, site\u2026",
                          value: mvQ,
                          onChange: (e) => setMvQ(e.target.value),
                          onKeyDown: (e) => e.key === "Enter" && loadMovements()
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[10px] font-bold uppercase tracking-wide text-gray-400 w-10 shrink-0", children: "Type" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex border border-gray-300 rounded-lg overflow-x-auto max-w-full", children: [["exit", "Sorties"], ["entry", "Entr\xE9es"], ["return", "Retours"], ["recovery", "R\xE9cup."], ["reinstatement", "R\xE9int\xE9g."], ["client_return", "Remises"], ["dotation", "Dotations"], ["component", "Pr\xE9l\xE8v."], ["component_return", "Retours pr\xE9l\xE8v."]].map(([v, l], i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "button",
                      {
                        onClick: () => setMvType(v),
                        className: `px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${i ? "border-l border-gray-300" : ""} ${mvType === v ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`,
                        children: l
                      },
                      v
                    )) })
                  ] })
                ] }),
                movements.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-center text-gray-400 py-12 text-sm", children: "Aucun bon." }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "space-y-2", children: movements.map((mv) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `border rounded-xl p-3.5 ${mv.status === "cancelled" ? "border-gray-200 bg-gray-50 opacity-70" : "border-gray-200 bg-white"}`, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-mono font-bold text-sm text-indigo-800", children: mv.number }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `text-[10px] font-bold px-2 py-0.5 rounded-full border ${mv.type === "exit" ? "bg-orange-100 text-orange-900 border-orange-200" : mv.type === "entry" ? "bg-emerald-100 text-emerald-900 border-emerald-200" : mv.type === "recovery" ? "bg-sky-100 text-sky-900 border-sky-200" : mv.type === "reinstatement" ? "bg-teal-100 text-teal-900 border-teal-200" : mv.type === "client_return" ? "bg-purple-100 text-purple-900 border-purple-200" : mv.type === "dotation" ? "bg-violet-100 text-violet-900 border-violet-200" : mv.type === "component" ? "bg-amber-100 text-amber-900 border-amber-200" : mv.type === "component_return" ? "bg-amber-100 text-amber-900 border-amber-200" : "bg-indigo-100 text-indigo-900 border-indigo-200"}`, children: TYPE_LABEL[mv.type] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `text-[10px] font-bold px-2 py-0.5 rounded-full border ${STATUS_CLS[mv.status] || ""}`, children: STATUS_LABEL[mv.status] || mv.status }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-xs text-gray-400 ml-auto", children: [
                      fmtDate(mv.movementDate),
                      " \xB7 ",
                      LOCATION_LABEL[mv.location]
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs text-gray-600 mt-1.5", children: [
                    mv.requesterName ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: mv.requesterName }),
                      mv.siteName ? ` \u2192 ${mv.siteName}` : "",
                      " \xB7 "
                    ] }) : null,
                    mv.type === "component" || mv.type === "component_return" ? (mv.componentLines || []).map((l) => `${l.qty}\xD7 ${l.component}${l.qtyReturned ? ` (ret. ${l.qtyReturned})` : ""} [${l.sourceItemName || "?"}${l.sourceRef ? ` \xB7 ${l.sourceRef}` : ""}${l.dest === "stock" ? " \u2192 stock" : l.destItemName ? ` \u2192 ${l.destItemName}` : ""}]`).join(" \xB7 ") : mv.lines.map((l) => `${l.qty}\xD7 ${l.itemName}${l.qtyReturned ? ` (ret. ${l.qtyReturned})` : ""}${["recovery", "reinstatement", "client_return"].includes(mv.type) ? ` [${CONDITION_LABEL[l.condition] || "Fonctionnel"}]` : ""}`).join(" \xB7 ")
                  ] }),
                  mv.returnOfNumber ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[11px] text-gray-400 mt-0.5", children: [
                    "Retour de ",
                    mv.returnOfNumber
                  ] }) : null,
                  (mv.smrNumber || mv.swoNumber || mv.agentName || mv.provenance || mv.beneficiary) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[11px] text-gray-500 mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5", children: [
                    mv.type === "entry" && mv.senderType ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                      "Exp\xE9diteur : ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: mv.senderType === "htc" ? "Client HTC" : "Fournisseur" })
                    ] }) : null,
                    mv.smrNumber ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                      "N\xB0 SMR : ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "font-mono", children: mv.smrNumber })
                    ] }) : null,
                    mv.swoNumber ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                      "N\xB0 SWO : ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "font-mono", children: mv.swoNumber })
                    ] }) : null,
                    mv.beneficiary ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                      mv.type === "dotation" ? "Agent dot\xE9" : "B\xE9n\xE9ficiaire",
                      " : ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: mv.beneficiary })
                    ] }) : null,
                    mv.createdByName ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                      "Magasinier : ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: mv.createdByName })
                    ] }) : null,
                    mv.agentName && mv.type !== "entry" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                      "Agent : ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: mv.agentName })
                    ] }) : null,
                    mv.provenance ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                      "Provenance : ",
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: mv.provenance })
                    ] }) : null
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap gap-2 mt-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { onClick: () => printBon(mv), className: "text-xs border border-gray-300 px-2.5 py-1.5 rounded-lg font-semibold hover:bg-gray-50 inline-flex items-center gap-1", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Printer, { size: 12 }),
                      " Imprimer"
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { onClick: () => bonPdf(mv).catch(() => toastAlert("Erreur lors de la g\xE9n\xE9ration du PDF.")), className: "text-xs border border-gray-300 px-2.5 py-1.5 rounded-lg font-semibold hover:bg-gray-50 inline-flex items-center gap-1", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Download, { size: 12 }),
                      " PDF"
                    ] }),
                    (mv.type === "exit" || mv.type === "dotation" || mv.type === "component") && (mv.status === "issued" || mv.status === "partial_return") && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                      "button",
                      {
                        onClick: () => {
                          setRetMv(mv);
                          setRetLines({});
                          setRetDests(Object.fromEntries((mv.lines || []).map((l) => [l.id, ["entrepot", "magasin"].includes(l.location) ? l.location : "entrepot"])));
                          setRetDate("");
                          setRetSigImg("");
                          setRetSigName("");
                          setRetAgent(mv.requesterName || "");
                          setRetProvenance(mv.siteName || "");
                        },
                        className: "text-xs bg-indigo-600 text-white px-2.5 py-1.5 rounded-lg font-semibold hover:bg-indigo-700 inline-flex items-center gap-1",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RotateCcw, { size: 12 }),
                          " Retour"
                        ]
                      }
                    ),
                    mv.status !== "cancelled" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { onClick: () => cancelMovement(mv), className: "text-xs text-rose-600 border border-rose-200 px-2.5 py-1.5 rounded-lg font-semibold hover:bg-rose-50", children: "Annuler" })
                  ] })
                ] }, mv.id)) }),
                isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-6 border border-rose-200 bg-rose-50/50 rounded-xl p-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-xs font-bold uppercase tracking-wide text-rose-700 mb-1", children: "Zone dangereuse" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-xs text-rose-600/90 mb-3", children: "Efface TOUT le module : articles, demandes, bons (entr\xE9es, sorties, retours, r\xE9cup\xE9rations) et remet la num\xE9rotation \xE0 z\xE9ro. R\xE9serv\xE9 \xE0 la remise \xE0 blanc pour tests." }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "button",
                    {
                      onClick: resetModule,
                      disabled: busy,
                      className: "text-xs bg-rose-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-rose-700 disabled:opacity-60 inline-flex items-center gap-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Trash2, { size: 14 }),
                        " Tout r\xE9initialiser"
                      ]
                    }
                  )
                ] })
              ] }),
              tab === "articles" && isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-indigo-200 bg-indigo-50/40 rounded-xl p-4 mb-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-sm text-indigo-900 mb-1", children: itemForm.id ? "Modifier l\u2019article" : "Nouvel article" }),
                  !itemForm.id && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[11px] text-indigo-700/80 mb-2", children: [
                    "La cr\xE9ation d\xE9clare la ",
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "r\xE9f\xE9rence au catalogue" }),
                    ". Les quantit\xE9s s'enregistrent ensuite par",
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: " Bon d'entr\xE9e" }),
                    " (onglet Stock) ou ",
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "Bon de r\xE9cup\xE9ration" }),
                    ", avec leurs m\xE9tadonn\xE9es."
                  ] }),
                  itemForm.id ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: `${inputCls} sm:col-span-2`, placeholder: "D\xE9signation *", value: itemForm.name, onChange: (e) => setItemForm({ ...itemForm, name: e.target.value }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: inputCls, value: itemForm.location, onChange: (e) => setItemForm({ ...itemForm, location: e.target.value }), children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "entrepot", children: "Entrep\xF4t" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "magasin", children: "Magasin (Buffer)" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Unit\xE9 (pi\xE8ce\u2026)", value: itemForm.unit, onChange: (e) => setItemForm({ ...itemForm, unit: e.target.value }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: `${inputCls} sm:col-span-4`, placeholder: "Notes (marque, r\xE9f\xE9rence\u2026)", value: itemForm.notes, onChange: (e) => setItemForm({ ...itemForm, notes: e.target.value }) })
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      ItemSpecPicker,
                      {
                        taxonomy,
                        items,
                        onAddOption: addTaxOption,
                        disabled: busy,
                        inputCls,
                        value: itemSpec,
                        onChange: setItemSpec
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-[10rem_1fr] gap-2 mt-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Lieu d\xE9clar\xE9" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: inputCls, value: itemForm.location, onChange: (e) => setItemForm({ ...itemForm, location: e.target.value }), children: [
                          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "magasin", children: "Magasin (Buffer)" }),
                          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "entrepot", children: "Entrep\xF4t" })
                        ] })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Notes" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Notes (r\xE9f\xE9rence constructeur\u2026)", value: itemForm.notes, onChange: (e) => setItemForm({ ...itemForm, notes: e.target.value }) })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 mt-3 justify-end", children: [
                    itemForm.id && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnGhost, onClick: () => {
                      setItemForm({ id: "", name: "", category: "other", location: "magasin", unit: "pi\xE8ce", notes: "" });
                      setItemSpec({ catId: "", subId: "", attrs: {} });
                    }, children: "Annuler" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnPrimary, onClick: saveItem, disabled: busy, children: itemForm.id ? "Enregistrer" : "Ajouter" })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "space-y-1.5", children: items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `flex flex-wrap items-center gap-2 sm:gap-3 border rounded-lg px-3 py-2 text-sm ${it.active ? "border-gray-200 bg-white" : "border-gray-200 bg-gray-50 opacity-60"}`, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-semibold text-gray-800 break-words", children: it.name }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-xs text-gray-400 ml-2", children: [
                      it.subcategoryId ? `${specSub({ subId: it.subcategoryId }, taxonomy)?.label || ""} \xB7 ` : "",
                      LOCATION_LABEL[it.location],
                      " \xB7 ",
                      it.unit
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-xs font-bold text-indigo-700 whitespace-nowrap", children: [
                    "stock ",
                    it.stock ?? 0
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "button",
                    {
                      className: "text-xs border border-gray-300 px-2 py-1 rounded hover:bg-gray-50",
                      onClick: () => setItemForm({ id: it.id, name: it.name, category: it.category, location: it.location, unit: it.unit, notes: it.notes || "" }),
                      children: "Modifier"
                    }
                  ),
                  it.active ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "button",
                    {
                      className: "text-xs text-rose-600 border border-rose-200 px-2 py-1 rounded hover:bg-rose-50",
                      onClick: async () => {
                        if (window.confirm(`D\xE9sactiver \xAB ${it.name} \xBB ?`)) {
                          await apiFetchJson(`/api/htc/items/${it.id}`, { method: "DELETE" }).catch((e) => toastAlert(e.message));
                          loadItems();
                        }
                      },
                      children: "D\xE9sactiver"
                    }
                  ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "button",
                    {
                      className: "text-xs text-emerald-700 border border-emerald-200 px-2 py-1 rounded hover:bg-emerald-50",
                      onClick: async () => {
                        await apiFetchJson(`/api/htc/items/${it.id}`, { method: "PATCH", body: JSON.stringify({ active: true }) }).catch((e) => toastAlert(e.message));
                        loadItems();
                      },
                      children: "R\xE9activer"
                    }
                  )
                ] }, it.id)) })
              ] }),
              tab === "taxonomie" && isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs text-gray-500 mb-3", children: [
                  "R\xE9f\xE9rentiel du catalogue : ",
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "Cat\xE9gorie \u2192 Sous-cat\xE9gorie \u2192 Champs \u2192 Options" }),
                  ". La d\xE9signation d'un article se g\xE9n\xE8re (sous-cat\xE9gorie + valeurs des champs). Les options s'enrichissent aussi \xE0 la vol\xE9e via \xAB + Ajouter \xBB dans les formulaires."
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 mb-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "input",
                    {
                      className: inputCls,
                      placeholder: "+ Nouvelle cat\xE9gorie\u2026",
                      value: taxInputs.catNew || "",
                      onChange: (e) => setTaxInputs({ ...taxInputs, catNew: e.target.value })
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "button",
                    {
                      className: btnPrimary,
                      disabled: busy || !String(taxInputs.catNew || "").trim(),
                      onClick: async () => {
                        await taxAction({ action: "add_category", label: taxInputs.catNew.trim() });
                        setTaxInputs({ ...taxInputs, catNew: "" });
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Plus, { size: 14 }),
                        " Ajouter"
                      ]
                    }
                  )
                ] }),
                taxonomy.map((c) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `border rounded-xl mb-3 ${c.active ? "border-gray-200" : "border-gray-200 bg-gray-50 opacity-60"}`, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2 px-3 py-2 bg-indigo-50/60 rounded-t-xl border-b border-indigo-100", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-bold text-sm text-indigo-900", children: c.label }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "text-[11px] text-indigo-600 hover:underline", onClick: async () => {
                      const v = window.prompt("Nouveau libell\xE9 :", c.label);
                      if (v?.trim()) await taxAction({ action: "rename", kind: "category", id: c.id, label: v.trim() });
                    }, children: "Renommer" }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "button",
                      {
                        className: `text-[11px] hover:underline ${c.active ? "text-rose-600" : "text-emerald-700"}`,
                        onClick: () => taxAction({ action: "toggle", kind: "category", id: c.id, active: !c.active }),
                        children: c.active ? "D\xE9sactiver" : "R\xE9activer"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ml-auto flex items-center gap-1.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "input",
                        {
                          className: "border border-gray-300 rounded-lg px-2 py-1 text-xs w-44",
                          placeholder: "+ Sous-cat\xE9gorie\u2026",
                          value: taxInputs[`sub:${c.id}`] || "",
                          onChange: (e) => setTaxInputs({ ...taxInputs, [`sub:${c.id}`]: e.target.value })
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                        "select",
                        {
                          className: "border border-gray-300 rounded-lg px-1.5 py-1 text-xs",
                          value: taxInputs[`subunit:${c.id}`] || "pi\xE8ce",
                          onChange: (e) => setTaxInputs({ ...taxInputs, [`subunit:${c.id}`]: e.target.value }),
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "pi\xE8ce", children: "pi\xE8ce" }),
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "m\xE8tre", children: "m\xE8tre" }),
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "litre", children: "litre" }),
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "kg", children: "kg" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "button",
                        {
                          className: "text-[11px] font-bold px-2 py-1 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50",
                          disabled: busy || !String(taxInputs[`sub:${c.id}`] || "").trim(),
                          onClick: async () => {
                            await taxAction({ action: "add_subcategory", categoryId: c.id, label: taxInputs[`sub:${c.id}`].trim(), unit: taxInputs[`subunit:${c.id}`] || "pi\xE8ce" });
                            setTaxInputs({ ...taxInputs, [`sub:${c.id}`]: "" });
                          },
                          children: "Ajouter"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "p-3 space-y-3", children: [
                    (c.subcategories || []).map((s) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `border border-gray-100 rounded-lg p-2.5 ${s.active ? "bg-white" : "bg-gray-50 opacity-60"}`, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2 mb-2", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-semibold text-xs text-gray-800", children: s.label }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-[10px] text-gray-400", children: [
                          "(",
                          s.unit,
                          ")"
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "text-[11px] text-indigo-600 hover:underline", onClick: async () => {
                          const v = window.prompt("Nouveau libell\xE9 :", s.label);
                          if (v?.trim()) await taxAction({ action: "rename", kind: "subcategory", id: s.id, label: v.trim() });
                        }, children: "Renommer" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                          "button",
                          {
                            className: `text-[11px] hover:underline ${s.active ? "text-rose-600" : "text-emerald-700"}`,
                            onClick: () => taxAction({ action: "toggle", kind: "subcategory", id: s.id, active: !s.active }),
                            children: s.active ? "D\xE9sactiver" : "R\xE9activer"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-1.5 ml-2", children: [
                        (s.fields || []).map((f) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `${f.active ? "" : "opacity-50"}`, children: [
                          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-1.5", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-[11px] font-bold text-gray-600", children: [
                              f.label,
                              f.free ? ' <span className="text-gray-400 font-normal">(libre)</span>' : "",
                              " :"
                            ] }),
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "text-[10px] text-indigo-500 hover:underline", onClick: async () => {
                              const v = window.prompt("Nouveau libell\xE9 :", f.label);
                              if (v?.trim()) await taxAction({ action: "rename", kind: "field", id: f.id, label: v.trim() });
                            }, children: "renommer" }),
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                              "button",
                              {
                                className: `text-[10px] hover:underline ${f.active ? "text-rose-500" : "text-emerald-700"}`,
                                onClick: () => taxAction({ action: "toggle", kind: "field", id: f.id, active: !f.active }),
                                children: f.active ? "d\xE9sactiver" : "r\xE9activer"
                              }
                            )
                          ] }),
                          !f.free && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-1 mt-1", children: [
                            (f.options || []).map((o) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                              "button",
                              {
                                title: o.active ? "Cliquer pour d\xE9sactiver" : "Cliquer pour r\xE9activer",
                                className: `text-[10px] px-1.5 py-0.5 rounded border ${o.active ? "bg-gray-100 text-gray-700 border-gray-200 hover:border-rose-300 hover:text-rose-600" : "bg-gray-50 text-gray-400 border-gray-100 line-through"}`,
                                onClick: () => taxAction({ action: "toggle", kind: "option", id: o.id, active: !o.active }),
                                children: o.value
                              },
                              o.id
                            )),
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                              "input",
                              {
                                className: "border border-gray-200 rounded px-1.5 py-0.5 text-[10px] w-28",
                                placeholder: "+ option\u2026",
                                value: taxInputs[`opt:${f.id}`] || "",
                                onChange: (e) => setTaxInputs({ ...taxInputs, [`opt:${f.id}`]: e.target.value }),
                                onKeyDown: async (e) => {
                                  if (e.key === "Enter" && String(taxInputs[`opt:${f.id}`] || "").trim()) {
                                    await taxAction({ action: "add_option", fieldId: f.id, value: taxInputs[`opt:${f.id}`].trim() });
                                    setTaxInputs({ ...taxInputs, [`opt:${f.id}`]: "" });
                                  }
                                }
                              }
                            )
                          ] })
                        ] }, f.id)),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-1.5 mt-1", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                            "input",
                            {
                              className: "border border-gray-200 rounded px-1.5 py-0.5 text-[10px] w-40",
                              placeholder: "+ Nouveau champ\u2026",
                              value: taxInputs[`field:${s.id}`] || "",
                              onChange: (e) => setTaxInputs({ ...taxInputs, [`field:${s.id}`]: e.target.value }),
                              onKeyDown: async (e) => {
                                if (e.key === "Enter" && String(taxInputs[`field:${s.id}`] || "").trim()) {
                                  await taxAction({ action: "add_field", subcategoryId: s.id, label: taxInputs[`field:${s.id}`].trim() });
                                  setTaxInputs({ ...taxInputs, [`field:${s.id}`]: "" });
                                }
                              }
                            }
                          ),
                          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[9px] text-gray-400", children: "Enter = ajouter (ex. \xAB Marque \xBB, \xAB Calibre \xBB)" })
                        ] })
                      ] })
                    ] }, s.id)),
                    !(c.subcategories || []).length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[11px] text-gray-400", children: "Aucune sous-cat\xE9gorie." })
                  ] })
                ] }, c.id))
              ] }),
              tab === "export" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-xs text-gray-500 mb-4", children: isManager ? "Export Excel (.xlsx) de toutes les demandes et de tous les bons du magasin." : "Export Excel (.xlsx) de vos demandes et des bons \xE9mis \xE0 votre nom." }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-gray-200 rounded-xl p-4 bg-gray-50/60", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Donn\xE9es \xE0 exporter" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: inputCls, value: expDs, onChange: (e) => setExpDs(e.target.value), children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: "bons", children: [
                          "Bons \u2014 mat\xE9riel entr\xE9 / sorti / retourn\xE9 / r\xE9cup\xE9r\xE9",
                          isManager ? " / r\xE9int\xE9gr\xE9 / remis" : ""
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: "demandes", children: [
                          "Demandes effectu\xE9es",
                          isManager ? "" : " (\xE0 mon nom)"
                        ] })
                      ] })
                    ] }),
                    expDs === "bons" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Type de bon" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: inputCls, value: expType, onChange: (e) => setExpType(e.target.value), children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "all", children: "Tous les types" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "entry", children: "Entr\xE9es (BE)" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "exit", children: "Sorties (BS)" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "dotation", children: "Dotations (DT)" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "return", children: "Retours (BR)" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "recovery", children: "R\xE9cup\xE9rations (RC)" }),
                        isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "reinstatement", children: "R\xE9int\xE9grations (RI)" }),
                        isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "client_return", children: "Remises client (RM)" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "component", children: "Pr\xE9l\xE8vements composants (PC)" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "component_return", children: "Retours composants (PC)" })
                      ] })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Du" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: inputCls, value: expFrom, onChange: (e) => setExpFrom(e.target.value) })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Au" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: inputCls, value: expTo, onChange: (e) => setExpTo(e.target.value) })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-4 flex items-center justify-between flex-wrap gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[11px] text-gray-400", children: "Colonnes : n\xB0 bon/demande, type, date, site, demandeur, article, quantit\xE9s, \xE9tat, SMR/SWO, b\xE9n\xE9ficiaire." }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: btnPrimary, disabled: expBusy, onClick: exportXlsx, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Download, { size: 15 }),
                      " ",
                      expBusy ? "Export\u2026" : "Exporter (.xlsx)"
                    ] })
                  ] })
                ] }),
                isManager && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-gray-200 rounded-xl p-4 bg-gray-50/60 mt-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-sm text-gray-700 mb-1", children: "Import & collage" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-xs text-gray-500 mb-3", children: "Import initial du catalogue ou r\xE9ception en masse \u2014 fichier ou collage, une ligne par article." }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: btnGhost, onClick: () => {
                    setImportOpen(true);
                    setImportResult(null);
                  }, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Upload, { size: 15 }),
                    " Ouvrir l'import"
                  ] })
                ] })
              ] })
            ] })
          ] })
        ] })
      ] }),
      procReq && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-base mb-2", children: procReq.mode === "issue" ? procReq.request.requestKind === "dotation" ? "Valider \u2192 Fiche de dotation" : procReq.request.requestKind === "component" ? "Valider \u2192 Bon de pr\xE9l\xE8vement de composants" : "Valider \u2192 Bon de sortie" : "Refuser la demande" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs text-gray-500 mb-3", children: [
          procReq.request.requestNumber,
          " \xB7 ",
          procReq.request.requesterName,
          " \xB7 ",
          procReq.request.requestKind === "component" ? (procReq.request.componentLines || []).map((l) => `${l.qty}\xD7 ${l.component}`).join(" \xB7 ") : procReq.request.lines.map((l) => `${l.qty}\xD7 ${l.itemName}`).join(" \xB7 "),
          procReq.request.requestKind === "dotation" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-1 text-violet-700 font-semibold", children: [
            "Agent dot\xE9 : ",
            procReq.request.beneficiaryName
          ] })
        ] }),
        procReq.mode === "issue" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          procReq.request.requestKind === "component" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mb-3 border border-amber-200 bg-amber-50/50 rounded-xl p-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: `${labelCls} text-amber-900`, children: "GE source + destination par composant *" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "space-y-2 mt-1", children: (procReq.request.componentLines || []).map((cl) => {
              const s = procSources[cl.id] || {};
              const sDest = s.dest || "mounted";
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-amber-200/70 bg-white/70 rounded-lg p-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs font-bold text-gray-700 mb-1.5", children: [
                  cl.qty,
                  "\xD7 ",
                  cl.component
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-[1.4fr_1fr] gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    ComboSelect,
                    {
                      className: inputCls,
                      options: geOptions,
                      value: s.itemId || "",
                      onChange: (v) => setProcSources({ ...procSources, [cl.id]: { ...s, itemId: v } }),
                      placeholder: "\u2014 GE source (article) \u2014"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "input",
                    {
                      className: inputCls,
                      placeholder: "R\xE9f. unit\xE9 (n\xB0 s\xE9rie\u2026)",
                      value: s.ref || "",
                      onChange: (e) => setProcSources({ ...procSources, [cl.id]: { ...s, ref: e.target.value } })
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-[1.4fr_1fr] gap-2 mt-1.5", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "select",
                    {
                      className: inputCls,
                      value: sDest,
                      onChange: (e) => setProcSources({ ...procSources, [cl.id]: { ...s, dest: e.target.value } }),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "mounted", children: "Mont\xE9 sur un GE" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "stock", children: "\u2192 Stock Entrep\xF4t (pi\xE8ce r\xE9utilisable)" })
                      ]
                    }
                  ),
                  sDest === "mounted" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    ComboSelect,
                    {
                      className: inputCls,
                      options: geOptions,
                      value: s.destItemId || "",
                      onChange: (v) => setProcSources({ ...procSources, [cl.id]: { ...s, destItemId: v } }),
                      placeholder: "\u2014 GE destinataire \u2014"
                    }
                  ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-stone-500 self-center", children: "Entr\xE9e en stock disponible \xE0 l'Entrep\xF4t \u2014 sortie ult\xE9rieure par BS." })
                ] })
              ] }, cl.id);
            }) })
          ] }),
          procReq.request.requestKind !== "component" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mb-3 border border-indigo-200 bg-indigo-50/40 rounded-xl p-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: `${labelCls} text-indigo-900`, children: "Lieu physique de sortie par article" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "space-y-2 mt-1", children: (procReq.request.lines || []).map((l) => {
              const it = items.find((x) => String(x.id) === String(l.itemId));
              const chosen = procSources[l.id] || "magasin";
              const availChosen = it ? stockAtLocation(it, chosen) : 0;
              const shortChosen = availChosen < Number(l.qty || 0);
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-[1.5fr_11rem] gap-2 items-center", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs font-bold text-gray-700", children: [
                  l.qty,
                  "\xD7 ",
                  l.itemName,
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[10px] text-gray-400 font-normal", children: [
                    "Dispo actuelle \u2014 Magasin : ",
                    it ? stockAtLocation(it, "magasin") : "\u2014",
                    " \xB7 Entrep\xF4t : ",
                    it ? stockAtLocation(it, "entrepot") : "\u2014"
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "select",
                    {
                      className: `${inputCls} ${shortChosen ? "border-rose-400 text-rose-700 bg-rose-50" : ""}`,
                      value: chosen,
                      onChange: (e) => setProcSources({ ...procSources, [l.id]: e.target.value }),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "magasin", children: "Magasin (Buffer) \u2014 neuf" }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "entrepot", children: "Entrep\xF4t \u2014 seconde main" })
                      ]
                    }
                  ),
                  shortChosen && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-[10px] font-semibold text-rose-600 mt-0.5", children: [
                    "Couvre ",
                    availChosen,
                    "/",
                    l.qty,
                    " \u2014 p\xE9nurie signal\xE9e"
                  ] })
                ] })
              ] }, l.id);
            }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "text-xs font-semibold text-gray-600", children: "Date de sortie" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: `${inputCls} mb-3`, value: procDate, onChange: (e) => setProcDate(e.target.value) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "N\xB0 SWO (ordre de travail)" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: `${inputCls} mb-3`, placeholder: "Ex. SWO-2026-045", value: procSwo, onChange: (e) => setProcSwo(e.target.value) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "B\xE9n\xE9ficiaire \u2014 personne qui re\xE7oit le mat\xE9riel" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: `${inputCls} mb-3`, placeholder: "Nom du b\xE9n\xE9ficiaire", value: procBeneficiary, onChange: (e) => setProcBeneficiary(e.target.value) }),
          procReq.request.signatureImage || procReq.request.signatureName ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mb-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Signature du demandeur (fournie \xE0 la demande)" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "border border-emerald-200 bg-emerald-50/50 rounded-lg p-2.5 inline-block", children: procReq.request.signatureImage ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: procReq.request.signatureImage, alt: "signature", className: "max-h-16" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-bold text-emerald-800", children: procReq.request.signatureName }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-gray-400 mt-1", children: "Sera reprise sur le bon \u2014 re-signature ci-dessous uniquement si besoin." }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { className: "mt-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("summary", { className: "text-xs text-gray-500 cursor-pointer hover:text-gray-800", children: "Re-signer (remplace la signature de la demande)" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "mt-2", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SignBlock, { sigImg: procSigImg, setSigImg: setProcSigImg, sigName: procSigName, setSigName: setProcSigName }) })
            ] })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "text-xs font-semibold text-gray-600", children: "Signature du demandeur" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SignBlock, { sigImg: procSigImg, setSigImg: setProcSigImg, sigName: procSigName, setSigName: setProcSigName })
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Motif du refus *" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Ex. stock indisponible, demande hors p\xE9rim\xE8tre\u2026", value: procReason, onChange: (e) => setProcReason(e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 mt-4 justify-end", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnGhost, onClick: () => setProcReq(null), children: "Fermer" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              className: procReq.mode === "issue" ? "bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 font-semibold text-sm disabled:opacity-60" : "bg-rose-600 text-white px-4 py-2 rounded-lg hover:bg-rose-700 font-semibold text-sm disabled:opacity-60",
              disabled: busy || procReq.mode === "issue" && !procReq.request.signatureImage && !procReq.request.signatureName && !procSigImg && !procSigName.trim() || procReq.mode === "issue" && procReq.request.requestKind === "component" && (procReq.request.componentLines || []).some((cl) => {
                const s = procSources[cl.id] || {};
                return !s.itemId || (s.dest || "mounted") === "mounted" && !s.destItemId;
              }),
              onClick: () => processRequest(false),
              children: procReq.mode === "issue" ? "\xC9mettre le bon" : "Refuser"
            }
          )
        ] })
      ] }) }),
      retMv && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "font-bold text-base mb-1", children: [
          retMv.type === "component" ? "Retour de composants \u2014 " : "Retour mat\xE9riel \u2014 ",
          retMv.number
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-xs text-gray-500 mb-3", children: "Quantit\xE9s retourn\xE9es par ligne :" }),
        (retMv.type === "component" ? (retMv.componentLines || []).filter((l) => l.dest !== "stock") : retMv.lines).map((l) => {
          const remaining = l.qty - (l.qtyReturned || 0);
          if (remaining <= 0) return null;
          return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-2 mb-2 text-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                type: "checkbox",
                checked: Number(retLines[l.id] || 0) > 0,
                onChange: (e) => setRetLines({ ...retLines, [l.id]: e.target.checked ? remaining : 0 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "flex-1", children: [
              retMv.type === "component" ? l.component : l.itemName,
              retMv.type === "component" && l.sourceItemName ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-gray-400", children: [
                " \u2014 ",
                l.sourceItemName,
                l.sourceRef ? ` \xB7 ${l.sourceRef}` : ""
              ] }) : null,
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-gray-400", children: [
                "(reste ",
                remaining,
                ")"
              ] })
            ] }),
            retMv.type !== "component" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "select",
              {
                className: "w-44 border border-gray-300 rounded-lg px-1.5 py-1 text-xs",
                value: retDests[l.id] || "entrepot",
                onChange: (e) => setRetDests({ ...retDests, [l.id]: e.target.value }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "magasin", children: "\u2192 Magasin (jamais utilis\xE9)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "entrepot", children: "\u2192 Entrep\xF4t (utilis\xE9)" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                type: "number",
                min: "0",
                max: remaining,
                className: "w-20 border border-gray-300 rounded-lg px-2 py-1 text-sm text-center",
                value: retLines[l.id] ?? 0,
                onChange: (e) => setRetLines({ ...retLines, [l.id]: Math.min(remaining, Math.max(0, Number(e.target.value) || 0)) })
              }
            )
          ] }, l.id);
        }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2 mt-3 mb-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Agent (qui retourne)" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              ComboSelect,
              {
                className: inputCls,
                options: agentOptions,
                value: retAgent,
                onChange: setRetAgent,
                placeholder: "\u2014 Choisir un agent \u2014"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Provenance (Site / Client)" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, value: retProvenance, onChange: (e) => setRetProvenance(e.target.value) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "text-xs font-semibold text-gray-600 block", children: "Date de retour" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: `${inputCls} mb-3`, value: retDate, onChange: (e) => setRetDate(e.target.value) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "text-xs font-semibold text-gray-600 block", children: "Signature" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SignBlock, { sigImg: retSigImg, setSigImg: setRetSigImg, sigName: retSigName, setSigName: setRetSigName }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 mt-4 justify-end", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnGhost, onClick: () => setRetMv(null), children: "Fermer" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnPrimary, disabled: busy || !retSigImg && !retSigName.trim() || !Object.values(retLines).some((q) => Number(q) >= 1), onClick: submitReturn, children: "\xC9mettre le bon de retour" })
        ] })
      ] }) }),
      pcOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-base mb-1", children: "Bon de pr\xE9l\xE8vement de composants (PC)" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs text-gray-500 mb-3", children: [
          "Pi\xE8ces pr\xE9lev\xE9es sur un ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "GE de l'Entrep\xF4t" }),
          " : mont\xE9es sur un autre GE (en r\xE9paration ici ou fonctionnel sur site) ou rang\xE9es en stock Entrep\xF4t comme pi\xE8ces r\xE9utilisables. Le GE source reste une unit\xE9 enti\xE8re."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2", children: [
          pcLines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-gray-200 rounded-lg p-2.5 bg-gray-50/60", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-[1.5fr_1fr_4.5rem_2rem] gap-2 items-end", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "GE source *" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  ComboSelect,
                  {
                    className: inputCls,
                    options: geOptions,
                    value: l.sourceItemId,
                    onChange: (v) => setPcLines(pcLines.map((x, j) => j === i ? { ...x, sourceItemId: v } : x)),
                    placeholder: "\u2014 GE source \u2014"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "R\xE9f. unit\xE9 (n\xB0 s\xE9rie\u2026)" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    className: inputCls,
                    placeholder: "Ex. GE-MPILA-02",
                    value: l.sourceRef,
                    onChange: (e) => setPcLines(pcLines.map((x, j) => j === i ? { ...x, sourceRef: e.target.value } : x)),
                    disabled: busy
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: `${labelCls} text-center`, children: "Qt\xE9" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    type: "number",
                    min: "1",
                    className: `${inputCls} text-center`,
                    value: l.qty,
                    onChange: (e) => setPcLines(pcLines.map((x, j) => j === i ? { ...x, qty: e.target.value } : x)),
                    disabled: busy
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "button",
                {
                  type: "button",
                  className: "text-gray-400 hover:text-rose-500 font-bold text-lg disabled:opacity-40 pb-1",
                  onClick: () => setPcLines(pcLines.filter((_, j) => j !== i)),
                  disabled: busy || pcLines.length <= 1,
                  children: "\xD7"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "mt-2", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              ItemSpecPicker,
              {
                taxonomy,
                items,
                onAddOption: addTaxOption,
                disabled: busy,
                inputCls,
                value: l.spec,
                onChange: (spec) => setPcLines(pcLines.map((x, j) => j === i ? { ...x, spec } : x))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-[1.5fr_1fr] gap-2 items-end mt-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Destination du composant *" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "select",
                  {
                    className: inputCls,
                    value: l.dest,
                    disabled: busy,
                    onChange: (e) => setPcLines(pcLines.map((x, j) => j === i ? { ...x, dest: e.target.value } : x)),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "mounted", children: "Mont\xE9 sur un GE" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "stock", children: "\u2192 Stock Entrep\xF4t (pi\xE8ce r\xE9utilisable)" })
                    ]
                  }
                )
              ] }),
              l.dest === "mounted" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "GE destinataire * + r\xE9f." }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    ComboSelect,
                    {
                      className: `${inputCls} flex-1`,
                      options: geOptions.filter((o) => String(o.id) !== String(l.sourceItemId)),
                      value: l.destItemId,
                      onChange: (v) => setPcLines(pcLines.map((x, j) => j === i ? { ...x, destItemId: v } : x)),
                      placeholder: "\u2014 GE destinataire \u2014"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "input",
                    {
                      className: `${inputCls} w-28`,
                      placeholder: "R\xE9f. unit\xE9",
                      value: l.destRef,
                      onChange: (e) => setPcLines(pcLines.map((x, j) => j === i ? { ...x, destRef: e.target.value } : x)),
                      disabled: busy
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-stone-500 self-center pb-2", children: "Entr\xE9e en stock disponible \xE0 l'Entrep\xF4t \u2014 sortie ult\xE9rieure par BS." })
            ] })
          ] }, i)),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setPcLines([...pcLines, pcBlankLine()]),
              disabled: busy,
              className: "text-xs font-semibold text-indigo-700 hover:text-indigo-900 disabled:opacity-40",
              children: "+ Ajouter un composant"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2 mt-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Site de destination (optionnel)" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ComboSelect, { className: inputCls, options: siteOptions, value: pcSite, onChange: setPcSite, placeholder: "\u2014 Site o\xF9 va la pi\xE8ce \u2014" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Receveur / b\xE9n\xE9ficiaire (optionnel)" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Nom du technicien ou agent receveur", value: pcBeneficiary, onChange: (e) => setPcBeneficiary(e.target.value) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Date" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: inputCls, value: pcDate, onChange: (e) => setPcDate(e.target.value) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Motif" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Ex. remplacement alternateur GE Mpila", value: pcReason, onChange: (e) => setPcReason(e.target.value) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Signature du magasinier *" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SignBlock, { sigImg: pcSigImg, setSigImg: setPcSigImg, sigName: pcSigName, setSigName: setPcSigName })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 mt-4 justify-end", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnGhost, onClick: () => setPcOpen(false), children: "Fermer" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnPrimary, disabled: busy || !pcLines.some((l) => l.sourceItemId && specComplete(l.spec, taxonomy) && Number(l.qty) >= 1 && (l.dest === "stock" || l.dest === "mounted" && l.destItemId)) || !pcSigImg && !pcSigName.trim(), onClick: submitPc, children: "\xC9mettre le bon PC" })
        ] })
      ] }) }),
      recOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-base mb-1", children: "Bon de r\xE9cup\xE9ration \u2014 mat\xE9riel ramen\xE9 d'un site" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-xs text-gray-500 mb-3", children: "Mat\xE9riel n'ayant jamais transit\xE9 par le stock STHIC. La condition d\xE9termine l'entr\xE9e en stock." }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RecoveryLinesEditor, { items: items.filter((i) => i.active), lines: recLines, setLines: setRecLines, disabled: busy, inputCls, initial: recInitial, taxonomy, onAddOption: addTaxOption }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "flex items-center gap-2 text-sm mt-3 font-semibold text-gray-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: recInitial, onChange: (e) => setRecInitial(e.target.checked) }),
          "Inventaire initial \u2014 stock d\xE9j\xE0 sur place, sans site d'origine"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2 mt-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: recInitial ? "Provenance (optionnel)" : "Site de r\xE9cup\xE9ration *" }),
            recInitial ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Inventaire initial", value: recOrigin, onChange: (e) => setRecOrigin(e.target.value) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              ComboSelect,
              {
                className: inputCls,
                options: siteOptions,
                value: recSite,
                onChange: setRecSite,
                placeholder: "\u2014 Choisir un site \u2014"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Date de r\xE9cup\xE9ration" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: inputCls, value: recDate, onChange: (e) => setRecDate(e.target.value) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2 mt-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: recInitial ? "Constat\xE9 par (vous par d\xE9faut)" : "Ramen\xE9 par *" }),
            !recInitial && recReturnerRole !== "htc_supervisor" || recInitial ? (
              // Agents STHIC : choix dans la liste des comptes de l'app.
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                ComboSelect,
                {
                  className: inputCls,
                  options: recInitial ? agentOptions : agentOptionsByRole(recReturnerRole),
                  value: recReturner,
                  onChange: setRecReturner,
                  placeholder: recInitial ? "\u2014 Vous (magasinier) \u2014" : "\u2014 Choisir un agent \u2014"
                }
              )
            ) : (
              // Superviseur Zonal HTC : personne côté client, saisie libre.
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Nom de la personne qui ram\xE8ne (HTC)", value: recReturner, onChange: (e) => setRecReturner(e.target.value) })
            )
          ] }),
          !recInitial && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Fonction" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: inputCls, value: recReturnerRole, onChange: (e) => setRecReturnerRole(e.target.value), children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "technician", children: "Technicien" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "field_supervisor", children: "Field Supervisor" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "htc_supervisor", children: "Superviseur Zonal HTC" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Motif / contexte" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Ex. radiateur d\xE9fectueux remplac\xE9 sur site", value: recReason, onChange: (e) => setRecReason(e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Signature *" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SignBlock, { sigImg: recSigImg, setSigImg: setRecSigImg, sigName: recSigName, setSigName: setRecSigName })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 mt-4 justify-end", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnGhost, onClick: () => setRecOpen(false), children: "Fermer" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              className: "bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 font-semibold text-sm disabled:opacity-60",
              disabled: busy || !recSigImg && !recSigName.trim(),
              onClick: submitRecovery,
              children: "\xC9mettre le bon de r\xE9cup\xE9ration"
            }
          )
        ] })
      ] }) }),
      transOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-base mb-1", children: transOpen.mode === "reinstatement" ? "R\xE9int\xE9gration \u2014 mat\xE9riel r\xE9par\xE9" : "Remise au client HTC" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-xs text-gray-500 mb-3", children: transOpen.mode === "reinstatement" ? "Le mat\xE9riel r\xE9par\xE9 quitte la quarantaine de l'Entrep\xF4t et rejoint le stock disponible (RI-AAAA-NNNN)." : "Le mat\xE9riel non r\xE9parable est remis au client HTC \u2014 il sort d\xE9finitivement du stock (RM-AAAA-NNNN)." }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Article *" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            ComboSelect,
            {
              className: inputCls,
              value: transItem,
              disabled: busy,
              onChange: (v) => {
                setTransItem(v);
                const it = items.find((i) => String(i.id) === String(v));
                const cs = (transOpen.mode === "reinstatement" ? ["defectueux", "a_reparer"] : ["defectueux", "a_reparer", "hs"]).filter((c) => Number(it?.siteCond?.[c] || 0) > 0);
                setTransCond(cs[0] || "");
                setTransQty(1);
              },
              placeholder: "\u2014 Choisir un article en quarantaine \u2014",
              options: items.filter((i) => i.active && Number(i.stockSite) > 0).map((it) => ({ id: String(it.id), label: it.name, sub: `quarantaine ${it.stockSite}` }))
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "\xC9tat d'origine *" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "select",
              {
                className: inputCls,
                value: transCond,
                disabled: busy || !transItemObj,
                onChange: (e) => {
                  setTransCond(e.target.value);
                  setTransQty(1);
                },
                children: [
                  transConds.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "", children: "\u2014 aucune quarantaine \u2014" }),
                  transConds.map((c) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: c, children: [
                    CONDITION_LABEL[c],
                    " \u2014 reste ",
                    transItemObj?.siteCond?.[c] || 0
                  ] }, c))
                ]
              }
            ),
            transOpen.mode === "reinstatement" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-gray-400 mt-1", children: "Le HS n'est pas r\xE9parable \u2192 Remise client." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: labelCls, children: [
              "Quantit\xE9 * ",
              transItemObj ? `(max ${transRemaining})` : ""
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                type: "number",
                min: "1",
                max: transRemaining || 1,
                className: `${inputCls} text-center`,
                value: transQty,
                disabled: busy || !transItemObj,
                onChange: (e) => setTransQty(e.target.value)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: transOpen.mode === "reinstatement" ? "R\xE9par\xE9 par *" : "Remis par *" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              ComboSelect,
              {
                className: inputCls,
                options: agentOptions,
                disabled: busy,
                value: transAgent,
                onChange: setTransAgent,
                placeholder: "\u2014 Choisir un agent \u2014"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children: transOpen.mode === "client_return" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "B\xE9n\xE9ficiaire" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, value: transBeneficiary, disabled: busy, onChange: (e) => setTransBeneficiary(e.target.value) })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Date" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: inputCls, value: transDate, disabled: busy, onChange: (e) => setTransDate(e.target.value) })
          ] }) })
        ] }),
        transOpen.mode === "client_return" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Date" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: inputCls, value: transDate, disabled: busy, onChange: (e) => setTransDate(e.target.value) })
        ] }),
        transOpen.mode === "reinstatement" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Destination du stock r\xE9par\xE9" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `${inputCls} bg-gray-100 text-gray-600 font-semibold flex items-center`, children: "Entrep\xF4t \u2014 seconde main" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[10px] text-gray-400 mt-0.5", children: "Le r\xE9par\xE9 reste \xE0 l'Entrep\xF4t (jamais r\xE9int\xE9gr\xE9 au Magasin) jusqu'\xE0 sa remise en service sur site via une sortie." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: transOpen.mode === "reinstatement" ? "Motif / r\xE9paration effectu\xE9e" : "Motif / r\xE9f\xE9rence HTC" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: transOpen.mode === "reinstatement" ? "Ex. radiateur r\xE9par\xE9 au sein de l'atelier" : "Ex. restitution au client pour son warehouse central", value: transReason, disabled: busy, onChange: (e) => setTransReason(e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Signature *" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SignBlock, { sigImg: transSigImg, setSigImg: setTransSigImg, sigName: transSigName, setSigName: setTransSigName })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 mt-4 justify-end", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnGhost, onClick: () => setTransOpen(null), children: "Fermer" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              className: `${transOpen.mode === "reinstatement" ? "bg-emerald-600 hover:bg-emerald-700" : "bg-purple-600 hover:bg-purple-700"} text-white px-4 py-2 rounded-lg font-semibold text-sm disabled:opacity-60`,
              disabled: busy || !transItemObj || !transCond || !transSigImg && !transSigName.trim(),
              onClick: submitTransition,
              children: transOpen.mode === "reinstatement" ? "\xC9mettre le bon de r\xE9int\xE9gration" : "\xC9mettre le bon de remise"
            }
          )
        ] })
      ] }) }),
      importOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bg-white rounded-2xl shadow-2xl w-full max-w-6xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-base mb-2", children: "Import & collage d'articles" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "inline-flex rounded-lg border border-gray-200 overflow-hidden text-[11px] font-bold mb-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setImportMode("initial"),
              className: `px-3 py-1.5 ${importMode === "initial" ? "bg-indigo-600 text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`,
              children: "Inventaire initial"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setImportMode("reception"),
              className: `px-3 py-1.5 border-l border-gray-200 ${importMode === "reception" ? "bg-indigo-600 text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`,
              children: "R\xE9ception courante"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs text-gray-500 mb-3", children: [
          importMode === "initial" ? "Mat\xE9riel d\xE9j\xE0 sur place avant l'app \u2014 saisi une fois, sans site d'origine (case \xAB Inventaire initial \xBB pr\xE9-coch\xE9e au Bon de r\xE9cup\xE9ration)." : "Ajout en masse : r\xE9ception client/fournisseur (\u2192 Bon d'entr\xE9e) ou r\xE9cup\xE9ration depuis un site (\u2192 Bon de r\xE9cup\xE9ration avec site \xE0 choisir).",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
          "Fichier ou collage \u2014 une ligne par article, colonnes s\xE9par\xE9es par TAB ou \xAB ; \xBB :",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("code", { className: "bg-gray-100 px-1.5 py-0.5 rounded", children: "D\xE9signation ; Lieu ; Quantit\xE9 ; Condition ; Notes" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "block mt-1", children: [
            "Lieu : ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "entrepot" }),
            " | ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "magasin" }),
            " (variantes tol\xE9r\xE9es : \xAB Magasin Buffer Stock \xBB, \xAB Entrep\xF4t \xBB\u2026) \xB7 Condition : fonctionnel | defectueux | a_reparer | hs \u2014 vide ou \xAB Nouveau \xBB = fonctionnel"
          ] })
        ] }),
        importResult ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "border border-emerald-300 bg-emerald-50 rounded-xl p-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-sm text-emerald-900 mb-2", children: "Catalogue import\xE9 \u2713" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-xs text-emerald-800 space-y-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              "Articles cr\xE9\xE9s au catalogue : ",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: importResult.itemsCreated }),
              " \xB7 d\xE9j\xE0 existants : ",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: importResult.itemsMatched })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              "Enregistrez maintenant les quantit\xE9s via le canal pr\xE9vu \u2014 ",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "Bon d'entr\xE9e" }),
              " (fonctionnels) ou ",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "Bon de r\xE9cup\xE9ration" }),
              " (non-fonctionnels), pr\xE9-remplis depuis l'import :"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap gap-2 mt-3 justify-end", children: [
            importResult.rows?.some((r) => r.condition === "fonctionnel") && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: btnPrimary, onClick: () => {
              setEntryLines(importResult.rows.filter((r) => r.condition === "fonctionnel").map((r) => ({ mode: "existing", itemId: r.itemId, qty: r.qty, location: r.location || "entrepot", spec: { catId: "", subId: "", attrs: {} }, newLocation: "entrepot" })));
              setImportOpen(false);
              setImportResult(null);
              setEntryOpen(true);
            }, children: [
              "\u2192 Bon d'entr\xE9e (",
              importResult.rows.filter((r) => r.condition === "fonctionnel").length,
              " ligne(s))"
            ] }),
            importResult.rows?.some((r) => r.condition !== "fonctionnel") && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 font-semibold text-sm disabled:opacity-60 inline-flex items-center gap-2", onClick: () => {
              setRecLines(importResult.rows.filter((r) => r.condition !== "fonctionnel").map((r) => ({ mode: "existing", itemId: r.itemId, qty: r.qty, condition: r.condition, location: r.location || "entrepot", spec: { catId: "", subId: "", attrs: {} }, newLocation: r.location })));
              setRecInitial(importMode === "initial");
              setImportOpen(false);
              setImportResult(null);
              setRecOpen(true);
            }, children: [
              "\u2192 Bon de r\xE9cup\xE9ration (",
              importResult.rows.filter((r) => r.condition !== "fonctionnel").length,
              " ligne(s))"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnGhost, onClick: () => {
              setImportOpen(false);
              setImportResult(null);
            }, children: "Fermer" })
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-3 mb-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-semibold text-sm inline-flex items-center gap-2 cursor-pointer", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Upload, { size: 15 }),
              " Choisir un fichier",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "file", accept: ".xlsx,.xls,.csv", className: "hidden", onChange: handleImportFile })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[11px] text-gray-400", children: ".xlsx \xB7 .xls \xB7 .csv \u2014 1\u02B3\u1D49 feuille utilis\xE9e" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-[11px] font-bold uppercase tracking-wide text-gray-400 mb-1", children: "\u2026ou collez le tableau ci-dessous" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "textarea",
            {
              className: `${inputCls} font-mono text-xs h-40`,
              placeholder: "Batterie Leoch 12V 100AH;entrepot;6\nGave Switch 125A;Magasin Buffer Stock;2;Nouveau\nRadiateur 30 KVA Yanmar;magasin;1;defectueux;remplac\xE9 CBBZ0090",
              value: importText,
              onChange: (e) => setImportText(e.target.value)
            }
          ),
          parsedImport.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "mt-3 border border-gray-200 rounded-lg overflow-auto max-h-80", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("table", { className: "w-full text-xs", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("thead", { className: "bg-gray-50 sticky top-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { className: "text-left text-gray-500", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "px-2 py-1.5", children: "D\xE9signation" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "px-2 py-1.5", children: "Lieu" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "px-2 py-1.5", children: "Qt\xE9" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "px-2 py-1.5", children: "Condition" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "px-2 py-1.5", children: "Statut" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: parsedImport.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { className: r.err ? "bg-rose-50 text-rose-700" : "text-gray-700", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "px-2 py-1", children: r.name || "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "px-2 py-1", children: LOCATION_LABEL[r.location] || "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "px-2 py-1", children: r.qty }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "px-2 py-1", children: CONDITION_LABEL[r.condition] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "px-2 py-1", children: r.err || "\u2713" })
            ] }, i)) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-3 text-[11px] text-gray-500", children: [
            "L'import cr\xE9e le ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "catalogue" }),
            " (aucun bon \xE9mis). Les quantit\xE9s servent ensuite \xE0",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: " pr\xE9-remplir" }),
            " un Bon d'entr\xE9e ou un Bon de r\xE9cup\xE9ration."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 mt-4 justify-end", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnGhost, onClick: () => {
              setImportOpen(false);
              setImportText("");
            }, children: "Fermer" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                className: btnPrimary,
                disabled: busy || !parsedImport.length || parsedImport.some((r) => r.err) || !parsedImport.some((r) => r.qty > 0),
                onClick: submitImport,
                children: [
                  "Importer (",
                  parsedImport.filter((r) => !r.err && r.qty > 0).length,
                  " ligne(s))"
                ]
              }
            )
          ] })
        ] })
      ] }) }),
      entryOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-4 sm:p-5 max-h-[92vh] overflow-y-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "font-bold text-base mb-3", children: "Bon d'entr\xE9e \u2014 r\xE9ception mat\xE9riel" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "hidden sm:grid grid-cols-[1fr_5.5rem_2rem] gap-2 mb-1 px-0.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: labelCls, children: "Article" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `${labelCls} text-center`, children: "Quantit\xE9" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(EntryLinesEditor, { items: items.filter((i) => i.active), lines: entryLines, setLines: setEntryLines, disabled: busy, inputCls, taxonomy, onAddOption: addTaxOption }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid sm:grid-cols-2 gap-2 mt-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Exp\xE9diteur *" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: inputCls, value: entrySenderType, onChange: (e) => setEntrySenderType(e.target.value), children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "htc", children: "Client HTC" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "supplier", children: "Fournisseur divers" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Nom de l'exp\xE9diteur" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: entrySenderType === "htc" ? "Ex. HTC Congo \u2014 warehouse" : "Ex. Nom du fournisseur", value: entrySupplier, onChange: (e) => setEntrySupplier(e.target.value) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Fonction du client" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: inputCls, value: entrySenderRole, onChange: (e) => setEntrySenderRole(e.target.value), children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "htc_logistician", children: "Logisticien HTC" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "htc_supervisor", children: "Superviseur Zonal HTC" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "resp_ingenierie", children: "Responsable Ing\xE9nierie" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "service_ingenierie", children: "Service Ing\xE9nierie" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "resp_projets", children: "Responsable Projets" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "directeur_operations", children: "Directeur des Op\xE9rations" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "directeur_performance", children: "Directeur Performance" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "field_supervisor", children: "Field Supervisor" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "technician", children: "Technicien" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "supplier_agent", children: "Agent fournisseur" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "warehouse", children: "Magasinier" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "N\xB0 SMR (bon de sortie de l'exp\xE9diteur)" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "Ex. SMR-2026-078", value: entrySmr, onChange: (e) => setEntrySmr(e.target.value) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "B\xE9n\xE9ficiaire" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, value: entryBeneficiary, onChange: (e) => setEntryBeneficiary(e.target.value) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Date d'entr\xE9e" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "date", className: inputCls, value: entryDate, onChange: (e) => setEntryDate(e.target.value) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: labelCls, children: "Motif / r\xE9f\xE9rence" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: inputCls, placeholder: "BL, livraison HTC\u2026", value: entryReason, onChange: (e) => setEntryReason(e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 mt-3 justify-end", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnGhost, onClick: () => setEntryOpen(false), children: "Fermer" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: btnPrimary, disabled: busy, onClick: submitEntry, children: "\xC9mettre le bon d'entr\xE9e" })
        ] })
      ] }) })
    ] });
  };
  var HtcWarehouseModal_default = HtcWarehouseModal;
})();
