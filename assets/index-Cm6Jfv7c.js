(function () {
  const l = document.createElement("link").relList;
  if (l && l.supports && l.supports("modulepreload")) return;
  for (const d of document.querySelectorAll('link[rel="modulepreload"]')) o(d);
  new MutationObserver((d) => {
    for (const f of d)
      if (f.type === "childList")
        for (const m of f.addedNodes)
          m.tagName === "LINK" && m.rel === "modulepreload" && o(m);
  }).observe(document, { childList: !0, subtree: !0 });
  function c(d) {
    const f = {};
    return (
      d.integrity && (f.integrity = d.integrity),
      d.referrerPolicy && (f.referrerPolicy = d.referrerPolicy),
      d.crossOrigin === "use-credentials"
        ? (f.credentials = "include")
        : d.crossOrigin === "anonymous"
        ? (f.credentials = "omit")
        : (f.credentials = "same-origin"),
      f
    );
  }
  function o(d) {
    if (d.ep) return;
    d.ep = !0;
    const f = c(d);
    fetch(d.href, f);
  }
})();
function Vy(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default")
    ? s.default
    : s;
}
var Yo = { exports: {} },
  ki = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var hh;
function Qy() {
  if (hh) return ki;
  hh = 1;
  var s = Symbol.for("react.transitional.element"),
    l = Symbol.for("react.fragment");
  function c(o, d, f) {
    var m = null;
    if (
      (f !== void 0 && (m = "" + f),
      d.key !== void 0 && (m = "" + d.key),
      "key" in d)
    ) {
      f = {};
      for (var g in d) g !== "key" && (f[g] = d[g]);
    } else f = d;
    return (
      (d = f.ref),
      { $$typeof: s, type: o, key: m, ref: d !== void 0 ? d : null, props: f }
    );
  }
  return (ki.Fragment = l), (ki.jsx = c), (ki.jsxs = c), ki;
}
var ph;
function Xy() {
  return ph || ((ph = 1), (Yo.exports = Qy())), Yo.exports;
}
var i = Xy(),
  Go = { exports: {} },
  fe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var mh;
function Wy() {
  if (mh) return fe;
  mh = 1;
  var s = Symbol.for("react.transitional.element"),
    l = Symbol.for("react.portal"),
    c = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    d = Symbol.for("react.profiler"),
    f = Symbol.for("react.consumer"),
    m = Symbol.for("react.context"),
    g = Symbol.for("react.forward_ref"),
    y = Symbol.for("react.suspense"),
    p = Symbol.for("react.memo"),
    x = Symbol.for("react.lazy"),
    b = Symbol.iterator;
  function A(w) {
    return w === null || typeof w != "object"
      ? null
      : ((w = (b && w[b]) || w["@@iterator"]),
        typeof w == "function" ? w : null);
  }
  var R = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    j = Object.assign,
    L = {};
  function q(w, X, $) {
    (this.props = w),
      (this.context = X),
      (this.refs = L),
      (this.updater = $ || R);
  }
  (q.prototype.isReactComponent = {}),
    (q.prototype.setState = function (w, X) {
      if (typeof w != "object" && typeof w != "function" && w != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, w, X, "setState");
    }),
    (q.prototype.forceUpdate = function (w) {
      this.updater.enqueueForceUpdate(this, w, "forceUpdate");
    });
  function E() {}
  E.prototype = q.prototype;
  function T(w, X, $) {
    (this.props = w),
      (this.context = X),
      (this.refs = L),
      (this.updater = $ || R);
  }
  var C = (T.prototype = new E());
  (C.constructor = T), j(C, q.prototype), (C.isPureReactComponent = !0);
  var Y = Array.isArray,
    H = { H: null, A: null, T: null, S: null, V: null },
    F = Object.prototype.hasOwnProperty;
  function _(w, X, $, ee, se, xe) {
    return (
      ($ = xe.ref),
      { $$typeof: s, type: w, key: X, ref: $ !== void 0 ? $ : null, props: xe }
    );
  }
  function P(w, X) {
    return _(w.type, X, void 0, void 0, void 0, w.props);
  }
  function W(w) {
    return typeof w == "object" && w !== null && w.$$typeof === s;
  }
  function I(w) {
    var X = { "=": "=0", ":": "=2" };
    return (
      "$" +
      w.replace(/[=:]/g, function ($) {
        return X[$];
      })
    );
  }
  var J = /\/+/g;
  function te(w, X) {
    return typeof w == "object" && w !== null && w.key != null
      ? I("" + w.key)
      : X.toString(36);
  }
  function le() {}
  function pe(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (
          (typeof w.status == "string"
            ? w.then(le, le)
            : ((w.status = "pending"),
              w.then(
                function (X) {
                  w.status === "pending" &&
                    ((w.status = "fulfilled"), (w.value = X));
                },
                function (X) {
                  w.status === "pending" &&
                    ((w.status = "rejected"), (w.reason = X));
                }
              )),
          w.status)
        ) {
          case "fulfilled":
            return w.value;
          case "rejected":
            throw w.reason;
        }
    }
    throw w;
  }
  function ue(w, X, $, ee, se) {
    var xe = typeof w;
    (xe === "undefined" || xe === "boolean") && (w = null);
    var de = !1;
    if (w === null) de = !0;
    else
      switch (xe) {
        case "bigint":
        case "string":
        case "number":
          de = !0;
          break;
        case "object":
          switch (w.$$typeof) {
            case s:
            case l:
              de = !0;
              break;
            case x:
              return (de = w._init), ue(de(w._payload), X, $, ee, se);
          }
      }
    if (de)
      return (
        (se = se(w)),
        (de = ee === "" ? "." + te(w, 0) : ee),
        Y(se)
          ? (($ = ""),
            de != null && ($ = de.replace(J, "$&/") + "/"),
            ue(se, X, $, "", function (ln) {
              return ln;
            }))
          : se != null &&
            (W(se) &&
              (se = P(
                se,
                $ +
                  (se.key == null || (w && w.key === se.key)
                    ? ""
                    : ("" + se.key).replace(J, "$&/") + "/") +
                  de
              )),
            X.push(se)),
        1
      );
    de = 0;
    var lt = ee === "" ? "." : ee + ":";
    if (Y(w))
      for (var Re = 0; Re < w.length; Re++)
        (ee = w[Re]), (xe = lt + te(ee, Re)), (de += ue(ee, X, $, xe, se));
    else if (((Re = A(w)), typeof Re == "function"))
      for (w = Re.call(w), Re = 0; !(ee = w.next()).done; )
        (ee = ee.value), (xe = lt + te(ee, Re++)), (de += ue(ee, X, $, xe, se));
    else if (xe === "object") {
      if (typeof w.then == "function") return ue(pe(w), X, $, ee, se);
      throw (
        ((X = String(w)),
        Error(
          "Objects are not valid as a React child (found: " +
            (X === "[object Object]"
              ? "object with keys {" + Object.keys(w).join(", ") + "}"
              : X) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    }
    return de;
  }
  function O(w, X, $) {
    if (w == null) return w;
    var ee = [],
      se = 0;
    return (
      ue(w, ee, "", "", function (xe) {
        return X.call($, xe, se++);
      }),
      ee
    );
  }
  function K(w) {
    if (w._status === -1) {
      var X = w._result;
      (X = X()),
        X.then(
          function ($) {
            (w._status === 0 || w._status === -1) &&
              ((w._status = 1), (w._result = $));
          },
          function ($) {
            (w._status === 0 || w._status === -1) &&
              ((w._status = 2), (w._result = $));
          }
        ),
        w._status === -1 && ((w._status = 0), (w._result = X));
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var Z =
    typeof reportError == "function"
      ? reportError
      : function (w) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var X = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof w == "object" &&
                w !== null &&
                typeof w.message == "string"
                  ? String(w.message)
                  : String(w),
              error: w,
            });
            if (!window.dispatchEvent(X)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", w);
            return;
          }
          console.error(w);
        };
  function ae() {}
  return (
    (fe.Children = {
      map: O,
      forEach: function (w, X, $) {
        O(
          w,
          function () {
            X.apply(this, arguments);
          },
          $
        );
      },
      count: function (w) {
        var X = 0;
        return (
          O(w, function () {
            X++;
          }),
          X
        );
      },
      toArray: function (w) {
        return (
          O(w, function (X) {
            return X;
          }) || []
        );
      },
      only: function (w) {
        if (!W(w))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return w;
      },
    }),
    (fe.Component = q),
    (fe.Fragment = c),
    (fe.Profiler = d),
    (fe.PureComponent = T),
    (fe.StrictMode = o),
    (fe.Suspense = y),
    (fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H),
    (fe.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (w) {
        return H.H.useMemoCache(w);
      },
    }),
    (fe.cache = function (w) {
      return function () {
        return w.apply(null, arguments);
      };
    }),
    (fe.cloneElement = function (w, X, $) {
      if (w == null)
        throw Error(
          "The argument must be a React element, but you passed " + w + "."
        );
      var ee = j({}, w.props),
        se = w.key,
        xe = void 0;
      if (X != null)
        for (de in (X.ref !== void 0 && (xe = void 0),
        X.key !== void 0 && (se = "" + X.key),
        X))
          !F.call(X, de) ||
            de === "key" ||
            de === "__self" ||
            de === "__source" ||
            (de === "ref" && X.ref === void 0) ||
            (ee[de] = X[de]);
      var de = arguments.length - 2;
      if (de === 1) ee.children = $;
      else if (1 < de) {
        for (var lt = Array(de), Re = 0; Re < de; Re++)
          lt[Re] = arguments[Re + 2];
        ee.children = lt;
      }
      return _(w.type, se, void 0, void 0, xe, ee);
    }),
    (fe.createContext = function (w) {
      return (
        (w = {
          $$typeof: m,
          _currentValue: w,
          _currentValue2: w,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (w.Provider = w),
        (w.Consumer = { $$typeof: f, _context: w }),
        w
      );
    }),
    (fe.createElement = function (w, X, $) {
      var ee,
        se = {},
        xe = null;
      if (X != null)
        for (ee in (X.key !== void 0 && (xe = "" + X.key), X))
          F.call(X, ee) &&
            ee !== "key" &&
            ee !== "__self" &&
            ee !== "__source" &&
            (se[ee] = X[ee]);
      var de = arguments.length - 2;
      if (de === 1) se.children = $;
      else if (1 < de) {
        for (var lt = Array(de), Re = 0; Re < de; Re++)
          lt[Re] = arguments[Re + 2];
        se.children = lt;
      }
      if (w && w.defaultProps)
        for (ee in ((de = w.defaultProps), de))
          se[ee] === void 0 && (se[ee] = de[ee]);
      return _(w, xe, void 0, void 0, null, se);
    }),
    (fe.createRef = function () {
      return { current: null };
    }),
    (fe.forwardRef = function (w) {
      return { $$typeof: g, render: w };
    }),
    (fe.isValidElement = W),
    (fe.lazy = function (w) {
      return { $$typeof: x, _payload: { _status: -1, _result: w }, _init: K };
    }),
    (fe.memo = function (w, X) {
      return { $$typeof: p, type: w, compare: X === void 0 ? null : X };
    }),
    (fe.startTransition = function (w) {
      var X = H.T,
        $ = {};
      H.T = $;
      try {
        var ee = w(),
          se = H.S;
        se !== null && se($, ee),
          typeof ee == "object" &&
            ee !== null &&
            typeof ee.then == "function" &&
            ee.then(ae, Z);
      } catch (xe) {
        Z(xe);
      } finally {
        H.T = X;
      }
    }),
    (fe.unstable_useCacheRefresh = function () {
      return H.H.useCacheRefresh();
    }),
    (fe.use = function (w) {
      return H.H.use(w);
    }),
    (fe.useActionState = function (w, X, $) {
      return H.H.useActionState(w, X, $);
    }),
    (fe.useCallback = function (w, X) {
      return H.H.useCallback(w, X);
    }),
    (fe.useContext = function (w) {
      return H.H.useContext(w);
    }),
    (fe.useDebugValue = function () {}),
    (fe.useDeferredValue = function (w, X) {
      return H.H.useDeferredValue(w, X);
    }),
    (fe.useEffect = function (w, X, $) {
      var ee = H.H;
      if (typeof $ == "function")
        throw Error(
          "useEffect CRUD overload is not enabled in this build of React."
        );
      return ee.useEffect(w, X);
    }),
    (fe.useId = function () {
      return H.H.useId();
    }),
    (fe.useImperativeHandle = function (w, X, $) {
      return H.H.useImperativeHandle(w, X, $);
    }),
    (fe.useInsertionEffect = function (w, X) {
      return H.H.useInsertionEffect(w, X);
    }),
    (fe.useLayoutEffect = function (w, X) {
      return H.H.useLayoutEffect(w, X);
    }),
    (fe.useMemo = function (w, X) {
      return H.H.useMemo(w, X);
    }),
    (fe.useOptimistic = function (w, X) {
      return H.H.useOptimistic(w, X);
    }),
    (fe.useReducer = function (w, X, $) {
      return H.H.useReducer(w, X, $);
    }),
    (fe.useRef = function (w) {
      return H.H.useRef(w);
    }),
    (fe.useState = function (w) {
      return H.H.useState(w);
    }),
    (fe.useSyncExternalStore = function (w, X, $) {
      return H.H.useSyncExternalStore(w, X, $);
    }),
    (fe.useTransition = function () {
      return H.H.useTransition();
    }),
    (fe.version = "19.1.0"),
    fe
  );
}
var yh;
function cc() {
  return yh || ((yh = 1), (Go.exports = Wy())), Go.exports;
}
var k = cc();
const qe = Vy(k);
var qo = { exports: {} },
  Li = {},
  Vo = { exports: {} },
  Qo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var gh;
function Iy() {
  return (
    gh ||
      ((gh = 1),
      (function (s) {
        function l(O, K) {
          var Z = O.length;
          O.push(K);
          e: for (; 0 < Z; ) {
            var ae = (Z - 1) >>> 1,
              w = O[ae];
            if (0 < d(w, K)) (O[ae] = K), (O[Z] = w), (Z = ae);
            else break e;
          }
        }
        function c(O) {
          return O.length === 0 ? null : O[0];
        }
        function o(O) {
          if (O.length === 0) return null;
          var K = O[0],
            Z = O.pop();
          if (Z !== K) {
            O[0] = Z;
            e: for (var ae = 0, w = O.length, X = w >>> 1; ae < X; ) {
              var $ = 2 * (ae + 1) - 1,
                ee = O[$],
                se = $ + 1,
                xe = O[se];
              if (0 > d(ee, Z))
                se < w && 0 > d(xe, ee)
                  ? ((O[ae] = xe), (O[se] = Z), (ae = se))
                  : ((O[ae] = ee), (O[$] = Z), (ae = $));
              else if (se < w && 0 > d(xe, Z))
                (O[ae] = xe), (O[se] = Z), (ae = se);
              else break e;
            }
          }
          return K;
        }
        function d(O, K) {
          var Z = O.sortIndex - K.sortIndex;
          return Z !== 0 ? Z : O.id - K.id;
        }
        if (
          ((s.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var f = performance;
          s.unstable_now = function () {
            return f.now();
          };
        } else {
          var m = Date,
            g = m.now();
          s.unstable_now = function () {
            return m.now() - g;
          };
        }
        var y = [],
          p = [],
          x = 1,
          b = null,
          A = 3,
          R = !1,
          j = !1,
          L = !1,
          q = !1,
          E = typeof setTimeout == "function" ? setTimeout : null,
          T = typeof clearTimeout == "function" ? clearTimeout : null,
          C = typeof setImmediate < "u" ? setImmediate : null;
        function Y(O) {
          for (var K = c(p); K !== null; ) {
            if (K.callback === null) o(p);
            else if (K.startTime <= O)
              o(p), (K.sortIndex = K.expirationTime), l(y, K);
            else break;
            K = c(p);
          }
        }
        function H(O) {
          if (((L = !1), Y(O), !j))
            if (c(y) !== null) (j = !0), F || ((F = !0), te());
            else {
              var K = c(p);
              K !== null && ue(H, K.startTime - O);
            }
        }
        var F = !1,
          _ = -1,
          P = 5,
          W = -1;
        function I() {
          return q ? !0 : !(s.unstable_now() - W < P);
        }
        function J() {
          if (((q = !1), F)) {
            var O = s.unstable_now();
            W = O;
            var K = !0;
            try {
              e: {
                (j = !1), L && ((L = !1), T(_), (_ = -1)), (R = !0);
                var Z = A;
                try {
                  t: {
                    for (
                      Y(O), b = c(y);
                      b !== null && !(b.expirationTime > O && I());

                    ) {
                      var ae = b.callback;
                      if (typeof ae == "function") {
                        (b.callback = null), (A = b.priorityLevel);
                        var w = ae(b.expirationTime <= O);
                        if (((O = s.unstable_now()), typeof w == "function")) {
                          (b.callback = w), Y(O), (K = !0);
                          break t;
                        }
                        b === c(y) && o(y), Y(O);
                      } else o(y);
                      b = c(y);
                    }
                    if (b !== null) K = !0;
                    else {
                      var X = c(p);
                      X !== null && ue(H, X.startTime - O), (K = !1);
                    }
                  }
                  break e;
                } finally {
                  (b = null), (A = Z), (R = !1);
                }
                K = void 0;
              }
            } finally {
              K ? te() : (F = !1);
            }
          }
        }
        var te;
        if (typeof C == "function")
          te = function () {
            C(J);
          };
        else if (typeof MessageChannel < "u") {
          var le = new MessageChannel(),
            pe = le.port2;
          (le.port1.onmessage = J),
            (te = function () {
              pe.postMessage(null);
            });
        } else
          te = function () {
            E(J, 0);
          };
        function ue(O, K) {
          _ = E(function () {
            O(s.unstable_now());
          }, K);
        }
        (s.unstable_IdlePriority = 5),
          (s.unstable_ImmediatePriority = 1),
          (s.unstable_LowPriority = 4),
          (s.unstable_NormalPriority = 3),
          (s.unstable_Profiling = null),
          (s.unstable_UserBlockingPriority = 2),
          (s.unstable_cancelCallback = function (O) {
            O.callback = null;
          }),
          (s.unstable_forceFrameRate = function (O) {
            0 > O || 125 < O
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (P = 0 < O ? Math.floor(1e3 / O) : 5);
          }),
          (s.unstable_getCurrentPriorityLevel = function () {
            return A;
          }),
          (s.unstable_next = function (O) {
            switch (A) {
              case 1:
              case 2:
              case 3:
                var K = 3;
                break;
              default:
                K = A;
            }
            var Z = A;
            A = K;
            try {
              return O();
            } finally {
              A = Z;
            }
          }),
          (s.unstable_requestPaint = function () {
            q = !0;
          }),
          (s.unstable_runWithPriority = function (O, K) {
            switch (O) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                O = 3;
            }
            var Z = A;
            A = O;
            try {
              return K();
            } finally {
              A = Z;
            }
          }),
          (s.unstable_scheduleCallback = function (O, K, Z) {
            var ae = s.unstable_now();
            switch (
              (typeof Z == "object" && Z !== null
                ? ((Z = Z.delay),
                  (Z = typeof Z == "number" && 0 < Z ? ae + Z : ae))
                : (Z = ae),
              O)
            ) {
              case 1:
                var w = -1;
                break;
              case 2:
                w = 250;
                break;
              case 5:
                w = 1073741823;
                break;
              case 4:
                w = 1e4;
                break;
              default:
                w = 5e3;
            }
            return (
              (w = Z + w),
              (O = {
                id: x++,
                callback: K,
                priorityLevel: O,
                startTime: Z,
                expirationTime: w,
                sortIndex: -1,
              }),
              Z > ae
                ? ((O.sortIndex = Z),
                  l(p, O),
                  c(y) === null &&
                    O === c(p) &&
                    (L ? (T(_), (_ = -1)) : (L = !0), ue(H, Z - ae)))
                : ((O.sortIndex = w),
                  l(y, O),
                  j || R || ((j = !0), F || ((F = !0), te()))),
              O
            );
          }),
          (s.unstable_shouldYield = I),
          (s.unstable_wrapCallback = function (O) {
            var K = A;
            return function () {
              var Z = A;
              A = K;
              try {
                return O.apply(this, arguments);
              } finally {
                A = Z;
              }
            };
          });
      })(Qo)),
    Qo
  );
}
var vh;
function Zy() {
  return vh || ((vh = 1), (Vo.exports = Iy())), Vo.exports;
}
var Xo = { exports: {} },
  Fe = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var xh;
function Ky() {
  if (xh) return Fe;
  xh = 1;
  var s = cc();
  function l(y) {
    var p = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        p += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return (
      "Minified React error #" +
      y +
      "; visit " +
      p +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function c() {}
  var o = {
      d: {
        f: c,
        r: function () {
          throw Error(l(522));
        },
        D: c,
        C: c,
        L: c,
        m: c,
        X: c,
        S: c,
        M: c,
      },
      p: 0,
      findDOMNode: null,
    },
    d = Symbol.for("react.portal");
  function f(y, p, x) {
    var b =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: b == null ? null : "" + b,
      children: y,
      containerInfo: p,
      implementation: x,
    };
  }
  var m = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(y, p) {
    if (y === "font") return "";
    if (typeof p == "string") return p === "use-credentials" ? p : "";
  }
  return (
    (Fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (Fe.createPortal = function (y, p) {
      var x =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!p || (p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11))
        throw Error(l(299));
      return f(y, p, null, x);
    }),
    (Fe.flushSync = function (y) {
      var p = m.T,
        x = o.p;
      try {
        if (((m.T = null), (o.p = 2), y)) return y();
      } finally {
        (m.T = p), (o.p = x), o.d.f();
      }
    }),
    (Fe.preconnect = function (y, p) {
      typeof y == "string" &&
        (p
          ? ((p = p.crossOrigin),
            (p =
              typeof p == "string"
                ? p === "use-credentials"
                  ? p
                  : ""
                : void 0))
          : (p = null),
        o.d.C(y, p));
    }),
    (Fe.prefetchDNS = function (y) {
      typeof y == "string" && o.d.D(y);
    }),
    (Fe.preinit = function (y, p) {
      if (typeof y == "string" && p && typeof p.as == "string") {
        var x = p.as,
          b = g(x, p.crossOrigin),
          A = typeof p.integrity == "string" ? p.integrity : void 0,
          R = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
        x === "style"
          ? o.d.S(y, typeof p.precedence == "string" ? p.precedence : void 0, {
              crossOrigin: b,
              integrity: A,
              fetchPriority: R,
            })
          : x === "script" &&
            o.d.X(y, {
              crossOrigin: b,
              integrity: A,
              fetchPriority: R,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
      }
    }),
    (Fe.preinitModule = function (y, p) {
      if (typeof y == "string")
        if (typeof p == "object" && p !== null) {
          if (p.as == null || p.as === "script") {
            var x = g(p.as, p.crossOrigin);
            o.d.M(y, {
              crossOrigin: x,
              integrity: typeof p.integrity == "string" ? p.integrity : void 0,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
          }
        } else p == null && o.d.M(y);
    }),
    (Fe.preload = function (y, p) {
      if (
        typeof y == "string" &&
        typeof p == "object" &&
        p !== null &&
        typeof p.as == "string"
      ) {
        var x = p.as,
          b = g(x, p.crossOrigin);
        o.d.L(y, x, {
          crossOrigin: b,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          type: typeof p.type == "string" ? p.type : void 0,
          fetchPriority:
            typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
          referrerPolicy:
            typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
          imageSrcSet:
            typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
          imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
          media: typeof p.media == "string" ? p.media : void 0,
        });
      }
    }),
    (Fe.preloadModule = function (y, p) {
      if (typeof y == "string")
        if (p) {
          var x = g(p.as, p.crossOrigin);
          o.d.m(y, {
            as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
            crossOrigin: x,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          });
        } else o.d.m(y);
    }),
    (Fe.requestFormReset = function (y) {
      o.d.r(y);
    }),
    (Fe.unstable_batchedUpdates = function (y, p) {
      return y(p);
    }),
    (Fe.useFormState = function (y, p, x) {
      return m.H.useFormState(y, p, x);
    }),
    (Fe.useFormStatus = function () {
      return m.H.useHostTransitionStatus();
    }),
    (Fe.version = "19.1.0"),
    Fe
  );
}
var bh;
function Jy() {
  if (bh) return Xo.exports;
  bh = 1;
  function s() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (l) {
        console.error(l);
      }
  }
  return s(), (Xo.exports = Ky()), Xo.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ah;
function Py() {
  if (Ah) return Li;
  Ah = 1;
  var s = Zy(),
    l = cc(),
    c = Jy();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function d(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function f(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do (t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return);
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function m(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (f(e) !== e) throw Error(o(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = f(e)), t === null)) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var r = n.return;
      if (r === null) break;
      var u = r.alternate;
      if (u === null) {
        if (((a = r.return), a !== null)) {
          n = a;
          continue;
        }
        break;
      }
      if (r.child === u.child) {
        for (u = r.child; u; ) {
          if (u === n) return g(r), e;
          if (u === a) return g(r), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== a.return) (n = r), (a = u);
      else {
        for (var h = !1, v = r.child; v; ) {
          if (v === n) {
            (h = !0), (n = r), (a = u);
            break;
          }
          if (v === a) {
            (h = !0), (a = r), (n = u);
            break;
          }
          v = v.sibling;
        }
        if (!h) {
          for (v = u.child; v; ) {
            if (v === n) {
              (h = !0), (n = u), (a = r);
              break;
            }
            if (v === a) {
              (h = !0), (a = u), (n = r);
              break;
            }
            v = v.sibling;
          }
          if (!h) throw Error(o(189));
        }
      }
      if (n.alternate !== a) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function p(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (((t = p(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var x = Object.assign,
    b = Symbol.for("react.element"),
    A = Symbol.for("react.transitional.element"),
    R = Symbol.for("react.portal"),
    j = Symbol.for("react.fragment"),
    L = Symbol.for("react.strict_mode"),
    q = Symbol.for("react.profiler"),
    E = Symbol.for("react.provider"),
    T = Symbol.for("react.consumer"),
    C = Symbol.for("react.context"),
    Y = Symbol.for("react.forward_ref"),
    H = Symbol.for("react.suspense"),
    F = Symbol.for("react.suspense_list"),
    _ = Symbol.for("react.memo"),
    P = Symbol.for("react.lazy"),
    W = Symbol.for("react.activity"),
    I = Symbol.for("react.memo_cache_sentinel"),
    J = Symbol.iterator;
  function te(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (J && e[J]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var le = Symbol.for("react.client.reference");
  function pe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === le ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case j:
        return "Fragment";
      case q:
        return "Profiler";
      case L:
        return "StrictMode";
      case H:
        return "Suspense";
      case F:
        return "SuspenseList";
      case W:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case R:
          return "Portal";
        case C:
          return (e.displayName || "Context") + ".Provider";
        case T:
          return (e._context.displayName || "Context") + ".Consumer";
        case Y:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case _:
          return (
            (t = e.displayName || null), t !== null ? t : pe(e.type) || "Memo"
          );
        case P:
          (t = e._payload), (e = e._init);
          try {
            return pe(e(t));
          } catch {}
      }
    return null;
  }
  var ue = Array.isArray,
    O = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    K = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Z = { pending: !1, data: null, method: null, action: null },
    ae = [],
    w = -1;
  function X(e) {
    return { current: e };
  }
  function $(e) {
    0 > w || ((e.current = ae[w]), (ae[w] = null), w--);
  }
  function ee(e, t) {
    w++, (ae[w] = e.current), (e.current = t);
  }
  var se = X(null),
    xe = X(null),
    de = X(null),
    lt = X(null);
  function Re(e, t) {
    switch ((ee(de, t), ee(xe, e), ee(se, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? qf(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          (t = qf(t)), (e = Vf(t, e));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    $(se), ee(se, e);
  }
  function ln() {
    $(se), $(xe), $(de);
  }
  function ws(e) {
    e.memoizedState !== null && ee(lt, e);
    var t = se.current,
      n = Vf(t, e.type);
    t !== n && (ee(xe, e), ee(se, n));
  }
  function Ii(e) {
    xe.current === e && ($(se), $(xe)),
      lt.current === e && ($(lt), (Oi._currentValue = Z));
  }
  var js = Object.prototype.hasOwnProperty,
    Ts = s.unstable_scheduleCallback,
    Es = s.unstable_cancelCallback,
    bp = s.unstable_shouldYield,
    Ap = s.unstable_requestPaint,
    Nt = s.unstable_now,
    Sp = s.unstable_getCurrentPriorityLevel,
    bc = s.unstable_ImmediatePriority,
    Ac = s.unstable_UserBlockingPriority,
    Zi = s.unstable_NormalPriority,
    wp = s.unstable_LowPriority,
    Sc = s.unstable_IdlePriority,
    jp = s.log,
    Tp = s.unstable_setDisableYieldValue,
    Ya = null,
    st = null;
  function sn(e) {
    if (
      (typeof jp == "function" && Tp(e),
      st && typeof st.setStrictMode == "function")
    )
      try {
        st.setStrictMode(Ya, e);
      } catch {}
  }
  var rt = Math.clz32 ? Math.clz32 : Np,
    Ep = Math.log,
    Cp = Math.LN2;
  function Np(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((Ep(e) / Cp) | 0)) | 0;
  }
  var Ki = 256,
    Ji = 4194304;
  function On(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Pi(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var r = 0,
      u = e.suspendedLanes,
      h = e.pingedLanes;
    e = e.warmLanes;
    var v = a & 134217727;
    return (
      v !== 0
        ? ((a = v & ~u),
          a !== 0
            ? (r = On(a))
            : ((h &= v),
              h !== 0
                ? (r = On(h))
                : n || ((n = v & ~e), n !== 0 && (r = On(n)))))
        : ((v = a & ~u),
          v !== 0
            ? (r = On(v))
            : h !== 0
            ? (r = On(h))
            : n || ((n = a & ~e), n !== 0 && (r = On(n)))),
      r === 0
        ? 0
        : t !== 0 &&
          t !== r &&
          (t & u) === 0 &&
          ((u = r & -r),
          (n = t & -t),
          u >= n || (u === 32 && (n & 4194048) !== 0))
        ? t
        : r
    );
  }
  function Ga(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Rp(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function wc() {
    var e = Ki;
    return (Ki <<= 1), (Ki & 4194048) === 0 && (Ki = 256), e;
  }
  function jc() {
    var e = Ji;
    return (Ji <<= 1), (Ji & 62914560) === 0 && (Ji = 4194304), e;
  }
  function Cs(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function qa(e, t) {
    (e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
  }
  function Mp(e, t, n, a, r, u) {
    var h = e.pendingLanes;
    (e.pendingLanes = n),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= n),
      (e.entangledLanes &= n),
      (e.errorRecoveryDisabledLanes &= n),
      (e.shellSuspendCounter = 0);
    var v = e.entanglements,
      S = e.expirationTimes,
      z = e.hiddenUpdates;
    for (n = h & ~n; 0 < n; ) {
      var G = 31 - rt(n),
        Q = 1 << G;
      (v[G] = 0), (S[G] = -1);
      var B = z[G];
      if (B !== null)
        for (z[G] = null, G = 0; G < B.length; G++) {
          var U = B[G];
          U !== null && (U.lane &= -536870913);
        }
      n &= ~Q;
    }
    a !== 0 && Tc(e, a, 0),
      u !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(h & ~t));
  }
  function Tc(e, t, n) {
    (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
    var a = 31 - rt(t);
    (e.entangledLanes |= t),
      (e.entanglements[a] = e.entanglements[a] | 1073741824 | (n & 4194090));
  }
  function Ec(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n; ) {
      var a = 31 - rt(n),
        r = 1 << a;
      (r & t) | (e[a] & t) && (e[a] |= t), (n &= ~r);
    }
  }
  function Ns(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Rs(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Cc() {
    var e = K.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : rh(e.type));
  }
  function Op(e, t) {
    var n = K.p;
    try {
      return (K.p = e), t();
    } finally {
      K.p = n;
    }
  }
  var rn = Math.random().toString(36).slice(2),
    Je = "__reactFiber$" + rn,
    et = "__reactProps$" + rn,
    Fn = "__reactContainer$" + rn,
    Ms = "__reactEvents$" + rn,
    Dp = "__reactListeners$" + rn,
    zp = "__reactHandles$" + rn,
    Nc = "__reactResources$" + rn,
    Va = "__reactMarker$" + rn;
  function Os(e) {
    delete e[Je], delete e[et], delete e[Ms], delete e[Dp], delete e[zp];
  }
  function _n(e) {
    var t = e[Je];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if ((t = n[Fn] || n[Je])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = If(e); e !== null; ) {
            if ((n = e[Je])) return n;
            e = If(e);
          }
        return t;
      }
      (e = n), (n = e.parentNode);
    }
    return null;
  }
  function $n(e) {
    if ((e = e[Je] || e[Fn])) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Qa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function ea(e) {
    var t = e[Nc];
    return (
      t ||
        (t = e[Nc] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function Ve(e) {
    e[Va] = !0;
  }
  var Rc = new Set(),
    Mc = {};
  function Dn(e, t) {
    ta(e, t), ta(e + "Capture", t);
  }
  function ta(e, t) {
    for (Mc[e] = t, e = 0; e < t.length; e++) Rc.add(t[e]);
  }
  var Bp = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ),
    Oc = {},
    Dc = {};
  function Up(e) {
    return js.call(Dc, e)
      ? !0
      : js.call(Oc, e)
      ? !1
      : Bp.test(e)
      ? (Dc[e] = !0)
      : ((Oc[e] = !0), !1);
  }
  function Fi(e, t, n) {
    if (Up(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + n);
      }
  }
  function _i(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + n);
    }
  }
  function Ht(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, "" + a);
    }
  }
  var Ds, zc;
  function na(e) {
    if (Ds === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        (Ds = (t && t[1]) || ""),
          (zc =
            -1 <
            n.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < n.stack.indexOf("@")
              ? "@unknown:0:0"
              : "");
      }
    return (
      `
` +
      Ds +
      e +
      zc
    );
  }
  var zs = !1;
  function Bs(e, t) {
    if (!e || zs) return "";
    zs = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var Q = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(Q.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(Q, []);
                } catch (U) {
                  var B = U;
                }
                Reflect.construct(e, [], Q);
              } else {
                try {
                  Q.call();
                } catch (U) {
                  B = U;
                }
                e.call(Q.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (U) {
                B = U;
              }
              (Q = e()) &&
                typeof Q.catch == "function" &&
                Q.catch(function () {});
            }
          } catch (U) {
            if (U && B && typeof U.stack == "string") return [U.stack, B.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      r &&
        r.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = a.DetermineComponentFrameRoot(),
        h = u[0],
        v = u[1];
      if (h && v) {
        var S = h.split(`
`),
          z = v.split(`
`);
        for (
          r = a = 0;
          a < S.length && !S[a].includes("DetermineComponentFrameRoot");

        )
          a++;
        for (; r < z.length && !z[r].includes("DetermineComponentFrameRoot"); )
          r++;
        if (a === S.length || r === z.length)
          for (
            a = S.length - 1, r = z.length - 1;
            1 <= a && 0 <= r && S[a] !== z[r];

          )
            r--;
        for (; 1 <= a && 0 <= r; a--, r--)
          if (S[a] !== z[r]) {
            if (a !== 1 || r !== 1)
              do
                if ((a--, r--, 0 > r || S[a] !== z[r])) {
                  var G =
                    `
` + S[a].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      G.includes("<anonymous>") &&
                      (G = G.replace("<anonymous>", e.displayName)),
                    G
                  );
                }
              while (1 <= a && 0 <= r);
            break;
          }
      }
    } finally {
      (zs = !1), (Error.prepareStackTrace = n);
    }
    return (n = e ? e.displayName || e.name : "") ? na(n) : "";
  }
  function kp(e) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return na(e.type);
      case 16:
        return na("Lazy");
      case 13:
        return na("Suspense");
      case 19:
        return na("SuspenseList");
      case 0:
      case 15:
        return Bs(e.type, !1);
      case 11:
        return Bs(e.type.render, !1);
      case 1:
        return Bs(e.type, !0);
      case 31:
        return na("Activity");
      default:
        return "";
    }
  }
  function Bc(e) {
    try {
      var t = "";
      do (t += kp(e)), (e = e.return);
      while (e);
      return t;
    } catch (n) {
      return (
        `
Error generating stack: ` +
        n.message +
        `
` +
        n.stack
      );
    }
  }
  function yt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Uc(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Lp(e) {
    var t = Uc(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      a = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var r = n.get,
        u = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return r.call(this);
          },
          set: function (h) {
            (a = "" + h), u.call(this, h);
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (h) {
            a = "" + h;
          },
          stopTracking: function () {
            (e._valueTracker = null), delete e[t];
          },
        }
      );
    }
  }
  function $i(e) {
    e._valueTracker || (e._valueTracker = Lp(e));
  }
  function kc(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      a = "";
    return (
      e && (a = Uc(e) ? (e.checked ? "true" : "false") : e.value),
      (e = a),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function el(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Hp = /[\n"\\]/g;
  function gt(e) {
    return e.replace(Hp, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Us(e, t, n, a, r, u, h, v) {
    (e.name = ""),
      h != null &&
      typeof h != "function" &&
      typeof h != "symbol" &&
      typeof h != "boolean"
        ? (e.type = h)
        : e.removeAttribute("type"),
      t != null
        ? h === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + yt(t))
          : e.value !== "" + yt(t) && (e.value = "" + yt(t))
        : (h !== "submit" && h !== "reset") || e.removeAttribute("value"),
      t != null
        ? ks(e, h, yt(t))
        : n != null
        ? ks(e, h, yt(n))
        : a != null && e.removeAttribute("value"),
      r == null && u != null && (e.defaultChecked = !!u),
      r != null &&
        (e.checked = r && typeof r != "function" && typeof r != "symbol"),
      v != null &&
      typeof v != "function" &&
      typeof v != "symbol" &&
      typeof v != "boolean"
        ? (e.name = "" + yt(v))
        : e.removeAttribute("name");
  }
  function Lc(e, t, n, a, r, u, h, v) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (e.type = u),
      t != null || n != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || t != null)) return;
      (n = n != null ? "" + yt(n) : ""),
        (t = t != null ? "" + yt(t) : n),
        v || t === e.value || (e.value = t),
        (e.defaultValue = t);
    }
    (a = a ?? r),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (e.checked = v ? e.checked : !!a),
      (e.defaultChecked = !!a),
      h != null &&
        typeof h != "function" &&
        typeof h != "symbol" &&
        typeof h != "boolean" &&
        (e.name = h);
  }
  function ks(e, t, n) {
    (t === "number" && el(e.ownerDocument) === e) ||
      e.defaultValue === "" + n ||
      (e.defaultValue = "" + n);
  }
  function aa(e, t, n, a) {
    if (((e = e.options), t)) {
      t = {};
      for (var r = 0; r < n.length; r++) t["$" + n[r]] = !0;
      for (n = 0; n < e.length; n++)
        (r = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== r && (e[n].selected = r),
          r && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + yt(n), t = null, r = 0; r < e.length; r++) {
        if (e[r].value === n) {
          (e[r].selected = !0), a && (e[r].defaultSelected = !0);
          return;
        }
        t !== null || e[r].disabled || (t = e[r]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Hc(e, t, n) {
    if (
      t != null &&
      ((t = "" + yt(t)), t !== e.value && (e.value = t), n == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + yt(n) : "";
  }
  function Yc(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(o(92));
        if (ue(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), (t = n);
    }
    (n = yt(t)),
      (e.defaultValue = n),
      (a = e.textContent),
      a === n && a !== "" && a !== null && (e.value = a);
  }
  function ia(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Yp = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Gc(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === ""
      ? a
        ? e.setProperty(t, "")
        : t === "float"
        ? (e.cssFloat = "")
        : (e[t] = "")
      : a
      ? e.setProperty(t, n)
      : typeof n != "number" || n === 0 || Yp.has(t)
      ? t === "float"
        ? (e.cssFloat = n)
        : (e[t] = ("" + n).trim())
      : (e[t] = n + "px");
  }
  function qc(e, t, n) {
    if (t != null && typeof t != "object") throw Error(o(62));
    if (((e = e.style), n != null)) {
      for (var a in n)
        !n.hasOwnProperty(a) ||
          (t != null && t.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? e.setProperty(a, "")
            : a === "float"
            ? (e.cssFloat = "")
            : (e[a] = ""));
      for (var r in t)
        (a = t[r]), t.hasOwnProperty(r) && n[r] !== a && Gc(e, r, a);
    } else for (var u in t) t.hasOwnProperty(u) && Gc(e, u, t[u]);
  }
  function Ls(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Gp = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    qp =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function tl(e) {
    return qp.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  var Hs = null;
  function Ys(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var la = null,
    sa = null;
  function Vc(e) {
    var t = $n(e);
    if (t && (e = t.stateNode)) {
      var n = e[et] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Us(
              e,
              n.value,
              n.defaultValue,
              n.defaultValue,
              n.checked,
              n.defaultChecked,
              n.type,
              n.name
            ),
            (t = n.name),
            n.type === "radio" && t != null)
          ) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                'input[name="' + gt("" + t) + '"][type="radio"]'
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var r = a[et] || null;
                if (!r) throw Error(o(90));
                Us(
                  a,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              (a = n[t]), a.form === e.form && kc(a);
          }
          break e;
        case "textarea":
          Hc(e, n.value, n.defaultValue);
          break e;
        case "select":
          (t = n.value), t != null && aa(e, !!n.multiple, t, !1);
      }
    }
  }
  var Gs = !1;
  function Qc(e, t, n) {
    if (Gs) return e(t, n);
    Gs = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (
        ((Gs = !1),
        (la !== null || sa !== null) &&
          (Gl(), la && ((t = la), (e = sa), (sa = la = null), Vc(t), e)))
      )
        for (t = 0; t < e.length; t++) Vc(e[t]);
    }
  }
  function Xa(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[et] || null;
    if (a === null) return null;
    n = a[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) ||
          ((e = e.type),
          (a = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !a);
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(o(231, t, typeof n));
    return n;
  }
  var Yt = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    qs = !1;
  if (Yt)
    try {
      var Wa = {};
      Object.defineProperty(Wa, "passive", {
        get: function () {
          qs = !0;
        },
      }),
        window.addEventListener("test", Wa, Wa),
        window.removeEventListener("test", Wa, Wa);
    } catch {
      qs = !1;
    }
  var on = null,
    Vs = null,
    nl = null;
  function Xc() {
    if (nl) return nl;
    var e,
      t = Vs,
      n = t.length,
      a,
      r = "value" in on ? on.value : on.textContent,
      u = r.length;
    for (e = 0; e < n && t[e] === r[e]; e++);
    var h = n - e;
    for (a = 1; a <= h && t[n - a] === r[u - a]; a++);
    return (nl = r.slice(e, 1 < a ? 1 - a : void 0));
  }
  function al(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function il() {
    return !0;
  }
  function Wc() {
    return !1;
  }
  function tt(e) {
    function t(n, a, r, u, h) {
      (this._reactName = n),
        (this._targetInst = r),
        (this.type = a),
        (this.nativeEvent = u),
        (this.target = h),
        (this.currentTarget = null);
      for (var v in e)
        e.hasOwnProperty(v) && ((n = e[v]), (this[v] = n ? n(u) : u[v]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? il
          : Wc),
        (this.isPropagationStopped = Wc),
        this
      );
    }
    return (
      x(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = il));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = il));
        },
        persist: function () {},
        isPersistent: il,
      }),
      t
    );
  }
  var zn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ll = tt(zn),
    Ia = x({}, zn, { view: 0, detail: 0 }),
    Vp = tt(Ia),
    Qs,
    Xs,
    Za,
    sl = x({}, Ia, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Is,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Za &&
              (Za && e.type === "mousemove"
                ? ((Qs = e.screenX - Za.screenX), (Xs = e.screenY - Za.screenY))
                : (Xs = Qs = 0),
              (Za = e)),
            Qs);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Xs;
      },
    }),
    Ic = tt(sl),
    Qp = x({}, sl, { dataTransfer: 0 }),
    Xp = tt(Qp),
    Wp = x({}, Ia, { relatedTarget: 0 }),
    Ws = tt(Wp),
    Ip = x({}, zn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Zp = tt(Ip),
    Kp = x({}, zn, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Jp = tt(Kp),
    Pp = x({}, zn, { data: 0 }),
    Zc = tt(Pp),
    Fp = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    _p = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    $p = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function em(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = $p[e])
      ? !!t[e]
      : !1;
  }
  function Is() {
    return em;
  }
  var tm = x({}, Ia, {
      key: function (e) {
        if (e.key) {
          var t = Fp[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = al(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
          ? _p[e.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Is,
      charCode: function (e) {
        return e.type === "keypress" ? al(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? al(e)
          : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
      },
    }),
    nm = tt(tm),
    am = x({}, sl, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Kc = tt(am),
    im = x({}, Ia, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Is,
    }),
    lm = tt(im),
    sm = x({}, zn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    rm = tt(sm),
    om = x({}, sl, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
          ? -e.wheelDeltaX
          : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
          ? -e.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    cm = tt(om),
    um = x({}, zn, { newState: 0, oldState: 0 }),
    dm = tt(um),
    fm = [9, 13, 27, 32],
    Zs = Yt && "CompositionEvent" in window,
    Ka = null;
  Yt && "documentMode" in document && (Ka = document.documentMode);
  var hm = Yt && "TextEvent" in window && !Ka,
    Jc = Yt && (!Zs || (Ka && 8 < Ka && 11 >= Ka)),
    Pc = " ",
    Fc = !1;
  function _c(e, t) {
    switch (e) {
      case "keyup":
        return fm.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function $c(e) {
    return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
  }
  var ra = !1;
  function pm(e, t) {
    switch (e) {
      case "compositionend":
        return $c(t);
      case "keypress":
        return t.which !== 32 ? null : ((Fc = !0), Pc);
      case "textInput":
        return (e = t.data), e === Pc && Fc ? null : e;
      default:
        return null;
    }
  }
  function mm(e, t) {
    if (ra)
      return e === "compositionend" || (!Zs && _c(e, t))
        ? ((e = Xc()), (nl = Vs = on = null), (ra = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Jc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ym = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function eu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ym[e.type] : t === "textarea";
  }
  function tu(e, t, n, a) {
    la ? (sa ? sa.push(a) : (sa = [a])) : (la = a),
      (t = Il(t, "onChange")),
      0 < t.length &&
        ((n = new ll("onChange", "change", null, n, a)),
        e.push({ event: n, listeners: t }));
  }
  var Ja = null,
    Pa = null;
  function gm(e) {
    kf(e, 0);
  }
  function rl(e) {
    var t = Qa(e);
    if (kc(t)) return e;
  }
  function nu(e, t) {
    if (e === "change") return t;
  }
  var au = !1;
  if (Yt) {
    var Ks;
    if (Yt) {
      var Js = "oninput" in document;
      if (!Js) {
        var iu = document.createElement("div");
        iu.setAttribute("oninput", "return;"),
          (Js = typeof iu.oninput == "function");
      }
      Ks = Js;
    } else Ks = !1;
    au = Ks && (!document.documentMode || 9 < document.documentMode);
  }
  function lu() {
    Ja && (Ja.detachEvent("onpropertychange", su), (Pa = Ja = null));
  }
  function su(e) {
    if (e.propertyName === "value" && rl(Pa)) {
      var t = [];
      tu(t, Pa, e, Ys(e)), Qc(gm, t);
    }
  }
  function vm(e, t, n) {
    e === "focusin"
      ? (lu(), (Ja = t), (Pa = n), Ja.attachEvent("onpropertychange", su))
      : e === "focusout" && lu();
  }
  function xm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return rl(Pa);
  }
  function bm(e, t) {
    if (e === "click") return rl(t);
  }
  function Am(e, t) {
    if (e === "input" || e === "change") return rl(t);
  }
  function Sm(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var ot = typeof Object.is == "function" ? Object.is : Sm;
  function Fa(e, t) {
    if (ot(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var r = n[a];
      if (!js.call(t, r) || !ot(e[r], t[r])) return !1;
    }
    return !0;
  }
  function ru(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ou(e, t) {
    var n = ru(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (((a = e + n.textContent.length), e <= t && a >= t))
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = ru(n);
    }
  }
  function cu(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
        ? cu(e, t.parentNode)
        : "contains" in e
        ? e.contains(t)
        : e.compareDocumentPosition
        ? !!(e.compareDocumentPosition(t) & 16)
        : !1
      : !1;
  }
  function uu(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = el(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = el(e.document);
    }
    return t;
  }
  function Ps(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var wm = Yt && "documentMode" in document && 11 >= document.documentMode,
    oa = null,
    Fs = null,
    _a = null,
    _s = !1;
  function du(e, t, n) {
    var a =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    _s ||
      oa == null ||
      oa !== el(a) ||
      ((a = oa),
      "selectionStart" in a && Ps(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (_a && Fa(_a, a)) ||
        ((_a = a),
        (a = Il(Fs, "onSelect")),
        0 < a.length &&
          ((t = new ll("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: a }),
          (t.target = oa))));
  }
  function Bn(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var ca = {
      animationend: Bn("Animation", "AnimationEnd"),
      animationiteration: Bn("Animation", "AnimationIteration"),
      animationstart: Bn("Animation", "AnimationStart"),
      transitionrun: Bn("Transition", "TransitionRun"),
      transitionstart: Bn("Transition", "TransitionStart"),
      transitioncancel: Bn("Transition", "TransitionCancel"),
      transitionend: Bn("Transition", "TransitionEnd"),
    },
    $s = {},
    fu = {};
  Yt &&
    ((fu = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete ca.animationend.animation,
      delete ca.animationiteration.animation,
      delete ca.animationstart.animation),
    "TransitionEvent" in window || delete ca.transitionend.transition);
  function Un(e) {
    if ($s[e]) return $s[e];
    if (!ca[e]) return e;
    var t = ca[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in fu) return ($s[e] = t[n]);
    return e;
  }
  var hu = Un("animationend"),
    pu = Un("animationiteration"),
    mu = Un("animationstart"),
    jm = Un("transitionrun"),
    Tm = Un("transitionstart"),
    Em = Un("transitioncancel"),
    yu = Un("transitionend"),
    gu = new Map(),
    er =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  er.push("scrollEnd");
  function Tt(e, t) {
    gu.set(e, t), Dn(t, [e]);
  }
  var vu = new WeakMap();
  function vt(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = vu.get(e);
      return n !== void 0
        ? n
        : ((t = { value: e, source: t, stack: Bc(t) }), vu.set(e, t), t);
    }
    return { value: e, source: t, stack: Bc(t) };
  }
  var xt = [],
    ua = 0,
    tr = 0;
  function ol() {
    for (var e = ua, t = (tr = ua = 0); t < e; ) {
      var n = xt[t];
      xt[t++] = null;
      var a = xt[t];
      xt[t++] = null;
      var r = xt[t];
      xt[t++] = null;
      var u = xt[t];
      if (((xt[t++] = null), a !== null && r !== null)) {
        var h = a.pending;
        h === null ? (r.next = r) : ((r.next = h.next), (h.next = r)),
          (a.pending = r);
      }
      u !== 0 && xu(n, r, u);
    }
  }
  function cl(e, t, n, a) {
    (xt[ua++] = e),
      (xt[ua++] = t),
      (xt[ua++] = n),
      (xt[ua++] = a),
      (tr |= a),
      (e.lanes |= a),
      (e = e.alternate),
      e !== null && (e.lanes |= a);
  }
  function nr(e, t, n, a) {
    return cl(e, t, n, a), ul(e);
  }
  function da(e, t) {
    return cl(e, null, null, t), ul(e);
  }
  function xu(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var r = !1, u = e.return; u !== null; )
      (u.childLanes |= n),
        (a = u.alternate),
        a !== null && (a.childLanes |= n),
        u.tag === 22 &&
          ((e = u.stateNode), e === null || e._visibility & 1 || (r = !0)),
        (e = u),
        (u = u.return);
    return e.tag === 3
      ? ((u = e.stateNode),
        r &&
          t !== null &&
          ((r = 31 - rt(n)),
          (e = u.hiddenUpdates),
          (a = e[r]),
          a === null ? (e[r] = [t]) : a.push(t),
          (t.lane = n | 536870912)),
        u)
      : null;
  }
  function ul(e) {
    if (50 < wi) throw ((wi = 0), (oo = null), Error(o(185)));
    for (var t = e.return; t !== null; ) (e = t), (t = e.return);
    return e.tag === 3 ? e.stateNode : null;
  }
  var fa = {};
  function Cm(e, t, n, a) {
    (this.tag = e),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function ct(e, t, n, a) {
    return new Cm(e, t, n, a);
  }
  function ar(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent);
  }
  function Gt(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = ct(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 65011712),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      (n.refCleanup = e.refCleanup),
      n
    );
  }
  function bu(e, t) {
    e.flags &= 65011714;
    var n = e.alternate;
    return (
      n === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = n.childLanes),
          (e.lanes = n.lanes),
          (e.child = n.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = n.memoizedProps),
          (e.memoizedState = n.memoizedState),
          (e.updateQueue = n.updateQueue),
          (e.type = n.type),
          (t = n.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function dl(e, t, n, a, r, u) {
    var h = 0;
    if (((a = e), typeof e == "function")) ar(e) && (h = 1);
    else if (typeof e == "string")
      h = Ry(e, n, se.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
        ? 27
        : 5;
    else
      e: switch (e) {
        case W:
          return (e = ct(31, n, t, r)), (e.elementType = W), (e.lanes = u), e;
        case j:
          return kn(n.children, r, u, t);
        case L:
          (h = 8), (r |= 24);
          break;
        case q:
          return (
            (e = ct(12, n, t, r | 2)), (e.elementType = q), (e.lanes = u), e
          );
        case H:
          return (e = ct(13, n, t, r)), (e.elementType = H), (e.lanes = u), e;
        case F:
          return (e = ct(19, n, t, r)), (e.elementType = F), (e.lanes = u), e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case E:
              case C:
                h = 10;
                break e;
              case T:
                h = 9;
                break e;
              case Y:
                h = 11;
                break e;
              case _:
                h = 14;
                break e;
              case P:
                (h = 16), (a = null);
                break e;
            }
          (h = 29),
            (n = Error(o(130, e === null ? "null" : typeof e, ""))),
            (a = null);
      }
    return (
      (t = ct(h, n, t, r)), (t.elementType = e), (t.type = a), (t.lanes = u), t
    );
  }
  function kn(e, t, n, a) {
    return (e = ct(7, e, a, t)), (e.lanes = n), e;
  }
  function ir(e, t, n) {
    return (e = ct(6, e, null, t)), (e.lanes = n), e;
  }
  function lr(e, t, n) {
    return (
      (t = ct(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var ha = [],
    pa = 0,
    fl = null,
    hl = 0,
    bt = [],
    At = 0,
    Ln = null,
    qt = 1,
    Vt = "";
  function Hn(e, t) {
    (ha[pa++] = hl), (ha[pa++] = fl), (fl = e), (hl = t);
  }
  function Au(e, t, n) {
    (bt[At++] = qt), (bt[At++] = Vt), (bt[At++] = Ln), (Ln = e);
    var a = qt;
    e = Vt;
    var r = 32 - rt(a) - 1;
    (a &= ~(1 << r)), (n += 1);
    var u = 32 - rt(t) + r;
    if (30 < u) {
      var h = r - (r % 5);
      (u = (a & ((1 << h) - 1)).toString(32)),
        (a >>= h),
        (r -= h),
        (qt = (1 << (32 - rt(t) + r)) | (n << r) | a),
        (Vt = u + e);
    } else (qt = (1 << u) | (n << r) | a), (Vt = e);
  }
  function sr(e) {
    e.return !== null && (Hn(e, 1), Au(e, 1, 0));
  }
  function rr(e) {
    for (; e === fl; )
      (fl = ha[--pa]), (ha[pa] = null), (hl = ha[--pa]), (ha[pa] = null);
    for (; e === Ln; )
      (Ln = bt[--At]),
        (bt[At] = null),
        (Vt = bt[--At]),
        (bt[At] = null),
        (qt = bt[--At]),
        (bt[At] = null);
  }
  var _e = null,
    ze = null,
    Ae = !1,
    Yn = null,
    Rt = !1,
    or = Error(o(519));
  function Gn(e) {
    var t = Error(o(418, ""));
    throw (ti(vt(t, e)), or);
  }
  function Su(e) {
    var t = e.stateNode,
      n = e.type,
      a = e.memoizedProps;
    switch (((t[Je] = e), (t[et] = a), n)) {
      case "dialog":
        ge("cancel", t), ge("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ge("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Ti.length; n++) ge(Ti[n], t);
        break;
      case "source":
        ge("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ge("error", t), ge("load", t);
        break;
      case "details":
        ge("toggle", t);
        break;
      case "input":
        ge("invalid", t),
          Lc(
            t,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0
          ),
          $i(t);
        break;
      case "select":
        ge("invalid", t);
        break;
      case "textarea":
        ge("invalid", t), Yc(t, a.value, a.defaultValue, a.children), $i(t);
    }
    (n = a.children),
      (typeof n != "string" && typeof n != "number" && typeof n != "bigint") ||
      t.textContent === "" + n ||
      a.suppressHydrationWarning === !0 ||
      Gf(t.textContent, n)
        ? (a.popover != null && (ge("beforetoggle", t), ge("toggle", t)),
          a.onScroll != null && ge("scroll", t),
          a.onScrollEnd != null && ge("scrollend", t),
          a.onClick != null && (t.onclick = Zl),
          (t = !0))
        : (t = !1),
      t || Gn(e);
  }
  function wu(e) {
    for (_e = e.return; _e; )
      switch (_e.tag) {
        case 5:
        case 13:
          Rt = !1;
          return;
        case 27:
        case 3:
          Rt = !0;
          return;
        default:
          _e = _e.return;
      }
  }
  function $a(e) {
    if (e !== _e) return !1;
    if (!Ae) return wu(e), (Ae = !0), !1;
    var t = e.tag,
      n;
    if (
      ((n = t !== 3 && t !== 27) &&
        ((n = t === 5) &&
          ((n = e.type),
          (n =
            !(n !== "form" && n !== "button") || To(e.type, e.memoizedProps))),
        (n = !n)),
      n && ze && Gn(e),
      wu(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8)
            if (((n = e.data), n === "/$")) {
              if (t === 0) {
                ze = Ct(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          e = e.nextSibling;
        }
        ze = null;
      }
    } else
      t === 27
        ? ((t = ze), jn(e.type) ? ((e = Ro), (Ro = null), (ze = e)) : (ze = t))
        : (ze = _e ? Ct(e.stateNode.nextSibling) : null);
    return !0;
  }
  function ei() {
    (ze = _e = null), (Ae = !1);
  }
  function ju() {
    var e = Yn;
    return (
      e !== null &&
        (it === null ? (it = e) : it.push.apply(it, e), (Yn = null)),
      e
    );
  }
  function ti(e) {
    Yn === null ? (Yn = [e]) : Yn.push(e);
  }
  var cr = X(null),
    qn = null,
    Qt = null;
  function cn(e, t, n) {
    ee(cr, t._currentValue), (t._currentValue = n);
  }
  function Xt(e) {
    (e._currentValue = cr.current), $(cr);
  }
  function ur(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), a !== null && (a.childLanes |= t))
          : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function dr(e, t, n, a) {
    var r = e.child;
    for (r !== null && (r.return = e); r !== null; ) {
      var u = r.dependencies;
      if (u !== null) {
        var h = r.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var v = u;
          u = r;
          for (var S = 0; S < t.length; S++)
            if (v.context === t[S]) {
              (u.lanes |= n),
                (v = u.alternate),
                v !== null && (v.lanes |= n),
                ur(u.return, n, e),
                a || (h = null);
              break e;
            }
          u = v.next;
        }
      } else if (r.tag === 18) {
        if (((h = r.return), h === null)) throw Error(o(341));
        (h.lanes |= n),
          (u = h.alternate),
          u !== null && (u.lanes |= n),
          ur(h, n, e),
          (h = null);
      } else h = r.child;
      if (h !== null) h.return = r;
      else
        for (h = r; h !== null; ) {
          if (h === e) {
            h = null;
            break;
          }
          if (((r = h.sibling), r !== null)) {
            (r.return = h.return), (h = r);
            break;
          }
          h = h.return;
        }
      r = h;
    }
  }
  function ni(e, t, n, a) {
    e = null;
    for (var r = t, u = !1; r !== null; ) {
      if (!u) {
        if ((r.flags & 524288) !== 0) u = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var h = r.alternate;
        if (h === null) throw Error(o(387));
        if (((h = h.memoizedProps), h !== null)) {
          var v = r.type;
          ot(r.pendingProps.value, h.value) ||
            (e !== null ? e.push(v) : (e = [v]));
        }
      } else if (r === lt.current) {
        if (((h = r.alternate), h === null)) throw Error(o(387));
        h.memoizedState.memoizedState !== r.memoizedState.memoizedState &&
          (e !== null ? e.push(Oi) : (e = [Oi]));
      }
      r = r.return;
    }
    e !== null && dr(t, e, n, a), (t.flags |= 262144);
  }
  function pl(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ot(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Vn(e) {
    (qn = e),
      (Qt = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null);
  }
  function Pe(e) {
    return Tu(qn, e);
  }
  function ml(e, t) {
    return qn === null && Vn(e), Tu(e, t);
  }
  function Tu(e, t) {
    var n = t._currentValue;
    if (((t = { context: t, memoizedValue: n, next: null }), Qt === null)) {
      if (e === null) throw Error(o(308));
      (Qt = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288);
    } else Qt = Qt.next = t;
    return n;
  }
  var Nm =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (n, a) {
                  e.push(a);
                },
              });
            this.abort = function () {
              (t.aborted = !0),
                e.forEach(function (n) {
                  return n();
                });
            };
          },
    Rm = s.unstable_scheduleCallback,
    Mm = s.unstable_NormalPriority,
    Ye = {
      $$typeof: C,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function fr() {
    return { controller: new Nm(), data: new Map(), refCount: 0 };
  }
  function ai(e) {
    e.refCount--,
      e.refCount === 0 &&
        Rm(Mm, function () {
          e.controller.abort();
        });
  }
  var ii = null,
    hr = 0,
    ma = 0,
    ya = null;
  function Om(e, t) {
    if (ii === null) {
      var n = (ii = []);
      (hr = 0),
        (ma = yo()),
        (ya = {
          status: "pending",
          value: void 0,
          then: function (a) {
            n.push(a);
          },
        });
    }
    return hr++, t.then(Eu, Eu), t;
  }
  function Eu() {
    if (--hr === 0 && ii !== null) {
      ya !== null && (ya.status = "fulfilled");
      var e = ii;
      (ii = null), (ma = 0), (ya = null);
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Dm(e, t) {
    var n = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (r) {
          n.push(r);
        },
      };
    return (
      e.then(
        function () {
          (a.status = "fulfilled"), (a.value = t);
          for (var r = 0; r < n.length; r++) (0, n[r])(t);
        },
        function (r) {
          for (a.status = "rejected", a.reason = r, r = 0; r < n.length; r++)
            (0, n[r])(void 0);
        }
      ),
      a
    );
  }
  var Cu = O.S;
  O.S = function (e, t) {
    typeof t == "object" &&
      t !== null &&
      typeof t.then == "function" &&
      Om(e, t),
      Cu !== null && Cu(e, t);
  };
  var Qn = X(null);
  function pr() {
    var e = Qn.current;
    return e !== null ? e : Ne.pooledCache;
  }
  function yl(e, t) {
    t === null ? ee(Qn, Qn.current) : ee(Qn, t.pool);
  }
  function Nu() {
    var e = pr();
    return e === null ? null : { parent: Ye._currentValue, pool: e };
  }
  var li = Error(o(460)),
    Ru = Error(o(474)),
    gl = Error(o(542)),
    mr = { then: function () {} };
  function Mu(e) {
    return (e = e.status), e === "fulfilled" || e === "rejected";
  }
  function vl() {}
  function Ou(e, t, n) {
    switch (
      ((n = e[n]),
      n === void 0 ? e.push(t) : n !== t && (t.then(vl, vl), (t = n)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), zu(e), e);
      default:
        if (typeof t.status == "string") t.then(vl, vl);
        else {
          if (((e = Ne), e !== null && 100 < e.shellSuspendCounter))
            throw Error(o(482));
          (e = t),
            (e.status = "pending"),
            e.then(
              function (a) {
                if (t.status === "pending") {
                  var r = t;
                  (r.status = "fulfilled"), (r.value = a);
                }
              },
              function (a) {
                if (t.status === "pending") {
                  var r = t;
                  (r.status = "rejected"), (r.reason = a);
                }
              }
            );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), zu(e), e);
        }
        throw ((si = t), li);
    }
  }
  var si = null;
  function Du() {
    if (si === null) throw Error(o(459));
    var e = si;
    return (si = null), e;
  }
  function zu(e) {
    if (e === li || e === gl) throw Error(o(483));
  }
  var un = !1;
  function yr(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function gr(e, t) {
    (e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        });
  }
  function dn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function fn(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (Se & 2) !== 0)) {
      var r = a.pending;
      return (
        r === null ? (t.next = t) : ((t.next = r.next), (r.next = t)),
        (a.pending = t),
        (t = ul(e)),
        xu(e, null, n),
        t
      );
    }
    return cl(e, a, t, n), ul(e);
  }
  function ri(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194048) !== 0))
    ) {
      var a = t.lanes;
      (a &= e.pendingLanes), (n |= a), (t.lanes = n), Ec(e, n);
    }
  }
  function vr(e, t) {
    var n = e.updateQueue,
      a = e.alternate;
    if (a !== null && ((a = a.updateQueue), n === a)) {
      var r = null,
        u = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var h = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null,
          };
          u === null ? (r = u = h) : (u = u.next = h), (n = n.next);
        } while (n !== null);
        u === null ? (r = u = t) : (u = u.next = t);
      } else r = u = t;
      (n = {
        baseState: a.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (e.updateQueue = n);
      return;
    }
    (e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t);
  }
  var xr = !1;
  function oi() {
    if (xr) {
      var e = ya;
      if (e !== null) throw e;
    }
  }
  function ci(e, t, n, a) {
    xr = !1;
    var r = e.updateQueue;
    un = !1;
    var u = r.firstBaseUpdate,
      h = r.lastBaseUpdate,
      v = r.shared.pending;
    if (v !== null) {
      r.shared.pending = null;
      var S = v,
        z = S.next;
      (S.next = null), h === null ? (u = z) : (h.next = z), (h = S);
      var G = e.alternate;
      G !== null &&
        ((G = G.updateQueue),
        (v = G.lastBaseUpdate),
        v !== h &&
          (v === null ? (G.firstBaseUpdate = z) : (v.next = z),
          (G.lastBaseUpdate = S)));
    }
    if (u !== null) {
      var Q = r.baseState;
      (h = 0), (G = z = S = null), (v = u);
      do {
        var B = v.lane & -536870913,
          U = B !== v.lane;
        if (U ? (ve & B) === B : (a & B) === B) {
          B !== 0 && B === ma && (xr = !0),
            G !== null &&
              (G = G.next =
                {
                  lane: 0,
                  tag: v.tag,
                  payload: v.payload,
                  callback: null,
                  next: null,
                });
          e: {
            var ce = e,
              re = v;
            B = t;
            var Ee = n;
            switch (re.tag) {
              case 1:
                if (((ce = re.payload), typeof ce == "function")) {
                  Q = ce.call(Ee, Q, B);
                  break e;
                }
                Q = ce;
                break e;
              case 3:
                ce.flags = (ce.flags & -65537) | 128;
              case 0:
                if (
                  ((ce = re.payload),
                  (B = typeof ce == "function" ? ce.call(Ee, Q, B) : ce),
                  B == null)
                )
                  break e;
                Q = x({}, Q, B);
                break e;
              case 2:
                un = !0;
            }
          }
          (B = v.callback),
            B !== null &&
              ((e.flags |= 64),
              U && (e.flags |= 8192),
              (U = r.callbacks),
              U === null ? (r.callbacks = [B]) : U.push(B));
        } else
          (U = {
            lane: B,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null,
          }),
            G === null ? ((z = G = U), (S = Q)) : (G = G.next = U),
            (h |= B);
        if (((v = v.next), v === null)) {
          if (((v = r.shared.pending), v === null)) break;
          (U = v),
            (v = U.next),
            (U.next = null),
            (r.lastBaseUpdate = U),
            (r.shared.pending = null);
        }
      } while (!0);
      G === null && (S = Q),
        (r.baseState = S),
        (r.firstBaseUpdate = z),
        (r.lastBaseUpdate = G),
        u === null && (r.shared.lanes = 0),
        (bn |= h),
        (e.lanes = h),
        (e.memoizedState = Q);
    }
  }
  function Bu(e, t) {
    if (typeof e != "function") throw Error(o(191, e));
    e.call(t);
  }
  function Uu(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++) Bu(n[e], t);
  }
  var ga = X(null),
    xl = X(0);
  function ku(e, t) {
    (e = Ft), ee(xl, e), ee(ga, t), (Ft = e | t.baseLanes);
  }
  function br() {
    ee(xl, Ft), ee(ga, ga.current);
  }
  function Ar() {
    (Ft = xl.current), $(ga), $(xl);
  }
  var hn = 0,
    he = null,
    je = null,
    Le = null,
    bl = !1,
    va = !1,
    Xn = !1,
    Al = 0,
    ui = 0,
    xa = null,
    zm = 0;
  function Ue() {
    throw Error(o(321));
  }
  function Sr(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!ot(e[n], t[n])) return !1;
    return !0;
  }
  function wr(e, t, n, a, r, u) {
    return (
      (hn = u),
      (he = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (O.H = e === null || e.memoizedState === null ? xd : bd),
      (Xn = !1),
      (u = n(a, r)),
      (Xn = !1),
      va && (u = Hu(t, n, a, r)),
      Lu(e),
      u
    );
  }
  function Lu(e) {
    O.H = Cl;
    var t = je !== null && je.next !== null;
    if (((hn = 0), (Le = je = he = null), (bl = !1), (ui = 0), (xa = null), t))
      throw Error(o(300));
    e === null ||
      Qe ||
      ((e = e.dependencies), e !== null && pl(e) && (Qe = !0));
  }
  function Hu(e, t, n, a) {
    he = e;
    var r = 0;
    do {
      if ((va && (xa = null), (ui = 0), (va = !1), 25 <= r))
        throw Error(o(301));
      if (((r += 1), (Le = je = null), e.updateQueue != null)) {
        var u = e.updateQueue;
        (u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0);
      }
      (O.H = Gm), (u = t(n, a));
    } while (va);
    return u;
  }
  function Bm() {
    var e = O.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? di(t) : t),
      (e = e.useState()[0]),
      (je !== null ? je.memoizedState : null) !== e && (he.flags |= 1024),
      t
    );
  }
  function jr() {
    var e = Al !== 0;
    return (Al = 0), e;
  }
  function Tr(e, t, n) {
    (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n);
  }
  function Er(e) {
    if (bl) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), (e = e.next);
      }
      bl = !1;
    }
    (hn = 0), (Le = je = he = null), (va = !1), (ui = Al = 0), (xa = null);
  }
  function nt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Le === null ? (he.memoizedState = Le = e) : (Le = Le.next = e), Le;
  }
  function He() {
    if (je === null) {
      var e = he.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = je.next;
    var t = Le === null ? he.memoizedState : Le.next;
    if (t !== null) (Le = t), (je = e);
    else {
      if (e === null)
        throw he.alternate === null ? Error(o(467)) : Error(o(310));
      (je = e),
        (e = {
          memoizedState: je.memoizedState,
          baseState: je.baseState,
          baseQueue: je.baseQueue,
          queue: je.queue,
          next: null,
        }),
        Le === null ? (he.memoizedState = Le = e) : (Le = Le.next = e);
    }
    return Le;
  }
  function Cr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function di(e) {
    var t = ui;
    return (
      (ui += 1),
      xa === null && (xa = []),
      (e = Ou(xa, e, t)),
      (t = he),
      (Le === null ? t.memoizedState : Le.next) === null &&
        ((t = t.alternate),
        (O.H = t === null || t.memoizedState === null ? xd : bd)),
      e
    );
  }
  function Sl(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return di(e);
      if (e.$$typeof === C) return Pe(e);
    }
    throw Error(o(438, String(e)));
  }
  function Nr(e) {
    var t = null,
      n = he.updateQueue;
    if ((n !== null && (t = n.memoCache), t == null)) {
      var a = he.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (t = {
              data: a.data.map(function (r) {
                return r.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      n === null && ((n = Cr()), (he.updateQueue = n)),
      (n.memoCache = t),
      (n = t.data[t.index]),
      n === void 0)
    )
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++) n[a] = I;
    return t.index++, n;
  }
  function Wt(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function wl(e) {
    var t = He();
    return Rr(t, je, e);
  }
  function Rr(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = n;
    var r = e.baseQueue,
      u = a.pending;
    if (u !== null) {
      if (r !== null) {
        var h = r.next;
        (r.next = u.next), (u.next = h);
      }
      (t.baseQueue = r = u), (a.pending = null);
    }
    if (((u = e.baseState), r === null)) e.memoizedState = u;
    else {
      t = r.next;
      var v = (h = null),
        S = null,
        z = t,
        G = !1;
      do {
        var Q = z.lane & -536870913;
        if (Q !== z.lane ? (ve & Q) === Q : (hn & Q) === Q) {
          var B = z.revertLane;
          if (B === 0)
            S !== null &&
              (S = S.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: z.action,
                  hasEagerState: z.hasEagerState,
                  eagerState: z.eagerState,
                  next: null,
                }),
              Q === ma && (G = !0);
          else if ((hn & B) === B) {
            (z = z.next), B === ma && (G = !0);
            continue;
          } else
            (Q = {
              lane: 0,
              revertLane: z.revertLane,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null,
            }),
              S === null ? ((v = S = Q), (h = u)) : (S = S.next = Q),
              (he.lanes |= B),
              (bn |= B);
          (Q = z.action),
            Xn && n(u, Q),
            (u = z.hasEagerState ? z.eagerState : n(u, Q));
        } else
          (B = {
            lane: Q,
            revertLane: z.revertLane,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null,
          }),
            S === null ? ((v = S = B), (h = u)) : (S = S.next = B),
            (he.lanes |= Q),
            (bn |= Q);
        z = z.next;
      } while (z !== null && z !== t);
      if (
        (S === null ? (h = u) : (S.next = v),
        !ot(u, e.memoizedState) && ((Qe = !0), G && ((n = ya), n !== null)))
      )
        throw n;
      (e.memoizedState = u),
        (e.baseState = h),
        (e.baseQueue = S),
        (a.lastRenderedState = u);
    }
    return r === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Mr(e) {
    var t = He(),
      n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch,
      r = n.pending,
      u = t.memoizedState;
    if (r !== null) {
      n.pending = null;
      var h = (r = r.next);
      do (u = e(u, h.action)), (h = h.next);
      while (h !== r);
      ot(u, t.memoizedState) || (Qe = !0),
        (t.memoizedState = u),
        t.baseQueue === null && (t.baseState = u),
        (n.lastRenderedState = u);
    }
    return [u, a];
  }
  function Yu(e, t, n) {
    var a = he,
      r = He(),
      u = Ae;
    if (u) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = t();
    var h = !ot((je || r).memoizedState, n);
    h && ((r.memoizedState = n), (Qe = !0)), (r = r.queue);
    var v = Vu.bind(null, a, r, e);
    if (
      (fi(2048, 8, v, [e]),
      r.getSnapshot !== t || h || (Le !== null && Le.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
        ba(9, jl(), qu.bind(null, a, r, n, t), null),
        Ne === null)
      )
        throw Error(o(349));
      u || (hn & 124) !== 0 || Gu(a, t, n);
    }
    return n;
  }
  function Gu(e, t, n) {
    (e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = he.updateQueue),
      t === null
        ? ((t = Cr()), (he.updateQueue = t), (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
  }
  function qu(e, t, n, a) {
    (t.value = n), (t.getSnapshot = a), Qu(t) && Xu(e);
  }
  function Vu(e, t, n) {
    return n(function () {
      Qu(t) && Xu(e);
    });
  }
  function Qu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ot(e, n);
    } catch {
      return !0;
    }
  }
  function Xu(e) {
    var t = da(e, 2);
    t !== null && pt(t, e, 2);
  }
  function Or(e) {
    var t = nt();
    if (typeof e == "function") {
      var n = e;
      if (((e = n()), Xn)) {
        sn(!0);
        try {
          n();
        } finally {
          sn(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wt,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Wu(e, t, n, a) {
    return (e.baseState = n), Rr(e, je, typeof a == "function" ? a : Wt);
  }
  function Um(e, t, n, a, r) {
    if (El(e)) throw Error(o(485));
    if (((e = t.action), e !== null)) {
      var u = {
        payload: r,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (h) {
          u.listeners.push(h);
        },
      };
      O.T !== null ? n(!0) : (u.isTransition = !1),
        a(u),
        (n = t.pending),
        n === null
          ? ((u.next = t.pending = u), Iu(t, u))
          : ((u.next = n.next), (t.pending = n.next = u));
    }
  }
  function Iu(e, t) {
    var n = t.action,
      a = t.payload,
      r = e.state;
    if (t.isTransition) {
      var u = O.T,
        h = {};
      O.T = h;
      try {
        var v = n(r, a),
          S = O.S;
        S !== null && S(h, v), Zu(e, t, v);
      } catch (z) {
        Dr(e, t, z);
      } finally {
        O.T = u;
      }
    } else
      try {
        (u = n(r, a)), Zu(e, t, u);
      } catch (z) {
        Dr(e, t, z);
      }
  }
  function Zu(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function"
      ? n.then(
          function (a) {
            Ku(e, t, a);
          },
          function (a) {
            return Dr(e, t, a);
          }
        )
      : Ku(e, t, n);
  }
  function Ku(e, t, n) {
    (t.status = "fulfilled"),
      (t.value = n),
      Ju(t),
      (e.state = n),
      (t = e.pending),
      t !== null &&
        ((n = t.next),
        n === t ? (e.pending = null) : ((n = n.next), (t.next = n), Iu(e, n)));
  }
  function Dr(e, t, n) {
    var a = e.pending;
    if (((e.pending = null), a !== null)) {
      a = a.next;
      do (t.status = "rejected"), (t.reason = n), Ju(t), (t = t.next);
      while (t !== a);
    }
    e.action = null;
  }
  function Ju(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Pu(e, t) {
    return t;
  }
  function Fu(e, t) {
    if (Ae) {
      var n = Ne.formState;
      if (n !== null) {
        e: {
          var a = he;
          if (Ae) {
            if (ze) {
              t: {
                for (var r = ze, u = Rt; r.nodeType !== 8; ) {
                  if (!u) {
                    r = null;
                    break t;
                  }
                  if (((r = Ct(r.nextSibling)), r === null)) {
                    r = null;
                    break t;
                  }
                }
                (u = r.data), (r = u === "F!" || u === "F" ? r : null);
              }
              if (r) {
                (ze = Ct(r.nextSibling)), (a = r.data === "F!");
                break e;
              }
            }
            Gn(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return (
      (n = nt()),
      (n.memoizedState = n.baseState = t),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Pu,
        lastRenderedState: t,
      }),
      (n.queue = a),
      (n = yd.bind(null, he, a)),
      (a.dispatch = n),
      (a = Or(!1)),
      (u = Lr.bind(null, he, !1, a.queue)),
      (a = nt()),
      (r = { state: t, dispatch: null, action: e, pending: null }),
      (a.queue = r),
      (n = Um.bind(null, he, r, u, n)),
      (r.dispatch = n),
      (a.memoizedState = e),
      [t, n, !1]
    );
  }
  function _u(e) {
    var t = He();
    return $u(t, je, e);
  }
  function $u(e, t, n) {
    if (
      ((t = Rr(e, t, Pu)[0]),
      (e = wl(Wt)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var a = di(t);
      } catch (h) {
        throw h === li ? gl : h;
      }
    else a = t;
    t = He();
    var r = t.queue,
      u = r.dispatch;
    return (
      n !== t.memoizedState &&
        ((he.flags |= 2048), ba(9, jl(), km.bind(null, r, n), null)),
      [a, u, e]
    );
  }
  function km(e, t) {
    e.action = t;
  }
  function ed(e) {
    var t = He(),
      n = je;
    if (n !== null) return $u(t, n, e);
    He(), (t = t.memoizedState), (n = He());
    var a = n.queue.dispatch;
    return (n.memoizedState = e), [t, a, !1];
  }
  function ba(e, t, n, a) {
    return (
      (e = { tag: e, create: n, deps: a, inst: t, next: null }),
      (t = he.updateQueue),
      t === null && ((t = Cr()), (he.updateQueue = t)),
      (n = t.lastEffect),
      n === null
        ? (t.lastEffect = e.next = e)
        : ((a = n.next), (n.next = e), (e.next = a), (t.lastEffect = e)),
      e
    );
  }
  function jl() {
    return { destroy: void 0, resource: void 0 };
  }
  function td() {
    return He().memoizedState;
  }
  function Tl(e, t, n, a) {
    var r = nt();
    (a = a === void 0 ? null : a),
      (he.flags |= e),
      (r.memoizedState = ba(1 | t, jl(), n, a));
  }
  function fi(e, t, n, a) {
    var r = He();
    a = a === void 0 ? null : a;
    var u = r.memoizedState.inst;
    je !== null && a !== null && Sr(a, je.memoizedState.deps)
      ? (r.memoizedState = ba(t, u, n, a))
      : ((he.flags |= e), (r.memoizedState = ba(1 | t, u, n, a)));
  }
  function nd(e, t) {
    Tl(8390656, 8, e, t);
  }
  function ad(e, t) {
    fi(2048, 8, e, t);
  }
  function id(e, t) {
    return fi(4, 2, e, t);
  }
  function ld(e, t) {
    return fi(4, 4, e, t);
  }
  function sd(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function () {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function rd(e, t, n) {
    (n = n != null ? n.concat([e]) : null), fi(4, 4, sd.bind(null, t, e), n);
  }
  function zr() {}
  function od(e, t) {
    var n = He();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Sr(t, a[1]) ? a[0] : ((n.memoizedState = [e, t]), e);
  }
  function cd(e, t) {
    var n = He();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Sr(t, a[1])) return a[0];
    if (((a = e()), Xn)) {
      sn(!0);
      try {
        e();
      } finally {
        sn(!1);
      }
    }
    return (n.memoizedState = [a, t]), a;
  }
  function Br(e, t, n) {
    return n === void 0 || (hn & 1073741824) !== 0
      ? (e.memoizedState = t)
      : ((e.memoizedState = n), (e = hf()), (he.lanes |= e), (bn |= e), n);
  }
  function ud(e, t, n, a) {
    return ot(n, t)
      ? n
      : ga.current !== null
      ? ((e = Br(e, n, a)), ot(e, t) || (Qe = !0), e)
      : (hn & 42) === 0
      ? ((Qe = !0), (e.memoizedState = n))
      : ((e = hf()), (he.lanes |= e), (bn |= e), t);
  }
  function dd(e, t, n, a, r) {
    var u = K.p;
    K.p = u !== 0 && 8 > u ? u : 8;
    var h = O.T,
      v = {};
    (O.T = v), Lr(e, !1, t, n);
    try {
      var S = r(),
        z = O.S;
      if (
        (z !== null && z(v, S),
        S !== null && typeof S == "object" && typeof S.then == "function")
      ) {
        var G = Dm(S, a);
        hi(e, t, G, ht(e));
      } else hi(e, t, a, ht(e));
    } catch (Q) {
      hi(e, t, { then: function () {}, status: "rejected", reason: Q }, ht());
    } finally {
      (K.p = u), (O.T = h);
    }
  }
  function Lm() {}
  function Ur(e, t, n, a) {
    if (e.tag !== 5) throw Error(o(476));
    var r = fd(e).queue;
    dd(
      e,
      r,
      t,
      Z,
      n === null
        ? Lm
        : function () {
            return hd(e), n(a);
          }
    );
  }
  function fd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Z,
      baseState: Z,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wt,
        lastRenderedState: Z,
      },
      next: null,
    };
    var n = {};
    return (
      (t.next = {
        memoizedState: n,
        baseState: n,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Wt,
          lastRenderedState: n,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function hd(e) {
    var t = fd(e).next.queue;
    hi(e, t, {}, ht());
  }
  function kr() {
    return Pe(Oi);
  }
  function pd() {
    return He().memoizedState;
  }
  function md() {
    return He().memoizedState;
  }
  function Hm(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = ht();
          e = dn(n);
          var a = fn(t, e, n);
          a !== null && (pt(a, t, n), ri(a, t, n)),
            (t = { cache: fr() }),
            (e.payload = t);
          return;
      }
      t = t.return;
    }
  }
  function Ym(e, t, n) {
    var a = ht();
    (n = {
      lane: a,
      revertLane: 0,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      El(e)
        ? gd(t, n)
        : ((n = nr(e, t, n, a)), n !== null && (pt(n, e, a), vd(n, t, a)));
  }
  function yd(e, t, n) {
    var a = ht();
    hi(e, t, n, a);
  }
  function hi(e, t, n, a) {
    var r = {
      lane: a,
      revertLane: 0,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (El(e)) gd(t, r);
    else {
      var u = e.alternate;
      if (
        e.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = t.lastRenderedReducer), u !== null)
      )
        try {
          var h = t.lastRenderedState,
            v = u(h, n);
          if (((r.hasEagerState = !0), (r.eagerState = v), ot(v, h)))
            return cl(e, t, r, 0), Ne === null && ol(), !1;
        } catch {
        } finally {
        }
      if (((n = nr(e, t, r, a)), n !== null))
        return pt(n, e, a), vd(n, t, a), !0;
    }
    return !1;
  }
  function Lr(e, t, n, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: yo(),
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      El(e))
    ) {
      if (t) throw Error(o(479));
    } else (t = nr(e, n, a, 2)), t !== null && pt(t, e, 2);
  }
  function El(e) {
    var t = e.alternate;
    return e === he || (t !== null && t === he);
  }
  function gd(e, t) {
    va = bl = !0;
    var n = e.pending;
    n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t);
  }
  function vd(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      (a &= e.pendingLanes), (n |= a), (t.lanes = n), Ec(e, n);
    }
  }
  var Cl = {
      readContext: Pe,
      use: Sl,
      useCallback: Ue,
      useContext: Ue,
      useEffect: Ue,
      useImperativeHandle: Ue,
      useLayoutEffect: Ue,
      useInsertionEffect: Ue,
      useMemo: Ue,
      useReducer: Ue,
      useRef: Ue,
      useState: Ue,
      useDebugValue: Ue,
      useDeferredValue: Ue,
      useTransition: Ue,
      useSyncExternalStore: Ue,
      useId: Ue,
      useHostTransitionStatus: Ue,
      useFormState: Ue,
      useActionState: Ue,
      useOptimistic: Ue,
      useMemoCache: Ue,
      useCacheRefresh: Ue,
    },
    xd = {
      readContext: Pe,
      use: Sl,
      useCallback: function (e, t) {
        return (nt().memoizedState = [e, t === void 0 ? null : t]), e;
      },
      useContext: Pe,
      useEffect: nd,
      useImperativeHandle: function (e, t, n) {
        (n = n != null ? n.concat([e]) : null),
          Tl(4194308, 4, sd.bind(null, t, e), n);
      },
      useLayoutEffect: function (e, t) {
        return Tl(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Tl(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = nt();
        t = t === void 0 ? null : t;
        var a = e();
        if (Xn) {
          sn(!0);
          try {
            e();
          } finally {
            sn(!1);
          }
        }
        return (n.memoizedState = [a, t]), a;
      },
      useReducer: function (e, t, n) {
        var a = nt();
        if (n !== void 0) {
          var r = n(t);
          if (Xn) {
            sn(!0);
            try {
              n(t);
            } finally {
              sn(!1);
            }
          }
        } else r = t;
        return (
          (a.memoizedState = a.baseState = r),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: r,
          }),
          (a.queue = e),
          (e = e.dispatch = Ym.bind(null, he, e)),
          [a.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = nt();
        return (e = { current: e }), (t.memoizedState = e);
      },
      useState: function (e) {
        e = Or(e);
        var t = e.queue,
          n = yd.bind(null, he, t);
        return (t.dispatch = n), [e.memoizedState, n];
      },
      useDebugValue: zr,
      useDeferredValue: function (e, t) {
        var n = nt();
        return Br(n, e, t);
      },
      useTransition: function () {
        var e = Or(!1);
        return (
          (e = dd.bind(null, he, e.queue, !0, !1)),
          (nt().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, n) {
        var a = he,
          r = nt();
        if (Ae) {
          if (n === void 0) throw Error(o(407));
          n = n();
        } else {
          if (((n = t()), Ne === null)) throw Error(o(349));
          (ve & 124) !== 0 || Gu(a, t, n);
        }
        r.memoizedState = n;
        var u = { value: n, getSnapshot: t };
        return (
          (r.queue = u),
          nd(Vu.bind(null, a, u, e), [e]),
          (a.flags |= 2048),
          ba(9, jl(), qu.bind(null, a, u, n, t), null),
          n
        );
      },
      useId: function () {
        var e = nt(),
          t = Ne.identifierPrefix;
        if (Ae) {
          var n = Vt,
            a = qt;
          (n = (a & ~(1 << (32 - rt(a) - 1))).toString(32) + n),
            (t = "«" + t + "R" + n),
            (n = Al++),
            0 < n && (t += "H" + n.toString(32)),
            (t += "»");
        } else (n = zm++), (t = "«" + t + "r" + n.toString(32) + "»");
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: kr,
      useFormState: Fu,
      useActionState: Fu,
      useOptimistic: function (e) {
        var t = nt();
        t.memoizedState = t.baseState = e;
        var n = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = n),
          (t = Lr.bind(null, he, !0, n)),
          (n.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: Nr,
      useCacheRefresh: function () {
        return (nt().memoizedState = Hm.bind(null, he));
      },
    },
    bd = {
      readContext: Pe,
      use: Sl,
      useCallback: od,
      useContext: Pe,
      useEffect: ad,
      useImperativeHandle: rd,
      useInsertionEffect: id,
      useLayoutEffect: ld,
      useMemo: cd,
      useReducer: wl,
      useRef: td,
      useState: function () {
        return wl(Wt);
      },
      useDebugValue: zr,
      useDeferredValue: function (e, t) {
        var n = He();
        return ud(n, je.memoizedState, e, t);
      },
      useTransition: function () {
        var e = wl(Wt)[0],
          t = He().memoizedState;
        return [typeof e == "boolean" ? e : di(e), t];
      },
      useSyncExternalStore: Yu,
      useId: pd,
      useHostTransitionStatus: kr,
      useFormState: _u,
      useActionState: _u,
      useOptimistic: function (e, t) {
        var n = He();
        return Wu(n, je, e, t);
      },
      useMemoCache: Nr,
      useCacheRefresh: md,
    },
    Gm = {
      readContext: Pe,
      use: Sl,
      useCallback: od,
      useContext: Pe,
      useEffect: ad,
      useImperativeHandle: rd,
      useInsertionEffect: id,
      useLayoutEffect: ld,
      useMemo: cd,
      useReducer: Mr,
      useRef: td,
      useState: function () {
        return Mr(Wt);
      },
      useDebugValue: zr,
      useDeferredValue: function (e, t) {
        var n = He();
        return je === null ? Br(n, e, t) : ud(n, je.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Mr(Wt)[0],
          t = He().memoizedState;
        return [typeof e == "boolean" ? e : di(e), t];
      },
      useSyncExternalStore: Yu,
      useId: pd,
      useHostTransitionStatus: kr,
      useFormState: ed,
      useActionState: ed,
      useOptimistic: function (e, t) {
        var n = He();
        return je !== null
          ? Wu(n, je, e, t)
          : ((n.baseState = e), [e, n.queue.dispatch]);
      },
      useMemoCache: Nr,
      useCacheRefresh: md,
    },
    Aa = null,
    pi = 0;
  function Nl(e) {
    var t = pi;
    return (pi += 1), Aa === null && (Aa = []), Ou(Aa, e, t);
  }
  function mi(e, t) {
    (t = t.props.ref), (e.ref = t !== void 0 ? t : null);
  }
  function Rl(e, t) {
    throw t.$$typeof === b
      ? Error(o(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          o(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e
          )
        ));
  }
  function Ad(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Sd(e) {
    function t(M, N) {
      if (e) {
        var D = M.deletions;
        D === null ? ((M.deletions = [N]), (M.flags |= 16)) : D.push(N);
      }
    }
    function n(M, N) {
      if (!e) return null;
      for (; N !== null; ) t(M, N), (N = N.sibling);
      return null;
    }
    function a(M) {
      for (var N = new Map(); M !== null; )
        M.key !== null ? N.set(M.key, M) : N.set(M.index, M), (M = M.sibling);
      return N;
    }
    function r(M, N) {
      return (M = Gt(M, N)), (M.index = 0), (M.sibling = null), M;
    }
    function u(M, N, D) {
      return (
        (M.index = D),
        e
          ? ((D = M.alternate),
            D !== null
              ? ((D = D.index), D < N ? ((M.flags |= 67108866), N) : D)
              : ((M.flags |= 67108866), N))
          : ((M.flags |= 1048576), N)
      );
    }
    function h(M) {
      return e && M.alternate === null && (M.flags |= 67108866), M;
    }
    function v(M, N, D, V) {
      return N === null || N.tag !== 6
        ? ((N = ir(D, M.mode, V)), (N.return = M), N)
        : ((N = r(N, D)), (N.return = M), N);
    }
    function S(M, N, D, V) {
      var ne = D.type;
      return ne === j
        ? G(M, N, D.props.children, V, D.key)
        : N !== null &&
          (N.elementType === ne ||
            (typeof ne == "object" &&
              ne !== null &&
              ne.$$typeof === P &&
              Ad(ne) === N.type))
        ? ((N = r(N, D.props)), mi(N, D), (N.return = M), N)
        : ((N = dl(D.type, D.key, D.props, null, M.mode, V)),
          mi(N, D),
          (N.return = M),
          N);
    }
    function z(M, N, D, V) {
      return N === null ||
        N.tag !== 4 ||
        N.stateNode.containerInfo !== D.containerInfo ||
        N.stateNode.implementation !== D.implementation
        ? ((N = lr(D, M.mode, V)), (N.return = M), N)
        : ((N = r(N, D.children || [])), (N.return = M), N);
    }
    function G(M, N, D, V, ne) {
      return N === null || N.tag !== 7
        ? ((N = kn(D, M.mode, V, ne)), (N.return = M), N)
        : ((N = r(N, D)), (N.return = M), N);
    }
    function Q(M, N, D) {
      if (
        (typeof N == "string" && N !== "") ||
        typeof N == "number" ||
        typeof N == "bigint"
      )
        return (N = ir("" + N, M.mode, D)), (N.return = M), N;
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case A:
            return (
              (D = dl(N.type, N.key, N.props, null, M.mode, D)),
              mi(D, N),
              (D.return = M),
              D
            );
          case R:
            return (N = lr(N, M.mode, D)), (N.return = M), N;
          case P:
            var V = N._init;
            return (N = V(N._payload)), Q(M, N, D);
        }
        if (ue(N) || te(N))
          return (N = kn(N, M.mode, D, null)), (N.return = M), N;
        if (typeof N.then == "function") return Q(M, Nl(N), D);
        if (N.$$typeof === C) return Q(M, ml(M, N), D);
        Rl(M, N);
      }
      return null;
    }
    function B(M, N, D, V) {
      var ne = N !== null ? N.key : null;
      if (
        (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
      )
        return ne !== null ? null : v(M, N, "" + D, V);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case A:
            return D.key === ne ? S(M, N, D, V) : null;
          case R:
            return D.key === ne ? z(M, N, D, V) : null;
          case P:
            return (ne = D._init), (D = ne(D._payload)), B(M, N, D, V);
        }
        if (ue(D) || te(D)) return ne !== null ? null : G(M, N, D, V, null);
        if (typeof D.then == "function") return B(M, N, Nl(D), V);
        if (D.$$typeof === C) return B(M, N, ml(M, D), V);
        Rl(M, D);
      }
      return null;
    }
    function U(M, N, D, V, ne) {
      if (
        (typeof V == "string" && V !== "") ||
        typeof V == "number" ||
        typeof V == "bigint"
      )
        return (M = M.get(D) || null), v(N, M, "" + V, ne);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case A:
            return (
              (M = M.get(V.key === null ? D : V.key) || null), S(N, M, V, ne)
            );
          case R:
            return (
              (M = M.get(V.key === null ? D : V.key) || null), z(N, M, V, ne)
            );
          case P:
            var me = V._init;
            return (V = me(V._payload)), U(M, N, D, V, ne);
        }
        if (ue(V) || te(V)) return (M = M.get(D) || null), G(N, M, V, ne, null);
        if (typeof V.then == "function") return U(M, N, D, Nl(V), ne);
        if (V.$$typeof === C) return U(M, N, D, ml(N, V), ne);
        Rl(N, V);
      }
      return null;
    }
    function ce(M, N, D, V) {
      for (
        var ne = null, me = null, ie = N, oe = (N = 0), We = null;
        ie !== null && oe < D.length;
        oe++
      ) {
        ie.index > oe ? ((We = ie), (ie = null)) : (We = ie.sibling);
        var be = B(M, ie, D[oe], V);
        if (be === null) {
          ie === null && (ie = We);
          break;
        }
        e && ie && be.alternate === null && t(M, ie),
          (N = u(be, N, oe)),
          me === null ? (ne = be) : (me.sibling = be),
          (me = be),
          (ie = We);
      }
      if (oe === D.length) return n(M, ie), Ae && Hn(M, oe), ne;
      if (ie === null) {
        for (; oe < D.length; oe++)
          (ie = Q(M, D[oe], V)),
            ie !== null &&
              ((N = u(ie, N, oe)),
              me === null ? (ne = ie) : (me.sibling = ie),
              (me = ie));
        return Ae && Hn(M, oe), ne;
      }
      for (ie = a(ie); oe < D.length; oe++)
        (We = U(ie, M, oe, D[oe], V)),
          We !== null &&
            (e &&
              We.alternate !== null &&
              ie.delete(We.key === null ? oe : We.key),
            (N = u(We, N, oe)),
            me === null ? (ne = We) : (me.sibling = We),
            (me = We));
      return (
        e &&
          ie.forEach(function (Rn) {
            return t(M, Rn);
          }),
        Ae && Hn(M, oe),
        ne
      );
    }
    function re(M, N, D, V) {
      if (D == null) throw Error(o(151));
      for (
        var ne = null,
          me = null,
          ie = N,
          oe = (N = 0),
          We = null,
          be = D.next();
        ie !== null && !be.done;
        oe++, be = D.next()
      ) {
        ie.index > oe ? ((We = ie), (ie = null)) : (We = ie.sibling);
        var Rn = B(M, ie, be.value, V);
        if (Rn === null) {
          ie === null && (ie = We);
          break;
        }
        e && ie && Rn.alternate === null && t(M, ie),
          (N = u(Rn, N, oe)),
          me === null ? (ne = Rn) : (me.sibling = Rn),
          (me = Rn),
          (ie = We);
      }
      if (be.done) return n(M, ie), Ae && Hn(M, oe), ne;
      if (ie === null) {
        for (; !be.done; oe++, be = D.next())
          (be = Q(M, be.value, V)),
            be !== null &&
              ((N = u(be, N, oe)),
              me === null ? (ne = be) : (me.sibling = be),
              (me = be));
        return Ae && Hn(M, oe), ne;
      }
      for (ie = a(ie); !be.done; oe++, be = D.next())
        (be = U(ie, M, oe, be.value, V)),
          be !== null &&
            (e &&
              be.alternate !== null &&
              ie.delete(be.key === null ? oe : be.key),
            (N = u(be, N, oe)),
            me === null ? (ne = be) : (me.sibling = be),
            (me = be));
      return (
        e &&
          ie.forEach(function (qy) {
            return t(M, qy);
          }),
        Ae && Hn(M, oe),
        ne
      );
    }
    function Ee(M, N, D, V) {
      if (
        (typeof D == "object" &&
          D !== null &&
          D.type === j &&
          D.key === null &&
          (D = D.props.children),
        typeof D == "object" && D !== null)
      ) {
        switch (D.$$typeof) {
          case A:
            e: {
              for (var ne = D.key; N !== null; ) {
                if (N.key === ne) {
                  if (((ne = D.type), ne === j)) {
                    if (N.tag === 7) {
                      n(M, N.sibling),
                        (V = r(N, D.props.children)),
                        (V.return = M),
                        (M = V);
                      break e;
                    }
                  } else if (
                    N.elementType === ne ||
                    (typeof ne == "object" &&
                      ne !== null &&
                      ne.$$typeof === P &&
                      Ad(ne) === N.type)
                  ) {
                    n(M, N.sibling),
                      (V = r(N, D.props)),
                      mi(V, D),
                      (V.return = M),
                      (M = V);
                    break e;
                  }
                  n(M, N);
                  break;
                } else t(M, N);
                N = N.sibling;
              }
              D.type === j
                ? ((V = kn(D.props.children, M.mode, V, D.key)),
                  (V.return = M),
                  (M = V))
                : ((V = dl(D.type, D.key, D.props, null, M.mode, V)),
                  mi(V, D),
                  (V.return = M),
                  (M = V));
            }
            return h(M);
          case R:
            e: {
              for (ne = D.key; N !== null; ) {
                if (N.key === ne)
                  if (
                    N.tag === 4 &&
                    N.stateNode.containerInfo === D.containerInfo &&
                    N.stateNode.implementation === D.implementation
                  ) {
                    n(M, N.sibling),
                      (V = r(N, D.children || [])),
                      (V.return = M),
                      (M = V);
                    break e;
                  } else {
                    n(M, N);
                    break;
                  }
                else t(M, N);
                N = N.sibling;
              }
              (V = lr(D, M.mode, V)), (V.return = M), (M = V);
            }
            return h(M);
          case P:
            return (ne = D._init), (D = ne(D._payload)), Ee(M, N, D, V);
        }
        if (ue(D)) return ce(M, N, D, V);
        if (te(D)) {
          if (((ne = te(D)), typeof ne != "function")) throw Error(o(150));
          return (D = ne.call(D)), re(M, N, D, V);
        }
        if (typeof D.then == "function") return Ee(M, N, Nl(D), V);
        if (D.$$typeof === C) return Ee(M, N, ml(M, D), V);
        Rl(M, D);
      }
      return (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
        ? ((D = "" + D),
          N !== null && N.tag === 6
            ? (n(M, N.sibling), (V = r(N, D)), (V.return = M), (M = V))
            : (n(M, N), (V = ir(D, M.mode, V)), (V.return = M), (M = V)),
          h(M))
        : n(M, N);
    }
    return function (M, N, D, V) {
      try {
        pi = 0;
        var ne = Ee(M, N, D, V);
        return (Aa = null), ne;
      } catch (ie) {
        if (ie === li || ie === gl) throw ie;
        var me = ct(29, ie, null, M.mode);
        return (me.lanes = V), (me.return = M), me;
      } finally {
      }
    };
  }
  var Sa = Sd(!0),
    wd = Sd(!1),
    St = X(null),
    Mt = null;
  function pn(e) {
    var t = e.alternate;
    ee(Ge, Ge.current & 1),
      ee(St, e),
      Mt === null &&
        (t === null || ga.current !== null || t.memoizedState !== null) &&
        (Mt = e);
  }
  function jd(e) {
    if (e.tag === 22) {
      if ((ee(Ge, Ge.current), ee(St, e), Mt === null)) {
        var t = e.alternate;
        t !== null && t.memoizedState !== null && (Mt = e);
      }
    } else mn();
  }
  function mn() {
    ee(Ge, Ge.current), ee(St, St.current);
  }
  function It(e) {
    $(St), Mt === e && (Mt = null), $(Ge);
  }
  var Ge = X(0);
  function Ml(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || No(n))
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        (t.child.return = t), (t = t.child);
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
    return null;
  }
  function Hr(e, t, n, a) {
    (t = e.memoizedState),
      (n = n(a, t)),
      (n = n == null ? t : x({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Yr = {
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var a = ht(),
        r = dn(a);
      (r.payload = t),
        n != null && (r.callback = n),
        (t = fn(e, r, a)),
        t !== null && (pt(t, e, a), ri(t, e, a));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var a = ht(),
        r = dn(a);
      (r.tag = 1),
        (r.payload = t),
        n != null && (r.callback = n),
        (t = fn(e, r, a)),
        t !== null && (pt(t, e, a), ri(t, e, a));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = ht(),
        a = dn(n);
      (a.tag = 2),
        t != null && (a.callback = t),
        (t = fn(e, a, n)),
        t !== null && (pt(t, e, n), ri(t, e, n));
    },
  };
  function Td(e, t, n, a, r, u, h) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(a, u, h)
        : t.prototype && t.prototype.isPureReactComponent
        ? !Fa(n, a) || !Fa(r, u)
        : !0
    );
  }
  function Ed(e, t, n, a) {
    (e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, a),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, a),
      t.state !== e && Yr.enqueueReplaceState(t, t.state, null);
  }
  function Wn(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t) a !== "ref" && (n[a] = t[a]);
    }
    if ((e = e.defaultProps)) {
      n === t && (n = x({}, n));
      for (var r in e) n[r] === void 0 && (n[r] = e[r]);
    }
    return n;
  }
  var Ol =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var t = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof e == "object" &&
                e !== null &&
                typeof e.message == "string"
                  ? String(e.message)
                  : String(e),
              error: e,
            });
            if (!window.dispatchEvent(t)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", e);
            return;
          }
          console.error(e);
        };
  function Cd(e) {
    Ol(e);
  }
  function Nd(e) {
    console.error(e);
  }
  function Rd(e) {
    Ol(e);
  }
  function Dl(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function Md(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (r) {
      setTimeout(function () {
        throw r;
      });
    }
  }
  function Gr(e, t, n) {
    return (
      (n = dn(n)),
      (n.tag = 3),
      (n.payload = { element: null }),
      (n.callback = function () {
        Dl(e, t);
      }),
      n
    );
  }
  function Od(e) {
    return (e = dn(e)), (e.tag = 3), e;
  }
  function Dd(e, t, n, a) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var u = a.value;
      (e.payload = function () {
        return r(u);
      }),
        (e.callback = function () {
          Md(t, n, a);
        });
    }
    var h = n.stateNode;
    h !== null &&
      typeof h.componentDidCatch == "function" &&
      (e.callback = function () {
        Md(t, n, a),
          typeof r != "function" &&
            (An === null ? (An = new Set([this])) : An.add(this));
        var v = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: v !== null ? v : "",
        });
      });
  }
  function qm(e, t, n, a, r) {
    if (
      ((n.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((t = n.alternate),
        t !== null && ni(t, n, r, !0),
        (n = St.current),
        n !== null)
      ) {
        switch (n.tag) {
          case 13:
            return (
              Mt === null ? uo() : n.alternate === null && Be === 0 && (Be = 3),
              (n.flags &= -257),
              (n.flags |= 65536),
              (n.lanes = r),
              a === mr
                ? (n.flags |= 16384)
                : ((t = n.updateQueue),
                  t === null ? (n.updateQueue = new Set([a])) : t.add(a),
                  ho(e, a, r)),
              !1
            );
          case 22:
            return (
              (n.flags |= 65536),
              a === mr
                ? (n.flags |= 16384)
                : ((t = n.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (n.updateQueue = t))
                    : ((n = t.retryQueue),
                      n === null ? (t.retryQueue = new Set([a])) : n.add(a)),
                  ho(e, a, r)),
              !1
            );
        }
        throw Error(o(435, n.tag));
      }
      return ho(e, a, r), uo(), !1;
    }
    if (Ae)
      return (
        (t = St.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = r),
            a !== or && ((e = Error(o(422), { cause: a })), ti(vt(e, n))))
          : (a !== or && ((t = Error(o(423), { cause: a })), ti(vt(t, n))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (r &= -r),
            (e.lanes |= r),
            (a = vt(a, n)),
            (r = Gr(e.stateNode, a, r)),
            vr(e, r),
            Be !== 4 && (Be = 2)),
        !1
      );
    var u = Error(o(520), { cause: a });
    if (
      ((u = vt(u, n)),
      Si === null ? (Si = [u]) : Si.push(u),
      Be !== 4 && (Be = 2),
      t === null)
    )
      return !0;
    (a = vt(a, n)), (n = t);
    do {
      switch (n.tag) {
        case 3:
          return (
            (n.flags |= 65536),
            (e = r & -r),
            (n.lanes |= e),
            (e = Gr(n.stateNode, a, e)),
            vr(n, e),
            !1
          );
        case 1:
          if (
            ((t = n.type),
            (u = n.stateNode),
            (n.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (An === null || !An.has(u)))))
          )
            return (
              (n.flags |= 65536),
              (r &= -r),
              (n.lanes |= r),
              (r = Od(r)),
              Dd(r, e, n, a),
              vr(n, r),
              !1
            );
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var zd = Error(o(461)),
    Qe = !1;
  function Ie(e, t, n, a) {
    t.child = e === null ? wd(t, null, n, a) : Sa(t, e.child, n, a);
  }
  function Bd(e, t, n, a, r) {
    n = n.render;
    var u = t.ref;
    if ("ref" in a) {
      var h = {};
      for (var v in a) v !== "ref" && (h[v] = a[v]);
    } else h = a;
    return (
      Vn(t),
      (a = wr(e, t, n, h, u, r)),
      (v = jr()),
      e !== null && !Qe
        ? (Tr(e, t, r), Zt(e, t, r))
        : (Ae && v && sr(t), (t.flags |= 1), Ie(e, t, a, r), t.child)
    );
  }
  function Ud(e, t, n, a, r) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" &&
        !ar(u) &&
        u.defaultProps === void 0 &&
        n.compare === null
        ? ((t.tag = 15), (t.type = u), kd(e, t, u, a, r))
        : ((e = dl(n.type, null, a, t, t.mode, r)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((u = e.child), !Kr(e, r))) {
      var h = u.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : Fa), n(h, a) && e.ref === t.ref)
      )
        return Zt(e, t, r);
    }
    return (
      (t.flags |= 1),
      (e = Gt(u, a)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function kd(e, t, n, a, r) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Fa(u, a) && e.ref === t.ref)
        if (((Qe = !1), (t.pendingProps = a = u), Kr(e, r)))
          (e.flags & 131072) !== 0 && (Qe = !0);
        else return (t.lanes = e.lanes), Zt(e, t, r);
    }
    return qr(e, t, n, a, r);
  }
  function Ld(e, t, n) {
    var a = t.pendingProps,
      r = a.children,
      u = e !== null ? e.memoizedState : null;
    if (a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (((a = u !== null ? u.baseLanes | n : n), e !== null)) {
          for (r = t.child = e.child, u = 0; r !== null; )
            (u = u | r.lanes | r.childLanes), (r = r.sibling);
          t.childLanes = u & ~a;
        } else (t.childLanes = 0), (t.child = null);
        return Hd(e, t, a, n);
      }
      if ((n & 536870912) !== 0)
        (t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && yl(t, u !== null ? u.cachePool : null),
          u !== null ? ku(t, u) : br(),
          jd(t);
      else
        return (
          (t.lanes = t.childLanes = 536870912),
          Hd(e, t, u !== null ? u.baseLanes | n : n, n)
        );
    } else
      u !== null
        ? (yl(t, u.cachePool), ku(t, u), mn(), (t.memoizedState = null))
        : (e !== null && yl(t, null), br(), mn());
    return Ie(e, t, r, n), t.child;
  }
  function Hd(e, t, n, a) {
    var r = pr();
    return (
      (r = r === null ? null : { parent: Ye._currentValue, pool: r }),
      (t.memoizedState = { baseLanes: n, cachePool: r }),
      e !== null && yl(t, null),
      br(),
      jd(t),
      e !== null && ni(e, t, a, !0),
      null
    );
  }
  function zl(e, t) {
    var n = t.ref;
    if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object") throw Error(o(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function qr(e, t, n, a, r) {
    return (
      Vn(t),
      (n = wr(e, t, n, a, void 0, r)),
      (a = jr()),
      e !== null && !Qe
        ? (Tr(e, t, r), Zt(e, t, r))
        : (Ae && a && sr(t), (t.flags |= 1), Ie(e, t, n, r), t.child)
    );
  }
  function Yd(e, t, n, a, r, u) {
    return (
      Vn(t),
      (t.updateQueue = null),
      (n = Hu(t, a, n, r)),
      Lu(e),
      (a = jr()),
      e !== null && !Qe
        ? (Tr(e, t, u), Zt(e, t, u))
        : (Ae && a && sr(t), (t.flags |= 1), Ie(e, t, n, u), t.child)
    );
  }
  function Gd(e, t, n, a, r) {
    if ((Vn(t), t.stateNode === null)) {
      var u = fa,
        h = n.contextType;
      typeof h == "object" && h !== null && (u = Pe(h)),
        (u = new n(a, u)),
        (t.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = Yr),
        (t.stateNode = u),
        (u._reactInternals = t),
        (u = t.stateNode),
        (u.props = a),
        (u.state = t.memoizedState),
        (u.refs = {}),
        yr(t),
        (h = n.contextType),
        (u.context = typeof h == "object" && h !== null ? Pe(h) : fa),
        (u.state = t.memoizedState),
        (h = n.getDerivedStateFromProps),
        typeof h == "function" && (Hr(t, n, h, a), (u.state = t.memoizedState)),
        typeof n.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((h = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          h !== u.state && Yr.enqueueReplaceState(u, u.state, null),
          ci(t, a, u, r),
          oi(),
          (u.state = t.memoizedState)),
        typeof u.componentDidMount == "function" && (t.flags |= 4194308),
        (a = !0);
    } else if (e === null) {
      u = t.stateNode;
      var v = t.memoizedProps,
        S = Wn(n, v);
      u.props = S;
      var z = u.context,
        G = n.contextType;
      (h = fa), typeof G == "object" && G !== null && (h = Pe(G));
      var Q = n.getDerivedStateFromProps;
      (G =
        typeof Q == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (v = t.pendingProps !== v),
        G ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((v || z !== h) && Ed(t, u, a, h)),
        (un = !1);
      var B = t.memoizedState;
      (u.state = B),
        ci(t, a, u, r),
        oi(),
        (z = t.memoizedState),
        v || B !== z || un
          ? (typeof Q == "function" && (Hr(t, n, Q, a), (z = t.memoizedState)),
            (S = un || Td(t, n, S, a, B, z, h))
              ? (G ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = a),
                (t.memoizedState = z)),
            (u.props = a),
            (u.state = z),
            (u.context = h),
            (a = S))
          : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
            (a = !1));
    } else {
      (u = t.stateNode),
        gr(e, t),
        (h = t.memoizedProps),
        (G = Wn(n, h)),
        (u.props = G),
        (Q = t.pendingProps),
        (B = u.context),
        (z = n.contextType),
        (S = fa),
        typeof z == "object" && z !== null && (S = Pe(z)),
        (v = n.getDerivedStateFromProps),
        (z =
          typeof v == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((h !== Q || B !== S) && Ed(t, u, a, S)),
        (un = !1),
        (B = t.memoizedState),
        (u.state = B),
        ci(t, a, u, r),
        oi();
      var U = t.memoizedState;
      h !== Q ||
      B !== U ||
      un ||
      (e !== null && e.dependencies !== null && pl(e.dependencies))
        ? (typeof v == "function" && (Hr(t, n, v, a), (U = t.memoizedState)),
          (G =
            un ||
            Td(t, n, G, a, B, U, S) ||
            (e !== null && e.dependencies !== null && pl(e.dependencies)))
            ? (z ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(a, U, S),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(a, U, S)),
              typeof u.componentDidUpdate == "function" && (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (h === e.memoizedProps && B === e.memoizedState) ||
                (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (h === e.memoizedProps && B === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = a),
              (t.memoizedState = U)),
          (u.props = a),
          (u.state = U),
          (u.context = S),
          (a = G))
        : (typeof u.componentDidUpdate != "function" ||
            (h === e.memoizedProps && B === e.memoizedState) ||
            (t.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (h === e.memoizedProps && B === e.memoizedState) ||
            (t.flags |= 1024),
          (a = !1));
    }
    return (
      (u = a),
      zl(e, t),
      (a = (t.flags & 128) !== 0),
      u || a
        ? ((u = t.stateNode),
          (n =
            a && typeof n.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (t.flags |= 1),
          e !== null && a
            ? ((t.child = Sa(t, e.child, null, r)),
              (t.child = Sa(t, null, n, r)))
            : Ie(e, t, n, r),
          (t.memoizedState = u.state),
          (e = t.child))
        : (e = Zt(e, t, r)),
      e
    );
  }
  function qd(e, t, n, a) {
    return ei(), (t.flags |= 256), Ie(e, t, n, a), t.child;
  }
  var Vr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Qr(e) {
    return { baseLanes: e, cachePool: Nu() };
  }
  function Xr(e, t, n) {
    return (e = e !== null ? e.childLanes & ~n : 0), t && (e |= wt), e;
  }
  function Vd(e, t, n) {
    var a = t.pendingProps,
      r = !1,
      u = (t.flags & 128) !== 0,
      h;
    if (
      ((h = u) ||
        (h =
          e !== null && e.memoizedState === null ? !1 : (Ge.current & 2) !== 0),
      h && ((r = !0), (t.flags &= -129)),
      (h = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (Ae) {
        if ((r ? pn(t) : mn(), Ae)) {
          var v = ze,
            S;
          if ((S = v)) {
            e: {
              for (S = v, v = Rt; S.nodeType !== 8; ) {
                if (!v) {
                  v = null;
                  break e;
                }
                if (((S = Ct(S.nextSibling)), S === null)) {
                  v = null;
                  break e;
                }
              }
              v = S;
            }
            v !== null
              ? ((t.memoizedState = {
                  dehydrated: v,
                  treeContext: Ln !== null ? { id: qt, overflow: Vt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (S = ct(18, null, null, 0)),
                (S.stateNode = v),
                (S.return = t),
                (t.child = S),
                (_e = t),
                (ze = null),
                (S = !0))
              : (S = !1);
          }
          S || Gn(t);
        }
        if (
          ((v = t.memoizedState),
          v !== null && ((v = v.dehydrated), v !== null))
        )
          return No(v) ? (t.lanes = 32) : (t.lanes = 536870912), null;
        It(t);
      }
      return (
        (v = a.children),
        (a = a.fallback),
        r
          ? (mn(),
            (r = t.mode),
            (v = Bl({ mode: "hidden", children: v }, r)),
            (a = kn(a, r, n, null)),
            (v.return = t),
            (a.return = t),
            (v.sibling = a),
            (t.child = v),
            (r = t.child),
            (r.memoizedState = Qr(n)),
            (r.childLanes = Xr(e, h, n)),
            (t.memoizedState = Vr),
            a)
          : (pn(t), Wr(t, v))
      );
    }
    if (
      ((S = e.memoizedState), S !== null && ((v = S.dehydrated), v !== null))
    ) {
      if (u)
        t.flags & 256
          ? (pn(t), (t.flags &= -257), (t = Ir(e, t, n)))
          : t.memoizedState !== null
          ? (mn(), (t.child = e.child), (t.flags |= 128), (t = null))
          : (mn(),
            (r = a.fallback),
            (v = t.mode),
            (a = Bl({ mode: "visible", children: a.children }, v)),
            (r = kn(r, v, n, null)),
            (r.flags |= 2),
            (a.return = t),
            (r.return = t),
            (a.sibling = r),
            (t.child = a),
            Sa(t, e.child, null, n),
            (a = t.child),
            (a.memoizedState = Qr(n)),
            (a.childLanes = Xr(e, h, n)),
            (t.memoizedState = Vr),
            (t = r));
      else if ((pn(t), No(v))) {
        if (((h = v.nextSibling && v.nextSibling.dataset), h)) var z = h.dgst;
        (h = z),
          (a = Error(o(419))),
          (a.stack = ""),
          (a.digest = h),
          ti({ value: a, source: null, stack: null }),
          (t = Ir(e, t, n));
      } else if (
        (Qe || ni(e, t, n, !1), (h = (n & e.childLanes) !== 0), Qe || h)
      ) {
        if (
          ((h = Ne),
          h !== null &&
            ((a = n & -n),
            (a = (a & 42) !== 0 ? 1 : Ns(a)),
            (a = (a & (h.suspendedLanes | n)) !== 0 ? 0 : a),
            a !== 0 && a !== S.retryLane))
        )
          throw ((S.retryLane = a), da(e, a), pt(h, e, a), zd);
        v.data === "$?" || uo(), (t = Ir(e, t, n));
      } else
        v.data === "$?"
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = S.treeContext),
            (ze = Ct(v.nextSibling)),
            (_e = t),
            (Ae = !0),
            (Yn = null),
            (Rt = !1),
            e !== null &&
              ((bt[At++] = qt),
              (bt[At++] = Vt),
              (bt[At++] = Ln),
              (qt = e.id),
              (Vt = e.overflow),
              (Ln = t)),
            (t = Wr(t, a.children)),
            (t.flags |= 4096));
      return t;
    }
    return r
      ? (mn(),
        (r = a.fallback),
        (v = t.mode),
        (S = e.child),
        (z = S.sibling),
        (a = Gt(S, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = S.subtreeFlags & 65011712),
        z !== null ? (r = Gt(z, r)) : ((r = kn(r, v, n, null)), (r.flags |= 2)),
        (r.return = t),
        (a.return = t),
        (a.sibling = r),
        (t.child = a),
        (a = r),
        (r = t.child),
        (v = e.child.memoizedState),
        v === null
          ? (v = Qr(n))
          : ((S = v.cachePool),
            S !== null
              ? ((z = Ye._currentValue),
                (S = S.parent !== z ? { parent: z, pool: z } : S))
              : (S = Nu()),
            (v = { baseLanes: v.baseLanes | n, cachePool: S })),
        (r.memoizedState = v),
        (r.childLanes = Xr(e, h, n)),
        (t.memoizedState = Vr),
        a)
      : (pn(t),
        (n = e.child),
        (e = n.sibling),
        (n = Gt(n, { mode: "visible", children: a.children })),
        (n.return = t),
        (n.sibling = null),
        e !== null &&
          ((h = t.deletions),
          h === null ? ((t.deletions = [e]), (t.flags |= 16)) : h.push(e)),
        (t.child = n),
        (t.memoizedState = null),
        n);
  }
  function Wr(e, t) {
    return (
      (t = Bl({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Bl(e, t) {
    return (
      (e = ct(22, e, null, t)),
      (e.lanes = 0),
      (e.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      e
    );
  }
  function Ir(e, t, n) {
    return (
      Sa(t, e.child, null, n),
      (e = Wr(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Qd(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), ur(e.return, t, n);
  }
  function Zr(e, t, n, a, r) {
    var u = e.memoizedState;
    u === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: n,
          tailMode: r,
        })
      : ((u.isBackwards = t),
        (u.rendering = null),
        (u.renderingStartTime = 0),
        (u.last = a),
        (u.tail = n),
        (u.tailMode = r));
  }
  function Xd(e, t, n) {
    var a = t.pendingProps,
      r = a.revealOrder,
      u = a.tail;
    if ((Ie(e, t, a.children, n), (a = Ge.current), (a & 2) !== 0))
      (a = (a & 1) | 2), (t.flags |= 128);
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && Qd(e, n, t);
          else if (e.tag === 19) Qd(e, n, t);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      a &= 1;
    }
    switch ((ee(Ge, a), r)) {
      case "forwards":
        for (n = t.child, r = null; n !== null; )
          (e = n.alternate),
            e !== null && Ml(e) === null && (r = n),
            (n = n.sibling);
        (n = r),
          n === null
            ? ((r = t.child), (t.child = null))
            : ((r = n.sibling), (n.sibling = null)),
          Zr(t, !1, r, n, u);
        break;
      case "backwards":
        for (n = null, r = t.child, t.child = null; r !== null; ) {
          if (((e = r.alternate), e !== null && Ml(e) === null)) {
            t.child = r;
            break;
          }
          (e = r.sibling), (r.sibling = n), (n = r), (r = e);
        }
        Zr(t, !0, n, null, u);
        break;
      case "together":
        Zr(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Zt(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (bn |= t.lanes),
      (n & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((ni(e, t, n, !1), (n & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (
        e = t.child, n = Gt(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;

      )
        (e = e.sibling),
          (n = n.sibling = Gt(e, e.pendingProps)),
          (n.return = t);
      n.sibling = null;
    }
    return t.child;
  }
  function Kr(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && pl(e)));
  }
  function Vm(e, t, n) {
    switch (t.tag) {
      case 3:
        Re(t, t.stateNode.containerInfo),
          cn(t, Ye, e.memoizedState.cache),
          ei();
        break;
      case 27:
      case 5:
        ws(t);
        break;
      case 4:
        Re(t, t.stateNode.containerInfo);
        break;
      case 10:
        cn(t, t.type, t.memoizedProps.value);
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null
            ? (pn(t), (t.flags |= 128), null)
            : (n & t.child.childLanes) !== 0
            ? Vd(e, t, n)
            : (pn(t), (e = Zt(e, t, n)), e !== null ? e.sibling : null);
        pn(t);
        break;
      case 19:
        var r = (e.flags & 128) !== 0;
        if (
          ((a = (n & t.childLanes) !== 0),
          a || (ni(e, t, n, !1), (a = (n & t.childLanes) !== 0)),
          r)
        ) {
          if (a) return Xd(e, t, n);
          t.flags |= 128;
        }
        if (
          ((r = t.memoizedState),
          r !== null &&
            ((r.rendering = null), (r.tail = null), (r.lastEffect = null)),
          ee(Ge, Ge.current),
          a)
        )
          break;
        return null;
      case 22:
      case 23:
        return (t.lanes = 0), Ld(e, t, n);
      case 24:
        cn(t, Ye, e.memoizedState.cache);
    }
    return Zt(e, t, n);
  }
  function Wd(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) Qe = !0;
      else {
        if (!Kr(e, n) && (t.flags & 128) === 0) return (Qe = !1), Vm(e, t, n);
        Qe = (e.flags & 131072) !== 0;
      }
    else (Qe = !1), Ae && (t.flags & 1048576) !== 0 && Au(t, hl, t.index);
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          e = t.pendingProps;
          var a = t.elementType,
            r = a._init;
          if (((a = r(a._payload)), (t.type = a), typeof a == "function"))
            ar(a)
              ? ((e = Wn(a, e)), (t.tag = 1), (t = Gd(null, t, a, e, n)))
              : ((t.tag = 0), (t = qr(null, t, a, e, n)));
          else {
            if (a != null) {
              if (((r = a.$$typeof), r === Y)) {
                (t.tag = 11), (t = Bd(null, t, a, e, n));
                break e;
              } else if (r === _) {
                (t.tag = 14), (t = Ud(null, t, a, e, n));
                break e;
              }
            }
            throw ((t = pe(a) || a), Error(o(306, t, "")));
          }
        }
        return t;
      case 0:
        return qr(e, t, t.type, t.pendingProps, n);
      case 1:
        return (a = t.type), (r = Wn(a, t.pendingProps)), Gd(e, t, a, r, n);
      case 3:
        e: {
          if ((Re(t, t.stateNode.containerInfo), e === null))
            throw Error(o(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          (r = u.element), gr(e, t), ci(t, a, null, n);
          var h = t.memoizedState;
          if (
            ((a = h.cache),
            cn(t, Ye, a),
            a !== u.cache && dr(t, [Ye], n, !0),
            oi(),
            (a = h.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: a, isDehydrated: !1, cache: h.cache }),
              (t.updateQueue.baseState = u),
              (t.memoizedState = u),
              t.flags & 256)
            ) {
              t = qd(e, t, a, n);
              break e;
            } else if (a !== r) {
              (r = vt(Error(o(424)), t)), ti(r), (t = qd(e, t, a, n));
              break e;
            } else {
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (
                ze = Ct(e.firstChild),
                  _e = t,
                  Ae = !0,
                  Yn = null,
                  Rt = !0,
                  n = wd(t, null, a, n),
                  t.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
            }
          else {
            if ((ei(), a === r)) {
              t = Zt(e, t, n);
              break e;
            }
            Ie(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          zl(e, t),
          e === null
            ? (n = Pf(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = n)
              : Ae ||
                ((n = t.type),
                (e = t.pendingProps),
                (a = Kl(de.current).createElement(n)),
                (a[Je] = t),
                (a[et] = e),
                Ke(a, n, e),
                Ve(a),
                (t.stateNode = a))
            : (t.memoizedState = Pf(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState
              )),
          null
        );
      case 27:
        return (
          ws(t),
          e === null &&
            Ae &&
            ((a = t.stateNode = Zf(t.type, t.pendingProps, de.current)),
            (_e = t),
            (Rt = !0),
            (r = ze),
            jn(t.type) ? ((Ro = r), (ze = Ct(a.firstChild))) : (ze = r)),
          Ie(e, t, t.pendingProps.children, n),
          zl(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            Ae &&
            ((r = a = ze) &&
              ((a = yy(a, t.type, t.pendingProps, Rt)),
              a !== null
                ? ((t.stateNode = a),
                  (_e = t),
                  (ze = Ct(a.firstChild)),
                  (Rt = !1),
                  (r = !0))
                : (r = !1)),
            r || Gn(t)),
          ws(t),
          (r = t.type),
          (u = t.pendingProps),
          (h = e !== null ? e.memoizedProps : null),
          (a = u.children),
          To(r, u) ? (a = null) : h !== null && To(r, h) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((r = wr(e, t, Bm, null, null, n)), (Oi._currentValue = r)),
          zl(e, t),
          Ie(e, t, a, n),
          t.child
        );
      case 6:
        return (
          e === null &&
            Ae &&
            ((e = n = ze) &&
              ((n = gy(n, t.pendingProps, Rt)),
              n !== null
                ? ((t.stateNode = n), (_e = t), (ze = null), (e = !0))
                : (e = !1)),
            e || Gn(t)),
          null
        );
      case 13:
        return Vd(e, t, n);
      case 4:
        return (
          Re(t, t.stateNode.containerInfo),
          (a = t.pendingProps),
          e === null ? (t.child = Sa(t, null, a, n)) : Ie(e, t, a, n),
          t.child
        );
      case 11:
        return Bd(e, t, t.type, t.pendingProps, n);
      case 7:
        return Ie(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ie(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ie(e, t, t.pendingProps.children, n), t.child;
      case 10:
        return (
          (a = t.pendingProps),
          cn(t, t.type, a.value),
          Ie(e, t, a.children, n),
          t.child
        );
      case 9:
        return (
          (r = t.type._context),
          (a = t.pendingProps.children),
          Vn(t),
          (r = Pe(r)),
          (a = a(r)),
          (t.flags |= 1),
          Ie(e, t, a, n),
          t.child
        );
      case 14:
        return Ud(e, t, t.type, t.pendingProps, n);
      case 15:
        return kd(e, t, t.type, t.pendingProps, n);
      case 19:
        return Xd(e, t, n);
      case 31:
        return (
          (a = t.pendingProps),
          (n = t.mode),
          (a = { mode: a.mode, children: a.children }),
          e === null
            ? ((n = Bl(a, n)),
              (n.ref = t.ref),
              (t.child = n),
              (n.return = t),
              (t = n))
            : ((n = Gt(e.child, a)),
              (n.ref = t.ref),
              (t.child = n),
              (n.return = t),
              (t = n)),
          t
        );
      case 22:
        return Ld(e, t, n);
      case 24:
        return (
          Vn(t),
          (a = Pe(Ye)),
          e === null
            ? ((r = pr()),
              r === null &&
                ((r = Ne),
                (u = fr()),
                (r.pooledCache = u),
                u.refCount++,
                u !== null && (r.pooledCacheLanes |= n),
                (r = u)),
              (t.memoizedState = { parent: a, cache: r }),
              yr(t),
              cn(t, Ye, r))
            : ((e.lanes & n) !== 0 && (gr(e, t), ci(t, null, null, n), oi()),
              (r = e.memoizedState),
              (u = t.memoizedState),
              r.parent !== a
                ? ((r = { parent: a, cache: a }),
                  (t.memoizedState = r),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = r),
                  cn(t, Ye, a))
                : ((a = u.cache),
                  cn(t, Ye, a),
                  a !== r.cache && dr(t, [Ye], n, !0))),
          Ie(e, t, t.pendingProps.children, n),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Kt(e) {
    e.flags |= 4;
  }
  function Id(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !th(t))) {
      if (
        ((t = St.current),
        t !== null &&
          ((ve & 4194048) === ve
            ? Mt !== null
            : ((ve & 62914560) !== ve && (ve & 536870912) === 0) || t !== Mt))
      )
        throw ((si = mr), Ru);
      e.flags |= 8192;
    }
  }
  function Ul(e, t) {
    t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? jc() : 536870912), (e.lanes |= t), (Ea |= t));
  }
  function yi(e, t) {
    if (!Ae)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            t.alternate !== null && (n = t), (t = t.sibling);
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var a = null; n !== null; )
            n.alternate !== null && (a = n), (n = n.sibling);
          a === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function Oe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      a = 0;
    if (t)
      for (var r = e.child; r !== null; )
        (n |= r.lanes | r.childLanes),
          (a |= r.subtreeFlags & 65011712),
          (a |= r.flags & 65011712),
          (r.return = e),
          (r = r.sibling);
    else
      for (r = e.child; r !== null; )
        (n |= r.lanes | r.childLanes),
          (a |= r.subtreeFlags),
          (a |= r.flags),
          (r.return = e),
          (r = r.sibling);
    return (e.subtreeFlags |= a), (e.childLanes = n), t;
  }
  function Qm(e, t, n) {
    var a = t.pendingProps;
    switch ((rr(t), t.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Oe(t), null;
      case 1:
        return Oe(t), null;
      case 3:
        return (
          (n = t.stateNode),
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          Xt(Ye),
          ln(),
          n.pendingContext &&
            ((n.context = n.pendingContext), (n.pendingContext = null)),
          (e === null || e.child === null) &&
            ($a(t)
              ? Kt(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), ju())),
          Oe(t),
          null
        );
      case 26:
        return (
          (n = t.memoizedState),
          e === null
            ? (Kt(t),
              n !== null ? (Oe(t), Id(t, n)) : (Oe(t), (t.flags &= -16777217)))
            : n
            ? n !== e.memoizedState
              ? (Kt(t), Oe(t), Id(t, n))
              : (Oe(t), (t.flags &= -16777217))
            : (e.memoizedProps !== a && Kt(t), Oe(t), (t.flags &= -16777217)),
          null
        );
      case 27:
        Ii(t), (n = de.current);
        var r = t.type;
        if (e !== null && t.stateNode != null) e.memoizedProps !== a && Kt(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(o(166));
            return Oe(t), null;
          }
          (e = se.current),
            $a(t) ? Su(t) : ((e = Zf(r, a, n)), (t.stateNode = e), Kt(t));
        }
        return Oe(t), null;
      case 5:
        if ((Ii(t), (n = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== a && Kt(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(o(166));
            return Oe(t), null;
          }
          if (((e = se.current), $a(t))) Su(t);
          else {
            switch (((r = Kl(de.current)), e)) {
              case 1:
                e = r.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                e = r.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    e = r.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    e = r.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    (e = r.createElement("div")),
                      (e.innerHTML = "<script></script>"),
                      (e = e.removeChild(e.firstChild));
                    break;
                  case "select":
                    (e =
                      typeof a.is == "string"
                        ? r.createElement("select", { is: a.is })
                        : r.createElement("select")),
                      a.multiple
                        ? (e.multiple = !0)
                        : a.size && (e.size = a.size);
                    break;
                  default:
                    e =
                      typeof a.is == "string"
                        ? r.createElement(n, { is: a.is })
                        : r.createElement(n);
                }
            }
            (e[Je] = t), (e[et] = a);
            e: for (r = t.child; r !== null; ) {
              if (r.tag === 5 || r.tag === 6) e.appendChild(r.stateNode);
              else if (r.tag !== 4 && r.tag !== 27 && r.child !== null) {
                (r.child.return = r), (r = r.child);
                continue;
              }
              if (r === t) break e;
              for (; r.sibling === null; ) {
                if (r.return === null || r.return === t) break e;
                r = r.return;
              }
              (r.sibling.return = r.return), (r = r.sibling);
            }
            t.stateNode = e;
            e: switch ((Ke(e, n, a), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!a.autoFocus;
                break e;
              case "img":
                e = !0;
                break e;
              default:
                e = !1;
            }
            e && Kt(t);
          }
        }
        return Oe(t), (t.flags &= -16777217), null;
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== a && Kt(t);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(o(166));
          if (((e = de.current), $a(t))) {
            if (
              ((e = t.stateNode),
              (n = t.memoizedProps),
              (a = null),
              (r = _e),
              r !== null)
            )
              switch (r.tag) {
                case 27:
                case 5:
                  a = r.memoizedProps;
              }
            (e[Je] = t),
              (e = !!(
                e.nodeValue === n ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                Gf(e.nodeValue, n)
              )),
              e || Gn(t);
          } else (e = Kl(e).createTextNode(a)), (e[Je] = t), (t.stateNode = e);
        }
        return Oe(t), null;
      case 13:
        if (
          ((a = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((r = $a(t)), a !== null && a.dehydrated !== null)) {
            if (e === null) {
              if (!r) throw Error(o(318));
              if (
                ((r = t.memoizedState),
                (r = r !== null ? r.dehydrated : null),
                !r)
              )
                throw Error(o(317));
              r[Je] = t;
            } else
              ei(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4);
            Oe(t), (r = !1);
          } else
            (r = ju()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = r),
              (r = !0);
          if (!r) return t.flags & 256 ? (It(t), t) : (It(t), null);
        }
        if ((It(t), (t.flags & 128) !== 0)) return (t.lanes = n), t;
        if (
          ((n = a !== null), (e = e !== null && e.memoizedState !== null), n)
        ) {
          (a = t.child),
            (r = null),
            a.alternate !== null &&
              a.alternate.memoizedState !== null &&
              a.alternate.memoizedState.cachePool !== null &&
              (r = a.alternate.memoizedState.cachePool.pool);
          var u = null;
          a.memoizedState !== null &&
            a.memoizedState.cachePool !== null &&
            (u = a.memoizedState.cachePool.pool),
            u !== r && (a.flags |= 2048);
        }
        return (
          n !== e && n && (t.child.flags |= 8192),
          Ul(t, t.updateQueue),
          Oe(t),
          null
        );
      case 4:
        return ln(), e === null && bo(t.stateNode.containerInfo), Oe(t), null;
      case 10:
        return Xt(t.type), Oe(t), null;
      case 19:
        if (($(Ge), (r = t.memoizedState), r === null)) return Oe(t), null;
        if (((a = (t.flags & 128) !== 0), (u = r.rendering), u === null))
          if (a) yi(r, !1);
          else {
            if (Be !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((u = Ml(e)), u !== null)) {
                  for (
                    t.flags |= 128,
                      yi(r, !1),
                      e = u.updateQueue,
                      t.updateQueue = e,
                      Ul(t, e),
                      t.subtreeFlags = 0,
                      e = n,
                      n = t.child;
                    n !== null;

                  )
                    bu(n, e), (n = n.sibling);
                  return ee(Ge, (Ge.current & 1) | 2), t.child;
                }
                e = e.sibling;
              }
            r.tail !== null &&
              Nt() > Hl &&
              ((t.flags |= 128), (a = !0), yi(r, !1), (t.lanes = 4194304));
          }
        else {
          if (!a)
            if (((e = Ml(u)), e !== null)) {
              if (
                ((t.flags |= 128),
                (a = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Ul(t, e),
                yi(r, !0),
                r.tail === null &&
                  r.tailMode === "hidden" &&
                  !u.alternate &&
                  !Ae)
              )
                return Oe(t), null;
            } else
              2 * Nt() - r.renderingStartTime > Hl &&
                n !== 536870912 &&
                ((t.flags |= 128), (a = !0), yi(r, !1), (t.lanes = 4194304));
          r.isBackwards
            ? ((u.sibling = t.child), (t.child = u))
            : ((e = r.last),
              e !== null ? (e.sibling = u) : (t.child = u),
              (r.last = u));
        }
        return r.tail !== null
          ? ((t = r.tail),
            (r.rendering = t),
            (r.tail = t.sibling),
            (r.renderingStartTime = Nt()),
            (t.sibling = null),
            (e = Ge.current),
            ee(Ge, a ? (e & 1) | 2 : e & 1),
            t)
          : (Oe(t), null);
      case 22:
      case 23:
        return (
          It(t),
          Ar(),
          (a = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== a && (t.flags |= 8192)
            : a && (t.flags |= 8192),
          a
            ? (n & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Oe(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Oe(t),
          (n = t.updateQueue),
          n !== null && Ul(t, n.retryQueue),
          (n = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (n = e.memoizedState.cachePool.pool),
          (a = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          a !== n && (t.flags |= 2048),
          e !== null && $(Qn),
          null
        );
      case 24:
        return (
          (n = null),
          e !== null && (n = e.memoizedState.cache),
          t.memoizedState.cache !== n && (t.flags |= 2048),
          Xt(Ye),
          Oe(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Xm(e, t) {
    switch ((rr(t), t.tag)) {
      case 1:
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Xt(Ye),
          ln(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return Ii(t), null;
      case 13:
        if (
          (It(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(o(340));
          ei();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return $(Ge), null;
      case 4:
        return ln(), null;
      case 10:
        return Xt(t.type), null;
      case 22:
      case 23:
        return (
          It(t),
          Ar(),
          e !== null && $(Qn),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return Xt(Ye), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Zd(e, t) {
    switch ((rr(t), t.tag)) {
      case 3:
        Xt(Ye), ln();
        break;
      case 26:
      case 27:
      case 5:
        Ii(t);
        break;
      case 4:
        ln();
        break;
      case 13:
        It(t);
        break;
      case 19:
        $(Ge);
        break;
      case 10:
        Xt(t.type);
        break;
      case 22:
      case 23:
        It(t), Ar(), e !== null && $(Qn);
        break;
      case 24:
        Xt(Ye);
    }
  }
  function gi(e, t) {
    try {
      var n = t.updateQueue,
        a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var r = a.next;
        n = r;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var u = n.create,
              h = n.inst;
            (a = u()), (h.destroy = a);
          }
          n = n.next;
        } while (n !== r);
      }
    } catch (v) {
      Ce(t, t.return, v);
    }
  }
  function yn(e, t, n) {
    try {
      var a = t.updateQueue,
        r = a !== null ? a.lastEffect : null;
      if (r !== null) {
        var u = r.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var h = a.inst,
              v = h.destroy;
            if (v !== void 0) {
              (h.destroy = void 0), (r = t);
              var S = n,
                z = v;
              try {
                z();
              } catch (G) {
                Ce(r, S, G);
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (G) {
      Ce(t, t.return, G);
    }
  }
  function Kd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Uu(t, n);
      } catch (a) {
        Ce(e, e.return, a);
      }
    }
  }
  function Jd(e, t, n) {
    (n.props = Wn(e.type, e.memoizedProps)), (n.state = e.memoizedState);
    try {
      n.componentWillUnmount();
    } catch (a) {
      Ce(e, t, a);
    }
  }
  function vi(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? (e.refCleanup = n(a)) : (n.current = a);
      }
    } catch (r) {
      Ce(e, t, r);
    }
  }
  function Ot(e, t) {
    var n = e.ref,
      a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (r) {
          Ce(e, t, r);
        } finally {
          (e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Ce(e, t, r);
        }
      else n.current = null;
  }
  function Pd(e) {
    var t = e.type,
      n = e.memoizedProps,
      a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? (a.src = n.src) : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (r) {
      Ce(e, e.return, r);
    }
  }
  function Jr(e, t, n) {
    try {
      var a = e.stateNode;
      dy(a, e.type, n, t), (a[et] = t);
    } catch (r) {
      Ce(e, e.return, r);
    }
  }
  function Fd(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && jn(e.type)) ||
      e.tag === 4
    );
  }
  function Pr(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || Fd(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (
          (e.tag === 27 && jn(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        (e.child.return = e), (e = e.child);
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Fr(e, t, n) {
    var a = e.tag;
    if (a === 5 || a === 6)
      (e = e.stateNode),
        t
          ? (n.nodeType === 9
              ? n.body
              : n.nodeName === "HTML"
              ? n.ownerDocument.body
              : n
            ).insertBefore(e, t)
          : ((t =
              n.nodeType === 9
                ? n.body
                : n.nodeName === "HTML"
                ? n.ownerDocument.body
                : n),
            t.appendChild(e),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = Zl));
    else if (
      a !== 4 &&
      (a === 27 && jn(e.type) && ((n = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (Fr(e, t, n), e = e.sibling; e !== null; )
        Fr(e, t, n), (e = e.sibling);
  }
  function kl(e, t, n) {
    var a = e.tag;
    if (a === 5 || a === 6)
      (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (
      a !== 4 &&
      (a === 27 && jn(e.type) && (n = e.stateNode), (e = e.child), e !== null)
    )
      for (kl(e, t, n), e = e.sibling; e !== null; )
        kl(e, t, n), (e = e.sibling);
  }
  function _d(e) {
    var t = e.stateNode,
      n = e.memoizedProps;
    try {
      for (var a = e.type, r = t.attributes; r.length; )
        t.removeAttributeNode(r[0]);
      Ke(t, a, n), (t[Je] = e), (t[et] = n);
    } catch (u) {
      Ce(e, e.return, u);
    }
  }
  var Jt = !1,
    ke = !1,
    _r = !1,
    $d = typeof WeakSet == "function" ? WeakSet : Set,
    Xe = null;
  function Wm(e, t) {
    if (((e = e.containerInfo), (wo = es), (e = uu(e)), Ps(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var r = a.anchorOffset,
              u = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, u.nodeType;
            } catch {
              n = null;
              break e;
            }
            var h = 0,
              v = -1,
              S = -1,
              z = 0,
              G = 0,
              Q = e,
              B = null;
            t: for (;;) {
              for (
                var U;
                Q !== n || (r !== 0 && Q.nodeType !== 3) || (v = h + r),
                  Q !== u || (a !== 0 && Q.nodeType !== 3) || (S = h + a),
                  Q.nodeType === 3 && (h += Q.nodeValue.length),
                  (U = Q.firstChild) !== null;

              )
                (B = Q), (Q = U);
              for (;;) {
                if (Q === e) break t;
                if (
                  (B === n && ++z === r && (v = h),
                  B === u && ++G === a && (S = h),
                  (U = Q.nextSibling) !== null)
                )
                  break;
                (Q = B), (B = Q.parentNode);
              }
              Q = U;
            }
            n = v === -1 || S === -1 ? null : { start: v, end: S };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      jo = { focusedElem: e, selectionRange: n }, es = !1, Xe = t;
      Xe !== null;

    )
      if (
        ((t = Xe), (e = t.child), (t.subtreeFlags & 1024) !== 0 && e !== null)
      )
        (e.return = t), (Xe = e);
      else
        for (; Xe !== null; ) {
          switch (((t = Xe), (u = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && u !== null) {
                (e = void 0),
                  (n = t),
                  (r = u.memoizedProps),
                  (u = u.memoizedState),
                  (a = n.stateNode);
                try {
                  var ce = Wn(n.type, r, n.elementType === n.type);
                  (e = a.getSnapshotBeforeUpdate(ce, u)),
                    (a.__reactInternalSnapshotBeforeUpdate = e);
                } catch (re) {
                  Ce(n, n.return, re);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (n = e.nodeType), n === 9)
                )
                  Co(e);
                else if (n === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Co(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (((e = t.sibling), e !== null)) {
            (e.return = t.return), (Xe = e);
            break;
          }
          Xe = t.return;
        }
  }
  function ef(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        gn(e, n), a & 4 && gi(5, n);
        break;
      case 1:
        if ((gn(e, n), a & 4))
          if (((e = n.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (h) {
              Ce(n, n.return, h);
            }
          else {
            var r = Wn(n.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(r, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (h) {
              Ce(n, n.return, h);
            }
          }
        a & 64 && Kd(n), a & 512 && vi(n, n.return);
        break;
      case 3:
        if ((gn(e, n), a & 64 && ((e = n.updateQueue), e !== null))) {
          if (((t = null), n.child !== null))
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Uu(e, t);
          } catch (h) {
            Ce(n, n.return, h);
          }
        }
        break;
      case 27:
        t === null && a & 4 && _d(n);
      case 26:
      case 5:
        gn(e, n), t === null && a & 4 && Pd(n), a & 512 && vi(n, n.return);
        break;
      case 12:
        gn(e, n);
        break;
      case 13:
        gn(e, n),
          a & 4 && af(e, n),
          a & 64 &&
            ((e = n.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((n = ey.bind(null, n)), vy(e, n))));
        break;
      case 22:
        if (((a = n.memoizedState !== null || Jt), !a)) {
          (t = (t !== null && t.memoizedState !== null) || ke), (r = Jt);
          var u = ke;
          (Jt = a),
            (ke = t) && !u ? vn(e, n, (n.subtreeFlags & 8772) !== 0) : gn(e, n),
            (Jt = r),
            (ke = u);
        }
        break;
      case 30:
        break;
      default:
        gn(e, n);
    }
  }
  function tf(e) {
    var t = e.alternate;
    t !== null && ((e.alternate = null), tf(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && Os(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null);
  }
  var Me = null,
    at = !1;
  function Pt(e, t, n) {
    for (n = n.child; n !== null; ) nf(e, t, n), (n = n.sibling);
  }
  function nf(e, t, n) {
    if (st && typeof st.onCommitFiberUnmount == "function")
      try {
        st.onCommitFiberUnmount(Ya, n);
      } catch {}
    switch (n.tag) {
      case 26:
        ke || Ot(n, t),
          Pt(e, t, n),
          n.memoizedState
            ? n.memoizedState.count--
            : n.stateNode && ((n = n.stateNode), n.parentNode.removeChild(n));
        break;
      case 27:
        ke || Ot(n, t);
        var a = Me,
          r = at;
        jn(n.type) && ((Me = n.stateNode), (at = !1)),
          Pt(e, t, n),
          Ci(n.stateNode),
          (Me = a),
          (at = r);
        break;
      case 5:
        ke || Ot(n, t);
      case 6:
        if (
          ((a = Me),
          (r = at),
          (Me = null),
          Pt(e, t, n),
          (Me = a),
          (at = r),
          Me !== null)
        )
          if (at)
            try {
              (Me.nodeType === 9
                ? Me.body
                : Me.nodeName === "HTML"
                ? Me.ownerDocument.body
                : Me
              ).removeChild(n.stateNode);
            } catch (u) {
              Ce(n, t, u);
            }
          else
            try {
              Me.removeChild(n.stateNode);
            } catch (u) {
              Ce(n, t, u);
            }
        break;
      case 18:
        Me !== null &&
          (at
            ? ((e = Me),
              Wf(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e,
                n.stateNode
              ),
              Ui(e))
            : Wf(Me, n.stateNode));
        break;
      case 4:
        (a = Me),
          (r = at),
          (Me = n.stateNode.containerInfo),
          (at = !0),
          Pt(e, t, n),
          (Me = a),
          (at = r);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ke || yn(2, n, t), ke || yn(4, n, t), Pt(e, t, n);
        break;
      case 1:
        ke ||
          (Ot(n, t),
          (a = n.stateNode),
          typeof a.componentWillUnmount == "function" && Jd(n, t, a)),
          Pt(e, t, n);
        break;
      case 21:
        Pt(e, t, n);
        break;
      case 22:
        (ke = (a = ke) || n.memoizedState !== null), Pt(e, t, n), (ke = a);
        break;
      default:
        Pt(e, t, n);
    }
  }
  function af(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Ui(e);
      } catch (n) {
        Ce(t, t.return, n);
      }
  }
  function Im(e) {
    switch (e.tag) {
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new $d()), t;
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new $d()),
          t
        );
      default:
        throw Error(o(435, e.tag));
    }
  }
  function $r(e, t) {
    var n = Im(e);
    t.forEach(function (a) {
      var r = ty.bind(null, e, a);
      n.has(a) || (n.add(a), a.then(r, r));
    });
  }
  function ut(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var r = n[a],
          u = e,
          h = t,
          v = h;
        e: for (; v !== null; ) {
          switch (v.tag) {
            case 27:
              if (jn(v.type)) {
                (Me = v.stateNode), (at = !1);
                break e;
              }
              break;
            case 5:
              (Me = v.stateNode), (at = !1);
              break e;
            case 3:
            case 4:
              (Me = v.stateNode.containerInfo), (at = !0);
              break e;
          }
          v = v.return;
        }
        if (Me === null) throw Error(o(160));
        nf(u, h, r),
          (Me = null),
          (at = !1),
          (u = r.alternate),
          u !== null && (u.return = null),
          (r.return = null);
      }
    if (t.subtreeFlags & 13878)
      for (t = t.child; t !== null; ) lf(t, e), (t = t.sibling);
  }
  var Et = null;
  function lf(e, t) {
    var n = e.alternate,
      a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        ut(t, e),
          dt(e),
          a & 4 && (yn(3, e, e.return), gi(3, e), yn(5, e, e.return));
        break;
      case 1:
        ut(t, e),
          dt(e),
          a & 512 && (ke || n === null || Ot(n, n.return)),
          a & 64 &&
            Jt &&
            ((e = e.updateQueue),
            e !== null &&
              ((a = e.callbacks),
              a !== null &&
                ((n = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = n === null ? a : n.concat(a)))));
        break;
      case 26:
        var r = Et;
        if (
          (ut(t, e),
          dt(e),
          a & 512 && (ke || n === null || Ot(n, n.return)),
          a & 4)
        ) {
          var u = n !== null ? n.memoizedState : null;
          if (((a = e.memoizedState), n === null))
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  (a = e.type),
                    (n = e.memoizedProps),
                    (r = r.ownerDocument || r);
                  t: switch (a) {
                    case "title":
                      (u = r.getElementsByTagName("title")[0]),
                        (!u ||
                          u[Va] ||
                          u[Je] ||
                          u.namespaceURI === "http://www.w3.org/2000/svg" ||
                          u.hasAttribute("itemprop")) &&
                          ((u = r.createElement(a)),
                          r.head.insertBefore(
                            u,
                            r.querySelector("head > title")
                          )),
                        Ke(u, a, n),
                        (u[Je] = e),
                        Ve(u),
                        (a = u);
                      break e;
                    case "link":
                      var h = $f("link", "href", r).get(a + (n.href || ""));
                      if (h) {
                        for (var v = 0; v < h.length; v++)
                          if (
                            ((u = h[v]),
                            u.getAttribute("href") ===
                              (n.href == null || n.href === ""
                                ? null
                                : n.href) &&
                              u.getAttribute("rel") ===
                                (n.rel == null ? null : n.rel) &&
                              u.getAttribute("title") ===
                                (n.title == null ? null : n.title) &&
                              u.getAttribute("crossorigin") ===
                                (n.crossOrigin == null ? null : n.crossOrigin))
                          ) {
                            h.splice(v, 1);
                            break t;
                          }
                      }
                      (u = r.createElement(a)),
                        Ke(u, a, n),
                        r.head.appendChild(u);
                      break;
                    case "meta":
                      if (
                        (h = $f("meta", "content", r).get(
                          a + (n.content || "")
                        ))
                      ) {
                        for (v = 0; v < h.length; v++)
                          if (
                            ((u = h[v]),
                            u.getAttribute("content") ===
                              (n.content == null ? null : "" + n.content) &&
                              u.getAttribute("name") ===
                                (n.name == null ? null : n.name) &&
                              u.getAttribute("property") ===
                                (n.property == null ? null : n.property) &&
                              u.getAttribute("http-equiv") ===
                                (n.httpEquiv == null ? null : n.httpEquiv) &&
                              u.getAttribute("charset") ===
                                (n.charSet == null ? null : n.charSet))
                          ) {
                            h.splice(v, 1);
                            break t;
                          }
                      }
                      (u = r.createElement(a)),
                        Ke(u, a, n),
                        r.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  (u[Je] = e), Ve(u), (a = u);
                }
                e.stateNode = a;
              } else eh(r, e.type, e.stateNode);
            else e.stateNode = _f(r, a, e.memoizedProps);
          else
            u !== a
              ? (u === null
                  ? n.stateNode !== null &&
                    ((n = n.stateNode), n.parentNode.removeChild(n))
                  : u.count--,
                a === null
                  ? eh(r, e.type, e.stateNode)
                  : _f(r, a, e.memoizedProps))
              : a === null &&
                e.stateNode !== null &&
                Jr(e, e.memoizedProps, n.memoizedProps);
        }
        break;
      case 27:
        ut(t, e),
          dt(e),
          a & 512 && (ke || n === null || Ot(n, n.return)),
          n !== null && a & 4 && Jr(e, e.memoizedProps, n.memoizedProps);
        break;
      case 5:
        if (
          (ut(t, e),
          dt(e),
          a & 512 && (ke || n === null || Ot(n, n.return)),
          e.flags & 32)
        ) {
          r = e.stateNode;
          try {
            ia(r, "");
          } catch (U) {
            Ce(e, e.return, U);
          }
        }
        a & 4 &&
          e.stateNode != null &&
          ((r = e.memoizedProps), Jr(e, r, n !== null ? n.memoizedProps : r)),
          a & 1024 && (_r = !0);
        break;
      case 6:
        if ((ut(t, e), dt(e), a & 4)) {
          if (e.stateNode === null) throw Error(o(162));
          (a = e.memoizedProps), (n = e.stateNode);
          try {
            n.nodeValue = a;
          } catch (U) {
            Ce(e, e.return, U);
          }
        }
        break;
      case 3:
        if (
          ((Fl = null),
          (r = Et),
          (Et = Jl(t.containerInfo)),
          ut(t, e),
          (Et = r),
          dt(e),
          a & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            Ui(t.containerInfo);
          } catch (U) {
            Ce(e, e.return, U);
          }
        _r && ((_r = !1), sf(e));
        break;
      case 4:
        (a = Et),
          (Et = Jl(e.stateNode.containerInfo)),
          ut(t, e),
          dt(e),
          (Et = a);
        break;
      case 12:
        ut(t, e), dt(e);
        break;
      case 13:
        ut(t, e),
          dt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (n !== null && n.memoizedState !== null) &&
            (lo = Nt()),
          a & 4 &&
            ((a = e.updateQueue),
            a !== null && ((e.updateQueue = null), $r(e, a)));
        break;
      case 22:
        r = e.memoizedState !== null;
        var S = n !== null && n.memoizedState !== null,
          z = Jt,
          G = ke;
        if (
          ((Jt = z || r),
          (ke = G || S),
          ut(t, e),
          (ke = G),
          (Jt = z),
          dt(e),
          a & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = r ? t._visibility & -2 : t._visibility | 1,
              r && (n === null || S || Jt || ke || In(e)),
              n = null,
              t = e;
            ;

          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (n === null) {
                S = n = t;
                try {
                  if (((u = S.stateNode), r))
                    (h = u.style),
                      typeof h.setProperty == "function"
                        ? h.setProperty("display", "none", "important")
                        : (h.display = "none");
                  else {
                    v = S.stateNode;
                    var Q = S.memoizedProps.style,
                      B =
                        Q != null && Q.hasOwnProperty("display")
                          ? Q.display
                          : null;
                    v.style.display =
                      B == null || typeof B == "boolean" ? "" : ("" + B).trim();
                  }
                } catch (U) {
                  Ce(S, S.return, U);
                }
              }
            } else if (t.tag === 6) {
              if (n === null) {
                S = t;
                try {
                  S.stateNode.nodeValue = r ? "" : S.memoizedProps;
                } catch (U) {
                  Ce(S, S.return, U);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              (t.child.return = t), (t = t.child);
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              n === t && (n = null), (t = t.return);
            }
            n === t && (n = null),
              (t.sibling.return = t.return),
              (t = t.sibling);
          }
        a & 4 &&
          ((a = e.updateQueue),
          a !== null &&
            ((n = a.retryQueue),
            n !== null && ((a.retryQueue = null), $r(e, n))));
        break;
      case 19:
        ut(t, e),
          dt(e),
          a & 4 &&
            ((a = e.updateQueue),
            a !== null && ((e.updateQueue = null), $r(e, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        ut(t, e), dt(e);
    }
  }
  function dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Fd(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var r = n.stateNode,
              u = Pr(e);
            kl(e, u, r);
            break;
          case 5:
            var h = n.stateNode;
            n.flags & 32 && (ia(h, ""), (n.flags &= -33));
            var v = Pr(e);
            kl(e, v, h);
            break;
          case 3:
          case 4:
            var S = n.stateNode.containerInfo,
              z = Pr(e);
            Fr(e, z, S);
            break;
          default:
            throw Error(o(161));
        }
      } catch (G) {
        Ce(e, e.return, G);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function sf(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        sf(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling);
      }
  }
  function gn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; ) ef(e, t.alternate, t), (t = t.sibling);
  }
  function In(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          yn(4, t, t.return), In(t);
          break;
        case 1:
          Ot(t, t.return);
          var n = t.stateNode;
          typeof n.componentWillUnmount == "function" && Jd(t, t.return, n),
            In(t);
          break;
        case 27:
          Ci(t.stateNode);
        case 26:
        case 5:
          Ot(t, t.return), In(t);
          break;
        case 22:
          t.memoizedState === null && In(t);
          break;
        case 30:
          In(t);
          break;
        default:
          In(t);
      }
      e = e.sibling;
    }
  }
  function vn(e, t, n) {
    for (n = n && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var a = t.alternate,
        r = e,
        u = t,
        h = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          vn(r, u, n), gi(4, u);
          break;
        case 1:
          if (
            (vn(r, u, n),
            (a = u),
            (r = a.stateNode),
            typeof r.componentDidMount == "function")
          )
            try {
              r.componentDidMount();
            } catch (z) {
              Ce(a, a.return, z);
            }
          if (((a = u), (r = a.updateQueue), r !== null)) {
            var v = a.stateNode;
            try {
              var S = r.shared.hiddenCallbacks;
              if (S !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < S.length; r++)
                  Bu(S[r], v);
            } catch (z) {
              Ce(a, a.return, z);
            }
          }
          n && h & 64 && Kd(u), vi(u, u.return);
          break;
        case 27:
          _d(u);
        case 26:
        case 5:
          vn(r, u, n), n && a === null && h & 4 && Pd(u), vi(u, u.return);
          break;
        case 12:
          vn(r, u, n);
          break;
        case 13:
          vn(r, u, n), n && h & 4 && af(r, u);
          break;
        case 22:
          u.memoizedState === null && vn(r, u, n), vi(u, u.return);
          break;
        case 30:
          break;
        default:
          vn(r, u, n);
      }
      t = t.sibling;
    }
  }
  function eo(e, t) {
    var n = null;
    e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (n = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== n && (e != null && e.refCount++, n != null && ai(n));
  }
  function to(e, t) {
    (e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && ai(e));
  }
  function Dt(e, t, n, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) rf(e, t, n, a), (t = t.sibling);
  }
  function rf(e, t, n, a) {
    var r = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Dt(e, t, n, a), r & 2048 && gi(9, t);
        break;
      case 1:
        Dt(e, t, n, a);
        break;
      case 3:
        Dt(e, t, n, a),
          r & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && ai(e)));
        break;
      case 12:
        if (r & 2048) {
          Dt(e, t, n, a), (e = t.stateNode);
          try {
            var u = t.memoizedProps,
              h = u.id,
              v = u.onPostCommit;
            typeof v == "function" &&
              v(
                h,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0
              );
          } catch (S) {
            Ce(t, t.return, S);
          }
        } else Dt(e, t, n, a);
        break;
      case 13:
        Dt(e, t, n, a);
        break;
      case 23:
        break;
      case 22:
        (u = t.stateNode),
          (h = t.alternate),
          t.memoizedState !== null
            ? u._visibility & 2
              ? Dt(e, t, n, a)
              : xi(e, t)
            : u._visibility & 2
            ? Dt(e, t, n, a)
            : ((u._visibility |= 2),
              wa(e, t, n, a, (t.subtreeFlags & 10256) !== 0)),
          r & 2048 && eo(h, t);
        break;
      case 24:
        Dt(e, t, n, a), r & 2048 && to(t.alternate, t);
        break;
      default:
        Dt(e, t, n, a);
    }
  }
  function wa(e, t, n, a, r) {
    for (r = r && (t.subtreeFlags & 10256) !== 0, t = t.child; t !== null; ) {
      var u = e,
        h = t,
        v = n,
        S = a,
        z = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          wa(u, h, v, S, r), gi(8, h);
          break;
        case 23:
          break;
        case 22:
          var G = h.stateNode;
          h.memoizedState !== null
            ? G._visibility & 2
              ? wa(u, h, v, S, r)
              : xi(u, h)
            : ((G._visibility |= 2), wa(u, h, v, S, r)),
            r && z & 2048 && eo(h.alternate, h);
          break;
        case 24:
          wa(u, h, v, S, r), r && z & 2048 && to(h.alternate, h);
          break;
        default:
          wa(u, h, v, S, r);
      }
      t = t.sibling;
    }
  }
  function xi(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e,
          a = t,
          r = a.flags;
        switch (a.tag) {
          case 22:
            xi(n, a), r & 2048 && eo(a.alternate, a);
            break;
          case 24:
            xi(n, a), r & 2048 && to(a.alternate, a);
            break;
          default:
            xi(n, a);
        }
        t = t.sibling;
      }
  }
  var bi = 8192;
  function ja(e) {
    if (e.subtreeFlags & bi)
      for (e = e.child; e !== null; ) of(e), (e = e.sibling);
  }
  function of(e) {
    switch (e.tag) {
      case 26:
        ja(e),
          e.flags & bi &&
            e.memoizedState !== null &&
            Oy(Et, e.memoizedState, e.memoizedProps);
        break;
      case 5:
        ja(e);
        break;
      case 3:
      case 4:
        var t = Et;
        (Et = Jl(e.stateNode.containerInfo)), ja(e), (Et = t);
        break;
      case 22:
        e.memoizedState === null &&
          ((t = e.alternate),
          t !== null && t.memoizedState !== null
            ? ((t = bi), (bi = 16777216), ja(e), (bi = t))
            : ja(e));
        break;
      default:
        ja(e);
    }
  }
  function cf(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do (t = e.sibling), (e.sibling = null), (e = t);
      while (e !== null);
    }
  }
  function Ai(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          (Xe = a), df(a, e);
        }
      cf(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) uf(e), (e = e.sibling);
  }
  function uf(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ai(e), e.flags & 2048 && yn(9, e, e.return);
        break;
      case 3:
        Ai(e);
        break;
      case 12:
        Ai(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), Ll(e))
          : Ai(e);
        break;
      default:
        Ai(e);
    }
  }
  function Ll(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          (Xe = a), df(a, e);
        }
      cf(e);
    }
    for (e = e.child; e !== null; ) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          yn(8, t, t.return), Ll(t);
          break;
        case 22:
          (n = t.stateNode),
            n._visibility & 2 && ((n._visibility &= -3), Ll(t));
          break;
        default:
          Ll(t);
      }
      e = e.sibling;
    }
  }
  function df(e, t) {
    for (; Xe !== null; ) {
      var n = Xe;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          yn(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          ai(n.memoizedState.cache);
      }
      if (((a = n.child), a !== null)) (a.return = n), (Xe = a);
      else
        e: for (n = e; Xe !== null; ) {
          a = Xe;
          var r = a.sibling,
            u = a.return;
          if ((tf(a), a === n)) {
            Xe = null;
            break e;
          }
          if (r !== null) {
            (r.return = u), (Xe = r);
            break e;
          }
          Xe = u;
        }
    }
  }
  var Zm = {
      getCacheForType: function (e) {
        var t = Pe(Ye),
          n = t.data.get(e);
        return n === void 0 && ((n = e()), t.data.set(e, n)), n;
      },
    },
    Km = typeof WeakMap == "function" ? WeakMap : Map,
    Se = 0,
    Ne = null,
    ye = null,
    ve = 0,
    we = 0,
    ft = null,
    xn = !1,
    Ta = !1,
    no = !1,
    Ft = 0,
    Be = 0,
    bn = 0,
    Zn = 0,
    ao = 0,
    wt = 0,
    Ea = 0,
    Si = null,
    it = null,
    io = !1,
    lo = 0,
    Hl = 1 / 0,
    Yl = null,
    An = null,
    Ze = 0,
    Sn = null,
    Ca = null,
    Na = 0,
    so = 0,
    ro = null,
    ff = null,
    wi = 0,
    oo = null;
  function ht() {
    if ((Se & 2) !== 0 && ve !== 0) return ve & -ve;
    if (O.T !== null) {
      var e = ma;
      return e !== 0 ? e : yo();
    }
    return Cc();
  }
  function hf() {
    wt === 0 && (wt = (ve & 536870912) === 0 || Ae ? wc() : 536870912);
    var e = St.current;
    return e !== null && (e.flags |= 32), wt;
  }
  function pt(e, t, n) {
    ((e === Ne && (we === 2 || we === 9)) || e.cancelPendingCommit !== null) &&
      (Ra(e, 0), wn(e, ve, wt, !1)),
      qa(e, n),
      ((Se & 2) === 0 || e !== Ne) &&
        (e === Ne &&
          ((Se & 2) === 0 && (Zn |= n), Be === 4 && wn(e, ve, wt, !1)),
        zt(e));
  }
  function pf(e, t, n) {
    if ((Se & 6) !== 0) throw Error(o(327));
    var a = (!n && (t & 124) === 0 && (t & e.expiredLanes) === 0) || Ga(e, t),
      r = a ? Fm(e, t) : fo(e, t, !0),
      u = a;
    do {
      if (r === 0) {
        Ta && !a && wn(e, t, 0, !1);
        break;
      } else {
        if (((n = e.current.alternate), u && !Jm(n))) {
          (r = fo(e, t, !1)), (u = !1);
          continue;
        }
        if (r === 2) {
          if (((u = t), e.errorRecoveryDisabledLanes & u)) var h = 0;
          else
            (h = e.pendingLanes & -536870913),
              (h = h !== 0 ? h : h & 536870912 ? 536870912 : 0);
          if (h !== 0) {
            t = h;
            e: {
              var v = e;
              r = Si;
              var S = v.current.memoizedState.isDehydrated;
              if ((S && (Ra(v, h).flags |= 256), (h = fo(v, h, !1)), h !== 2)) {
                if (no && !S) {
                  (v.errorRecoveryDisabledLanes |= u), (Zn |= u), (r = 4);
                  break e;
                }
                (u = it),
                  (it = r),
                  u !== null && (it === null ? (it = u) : it.push.apply(it, u));
              }
              r = h;
            }
            if (((u = !1), r !== 2)) continue;
          }
        }
        if (r === 1) {
          Ra(e, 0), wn(e, t, 0, !0);
          break;
        }
        e: {
          switch (((a = e), (u = r), u)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              wn(a, t, wt, !xn);
              break e;
            case 2:
              it = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && ((r = lo + 300 - Nt()), 10 < r)) {
            if ((wn(a, t, wt, !xn), Pi(a, 0, !0) !== 0)) break e;
            a.timeoutHandle = Qf(
              mf.bind(null, a, n, it, Yl, io, t, wt, Zn, Ea, xn, u, 2, -0, 0),
              r
            );
            break e;
          }
          mf(a, n, it, Yl, io, t, wt, Zn, Ea, xn, u, 0, -0, 0);
        }
      }
      break;
    } while (!0);
    zt(e);
  }
  function mf(e, t, n, a, r, u, h, v, S, z, G, Q, B, U) {
    if (
      ((e.timeoutHandle = -1),
      (Q = t.subtreeFlags),
      (Q & 8192 || (Q & 16785408) === 16785408) &&
        ((Mi = { stylesheets: null, count: 0, unsuspend: My }),
        of(t),
        (Q = Dy()),
        Q !== null))
    ) {
      (e.cancelPendingCommit = Q(
        Sf.bind(null, e, t, u, n, a, r, h, v, S, G, 1, B, U)
      )),
        wn(e, u, h, !z);
      return;
    }
    Sf(e, t, u, n, a, r, h, v, S);
  }
  function Jm(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if (
        (n === 0 || n === 11 || n === 15) &&
        t.flags & 16384 &&
        ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
      )
        for (var a = 0; a < n.length; a++) {
          var r = n[a],
            u = r.getSnapshot;
          r = r.value;
          try {
            if (!ot(u(), r)) return !1;
          } catch {
            return !1;
          }
        }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        (n.return = t), (t = n);
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    }
    return !0;
  }
  function wn(e, t, n, a) {
    (t &= ~ao),
      (t &= ~Zn),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      a && (e.warmLanes |= t),
      (a = e.expirationTimes);
    for (var r = t; 0 < r; ) {
      var u = 31 - rt(r),
        h = 1 << u;
      (a[u] = -1), (r &= ~h);
    }
    n !== 0 && Tc(e, n, t);
  }
  function Gl() {
    return (Se & 6) === 0 ? (ji(0), !1) : !0;
  }
  function co() {
    if (ye !== null) {
      if (we === 0) var e = ye.return;
      else (e = ye), (Qt = qn = null), Er(e), (Aa = null), (pi = 0), (e = ye);
      for (; e !== null; ) Zd(e.alternate, e), (e = e.return);
      ye = null;
    }
  }
  function Ra(e, t) {
    var n = e.timeoutHandle;
    n !== -1 && ((e.timeoutHandle = -1), hy(n)),
      (n = e.cancelPendingCommit),
      n !== null && ((e.cancelPendingCommit = null), n()),
      co(),
      (Ne = e),
      (ye = n = Gt(e.current, null)),
      (ve = t),
      (we = 0),
      (ft = null),
      (xn = !1),
      (Ta = Ga(e, t)),
      (no = !1),
      (Ea = wt = ao = Zn = bn = Be = 0),
      (it = Si = null),
      (io = !1),
      (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var r = 31 - rt(a),
          u = 1 << r;
        (t |= e[r]), (a &= ~u);
      }
    return (Ft = t), ol(), n;
  }
  function yf(e, t) {
    (he = null),
      (O.H = Cl),
      t === li || t === gl
        ? ((t = Du()), (we = 3))
        : t === Ru
        ? ((t = Du()), (we = 4))
        : (we =
            t === zd
              ? 8
              : t !== null &&
                typeof t == "object" &&
                typeof t.then == "function"
              ? 6
              : 1),
      (ft = t),
      ye === null && ((Be = 1), Dl(e, vt(t, e.current)));
  }
  function gf() {
    var e = O.H;
    return (O.H = Cl), e === null ? Cl : e;
  }
  function vf() {
    var e = O.A;
    return (O.A = Zm), e;
  }
  function uo() {
    (Be = 4),
      xn || ((ve & 4194048) !== ve && St.current !== null) || (Ta = !0),
      ((bn & 134217727) === 0 && (Zn & 134217727) === 0) ||
        Ne === null ||
        wn(Ne, ve, wt, !1);
  }
  function fo(e, t, n) {
    var a = Se;
    Se |= 2;
    var r = gf(),
      u = vf();
    (Ne !== e || ve !== t) && ((Yl = null), Ra(e, t)), (t = !1);
    var h = Be;
    e: do
      try {
        if (we !== 0 && ye !== null) {
          var v = ye,
            S = ft;
          switch (we) {
            case 8:
              co(), (h = 6);
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              St.current === null && (t = !0);
              var z = we;
              if (((we = 0), (ft = null), Ma(e, v, S, z), n && Ta)) {
                h = 0;
                break e;
              }
              break;
            default:
              (z = we), (we = 0), (ft = null), Ma(e, v, S, z);
          }
        }
        Pm(), (h = Be);
        break;
      } catch (G) {
        yf(e, G);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Qt = qn = null),
      (Se = a),
      (O.H = r),
      (O.A = u),
      ye === null && ((Ne = null), (ve = 0), ol()),
      h
    );
  }
  function Pm() {
    for (; ye !== null; ) xf(ye);
  }
  function Fm(e, t) {
    var n = Se;
    Se |= 2;
    var a = gf(),
      r = vf();
    Ne !== e || ve !== t
      ? ((Yl = null), (Hl = Nt() + 500), Ra(e, t))
      : (Ta = Ga(e, t));
    e: do
      try {
        if (we !== 0 && ye !== null) {
          t = ye;
          var u = ft;
          t: switch (we) {
            case 1:
              (we = 0), (ft = null), Ma(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Mu(u)) {
                (we = 0), (ft = null), bf(t);
                break;
              }
              (t = function () {
                (we !== 2 && we !== 9) || Ne !== e || (we = 7), zt(e);
              }),
                u.then(t, t);
              break e;
            case 3:
              we = 7;
              break e;
            case 4:
              we = 5;
              break e;
            case 7:
              Mu(u)
                ? ((we = 0), (ft = null), bf(t))
                : ((we = 0), (ft = null), Ma(e, t, u, 7));
              break;
            case 5:
              var h = null;
              switch (ye.tag) {
                case 26:
                  h = ye.memoizedState;
                case 5:
                case 27:
                  var v = ye;
                  if (!h || th(h)) {
                    (we = 0), (ft = null);
                    var S = v.sibling;
                    if (S !== null) ye = S;
                    else {
                      var z = v.return;
                      z !== null ? ((ye = z), ql(z)) : (ye = null);
                    }
                    break t;
                  }
              }
              (we = 0), (ft = null), Ma(e, t, u, 5);
              break;
            case 6:
              (we = 0), (ft = null), Ma(e, t, u, 6);
              break;
            case 8:
              co(), (Be = 6);
              break e;
            default:
              throw Error(o(462));
          }
        }
        _m();
        break;
      } catch (G) {
        yf(e, G);
      }
    while (!0);
    return (
      (Qt = qn = null),
      (O.H = a),
      (O.A = r),
      (Se = n),
      ye !== null ? 0 : ((Ne = null), (ve = 0), ol(), Be)
    );
  }
  function _m() {
    for (; ye !== null && !bp(); ) xf(ye);
  }
  function xf(e) {
    var t = Wd(e.alternate, e, Ft);
    (e.memoizedProps = e.pendingProps), t === null ? ql(e) : (ye = t);
  }
  function bf(e) {
    var t = e,
      n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Yd(n, t, t.pendingProps, t.type, void 0, ve);
        break;
      case 11:
        t = Yd(n, t, t.pendingProps, t.type.render, t.ref, ve);
        break;
      case 5:
        Er(t);
      default:
        Zd(n, t), (t = ye = bu(t, Ft)), (t = Wd(n, t, Ft));
    }
    (e.memoizedProps = e.pendingProps), t === null ? ql(e) : (ye = t);
  }
  function Ma(e, t, n, a) {
    (Qt = qn = null), Er(t), (Aa = null), (pi = 0);
    var r = t.return;
    try {
      if (qm(e, r, t, n, ve)) {
        (Be = 1), Dl(e, vt(n, e.current)), (ye = null);
        return;
      }
    } catch (u) {
      if (r !== null) throw ((ye = r), u);
      (Be = 1), Dl(e, vt(n, e.current)), (ye = null);
      return;
    }
    t.flags & 32768
      ? (Ae || a === 1
          ? (e = !0)
          : Ta || (ve & 536870912) !== 0
          ? (e = !1)
          : ((xn = e = !0),
            (a === 2 || a === 9 || a === 3 || a === 6) &&
              ((a = St.current),
              a !== null && a.tag === 13 && (a.flags |= 16384))),
        Af(t, e))
      : ql(t);
  }
  function ql(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Af(t, xn);
        return;
      }
      e = t.return;
      var n = Qm(t.alternate, t, Ft);
      if (n !== null) {
        ye = n;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        ye = t;
        return;
      }
      ye = t = e;
    } while (t !== null);
    Be === 0 && (Be = 5);
  }
  function Af(e, t) {
    do {
      var n = Xm(e.alternate, e);
      if (n !== null) {
        (n.flags &= 32767), (ye = n);
        return;
      }
      if (
        ((n = e.return),
        n !== null &&
          ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        ye = e;
        return;
      }
      ye = e = n;
    } while (e !== null);
    (Be = 6), (ye = null);
  }
  function Sf(e, t, n, a, r, u, h, v, S) {
    e.cancelPendingCommit = null;
    do Vl();
    while (Ze !== 0);
    if ((Se & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (
        ((u = t.lanes | t.childLanes),
        (u |= tr),
        Mp(e, n, u, h, v, S),
        e === Ne && ((ye = Ne = null), (ve = 0)),
        (Ca = t),
        (Sn = e),
        (Na = n),
        (so = u),
        (ro = r),
        (ff = a),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            ny(Zi, function () {
              return Cf(), null;
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (a = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || a)
      ) {
        (a = O.T), (O.T = null), (r = K.p), (K.p = 2), (h = Se), (Se |= 4);
        try {
          Wm(e, t, n);
        } finally {
          (Se = h), (K.p = r), (O.T = a);
        }
      }
      (Ze = 1), wf(), jf(), Tf();
    }
  }
  function wf() {
    if (Ze === 1) {
      Ze = 0;
      var e = Sn,
        t = Ca,
        n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        (n = O.T), (O.T = null);
        var a = K.p;
        K.p = 2;
        var r = Se;
        Se |= 4;
        try {
          lf(t, e);
          var u = jo,
            h = uu(e.containerInfo),
            v = u.focusedElem,
            S = u.selectionRange;
          if (
            h !== v &&
            v &&
            v.ownerDocument &&
            cu(v.ownerDocument.documentElement, v)
          ) {
            if (S !== null && Ps(v)) {
              var z = S.start,
                G = S.end;
              if ((G === void 0 && (G = z), "selectionStart" in v))
                (v.selectionStart = z),
                  (v.selectionEnd = Math.min(G, v.value.length));
              else {
                var Q = v.ownerDocument || document,
                  B = (Q && Q.defaultView) || window;
                if (B.getSelection) {
                  var U = B.getSelection(),
                    ce = v.textContent.length,
                    re = Math.min(S.start, ce),
                    Ee = S.end === void 0 ? re : Math.min(S.end, ce);
                  !U.extend && re > Ee && ((h = Ee), (Ee = re), (re = h));
                  var M = ou(v, re),
                    N = ou(v, Ee);
                  if (
                    M &&
                    N &&
                    (U.rangeCount !== 1 ||
                      U.anchorNode !== M.node ||
                      U.anchorOffset !== M.offset ||
                      U.focusNode !== N.node ||
                      U.focusOffset !== N.offset)
                  ) {
                    var D = Q.createRange();
                    D.setStart(M.node, M.offset),
                      U.removeAllRanges(),
                      re > Ee
                        ? (U.addRange(D), U.extend(N.node, N.offset))
                        : (D.setEnd(N.node, N.offset), U.addRange(D));
                  }
                }
              }
            }
            for (Q = [], U = v; (U = U.parentNode); )
              U.nodeType === 1 &&
                Q.push({ element: U, left: U.scrollLeft, top: U.scrollTop });
            for (
              typeof v.focus == "function" && v.focus(), v = 0;
              v < Q.length;
              v++
            ) {
              var V = Q[v];
              (V.element.scrollLeft = V.left), (V.element.scrollTop = V.top);
            }
          }
          (es = !!wo), (jo = wo = null);
        } finally {
          (Se = r), (K.p = a), (O.T = n);
        }
      }
      (e.current = t), (Ze = 2);
    }
  }
  function jf() {
    if (Ze === 2) {
      Ze = 0;
      var e = Sn,
        t = Ca,
        n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        (n = O.T), (O.T = null);
        var a = K.p;
        K.p = 2;
        var r = Se;
        Se |= 4;
        try {
          ef(e, t.alternate, t);
        } finally {
          (Se = r), (K.p = a), (O.T = n);
        }
      }
      Ze = 3;
    }
  }
  function Tf() {
    if (Ze === 4 || Ze === 3) {
      (Ze = 0), Ap();
      var e = Sn,
        t = Ca,
        n = Na,
        a = ff;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (Ze = 5)
        : ((Ze = 0), (Ca = Sn = null), Ef(e, e.pendingLanes));
      var r = e.pendingLanes;
      if (
        (r === 0 && (An = null),
        Rs(n),
        (t = t.stateNode),
        st && typeof st.onCommitFiberRoot == "function")
      )
        try {
          st.onCommitFiberRoot(Ya, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        (t = O.T), (r = K.p), (K.p = 2), (O.T = null);
        try {
          for (var u = e.onRecoverableError, h = 0; h < a.length; h++) {
            var v = a[h];
            u(v.value, { componentStack: v.stack });
          }
        } finally {
          (O.T = t), (K.p = r);
        }
      }
      (Na & 3) !== 0 && Vl(),
        zt(e),
        (r = e.pendingLanes),
        (n & 4194090) !== 0 && (r & 42) !== 0
          ? e === oo
            ? wi++
            : ((wi = 0), (oo = e))
          : (wi = 0),
        ji(0);
    }
  }
  function Ef(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), ai(t)));
  }
  function Vl(e) {
    return wf(), jf(), Tf(), Cf();
  }
  function Cf() {
    if (Ze !== 5) return !1;
    var e = Sn,
      t = so;
    so = 0;
    var n = Rs(Na),
      a = O.T,
      r = K.p;
    try {
      (K.p = 32 > n ? 32 : n), (O.T = null), (n = ro), (ro = null);
      var u = Sn,
        h = Na;
      if (((Ze = 0), (Ca = Sn = null), (Na = 0), (Se & 6) !== 0))
        throw Error(o(331));
      var v = Se;
      if (
        ((Se |= 4),
        uf(u.current),
        rf(u, u.current, h, n),
        (Se = v),
        ji(0, !1),
        st && typeof st.onPostCommitFiberRoot == "function")
      )
        try {
          st.onPostCommitFiberRoot(Ya, u);
        } catch {}
      return !0;
    } finally {
      (K.p = r), (O.T = a), Ef(e, t);
    }
  }
  function Nf(e, t, n) {
    (t = vt(n, t)),
      (t = Gr(e.stateNode, t, 2)),
      (e = fn(e, t, 2)),
      e !== null && (qa(e, 2), zt(e));
  }
  function Ce(e, t, n) {
    if (e.tag === 3) Nf(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Nf(t, e, n);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (An === null || !An.has(a)))
          ) {
            (e = vt(n, e)),
              (n = Od(2)),
              (a = fn(t, n, 2)),
              a !== null && (Dd(n, a, t, e), qa(a, 2), zt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function ho(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Km();
      var r = new Set();
      a.set(t, r);
    } else (r = a.get(t)), r === void 0 && ((r = new Set()), a.set(t, r));
    r.has(n) ||
      ((no = !0), r.add(n), (e = $m.bind(null, e, t, n)), t.then(e, e));
  }
  function $m(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t),
      (e.pingedLanes |= e.suspendedLanes & n),
      (e.warmLanes &= ~n),
      Ne === e &&
        (ve & n) === n &&
        (Be === 4 || (Be === 3 && (ve & 62914560) === ve && 300 > Nt() - lo)
          ? (Se & 2) === 0 && Ra(e, 0)
          : (ao |= n),
        Ea === ve && (Ea = 0)),
      zt(e);
  }
  function Rf(e, t) {
    t === 0 && (t = jc()), (e = da(e, t)), e !== null && (qa(e, t), zt(e));
  }
  function ey(e) {
    var t = e.memoizedState,
      n = 0;
    t !== null && (n = t.retryLane), Rf(e, n);
  }
  function ty(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var a = e.stateNode,
          r = e.memoizedState;
        r !== null && (n = r.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), Rf(e, n);
  }
  function ny(e, t) {
    return Ts(e, t);
  }
  var Ql = null,
    Oa = null,
    po = !1,
    Xl = !1,
    mo = !1,
    Kn = 0;
  function zt(e) {
    e !== Oa &&
      e.next === null &&
      (Oa === null ? (Ql = Oa = e) : (Oa = Oa.next = e)),
      (Xl = !0),
      po || ((po = !0), iy());
  }
  function ji(e, t) {
    if (!mo && Xl) {
      mo = !0;
      do
        for (var n = !1, a = Ql; a !== null; ) {
          if (e !== 0) {
            var r = a.pendingLanes;
            if (r === 0) var u = 0;
            else {
              var h = a.suspendedLanes,
                v = a.pingedLanes;
              (u = (1 << (31 - rt(42 | e) + 1)) - 1),
                (u &= r & ~(h & ~v)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0);
            }
            u !== 0 && ((n = !0), zf(a, u));
          } else
            (u = ve),
              (u = Pi(
                a,
                a === Ne ? u : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1
              )),
              (u & 3) === 0 || Ga(a, u) || ((n = !0), zf(a, u));
          a = a.next;
        }
      while (n);
      mo = !1;
    }
  }
  function ay() {
    Mf();
  }
  function Mf() {
    Xl = po = !1;
    var e = 0;
    Kn !== 0 && (fy() && (e = Kn), (Kn = 0));
    for (var t = Nt(), n = null, a = Ql; a !== null; ) {
      var r = a.next,
        u = Of(a, t);
      u === 0
        ? ((a.next = null),
          n === null ? (Ql = r) : (n.next = r),
          r === null && (Oa = n))
        : ((n = a), (e !== 0 || (u & 3) !== 0) && (Xl = !0)),
        (a = r);
    }
    ji(e);
  }
  function Of(e, t) {
    for (
      var n = e.suspendedLanes,
        a = e.pingedLanes,
        r = e.expirationTimes,
        u = e.pendingLanes & -62914561;
      0 < u;

    ) {
      var h = 31 - rt(u),
        v = 1 << h,
        S = r[h];
      S === -1
        ? ((v & n) === 0 || (v & a) !== 0) && (r[h] = Rp(v, t))
        : S <= t && (e.expiredLanes |= v),
        (u &= ~v);
    }
    if (
      ((t = Ne),
      (n = ve),
      (n = Pi(
        e,
        e === t ? n : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      (a = e.callbackNode),
      n === 0 ||
        (e === t && (we === 2 || we === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && Es(a),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((n & 3) === 0 || Ga(e, n)) {
      if (((t = n & -n), t === e.callbackPriority)) return t;
      switch ((a !== null && Es(a), Rs(n))) {
        case 2:
        case 8:
          n = Ac;
          break;
        case 32:
          n = Zi;
          break;
        case 268435456:
          n = Sc;
          break;
        default:
          n = Zi;
      }
      return (
        (a = Df.bind(null, e)),
        (n = Ts(n, a)),
        (e.callbackPriority = t),
        (e.callbackNode = n),
        t
      );
    }
    return (
      a !== null && a !== null && Es(a),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function Df(e, t) {
    if (Ze !== 0 && Ze !== 5)
      return (e.callbackNode = null), (e.callbackPriority = 0), null;
    var n = e.callbackNode;
    if (Vl() && e.callbackNode !== n) return null;
    var a = ve;
    return (
      (a = Pi(
        e,
        e === Ne ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      a === 0
        ? null
        : (pf(e, a, t),
          Of(e, Nt()),
          e.callbackNode != null && e.callbackNode === n
            ? Df.bind(null, e)
            : null)
    );
  }
  function zf(e, t) {
    if (Vl()) return null;
    pf(e, t, !0);
  }
  function iy() {
    py(function () {
      (Se & 6) !== 0 ? Ts(bc, ay) : Mf();
    });
  }
  function yo() {
    return Kn === 0 && (Kn = wc()), Kn;
  }
  function Bf(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
      ? e
      : tl("" + e);
  }
  function Uf(e, t) {
    var n = t.ownerDocument.createElement("input");
    return (
      (n.name = t.name),
      (n.value = t.value),
      e.id && n.setAttribute("form", e.id),
      t.parentNode.insertBefore(n, t),
      (e = new FormData(e)),
      n.parentNode.removeChild(n),
      e
    );
  }
  function ly(e, t, n, a, r) {
    if (t === "submit" && n && n.stateNode === r) {
      var u = Bf((r[et] || null).action),
        h = a.submitter;
      h &&
        ((t = (t = h[et] || null)
          ? Bf(t.formAction)
          : h.getAttribute("formAction")),
        t !== null && ((u = t), (h = null)));
      var v = new ll("action", "action", null, a, r);
      e.push({
        event: v,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (Kn !== 0) {
                  var S = h ? Uf(r, h) : new FormData(r);
                  Ur(
                    n,
                    { pending: !0, data: S, method: r.method, action: u },
                    null,
                    S
                  );
                }
              } else
                typeof u == "function" &&
                  (v.preventDefault(),
                  (S = h ? Uf(r, h) : new FormData(r)),
                  Ur(
                    n,
                    { pending: !0, data: S, method: r.method, action: u },
                    u,
                    S
                  ));
            },
            currentTarget: r,
          },
        ],
      });
    }
  }
  for (var go = 0; go < er.length; go++) {
    var vo = er[go],
      sy = vo.toLowerCase(),
      ry = vo[0].toUpperCase() + vo.slice(1);
    Tt(sy, "on" + ry);
  }
  Tt(hu, "onAnimationEnd"),
    Tt(pu, "onAnimationIteration"),
    Tt(mu, "onAnimationStart"),
    Tt("dblclick", "onDoubleClick"),
    Tt("focusin", "onFocus"),
    Tt("focusout", "onBlur"),
    Tt(jm, "onTransitionRun"),
    Tt(Tm, "onTransitionStart"),
    Tt(Em, "onTransitionCancel"),
    Tt(yu, "onTransitionEnd"),
    ta("onMouseEnter", ["mouseout", "mouseover"]),
    ta("onMouseLeave", ["mouseout", "mouseover"]),
    ta("onPointerEnter", ["pointerout", "pointerover"]),
    ta("onPointerLeave", ["pointerout", "pointerover"]),
    Dn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    Dn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    Dn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Dn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    Dn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    Dn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var Ti =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    oy = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Ti)
    );
  function kf(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n],
        r = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var h = a.length - 1; 0 <= h; h--) {
            var v = a[h],
              S = v.instance,
              z = v.currentTarget;
            if (((v = v.listener), S !== u && r.isPropagationStopped()))
              break e;
            (u = v), (r.currentTarget = z);
            try {
              u(r);
            } catch (G) {
              Ol(G);
            }
            (r.currentTarget = null), (u = S);
          }
        else
          for (h = 0; h < a.length; h++) {
            if (
              ((v = a[h]),
              (S = v.instance),
              (z = v.currentTarget),
              (v = v.listener),
              S !== u && r.isPropagationStopped())
            )
              break e;
            (u = v), (r.currentTarget = z);
            try {
              u(r);
            } catch (G) {
              Ol(G);
            }
            (r.currentTarget = null), (u = S);
          }
      }
    }
  }
  function ge(e, t) {
    var n = t[Ms];
    n === void 0 && (n = t[Ms] = new Set());
    var a = e + "__bubble";
    n.has(a) || (Lf(t, e, 2, !1), n.add(a));
  }
  function xo(e, t, n) {
    var a = 0;
    t && (a |= 4), Lf(n, e, a, t);
  }
  var Wl = "_reactListening" + Math.random().toString(36).slice(2);
  function bo(e) {
    if (!e[Wl]) {
      (e[Wl] = !0),
        Rc.forEach(function (n) {
          n !== "selectionchange" && (oy.has(n) || xo(n, !1, e), xo(n, !0, e));
        });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Wl] || ((t[Wl] = !0), xo("selectionchange", !1, t));
    }
  }
  function Lf(e, t, n, a) {
    switch (rh(t)) {
      case 2:
        var r = Uy;
        break;
      case 8:
        r = ky;
        break;
      default:
        r = Bo;
    }
    (n = r.bind(null, t, n, e)),
      (r = void 0),
      !qs ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (r = !0),
      a
        ? r !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: r })
          : e.addEventListener(t, n, !0)
        : r !== void 0
        ? e.addEventListener(t, n, { passive: r })
        : e.addEventListener(t, n, !1);
  }
  function Ao(e, t, n, a, r) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (;;) {
        if (a === null) return;
        var h = a.tag;
        if (h === 3 || h === 4) {
          var v = a.stateNode.containerInfo;
          if (v === r) break;
          if (h === 4)
            for (h = a.return; h !== null; ) {
              var S = h.tag;
              if ((S === 3 || S === 4) && h.stateNode.containerInfo === r)
                return;
              h = h.return;
            }
          for (; v !== null; ) {
            if (((h = _n(v)), h === null)) return;
            if (((S = h.tag), S === 5 || S === 6 || S === 26 || S === 27)) {
              a = u = h;
              continue e;
            }
            v = v.parentNode;
          }
        }
        a = a.return;
      }
    Qc(function () {
      var z = u,
        G = Ys(n),
        Q = [];
      e: {
        var B = gu.get(e);
        if (B !== void 0) {
          var U = ll,
            ce = e;
          switch (e) {
            case "keypress":
              if (al(n) === 0) break e;
            case "keydown":
            case "keyup":
              U = nm;
              break;
            case "focusin":
              (ce = "focus"), (U = Ws);
              break;
            case "focusout":
              (ce = "blur"), (U = Ws);
              break;
            case "beforeblur":
            case "afterblur":
              U = Ws;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              U = Ic;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = Xp;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = lm;
              break;
            case hu:
            case pu:
            case mu:
              U = Zp;
              break;
            case yu:
              U = rm;
              break;
            case "scroll":
            case "scrollend":
              U = Vp;
              break;
            case "wheel":
              U = cm;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = Jp;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = Kc;
              break;
            case "toggle":
            case "beforetoggle":
              U = dm;
          }
          var re = (t & 4) !== 0,
            Ee = !re && (e === "scroll" || e === "scrollend"),
            M = re ? (B !== null ? B + "Capture" : null) : B;
          re = [];
          for (var N = z, D; N !== null; ) {
            var V = N;
            if (
              ((D = V.stateNode),
              (V = V.tag),
              (V !== 5 && V !== 26 && V !== 27) ||
                D === null ||
                M === null ||
                ((V = Xa(N, M)), V != null && re.push(Ei(N, V, D))),
              Ee)
            )
              break;
            N = N.return;
          }
          0 < re.length &&
            ((B = new U(B, ce, null, n, G)),
            Q.push({ event: B, listeners: re }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((B = e === "mouseover" || e === "pointerover"),
            (U = e === "mouseout" || e === "pointerout"),
            B &&
              n !== Hs &&
              (ce = n.relatedTarget || n.fromElement) &&
              (_n(ce) || ce[Fn]))
          )
            break e;
          if (
            (U || B) &&
            ((B =
              G.window === G
                ? G
                : (B = G.ownerDocument)
                ? B.defaultView || B.parentWindow
                : window),
            U
              ? ((ce = n.relatedTarget || n.toElement),
                (U = z),
                (ce = ce ? _n(ce) : null),
                ce !== null &&
                  ((Ee = f(ce)),
                  (re = ce.tag),
                  ce !== Ee || (re !== 5 && re !== 27 && re !== 6)) &&
                  (ce = null))
              : ((U = null), (ce = z)),
            U !== ce)
          ) {
            if (
              ((re = Ic),
              (V = "onMouseLeave"),
              (M = "onMouseEnter"),
              (N = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((re = Kc),
                (V = "onPointerLeave"),
                (M = "onPointerEnter"),
                (N = "pointer")),
              (Ee = U == null ? B : Qa(U)),
              (D = ce == null ? B : Qa(ce)),
              (B = new re(V, N + "leave", U, n, G)),
              (B.target = Ee),
              (B.relatedTarget = D),
              (V = null),
              _n(G) === z &&
                ((re = new re(M, N + "enter", ce, n, G)),
                (re.target = D),
                (re.relatedTarget = Ee),
                (V = re)),
              (Ee = V),
              U && ce)
            )
              t: {
                for (re = U, M = ce, N = 0, D = re; D; D = Da(D)) N++;
                for (D = 0, V = M; V; V = Da(V)) D++;
                for (; 0 < N - D; ) (re = Da(re)), N--;
                for (; 0 < D - N; ) (M = Da(M)), D--;
                for (; N--; ) {
                  if (re === M || (M !== null && re === M.alternate)) break t;
                  (re = Da(re)), (M = Da(M));
                }
                re = null;
              }
            else re = null;
            U !== null && Hf(Q, B, U, re, !1),
              ce !== null && Ee !== null && Hf(Q, Ee, ce, re, !0);
          }
        }
        e: {
          if (
            ((B = z ? Qa(z) : window),
            (U = B.nodeName && B.nodeName.toLowerCase()),
            U === "select" || (U === "input" && B.type === "file"))
          )
            var ne = nu;
          else if (eu(B))
            if (au) ne = Am;
            else {
              ne = xm;
              var me = vm;
            }
          else
            (U = B.nodeName),
              !U ||
              U.toLowerCase() !== "input" ||
              (B.type !== "checkbox" && B.type !== "radio")
                ? z && Ls(z.elementType) && (ne = nu)
                : (ne = bm);
          if (ne && (ne = ne(e, z))) {
            tu(Q, ne, n, G);
            break e;
          }
          me && me(e, B, z),
            e === "focusout" &&
              z &&
              B.type === "number" &&
              z.memoizedProps.value != null &&
              ks(B, "number", B.value);
        }
        switch (((me = z ? Qa(z) : window), e)) {
          case "focusin":
            (eu(me) || me.contentEditable === "true") &&
              ((oa = me), (Fs = z), (_a = null));
            break;
          case "focusout":
            _a = Fs = oa = null;
            break;
          case "mousedown":
            _s = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (_s = !1), du(Q, n, G);
            break;
          case "selectionchange":
            if (wm) break;
          case "keydown":
          case "keyup":
            du(Q, n, G);
        }
        var ie;
        if (Zs)
          e: {
            switch (e) {
              case "compositionstart":
                var oe = "onCompositionStart";
                break e;
              case "compositionend":
                oe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                oe = "onCompositionUpdate";
                break e;
            }
            oe = void 0;
          }
        else
          ra
            ? _c(e, n) && (oe = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (oe = "onCompositionStart");
        oe &&
          (Jc &&
            n.locale !== "ko" &&
            (ra || oe !== "onCompositionStart"
              ? oe === "onCompositionEnd" && ra && (ie = Xc())
              : ((on = G),
                (Vs = "value" in on ? on.value : on.textContent),
                (ra = !0))),
          (me = Il(z, oe)),
          0 < me.length &&
            ((oe = new Zc(oe, e, null, n, G)),
            Q.push({ event: oe, listeners: me }),
            ie
              ? (oe.data = ie)
              : ((ie = $c(n)), ie !== null && (oe.data = ie)))),
          (ie = hm ? pm(e, n) : mm(e, n)) &&
            ((oe = Il(z, "onBeforeInput")),
            0 < oe.length &&
              ((me = new Zc("onBeforeInput", "beforeinput", null, n, G)),
              Q.push({ event: me, listeners: oe }),
              (me.data = ie))),
          ly(Q, e, z, n, G);
      }
      kf(Q, t);
    });
  }
  function Ei(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Il(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var r = e,
        u = r.stateNode;
      if (
        ((r = r.tag),
        (r !== 5 && r !== 26 && r !== 27) ||
          u === null ||
          ((r = Xa(e, n)),
          r != null && a.unshift(Ei(e, r, u)),
          (r = Xa(e, t)),
          r != null && a.push(Ei(e, r, u))),
        e.tag === 3)
      )
        return a;
      e = e.return;
    }
    return [];
  }
  function Da(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Hf(e, t, n, a, r) {
    for (var u = t._reactName, h = []; n !== null && n !== a; ) {
      var v = n,
        S = v.alternate,
        z = v.stateNode;
      if (((v = v.tag), S !== null && S === a)) break;
      (v !== 5 && v !== 26 && v !== 27) ||
        z === null ||
        ((S = z),
        r
          ? ((z = Xa(n, u)), z != null && h.unshift(Ei(n, z, S)))
          : r || ((z = Xa(n, u)), z != null && h.push(Ei(n, z, S)))),
        (n = n.return);
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var cy = /\r\n?/g,
    uy = /\u0000|\uFFFD/g;
  function Yf(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        cy,
        `
`
      )
      .replace(uy, "");
  }
  function Gf(e, t) {
    return (t = Yf(t)), Yf(e) === t;
  }
  function Zl() {}
  function Te(e, t, n, a, r, u) {
    switch (n) {
      case "children":
        typeof a == "string"
          ? t === "body" || (t === "textarea" && a === "") || ia(e, a)
          : (typeof a == "number" || typeof a == "bigint") &&
            t !== "body" &&
            ia(e, "" + a);
        break;
      case "className":
        _i(e, "class", a);
        break;
      case "tabIndex":
        _i(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _i(e, n, a);
        break;
      case "style":
        qc(e, a, u);
        break;
      case "data":
        if (t !== "object") {
          _i(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          e.removeAttribute(n);
          break;
        }
        (a = tl("" + a)), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" &&
            (n === "formAction"
              ? (t !== "input" && Te(e, t, "name", r.name, r, null),
                Te(e, t, "formEncType", r.formEncType, r, null),
                Te(e, t, "formMethod", r.formMethod, r, null),
                Te(e, t, "formTarget", r.formTarget, r, null))
              : (Te(e, t, "encType", r.encType, r, null),
                Te(e, t, "method", r.method, r, null),
                Te(e, t, "target", r.target, r, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        (a = tl("" + a)), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = Zl);
        break;
      case "onScroll":
        a != null && ge("scroll", e);
        break;
      case "onScrollEnd":
        a != null && ge("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(o(61));
          if (((n = a.__html), n != null)) {
            if (r.children != null) throw Error(o(60));
            e.innerHTML = n;
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        (n = tl("" + a)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(n, "" + a)
          : e.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(n, "")
          : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0
          ? e.setAttribute(n, "")
          : a !== !1 &&
            a != null &&
            typeof a != "function" &&
            typeof a != "symbol"
          ? e.setAttribute(n, a)
          : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? e.setAttribute(n, a)
          : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? e.removeAttribute(n)
          : e.setAttribute(n, a);
        break;
      case "popover":
        ge("beforetoggle", e), ge("toggle", e), Fi(e, "popover", a);
        break;
      case "xlinkActuate":
        Ht(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        Ht(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        Ht(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        Ht(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        Ht(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        Ht(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        Ht(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        Ht(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        Ht(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        Fi(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) ||
          (n[0] !== "o" && n[0] !== "O") ||
          (n[1] !== "n" && n[1] !== "N")) &&
          ((n = Gp.get(n) || n), Fi(e, n, a));
    }
  }
  function So(e, t, n, a, r, u) {
    switch (n) {
      case "style":
        qc(e, a, u);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(o(61));
          if (((n = a.__html), n != null)) {
            if (r.children != null) throw Error(o(60));
            e.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof a == "string"
          ? ia(e, a)
          : (typeof a == "number" || typeof a == "bigint") && ia(e, "" + a);
        break;
      case "onScroll":
        a != null && ge("scroll", e);
        break;
      case "onScrollEnd":
        a != null && ge("scrollend", e);
        break;
      case "onClick":
        a != null && (e.onclick = Zl);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Mc.hasOwnProperty(n))
          e: {
            if (
              n[0] === "o" &&
              n[1] === "n" &&
              ((r = n.endsWith("Capture")),
              (t = n.slice(2, r ? n.length - 7 : void 0)),
              (u = e[et] || null),
              (u = u != null ? u[n] : null),
              typeof u == "function" && e.removeEventListener(t, u, r),
              typeof a == "function")
            ) {
              typeof u != "function" &&
                u !== null &&
                (n in e
                  ? (e[n] = null)
                  : e.hasAttribute(n) && e.removeAttribute(n)),
                e.addEventListener(t, a, r);
              break e;
            }
            n in e
              ? (e[n] = a)
              : a === !0
              ? e.setAttribute(n, "")
              : Fi(e, n, a);
          }
    }
  }
  function Ke(e, t, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        ge("error", e), ge("load", e);
        var a = !1,
          r = !1,
          u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var h = n[u];
            if (h != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Te(e, t, u, h, n, null);
              }
          }
        r && Te(e, t, "srcSet", n.srcSet, n, null),
          a && Te(e, t, "src", n.src, n, null);
        return;
      case "input":
        ge("invalid", e);
        var v = (u = h = r = null),
          S = null,
          z = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var G = n[a];
            if (G != null)
              switch (a) {
                case "name":
                  r = G;
                  break;
                case "type":
                  h = G;
                  break;
                case "checked":
                  S = G;
                  break;
                case "defaultChecked":
                  z = G;
                  break;
                case "value":
                  u = G;
                  break;
                case "defaultValue":
                  v = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null) throw Error(o(137, t));
                  break;
                default:
                  Te(e, t, a, G, n, null);
              }
          }
        Lc(e, u, v, S, z, h, r, !1), $i(e);
        return;
      case "select":
        ge("invalid", e), (a = h = u = null);
        for (r in n)
          if (n.hasOwnProperty(r) && ((v = n[r]), v != null))
            switch (r) {
              case "value":
                u = v;
                break;
              case "defaultValue":
                h = v;
                break;
              case "multiple":
                a = v;
              default:
                Te(e, t, r, v, n, null);
            }
        (t = u),
          (n = h),
          (e.multiple = !!a),
          t != null ? aa(e, !!a, t, !1) : n != null && aa(e, !!a, n, !0);
        return;
      case "textarea":
        ge("invalid", e), (u = r = a = null);
        for (h in n)
          if (n.hasOwnProperty(h) && ((v = n[h]), v != null))
            switch (h) {
              case "value":
                a = v;
                break;
              case "defaultValue":
                r = v;
                break;
              case "children":
                u = v;
                break;
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(o(91));
                break;
              default:
                Te(e, t, h, v, n, null);
            }
        Yc(e, a, r, u), $i(e);
        return;
      case "option":
        for (S in n)
          if (n.hasOwnProperty(S) && ((a = n[S]), a != null))
            switch (S) {
              case "selected":
                e.selected =
                  a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Te(e, t, S, a, n, null);
            }
        return;
      case "dialog":
        ge("beforetoggle", e), ge("toggle", e), ge("cancel", e), ge("close", e);
        break;
      case "iframe":
      case "object":
        ge("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Ti.length; a++) ge(Ti[a], e);
        break;
      case "image":
        ge("error", e), ge("load", e);
        break;
      case "details":
        ge("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        ge("error", e), ge("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (z in n)
          if (n.hasOwnProperty(z) && ((a = n[z]), a != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Te(e, t, z, a, n, null);
            }
        return;
      default:
        if (Ls(t)) {
          for (G in n)
            n.hasOwnProperty(G) &&
              ((a = n[G]), a !== void 0 && So(e, t, G, a, n, void 0));
          return;
        }
    }
    for (v in n)
      n.hasOwnProperty(v) && ((a = n[v]), a != null && Te(e, t, v, a, n, null));
  }
  function dy(e, t, n, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var r = null,
          u = null,
          h = null,
          v = null,
          S = null,
          z = null,
          G = null;
        for (U in n) {
          var Q = n[U];
          if (n.hasOwnProperty(U) && Q != null)
            switch (U) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = Q;
              default:
                a.hasOwnProperty(U) || Te(e, t, U, null, a, Q);
            }
        }
        for (var B in a) {
          var U = a[B];
          if (((Q = n[B]), a.hasOwnProperty(B) && (U != null || Q != null)))
            switch (B) {
              case "type":
                u = U;
                break;
              case "name":
                r = U;
                break;
              case "checked":
                z = U;
                break;
              case "defaultChecked":
                G = U;
                break;
              case "value":
                h = U;
                break;
              case "defaultValue":
                v = U;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null) throw Error(o(137, t));
                break;
              default:
                U !== Q && Te(e, t, B, U, a, Q);
            }
        }
        Us(e, h, v, S, z, G, u, r);
        return;
      case "select":
        U = h = v = B = null;
        for (u in n)
          if (((S = n[u]), n.hasOwnProperty(u) && S != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                U = S;
              default:
                a.hasOwnProperty(u) || Te(e, t, u, null, a, S);
            }
        for (r in a)
          if (
            ((u = a[r]),
            (S = n[r]),
            a.hasOwnProperty(r) && (u != null || S != null))
          )
            switch (r) {
              case "value":
                B = u;
                break;
              case "defaultValue":
                v = u;
                break;
              case "multiple":
                h = u;
              default:
                u !== S && Te(e, t, r, u, a, S);
            }
        (t = v),
          (n = h),
          (a = U),
          B != null
            ? aa(e, !!n, B, !1)
            : !!a != !!n &&
              (t != null ? aa(e, !!n, t, !0) : aa(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        U = B = null;
        for (v in n)
          if (
            ((r = n[v]),
            n.hasOwnProperty(v) && r != null && !a.hasOwnProperty(v))
          )
            switch (v) {
              case "value":
                break;
              case "children":
                break;
              default:
                Te(e, t, v, null, a, r);
            }
        for (h in a)
          if (
            ((r = a[h]),
            (u = n[h]),
            a.hasOwnProperty(h) && (r != null || u != null))
          )
            switch (h) {
              case "value":
                B = r;
                break;
              case "defaultValue":
                U = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(o(91));
                break;
              default:
                r !== u && Te(e, t, h, r, a, u);
            }
        Hc(e, B, U);
        return;
      case "option":
        for (var ce in n)
          if (
            ((B = n[ce]),
            n.hasOwnProperty(ce) && B != null && !a.hasOwnProperty(ce))
          )
            switch (ce) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Te(e, t, ce, null, a, B);
            }
        for (S in a)
          if (
            ((B = a[S]),
            (U = n[S]),
            a.hasOwnProperty(S) && B !== U && (B != null || U != null))
          )
            switch (S) {
              case "selected":
                e.selected =
                  B && typeof B != "function" && typeof B != "symbol";
                break;
              default:
                Te(e, t, S, B, a, U);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var re in n)
          (B = n[re]),
            n.hasOwnProperty(re) &&
              B != null &&
              !a.hasOwnProperty(re) &&
              Te(e, t, re, null, a, B);
        for (z in a)
          if (
            ((B = a[z]),
            (U = n[z]),
            a.hasOwnProperty(z) && B !== U && (B != null || U != null))
          )
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null) throw Error(o(137, t));
                break;
              default:
                Te(e, t, z, B, a, U);
            }
        return;
      default:
        if (Ls(t)) {
          for (var Ee in n)
            (B = n[Ee]),
              n.hasOwnProperty(Ee) &&
                B !== void 0 &&
                !a.hasOwnProperty(Ee) &&
                So(e, t, Ee, void 0, a, B);
          for (G in a)
            (B = a[G]),
              (U = n[G]),
              !a.hasOwnProperty(G) ||
                B === U ||
                (B === void 0 && U === void 0) ||
                So(e, t, G, B, a, U);
          return;
        }
    }
    for (var M in n)
      (B = n[M]),
        n.hasOwnProperty(M) &&
          B != null &&
          !a.hasOwnProperty(M) &&
          Te(e, t, M, null, a, B);
    for (Q in a)
      (B = a[Q]),
        (U = n[Q]),
        !a.hasOwnProperty(Q) ||
          B === U ||
          (B == null && U == null) ||
          Te(e, t, Q, B, a, U);
  }
  var wo = null,
    jo = null;
  function Kl(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function qf(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Vf(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function To(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Eo = null;
  function fy() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === Eo
        ? !1
        : ((Eo = e), !0)
      : ((Eo = null), !1);
  }
  var Qf = typeof setTimeout == "function" ? setTimeout : void 0,
    hy = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Xf = typeof Promise == "function" ? Promise : void 0,
    py =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Xf < "u"
        ? function (e) {
            return Xf.resolve(null).then(e).catch(my);
          }
        : Qf;
  function my(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function jn(e) {
    return e === "head";
  }
  function Wf(e, t) {
    var n = t,
      a = 0,
      r = 0;
    do {
      var u = n.nextSibling;
      if ((e.removeChild(n), u && u.nodeType === 8))
        if (((n = u.data), n === "/$")) {
          if (0 < a && 8 > a) {
            n = a;
            var h = e.ownerDocument;
            if ((n & 1 && Ci(h.documentElement), n & 2 && Ci(h.body), n & 4))
              for (n = h.head, Ci(n), h = n.firstChild; h; ) {
                var v = h.nextSibling,
                  S = h.nodeName;
                h[Va] ||
                  S === "SCRIPT" ||
                  S === "STYLE" ||
                  (S === "LINK" && h.rel.toLowerCase() === "stylesheet") ||
                  n.removeChild(h),
                  (h = v);
              }
          }
          if (r === 0) {
            e.removeChild(u), Ui(t);
            return;
          }
          r--;
        } else
          n === "$" || n === "$?" || n === "$!"
            ? r++
            : (a = n.charCodeAt(0) - 48);
      else a = 0;
      n = u;
    } while (n);
    Ui(t);
  }
  function Co(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (((t = t.nextSibling), n.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Co(n), Os(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function yy(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var r = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (a) {
        if (!e[Va])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((u = e.getAttribute("rel")),
                u === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== r.rel ||
                e.getAttribute("href") !==
                  (r.href == null || r.href === "" ? null : r.href) ||
                e.getAttribute("crossorigin") !==
                  (r.crossOrigin == null ? null : r.crossOrigin) ||
                e.getAttribute("title") !== (r.title == null ? null : r.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((u = e.getAttribute("src")),
                (u !== (r.src == null ? null : r.src) ||
                  e.getAttribute("type") !== (r.type == null ? null : r.type) ||
                  e.getAttribute("crossorigin") !==
                    (r.crossOrigin == null ? null : r.crossOrigin)) &&
                  u &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && e.getAttribute("name") === u) return e;
      } else return e;
      if (((e = Ct(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function gy(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !n) ||
        ((e = Ct(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function No(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState === "complete")
    );
  }
  function vy(e, t) {
    var n = e.ownerDocument;
    if (e.data !== "$?" || n.readyState === "complete") t();
    else {
      var a = function () {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), (e._reactRetry = a);
    }
  }
  function Ct(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" || t === "$!" || t === "$?" || t === "F!" || t === "F")
        )
          break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  var Ro = null;
  function If(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Zf(e, t, n) {
    switch (((t = Kl(n)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(o(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(o(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function Ci(e) {
    for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
    Os(e);
  }
  var jt = new Map(),
    Kf = new Set();
  function Jl(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
      ? e
      : e.ownerDocument;
  }
  var _t = K.d;
  K.d = { f: xy, r: by, D: Ay, C: Sy, L: wy, m: jy, X: Ey, S: Ty, M: Cy };
  function xy() {
    var e = _t.f(),
      t = Gl();
    return e || t;
  }
  function by(e) {
    var t = $n(e);
    t !== null && t.tag === 5 && t.type === "form" ? hd(t) : _t.r(e);
  }
  var za = typeof document > "u" ? null : document;
  function Jf(e, t, n) {
    var a = za;
    if (a && typeof t == "string" && t) {
      var r = gt(t);
      (r = 'link[rel="' + e + '"][href="' + r + '"]'),
        typeof n == "string" && (r += '[crossorigin="' + n + '"]'),
        Kf.has(r) ||
          (Kf.add(r),
          (e = { rel: e, crossOrigin: n, href: t }),
          a.querySelector(r) === null &&
            ((t = a.createElement("link")),
            Ke(t, "link", e),
            Ve(t),
            a.head.appendChild(t)));
    }
  }
  function Ay(e) {
    _t.D(e), Jf("dns-prefetch", e, null);
  }
  function Sy(e, t) {
    _t.C(e, t), Jf("preconnect", e, t);
  }
  function wy(e, t, n) {
    _t.L(e, t, n);
    var a = za;
    if (a && e && t) {
      var r = 'link[rel="preload"][as="' + gt(t) + '"]';
      t === "image" && n && n.imageSrcSet
        ? ((r += '[imagesrcset="' + gt(n.imageSrcSet) + '"]'),
          typeof n.imageSizes == "string" &&
            (r += '[imagesizes="' + gt(n.imageSizes) + '"]'))
        : (r += '[href="' + gt(e) + '"]');
      var u = r;
      switch (t) {
        case "style":
          u = Ba(e);
          break;
        case "script":
          u = Ua(e);
      }
      jt.has(u) ||
        ((e = x(
          {
            rel: "preload",
            href: t === "image" && n && n.imageSrcSet ? void 0 : e,
            as: t,
          },
          n
        )),
        jt.set(u, e),
        a.querySelector(r) !== null ||
          (t === "style" && a.querySelector(Ni(u))) ||
          (t === "script" && a.querySelector(Ri(u))) ||
          ((t = a.createElement("link")),
          Ke(t, "link", e),
          Ve(t),
          a.head.appendChild(t)));
    }
  }
  function jy(e, t) {
    _t.m(e, t);
    var n = za;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script",
        r =
          'link[rel="modulepreload"][as="' + gt(a) + '"][href="' + gt(e) + '"]',
        u = r;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ua(e);
      }
      if (
        !jt.has(u) &&
        ((e = x({ rel: "modulepreload", href: e }, t)),
        jt.set(u, e),
        n.querySelector(r) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Ri(u))) return;
        }
        (a = n.createElement("link")),
          Ke(a, "link", e),
          Ve(a),
          n.head.appendChild(a);
      }
    }
  }
  function Ty(e, t, n) {
    _t.S(e, t, n);
    var a = za;
    if (a && e) {
      var r = ea(a).hoistableStyles,
        u = Ba(e);
      t = t || "default";
      var h = r.get(u);
      if (!h) {
        var v = { loading: 0, preload: null };
        if ((h = a.querySelector(Ni(u)))) v.loading = 5;
        else {
          (e = x({ rel: "stylesheet", href: e, "data-precedence": t }, n)),
            (n = jt.get(u)) && Mo(e, n);
          var S = (h = a.createElement("link"));
          Ve(S),
            Ke(S, "link", e),
            (S._p = new Promise(function (z, G) {
              (S.onload = z), (S.onerror = G);
            })),
            S.addEventListener("load", function () {
              v.loading |= 1;
            }),
            S.addEventListener("error", function () {
              v.loading |= 2;
            }),
            (v.loading |= 4),
            Pl(h, t, a);
        }
        (h = { type: "stylesheet", instance: h, count: 1, state: v }),
          r.set(u, h);
      }
    }
  }
  function Ey(e, t) {
    _t.X(e, t);
    var n = za;
    if (n && e) {
      var a = ea(n).hoistableScripts,
        r = Ua(e),
        u = a.get(r);
      u ||
        ((u = n.querySelector(Ri(r))),
        u ||
          ((e = x({ src: e, async: !0 }, t)),
          (t = jt.get(r)) && Oo(e, t),
          (u = n.createElement("script")),
          Ve(u),
          Ke(u, "link", e),
          n.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(r, u));
    }
  }
  function Cy(e, t) {
    _t.M(e, t);
    var n = za;
    if (n && e) {
      var a = ea(n).hoistableScripts,
        r = Ua(e),
        u = a.get(r);
      u ||
        ((u = n.querySelector(Ri(r))),
        u ||
          ((e = x({ src: e, async: !0, type: "module" }, t)),
          (t = jt.get(r)) && Oo(e, t),
          (u = n.createElement("script")),
          Ve(u),
          Ke(u, "link", e),
          n.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(r, u));
    }
  }
  function Pf(e, t, n, a) {
    var r = (r = de.current) ? Jl(r) : null;
    if (!r) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string"
          ? ((t = Ba(n.href)),
            (n = ea(r).hoistableStyles),
            (a = n.get(t)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              n.set(t, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          n.rel === "stylesheet" &&
          typeof n.href == "string" &&
          typeof n.precedence == "string"
        ) {
          e = Ba(n.href);
          var u = ea(r).hoistableStyles,
            h = u.get(e);
          if (
            (h ||
              ((r = r.ownerDocument || r),
              (h = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(e, h),
              (u = r.querySelector(Ni(e))) &&
                !u._p &&
                ((h.instance = u), (h.state.loading = 5)),
              jt.has(e) ||
                ((n = {
                  rel: "preload",
                  as: "style",
                  href: n.href,
                  crossOrigin: n.crossOrigin,
                  integrity: n.integrity,
                  media: n.media,
                  hrefLang: n.hrefLang,
                  referrerPolicy: n.referrerPolicy,
                }),
                jt.set(e, n),
                u || Ny(r, e, n, h.state))),
            t && a === null)
          )
            throw Error(o(528, ""));
          return h;
        }
        if (t && a !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (t = n.async),
          (n = n.src),
          typeof n == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = Ua(n)),
              (n = ea(r).hoistableScripts),
              (a = n.get(t)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                n.set(t, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, e));
    }
  }
  function Ba(e) {
    return 'href="' + gt(e) + '"';
  }
  function Ni(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Ff(e) {
    return x({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function Ny(e, t, n, a) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (a.loading = 1)
      : ((t = e.createElement("link")),
        (a.preload = t),
        t.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (a.loading |= 2);
        }),
        Ke(t, "link", n),
        Ve(t),
        e.head.appendChild(t));
  }
  function Ua(e) {
    return '[src="' + gt(e) + '"]';
  }
  function Ri(e) {
    return "script[async]" + e;
  }
  function _f(e, t, n) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var a = e.querySelector('style[data-href~="' + gt(n.href) + '"]');
          if (a) return (t.instance = a), Ve(a), a;
          var r = x({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (e.ownerDocument || e).createElement("style")),
            Ve(a),
            Ke(a, "style", r),
            Pl(a, n.precedence, e),
            (t.instance = a)
          );
        case "stylesheet":
          r = Ba(n.href);
          var u = e.querySelector(Ni(r));
          if (u) return (t.state.loading |= 4), (t.instance = u), Ve(u), u;
          (a = Ff(n)),
            (r = jt.get(r)) && Mo(a, r),
            (u = (e.ownerDocument || e).createElement("link")),
            Ve(u);
          var h = u;
          return (
            (h._p = new Promise(function (v, S) {
              (h.onload = v), (h.onerror = S);
            })),
            Ke(u, "link", a),
            (t.state.loading |= 4),
            Pl(u, n.precedence, e),
            (t.instance = u)
          );
        case "script":
          return (
            (u = Ua(n.src)),
            (r = e.querySelector(Ri(u)))
              ? ((t.instance = r), Ve(r), r)
              : ((a = n),
                (r = jt.get(u)) && ((a = x({}, n)), Oo(a, r)),
                (e = e.ownerDocument || e),
                (r = e.createElement("script")),
                Ve(r),
                Ke(r, "link", a),
                e.head.appendChild(r),
                (t.instance = r))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((a = t.instance), (t.state.loading |= 4), Pl(a, n.precedence, e));
    return t.instance;
  }
  function Pl(e, t, n) {
    for (
      var a = n.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ),
        r = a.length ? a[a.length - 1] : null,
        u = r,
        h = 0;
      h < a.length;
      h++
    ) {
      var v = a[h];
      if (v.dataset.precedence === t) u = v;
      else if (u !== r) break;
    }
    u
      ? u.parentNode.insertBefore(e, u.nextSibling)
      : ((t = n.nodeType === 9 ? n.head : n), t.insertBefore(e, t.firstChild));
  }
  function Mo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title);
  }
  function Oo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity);
  }
  var Fl = null;
  function $f(e, t, n) {
    if (Fl === null) {
      var a = new Map(),
        r = (Fl = new Map());
      r.set(n, a);
    } else (r = Fl), (a = r.get(n)), a || ((a = new Map()), r.set(n, a));
    if (a.has(e)) return a;
    for (
      a.set(e, null), n = n.getElementsByTagName(e), r = 0;
      r < n.length;
      r++
    ) {
      var u = n[r];
      if (
        !(
          u[Va] ||
          u[Je] ||
          (e === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var h = u.getAttribute(t) || "";
        h = e + h;
        var v = a.get(h);
        v ? v.push(u) : a.set(h, [u]);
      }
    }
    return a;
  }
  function eh(e, t, n) {
    (e = e.ownerDocument || e),
      e.head.insertBefore(
        n,
        t === "title" ? e.querySelector("head > title") : null
      );
  }
  function Ry(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        switch (t.rel) {
          case "stylesheet":
            return (
              (e = t.disabled), typeof t.precedence == "string" && e == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function th(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  var Mi = null;
  function My() {}
  function Oy(e, t, n) {
    if (Mi === null) throw Error(o(475));
    var a = Mi;
    if (
      t.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (t.state.loading & 4) === 0
    ) {
      if (t.instance === null) {
        var r = Ba(n.href),
          u = e.querySelector(Ni(r));
        if (u) {
          (e = u._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (a.count++, (a = _l.bind(a)), e.then(a, a)),
            (t.state.loading |= 4),
            (t.instance = u),
            Ve(u);
          return;
        }
        (u = e.ownerDocument || e),
          (n = Ff(n)),
          (r = jt.get(r)) && Mo(n, r),
          (u = u.createElement("link")),
          Ve(u);
        var h = u;
        (h._p = new Promise(function (v, S) {
          (h.onload = v), (h.onerror = S);
        })),
          Ke(u, "link", n),
          (t.instance = u);
      }
      a.stylesheets === null && (a.stylesheets = new Map()),
        a.stylesheets.set(t, e),
        (e = t.state.preload) &&
          (t.state.loading & 3) === 0 &&
          (a.count++,
          (t = _l.bind(a)),
          e.addEventListener("load", t),
          e.addEventListener("error", t));
    }
  }
  function Dy() {
    if (Mi === null) throw Error(o(475));
    var e = Mi;
    return (
      e.stylesheets && e.count === 0 && Do(e, e.stylesheets),
      0 < e.count
        ? function (t) {
            var n = setTimeout(function () {
              if ((e.stylesheets && Do(e, e.stylesheets), e.unsuspend)) {
                var a = e.unsuspend;
                (e.unsuspend = null), a();
              }
            }, 6e4);
            return (
              (e.unsuspend = t),
              function () {
                (e.unsuspend = null), clearTimeout(n);
              }
            );
          }
        : null
    );
  }
  function _l() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) Do(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        (this.unsuspend = null), e();
      }
    }
  }
  var $l = null;
  function Do(e, t) {
    (e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        ($l = new Map()),
        t.forEach(zy, e),
        ($l = null),
        _l.call(e));
  }
  function zy(e, t) {
    if (!(t.state.loading & 4)) {
      var n = $l.get(e);
      if (n) var a = n.get(null);
      else {
        (n = new Map()), $l.set(e, n);
        for (
          var r = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]"
            ),
            u = 0;
          u < r.length;
          u++
        ) {
          var h = r[u];
          (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") &&
            (n.set(h.dataset.precedence, h), (a = h));
        }
        a && n.set(null, a);
      }
      (r = t.instance),
        (h = r.getAttribute("data-precedence")),
        (u = n.get(h) || a),
        u === a && n.set(null, r),
        n.set(h, r),
        this.count++,
        (a = _l.bind(this)),
        r.addEventListener("load", a),
        r.addEventListener("error", a),
        u
          ? u.parentNode.insertBefore(r, u.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(r, e.firstChild)),
        (t.state.loading |= 4);
    }
  }
  var Oi = {
    $$typeof: C,
    Provider: null,
    Consumer: null,
    _currentValue: Z,
    _currentValue2: Z,
    _threadCount: 0,
  };
  function By(e, t, n, a, r, u, h, v) {
    (this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Cs(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Cs(0)),
      (this.hiddenUpdates = Cs(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = r),
      (this.onCaughtError = u),
      (this.onRecoverableError = h),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = v),
      (this.incompleteTransitions = new Map());
  }
  function nh(e, t, n, a, r, u, h, v, S, z, G, Q) {
    return (
      (e = new By(e, t, n, h, v, S, z, Q)),
      (t = 1),
      u === !0 && (t |= 24),
      (u = ct(3, null, null, t)),
      (e.current = u),
      (u.stateNode = e),
      (t = fr()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (u.memoizedState = { element: a, isDehydrated: n, cache: t }),
      yr(u),
      e
    );
  }
  function ah(e) {
    return e ? ((e = fa), e) : fa;
  }
  function ih(e, t, n, a, r, u) {
    (r = ah(r)),
      a.context === null ? (a.context = r) : (a.pendingContext = r),
      (a = dn(t)),
      (a.payload = { element: n }),
      (u = u === void 0 ? null : u),
      u !== null && (a.callback = u),
      (n = fn(e, a, t)),
      n !== null && (pt(n, e, t), ri(n, e, t));
  }
  function lh(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function zo(e, t) {
    lh(e, t), (e = e.alternate) && lh(e, t);
  }
  function sh(e) {
    if (e.tag === 13) {
      var t = da(e, 67108864);
      t !== null && pt(t, e, 67108864), zo(e, 67108864);
    }
  }
  var es = !0;
  function Uy(e, t, n, a) {
    var r = O.T;
    O.T = null;
    var u = K.p;
    try {
      (K.p = 2), Bo(e, t, n, a);
    } finally {
      (K.p = u), (O.T = r);
    }
  }
  function ky(e, t, n, a) {
    var r = O.T;
    O.T = null;
    var u = K.p;
    try {
      (K.p = 8), Bo(e, t, n, a);
    } finally {
      (K.p = u), (O.T = r);
    }
  }
  function Bo(e, t, n, a) {
    if (es) {
      var r = Uo(a);
      if (r === null) Ao(e, t, a, ts, n), oh(e, a);
      else if (Hy(r, e, t, n, a)) a.stopPropagation();
      else if ((oh(e, a), t & 4 && -1 < Ly.indexOf(e))) {
        for (; r !== null; ) {
          var u = $n(r);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var h = On(u.pendingLanes);
                  if (h !== 0) {
                    var v = u;
                    for (v.pendingLanes |= 2, v.entangledLanes |= 2; h; ) {
                      var S = 1 << (31 - rt(h));
                      (v.entanglements[1] |= S), (h &= ~S);
                    }
                    zt(u), (Se & 6) === 0 && ((Hl = Nt() + 500), ji(0));
                  }
                }
                break;
              case 13:
                (v = da(u, 2)), v !== null && pt(v, u, 2), Gl(), zo(u, 2);
            }
          if (((u = Uo(a)), u === null && Ao(e, t, a, ts, n), u === r)) break;
          r = u;
        }
        r !== null && a.stopPropagation();
      } else Ao(e, t, a, null, n);
    }
  }
  function Uo(e) {
    return (e = Ys(e)), ko(e);
  }
  var ts = null;
  function ko(e) {
    if (((ts = null), (e = _n(e)), e !== null)) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (((e = m(t)), e !== null)) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return (ts = e), null;
  }
  function rh(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Sp()) {
          case bc:
            return 2;
          case Ac:
            return 8;
          case Zi:
          case wp:
            return 32;
          case Sc:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Lo = !1,
    Tn = null,
    En = null,
    Cn = null,
    Di = new Map(),
    zi = new Map(),
    Nn = [],
    Ly =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function oh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Tn = null;
        break;
      case "dragenter":
      case "dragleave":
        En = null;
        break;
      case "mouseover":
      case "mouseout":
        Cn = null;
        break;
      case "pointerover":
      case "pointerout":
        Di.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        zi.delete(t.pointerId);
    }
  }
  function Bi(e, t, n, a, r, u) {
    return e === null || e.nativeEvent !== u
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: a,
          nativeEvent: u,
          targetContainers: [r],
        }),
        t !== null && ((t = $n(t)), t !== null && sh(t)),
        e)
      : ((e.eventSystemFlags |= a),
        (t = e.targetContainers),
        r !== null && t.indexOf(r) === -1 && t.push(r),
        e);
  }
  function Hy(e, t, n, a, r) {
    switch (t) {
      case "focusin":
        return (Tn = Bi(Tn, e, t, n, a, r)), !0;
      case "dragenter":
        return (En = Bi(En, e, t, n, a, r)), !0;
      case "mouseover":
        return (Cn = Bi(Cn, e, t, n, a, r)), !0;
      case "pointerover":
        var u = r.pointerId;
        return Di.set(u, Bi(Di.get(u) || null, e, t, n, a, r)), !0;
      case "gotpointercapture":
        return (
          (u = r.pointerId), zi.set(u, Bi(zi.get(u) || null, e, t, n, a, r)), !0
        );
    }
    return !1;
  }
  function ch(e) {
    var t = _n(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = m(n)), t !== null)) {
            (e.blockedOn = t),
              Op(e.priority, function () {
                if (n.tag === 13) {
                  var a = ht();
                  a = Ns(a);
                  var r = da(n, a);
                  r !== null && pt(r, n, a), zo(n, a);
                }
              });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function ns(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Uo(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(n.type, n);
        (Hs = a), n.target.dispatchEvent(a), (Hs = null);
      } else return (t = $n(n)), t !== null && sh(t), (e.blockedOn = n), !1;
      t.shift();
    }
    return !0;
  }
  function uh(e, t, n) {
    ns(e) && n.delete(t);
  }
  function Yy() {
    (Lo = !1),
      Tn !== null && ns(Tn) && (Tn = null),
      En !== null && ns(En) && (En = null),
      Cn !== null && ns(Cn) && (Cn = null),
      Di.forEach(uh),
      zi.forEach(uh);
  }
  function as(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Lo ||
        ((Lo = !0),
        s.unstable_scheduleCallback(s.unstable_NormalPriority, Yy)));
  }
  var is = null;
  function dh(e) {
    is !== e &&
      ((is = e),
      s.unstable_scheduleCallback(s.unstable_NormalPriority, function () {
        is === e && (is = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t],
            a = e[t + 1],
            r = e[t + 2];
          if (typeof a != "function") {
            if (ko(a || n) === null) continue;
            break;
          }
          var u = $n(n);
          u !== null &&
            (e.splice(t, 3),
            (t -= 3),
            Ur(u, { pending: !0, data: r, method: n.method, action: a }, a, r));
        }
      }));
  }
  function Ui(e) {
    function t(S) {
      return as(S, e);
    }
    Tn !== null && as(Tn, e),
      En !== null && as(En, e),
      Cn !== null && as(Cn, e),
      Di.forEach(t),
      zi.forEach(t);
    for (var n = 0; n < Nn.length; n++) {
      var a = Nn[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Nn.length && ((n = Nn[0]), n.blockedOn === null); )
      ch(n), n.blockedOn === null && Nn.shift();
    if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
      for (a = 0; a < n.length; a += 3) {
        var r = n[a],
          u = n[a + 1],
          h = r[et] || null;
        if (typeof u == "function") h || dh(n);
        else if (h) {
          var v = null;
          if (u && u.hasAttribute("formAction")) {
            if (((r = u), (h = u[et] || null))) v = h.formAction;
            else if (ko(r) !== null) continue;
          } else v = h.action;
          typeof v == "function" ? (n[a + 1] = v) : (n.splice(a, 3), (a -= 3)),
            dh(n);
        }
      }
  }
  function Ho(e) {
    this._internalRoot = e;
  }
  (ls.prototype.render = Ho.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(o(409));
      var n = t.current,
        a = ht();
      ih(n, a, e, t, null, null);
    }),
    (ls.prototype.unmount = Ho.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          ih(e.current, 2, null, e, null, null), Gl(), (t[Fn] = null);
        }
      });
  function ls(e) {
    this._internalRoot = e;
  }
  ls.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Cc();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Nn.length && t !== 0 && t < Nn[n].priority; n++);
      Nn.splice(n, 0, e), n === 0 && ch(e);
    }
  };
  var fh = l.version;
  if (fh !== "19.1.0") throw Error(o(527, fh, "19.1.0"));
  K.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(o(188))
        : ((e = Object.keys(e).join(",")), Error(o(268, e)));
    return (
      (e = y(t)),
      (e = e !== null ? p(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var Gy = {
    bundleType: 0,
    version: "19.1.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: O,
    reconcilerVersion: "19.1.0",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ss = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ss.isDisabled && ss.supportsFiber)
      try {
        (Ya = ss.inject(Gy)), (st = ss);
      } catch {}
  }
  return (
    (Li.createRoot = function (e, t) {
      if (!d(e)) throw Error(o(299));
      var n = !1,
        a = "",
        r = Cd,
        u = Nd,
        h = Rd,
        v = null;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (r = t.onUncaughtError),
          t.onCaughtError !== void 0 && (u = t.onCaughtError),
          t.onRecoverableError !== void 0 && (h = t.onRecoverableError),
          t.unstable_transitionCallbacks !== void 0 &&
            (v = t.unstable_transitionCallbacks)),
        (t = nh(e, 1, !1, null, null, n, a, r, u, h, v, null)),
        (e[Fn] = t.current),
        bo(e),
        new Ho(t)
      );
    }),
    (Li.hydrateRoot = function (e, t, n) {
      if (!d(e)) throw Error(o(299));
      var a = !1,
        r = "",
        u = Cd,
        h = Nd,
        v = Rd,
        S = null,
        z = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (a = !0),
          n.identifierPrefix !== void 0 && (r = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (u = n.onUncaughtError),
          n.onCaughtError !== void 0 && (h = n.onCaughtError),
          n.onRecoverableError !== void 0 && (v = n.onRecoverableError),
          n.unstable_transitionCallbacks !== void 0 &&
            (S = n.unstable_transitionCallbacks),
          n.formState !== void 0 && (z = n.formState)),
        (t = nh(e, 1, !0, t, n ?? null, a, r, u, h, v, S, z)),
        (t.context = ah(null)),
        (n = t.current),
        (a = ht()),
        (a = Ns(a)),
        (r = dn(a)),
        (r.callback = null),
        fn(n, r, a),
        (n = a),
        (t.current.lanes = n),
        qa(t, n),
        zt(t),
        (e[Fn] = t.current),
        bo(e),
        new ls(t)
      );
    }),
    (Li.version = "19.1.0"),
    Li
  );
}
var Sh;
function Fy() {
  if (Sh) return qo.exports;
  Sh = 1;
  function s() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (l) {
        console.error(l);
      }
  }
  return s(), (qo.exports = Py()), qo.exports;
}
var _y = Fy(),
  Hi = {},
  wh;
function $y() {
  if (wh) return Hi;
  (wh = 1),
    Object.defineProperty(Hi, "__esModule", { value: !0 }),
    (Hi.parse = m),
    (Hi.serialize = p);
  const s = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/,
    l = /^[\u0021-\u003A\u003C-\u007E]*$/,
    c =
      /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,
    o = /^[\u0020-\u003A\u003D-\u007E]*$/,
    d = Object.prototype.toString,
    f = (() => {
      const A = function () {};
      return (A.prototype = Object.create(null)), A;
    })();
  function m(A, R) {
    const j = new f(),
      L = A.length;
    if (L < 2) return j;
    const q = R?.decode || x;
    let E = 0;
    do {
      const T = A.indexOf("=", E);
      if (T === -1) break;
      const C = A.indexOf(";", E),
        Y = C === -1 ? L : C;
      if (T > Y) {
        E = A.lastIndexOf(";", T - 1) + 1;
        continue;
      }
      const H = g(A, E, T),
        F = y(A, T, H),
        _ = A.slice(H, F);
      if (j[_] === void 0) {
        let P = g(A, T + 1, Y),
          W = y(A, Y, P);
        const I = q(A.slice(P, W));
        j[_] = I;
      }
      E = Y + 1;
    } while (E < L);
    return j;
  }
  function g(A, R, j) {
    do {
      const L = A.charCodeAt(R);
      if (L !== 32 && L !== 9) return R;
    } while (++R < j);
    return j;
  }
  function y(A, R, j) {
    for (; R > j; ) {
      const L = A.charCodeAt(--R);
      if (L !== 32 && L !== 9) return R + 1;
    }
    return j;
  }
  function p(A, R, j) {
    const L = j?.encode || encodeURIComponent;
    if (!s.test(A)) throw new TypeError(`argument name is invalid: ${A}`);
    const q = L(R);
    if (!l.test(q)) throw new TypeError(`argument val is invalid: ${R}`);
    let E = A + "=" + q;
    if (!j) return E;
    if (j.maxAge !== void 0) {
      if (!Number.isInteger(j.maxAge))
        throw new TypeError(`option maxAge is invalid: ${j.maxAge}`);
      E += "; Max-Age=" + j.maxAge;
    }
    if (j.domain) {
      if (!c.test(j.domain))
        throw new TypeError(`option domain is invalid: ${j.domain}`);
      E += "; Domain=" + j.domain;
    }
    if (j.path) {
      if (!o.test(j.path))
        throw new TypeError(`option path is invalid: ${j.path}`);
      E += "; Path=" + j.path;
    }
    if (j.expires) {
      if (!b(j.expires) || !Number.isFinite(j.expires.valueOf()))
        throw new TypeError(`option expires is invalid: ${j.expires}`);
      E += "; Expires=" + j.expires.toUTCString();
    }
    if (
      (j.httpOnly && (E += "; HttpOnly"),
      j.secure && (E += "; Secure"),
      j.partitioned && (E += "; Partitioned"),
      j.priority)
    )
      switch (
        typeof j.priority == "string" ? j.priority.toLowerCase() : void 0
      ) {
        case "low":
          E += "; Priority=Low";
          break;
        case "medium":
          E += "; Priority=Medium";
          break;
        case "high":
          E += "; Priority=High";
          break;
        default:
          throw new TypeError(`option priority is invalid: ${j.priority}`);
      }
    if (j.sameSite)
      switch (
        typeof j.sameSite == "string" ? j.sameSite.toLowerCase() : j.sameSite
      ) {
        case !0:
        case "strict":
          E += "; SameSite=Strict";
          break;
        case "lax":
          E += "; SameSite=Lax";
          break;
        case "none":
          E += "; SameSite=None";
          break;
        default:
          throw new TypeError(`option sameSite is invalid: ${j.sameSite}`);
      }
    return E;
  }
  function x(A) {
    if (A.indexOf("%") === -1) return A;
    try {
      return decodeURIComponent(A);
    } catch {
      return A;
    }
  }
  function b(A) {
    return d.call(A) === "[object Date]";
  }
  return Hi;
}
$y();
var jh = "popstate";
function eg(s = {}) {
  function l(o, d) {
    let { pathname: f, search: m, hash: g } = o.location;
    return ac(
      "",
      { pathname: f, search: m, hash: g },
      (d.state && d.state.usr) || null,
      (d.state && d.state.key) || "default"
    );
  }
  function c(o, d) {
    return typeof d == "string" ? d : Vi(d);
  }
  return ng(l, c, null, s);
}
function De(s, l) {
  if (s === !1 || s === null || typeof s > "u") throw new Error(l);
}
function kt(s, l) {
  if (!s) {
    typeof console < "u" && console.warn(l);
    try {
      throw new Error(l);
    } catch {}
  }
}
function tg() {
  return Math.random().toString(36).substring(2, 10);
}
function Th(s, l) {
  return { usr: s.state, key: s.key, idx: l };
}
function ac(s, l, c = null, o) {
  return {
    pathname: typeof s == "string" ? s : s.pathname,
    search: "",
    hash: "",
    ...(typeof l == "string" ? La(l) : l),
    state: c,
    key: (l && l.key) || o || tg(),
  };
}
function Vi({ pathname: s = "/", search: l = "", hash: c = "" }) {
  return (
    l && l !== "?" && (s += l.charAt(0) === "?" ? l : "?" + l),
    c && c !== "#" && (s += c.charAt(0) === "#" ? c : "#" + c),
    s
  );
}
function La(s) {
  let l = {};
  if (s) {
    let c = s.indexOf("#");
    c >= 0 && ((l.hash = s.substring(c)), (s = s.substring(0, c)));
    let o = s.indexOf("?");
    o >= 0 && ((l.search = s.substring(o)), (s = s.substring(0, o))),
      s && (l.pathname = s);
  }
  return l;
}
function ng(s, l, c, o = {}) {
  let { window: d = document.defaultView, v5Compat: f = !1 } = o,
    m = d.history,
    g = "POP",
    y = null,
    p = x();
  p == null && ((p = 0), m.replaceState({ ...m.state, idx: p }, ""));
  function x() {
    return (m.state || { idx: null }).idx;
  }
  function b() {
    g = "POP";
    let q = x(),
      E = q == null ? null : q - p;
    (p = q), y && y({ action: g, location: L.location, delta: E });
  }
  function A(q, E) {
    g = "PUSH";
    let T = ac(L.location, q, E);
    p = x() + 1;
    let C = Th(T, p),
      Y = L.createHref(T);
    try {
      m.pushState(C, "", Y);
    } catch (H) {
      if (H instanceof DOMException && H.name === "DataCloneError") throw H;
      d.location.assign(Y);
    }
    f && y && y({ action: g, location: L.location, delta: 1 });
  }
  function R(q, E) {
    g = "REPLACE";
    let T = ac(L.location, q, E);
    p = x();
    let C = Th(T, p),
      Y = L.createHref(T);
    m.replaceState(C, "", Y),
      f && y && y({ action: g, location: L.location, delta: 0 });
  }
  function j(q) {
    return ag(q);
  }
  let L = {
    get action() {
      return g;
    },
    get location() {
      return s(d, m);
    },
    listen(q) {
      if (y) throw new Error("A history only accepts one active listener");
      return (
        d.addEventListener(jh, b),
        (y = q),
        () => {
          d.removeEventListener(jh, b), (y = null);
        }
      );
    },
    createHref(q) {
      return l(d, q);
    },
    createURL: j,
    encodeLocation(q) {
      let E = j(q);
      return { pathname: E.pathname, search: E.search, hash: E.hash };
    },
    push: A,
    replace: R,
    go(q) {
      return m.go(q);
    },
  };
  return L;
}
function ag(s, l = !1) {
  let c = "http://localhost";
  typeof window < "u" &&
    (c =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    De(c, "No window.location.(origin|href) available to create URL");
  let o = typeof s == "string" ? s : Vi(s);
  return (
    (o = o.replace(/ $/, "%20")),
    !l && o.startsWith("//") && (o = c + o),
    new URL(o, c)
  );
}
function Uh(s, l, c = "/") {
  return ig(s, l, c, !1);
}
function ig(s, l, c, o) {
  let d = typeof l == "string" ? La(l) : l,
    f = nn(d.pathname || "/", c);
  if (f == null) return null;
  let m = kh(s);
  lg(m);
  let g = null;
  for (let y = 0; g == null && y < m.length; ++y) {
    let p = yg(f);
    g = pg(m[y], p, o);
  }
  return g;
}
function kh(s, l = [], c = [], o = "") {
  let d = (f, m, g) => {
    let y = {
      relativePath: g === void 0 ? f.path || "" : g,
      caseSensitive: f.caseSensitive === !0,
      childrenIndex: m,
      route: f,
    };
    y.relativePath.startsWith("/") &&
      (De(
        y.relativePath.startsWith(o),
        `Absolute route path "${y.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ),
      (y.relativePath = y.relativePath.slice(o.length)));
    let p = tn([o, y.relativePath]),
      x = c.concat(y);
    f.children &&
      f.children.length > 0 &&
      (De(
        f.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${p}".`
      ),
      kh(f.children, l, x, p)),
      !(f.path == null && !f.index) &&
        l.push({ path: p, score: fg(p, f.index), routesMeta: x });
  };
  return (
    s.forEach((f, m) => {
      if (f.path === "" || !f.path?.includes("?")) d(f, m);
      else for (let g of Lh(f.path)) d(f, m, g);
    }),
    l
  );
}
function Lh(s) {
  let l = s.split("/");
  if (l.length === 0) return [];
  let [c, ...o] = l,
    d = c.endsWith("?"),
    f = c.replace(/\?$/, "");
  if (o.length === 0) return d ? [f, ""] : [f];
  let m = Lh(o.join("/")),
    g = [];
  return (
    g.push(...m.map((y) => (y === "" ? f : [f, y].join("/")))),
    d && g.push(...m),
    g.map((y) => (s.startsWith("/") && y === "" ? "/" : y))
  );
}
function lg(s) {
  s.sort((l, c) =>
    l.score !== c.score
      ? c.score - l.score
      : hg(
          l.routesMeta.map((o) => o.childrenIndex),
          c.routesMeta.map((o) => o.childrenIndex)
        )
  );
}
var sg = /^:[\w-]+$/,
  rg = 3,
  og = 2,
  cg = 1,
  ug = 10,
  dg = -2,
  Eh = (s) => s === "*";
function fg(s, l) {
  let c = s.split("/"),
    o = c.length;
  return (
    c.some(Eh) && (o += dg),
    l && (o += og),
    c
      .filter((d) => !Eh(d))
      .reduce((d, f) => d + (sg.test(f) ? rg : f === "" ? cg : ug), o)
  );
}
function hg(s, l) {
  return s.length === l.length && s.slice(0, -1).every((o, d) => o === l[d])
    ? s[s.length - 1] - l[l.length - 1]
    : 0;
}
function pg(s, l, c = !1) {
  let { routesMeta: o } = s,
    d = {},
    f = "/",
    m = [];
  for (let g = 0; g < o.length; ++g) {
    let y = o[g],
      p = g === o.length - 1,
      x = f === "/" ? l : l.slice(f.length) || "/",
      b = ps(
        { path: y.relativePath, caseSensitive: y.caseSensitive, end: p },
        x
      ),
      A = y.route;
    if (
      (!b &&
        p &&
        c &&
        !o[o.length - 1].route.index &&
        (b = ps(
          { path: y.relativePath, caseSensitive: y.caseSensitive, end: !1 },
          x
        )),
      !b)
    )
      return null;
    Object.assign(d, b.params),
      m.push({
        params: d,
        pathname: tn([f, b.pathname]),
        pathnameBase: bg(tn([f, b.pathnameBase])),
        route: A,
      }),
      b.pathnameBase !== "/" && (f = tn([f, b.pathnameBase]));
  }
  return m;
}
function ps(s, l) {
  typeof s == "string" && (s = { path: s, caseSensitive: !1, end: !0 });
  let [c, o] = mg(s.path, s.caseSensitive, s.end),
    d = l.match(c);
  if (!d) return null;
  let f = d[0],
    m = f.replace(/(.)\/+$/, "$1"),
    g = d.slice(1);
  return {
    params: o.reduce((p, { paramName: x, isOptional: b }, A) => {
      if (x === "*") {
        let j = g[A] || "";
        m = f.slice(0, f.length - j.length).replace(/(.)\/+$/, "$1");
      }
      const R = g[A];
      return (
        b && !R ? (p[x] = void 0) : (p[x] = (R || "").replace(/%2F/g, "/")), p
      );
    }, {}),
    pathname: f,
    pathnameBase: m,
    pattern: s,
  };
}
function mg(s, l = !1, c = !0) {
  kt(
    s === "*" || !s.endsWith("*") || s.endsWith("/*"),
    `Route path "${s}" will be treated as if it were "${s.replace(
      /\*$/,
      "/*"
    )}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${s.replace(
      /\*$/,
      "/*"
    )}".`
  );
  let o = [],
    d =
      "^" +
      s
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (m, g, y) => (
            o.push({ paramName: g, isOptional: y != null }),
            y ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        );
  return (
    s.endsWith("*")
      ? (o.push({ paramName: "*" }),
        (d += s === "*" || s === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : c
      ? (d += "\\/*$")
      : s !== "" && s !== "/" && (d += "(?:(?=\\/|$))"),
    [new RegExp(d, l ? void 0 : "i"), o]
  );
}
function yg(s) {
  try {
    return s
      .split("/")
      .map((l) => decodeURIComponent(l).replace(/\//g, "%2F"))
      .join("/");
  } catch (l) {
    return (
      kt(
        !1,
        `The URL path "${s}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${l}).`
      ),
      s
    );
  }
}
function nn(s, l) {
  if (l === "/") return s;
  if (!s.toLowerCase().startsWith(l.toLowerCase())) return null;
  let c = l.endsWith("/") ? l.length - 1 : l.length,
    o = s.charAt(c);
  return o && o !== "/" ? null : s.slice(c) || "/";
}
function gg(s, l = "/") {
  let {
    pathname: c,
    search: o = "",
    hash: d = "",
  } = typeof s == "string" ? La(s) : s;
  return {
    pathname: c ? (c.startsWith("/") ? c : vg(c, l)) : l,
    search: Ag(o),
    hash: Sg(d),
  };
}
function vg(s, l) {
  let c = l.replace(/\/+$/, "").split("/");
  return (
    s.split("/").forEach((d) => {
      d === ".." ? c.length > 1 && c.pop() : d !== "." && c.push(d);
    }),
    c.length > 1 ? c.join("/") : "/"
  );
}
function Wo(s, l, c, o) {
  return `Cannot include a '${s}' character in a manually specified \`to.${l}\` field [${JSON.stringify(
    o
  )}].  Please separate it out to the \`to.${c}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function xg(s) {
  return s.filter(
    (l, c) => c === 0 || (l.route.path && l.route.path.length > 0)
  );
}
function Hh(s) {
  let l = xg(s);
  return l.map((c, o) => (o === l.length - 1 ? c.pathname : c.pathnameBase));
}
function Yh(s, l, c, o = !1) {
  let d;
  typeof s == "string"
    ? (d = La(s))
    : ((d = { ...s }),
      De(
        !d.pathname || !d.pathname.includes("?"),
        Wo("?", "pathname", "search", d)
      ),
      De(
        !d.pathname || !d.pathname.includes("#"),
        Wo("#", "pathname", "hash", d)
      ),
      De(!d.search || !d.search.includes("#"), Wo("#", "search", "hash", d)));
  let f = s === "" || d.pathname === "",
    m = f ? "/" : d.pathname,
    g;
  if (m == null) g = c;
  else {
    let b = l.length - 1;
    if (!o && m.startsWith("..")) {
      let A = m.split("/");
      for (; A[0] === ".."; ) A.shift(), (b -= 1);
      d.pathname = A.join("/");
    }
    g = b >= 0 ? l[b] : "/";
  }
  let y = gg(d, g),
    p = m && m !== "/" && m.endsWith("/"),
    x = (f || m === ".") && c.endsWith("/");
  return !y.pathname.endsWith("/") && (p || x) && (y.pathname += "/"), y;
}
var tn = (s) => s.join("/").replace(/\/\/+/g, "/"),
  bg = (s) => s.replace(/\/+$/, "").replace(/^\/*/, "/"),
  Ag = (s) => (!s || s === "?" ? "" : s.startsWith("?") ? s : "?" + s),
  Sg = (s) => (!s || s === "#" ? "" : s.startsWith("#") ? s : "#" + s);
function wg(s) {
  return (
    s != null &&
    typeof s.status == "number" &&
    typeof s.statusText == "string" &&
    typeof s.internal == "boolean" &&
    "data" in s
  );
}
var Gh = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Gh);
var jg = ["GET", ...Gh];
new Set(jg);
var Ha = k.createContext(null);
Ha.displayName = "DataRouter";
var As = k.createContext(null);
As.displayName = "DataRouterState";
var qh = k.createContext({ isTransitioning: !1 });
qh.displayName = "ViewTransition";
var Tg = k.createContext(new Map());
Tg.displayName = "Fetchers";
var Eg = k.createContext(null);
Eg.displayName = "Await";
var Lt = k.createContext(null);
Lt.displayName = "Navigation";
var Qi = k.createContext(null);
Qi.displayName = "Location";
var an = k.createContext({ outlet: null, matches: [], isDataRoute: !1 });
an.displayName = "Route";
var uc = k.createContext(null);
uc.displayName = "RouteError";
function Cg(s, { relative: l } = {}) {
  De(
    Xi(),
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: c, navigator: o } = k.useContext(Lt),
    { hash: d, pathname: f, search: m } = Wi(s, { relative: l }),
    g = f;
  return (
    c !== "/" && (g = f === "/" ? c : tn([c, f])),
    o.createHref({ pathname: g, search: m, hash: d })
  );
}
function Xi() {
  return k.useContext(Qi) != null;
}
function Pn() {
  return (
    De(
      Xi(),
      "useLocation() may be used only in the context of a <Router> component."
    ),
    k.useContext(Qi).location
  );
}
var Vh =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Qh(s) {
  k.useContext(Lt).static || k.useLayoutEffect(s);
}
function Ng() {
  let { isDataRoute: s } = k.useContext(an);
  return s ? qg() : Rg();
}
function Rg() {
  De(
    Xi(),
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let s = k.useContext(Ha),
    { basename: l, navigator: c } = k.useContext(Lt),
    { matches: o } = k.useContext(an),
    { pathname: d } = Pn(),
    f = JSON.stringify(Hh(o)),
    m = k.useRef(!1);
  return (
    Qh(() => {
      m.current = !0;
    }),
    k.useCallback(
      (y, p = {}) => {
        if ((kt(m.current, Vh), !m.current)) return;
        if (typeof y == "number") {
          c.go(y);
          return;
        }
        let x = Yh(y, JSON.parse(f), d, p.relative === "path");
        s == null &&
          l !== "/" &&
          (x.pathname = x.pathname === "/" ? l : tn([l, x.pathname])),
          (p.replace ? c.replace : c.push)(x, p.state, p);
      },
      [l, c, f, d, s]
    )
  );
}
k.createContext(null);
function Wi(s, { relative: l } = {}) {
  let { matches: c } = k.useContext(an),
    { pathname: o } = Pn(),
    d = JSON.stringify(Hh(c));
  return k.useMemo(() => Yh(s, JSON.parse(d), o, l === "path"), [s, d, o, l]);
}
function Mg(s, l) {
  return Xh(s, l);
}
function Xh(s, l, c, o) {
  De(
    Xi(),
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: d } = k.useContext(Lt),
    { matches: f } = k.useContext(an),
    m = f[f.length - 1],
    g = m ? m.params : {},
    y = m ? m.pathname : "/",
    p = m ? m.pathnameBase : "/",
    x = m && m.route;
  {
    let E = (x && x.path) || "";
    Wh(
      y,
      !x || E.endsWith("*") || E.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${y}" (under <Route path="${E}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${E}"> to <Route path="${
        E === "/" ? "*" : `${E}/*`
      }">.`
    );
  }
  let b = Pn(),
    A;
  if (l) {
    let E = typeof l == "string" ? La(l) : l;
    De(
      p === "/" || E.pathname?.startsWith(p),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${E.pathname}" was given in the \`location\` prop.`
    ),
      (A = E);
  } else A = b;
  let R = A.pathname || "/",
    j = R;
  if (p !== "/") {
    let E = p.replace(/^\//, "").split("/");
    j = "/" + R.replace(/^\//, "").split("/").slice(E.length).join("/");
  }
  let L = Uh(s, { pathname: j });
  kt(
    x || L != null,
    `No routes matched location "${A.pathname}${A.search}${A.hash}" `
  ),
    kt(
      L == null ||
        L[L.length - 1].route.element !== void 0 ||
        L[L.length - 1].route.Component !== void 0 ||
        L[L.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${A.pathname}${A.search}${A.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
    );
  let q = Ug(
    L &&
      L.map((E) =>
        Object.assign({}, E, {
          params: Object.assign({}, g, E.params),
          pathname: tn([
            p,
            d.encodeLocation
              ? d.encodeLocation(E.pathname).pathname
              : E.pathname,
          ]),
          pathnameBase:
            E.pathnameBase === "/"
              ? p
              : tn([
                  p,
                  d.encodeLocation
                    ? d.encodeLocation(E.pathnameBase).pathname
                    : E.pathnameBase,
                ]),
        })
      ),
    f,
    c,
    o
  );
  return l && q
    ? k.createElement(
        Qi.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              ...A,
            },
            navigationType: "POP",
          },
        },
        q
      )
    : q;
}
function Og() {
  let s = Gg(),
    l = wg(s)
      ? `${s.status} ${s.statusText}`
      : s instanceof Error
      ? s.message
      : JSON.stringify(s),
    c = s instanceof Error ? s.stack : null,
    o = "rgba(200,200,200, 0.5)",
    d = { padding: "0.5rem", backgroundColor: o },
    f = { padding: "2px 4px", backgroundColor: o },
    m = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", s),
    (m = k.createElement(
      k.Fragment,
      null,
      k.createElement("p", null, "💿 Hey developer 👋"),
      k.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        k.createElement("code", { style: f }, "ErrorBoundary"),
        " or",
        " ",
        k.createElement("code", { style: f }, "errorElement"),
        " prop on your route."
      )
    )),
    k.createElement(
      k.Fragment,
      null,
      k.createElement("h2", null, "Unexpected Application Error!"),
      k.createElement("h3", { style: { fontStyle: "italic" } }, l),
      c ? k.createElement("pre", { style: d }, c) : null,
      m
    )
  );
}
var Dg = k.createElement(Og, null),
  zg = class extends k.Component {
    constructor(s) {
      super(s),
        (this.state = {
          location: s.location,
          revalidation: s.revalidation,
          error: s.error,
        });
    }
    static getDerivedStateFromError(s) {
      return { error: s };
    }
    static getDerivedStateFromProps(s, l) {
      return l.location !== s.location ||
        (l.revalidation !== "idle" && s.revalidation === "idle")
        ? { error: s.error, location: s.location, revalidation: s.revalidation }
        : {
            error: s.error !== void 0 ? s.error : l.error,
            location: l.location,
            revalidation: s.revalidation || l.revalidation,
          };
    }
    componentDidCatch(s, l) {
      console.error(
        "React Router caught the following error during render",
        s,
        l
      );
    }
    render() {
      return this.state.error !== void 0
        ? k.createElement(
            an.Provider,
            { value: this.props.routeContext },
            k.createElement(uc.Provider, {
              value: this.state.error,
              children: this.props.component,
            })
          )
        : this.props.children;
    }
  };
function Bg({ routeContext: s, match: l, children: c }) {
  let o = k.useContext(Ha);
  return (
    o &&
      o.static &&
      o.staticContext &&
      (l.route.errorElement || l.route.ErrorBoundary) &&
      (o.staticContext._deepestRenderedBoundaryId = l.route.id),
    k.createElement(an.Provider, { value: s }, c)
  );
}
function Ug(s, l = [], c = null, o = null) {
  if (s == null) {
    if (!c) return null;
    if (c.errors) s = c.matches;
    else if (l.length === 0 && !c.initialized && c.matches.length > 0)
      s = c.matches;
    else return null;
  }
  let d = s,
    f = c?.errors;
  if (f != null) {
    let y = d.findIndex((p) => p.route.id && f?.[p.route.id] !== void 0);
    De(
      y >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        f
      ).join(",")}`
    ),
      (d = d.slice(0, Math.min(d.length, y + 1)));
  }
  let m = !1,
    g = -1;
  if (c)
    for (let y = 0; y < d.length; y++) {
      let p = d[y];
      if (
        ((p.route.HydrateFallback || p.route.hydrateFallbackElement) && (g = y),
        p.route.id)
      ) {
        let { loaderData: x, errors: b } = c,
          A =
            p.route.loader &&
            !x.hasOwnProperty(p.route.id) &&
            (!b || b[p.route.id] === void 0);
        if (p.route.lazy || A) {
          (m = !0), g >= 0 ? (d = d.slice(0, g + 1)) : (d = [d[0]]);
          break;
        }
      }
    }
  return d.reduceRight((y, p, x) => {
    let b,
      A = !1,
      R = null,
      j = null;
    c &&
      ((b = f && p.route.id ? f[p.route.id] : void 0),
      (R = p.route.errorElement || Dg),
      m &&
        (g < 0 && x === 0
          ? (Wh(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration"
            ),
            (A = !0),
            (j = null))
          : g === x &&
            ((A = !0), (j = p.route.hydrateFallbackElement || null))));
    let L = l.concat(d.slice(0, x + 1)),
      q = () => {
        let E;
        return (
          b
            ? (E = R)
            : A
            ? (E = j)
            : p.route.Component
            ? (E = k.createElement(p.route.Component, null))
            : p.route.element
            ? (E = p.route.element)
            : (E = y),
          k.createElement(Bg, {
            match: p,
            routeContext: { outlet: y, matches: L, isDataRoute: c != null },
            children: E,
          })
        );
      };
    return c && (p.route.ErrorBoundary || p.route.errorElement || x === 0)
      ? k.createElement(zg, {
          location: c.location,
          revalidation: c.revalidation,
          component: R,
          error: b,
          children: q(),
          routeContext: { outlet: null, matches: L, isDataRoute: !0 },
        })
      : q();
  }, null);
}
function dc(s) {
  return `${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function kg(s) {
  let l = k.useContext(Ha);
  return De(l, dc(s)), l;
}
function Lg(s) {
  let l = k.useContext(As);
  return De(l, dc(s)), l;
}
function Hg(s) {
  let l = k.useContext(an);
  return De(l, dc(s)), l;
}
function fc(s) {
  let l = Hg(s),
    c = l.matches[l.matches.length - 1];
  return (
    De(
      c.route.id,
      `${s} can only be used on routes that contain a unique "id"`
    ),
    c.route.id
  );
}
function Yg() {
  return fc("useRouteId");
}
function Gg() {
  let s = k.useContext(uc),
    l = Lg("useRouteError"),
    c = fc("useRouteError");
  return s !== void 0 ? s : l.errors?.[c];
}
function qg() {
  let { router: s } = kg("useNavigate"),
    l = fc("useNavigate"),
    c = k.useRef(!1);
  return (
    Qh(() => {
      c.current = !0;
    }),
    k.useCallback(
      async (d, f = {}) => {
        kt(c.current, Vh),
          c.current &&
            (typeof d == "number"
              ? s.navigate(d)
              : await s.navigate(d, { fromRouteId: l, ...f }));
      },
      [s, l]
    )
  );
}
var Ch = {};
function Wh(s, l, c) {
  !l && !Ch[s] && ((Ch[s] = !0), kt(!1, c));
}
k.memo(Vg);
function Vg({ routes: s, future: l, state: c }) {
  return Xh(s, void 0, c, l);
}
function us(s) {
  De(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function Qg({
  basename: s = "/",
  children: l = null,
  location: c,
  navigationType: o = "POP",
  navigator: d,
  static: f = !1,
}) {
  De(
    !Xi(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let m = s.replace(/^\/*/, "/"),
    g = k.useMemo(
      () => ({ basename: m, navigator: d, static: f, future: {} }),
      [m, d, f]
    );
  typeof c == "string" && (c = La(c));
  let {
      pathname: y = "/",
      search: p = "",
      hash: x = "",
      state: b = null,
      key: A = "default",
    } = c,
    R = k.useMemo(() => {
      let j = nn(y, m);
      return j == null
        ? null
        : {
            location: { pathname: j, search: p, hash: x, state: b, key: A },
            navigationType: o,
          };
    }, [m, y, p, x, b, A, o]);
  return (
    kt(
      R != null,
      `<Router basename="${m}"> is not able to match the URL "${y}${p}${x}" because it does not start with the basename, so the <Router> won't render anything.`
    ),
    R == null
      ? null
      : k.createElement(
          Lt.Provider,
          { value: g },
          k.createElement(Qi.Provider, { children: l, value: R })
        )
  );
}
function Xg({ children: s, location: l }) {
  return Mg(ic(s), l);
}
function ic(s, l = []) {
  let c = [];
  return (
    k.Children.forEach(s, (o, d) => {
      if (!k.isValidElement(o)) return;
      let f = [...l, d];
      if (o.type === k.Fragment) {
        c.push.apply(c, ic(o.props.children, f));
        return;
      }
      De(
        o.type === us,
        `[${
          typeof o.type == "string" ? o.type : o.type.name
        }] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
      ),
        De(
          !o.props.index || !o.props.children,
          "An index route cannot have child routes."
        );
      let m = {
        id: o.props.id || f.join("-"),
        caseSensitive: o.props.caseSensitive,
        element: o.props.element,
        Component: o.props.Component,
        index: o.props.index,
        path: o.props.path,
        loader: o.props.loader,
        action: o.props.action,
        hydrateFallbackElement: o.props.hydrateFallbackElement,
        HydrateFallback: o.props.HydrateFallback,
        errorElement: o.props.errorElement,
        ErrorBoundary: o.props.ErrorBoundary,
        hasErrorBoundary:
          o.props.hasErrorBoundary === !0 ||
          o.props.ErrorBoundary != null ||
          o.props.errorElement != null,
        shouldRevalidate: o.props.shouldRevalidate,
        handle: o.props.handle,
        lazy: o.props.lazy,
      };
      o.props.children && (m.children = ic(o.props.children, f)), c.push(m);
    }),
    c
  );
}
var ds = "get",
  fs = "application/x-www-form-urlencoded";
function Ss(s) {
  return s != null && typeof s.tagName == "string";
}
function Wg(s) {
  return Ss(s) && s.tagName.toLowerCase() === "button";
}
function Ig(s) {
  return Ss(s) && s.tagName.toLowerCase() === "form";
}
function Zg(s) {
  return Ss(s) && s.tagName.toLowerCase() === "input";
}
function Kg(s) {
  return !!(s.metaKey || s.altKey || s.ctrlKey || s.shiftKey);
}
function Jg(s, l) {
  return s.button === 0 && (!l || l === "_self") && !Kg(s);
}
var rs = null;
function Pg() {
  if (rs === null)
    try {
      new FormData(document.createElement("form"), 0), (rs = !1);
    } catch {
      rs = !0;
    }
  return rs;
}
var Fg = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function Io(s) {
  return s != null && !Fg.has(s)
    ? (kt(
        !1,
        `"${s}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${fs}"`
      ),
      null)
    : s;
}
function _g(s, l) {
  let c, o, d, f, m;
  if (Ig(s)) {
    let g = s.getAttribute("action");
    (o = g ? nn(g, l) : null),
      (c = s.getAttribute("method") || ds),
      (d = Io(s.getAttribute("enctype")) || fs),
      (f = new FormData(s));
  } else if (Wg(s) || (Zg(s) && (s.type === "submit" || s.type === "image"))) {
    let g = s.form;
    if (g == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let y = s.getAttribute("formaction") || g.getAttribute("action");
    if (
      ((o = y ? nn(y, l) : null),
      (c = s.getAttribute("formmethod") || g.getAttribute("method") || ds),
      (d =
        Io(s.getAttribute("formenctype")) ||
        Io(g.getAttribute("enctype")) ||
        fs),
      (f = new FormData(g, s)),
      !Pg())
    ) {
      let { name: p, type: x, value: b } = s;
      if (x === "image") {
        let A = p ? `${p}.` : "";
        f.append(`${A}x`, "0"), f.append(`${A}y`, "0");
      } else p && f.append(p, b);
    }
  } else {
    if (Ss(s))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    (c = ds), (o = null), (d = fs), (m = s);
  }
  return (
    f && d === "text/plain" && ((m = f), (f = void 0)),
    { action: o, method: c.toLowerCase(), encType: d, formData: f, body: m }
  );
}
function hc(s, l) {
  if (s === !1 || s === null || typeof s > "u") throw new Error(l);
}
async function $g(s, l) {
  if (s.id in l) return l[s.id];
  try {
    let c = await import(s.module);
    return (l[s.id] = c), c;
  } catch (c) {
    return (
      console.error(
        `Error loading route module \`${s.module}\`, reloading page...`
      ),
      console.error(c),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function ev(s) {
  return s == null
    ? !1
    : s.href == null
    ? s.rel === "preload" &&
      typeof s.imageSrcSet == "string" &&
      typeof s.imageSizes == "string"
    : typeof s.rel == "string" && typeof s.href == "string";
}
async function tv(s, l, c) {
  let o = await Promise.all(
    s.map(async (d) => {
      let f = l.routes[d.route.id];
      if (f) {
        let m = await $g(f, c);
        return m.links ? m.links() : [];
      }
      return [];
    })
  );
  return lv(
    o
      .flat(1)
      .filter(ev)
      .filter((d) => d.rel === "stylesheet" || d.rel === "preload")
      .map((d) =>
        d.rel === "stylesheet"
          ? { ...d, rel: "prefetch", as: "style" }
          : { ...d, rel: "prefetch" }
      )
  );
}
function Nh(s, l, c, o, d, f) {
  let m = (y, p) => (c[p] ? y.route.id !== c[p].route.id : !0),
    g = (y, p) =>
      c[p].pathname !== y.pathname ||
      (c[p].route.path?.endsWith("*") && c[p].params["*"] !== y.params["*"]);
  return f === "assets"
    ? l.filter((y, p) => m(y, p) || g(y, p))
    : f === "data"
    ? l.filter((y, p) => {
        let x = o.routes[y.route.id];
        if (!x || !x.hasLoader) return !1;
        if (m(y, p) || g(y, p)) return !0;
        if (y.route.shouldRevalidate) {
          let b = y.route.shouldRevalidate({
            currentUrl: new URL(d.pathname + d.search + d.hash, window.origin),
            currentParams: c[0]?.params || {},
            nextUrl: new URL(s, window.origin),
            nextParams: y.params,
            defaultShouldRevalidate: !0,
          });
          if (typeof b == "boolean") return b;
        }
        return !0;
      })
    : [];
}
function nv(s, l, { includeHydrateFallback: c } = {}) {
  return av(
    s
      .map((o) => {
        let d = l.routes[o.route.id];
        if (!d) return [];
        let f = [d.module];
        return (
          d.clientActionModule && (f = f.concat(d.clientActionModule)),
          d.clientLoaderModule && (f = f.concat(d.clientLoaderModule)),
          c &&
            d.hydrateFallbackModule &&
            (f = f.concat(d.hydrateFallbackModule)),
          d.imports && (f = f.concat(d.imports)),
          f
        );
      })
      .flat(1)
  );
}
function av(s) {
  return [...new Set(s)];
}
function iv(s) {
  let l = {},
    c = Object.keys(s).sort();
  for (let o of c) l[o] = s[o];
  return l;
}
function lv(s, l) {
  let c = new Set();
  return (
    new Set(l),
    s.reduce((o, d) => {
      let f = JSON.stringify(iv(d));
      return c.has(f) || (c.add(f), o.push({ key: f, link: d })), o;
    }, [])
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var sv = new Set([100, 101, 204, 205]);
function rv(s, l) {
  let c =
    typeof s == "string"
      ? new URL(
          s,
          typeof window > "u" ? "server://singlefetch/" : window.location.origin
        )
      : s;
  return (
    c.pathname === "/"
      ? (c.pathname = "_root.data")
      : l && nn(c.pathname, l) === "/"
      ? (c.pathname = `${l.replace(/\/$/, "")}/_root.data`)
      : (c.pathname = `${c.pathname.replace(/\/$/, "")}.data`),
    c
  );
}
function Ih() {
  let s = k.useContext(Ha);
  return (
    hc(
      s,
      "You must render this element inside a <DataRouterContext.Provider> element"
    ),
    s
  );
}
function ov() {
  let s = k.useContext(As);
  return (
    hc(
      s,
      "You must render this element inside a <DataRouterStateContext.Provider> element"
    ),
    s
  );
}
var pc = k.createContext(void 0);
pc.displayName = "FrameworkContext";
function Zh() {
  let s = k.useContext(pc);
  return (
    hc(s, "You must render this element inside a <HydratedRouter> element"), s
  );
}
function cv(s, l) {
  let c = k.useContext(pc),
    [o, d] = k.useState(!1),
    [f, m] = k.useState(!1),
    {
      onFocus: g,
      onBlur: y,
      onMouseEnter: p,
      onMouseLeave: x,
      onTouchStart: b,
    } = l,
    A = k.useRef(null);
  k.useEffect(() => {
    if ((s === "render" && m(!0), s === "viewport")) {
      let L = (E) => {
          E.forEach((T) => {
            m(T.isIntersecting);
          });
        },
        q = new IntersectionObserver(L, { threshold: 0.5 });
      return (
        A.current && q.observe(A.current),
        () => {
          q.disconnect();
        }
      );
    }
  }, [s]),
    k.useEffect(() => {
      if (o) {
        let L = setTimeout(() => {
          m(!0);
        }, 100);
        return () => {
          clearTimeout(L);
        };
      }
    }, [o]);
  let R = () => {
      d(!0);
    },
    j = () => {
      d(!1), m(!1);
    };
  return c
    ? s !== "intent"
      ? [f, A, {}]
      : [
          f,
          A,
          {
            onFocus: Yi(g, R),
            onBlur: Yi(y, j),
            onMouseEnter: Yi(p, R),
            onMouseLeave: Yi(x, j),
            onTouchStart: Yi(b, R),
          },
        ]
    : [!1, A, {}];
}
function Yi(s, l) {
  return (c) => {
    s && s(c), c.defaultPrevented || l(c);
  };
}
function uv({ page: s, ...l }) {
  let { router: c } = Ih(),
    o = k.useMemo(() => Uh(c.routes, s, c.basename), [c.routes, s, c.basename]);
  return o ? k.createElement(fv, { page: s, matches: o, ...l }) : null;
}
function dv(s) {
  let { manifest: l, routeModules: c } = Zh(),
    [o, d] = k.useState([]);
  return (
    k.useEffect(() => {
      let f = !1;
      return (
        tv(s, l, c).then((m) => {
          f || d(m);
        }),
        () => {
          f = !0;
        }
      );
    }, [s, l, c]),
    o
  );
}
function fv({ page: s, matches: l, ...c }) {
  let o = Pn(),
    { manifest: d, routeModules: f } = Zh(),
    { basename: m } = Ih(),
    { loaderData: g, matches: y } = ov(),
    p = k.useMemo(() => Nh(s, l, y, d, o, "data"), [s, l, y, d, o]),
    x = k.useMemo(() => Nh(s, l, y, d, o, "assets"), [s, l, y, d, o]),
    b = k.useMemo(() => {
      if (s === o.pathname + o.search + o.hash) return [];
      let j = new Set(),
        L = !1;
      if (
        (l.forEach((E) => {
          let T = d.routes[E.route.id];
          !T ||
            !T.hasLoader ||
            ((!p.some((C) => C.route.id === E.route.id) &&
              E.route.id in g &&
              f[E.route.id]?.shouldRevalidate) ||
            T.hasClientLoader
              ? (L = !0)
              : j.add(E.route.id));
        }),
        j.size === 0)
      )
        return [];
      let q = rv(s, m);
      return (
        L &&
          j.size > 0 &&
          q.searchParams.set(
            "_routes",
            l
              .filter((E) => j.has(E.route.id))
              .map((E) => E.route.id)
              .join(",")
          ),
        [q.pathname + q.search]
      );
    }, [m, g, o, d, p, l, s, f]),
    A = k.useMemo(() => nv(x, d), [x, d]),
    R = dv(x);
  return k.createElement(
    k.Fragment,
    null,
    b.map((j) =>
      k.createElement("link", {
        key: j,
        rel: "prefetch",
        as: "fetch",
        href: j,
        ...c,
      })
    ),
    A.map((j) =>
      k.createElement("link", { key: j, rel: "modulepreload", href: j, ...c })
    ),
    R.map(({ key: j, link: L }) => k.createElement("link", { key: j, ...L }))
  );
}
function hv(...s) {
  return (l) => {
    s.forEach((c) => {
      typeof c == "function" ? c(l) : c != null && (c.current = l);
    });
  };
}
var Kh =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  Kh && (window.__reactRouterVersion = "7.6.3");
} catch {}
function pv({ basename: s, children: l, window: c }) {
  let o = k.useRef();
  o.current == null && (o.current = eg({ window: c, v5Compat: !0 }));
  let d = o.current,
    [f, m] = k.useState({ action: d.action, location: d.location }),
    g = k.useCallback(
      (y) => {
        k.startTransition(() => m(y));
      },
      [m]
    );
  return (
    k.useLayoutEffect(() => d.listen(g), [d, g]),
    k.createElement(Qg, {
      basename: s,
      children: l,
      location: f.location,
      navigationType: f.action,
      navigator: d,
    })
  );
}
var Jh = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Ph = k.forwardRef(function (
    {
      onClick: l,
      discover: c = "render",
      prefetch: o = "none",
      relative: d,
      reloadDocument: f,
      replace: m,
      state: g,
      target: y,
      to: p,
      preventScrollReset: x,
      viewTransition: b,
      ...A
    },
    R
  ) {
    let { basename: j } = k.useContext(Lt),
      L = typeof p == "string" && Jh.test(p),
      q,
      E = !1;
    if (typeof p == "string" && L && ((q = p), Kh))
      try {
        let W = new URL(window.location.href),
          I = p.startsWith("//") ? new URL(W.protocol + p) : new URL(p),
          J = nn(I.pathname, j);
        I.origin === W.origin && J != null
          ? (p = J + I.search + I.hash)
          : (E = !0);
      } catch {
        kt(
          !1,
          `<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
        );
      }
    let T = Cg(p, { relative: d }),
      [C, Y, H] = cv(o, A),
      F = vv(p, {
        replace: m,
        state: g,
        target: y,
        preventScrollReset: x,
        relative: d,
        viewTransition: b,
      });
    function _(W) {
      l && l(W), W.defaultPrevented || F(W);
    }
    let P = k.createElement("a", {
      ...A,
      ...H,
      href: q || T,
      onClick: E || f ? l : _,
      ref: hv(R, Y),
      target: y,
      "data-discover": !L && c === "render" ? "true" : void 0,
    });
    return C && !L
      ? k.createElement(k.Fragment, null, P, k.createElement(uv, { page: T }))
      : P;
  });
Ph.displayName = "Link";
var mv = k.forwardRef(function (
  {
    "aria-current": l = "page",
    caseSensitive: c = !1,
    className: o = "",
    end: d = !1,
    style: f,
    to: m,
    viewTransition: g,
    children: y,
    ...p
  },
  x
) {
  let b = Wi(m, { relative: p.relative }),
    A = Pn(),
    R = k.useContext(As),
    { navigator: j, basename: L } = k.useContext(Lt),
    q = R != null && wv(b) && g === !0,
    E = j.encodeLocation ? j.encodeLocation(b).pathname : b.pathname,
    T = A.pathname,
    C =
      R && R.navigation && R.navigation.location
        ? R.navigation.location.pathname
        : null;
  c ||
    ((T = T.toLowerCase()),
    (C = C ? C.toLowerCase() : null),
    (E = E.toLowerCase())),
    C && L && (C = nn(C, L) || C);
  const Y = E !== "/" && E.endsWith("/") ? E.length - 1 : E.length;
  let H = T === E || (!d && T.startsWith(E) && T.charAt(Y) === "/"),
    F =
      C != null &&
      (C === E || (!d && C.startsWith(E) && C.charAt(E.length) === "/")),
    _ = { isActive: H, isPending: F, isTransitioning: q },
    P = H ? l : void 0,
    W;
  typeof o == "function"
    ? (W = o(_))
    : (W = [
        o,
        H ? "active" : null,
        F ? "pending" : null,
        q ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let I = typeof f == "function" ? f(_) : f;
  return k.createElement(
    Ph,
    {
      ...p,
      "aria-current": P,
      className: W,
      ref: x,
      style: I,
      to: m,
      viewTransition: g,
    },
    typeof y == "function" ? y(_) : y
  );
});
mv.displayName = "NavLink";
var yv = k.forwardRef(
  (
    {
      discover: s = "render",
      fetcherKey: l,
      navigate: c,
      reloadDocument: o,
      replace: d,
      state: f,
      method: m = ds,
      action: g,
      onSubmit: y,
      relative: p,
      preventScrollReset: x,
      viewTransition: b,
      ...A
    },
    R
  ) => {
    let j = Av(),
      L = Sv(g, { relative: p }),
      q = m.toLowerCase() === "get" ? "get" : "post",
      E = typeof g == "string" && Jh.test(g),
      T = (C) => {
        if ((y && y(C), C.defaultPrevented)) return;
        C.preventDefault();
        let Y = C.nativeEvent.submitter,
          H = Y?.getAttribute("formmethod") || m;
        j(Y || C.currentTarget, {
          fetcherKey: l,
          method: H,
          navigate: c,
          replace: d,
          state: f,
          relative: p,
          preventScrollReset: x,
          viewTransition: b,
        });
      };
    return k.createElement("form", {
      ref: R,
      method: q,
      action: L,
      onSubmit: o ? y : T,
      ...A,
      "data-discover": !E && s === "render" ? "true" : void 0,
    });
  }
);
yv.displayName = "Form";
function gv(s) {
  return `${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Fh(s) {
  let l = k.useContext(Ha);
  return De(l, gv(s)), l;
}
function vv(
  s,
  {
    target: l,
    replace: c,
    state: o,
    preventScrollReset: d,
    relative: f,
    viewTransition: m,
  } = {}
) {
  let g = Ng(),
    y = Pn(),
    p = Wi(s, { relative: f });
  return k.useCallback(
    (x) => {
      if (Jg(x, l)) {
        x.preventDefault();
        let b = c !== void 0 ? c : Vi(y) === Vi(p);
        g(s, {
          replace: b,
          state: o,
          preventScrollReset: d,
          relative: f,
          viewTransition: m,
        });
      }
    },
    [y, g, p, c, o, l, s, d, f, m]
  );
}
var xv = 0,
  bv = () => `__${String(++xv)}__`;
function Av() {
  let { router: s } = Fh("useSubmit"),
    { basename: l } = k.useContext(Lt),
    c = Yg();
  return k.useCallback(
    async (o, d = {}) => {
      let { action: f, method: m, encType: g, formData: y, body: p } = _g(o, l);
      if (d.navigate === !1) {
        let x = d.fetcherKey || bv();
        await s.fetch(x, c, d.action || f, {
          preventScrollReset: d.preventScrollReset,
          formData: y,
          body: p,
          formMethod: d.method || m,
          formEncType: d.encType || g,
          flushSync: d.flushSync,
        });
      } else
        await s.navigate(d.action || f, {
          preventScrollReset: d.preventScrollReset,
          formData: y,
          body: p,
          formMethod: d.method || m,
          formEncType: d.encType || g,
          replace: d.replace,
          state: d.state,
          fromRouteId: c,
          flushSync: d.flushSync,
          viewTransition: d.viewTransition,
        });
    },
    [s, l, c]
  );
}
function Sv(s, { relative: l } = {}) {
  let { basename: c } = k.useContext(Lt),
    o = k.useContext(an);
  De(o, "useFormAction must be used inside a RouteContext");
  let [d] = o.matches.slice(-1),
    f = { ...Wi(s || ".", { relative: l }) },
    m = Pn();
  if (s == null) {
    f.search = m.search;
    let g = new URLSearchParams(f.search),
      y = g.getAll("index");
    if (y.some((x) => x === "")) {
      g.delete("index"),
        y.filter((b) => b).forEach((b) => g.append("index", b));
      let x = g.toString();
      f.search = x ? `?${x}` : "";
    }
  }
  return (
    (!s || s === ".") &&
      d.route.index &&
      (f.search = f.search ? f.search.replace(/^\?/, "?index&") : "?index"),
    c !== "/" && (f.pathname = f.pathname === "/" ? c : tn([c, f.pathname])),
    Vi(f)
  );
}
function wv(s, l = {}) {
  let c = k.useContext(qh);
  De(
    c != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: o } = Fh("useViewTransitionState"),
    d = Wi(s, { relative: l.relative });
  if (!c.isTransitioning) return !1;
  let f = nn(c.currentLocation.pathname, o) || c.currentLocation.pathname,
    m = nn(c.nextLocation.pathname, o) || c.nextLocation.pathname;
  return ps(d.pathname, m) != null || ps(d.pathname, f) != null;
}
[...sv];
const lc =
    "data:image/png;base64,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",
  mc = () => {
    const [s, l] = k.useState(null),
      [c, o] = k.useState(!1),
      d = (m) => {
        l(s === m ? null : m);
      },
      f = () => {
        o(!c);
      };
    return i.jsxs("div", {
      className: "navbar-area",
      children: [
        i.jsx("div", {
          className: "nata-responsive-nav",
          children: i.jsx("div", {
            className: "container",
            children: i.jsx("div", {
              className: "nata-responsive-menu",
              children: i.jsx("div", {
                className: "logo",
                children: i.jsx("a", {
                  href: "https://pictor.network/",
                  className: "mobile-brand",
                  children: i.jsx("img", {
                    src: lc,
                    alt: "Decentralized GPU Aggregator Network",
                  }),
                }),
              }),
            }),
          }),
        }),
        i.jsx("nav", {
          className: "nata-nav navbar navbar-expand-lg",
          children: i.jsxs("div", {
            className: "container-fluid",
            children: [
              i.jsx("a", {
                className: "navbar-brand",
                href: "https://pictor.network/",
                children: i.jsx("img", {
                  src: lc,
                  alt: "Decentralized GPU Aggregator Network",
                }),
              }),
              i.jsxs("button", {
                className: "navbar-toggler menu-icon",
                type: "button",
                onClick: f,
                "aria-controls": "navbarSupportedContent",
                "aria-expanded": c,
                "aria-label": "Toggle navigation",
                children: [
                  i.jsx("span", {}),
                  i.jsx("span", {}),
                  i.jsx("span", {}),
                ],
              }),
              i.jsx("div", {
                className: `collapse navbar-collapse mean-menu ${
                  c ? "show" : ""
                }`,
                id: "navbarSupportedContent",
                style: { display: c ? "block" : "none" },
                children: i.jsxs("ul", {
                  id: "menu-menu-chuan",
                  className: "navbar-nav",
                  children: [
                    i.jsxs("li", {
                      id: "menu-item-1276",
                      className:
                        "menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children dropdown menu-item-1276 nav-item",
                      children: [
                        i.jsx("a", {
                          title: "Pictor Network",
                          href: "#",
                          onClick: (m) => {
                            m.preventDefault(), d("pictor-network");
                          },
                          "aria-haspopup": "true",
                          "aria-expanded": s === "pictor-network",
                          className: "dropdown-toggle nav-link",
                          id: "menu-item-dropdown-1276",
                          children: "Pictor Network",
                        }),
                        i.jsxs("ul", {
                          className: `dropdown-menu ${
                            s === "pictor-network" ? "show" : ""
                          }`,
                          "aria-labelledby": "menu-item-dropdown-1276",
                          role: "menu",
                          children: [
                            i.jsx("li", {
                              id: "menu-item-1278",
                              className:
                                "menu-item menu-item-type-custom menu-item-object-custom menu-item-1278 nav-item",
                              children: i.jsx("a", {
                                title: "Pictor Render",
                                target: "_blank",
                                href: "https://docs.pictor.network/docs/products/pictor-render",
                                className: "dropdown-item",
                                children: "Pictor Render",
                              }),
                            }),
                            i.jsx("li", {
                              id: "menu-item-1277",
                              className:
                                "menu-item menu-item-type-custom menu-item-object-custom menu-item-1277 nav-item",
                              children: i.jsx("a", {
                                title: "Ultra Render AI",
                                target: "_blank",
                                href: "https://docs.pictor.network/docs/products/pictor-ultra-render-ai",
                                className: "dropdown-item",
                                children: "Ultra Render AI",
                              }),
                            }),
                            i.jsx("li", {
                              id: "menu-item-1279",
                              className:
                                "menu-item menu-item-type-custom menu-item-object-custom menu-item-1279 nav-item",
                              children: i.jsx("a", {
                                title: "Pictor Worker",
                                target: "_blank",
                                href: "https://docs.pictor.network/docs/products/pictor-worker",
                                className: "dropdown-item",
                                children: "Pictor Worker",
                              }),
                            }),
                            i.jsx("li", {
                              id: "menu-item-2246",
                              className:
                                "menu-item menu-item-type-custom menu-item-object-custom menu-item-2246 nav-item",
                              children: i.jsx("a", {
                                title: "Pictor Explorer",
                                target: "_blank",
                                href: "https://docs.pictor.network/docs/products/pictor-explorer",
                                className: "dropdown-item",
                                children: "Pictor Explorer",
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    i.jsxs("li", {
                      id: "menu-item-1280",
                      className:
                        "menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children dropdown menu-item-1280 nav-item",
                      children: [
                        i.jsx("a", {
                          title: "Web3 Services",
                          href: "#",
                          onClick: (m) => {
                            m.preventDefault(), d("web3-services");
                          },
                          "aria-haspopup": "true",
                          "aria-expanded": s === "web3-services",
                          className: "dropdown-toggle nav-link",
                          id: "menu-item-dropdown-1280",
                          children: "Web3 Services",
                        }),
                        i.jsxs("ul", {
                          className: `dropdown-menu ${
                            s === "web3-services" ? "show" : ""
                          }`,
                          "aria-labelledby": "menu-item-dropdown-1280",
                          role: "menu",
                          children: [
                            i.jsx("li", {
                              id: "menu-item-1281",
                              className:
                                "menu-item menu-item-type-custom menu-item-object-custom menu-item-1281 nav-item",
                              children: i.jsx("a", {
                                title: "Checker Node",
                                target: "_blank",
                                href: "https://docs.pictor.network/docs/products/pictor-checker-node",
                                className: "dropdown-item",
                                children: "Checker Node",
                              }),
                            }),
                            i.jsx("li", {
                              id: "menu-item-1282",
                              className:
                                "menu-item menu-item-type-custom menu-item-object-custom menu-item-1282 nav-item",
                              children: i.jsx("a", {
                                title: "Staking",
                                target: "_blank",
                                href: "http://docs.pictor.network",
                                className: "dropdown-item",
                                children: "Staking",
                              }),
                            }),
                            i.jsx("li", {
                              id: "menu-item-1283",
                              className:
                                "menu-item menu-item-type-custom menu-item-object-custom menu-item-1283 nav-item",
                              children: i.jsx("a", {
                                title: "Airdrop",
                                target: "_blank",
                                href: "http://docs.pictor.network",
                                className: "dropdown-item",
                                children: "Airdrop",
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    i.jsx("li", {
                      id: "menu-item-1285",
                      className:
                        "menu-item menu-item-type-custom menu-item-object-custom menu-item-1285 nav-item",
                      children: i.jsx("a", {
                        title: "Roadmap",
                        target: "_blank",
                        href: "https://docs.pictor.network/",
                        className: "nav-link",
                        children: "Roadmap",
                      }),
                    }),
                    i.jsxs("li", {
                      id: "menu-item-1286",
                      className:
                        "menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children dropdown menu-item-1286 nav-item",
                      children: [
                        i.jsx("a", {
                          title: "Company Resources",
                          href: "#",
                          onClick: (m) => {
                            m.preventDefault(), d("company-resources");
                          },
                          "aria-haspopup": "true",
                          "aria-expanded": s === "company-resources",
                          className: "dropdown-toggle nav-link",
                          id: "menu-item-dropdown-1286",
                          children: "Company Resources",
                        }),
                        i.jsxs("ul", {
                          className: `dropdown-menu ${
                            s === "company-resources" ? "show" : ""
                          }`,
                          "aria-labelledby": "menu-item-dropdown-1286",
                          role: "menu",
                          children: [
                            i.jsx("li", {
                              id: "menu-item-1449",
                              className:
                                "menu-item menu-item-type-custom menu-item-object-custom menu-item-1449 nav-item",
                              children: i.jsx("a", {
                                title: "Documentation",
                                target: "_blank",
                                href: "https://docs.pictor.network/",
                                className: "dropdown-item",
                                children: "Documentation",
                              }),
                            }),
                            i.jsx("li", {
                              id: "menu-item-1289",
                              className:
                                "menu-item menu-item-type-custom menu-item-object-custom menu-item-1289 nav-item",
                              children: i.jsx("a", {
                                title: "Tokenomics",
                                target: "_blank",
                                href: "https://docs.pictor.network/",
                                className: "dropdown-item",
                                children: "Tokenomics",
                              }),
                            }),
                            // i.jsx("li", {
                            //   id: "menu-item-4227",
                            //   className:
                            //     "menu-item menu-item-type-custom menu-item-object-custom menu-item-4227 nav-item",
                            //   children: i.jsx("a", {
                            //     title: "Blogs",
                            //     href: "https://blog.pictor.network/",
                            //     className: "dropdown-item",
                            //     children: "Blogs",
                            //   }),
                            // }),
                            // i.jsx("li", {
                            //   id: "menu-item-3274",
                            //   className:
                            //     "menu-item menu-item-type-custom menu-item-object-custom menu-item-3274 nav-item",
                            //   children: i.jsx("a", {
                            //     title: "Terms of Service",
                            //     target: "_blank",
                            //     href: "https://pictor.network/terms/",
                            //     className: "dropdown-item",
                            //     children: "Terms of Service",
                            //   }),
                            // }),
                            // i.jsx("li", {
                            //   id: "menu-item-3273",
                            //   className:
                            //     "menu-item menu-item-type-custom menu-item-object-custom menu-item-3273 nav-item",
                            //   children: i.jsx("a", {
                            //     title: "Privacy Policy",
                            //     target: "_blank",
                            //     href: "https://pictor.network/privacy-policy/",
                            //     className: "dropdown-item",
                            //     children: "Privacy Policy",
                            //   }),
                            // }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              i.jsx("div", {
                className: "others-option d-flex align-items-center",
              }),
            ],
          }),
        }),
      ],
    });
  },
  jv =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACEAAAAgCAYAAACcuBHKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAIpSURBVHgBvVi/S8NAFH5dnBSriyAoJ0JBUFtQl3YwLoLapS7qIHaqq1Do2izdChZ0cQoodFb8AxoHN6UOToJUR0HU/+C8l+RCmubHXZr0g482l3u5L+99d7kkBfJQGLOMOUbiOvdi8YHxA2JGmrHO+MtIBdlhPIGYIDu4mz0YzJgwCJh3Q2NiHSRBrDugMfMcBEESEiAlJEkBnGdBAuojEIBEoxM+aMohgFhZGEBmeQomJsf62p4fvyAIGIOXf3v98euiM265GzXwUb5WmKFP38e0ea1Q9SJP77v7Rptf/+LhotFndn48LCOKU0A6pDOtNtYNEVxU5/3AcxBlZ05UALLlFFEWCKBXd9v06HTJ+I+/eOw8n1mZlhHAvRFeCifx4pgBVm9bVKWWtc+hABQiKIAzx0V0RYOUXUx3iTKjGsSBTQ+UjFJICqBWFQxIPRvc/kDTVmqrUQQgVS5COritFwP9IUEtsgj0BWbAyx9RRUg/qtv6Hm3eKAP+CFo/wsrRlQlULwuMeU9/oCiJKYq0nyMt0aBqY8PIAMTnD3uKlkUCsOY4IKbe2R60foSwBw6kw3yBF8WauwVweq0fAv7QwAXfkmCKRZZj9AfOGE4BfxC3CALDbWhlqYEP1BEJ6NvUeEFqukZk4PYOIPmNrgqCIAkJUUESBOJ7+UEPhJYgCGUYLis6OFbFYUAiiNHBtZH1QwrkgXe1ybgA5icCjj/GTzA/Ddxax0L4BzE/Zakq5slRAAAAAElFTkSuQmCC",
  Tv =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACEAAAAgCAYAAACcuBHKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAI6SURBVHgBxZg9SMNAFMdfRd2q1UUXISL4AWr9GB2Mo6LS0SpYJ3UQFAQdHOwsiLMuuumkCDpbBycRPxAEQVJaaHGxlraLDvVekpOmJr2XNK0/+KeUXHO/e3fXHvWAPXwsARY/i6S/53yyPLJE9LiOzHLFkicmxXKoi5aNZLNzs5QlswraiPIuRHEisu1S58VTFAIilRAojCwSCFRYgFdEshLAG0oVJDBXVhJ7VRKwnBbJzQ68jfX54FJPfniklVSNWv1VBhcYHmmBxQ2/+oq8PqdgVr6wai7riXCJEDiEjRomZzpAnmj77ZyTSX+JPh7gEj5wUAnsnJUcgsvd4G2oN23z+vwheswoXlBiAGxQXHLO7tYtdPU1q1XhJGJZ0eMGuIRP1JKXfCrYAZ29TYZ7yXgO1ucjII+3GQQQXBMEJKEElnxxs9+05Mf7L3Cw86S12ej/cz8ZywGFWlEDb2MdZNPfBgkcfXjlBu5u3tWpMRNAEnHhdKh4WBZA+7ktCa4BTIYJXZy8qSu/lIBgexbSjpV4oLTEUWMKCS51W7YnLEpOtAYv4JC5sUt1aswgbE/kGi8ogWfDCDgARzs1eMoW56OJBGlnPHAJ5BzKAHfI9NCZoSoJ2s44KnyD29SVoxz7rlBDaHtvZhV2Q8JGQmYSWA2lSgKHUAK5CgIKEE7eaxUUwHVH/sEM/7cABw8ciksCpCmwQgJtL5cjEAbCcaESMim9c4nycA/Ygx8FcW79YBxhFLSvYf73AJkf9LoVuimeywMAAAAASUVORK5CYII=",
  Ev =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAKfSURBVHgBvZdBaBNBFIb/BPFixNZLqRhdFCpCMYZ6UqHrQaGSao6tl+TUHhWEXnrQixexkIMH46XiwXiyCkHBixuwJw2pICpCqTXQ2lO1qZd6WOdNNulkMzuZbXbzwU82b3bnvZl583Y2An+YTAmms0yGI+IH028mi6nEtIQA6WO6w7TJZGtqhSmDALjp03FggdCoF7pw7Na806cWhhO5HbAq2M0Z5cjDcC4GoZyJ+RCdi8shJdsD5w2lZQGs6Dx88NB+X3YPkS++FPuE0RvwgHWOyenTMK/GMTTcj0L+K8qLG4gx+/afHdSY7j48z/+X32/Ael1F8fkyFBiOz1xEGL0hu/PIsRjyry5jMB6DHyjIudmPqlsspktR7JZVKVMzZ3w7J2jGKHgFJvmNOhdSqIPUxEnsFQq+A+nGDEgZHTuKbhgdi/P8UZCgAI57tY5Pto/+++dNrFf/atnJeWriBBT0R71aaPqHhg+32OZmP+CGWcT09bc88xs8vv+J28eTL/juEDnl6sNFn2cAg/EDbbZC/hv/Xfu5jdKbatMuOi0v/mp5ZuTiAFR4BkD73c3IhYGO1+7M77SDqBCtyhpkyfPgqclHS21ix1MzCb5cZBeD0WCJAqDjU0bnbnJA1VCGl70DFVqCl7IWymo3lGwyO1Hb+odiYRmWkBuEbMcIlBql+B0kBalehq80E7K2tYNryQV+LebIOkvKNeaIqt/te+eaARUefeGJK+4YAZr5ZOPPLSjeXmx6bbb+Nutc+ZZjAdvPrJTNKqDO27Fl2cM+Cclex22kexhABh486YHzHBTQUlRCdF6BBmEF0fFE7A4iF6DzHPZIFt3tDnrWRABkUS8cuo4taJb3CPxhoD4iOkUlBDt9mq86QVqof65r8R/69BGcefeY8QAAAABJRU5ErkJggg==",
  Cv =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACEAAAAgCAYAAACcuBHKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAIYSURBVHgBxZg7SPNAAMf/Ffm+pR/mc/GBlYDgJD5w08FbfVFHRaROujq52lkHBbcudVInHygOLtbBTfExuWiDBR8g1GpddIh38S5EqdeLubY/+Le5pkl+ubtcLgnBHwZNJ02UxuRlL2c0hzQpmidoxqRZpMnS2IpJ0hBowOAHtwMkyU/iV7BqTwcUEGE1GINPYvBX9aqZgyIjJTi4NzPFBEzoawJZiEzitAwCNj9Ro5DApGzD1rb/dmNzWKdIvJBE+qcNVlOD9vHjhJPu3jpdEllRG1VcgEByLbe21brLVAKaYAKTXomY7N+J+XPn+y7zit31a2gk6i2Uq0MWbJIQl7AhYWq2HY2RsLOcWLjA7U0e8eUep/ySe8Na4hJDoy1OU7Fyai9Da+wKinRV43N4ltLdW+/2hR26cyYxNNbiSpDBCBq4JIMMRECvJLcZi2CyPmEgAP9q/iBc8xcnRw9OnxGw2mPrFDCqoIFxsovp6D6GuzYcGUFff5PS9kzCQgDuMnmneQQnR/fwicUktM+AfPIkJCxUjjPRJ7ZRGdh81B0xt1AZkuyjmhdSPASKiMvx9ub1y+8vuXd3Xf75XbYLCwVagKC8Q3YcP3BQJoE0JJgozQT3e0wUobPEIkUnuoKREokoCwhM6H34Ifgl7A67FFBgEwEeA72YNCtQr5kslycqOw/BP4SnA1/nIhZNDp+jL3tFoHxj/ADKDQI436hjrwAAAABJRU5ErkJggg==",
  Nv =
    "data:image/png;base64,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",
  yc = () => {
    const [s, l] = k.useState(!1),
      c = () => {
        window.pageYOffset > 300 ? l(!0) : l(!1);
      },
      o = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    return (
      k.useEffect(
        () => (
          window.addEventListener("scroll", c),
          () => {
            window.removeEventListener("scroll", c);
          }
        ),
        []
      ),
      i.jsxs(i.Fragment, {
        children: [
          i.jsx("div", {
            className: "footer-area",
            style: {
              borderRadius: "40px 40px 0px 0px",
              backgroundColor: "#CCEC5D",
            },
            children: i.jsx("div", {
              className: "container",
              style: { paddingTop: "2rem", paddingBottom: "2rem" },
              children: i.jsxs("div", {
                className: "row footer-menu-custom",
                children: [
                  i.jsxs("div", {
                    className: "col-lg-5 col-md-12",
                    children: [
                      i.jsxs("div", {
                        className: "flex footer-menu-custom-logo",
                        style: {
                          alignItems: "center",
                          justifyContent: "start",
                        },
                        children: [
                          i.jsx("img", { src: Nv, alt: "Pictor Network" }),
                          i.jsx("a", {
                            href: "https://www.pictor-network.xyz/",
                            target: "_blank",
                            rel: "noopener",
                            children: i.jsx("img", {
                              style: { marginLeft: "2rem" },
                              src: jv,
                              alt: "Twitter",
                            }),
                          }),
                          i.jsx("a", {
                            href: "https://t.me/pictor_network",
                            target: "_blank",
                            rel: "noopener",
                            children: i.jsx("img", {
                              style: { marginLeft: "1rem" },
                              src: Tv,
                              alt: "Telegram",
                            }),
                          }),
                          // i.jsx("a", {
                          //   href: "https://discord.gg/5RHMK9xF4x",
                          //   target: "_blank",
                          //   rel: "noopener",
                          //   children: i.jsx("img", {
                          //     style: { marginLeft: "1rem" },
                          //     src: Ev,
                          //     alt: "Discord",
                          //   }),
                          // }),
                          // i.jsx("a", {
                          //   href: "https://www.linkedin.com/company/pictor-network",
                          //   target: "_blank",
                          //   rel: "noopener",
                          //   children: i.jsx("img", {
                          //     style: { marginLeft: "1rem" },
                          //     src: Cv,
                          //     alt: "LinkedIn",
                          //   }),
                          // }),
                        ],
                      }),
                      i.jsx("div", {
                        className: "footer-menu-custom-cpr",
                        style: { marginTop: "1rem" },
                        children: i.jsx("p", {
                          style: { color: "black", fontSize: "16px" },
                          children:
                            "© 2025 Pictor Network. All rights reserved.",
                        }),
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "col-lg-7 col-md-12 footer-menu-left",
                    style: {
                      alignItems: "center",
                      display: "flex",
                      justifyContent: "end",
                    },
                    children: i.jsx("div", {
                      className:
                        "widget single-footer-widget widget_nata_footer_menu_link",
                      children: i.jsxs("ul", {
                        id: "menu-footer-menu",
                        className: "single-footer-wid",
                        children: [
                          i.jsx("li", {
                            id: "menu-item-3280",
                            className:
                              "menu-item menu-item-type-custom menu-item-object-custom menu-item-3280",
                            children: i.jsx("a", {
                              target: "_blank",
                              rel: "noopener",
                              href: "https://docs.pictor.network/docs/company/",
                              children: "About Us",
                            }),
                          }),
                          i.jsx("li", {
                            id: "menu-item-1694",
                            className:
                              "menu-item menu-item-type-custom menu-item-object-custom menu-item-1694",
                            children: i.jsx("a", {
                              target: "_blank",
                              rel: "noopener",
                              href: "https://docs.pictor.network/",
                              children: "Documentation",
                            }),
                          }),
                          i.jsx("li", {
                            id: "menu-item-3281",
                            className:
                              "menu-item menu-item-type-custom menu-item-object-custom menu-item-3281",
                            children: i.jsx("a", {
                              target: "_blank",
                              rel: "noopener",
                              href: "https://dextools.io/app/en/ether/pair-explorer/0xcomingsoon",
                              children: "DexTools",
                            }),
                          }),
                          i.jsx("li", {
                            id: "menu-item-3282",
                            className:
                              "menu-item menu-item-type-custom menu-item-object-custom menu-item-3282",
                            children: i.jsx("a", {
                              target: "_blank",
                              rel: "noopener",
                              href: "https://app.uniswap.org/swap?inputCurrency=ETH&outputCurrency=0xcomingsoon",
                              children: "Uniswap",
                            }),
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              }),
            }),
          }),
          i.jsxs("div", {
            className: `go-top ${s ? "active" : ""}`,
            onClick: o,
            style: { cursor: "pointer" },
            children: [
              i.jsx("i", { className: "ri-arrow-up-s-fill" }),
              i.jsx("i", { className: "ri-arrow-up-s-fill" }),
            ],
          }),
        ],
      })
    );
  },
  Rv = "/assets/videos/Aggregator-CIrSzOOu.webm",
  Mv = () =>
    i.jsx("div", {
      className:
        "elementor-element elementor-element-4783926 e-flex e-con-boxed e-con e-parent e-lazyloaded",
      "data-id": "4783926",
      "data-element_type": "container",
      children: i.jsx("div", {
        className: "e-con-inner",
        children: i.jsx("div", {
          className:
            "elementor-element elementor-element-00e2591 elementor-widget elementor-widget-html",
          "data-id": "00e2591",
          "data-element_type": "widget",
          "data-widget_type": "html.default",
          children: i.jsx("div", {
            className: "elementor-widget-container",
            children: i.jsxs("div", {
              className: "pictor-section-3",
              children: [
                i.jsxs("div", {
                  className: "title",
                  children: [
                    i.jsx("h2", {
                      className: "title-md",
                      children: "Pictor Aggregator",
                    }),
                    i.jsx("p", {
                      style: { marginTop: "1rem" },
                      className: "heading-md",
                      children: "One-stop Access to global Render Farms",
                    }),
                  ],
                }),
                i.jsxs("video", {
                  id: "video-aggregator",
                  autoPlay: !0,
                  muted: !0,
                  loop: !0,
                  playsInline: !0,
                  children: [
                    i.jsx("source", { src: Rv, type: "video/webm" }),
                    "Your browser does not support the video tag.",
                  ],
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  Ov = "/assets/Vector-161-1-B4kP6ah2.png",
  Dv = "/assets/videos/universe_scene-CCnmgCf5.webm",
  zv = "/assets/videos/Grid-transparent2-2dxMqnhF.webm",
  _h =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG0AAABJCAYAAAA3xah2AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAKfSURBVHgB7Z0/a1NRGMaf1A4ZrMatCpXbRRQEFXEQBx0drO1oJ7t1EvQT5H4DBxed6mRHrYq4mQ6Okg6C4GJAUQeh0TooFOp5vbfW9E+SQkvOc97nBw/kJsvh/jg357znwltBd2ohMyGXQ86W1zWIvaYd0iqzENIoP+8KEzMXsqYMLHMhGfpkKmQZGPigFeBD6aMr9QgGqmxNHTswFeFglY3cxCYyFFORYfBes1x6woFS2t2QKxAxU0WxQFyoYGOWCQ6ODKGP1YmIihmTNgnBxKRJyyCYyOw/bQ2CiiEIOiSNEEkjRNIIkTRCJI0QSSNE0giRNEJcSDt/qYb83klMz44hBZIvYx0dq+JZ8+K/6+fzX5Hfegdmkp9px45XO66vTY+GWXcKzCQv7f3bn/j88VfHd+zikpe28n0Vs9ebSYlzsRD5EoSlJM7Nkj8lca72aamIc7e5TkGcy4oIuzi3ZSxmca5rj6zi3BeMGcUNI0Imwg2rR3DDTJwRW61SRzM9MHF2ShATktYHI4fjeiBJWg+s4Nx48Q0xodfCAyOHhvHg6TmcOH2w43sTZouUlR+riAn3M41NmOFaGqMww600VmGGS2nMwgx30tiFGa6kpSDMcCMtFWGGC2kpCTNcbK4fNS4kI8xIfqZZsTclYYaL9x7/h12Y4eLxOHFj9O8Ry5vXbczf/0QtzFDBmBAdzRAiaYRIGiGSRoikESJphEgaIZJGiKQRYtJaEEy0JY2PJZO2CMHEohWMrS9aE4KFcZtpSyiarIn4eRjSqpQXGYrZpi6EcTMe0lpvEGTtDX+HXIWIlTshL7f7IQdHWypvydGDPIJBKkWsZ9pt9EkW8hgY+KA95xV26ANUQXcyFKbPQE3x9pv1tsm2b34CrejT4g/FPClpx7j3rwAAAABJRU5ErkJggg==",
  Bv = () =>
    i.jsx("div", {
      className:
        "elementor-element elementor-element-77a6299 e-flex e-con-boxed e-con e-parent e-lazyloaded",
      "data-id": "77a6299",
      "data-element_type": "container",
      children: i.jsx("div", {
        className: "e-con-inner",
        children: i.jsx("div", {
          className:
            "elementor-element elementor-element-1083fbf elementor-widget elementor-widget-html",
          "data-id": "1083fbf",
          "data-element_type": "widget",
          "data-widget_type": "html.default",
          children: i.jsx("div", {
            className: "elementor-widget-container",
            children: i.jsx("div", {
              className: "pictor-section-4 w-full",
              children: i.jsx("div", {
                className: "section-4-bg-1 w-full",
                children: i.jsx("div", {
                  className: "section-4-bg-2 w-full",
                  children: i.jsxs("div", {
                    className: "section-4-bg-3 w-full",
                    children: [
                      i.jsx("img", {
                        src: Ov,
                        alt: "Background",
                        style: { width: "100%" },
                      }),
                      i.jsxs("div", {
                        className: "section-4-ctn",
                        children: [
                          i.jsx("h2", {
                            className: "title-md",
                            children: "Access Global GPU Power with One Click",
                          }),
                          i.jsxs("p", {
                            style: { opacity: "40%" },
                            className: "heading-sm",
                            children: [
                              "The Internet of GPUs in your hands",
                              i.jsx("br", {}),
                              "Instant, on-demand, and permissionless",
                            ],
                          }),
                          i.jsxs("div", {
                            className: "btn-group",
                            style: {width:'100%'},
                            children: [
                              i.jsx("div", {
                                className: "btn-over-lay",
                                children: i.jsx("p", {
                                  className: "heading-md",
                                  children: "Cheaper",
                                }),
                              }),
                              i.jsx("div", {
                                className: "btn-over-lay",
                                children: i.jsx("p", {
                                  className: "heading-md",
                                  children: "Faster",
                                }),
                              }),
                              i.jsx("div", {
                                className: "btn-over-lay",
                                children: i.jsx("p", {
                                  className: "heading-md",
                                  children: "Safer",
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      i.jsx("div", {
                        className: "section-4-icon",
                        children: i.jsx("div", {
                          className: "relative",
                          children: i.jsxs("video", {
                            id: "video-mascot",
                            autoPlay: !0,
                            muted: !0,
                            loop: !0,
                            playsInline: !0,
                            children: [
                              i.jsx("source", { src: Dv, type: "video/webm" }),
                              "Your browser does not support the video tag.",
                            ],
                          }),
                        }),
                      }),
                      i.jsxs("div", {
                        className: "section-4-btn-render-now",
                        children: [
                          i.jsx("h3", {
                            style: { fontWeight: "bold" },
                            className: "heading-md text-black",
                            children: "Coming Soon",
                          }),
                          i.jsx("img", {
                            src: _h,
                            alt: "Render",
                            style: { width: "60px", marginLeft: "40px" },
                          }),
                        ],
                      }),
                      i.jsx("div", {
                        className: "section-4-bg-4",
                        children: i.jsxs("video", {
                          id: "video-grid-transparent",
                          autoPlay: !0,
                          muted: !0,
                          loop: !0,
                          playsInline: !0,
                          children: [
                            i.jsx("source", { src: zv, type: "video/webm" }),
                            "Your browser does not support the video tag.",
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          }),
        }),
      }),
    }),
  Uv =
    "data:image/png;base64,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",
  kv =
    "data:image/png;base64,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",
  Lv =
    "data:image/png;base64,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",
  Hv =
    "data:image/png;base64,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",
  Yv =
    "data:image/png;base64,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",
  Gv =
    "data:image/png;base64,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",
  qv =
    "data:image/png;base64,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",
  Vv =
    "data:image/png;base64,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",
  Qv =
    "data:image/png;base64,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",
  Xv =
    "data:image/png;base64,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",
  Wv =
    "data:image/png;base64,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",
  Iv = () =>
    i.jsx("div", {
      className:
        "elementor-element elementor-element-27a05cd e-flex e-con-boxed e-con e-parent e-lazyloaded",
      "data-id": "27a05cd",
      "data-element_type": "container",
      children: i.jsx("div", {
        className: "e-con-inner",
        children: i.jsx("div", {
          className:
            "elementor-element elementor-element-5d5f58f elementor-widget elementor-widget-html",
          "data-id": "5d5f58f",
          "data-element_type": "widget",
          "data-widget_type": "html.default",
          children: i.jsx("div", {
            className: "elementor-widget-container",
            children: i.jsxs("div", {
              className: "w-full flex items-center",
              style: { flexWrap: "wrap", gap: "10px" },
              children: [
                i.jsx("img", {
                  src: Uv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
                i.jsx("img", {
                  src: kv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
                i.jsx("img", {
                  src: Lv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
                i.jsx("img", {
                  src: Hv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
                i.jsx("img", {
                  className: "sw-not-support",
                  src: Yv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
                i.jsx("img", {
                  className: "sw-not-support",
                  src: Gv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
                i.jsx("img", {
                  className: "sw-not-support",
                  src: qv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
                i.jsx("img", {
                  className: "sw-not-support",
                  src: Vv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
                i.jsx("img", {
                  className: "sw-not-support",
                  src: Qv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
                i.jsx("img", {
                  className: "sw-not-support",
                  src: Xv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
                i.jsx("img", {
                  className: "sw-not-support",
                  src: Wv,
                  alt: "Software",
                  style: { margin: "5px" },
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  Zv = "/assets/Group-9075-1-D1p5dmz6.png",
  Kv = "/assets/Group-9076-CaJtlRtQ.png",
  Jv = "/assets/triangle-3-DfHZHGwa.png",
  Pv =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAbCAYAAACAyoQSAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAFSSURBVHgB3ZVNccQwDIV1KIBAMIRACIRlkDJoGWwYbBlkGewUQcKgZeAyWAiv8sSZuG5sS55tDv1mdEkkPf9IMlECAB3bQEfCgiPbnY6CxQw2OjoCFjoHohP9NSzygt+4RRh6JL5oLu4OkefGdsrlkQq6+/uEHLewfidPo64Bdm7Zrmw2IfaWS8j/nlc/0uJ3Hgu3grgpOImGtGC545VR4G+iRb5SDdiKygh8x0jUUg0cOLDNAr8z9rmQFizVmG2P4B5TWLa+6o4jIUk/7zHmNpESPOEx6FoKS5W6fpyg4wtLjTSpxKLz9wu4FsRGSCaU2HHzbxOCgzSHS2KhfM780YXMmuDwWesUcU0k2kuCXCvcosC7P+ri3PU5Jh9XnkaCYnDixf7CNq+Ls3oNWFshbHrrv4mniY83pAE/XxdDSlA77jjwQ3xElTztfHtnm+m/8Q19I5BH6SQVQgAAAABJRU5ErkJggg==",
  Fv = () =>
    i.jsx("div", {
      className:
        "elementor-element elementor-element-816bf8d e-flex e-con-boxed e-con e-parent e-lazyloaded",
      "data-id": "816bf8d",
      "data-element_type": "container",
      id: "pss-5",
      "data-settings": '{"background_background":"classic"}',
      children: i.jsxs("div", {
        className: "e-con-inner",
        children: [
          i.jsx("div", {
            className:
              "elementor-element elementor-element-bff452e elementor-widget elementor-widget-html",
            "data-id": "bff452e",
            "data-element_type": "widget",
            "data-widget_type": "html.default",
            children: i.jsx("div", {
              className: "elementor-widget-container",
              children: i.jsx("div", {
                className: "section-2-title",
                children: i.jsx("h2", {
                  className: "title-md",
                  children: "Key Features",
                }),
              }),
            }),
          }),
          i.jsxs("div", {
            className:
              "elementor-element elementor-element-566ff8b e-grid e-con-full e-con e-child",
            "data-id": "566ff8b",
            "data-element_type": "container",
            children: [
              i.jsx("div", {
                className:
                  "elementor-element elementor-element-a7c3305 elementor-widget elementor-widget-html",
                "data-id": "a7c3305",
                "data-element_type": "widget",
                "data-widget_type": "html.default",
                children: i.jsx("div", {
                  className: "elementor-widget-container",
                  children: i.jsxs("div", {
                    className: "pictor-section-5-item",
                    children: [
                      i.jsx("h2", {
                        className: "heading-xl",
                        children: "3D Rendering",
                      }),
                      i.jsx("p", {
                        children:
                          "Essential tools and resources to efficiently manage and execute complex 3D rendering projects with precision",
                      }),
                      i.jsx("div", {
                        className: "section-5-img",
                        children: i.jsx("img", {
                          src: Zv,
                          alt: "3D Rendering",
                        }),
                      }),
                    ],
                  }),
                }),
              }),
              i.jsx("div", {
                className:
                  "elementor-element elementor-element-f38fa70 elementor-widget elementor-widget-html",
                "data-id": "f38fa70",
                "data-element_type": "widget",
                "data-widget_type": "html.default",
                children: i.jsx("div", {
                  className: "elementor-widget-container",
                  children: i.jsxs("div", {
                    className: "pictor-section-5-item",
                    children: [
                      i.jsxs("h2", {
                        className: "heading-xl",
                        children: [
                          "Ultra Render AI",
                          i.jsx("img", {
                            className: "utr-rdai-icon",
                            src: Pv,
                            alt: "AI",
                            style: { marginTop: "-30px" },
                          }),
                        ],
                      }),
                      i.jsx("p", {
                        children:
                          "Cutting-edge AI tool for image upscaling and video enhancements, delivering unmatched 3D visuals",
                      }),
                      i.jsx("div", {
                        className: "section-5-img-1",
                        children: i.jsx("img", { src: Jv, alt: "Triangle" }),
                      }),
                      i.jsx("div", {
                        className: "section-5-img-2",
                        children: i.jsx("img", {
                          src: Kv,
                          alt: "AI Enhancement",
                        }),
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
        ],
      }),
    }),
  _v = "/assets/NetworkMap-Dz2cjbUW.png",
  $v = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("div", {
          className:
            "elementor-element elementor-element-822fa8f e-flex e-con-boxed e-con e-parent e-lazyloaded",
          "data-id": "822fa8f",
          "data-element_type": "container",
          children: i.jsx("div", {
            className: "e-con-inner",
            children: i.jsx("div", {
              className:
                "elementor-element elementor-element-6f95ba5 elementor-widget elementor-widget-html",
              "data-id": "6f95ba5",
              "data-element_type": "widget",
              "data-widget_type": "html.default",
              children: i.jsx("div", {
                className: "elementor-widget-container",
                children: i.jsx("div", {
                  className: "section-2-title",
                  children: i.jsx("h2", {
                    className: "title-md",
                    children: "Network Map",
                  }),
                }),
              }),
            }),
          }),
        }),
        i.jsx("div", {
          className:
            "elementor-element elementor-element-be06f49 e-flex e-con-boxed e-con e-parent e-lazyloaded",
          "data-id": "be06f49",
          "data-element_type": "container",
          children: i.jsx("div", {
            className: "e-con-inner",
            children: i.jsx("div", {
              className:
                "elementor-element elementor-element-68eca89 elementor-widget elementor-widget-image",
              "data-id": "68eca89",
              "data-element_type": "widget",
              "data-widget_type": "image.default",
              children: i.jsx("div", {
                className: "elementor-widget-container",
                children: i.jsx("img", {
                  fetchPriority: "high",
                  decoding: "async",
                  src: _v,
                  className: "attachment-full size-full",
                  alt: "Network Map",
                }),
              }),
            }),
          }),
        }),
      ],
    }),
  ex =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOUAAAAgCAYAAADt7L8RAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAA8wSURBVHgB7ZwLcFXFGcc3IYTAKIkZ8VFQQ6117CAaeakV5KEGwyMhoIJPGBylVQs+qlJfV8FU0FZw1KoooNa2RhJCIEgBCUEtYiGpUi0FhYBQcIIQXk3CI/H3hT03e0/OvTk3uZBAzn/mZPfs+Xb322/32/32272JUg3A3LlzE1q3bv1QVVVVR6fvMTEx41JTUyvNtEWLFiVWVlbeHxUV1UmFgaFDh45RHjy0IMSoMJGVlRUbHR1dfOTIkSSn7yjdf+wKmZub2xuFzCOaUF1drcLAJuXBQwtDtAoTcXFx6QRJwb6zeq4w330+XzSK+g7RBBUmUOAFyoOHFoawlRIMD/WxVatWeeZ7cnLybSqEEocCZvDflQcPLQxhKyWr15XBvrEibhwyZMhCW/K9qmEoGTx4cL7y4KGFIaw95cKFC9sfPnx4qdM3zNZtPC+YaTk5OVcTdFcNw3jlwUMLRJQ6hsjLy5vPyjpYhYc9KPfDw4YNe0N58NACccyUct68eRkE2TWVREVVomg7QtFDc4Qgj/BNjkG+Ui6BZ3cEeWapBiAtLe1U8t9O/lcMPsZSf5ZqhpCjKDzfi4leZKUx6f0Az9fQlm9C5Etir18IbaKVRp4SPOi9mfzKlLu6B1D3TeTrRTlnkdSO8BrCFNJ+a5TbbOV3oiDsIxE30Ao5C0UsJJzSpk2bTzkm2auOAagjhgF3imo4Ynn8+RlosaqZQhQI2YrjTOR6pqShBMJ7zqxZs3qOGTOmwp5HvN/gHdp1rpG87+DBgxkjRoyoVyH1RCBKdq28m0dapLdG/ieM/E4UhKWU+tJABvvKs+gQ/ypLx7SiM6TzT+d1KM85PJMYRE8qDxEFK+J/UcyxRM3joosTExNnEN5mp8f77SPobUt+GIXcoFyACe+P9O211jvxzWLVVB9FlfIQcbhWSvaHd9MJL2DynEKnBMyY8i6PgTkMniZRSPhYAI9r1EkMZJuP2f0MbTVlfCt9VITp+KKVgPLeQPCEmZc8mdC85qIaNX/+/AuYcP03qujz8enp6S+ZNKzQRQkJCX4HX1lZWYXy0Ci4UkrZk9Ah0hmuTBM68lHVRIDPfFZoV4POLcSLzJmpXJoYSPlxDGw5ShLTbw0TQB715Vq0BQUFcfv27ZsBTY1sxSuNEj1klpednd0pNjb2eTMNumrobjbTUKpTKef1KD3jUde3KMXjEid8CsXsyqd0Vdv2qfD6WUZGxkrpM5KmmuXxfWVxcfETqh6Q91La+wg8JZnpWELDUNQrrPfKysrHaEd3eBhmpaGgrxMsh7fJrLLn6+Qyjsp+pcu+nvQH4eV8LcdS4u9T1rs33nhjHb+DePwrKipugp8B0PWSPLJCE5bC3zLiryH/Eose/toRvKVq5fo2cl0kVh713gO97IvjdRlfi2nO0dvbTnLIysqKb9u27WjKuJ7XC626iX8n40z4Nuu2AxmkUP4t0PU2+N5BecuxNmdgrWx0yud2pZSOd6WQVLwGRr9VJwH0fupVoqNMy0DHZY/Wle9jUJ5VCHqkdFC/fv0qWLG68t7VKGey6VBhcAwUent9dOJMlG2pUc+VZt10aIBHmvdxBF14fqaTYuDnrwzMX1K+nPEmGeRbUOpR7DHdmJwJTvzBR19TDijkK9JO+PDTUn++DoWHvjq5RP4gl5fIf59VhiHHbvgdfk37+9D+76yykGsyg/d95HWBLY+ESdTbg+dByvWx+j+rs7Wz8V4oExT8FEgeexnIJJV6uqK4D5ptZXIbSL1vmve7jbZL3aJomQsWLPCh1JPMvHPmzPkp27zZRHsH4ftyvj9KP/mYrJ5WNrhSSpi71e2dVRo/04ozy7Wh0Z1pmGtHDJ2wbfjw4dtVMwBtySHo54K0F7TL6KBudNBumQkRvF8pmeX7EuQa5d7nJE/SZMXxKyVl9LeRzDFfGEjfMyCvI1+R0tcYyXMe9f9bBV5rrILmeuS6WTURUIzRopAhSGSwyorVX9MnEeTaHFROiIFmMor1MfJY4UTA+J1jKWQQPED+QvLX3EaTyYDgfZ72KjSiGd/PwOs+Jt1pkpCfn38eY/gj5eIWG/3kYyKqYCKaYqbXq5SyWtCgy5QLyNIMkzU3ehgsEw4dOpRJtK0KAwxgMXMaY36Ope6U+ogQyBKE8Wqw7zKIVKBC7kEO76FQRTr/JcTTjEHTmbY/RiimqsjgN0Zd1ymtlHTCL8jjV1jiC5FbqsQp72bM3/GstoflnfSehvLujouL+4edT1aITQyiu4iaxxD2e8Y+2vq1cgn6bR1m2wS9MqYbn96Cx7XWS3l5+RZWS1dlohgyEYnSrCIso21nE5cz7CSDrC8mYwfM2FLqkRXEr5DQF5Hvb8iylLLEoSiyv8rI+zueOkpJvougS9Z9t147qC4hPeC6KN9Ehnk6TzY07Y0yvuK9gHCbPlZK4/m5kXcS42W2WEMo5GNGm/ZCPwVP9wxpk/yYgxUyFfoXLRrKnEje101Lys1K2Ve5PM9EYI+ICadnxRdVw7BaNQ7dqdvNLaLvQ31EcAE3ihiol9n3ACi/ODi+ULVKcKeYqgzoT9gHiWLVyBfBDzKy3WnEN4kJRJiq3xMOHDgg3uscPRlebdCuTklJOaAcwAz/AYq5TOlVxgTlF6O4k1QY0Hu76fAQhRz8Skl8AeZWrknLJOOmSBnIy+Ez4Gd4DNJnMVv/SdT6OV8UE8/FhMtkojLM9h1FRUU9TNObvK9AuxmaDjop2alivo+VbQCT0ioz3TxHFzB2a/LTp/2h72ylU/dKFop+tl8+PUz+vxCO0u+noGz9kZf0wS1G3mm0OdN6R64HCXKpYzd1LNfJ8Tx38Ey36Nzcfb20nu9VegbsT8Pl1yAyKzbU87qVRjRWKRsNcS4oo91y3uq0KWewbxFHgpEUz8DtLMpDhxRaibKaskc5Q+LWqqjjhR07dvyccKdRV40SUM7lKnAyzFFBgNks1kV/p2+ySjAIxqqmRXusiOn2RFF+2hug1bxH618WTUYGE+Qh+QH7Xpi85QTmJZMzUNRW9jpo/wa7Qgrou7kqcGJup+m7mXTwPdX+U0QB/IlS/mA98N2ecd/FKkeX1RPl/ZP9UbXKbJV1lvle70rJyucj8CmXYLboZs404QDmlqpGgjI+IfjGBeknwT7gCUxkMPjfiZeq4Ag4gIdWPI7F4hmElwFWOrPtFSjmeqIXGuTLunfvfoiO+kwdNeWkI4fob8m2cpcrB8jei4HznANPfhOWMv+A86EgmLfvOMHxogLtqmOxaAWcznFLHOevPZHjBcgoU/bLtOVsMX0JO/EE+Co6dOgQtX///oCyoHX8TS7p1ZRZbk+n3840+z4Y3yi1nBOfbqbp22Vm0kCnvHZ/Au+tzfeI3+hhtrjXrVPIhmoaNEU1ErJ3YLVt1JEICnSIzjGT4tzmRUGsTpzPY3kExYElRwCnGaQ7qWeejstexrojnKDPB3sYtOswG9fZ62JF74BZXaAMhwR1bICHnvJDdFW7t4ln77eUo5g+OHu2qhMA4hElmM2T7ODBVGHgSDjEyG2f+c54jneik2MjaP0WCP0lprB9RZV98U5VPz43XyKqlNpjNlI1DJOdBl5TAD62MSjEA3y2TrpK9nhO90TF2WO+s7cQz6ecI66lDP+KBV0XmYGtAUUnfmhdPST+gT56sfag4m4/zRiEhU58ouhiCiUZSdtQyOuETxQ7Xf/gvL0uozO8yRmif38rbSKYYON/U7Bzu+MFOWuEd5mwknSSrGgig7XaSbSZdm5FYcTjWd/2KlwEOMSoT1a7eXYi+ktuT/l/lggvy+XSim2l3MkC8bI9L+OiD3T+oxBkLhOBXzEjqpQwNlEO11V42E8HTGtuV/JkxUVw1qG/nFcuQphTWZn+RTurZO9IulzENgfFkkGDBu0wysiljNESJ0zk/SfWN8rwd7S+0yrnezUKjjzkWlwXo9y5dv4YuE9BZ//B+ZPWYTYTyxco3Xj4nGXwI2dykxgoTxjtesosgPbJ4G9SpdTe6STjfS6T3C0mDe0Qz3ikFVK2LotxPpnm/zj25HHI5U342E4/noESDSEeMJnhYS1me1AC7Uq+1VywgPYBtiyLMzIy1lt01kQonm1V274ZZlkRU0oGyXgGyV1UUMKAe5VZQ/6Pzy7icaTFVh+9GxtgrMO0bJA3uf2lwvEEpmUmvN0A3+fppF482XRIsCx76bhxtjRZqUbruLmi/o89SbZJSD0vI480HRdvnDXlliPDj01aBuQgOeOy5X+egTvTTEOus9nnyI2be4zkxxkoqxkodWb/5gLastt8l705g9lHKJOh3LO+ingfwj/z+VYVQeBA2oN8fUSnGfyMZjyMNt6Vjd/Z1n6dfnkS3pbo9M70ndxV3kpaud47yj7U3AuXcLS0zCzPlVKKOcFglNkimgJq8sBkFRXGoHhdCUfCzB1U+hx7l98fq1+EHE/IJQCEKccTphkVDHt4brc7UpBRLvKZaSemgxbb01i9PmKWtWZovw2ETD9m1fu/9a63CC/bytvIYPUpBzCDj+foQI6Jellp9Nfb9OnlmL/N8p6qXLpHFl9W157nnmmt6Ib5/wxBK5u5GKn6pzOZiUPpERfkS+DpfutFbmTRR0/bLJBOQfbBO6hjsP16YcgjEQRzH89GBHCAZV1WtVKW9u3y0LHiNdtG+KE6es7yBgxNPBkU0gKd86V4TRHoRBn49u+kyXlTJhNWF+s2iAlRbL6vtKc7neGKNxC8a08XxbbiclQj18WUMUmQrwzFH2Aqrgk6nM9HRspZn5Ecr6/hhf3PzI4X4FkuB2Q7fBJH1V1y91cdQ1C+3N+Wa3xyEaTO1UR4+5RgFBZPit3SkxML+kkmQdGNgw7F70T+orgXO/12OOg0IxcAzP1IKMg5G0LsEepy7skAZs9zxCWPQA8jm10yOTmdYXmIHDiDPY2xdT6rupiuu5pijMkPA7ASz2WcnyqOJibh3XLF0U1esTJZ0CSvXIg/QN69+B1CXneMCsGIeEIvVO7wBkzerTx48NBoOJqvmKxy19WtQoqJ9Z7y4MFDROColJgLfZR7lLAcr1AePHiICByVEts3TbkEChzWZWcPHjyERh2llF/OE/RwkXe/eB4575qpPHjwEDHUOacsLS2twqt4s9x6l4Na/W8tav4xlhzeEspPksSlu6I5Hvp78ODBgwcPEcWPOm/FtS3jnywAAAAASUVORK5CYII=",
  tx = "/assets/partner2-DDbnLKnO.png",
  nx = "/assets/partner3-If0MEIwX.png",
  ax = "/assets/partner4-CCzG5H6U.png",
  ix = "/assets/partner5-ZMXRDsvs.png",
  lx = "/assets/partner6-DZfJ8dcf.png",
  sx = "/assets/partner8-DSmi1f9A.png";
function Rh(s) {
  return (
    s !== null &&
    typeof s == "object" &&
    "constructor" in s &&
    s.constructor === Object
  );
}
function gc(s, l) {
  s === void 0 && (s = {}), l === void 0 && (l = {});
  const c = ["__proto__", "constructor", "prototype"];
  Object.keys(l)
    .filter((o) => c.indexOf(o) < 0)
    .forEach((o) => {
      typeof s[o] > "u"
        ? (s[o] = l[o])
        : Rh(l[o]) &&
          Rh(s[o]) &&
          Object.keys(l[o]).length > 0 &&
          gc(s[o], l[o]);
    });
}
const $h = {
  body: {},
  addEventListener() {},
  removeEventListener() {},
  activeElement: { blur() {}, nodeName: "" },
  querySelector() {
    return null;
  },
  querySelectorAll() {
    return [];
  },
  getElementById() {
    return null;
  },
  createEvent() {
    return { initEvent() {} };
  },
  createElement() {
    return {
      children: [],
      childNodes: [],
      style: {},
      setAttribute() {},
      getElementsByTagName() {
        return [];
      },
    };
  },
  createElementNS() {
    return {};
  },
  importNode() {
    return null;
  },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: "",
  },
};
function Ut() {
  const s = typeof document < "u" ? document : {};
  return gc(s, $h), s;
}
const rx = {
  document: $h,
  navigator: { userAgent: "" },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: "",
  },
  history: { replaceState() {}, pushState() {}, go() {}, back() {} },
  CustomEvent: function () {
    return this;
  },
  addEventListener() {},
  removeEventListener() {},
  getComputedStyle() {
    return {
      getPropertyValue() {
        return "";
      },
    };
  },
  Image() {},
  Date() {},
  screen: {},
  setTimeout() {},
  clearTimeout() {},
  matchMedia() {
    return {};
  },
  requestAnimationFrame(s) {
    return typeof setTimeout > "u" ? (s(), null) : setTimeout(s, 0);
  },
  cancelAnimationFrame(s) {
    typeof setTimeout > "u" || clearTimeout(s);
  },
};
function $e() {
  const s = typeof window < "u" ? window : {};
  return gc(s, rx), s;
}
function ox(s) {
  return (
    s === void 0 && (s = ""),
    s
      .trim()
      .split(" ")
      .filter((l) => !!l.trim())
  );
}
function cx(s) {
  const l = s;
  Object.keys(l).forEach((c) => {
    try {
      l[c] = null;
    } catch {}
    try {
      delete l[c];
    } catch {}
  });
}
function ep(s, l) {
  return l === void 0 && (l = 0), setTimeout(s, l);
}
function ms() {
  return Date.now();
}
function ux(s) {
  const l = $e();
  let c;
  return (
    l.getComputedStyle && (c = l.getComputedStyle(s, null)),
    !c && s.currentStyle && (c = s.currentStyle),
    c || (c = s.style),
    c
  );
}
function dx(s, l) {
  l === void 0 && (l = "x");
  const c = $e();
  let o, d, f;
  const m = ux(s);
  return (
    c.WebKitCSSMatrix
      ? ((d = m.transform || m.webkitTransform),
        d.split(",").length > 6 &&
          (d = d
            .split(", ")
            .map((g) => g.replace(",", "."))
            .join(", ")),
        (f = new c.WebKitCSSMatrix(d === "none" ? "" : d)))
      : ((f =
          m.MozTransform ||
          m.OTransform ||
          m.MsTransform ||
          m.msTransform ||
          m.transform ||
          m
            .getPropertyValue("transform")
            .replace("translate(", "matrix(1, 0, 0, 1,")),
        (o = f.toString().split(","))),
    l === "x" &&
      (c.WebKitCSSMatrix
        ? (d = f.m41)
        : o.length === 16
        ? (d = parseFloat(o[12]))
        : (d = parseFloat(o[4]))),
    l === "y" &&
      (c.WebKitCSSMatrix
        ? (d = f.m42)
        : o.length === 16
        ? (d = parseFloat(o[13]))
        : (d = parseFloat(o[5]))),
    d || 0
  );
}
function os(s) {
  return (
    typeof s == "object" &&
    s !== null &&
    s.constructor &&
    Object.prototype.toString.call(s).slice(8, -1) === "Object"
  );
}
function fx(s) {
  return typeof window < "u" && typeof window.HTMLElement < "u"
    ? s instanceof HTMLElement
    : s && (s.nodeType === 1 || s.nodeType === 11);
}
function mt() {
  const s = Object(arguments.length <= 0 ? void 0 : arguments[0]),
    l = ["__proto__", "constructor", "prototype"];
  for (let c = 1; c < arguments.length; c += 1) {
    const o = c < 0 || arguments.length <= c ? void 0 : arguments[c];
    if (o != null && !fx(o)) {
      const d = Object.keys(Object(o)).filter((f) => l.indexOf(f) < 0);
      for (let f = 0, m = d.length; f < m; f += 1) {
        const g = d[f],
          y = Object.getOwnPropertyDescriptor(o, g);
        y !== void 0 &&
          y.enumerable &&
          (os(s[g]) && os(o[g])
            ? o[g].__swiper__
              ? (s[g] = o[g])
              : mt(s[g], o[g])
            : !os(s[g]) && os(o[g])
            ? ((s[g] = {}), o[g].__swiper__ ? (s[g] = o[g]) : mt(s[g], o[g]))
            : (s[g] = o[g]));
      }
    }
  }
  return s;
}
function cs(s, l, c) {
  s.style.setProperty(l, c);
}
function tp(s) {
  let { swiper: l, targetPosition: c, side: o } = s;
  const d = $e(),
    f = -l.translate;
  let m = null,
    g;
  const y = l.params.speed;
  (l.wrapperEl.style.scrollSnapType = "none"),
    d.cancelAnimationFrame(l.cssModeFrameID);
  const p = c > f ? "next" : "prev",
    x = (A, R) => (p === "next" && A >= R) || (p === "prev" && A <= R),
    b = () => {
      (g = new Date().getTime()), m === null && (m = g);
      const A = Math.max(Math.min((g - m) / y, 1), 0),
        R = 0.5 - Math.cos(A * Math.PI) / 2;
      let j = f + R * (c - f);
      if ((x(j, c) && (j = c), l.wrapperEl.scrollTo({ [o]: j }), x(j, c))) {
        (l.wrapperEl.style.overflow = "hidden"),
          (l.wrapperEl.style.scrollSnapType = ""),
          setTimeout(() => {
            (l.wrapperEl.style.overflow = ""), l.wrapperEl.scrollTo({ [o]: j });
          }),
          d.cancelAnimationFrame(l.cssModeFrameID);
        return;
      }
      l.cssModeFrameID = d.requestAnimationFrame(b);
    };
  b();
}
function Bt(s, l) {
  l === void 0 && (l = "");
  const c = $e(),
    o = [...s.children];
  return (
    c.HTMLSlotElement &&
      s instanceof HTMLSlotElement &&
      o.push(...s.assignedElements()),
    l ? o.filter((d) => d.matches(l)) : o
  );
}
function hx(s, l) {
  const c = [l];
  for (; c.length > 0; ) {
    const o = c.shift();
    if (s === o) return !0;
    c.push(
      ...o.children,
      ...(o.shadowRoot ? o.shadowRoot.children : []),
      ...(o.assignedElements ? o.assignedElements() : [])
    );
  }
}
function px(s, l) {
  const c = $e();
  let o = l.contains(s);
  return (
    !o &&
      c.HTMLSlotElement &&
      l instanceof HTMLSlotElement &&
      ((o = [...l.assignedElements()].includes(s)), o || (o = hx(s, l))),
    o
  );
}
function ys(s) {
  try {
    console.warn(s);
    return;
  } catch {}
}
function gs(s, l) {
  l === void 0 && (l = []);
  const c = document.createElement(s);
  return c.classList.add(...(Array.isArray(l) ? l : ox(l))), c;
}
function mx(s, l) {
  const c = [];
  for (; s.previousElementSibling; ) {
    const o = s.previousElementSibling;
    l ? o.matches(l) && c.push(o) : c.push(o), (s = o);
  }
  return c;
}
function yx(s, l) {
  const c = [];
  for (; s.nextElementSibling; ) {
    const o = s.nextElementSibling;
    l ? o.matches(l) && c.push(o) : c.push(o), (s = o);
  }
  return c;
}
function Mn(s, l) {
  return $e().getComputedStyle(s, null).getPropertyValue(l);
}
function vs(s) {
  let l = s,
    c;
  if (l) {
    for (c = 0; (l = l.previousSibling) !== null; )
      l.nodeType === 1 && (c += 1);
    return c;
  }
}
function np(s, l) {
  const c = [];
  let o = s.parentElement;
  for (; o; ) l ? o.matches(l) && c.push(o) : c.push(o), (o = o.parentElement);
  return c;
}
function sc(s, l, c) {
  const o = $e();
  return (
    s[l === "width" ? "offsetWidth" : "offsetHeight"] +
    parseFloat(
      o
        .getComputedStyle(s, null)
        .getPropertyValue(l === "width" ? "margin-right" : "margin-top")
    ) +
    parseFloat(
      o
        .getComputedStyle(s, null)
        .getPropertyValue(l === "width" ? "margin-left" : "margin-bottom")
    )
  );
}
function $t(s) {
  return (Array.isArray(s) ? s : [s]).filter((l) => !!l);
}
function xs(s, l) {
  l === void 0 && (l = ""),
    typeof trustedTypes < "u"
      ? (s.innerHTML = trustedTypes
          .createPolicy("html", { createHTML: (c) => c })
          .createHTML(l))
      : (s.innerHTML = l);
}
let Zo;
function gx() {
  const s = $e(),
    l = Ut();
  return {
    smoothScroll:
      l.documentElement &&
      l.documentElement.style &&
      "scrollBehavior" in l.documentElement.style,
    touch: !!(
      "ontouchstart" in s ||
      (s.DocumentTouch && l instanceof s.DocumentTouch)
    ),
  };
}
function ap() {
  return Zo || (Zo = gx()), Zo;
}
let Ko;
function vx(s) {
  let { userAgent: l } = s === void 0 ? {} : s;
  const c = ap(),
    o = $e(),
    d = o.navigator.platform,
    f = l || o.navigator.userAgent,
    m = { ios: !1, android: !1 },
    g = o.screen.width,
    y = o.screen.height,
    p = f.match(/(Android);?[\s\/]+([\d.]+)?/);
  let x = f.match(/(iPad).*OS\s([\d_]+)/);
  const b = f.match(/(iPod)(.*OS\s([\d_]+))?/),
    A = !x && f.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
    R = d === "Win32";
  let j = d === "MacIntel";
  const L = [
    "1024x1366",
    "1366x1024",
    "834x1194",
    "1194x834",
    "834x1112",
    "1112x834",
    "768x1024",
    "1024x768",
    "820x1180",
    "1180x820",
    "810x1080",
    "1080x810",
  ];
  return (
    !x &&
      j &&
      c.touch &&
      L.indexOf(`${g}x${y}`) >= 0 &&
      ((x = f.match(/(Version)\/([\d.]+)/)),
      x || (x = [0, 1, "13_0_0"]),
      (j = !1)),
    p && !R && ((m.os = "android"), (m.android = !0)),
    (x || A || b) && ((m.os = "ios"), (m.ios = !0)),
    m
  );
}
function ip(s) {
  return s === void 0 && (s = {}), Ko || (Ko = vx(s)), Ko;
}
let Jo;
function xx() {
  const s = $e(),
    l = ip();
  let c = !1;
  function o() {
    const g = s.navigator.userAgent.toLowerCase();
    return (
      g.indexOf("safari") >= 0 &&
      g.indexOf("chrome") < 0 &&
      g.indexOf("android") < 0
    );
  }
  if (o()) {
    const g = String(s.navigator.userAgent);
    if (g.includes("Version/")) {
      const [y, p] = g
        .split("Version/")[1]
        .split(" ")[0]
        .split(".")
        .map((x) => Number(x));
      c = y < 16 || (y === 16 && p < 2);
    }
  }
  const d = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(
      s.navigator.userAgent
    ),
    f = o(),
    m = f || (d && l.ios);
  return {
    isSafari: c || f,
    needPerspectiveFix: c,
    need3dFix: m,
    isWebView: d,
  };
}
function lp() {
  return Jo || (Jo = xx()), Jo;
}
function bx(s) {
  let { swiper: l, on: c, emit: o } = s;
  const d = $e();
  let f = null,
    m = null;
  const g = () => {
      !l || l.destroyed || !l.initialized || (o("beforeResize"), o("resize"));
    },
    y = () => {
      !l ||
        l.destroyed ||
        !l.initialized ||
        ((f = new ResizeObserver((b) => {
          m = d.requestAnimationFrame(() => {
            const { width: A, height: R } = l;
            let j = A,
              L = R;
            b.forEach((q) => {
              let { contentBoxSize: E, contentRect: T, target: C } = q;
              (C && C !== l.el) ||
                ((j = T ? T.width : (E[0] || E).inlineSize),
                (L = T ? T.height : (E[0] || E).blockSize));
            }),
              (j !== A || L !== R) && g();
          });
        })),
        f.observe(l.el));
    },
    p = () => {
      m && d.cancelAnimationFrame(m),
        f && f.unobserve && l.el && (f.unobserve(l.el), (f = null));
    },
    x = () => {
      !l || l.destroyed || !l.initialized || o("orientationchange");
    };
  c("init", () => {
    if (l.params.resizeObserver && typeof d.ResizeObserver < "u") {
      y();
      return;
    }
    d.addEventListener("resize", g), d.addEventListener("orientationchange", x);
  }),
    c("destroy", () => {
      p(),
        d.removeEventListener("resize", g),
        d.removeEventListener("orientationchange", x);
    });
}
function Ax(s) {
  let { swiper: l, extendParams: c, on: o, emit: d } = s;
  const f = [],
    m = $e(),
    g = function (x, b) {
      b === void 0 && (b = {});
      const A = m.MutationObserver || m.WebkitMutationObserver,
        R = new A((j) => {
          if (l.__preventObserver__) return;
          if (j.length === 1) {
            d("observerUpdate", j[0]);
            return;
          }
          const L = function () {
            d("observerUpdate", j[0]);
          };
          m.requestAnimationFrame
            ? m.requestAnimationFrame(L)
            : m.setTimeout(L, 0);
        });
      R.observe(x, {
        attributes: typeof b.attributes > "u" ? !0 : b.attributes,
        childList: l.isElement || (typeof b.childList > "u" ? !0 : b).childList,
        characterData: typeof b.characterData > "u" ? !0 : b.characterData,
      }),
        f.push(R);
    },
    y = () => {
      if (l.params.observer) {
        if (l.params.observeParents) {
          const x = np(l.hostEl);
          for (let b = 0; b < x.length; b += 1) g(x[b]);
        }
        g(l.hostEl, { childList: l.params.observeSlideChildren }),
          g(l.wrapperEl, { attributes: !1 });
      }
    },
    p = () => {
      f.forEach((x) => {
        x.disconnect();
      }),
        f.splice(0, f.length);
    };
  c({ observer: !1, observeParents: !1, observeSlideChildren: !1 }),
    o("init", y),
    o("destroy", p);
}
var Sx = {
  on(s, l, c) {
    const o = this;
    if (!o.eventsListeners || o.destroyed || typeof l != "function") return o;
    const d = c ? "unshift" : "push";
    return (
      s.split(" ").forEach((f) => {
        o.eventsListeners[f] || (o.eventsListeners[f] = []),
          o.eventsListeners[f][d](l);
      }),
      o
    );
  },
  once(s, l, c) {
    const o = this;
    if (!o.eventsListeners || o.destroyed || typeof l != "function") return o;
    function d() {
      o.off(s, d), d.__emitterProxy && delete d.__emitterProxy;
      for (var f = arguments.length, m = new Array(f), g = 0; g < f; g++)
        m[g] = arguments[g];
      l.apply(o, m);
    }
    return (d.__emitterProxy = l), o.on(s, d, c);
  },
  onAny(s, l) {
    const c = this;
    if (!c.eventsListeners || c.destroyed || typeof s != "function") return c;
    const o = l ? "unshift" : "push";
    return c.eventsAnyListeners.indexOf(s) < 0 && c.eventsAnyListeners[o](s), c;
  },
  offAny(s) {
    const l = this;
    if (!l.eventsListeners || l.destroyed || !l.eventsAnyListeners) return l;
    const c = l.eventsAnyListeners.indexOf(s);
    return c >= 0 && l.eventsAnyListeners.splice(c, 1), l;
  },
  off(s, l) {
    const c = this;
    return (
      !c.eventsListeners ||
        c.destroyed ||
        !c.eventsListeners ||
        s.split(" ").forEach((o) => {
          typeof l > "u"
            ? (c.eventsListeners[o] = [])
            : c.eventsListeners[o] &&
              c.eventsListeners[o].forEach((d, f) => {
                (d === l || (d.__emitterProxy && d.__emitterProxy === l)) &&
                  c.eventsListeners[o].splice(f, 1);
              });
        }),
      c
    );
  },
  emit() {
    const s = this;
    if (!s.eventsListeners || s.destroyed || !s.eventsListeners) return s;
    let l, c, o;
    for (var d = arguments.length, f = new Array(d), m = 0; m < d; m++)
      f[m] = arguments[m];
    return (
      typeof f[0] == "string" || Array.isArray(f[0])
        ? ((l = f[0]), (c = f.slice(1, f.length)), (o = s))
        : ((l = f[0].events), (c = f[0].data), (o = f[0].context || s)),
      c.unshift(o),
      (Array.isArray(l) ? l : l.split(" ")).forEach((y) => {
        s.eventsAnyListeners &&
          s.eventsAnyListeners.length &&
          s.eventsAnyListeners.forEach((p) => {
            p.apply(o, [y, ...c]);
          }),
          s.eventsListeners &&
            s.eventsListeners[y] &&
            s.eventsListeners[y].forEach((p) => {
              p.apply(o, c);
            });
      }),
      s
    );
  },
};
function wx() {
  const s = this;
  let l, c;
  const o = s.el;
  typeof s.params.width < "u" && s.params.width !== null
    ? (l = s.params.width)
    : (l = o.clientWidth),
    typeof s.params.height < "u" && s.params.height !== null
      ? (c = s.params.height)
      : (c = o.clientHeight),
    !((l === 0 && s.isHorizontal()) || (c === 0 && s.isVertical())) &&
      ((l =
        l -
        parseInt(Mn(o, "padding-left") || 0, 10) -
        parseInt(Mn(o, "padding-right") || 0, 10)),
      (c =
        c -
        parseInt(Mn(o, "padding-top") || 0, 10) -
        parseInt(Mn(o, "padding-bottom") || 0, 10)),
      Number.isNaN(l) && (l = 0),
      Number.isNaN(c) && (c = 0),
      Object.assign(s, {
        width: l,
        height: c,
        size: s.isHorizontal() ? l : c,
      }));
}
function jx() {
  const s = this;
  function l(I, J) {
    return parseFloat(I.getPropertyValue(s.getDirectionLabel(J)) || 0);
  }
  const c = s.params,
    { wrapperEl: o, slidesEl: d, size: f, rtlTranslate: m, wrongRTL: g } = s,
    y = s.virtual && c.virtual.enabled,
    p = y ? s.virtual.slides.length : s.slides.length,
    x = Bt(d, `.${s.params.slideClass}, swiper-slide`),
    b = y ? s.virtual.slides.length : x.length;
  let A = [];
  const R = [],
    j = [];
  let L = c.slidesOffsetBefore;
  typeof L == "function" && (L = c.slidesOffsetBefore.call(s));
  let q = c.slidesOffsetAfter;
  typeof q == "function" && (q = c.slidesOffsetAfter.call(s));
  const E = s.snapGrid.length,
    T = s.slidesGrid.length;
  let C = c.spaceBetween,
    Y = -L,
    H = 0,
    F = 0;
  if (typeof f > "u") return;
  typeof C == "string" && C.indexOf("%") >= 0
    ? (C = (parseFloat(C.replace("%", "")) / 100) * f)
    : typeof C == "string" && (C = parseFloat(C)),
    (s.virtualSize = -C),
    x.forEach((I) => {
      m ? (I.style.marginLeft = "") : (I.style.marginRight = ""),
        (I.style.marginBottom = ""),
        (I.style.marginTop = "");
    }),
    c.centeredSlides &&
      c.cssMode &&
      (cs(o, "--swiper-centered-offset-before", ""),
      cs(o, "--swiper-centered-offset-after", ""));
  const _ = c.grid && c.grid.rows > 1 && s.grid;
  _ ? s.grid.initSlides(x) : s.grid && s.grid.unsetSlides();
  let P;
  const W =
    c.slidesPerView === "auto" &&
    c.breakpoints &&
    Object.keys(c.breakpoints).filter(
      (I) => typeof c.breakpoints[I].slidesPerView < "u"
    ).length > 0;
  for (let I = 0; I < b; I += 1) {
    P = 0;
    let J;
    if (
      (x[I] && (J = x[I]),
      _ && s.grid.updateSlide(I, J, x),
      !(x[I] && Mn(J, "display") === "none"))
    ) {
      if (c.slidesPerView === "auto") {
        W && (x[I].style[s.getDirectionLabel("width")] = "");
        const te = getComputedStyle(J),
          le = J.style.transform,
          pe = J.style.webkitTransform;
        if (
          (le && (J.style.transform = "none"),
          pe && (J.style.webkitTransform = "none"),
          c.roundLengths)
        )
          P = s.isHorizontal() ? sc(J, "width") : sc(J, "height");
        else {
          const ue = l(te, "width"),
            O = l(te, "padding-left"),
            K = l(te, "padding-right"),
            Z = l(te, "margin-left"),
            ae = l(te, "margin-right"),
            w = te.getPropertyValue("box-sizing");
          if (w && w === "border-box") P = ue + Z + ae;
          else {
            const { clientWidth: X, offsetWidth: $ } = J;
            P = ue + O + K + Z + ae + ($ - X);
          }
        }
        le && (J.style.transform = le),
          pe && (J.style.webkitTransform = pe),
          c.roundLengths && (P = Math.floor(P));
      } else
        (P = (f - (c.slidesPerView - 1) * C) / c.slidesPerView),
          c.roundLengths && (P = Math.floor(P)),
          x[I] && (x[I].style[s.getDirectionLabel("width")] = `${P}px`);
      x[I] && (x[I].swiperSlideSize = P),
        j.push(P),
        c.centeredSlides
          ? ((Y = Y + P / 2 + H / 2 + C),
            H === 0 && I !== 0 && (Y = Y - f / 2 - C),
            I === 0 && (Y = Y - f / 2 - C),
            Math.abs(Y) < 1 / 1e3 && (Y = 0),
            c.roundLengths && (Y = Math.floor(Y)),
            F % c.slidesPerGroup === 0 && A.push(Y),
            R.push(Y))
          : (c.roundLengths && (Y = Math.floor(Y)),
            (F - Math.min(s.params.slidesPerGroupSkip, F)) %
              s.params.slidesPerGroup ===
              0 && A.push(Y),
            R.push(Y),
            (Y = Y + P + C)),
        (s.virtualSize += P + C),
        (H = P),
        (F += 1);
    }
  }
  if (
    ((s.virtualSize = Math.max(s.virtualSize, f) + q),
    m &&
      g &&
      (c.effect === "slide" || c.effect === "coverflow") &&
      (o.style.width = `${s.virtualSize + C}px`),
    c.setWrapperSize &&
      (o.style[s.getDirectionLabel("width")] = `${s.virtualSize + C}px`),
    _ && s.grid.updateWrapperSize(P, A),
    !c.centeredSlides)
  ) {
    const I = [];
    for (let J = 0; J < A.length; J += 1) {
      let te = A[J];
      c.roundLengths && (te = Math.floor(te)),
        A[J] <= s.virtualSize - f && I.push(te);
    }
    (A = I),
      Math.floor(s.virtualSize - f) - Math.floor(A[A.length - 1]) > 1 &&
        A.push(s.virtualSize - f);
  }
  if (y && c.loop) {
    const I = j[0] + C;
    if (c.slidesPerGroup > 1) {
      const J = Math.ceil(
          (s.virtual.slidesBefore + s.virtual.slidesAfter) / c.slidesPerGroup
        ),
        te = I * c.slidesPerGroup;
      for (let le = 0; le < J; le += 1) A.push(A[A.length - 1] + te);
    }
    for (let J = 0; J < s.virtual.slidesBefore + s.virtual.slidesAfter; J += 1)
      c.slidesPerGroup === 1 && A.push(A[A.length - 1] + I),
        R.push(R[R.length - 1] + I),
        (s.virtualSize += I);
  }
  if ((A.length === 0 && (A = [0]), C !== 0)) {
    const I =
      s.isHorizontal() && m ? "marginLeft" : s.getDirectionLabel("marginRight");
    x.filter((J, te) =>
      !c.cssMode || c.loop ? !0 : te !== x.length - 1
    ).forEach((J) => {
      J.style[I] = `${C}px`;
    });
  }
  if (c.centeredSlides && c.centeredSlidesBounds) {
    let I = 0;
    j.forEach((te) => {
      I += te + (C || 0);
    }),
      (I -= C);
    const J = I > f ? I - f : 0;
    A = A.map((te) => (te <= 0 ? -L : te > J ? J + q : te));
  }
  if (c.centerInsufficientSlides) {
    let I = 0;
    j.forEach((te) => {
      I += te + (C || 0);
    }),
      (I -= C);
    const J = (c.slidesOffsetBefore || 0) + (c.slidesOffsetAfter || 0);
    if (I + J < f) {
      const te = (f - I - J) / 2;
      A.forEach((le, pe) => {
        A[pe] = le - te;
      }),
        R.forEach((le, pe) => {
          R[pe] = le + te;
        });
    }
  }
  if (
    (Object.assign(s, {
      slides: x,
      snapGrid: A,
      slidesGrid: R,
      slidesSizesGrid: j,
    }),
    c.centeredSlides && c.cssMode && !c.centeredSlidesBounds)
  ) {
    cs(o, "--swiper-centered-offset-before", `${-A[0]}px`),
      cs(
        o,
        "--swiper-centered-offset-after",
        `${s.size / 2 - j[j.length - 1] / 2}px`
      );
    const I = -s.snapGrid[0],
      J = -s.slidesGrid[0];
    (s.snapGrid = s.snapGrid.map((te) => te + I)),
      (s.slidesGrid = s.slidesGrid.map((te) => te + J));
  }
  if (
    (b !== p && s.emit("slidesLengthChange"),
    A.length !== E &&
      (s.params.watchOverflow && s.checkOverflow(),
      s.emit("snapGridLengthChange")),
    R.length !== T && s.emit("slidesGridLengthChange"),
    c.watchSlidesProgress && s.updateSlidesOffset(),
    s.emit("slidesUpdated"),
    !y && !c.cssMode && (c.effect === "slide" || c.effect === "fade"))
  ) {
    const I = `${c.containerModifierClass}backface-hidden`,
      J = s.el.classList.contains(I);
    b <= c.maxBackfaceHiddenSlides
      ? J || s.el.classList.add(I)
      : J && s.el.classList.remove(I);
  }
}
function Tx(s) {
  const l = this,
    c = [],
    o = l.virtual && l.params.virtual.enabled;
  let d = 0,
    f;
  typeof s == "number"
    ? l.setTransition(s)
    : s === !0 && l.setTransition(l.params.speed);
  const m = (g) => (o ? l.slides[l.getSlideIndexByData(g)] : l.slides[g]);
  if (l.params.slidesPerView !== "auto" && l.params.slidesPerView > 1)
    if (l.params.centeredSlides)
      (l.visibleSlides || []).forEach((g) => {
        c.push(g);
      });
    else
      for (f = 0; f < Math.ceil(l.params.slidesPerView); f += 1) {
        const g = l.activeIndex + f;
        if (g > l.slides.length && !o) break;
        c.push(m(g));
      }
  else c.push(m(l.activeIndex));
  for (f = 0; f < c.length; f += 1)
    if (typeof c[f] < "u") {
      const g = c[f].offsetHeight;
      d = g > d ? g : d;
    }
  (d || d === 0) && (l.wrapperEl.style.height = `${d}px`);
}
function Ex() {
  const s = this,
    l = s.slides,
    c = s.isElement
      ? s.isHorizontal()
        ? s.wrapperEl.offsetLeft
        : s.wrapperEl.offsetTop
      : 0;
  for (let o = 0; o < l.length; o += 1)
    l[o].swiperSlideOffset =
      (s.isHorizontal() ? l[o].offsetLeft : l[o].offsetTop) -
      c -
      s.cssOverflowAdjustment();
}
const Mh = (s, l, c) => {
  l && !s.classList.contains(c)
    ? s.classList.add(c)
    : !l && s.classList.contains(c) && s.classList.remove(c);
};
function Cx(s) {
  s === void 0 && (s = (this && this.translate) || 0);
  const l = this,
    c = l.params,
    { slides: o, rtlTranslate: d, snapGrid: f } = l;
  if (o.length === 0) return;
  typeof o[0].swiperSlideOffset > "u" && l.updateSlidesOffset();
  let m = -s;
  d && (m = s), (l.visibleSlidesIndexes = []), (l.visibleSlides = []);
  let g = c.spaceBetween;
  typeof g == "string" && g.indexOf("%") >= 0
    ? (g = (parseFloat(g.replace("%", "")) / 100) * l.size)
    : typeof g == "string" && (g = parseFloat(g));
  for (let y = 0; y < o.length; y += 1) {
    const p = o[y];
    let x = p.swiperSlideOffset;
    c.cssMode && c.centeredSlides && (x -= o[0].swiperSlideOffset);
    const b =
        (m + (c.centeredSlides ? l.minTranslate() : 0) - x) /
        (p.swiperSlideSize + g),
      A =
        (m - f[0] + (c.centeredSlides ? l.minTranslate() : 0) - x) /
        (p.swiperSlideSize + g),
      R = -(m - x),
      j = R + l.slidesSizesGrid[y],
      L = R >= 0 && R <= l.size - l.slidesSizesGrid[y],
      q =
        (R >= 0 && R < l.size - 1) ||
        (j > 1 && j <= l.size) ||
        (R <= 0 && j >= l.size);
    q && (l.visibleSlides.push(p), l.visibleSlidesIndexes.push(y)),
      Mh(p, q, c.slideVisibleClass),
      Mh(p, L, c.slideFullyVisibleClass),
      (p.progress = d ? -b : b),
      (p.originalProgress = d ? -A : A);
  }
}
function Nx(s) {
  const l = this;
  if (typeof s > "u") {
    const x = l.rtlTranslate ? -1 : 1;
    s = (l && l.translate && l.translate * x) || 0;
  }
  const c = l.params,
    o = l.maxTranslate() - l.minTranslate();
  let { progress: d, isBeginning: f, isEnd: m, progressLoop: g } = l;
  const y = f,
    p = m;
  if (o === 0) (d = 0), (f = !0), (m = !0);
  else {
    d = (s - l.minTranslate()) / o;
    const x = Math.abs(s - l.minTranslate()) < 1,
      b = Math.abs(s - l.maxTranslate()) < 1;
    (f = x || d <= 0), (m = b || d >= 1), x && (d = 0), b && (d = 1);
  }
  if (c.loop) {
    const x = l.getSlideIndexByData(0),
      b = l.getSlideIndexByData(l.slides.length - 1),
      A = l.slidesGrid[x],
      R = l.slidesGrid[b],
      j = l.slidesGrid[l.slidesGrid.length - 1],
      L = Math.abs(s);
    L >= A ? (g = (L - A) / j) : (g = (L + j - R) / j), g > 1 && (g -= 1);
  }
  Object.assign(l, { progress: d, progressLoop: g, isBeginning: f, isEnd: m }),
    (c.watchSlidesProgress || (c.centeredSlides && c.autoHeight)) &&
      l.updateSlidesProgress(s),
    f && !y && l.emit("reachBeginning toEdge"),
    m && !p && l.emit("reachEnd toEdge"),
    ((y && !f) || (p && !m)) && l.emit("fromEdge"),
    l.emit("progress", d);
}
const Po = (s, l, c) => {
  l && !s.classList.contains(c)
    ? s.classList.add(c)
    : !l && s.classList.contains(c) && s.classList.remove(c);
};
function Rx() {
  const s = this,
    { slides: l, params: c, slidesEl: o, activeIndex: d } = s,
    f = s.virtual && c.virtual.enabled,
    m = s.grid && c.grid && c.grid.rows > 1,
    g = (b) => Bt(o, `.${c.slideClass}${b}, swiper-slide${b}`)[0];
  let y, p, x;
  if (f)
    if (c.loop) {
      let b = d - s.virtual.slidesBefore;
      b < 0 && (b = s.virtual.slides.length + b),
        b >= s.virtual.slides.length && (b -= s.virtual.slides.length),
        (y = g(`[data-swiper-slide-index="${b}"]`));
    } else y = g(`[data-swiper-slide-index="${d}"]`);
  else
    m
      ? ((y = l.find((b) => b.column === d)),
        (x = l.find((b) => b.column === d + 1)),
        (p = l.find((b) => b.column === d - 1)))
      : (y = l[d]);
  y &&
    (m ||
      ((x = yx(y, `.${c.slideClass}, swiper-slide`)[0]),
      c.loop && !x && (x = l[0]),
      (p = mx(y, `.${c.slideClass}, swiper-slide`)[0]),
      c.loop && !p === 0 && (p = l[l.length - 1]))),
    l.forEach((b) => {
      Po(b, b === y, c.slideActiveClass),
        Po(b, b === x, c.slideNextClass),
        Po(b, b === p, c.slidePrevClass);
    }),
    s.emitSlidesClasses();
}
const hs = (s, l) => {
    if (!s || s.destroyed || !s.params) return;
    const c = () => (s.isElement ? "swiper-slide" : `.${s.params.slideClass}`),
      o = l.closest(c());
    if (o) {
      let d = o.querySelector(`.${s.params.lazyPreloaderClass}`);
      !d &&
        s.isElement &&
        (o.shadowRoot
          ? (d = o.shadowRoot.querySelector(`.${s.params.lazyPreloaderClass}`))
          : requestAnimationFrame(() => {
              o.shadowRoot &&
                ((d = o.shadowRoot.querySelector(
                  `.${s.params.lazyPreloaderClass}`
                )),
                d && d.remove());
            })),
        d && d.remove();
    }
  },
  Fo = (s, l) => {
    if (!s.slides[l]) return;
    const c = s.slides[l].querySelector('[loading="lazy"]');
    c && c.removeAttribute("loading");
  },
  rc = (s) => {
    if (!s || s.destroyed || !s.params) return;
    let l = s.params.lazyPreloadPrevNext;
    const c = s.slides.length;
    if (!c || !l || l < 0) return;
    l = Math.min(l, c);
    const o =
        s.params.slidesPerView === "auto"
          ? s.slidesPerViewDynamic()
          : Math.ceil(s.params.slidesPerView),
      d = s.activeIndex;
    if (s.params.grid && s.params.grid.rows > 1) {
      const m = d,
        g = [m - l];
      g.push(...Array.from({ length: l }).map((y, p) => m + o + p)),
        s.slides.forEach((y, p) => {
          g.includes(y.column) && Fo(s, p);
        });
      return;
    }
    const f = d + o - 1;
    if (s.params.rewind || s.params.loop)
      for (let m = d - l; m <= f + l; m += 1) {
        const g = ((m % c) + c) % c;
        (g < d || g > f) && Fo(s, g);
      }
    else
      for (let m = Math.max(d - l, 0); m <= Math.min(f + l, c - 1); m += 1)
        m !== d && (m > f || m < d) && Fo(s, m);
  };
function Mx(s) {
  const { slidesGrid: l, params: c } = s,
    o = s.rtlTranslate ? s.translate : -s.translate;
  let d;
  for (let f = 0; f < l.length; f += 1)
    typeof l[f + 1] < "u"
      ? o >= l[f] && o < l[f + 1] - (l[f + 1] - l[f]) / 2
        ? (d = f)
        : o >= l[f] && o < l[f + 1] && (d = f + 1)
      : o >= l[f] && (d = f);
  return c.normalizeSlideIndex && (d < 0 || typeof d > "u") && (d = 0), d;
}
function Ox(s) {
  const l = this,
    c = l.rtlTranslate ? l.translate : -l.translate,
    { snapGrid: o, params: d, activeIndex: f, realIndex: m, snapIndex: g } = l;
  let y = s,
    p;
  const x = (R) => {
    let j = R - l.virtual.slidesBefore;
    return (
      j < 0 && (j = l.virtual.slides.length + j),
      j >= l.virtual.slides.length && (j -= l.virtual.slides.length),
      j
    );
  };
  if ((typeof y > "u" && (y = Mx(l)), o.indexOf(c) >= 0)) p = o.indexOf(c);
  else {
    const R = Math.min(d.slidesPerGroupSkip, y);
    p = R + Math.floor((y - R) / d.slidesPerGroup);
  }
  if ((p >= o.length && (p = o.length - 1), y === f && !l.params.loop)) {
    p !== g && ((l.snapIndex = p), l.emit("snapIndexChange"));
    return;
  }
  if (y === f && l.params.loop && l.virtual && l.params.virtual.enabled) {
    l.realIndex = x(y);
    return;
  }
  const b = l.grid && d.grid && d.grid.rows > 1;
  let A;
  if (l.virtual && d.virtual.enabled && d.loop) A = x(y);
  else if (b) {
    const R = l.slides.find((L) => L.column === y);
    let j = parseInt(R.getAttribute("data-swiper-slide-index"), 10);
    Number.isNaN(j) && (j = Math.max(l.slides.indexOf(R), 0)),
      (A = Math.floor(j / d.grid.rows));
  } else if (l.slides[y]) {
    const R = l.slides[y].getAttribute("data-swiper-slide-index");
    R ? (A = parseInt(R, 10)) : (A = y);
  } else A = y;
  Object.assign(l, {
    previousSnapIndex: g,
    snapIndex: p,
    previousRealIndex: m,
    realIndex: A,
    previousIndex: f,
    activeIndex: y,
  }),
    l.initialized && rc(l),
    l.emit("activeIndexChange"),
    l.emit("snapIndexChange"),
    (l.initialized || l.params.runCallbacksOnInit) &&
      (m !== A && l.emit("realIndexChange"), l.emit("slideChange"));
}
function Dx(s, l) {
  const c = this,
    o = c.params;
  let d = s.closest(`.${o.slideClass}, swiper-slide`);
  !d &&
    c.isElement &&
    l &&
    l.length > 1 &&
    l.includes(s) &&
    [...l.slice(l.indexOf(s) + 1, l.length)].forEach((g) => {
      !d && g.matches && g.matches(`.${o.slideClass}, swiper-slide`) && (d = g);
    });
  let f = !1,
    m;
  if (d) {
    for (let g = 0; g < c.slides.length; g += 1)
      if (c.slides[g] === d) {
        (f = !0), (m = g);
        break;
      }
  }
  if (d && f)
    (c.clickedSlide = d),
      c.virtual && c.params.virtual.enabled
        ? (c.clickedIndex = parseInt(
            d.getAttribute("data-swiper-slide-index"),
            10
          ))
        : (c.clickedIndex = m);
  else {
    (c.clickedSlide = void 0), (c.clickedIndex = void 0);
    return;
  }
  o.slideToClickedSlide &&
    c.clickedIndex !== void 0 &&
    c.clickedIndex !== c.activeIndex &&
    c.slideToClickedSlide();
}
var zx = {
  updateSize: wx,
  updateSlides: jx,
  updateAutoHeight: Tx,
  updateSlidesOffset: Ex,
  updateSlidesProgress: Cx,
  updateProgress: Nx,
  updateSlidesClasses: Rx,
  updateActiveIndex: Ox,
  updateClickedSlide: Dx,
};
function Bx(s) {
  s === void 0 && (s = this.isHorizontal() ? "x" : "y");
  const l = this,
    { params: c, rtlTranslate: o, translate: d, wrapperEl: f } = l;
  if (c.virtualTranslate) return o ? -d : d;
  if (c.cssMode) return d;
  let m = dx(f, s);
  return (m += l.cssOverflowAdjustment()), o && (m = -m), m || 0;
}
function Ux(s, l) {
  const c = this,
    { rtlTranslate: o, params: d, wrapperEl: f, progress: m } = c;
  let g = 0,
    y = 0;
  const p = 0;
  c.isHorizontal() ? (g = o ? -s : s) : (y = s),
    d.roundLengths && ((g = Math.floor(g)), (y = Math.floor(y))),
    (c.previousTranslate = c.translate),
    (c.translate = c.isHorizontal() ? g : y),
    d.cssMode
      ? (f[c.isHorizontal() ? "scrollLeft" : "scrollTop"] = c.isHorizontal()
          ? -g
          : -y)
      : d.virtualTranslate ||
        (c.isHorizontal()
          ? (g -= c.cssOverflowAdjustment())
          : (y -= c.cssOverflowAdjustment()),
        (f.style.transform = `translate3d(${g}px, ${y}px, ${p}px)`));
  let x;
  const b = c.maxTranslate() - c.minTranslate();
  b === 0 ? (x = 0) : (x = (s - c.minTranslate()) / b),
    x !== m && c.updateProgress(s),
    c.emit("setTranslate", c.translate, l);
}
function kx() {
  return -this.snapGrid[0];
}
function Lx() {
  return -this.snapGrid[this.snapGrid.length - 1];
}
function Hx(s, l, c, o, d) {
  s === void 0 && (s = 0),
    l === void 0 && (l = this.params.speed),
    c === void 0 && (c = !0),
    o === void 0 && (o = !0);
  const f = this,
    { params: m, wrapperEl: g } = f;
  if (f.animating && m.preventInteractionOnTransition) return !1;
  const y = f.minTranslate(),
    p = f.maxTranslate();
  let x;
  if (
    (o && s > y ? (x = y) : o && s < p ? (x = p) : (x = s),
    f.updateProgress(x),
    m.cssMode)
  ) {
    const b = f.isHorizontal();
    if (l === 0) g[b ? "scrollLeft" : "scrollTop"] = -x;
    else {
      if (!f.support.smoothScroll)
        return (
          tp({ swiper: f, targetPosition: -x, side: b ? "left" : "top" }), !0
        );
      g.scrollTo({ [b ? "left" : "top"]: -x, behavior: "smooth" });
    }
    return !0;
  }
  return (
    l === 0
      ? (f.setTransition(0),
        f.setTranslate(x),
        c && (f.emit("beforeTransitionStart", l, d), f.emit("transitionEnd")))
      : (f.setTransition(l),
        f.setTranslate(x),
        c && (f.emit("beforeTransitionStart", l, d), f.emit("transitionStart")),
        f.animating ||
          ((f.animating = !0),
          f.onTranslateToWrapperTransitionEnd ||
            (f.onTranslateToWrapperTransitionEnd = function (A) {
              !f ||
                f.destroyed ||
                (A.target === this &&
                  (f.wrapperEl.removeEventListener(
                    "transitionend",
                    f.onTranslateToWrapperTransitionEnd
                  ),
                  (f.onTranslateToWrapperTransitionEnd = null),
                  delete f.onTranslateToWrapperTransitionEnd,
                  (f.animating = !1),
                  c && f.emit("transitionEnd")));
            }),
          f.wrapperEl.addEventListener(
            "transitionend",
            f.onTranslateToWrapperTransitionEnd
          ))),
    !0
  );
}
var Yx = {
  getTranslate: Bx,
  setTranslate: Ux,
  minTranslate: kx,
  maxTranslate: Lx,
  translateTo: Hx,
};
function Gx(s, l) {
  const c = this;
  c.params.cssMode ||
    ((c.wrapperEl.style.transitionDuration = `${s}ms`),
    (c.wrapperEl.style.transitionDelay = s === 0 ? "0ms" : "")),
    c.emit("setTransition", s, l);
}
function sp(s) {
  let { swiper: l, runCallbacks: c, direction: o, step: d } = s;
  const { activeIndex: f, previousIndex: m } = l;
  let g = o;
  g || (f > m ? (g = "next") : f < m ? (g = "prev") : (g = "reset")),
    l.emit(`transition${d}`),
    c && g === "reset"
      ? l.emit(`slideResetTransition${d}`)
      : c &&
        f !== m &&
        (l.emit(`slideChangeTransition${d}`),
        g === "next"
          ? l.emit(`slideNextTransition${d}`)
          : l.emit(`slidePrevTransition${d}`));
}
function qx(s, l) {
  s === void 0 && (s = !0);
  const c = this,
    { params: o } = c;
  o.cssMode ||
    (o.autoHeight && c.updateAutoHeight(),
    sp({ swiper: c, runCallbacks: s, direction: l, step: "Start" }));
}
function Vx(s, l) {
  s === void 0 && (s = !0);
  const c = this,
    { params: o } = c;
  (c.animating = !1),
    !o.cssMode &&
      (c.setTransition(0),
      sp({ swiper: c, runCallbacks: s, direction: l, step: "End" }));
}
var Qx = { setTransition: Gx, transitionStart: qx, transitionEnd: Vx };
function Xx(s, l, c, o, d) {
  s === void 0 && (s = 0),
    c === void 0 && (c = !0),
    typeof s == "string" && (s = parseInt(s, 10));
  const f = this;
  let m = s;
  m < 0 && (m = 0);
  const {
    params: g,
    snapGrid: y,
    slidesGrid: p,
    previousIndex: x,
    activeIndex: b,
    rtlTranslate: A,
    wrapperEl: R,
    enabled: j,
  } = f;
  if (
    (!j && !o && !d) ||
    f.destroyed ||
    (f.animating && g.preventInteractionOnTransition)
  )
    return !1;
  typeof l > "u" && (l = f.params.speed);
  const L = Math.min(f.params.slidesPerGroupSkip, m);
  let q = L + Math.floor((m - L) / f.params.slidesPerGroup);
  q >= y.length && (q = y.length - 1);
  const E = -y[q];
  if (g.normalizeSlideIndex)
    for (let _ = 0; _ < p.length; _ += 1) {
      const P = -Math.floor(E * 100),
        W = Math.floor(p[_] * 100),
        I = Math.floor(p[_ + 1] * 100);
      typeof p[_ + 1] < "u"
        ? P >= W && P < I - (I - W) / 2
          ? (m = _)
          : P >= W && P < I && (m = _ + 1)
        : P >= W && (m = _);
    }
  if (
    f.initialized &&
    m !== b &&
    ((!f.allowSlideNext &&
      (A
        ? E > f.translate && E > f.minTranslate()
        : E < f.translate && E < f.minTranslate())) ||
      (!f.allowSlidePrev &&
        E > f.translate &&
        E > f.maxTranslate() &&
        (b || 0) !== m))
  )
    return !1;
  m !== (x || 0) && c && f.emit("beforeSlideChangeStart"), f.updateProgress(E);
  let T;
  m > b ? (T = "next") : m < b ? (T = "prev") : (T = "reset");
  const C = f.virtual && f.params.virtual.enabled;
  if (!(C && d) && ((A && -E === f.translate) || (!A && E === f.translate)))
    return (
      f.updateActiveIndex(m),
      g.autoHeight && f.updateAutoHeight(),
      f.updateSlidesClasses(),
      g.effect !== "slide" && f.setTranslate(E),
      T !== "reset" && (f.transitionStart(c, T), f.transitionEnd(c, T)),
      !1
    );
  if (g.cssMode) {
    const _ = f.isHorizontal(),
      P = A ? E : -E;
    if (l === 0)
      C &&
        ((f.wrapperEl.style.scrollSnapType = "none"),
        (f._immediateVirtual = !0)),
        C && !f._cssModeVirtualInitialSet && f.params.initialSlide > 0
          ? ((f._cssModeVirtualInitialSet = !0),
            requestAnimationFrame(() => {
              R[_ ? "scrollLeft" : "scrollTop"] = P;
            }))
          : (R[_ ? "scrollLeft" : "scrollTop"] = P),
        C &&
          requestAnimationFrame(() => {
            (f.wrapperEl.style.scrollSnapType = ""), (f._immediateVirtual = !1);
          });
    else {
      if (!f.support.smoothScroll)
        return (
          tp({ swiper: f, targetPosition: P, side: _ ? "left" : "top" }), !0
        );
      R.scrollTo({ [_ ? "left" : "top"]: P, behavior: "smooth" });
    }
    return !0;
  }
  const F = lp().isSafari;
  return (
    C && !d && F && f.isElement && f.virtual.update(!1, !1, m),
    f.setTransition(l),
    f.setTranslate(E),
    f.updateActiveIndex(m),
    f.updateSlidesClasses(),
    f.emit("beforeTransitionStart", l, o),
    f.transitionStart(c, T),
    l === 0
      ? f.transitionEnd(c, T)
      : f.animating ||
        ((f.animating = !0),
        f.onSlideToWrapperTransitionEnd ||
          (f.onSlideToWrapperTransitionEnd = function (P) {
            !f ||
              f.destroyed ||
              (P.target === this &&
                (f.wrapperEl.removeEventListener(
                  "transitionend",
                  f.onSlideToWrapperTransitionEnd
                ),
                (f.onSlideToWrapperTransitionEnd = null),
                delete f.onSlideToWrapperTransitionEnd,
                f.transitionEnd(c, T)));
          }),
        f.wrapperEl.addEventListener(
          "transitionend",
          f.onSlideToWrapperTransitionEnd
        )),
    !0
  );
}
function Wx(s, l, c, o) {
  s === void 0 && (s = 0),
    c === void 0 && (c = !0),
    typeof s == "string" && (s = parseInt(s, 10));
  const d = this;
  if (d.destroyed) return;
  typeof l > "u" && (l = d.params.speed);
  const f = d.grid && d.params.grid && d.params.grid.rows > 1;
  let m = s;
  if (d.params.loop)
    if (d.virtual && d.params.virtual.enabled) m = m + d.virtual.slidesBefore;
    else {
      let g;
      if (f) {
        const A = m * d.params.grid.rows;
        g = d.slides.find(
          (R) => R.getAttribute("data-swiper-slide-index") * 1 === A
        ).column;
      } else g = d.getSlideIndexByData(m);
      const y = f
          ? Math.ceil(d.slides.length / d.params.grid.rows)
          : d.slides.length,
        { centeredSlides: p } = d.params;
      let x = d.params.slidesPerView;
      x === "auto"
        ? (x = d.slidesPerViewDynamic())
        : ((x = Math.ceil(parseFloat(d.params.slidesPerView, 10))),
          p && x % 2 === 0 && (x = x + 1));
      let b = y - g < x;
      if (
        (p && (b = b || g < Math.ceil(x / 2)),
        o && p && d.params.slidesPerView !== "auto" && !f && (b = !1),
        b)
      ) {
        const A = p
          ? g < d.activeIndex
            ? "prev"
            : "next"
          : g - d.activeIndex - 1 < d.params.slidesPerView
          ? "next"
          : "prev";
        d.loopFix({
          direction: A,
          slideTo: !0,
          activeSlideIndex: A === "next" ? g + 1 : g - y + 1,
          slideRealIndex: A === "next" ? d.realIndex : void 0,
        });
      }
      if (f) {
        const A = m * d.params.grid.rows;
        m = d.slides.find(
          (R) => R.getAttribute("data-swiper-slide-index") * 1 === A
        ).column;
      } else m = d.getSlideIndexByData(m);
    }
  return (
    requestAnimationFrame(() => {
      d.slideTo(m, l, c, o);
    }),
    d
  );
}
function Ix(s, l, c) {
  l === void 0 && (l = !0);
  const o = this,
    { enabled: d, params: f, animating: m } = o;
  if (!d || o.destroyed) return o;
  typeof s > "u" && (s = o.params.speed);
  let g = f.slidesPerGroup;
  f.slidesPerView === "auto" &&
    f.slidesPerGroup === 1 &&
    f.slidesPerGroupAuto &&
    (g = Math.max(o.slidesPerViewDynamic("current", !0), 1));
  const y = o.activeIndex < f.slidesPerGroupSkip ? 1 : g,
    p = o.virtual && f.virtual.enabled;
  if (f.loop) {
    if (m && !p && f.loopPreventsSliding) return !1;
    if (
      (o.loopFix({ direction: "next" }),
      (o._clientLeft = o.wrapperEl.clientLeft),
      o.activeIndex === o.slides.length - 1 && f.cssMode)
    )
      return (
        requestAnimationFrame(() => {
          o.slideTo(o.activeIndex + y, s, l, c);
        }),
        !0
      );
  }
  return f.rewind && o.isEnd
    ? o.slideTo(0, s, l, c)
    : o.slideTo(o.activeIndex + y, s, l, c);
}
function Zx(s, l, c) {
  l === void 0 && (l = !0);
  const o = this,
    {
      params: d,
      snapGrid: f,
      slidesGrid: m,
      rtlTranslate: g,
      enabled: y,
      animating: p,
    } = o;
  if (!y || o.destroyed) return o;
  typeof s > "u" && (s = o.params.speed);
  const x = o.virtual && d.virtual.enabled;
  if (d.loop) {
    if (p && !x && d.loopPreventsSliding) return !1;
    o.loopFix({ direction: "prev" }), (o._clientLeft = o.wrapperEl.clientLeft);
  }
  const b = g ? o.translate : -o.translate;
  function A(T) {
    return T < 0 ? -Math.floor(Math.abs(T)) : Math.floor(T);
  }
  const R = A(b),
    j = f.map((T) => A(T)),
    L = d.freeMode && d.freeMode.enabled;
  let q = f[j.indexOf(R) - 1];
  if (typeof q > "u" && (d.cssMode || L)) {
    let T;
    f.forEach((C, Y) => {
      R >= C && (T = Y);
    }),
      typeof T < "u" && (q = L ? f[T] : f[T > 0 ? T - 1 : T]);
  }
  let E = 0;
  if (
    (typeof q < "u" &&
      ((E = m.indexOf(q)),
      E < 0 && (E = o.activeIndex - 1),
      d.slidesPerView === "auto" &&
        d.slidesPerGroup === 1 &&
        d.slidesPerGroupAuto &&
        ((E = E - o.slidesPerViewDynamic("previous", !0) + 1),
        (E = Math.max(E, 0)))),
    d.rewind && o.isBeginning)
  ) {
    const T =
      o.params.virtual && o.params.virtual.enabled && o.virtual
        ? o.virtual.slides.length - 1
        : o.slides.length - 1;
    return o.slideTo(T, s, l, c);
  } else if (d.loop && o.activeIndex === 0 && d.cssMode)
    return (
      requestAnimationFrame(() => {
        o.slideTo(E, s, l, c);
      }),
      !0
    );
  return o.slideTo(E, s, l, c);
}
function Kx(s, l, c) {
  l === void 0 && (l = !0);
  const o = this;
  if (!o.destroyed)
    return (
      typeof s > "u" && (s = o.params.speed), o.slideTo(o.activeIndex, s, l, c)
    );
}
function Jx(s, l, c, o) {
  l === void 0 && (l = !0), o === void 0 && (o = 0.5);
  const d = this;
  if (d.destroyed) return;
  typeof s > "u" && (s = d.params.speed);
  let f = d.activeIndex;
  const m = Math.min(d.params.slidesPerGroupSkip, f),
    g = m + Math.floor((f - m) / d.params.slidesPerGroup),
    y = d.rtlTranslate ? d.translate : -d.translate;
  if (y >= d.snapGrid[g]) {
    const p = d.snapGrid[g],
      x = d.snapGrid[g + 1];
    y - p > (x - p) * o && (f += d.params.slidesPerGroup);
  } else {
    const p = d.snapGrid[g - 1],
      x = d.snapGrid[g];
    y - p <= (x - p) * o && (f -= d.params.slidesPerGroup);
  }
  return (
    (f = Math.max(f, 0)),
    (f = Math.min(f, d.slidesGrid.length - 1)),
    d.slideTo(f, s, l, c)
  );
}
function Px() {
  const s = this;
  if (s.destroyed) return;
  const { params: l, slidesEl: c } = s,
    o = l.slidesPerView === "auto" ? s.slidesPerViewDynamic() : l.slidesPerView;
  let d = s.getSlideIndexWhenGrid(s.clickedIndex),
    f;
  const m = s.isElement ? "swiper-slide" : `.${l.slideClass}`,
    g = s.grid && s.params.grid && s.params.grid.rows > 1;
  if (l.loop) {
    if (s.animating) return;
    (f = parseInt(s.clickedSlide.getAttribute("data-swiper-slide-index"), 10)),
      l.centeredSlides
        ? s.slideToLoop(f)
        : d >
          (g
            ? (s.slides.length - o) / 2 - (s.params.grid.rows - 1)
            : s.slides.length - o)
        ? (s.loopFix(),
          (d = s.getSlideIndex(
            Bt(c, `${m}[data-swiper-slide-index="${f}"]`)[0]
          )),
          ep(() => {
            s.slideTo(d);
          }))
        : s.slideTo(d);
  } else s.slideTo(d);
}
var Fx = {
  slideTo: Xx,
  slideToLoop: Wx,
  slideNext: Ix,
  slidePrev: Zx,
  slideReset: Kx,
  slideToClosest: Jx,
  slideToClickedSlide: Px,
};
function _x(s, l) {
  const c = this,
    { params: o, slidesEl: d } = c;
  if (!o.loop || (c.virtual && c.params.virtual.enabled)) return;
  const f = () => {
      Bt(d, `.${o.slideClass}, swiper-slide`).forEach((R, j) => {
        R.setAttribute("data-swiper-slide-index", j);
      });
    },
    m = () => {
      const A = Bt(d, `.${o.slideBlankClass}`);
      A.forEach((R) => {
        R.remove();
      }),
        A.length > 0 && (c.recalcSlides(), c.updateSlides());
    },
    g = c.grid && o.grid && o.grid.rows > 1;
  o.loopAddBlankSlides && (o.slidesPerGroup > 1 || g) && m();
  const y = o.slidesPerGroup * (g ? o.grid.rows : 1),
    p = c.slides.length % y !== 0,
    x = g && c.slides.length % o.grid.rows !== 0,
    b = (A) => {
      for (let R = 0; R < A; R += 1) {
        const j = c.isElement
          ? gs("swiper-slide", [o.slideBlankClass])
          : gs("div", [o.slideClass, o.slideBlankClass]);
        c.slidesEl.append(j);
      }
    };
  if (p) {
    if (o.loopAddBlankSlides) {
      const A = y - (c.slides.length % y);
      b(A), c.recalcSlides(), c.updateSlides();
    } else
      ys(
        "Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
      );
    f();
  } else if (x) {
    if (o.loopAddBlankSlides) {
      const A = o.grid.rows - (c.slides.length % o.grid.rows);
      b(A), c.recalcSlides(), c.updateSlides();
    } else
      ys(
        "Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
      );
    f();
  } else f();
  c.loopFix({
    slideRealIndex: s,
    direction: o.centeredSlides ? void 0 : "next",
    initial: l,
  });
}
function $x(s) {
  let {
    slideRealIndex: l,
    slideTo: c = !0,
    direction: o,
    setTranslate: d,
    activeSlideIndex: f,
    initial: m,
    byController: g,
    byMousewheel: y,
  } = s === void 0 ? {} : s;
  const p = this;
  if (!p.params.loop) return;
  p.emit("beforeLoopFix");
  const {
      slides: x,
      allowSlidePrev: b,
      allowSlideNext: A,
      slidesEl: R,
      params: j,
    } = p,
    { centeredSlides: L, initialSlide: q } = j;
  if (
    ((p.allowSlidePrev = !0),
    (p.allowSlideNext = !0),
    p.virtual && j.virtual.enabled)
  ) {
    c &&
      (!j.centeredSlides && p.snapIndex === 0
        ? p.slideTo(p.virtual.slides.length, 0, !1, !0)
        : j.centeredSlides && p.snapIndex < j.slidesPerView
        ? p.slideTo(p.virtual.slides.length + p.snapIndex, 0, !1, !0)
        : p.snapIndex === p.snapGrid.length - 1 &&
          p.slideTo(p.virtual.slidesBefore, 0, !1, !0)),
      (p.allowSlidePrev = b),
      (p.allowSlideNext = A),
      p.emit("loopFix");
    return;
  }
  let E = j.slidesPerView;
  E === "auto"
    ? (E = p.slidesPerViewDynamic())
    : ((E = Math.ceil(parseFloat(j.slidesPerView, 10))),
      L && E % 2 === 0 && (E = E + 1));
  const T = j.slidesPerGroupAuto ? E : j.slidesPerGroup;
  let C = L ? Math.max(T, Math.ceil(E / 2)) : T;
  C % T !== 0 && (C += T - (C % T)),
    (C += j.loopAdditionalSlides),
    (p.loopedSlides = C);
  const Y = p.grid && j.grid && j.grid.rows > 1;
  x.length < E + C || (p.params.effect === "cards" && x.length < E + C * 2)
    ? ys(
        "Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters"
      )
    : Y &&
      j.grid.fill === "row" &&
      ys(
        "Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`"
      );
  const H = [],
    F = [],
    _ = Y ? Math.ceil(x.length / j.grid.rows) : x.length,
    P = m && _ - q < E && !L;
  let W = P ? q : p.activeIndex;
  typeof f > "u"
    ? (f = p.getSlideIndex(
        x.find((O) => O.classList.contains(j.slideActiveClass))
      ))
    : (W = f);
  const I = o === "next" || !o,
    J = o === "prev" || !o;
  let te = 0,
    le = 0;
  const ue = (Y ? x[f].column : f) + (L && typeof d > "u" ? -E / 2 + 0.5 : 0);
  if (ue < C) {
    te = Math.max(C - ue, T);
    for (let O = 0; O < C - ue; O += 1) {
      const K = O - Math.floor(O / _) * _;
      if (Y) {
        const Z = _ - K - 1;
        for (let ae = x.length - 1; ae >= 0; ae -= 1)
          x[ae].column === Z && H.push(ae);
      } else H.push(_ - K - 1);
    }
  } else if (ue + E > _ - C) {
    (le = Math.max(ue - (_ - C * 2), T)),
      P && (le = Math.max(le, E - _ + q + 1));
    for (let O = 0; O < le; O += 1) {
      const K = O - Math.floor(O / _) * _;
      Y
        ? x.forEach((Z, ae) => {
            Z.column === K && F.push(ae);
          })
        : F.push(K);
    }
  }
  if (
    ((p.__preventObserver__ = !0),
    requestAnimationFrame(() => {
      p.__preventObserver__ = !1;
    }),
    p.params.effect === "cards" &&
      x.length < E + C * 2 &&
      (F.includes(f) && F.splice(F.indexOf(f), 1),
      H.includes(f) && H.splice(H.indexOf(f), 1)),
    J &&
      H.forEach((O) => {
        (x[O].swiperLoopMoveDOM = !0),
          R.prepend(x[O]),
          (x[O].swiperLoopMoveDOM = !1);
      }),
    I &&
      F.forEach((O) => {
        (x[O].swiperLoopMoveDOM = !0),
          R.append(x[O]),
          (x[O].swiperLoopMoveDOM = !1);
      }),
    p.recalcSlides(),
    j.slidesPerView === "auto"
      ? p.updateSlides()
      : Y &&
        ((H.length > 0 && J) || (F.length > 0 && I)) &&
        p.slides.forEach((O, K) => {
          p.grid.updateSlide(K, O, p.slides);
        }),
    j.watchSlidesProgress && p.updateSlidesOffset(),
    c)
  ) {
    if (H.length > 0 && J) {
      if (typeof l > "u") {
        const O = p.slidesGrid[W],
          Z = p.slidesGrid[W + te] - O;
        y
          ? p.setTranslate(p.translate - Z)
          : (p.slideTo(W + Math.ceil(te), 0, !1, !0),
            d &&
              ((p.touchEventsData.startTranslate =
                p.touchEventsData.startTranslate - Z),
              (p.touchEventsData.currentTranslate =
                p.touchEventsData.currentTranslate - Z)));
      } else if (d) {
        const O = Y ? H.length / j.grid.rows : H.length;
        p.slideTo(p.activeIndex + O, 0, !1, !0),
          (p.touchEventsData.currentTranslate = p.translate);
      }
    } else if (F.length > 0 && I)
      if (typeof l > "u") {
        const O = p.slidesGrid[W],
          Z = p.slidesGrid[W - le] - O;
        y
          ? p.setTranslate(p.translate - Z)
          : (p.slideTo(W - le, 0, !1, !0),
            d &&
              ((p.touchEventsData.startTranslate =
                p.touchEventsData.startTranslate - Z),
              (p.touchEventsData.currentTranslate =
                p.touchEventsData.currentTranslate - Z)));
      } else {
        const O = Y ? F.length / j.grid.rows : F.length;
        p.slideTo(p.activeIndex - O, 0, !1, !0);
      }
  }
  if (
    ((p.allowSlidePrev = b),
    (p.allowSlideNext = A),
    p.controller && p.controller.control && !g)
  ) {
    const O = {
      slideRealIndex: l,
      direction: o,
      setTranslate: d,
      activeSlideIndex: f,
      byController: !0,
    };
    Array.isArray(p.controller.control)
      ? p.controller.control.forEach((K) => {
          !K.destroyed &&
            K.params.loop &&
            K.loopFix({
              ...O,
              slideTo: K.params.slidesPerView === j.slidesPerView ? c : !1,
            });
        })
      : p.controller.control instanceof p.constructor &&
        p.controller.control.params.loop &&
        p.controller.control.loopFix({
          ...O,
          slideTo:
            p.controller.control.params.slidesPerView === j.slidesPerView
              ? c
              : !1,
        });
  }
  p.emit("loopFix");
}
function eb() {
  const s = this,
    { params: l, slidesEl: c } = s;
  if (!l.loop || !c || (s.virtual && s.params.virtual.enabled)) return;
  s.recalcSlides();
  const o = [];
  s.slides.forEach((d) => {
    const f =
      typeof d.swiperSlideIndex > "u"
        ? d.getAttribute("data-swiper-slide-index") * 1
        : d.swiperSlideIndex;
    o[f] = d;
  }),
    s.slides.forEach((d) => {
      d.removeAttribute("data-swiper-slide-index");
    }),
    o.forEach((d) => {
      c.append(d);
    }),
    s.recalcSlides(),
    s.slideTo(s.realIndex, 0);
}
var tb = { loopCreate: _x, loopFix: $x, loopDestroy: eb };
function nb(s) {
  const l = this;
  if (
    !l.params.simulateTouch ||
    (l.params.watchOverflow && l.isLocked) ||
    l.params.cssMode
  )
    return;
  const c = l.params.touchEventsTarget === "container" ? l.el : l.wrapperEl;
  l.isElement && (l.__preventObserver__ = !0),
    (c.style.cursor = "move"),
    (c.style.cursor = s ? "grabbing" : "grab"),
    l.isElement &&
      requestAnimationFrame(() => {
        l.__preventObserver__ = !1;
      });
}
function ab() {
  const s = this;
  (s.params.watchOverflow && s.isLocked) ||
    s.params.cssMode ||
    (s.isElement && (s.__preventObserver__ = !0),
    (s[
      s.params.touchEventsTarget === "container" ? "el" : "wrapperEl"
    ].style.cursor = ""),
    s.isElement &&
      requestAnimationFrame(() => {
        s.__preventObserver__ = !1;
      }));
}
var ib = { setGrabCursor: nb, unsetGrabCursor: ab };
function lb(s, l) {
  l === void 0 && (l = this);
  function c(o) {
    if (!o || o === Ut() || o === $e()) return null;
    o.assignedSlot && (o = o.assignedSlot);
    const d = o.closest(s);
    return !d && !o.getRootNode ? null : d || c(o.getRootNode().host);
  }
  return c(l);
}
function Oh(s, l, c) {
  const o = $e(),
    { params: d } = s,
    f = d.edgeSwipeDetection,
    m = d.edgeSwipeThreshold;
  return f && (c <= m || c >= o.innerWidth - m)
    ? f === "prevent"
      ? (l.preventDefault(), !0)
      : !1
    : !0;
}
function sb(s) {
  const l = this,
    c = Ut();
  let o = s;
  o.originalEvent && (o = o.originalEvent);
  const d = l.touchEventsData;
  if (o.type === "pointerdown") {
    if (d.pointerId !== null && d.pointerId !== o.pointerId) return;
    d.pointerId = o.pointerId;
  } else
    o.type === "touchstart" &&
      o.targetTouches.length === 1 &&
      (d.touchId = o.targetTouches[0].identifier);
  if (o.type === "touchstart") {
    Oh(l, o, o.targetTouches[0].pageX);
    return;
  }
  const { params: f, touches: m, enabled: g } = l;
  if (
    !g ||
    (!f.simulateTouch && o.pointerType === "mouse") ||
    (l.animating && f.preventInteractionOnTransition)
  )
    return;
  !l.animating && f.cssMode && f.loop && l.loopFix();
  let y = o.target;
  if (
    (f.touchEventsTarget === "wrapper" && !px(y, l.wrapperEl)) ||
    ("which" in o && o.which === 3) ||
    ("button" in o && o.button > 0) ||
    (d.isTouched && d.isMoved)
  )
    return;
  const p = !!f.noSwipingClass && f.noSwipingClass !== "",
    x = o.composedPath ? o.composedPath() : o.path;
  p && o.target && o.target.shadowRoot && x && (y = x[0]);
  const b = f.noSwipingSelector ? f.noSwipingSelector : `.${f.noSwipingClass}`,
    A = !!(o.target && o.target.shadowRoot);
  if (f.noSwiping && (A ? lb(b, y) : y.closest(b))) {
    l.allowClick = !0;
    return;
  }
  if (f.swipeHandler && !y.closest(f.swipeHandler)) return;
  (m.currentX = o.pageX), (m.currentY = o.pageY);
  const R = m.currentX,
    j = m.currentY;
  if (!Oh(l, o, R)) return;
  Object.assign(d, {
    isTouched: !0,
    isMoved: !1,
    allowTouchCallbacks: !0,
    isScrolling: void 0,
    startMoving: void 0,
  }),
    (m.startX = R),
    (m.startY = j),
    (d.touchStartTime = ms()),
    (l.allowClick = !0),
    l.updateSize(),
    (l.swipeDirection = void 0),
    f.threshold > 0 && (d.allowThresholdMove = !1);
  let L = !0;
  y.matches(d.focusableElements) &&
    ((L = !1), y.nodeName === "SELECT" && (d.isTouched = !1)),
    c.activeElement &&
      c.activeElement.matches(d.focusableElements) &&
      c.activeElement !== y &&
      (o.pointerType === "mouse" ||
        (o.pointerType !== "mouse" && !y.matches(d.focusableElements))) &&
      c.activeElement.blur();
  const q = L && l.allowTouchMove && f.touchStartPreventDefault;
  (f.touchStartForcePreventDefault || q) &&
    !y.isContentEditable &&
    o.preventDefault(),
    f.freeMode &&
      f.freeMode.enabled &&
      l.freeMode &&
      l.animating &&
      !f.cssMode &&
      l.freeMode.onTouchStart(),
    l.emit("touchStart", o);
}
function rb(s) {
  const l = Ut(),
    c = this,
    o = c.touchEventsData,
    { params: d, touches: f, rtlTranslate: m, enabled: g } = c;
  if (!g || (!d.simulateTouch && s.pointerType === "mouse")) return;
  let y = s;
  if (
    (y.originalEvent && (y = y.originalEvent),
    y.type === "pointermove" &&
      (o.touchId !== null || y.pointerId !== o.pointerId))
  )
    return;
  let p;
  if (y.type === "touchmove") {
    if (
      ((p = [...y.changedTouches].find((H) => H.identifier === o.touchId)),
      !p || p.identifier !== o.touchId)
    )
      return;
  } else p = y;
  if (!o.isTouched) {
    o.startMoving && o.isScrolling && c.emit("touchMoveOpposite", y);
    return;
  }
  const x = p.pageX,
    b = p.pageY;
  if (y.preventedByNestedSwiper) {
    (f.startX = x), (f.startY = b);
    return;
  }
  if (!c.allowTouchMove) {
    y.target.matches(o.focusableElements) || (c.allowClick = !1),
      o.isTouched &&
        (Object.assign(f, { startX: x, startY: b, currentX: x, currentY: b }),
        (o.touchStartTime = ms()));
    return;
  }
  if (d.touchReleaseOnEdges && !d.loop)
    if (c.isVertical()) {
      if (
        (b < f.startY && c.translate <= c.maxTranslate()) ||
        (b > f.startY && c.translate >= c.minTranslate())
      ) {
        (o.isTouched = !1), (o.isMoved = !1);
        return;
      }
    } else {
      if (
        m &&
        ((x > f.startX && -c.translate <= c.maxTranslate()) ||
          (x < f.startX && -c.translate >= c.minTranslate()))
      )
        return;
      if (
        !m &&
        ((x < f.startX && c.translate <= c.maxTranslate()) ||
          (x > f.startX && c.translate >= c.minTranslate()))
      )
        return;
    }
  if (
    (l.activeElement &&
      l.activeElement.matches(o.focusableElements) &&
      l.activeElement !== y.target &&
      y.pointerType !== "mouse" &&
      l.activeElement.blur(),
    l.activeElement &&
      y.target === l.activeElement &&
      y.target.matches(o.focusableElements))
  ) {
    (o.isMoved = !0), (c.allowClick = !1);
    return;
  }
  o.allowTouchCallbacks && c.emit("touchMove", y),
    (f.previousX = f.currentX),
    (f.previousY = f.currentY),
    (f.currentX = x),
    (f.currentY = b);
  const A = f.currentX - f.startX,
    R = f.currentY - f.startY;
  if (c.params.threshold && Math.sqrt(A ** 2 + R ** 2) < c.params.threshold)
    return;
  if (typeof o.isScrolling > "u") {
    let H;
    (c.isHorizontal() && f.currentY === f.startY) ||
    (c.isVertical() && f.currentX === f.startX)
      ? (o.isScrolling = !1)
      : A * A + R * R >= 25 &&
        ((H = (Math.atan2(Math.abs(R), Math.abs(A)) * 180) / Math.PI),
        (o.isScrolling = c.isHorizontal()
          ? H > d.touchAngle
          : 90 - H > d.touchAngle));
  }
  if (
    (o.isScrolling && c.emit("touchMoveOpposite", y),
    typeof o.startMoving > "u" &&
      (f.currentX !== f.startX || f.currentY !== f.startY) &&
      (o.startMoving = !0),
    o.isScrolling ||
      (y.type === "touchmove" && o.preventTouchMoveFromPointerMove))
  ) {
    o.isTouched = !1;
    return;
  }
  if (!o.startMoving) return;
  (c.allowClick = !1),
    !d.cssMode && y.cancelable && y.preventDefault(),
    d.touchMoveStopPropagation && !d.nested && y.stopPropagation();
  let j = c.isHorizontal() ? A : R,
    L = c.isHorizontal() ? f.currentX - f.previousX : f.currentY - f.previousY;
  d.oneWayMovement &&
    ((j = Math.abs(j) * (m ? 1 : -1)), (L = Math.abs(L) * (m ? 1 : -1))),
    (f.diff = j),
    (j *= d.touchRatio),
    m && ((j = -j), (L = -L));
  const q = c.touchesDirection;
  (c.swipeDirection = j > 0 ? "prev" : "next"),
    (c.touchesDirection = L > 0 ? "prev" : "next");
  const E = c.params.loop && !d.cssMode,
    T =
      (c.touchesDirection === "next" && c.allowSlideNext) ||
      (c.touchesDirection === "prev" && c.allowSlidePrev);
  if (!o.isMoved) {
    if (
      (E && T && c.loopFix({ direction: c.swipeDirection }),
      (o.startTranslate = c.getTranslate()),
      c.setTransition(0),
      c.animating)
    ) {
      const H = new window.CustomEvent("transitionend", {
        bubbles: !0,
        cancelable: !0,
        detail: { bySwiperTouchMove: !0 },
      });
      c.wrapperEl.dispatchEvent(H);
    }
    (o.allowMomentumBounce = !1),
      d.grabCursor &&
        (c.allowSlideNext === !0 || c.allowSlidePrev === !0) &&
        c.setGrabCursor(!0),
      c.emit("sliderFirstMove", y);
  }
  if (
    (new Date().getTime(),
    d._loopSwapReset !== !1 &&
      o.isMoved &&
      o.allowThresholdMove &&
      q !== c.touchesDirection &&
      E &&
      T &&
      Math.abs(j) >= 1)
  ) {
    Object.assign(f, {
      startX: x,
      startY: b,
      currentX: x,
      currentY: b,
      startTranslate: o.currentTranslate,
    }),
      (o.loopSwapReset = !0),
      (o.startTranslate = o.currentTranslate);
    return;
  }
  c.emit("sliderMove", y),
    (o.isMoved = !0),
    (o.currentTranslate = j + o.startTranslate);
  let C = !0,
    Y = d.resistanceRatio;
  if (
    (d.touchReleaseOnEdges && (Y = 0),
    j > 0
      ? (E &&
          T &&
          o.allowThresholdMove &&
          o.currentTranslate >
            (d.centeredSlides
              ? c.minTranslate() -
                c.slidesSizesGrid[c.activeIndex + 1] -
                (d.slidesPerView !== "auto" &&
                c.slides.length - d.slidesPerView >= 2
                  ? c.slidesSizesGrid[c.activeIndex + 1] + c.params.spaceBetween
                  : 0) -
                c.params.spaceBetween
              : c.minTranslate()) &&
          c.loopFix({
            direction: "prev",
            setTranslate: !0,
            activeSlideIndex: 0,
          }),
        o.currentTranslate > c.minTranslate() &&
          ((C = !1),
          d.resistance &&
            (o.currentTranslate =
              c.minTranslate() -
              1 +
              (-c.minTranslate() + o.startTranslate + j) ** Y)))
      : j < 0 &&
        (E &&
          T &&
          o.allowThresholdMove &&
          o.currentTranslate <
            (d.centeredSlides
              ? c.maxTranslate() +
                c.slidesSizesGrid[c.slidesSizesGrid.length - 1] +
                c.params.spaceBetween +
                (d.slidesPerView !== "auto" &&
                c.slides.length - d.slidesPerView >= 2
                  ? c.slidesSizesGrid[c.slidesSizesGrid.length - 1] +
                    c.params.spaceBetween
                  : 0)
              : c.maxTranslate()) &&
          c.loopFix({
            direction: "next",
            setTranslate: !0,
            activeSlideIndex:
              c.slides.length -
              (d.slidesPerView === "auto"
                ? c.slidesPerViewDynamic()
                : Math.ceil(parseFloat(d.slidesPerView, 10))),
          }),
        o.currentTranslate < c.maxTranslate() &&
          ((C = !1),
          d.resistance &&
            (o.currentTranslate =
              c.maxTranslate() +
              1 -
              (c.maxTranslate() - o.startTranslate - j) ** Y))),
    C && (y.preventedByNestedSwiper = !0),
    !c.allowSlideNext &&
      c.swipeDirection === "next" &&
      o.currentTranslate < o.startTranslate &&
      (o.currentTranslate = o.startTranslate),
    !c.allowSlidePrev &&
      c.swipeDirection === "prev" &&
      o.currentTranslate > o.startTranslate &&
      (o.currentTranslate = o.startTranslate),
    !c.allowSlidePrev &&
      !c.allowSlideNext &&
      (o.currentTranslate = o.startTranslate),
    d.threshold > 0)
  )
    if (Math.abs(j) > d.threshold || o.allowThresholdMove) {
      if (!o.allowThresholdMove) {
        (o.allowThresholdMove = !0),
          (f.startX = f.currentX),
          (f.startY = f.currentY),
          (o.currentTranslate = o.startTranslate),
          (f.diff = c.isHorizontal()
            ? f.currentX - f.startX
            : f.currentY - f.startY);
        return;
      }
    } else {
      o.currentTranslate = o.startTranslate;
      return;
    }
  !d.followFinger ||
    d.cssMode ||
    (((d.freeMode && d.freeMode.enabled && c.freeMode) ||
      d.watchSlidesProgress) &&
      (c.updateActiveIndex(), c.updateSlidesClasses()),
    d.freeMode && d.freeMode.enabled && c.freeMode && c.freeMode.onTouchMove(),
    c.updateProgress(o.currentTranslate),
    c.setTranslate(o.currentTranslate));
}
function ob(s) {
  const l = this,
    c = l.touchEventsData;
  let o = s;
  o.originalEvent && (o = o.originalEvent);
  let d;
  if (o.type === "touchend" || o.type === "touchcancel") {
    if (
      ((d = [...o.changedTouches].find((H) => H.identifier === c.touchId)),
      !d || d.identifier !== c.touchId)
    )
      return;
  } else {
    if (c.touchId !== null || o.pointerId !== c.pointerId) return;
    d = o;
  }
  if (
    ["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(
      o.type
    ) &&
    !(
      ["pointercancel", "contextmenu"].includes(o.type) &&
      (l.browser.isSafari || l.browser.isWebView)
    )
  )
    return;
  (c.pointerId = null), (c.touchId = null);
  const {
    params: m,
    touches: g,
    rtlTranslate: y,
    slidesGrid: p,
    enabled: x,
  } = l;
  if (!x || (!m.simulateTouch && o.pointerType === "mouse")) return;
  if (
    (c.allowTouchCallbacks && l.emit("touchEnd", o),
    (c.allowTouchCallbacks = !1),
    !c.isTouched)
  ) {
    c.isMoved && m.grabCursor && l.setGrabCursor(!1),
      (c.isMoved = !1),
      (c.startMoving = !1);
    return;
  }
  m.grabCursor &&
    c.isMoved &&
    c.isTouched &&
    (l.allowSlideNext === !0 || l.allowSlidePrev === !0) &&
    l.setGrabCursor(!1);
  const b = ms(),
    A = b - c.touchStartTime;
  if (l.allowClick) {
    const H = o.path || (o.composedPath && o.composedPath());
    l.updateClickedSlide((H && H[0]) || o.target, H),
      l.emit("tap click", o),
      A < 300 &&
        b - c.lastClickTime < 300 &&
        l.emit("doubleTap doubleClick", o);
  }
  if (
    ((c.lastClickTime = ms()),
    ep(() => {
      l.destroyed || (l.allowClick = !0);
    }),
    !c.isTouched ||
      !c.isMoved ||
      !l.swipeDirection ||
      (g.diff === 0 && !c.loopSwapReset) ||
      (c.currentTranslate === c.startTranslate && !c.loopSwapReset))
  ) {
    (c.isTouched = !1), (c.isMoved = !1), (c.startMoving = !1);
    return;
  }
  (c.isTouched = !1), (c.isMoved = !1), (c.startMoving = !1);
  let R;
  if (
    (m.followFinger
      ? (R = y ? l.translate : -l.translate)
      : (R = -c.currentTranslate),
    m.cssMode)
  )
    return;
  if (m.freeMode && m.freeMode.enabled) {
    l.freeMode.onTouchEnd({ currentPos: R });
    return;
  }
  const j = R >= -l.maxTranslate() && !l.params.loop;
  let L = 0,
    q = l.slidesSizesGrid[0];
  for (
    let H = 0;
    H < p.length;
    H += H < m.slidesPerGroupSkip ? 1 : m.slidesPerGroup
  ) {
    const F = H < m.slidesPerGroupSkip - 1 ? 1 : m.slidesPerGroup;
    typeof p[H + F] < "u"
      ? (j || (R >= p[H] && R < p[H + F])) && ((L = H), (q = p[H + F] - p[H]))
      : (j || R >= p[H]) && ((L = H), (q = p[p.length - 1] - p[p.length - 2]));
  }
  let E = null,
    T = null;
  m.rewind &&
    (l.isBeginning
      ? (T =
          m.virtual && m.virtual.enabled && l.virtual
            ? l.virtual.slides.length - 1
            : l.slides.length - 1)
      : l.isEnd && (E = 0));
  const C = (R - p[L]) / q,
    Y = L < m.slidesPerGroupSkip - 1 ? 1 : m.slidesPerGroup;
  if (A > m.longSwipesMs) {
    if (!m.longSwipes) {
      l.slideTo(l.activeIndex);
      return;
    }
    l.swipeDirection === "next" &&
      (C >= m.longSwipesRatio
        ? l.slideTo(m.rewind && l.isEnd ? E : L + Y)
        : l.slideTo(L)),
      l.swipeDirection === "prev" &&
        (C > 1 - m.longSwipesRatio
          ? l.slideTo(L + Y)
          : T !== null && C < 0 && Math.abs(C) > m.longSwipesRatio
          ? l.slideTo(T)
          : l.slideTo(L));
  } else {
    if (!m.shortSwipes) {
      l.slideTo(l.activeIndex);
      return;
    }
    l.navigation &&
    (o.target === l.navigation.nextEl || o.target === l.navigation.prevEl)
      ? o.target === l.navigation.nextEl
        ? l.slideTo(L + Y)
        : l.slideTo(L)
      : (l.swipeDirection === "next" && l.slideTo(E !== null ? E : L + Y),
        l.swipeDirection === "prev" && l.slideTo(T !== null ? T : L));
  }
}
function Dh() {
  const s = this,
    { params: l, el: c } = s;
  if (c && c.offsetWidth === 0) return;
  l.breakpoints && s.setBreakpoint();
  const { allowSlideNext: o, allowSlidePrev: d, snapGrid: f } = s,
    m = s.virtual && s.params.virtual.enabled;
  (s.allowSlideNext = !0),
    (s.allowSlidePrev = !0),
    s.updateSize(),
    s.updateSlides(),
    s.updateSlidesClasses();
  const g = m && l.loop;
  (l.slidesPerView === "auto" || l.slidesPerView > 1) &&
  s.isEnd &&
  !s.isBeginning &&
  !s.params.centeredSlides &&
  !g
    ? s.slideTo(s.slides.length - 1, 0, !1, !0)
    : s.params.loop && !m
    ? s.slideToLoop(s.realIndex, 0, !1, !0)
    : s.slideTo(s.activeIndex, 0, !1, !0),
    s.autoplay &&
      s.autoplay.running &&
      s.autoplay.paused &&
      (clearTimeout(s.autoplay.resizeTimeout),
      (s.autoplay.resizeTimeout = setTimeout(() => {
        s.autoplay &&
          s.autoplay.running &&
          s.autoplay.paused &&
          s.autoplay.resume();
      }, 500))),
    (s.allowSlidePrev = d),
    (s.allowSlideNext = o),
    s.params.watchOverflow && f !== s.snapGrid && s.checkOverflow();
}
function cb(s) {
  const l = this;
  l.enabled &&
    (l.allowClick ||
      (l.params.preventClicks && s.preventDefault(),
      l.params.preventClicksPropagation &&
        l.animating &&
        (s.stopPropagation(), s.stopImmediatePropagation())));
}
function ub() {
  const s = this,
    { wrapperEl: l, rtlTranslate: c, enabled: o } = s;
  if (!o) return;
  (s.previousTranslate = s.translate),
    s.isHorizontal()
      ? (s.translate = -l.scrollLeft)
      : (s.translate = -l.scrollTop),
    s.translate === 0 && (s.translate = 0),
    s.updateActiveIndex(),
    s.updateSlidesClasses();
  let d;
  const f = s.maxTranslate() - s.minTranslate();
  f === 0 ? (d = 0) : (d = (s.translate - s.minTranslate()) / f),
    d !== s.progress && s.updateProgress(c ? -s.translate : s.translate),
    s.emit("setTranslate", s.translate, !1);
}
function db(s) {
  const l = this;
  hs(l, s.target),
    !(
      l.params.cssMode ||
      (l.params.slidesPerView !== "auto" && !l.params.autoHeight)
    ) && l.update();
}
function fb() {
  const s = this;
  s.documentTouchHandlerProceeded ||
    ((s.documentTouchHandlerProceeded = !0),
    s.params.touchReleaseOnEdges && (s.el.style.touchAction = "auto"));
}
const rp = (s, l) => {
  const c = Ut(),
    { params: o, el: d, wrapperEl: f, device: m } = s,
    g = !!o.nested,
    y = l === "on" ? "addEventListener" : "removeEventListener",
    p = l;
  !d ||
    typeof d == "string" ||
    (c[y]("touchstart", s.onDocumentTouchStart, { passive: !1, capture: g }),
    d[y]("touchstart", s.onTouchStart, { passive: !1 }),
    d[y]("pointerdown", s.onTouchStart, { passive: !1 }),
    c[y]("touchmove", s.onTouchMove, { passive: !1, capture: g }),
    c[y]("pointermove", s.onTouchMove, { passive: !1, capture: g }),
    c[y]("touchend", s.onTouchEnd, { passive: !0 }),
    c[y]("pointerup", s.onTouchEnd, { passive: !0 }),
    c[y]("pointercancel", s.onTouchEnd, { passive: !0 }),
    c[y]("touchcancel", s.onTouchEnd, { passive: !0 }),
    c[y]("pointerout", s.onTouchEnd, { passive: !0 }),
    c[y]("pointerleave", s.onTouchEnd, { passive: !0 }),
    c[y]("contextmenu", s.onTouchEnd, { passive: !0 }),
    (o.preventClicks || o.preventClicksPropagation) &&
      d[y]("click", s.onClick, !0),
    o.cssMode && f[y]("scroll", s.onScroll),
    o.updateOnWindowResize
      ? s[p](
          m.ios || m.android
            ? "resize orientationchange observerUpdate"
            : "resize observerUpdate",
          Dh,
          !0
        )
      : s[p]("observerUpdate", Dh, !0),
    d[y]("load", s.onLoad, { capture: !0 }));
};
function hb() {
  const s = this,
    { params: l } = s;
  (s.onTouchStart = sb.bind(s)),
    (s.onTouchMove = rb.bind(s)),
    (s.onTouchEnd = ob.bind(s)),
    (s.onDocumentTouchStart = fb.bind(s)),
    l.cssMode && (s.onScroll = ub.bind(s)),
    (s.onClick = cb.bind(s)),
    (s.onLoad = db.bind(s)),
    rp(s, "on");
}
function pb() {
  rp(this, "off");
}
var mb = { attachEvents: hb, detachEvents: pb };
const zh = (s, l) => s.grid && l.grid && l.grid.rows > 1;
function yb() {
  const s = this,
    { realIndex: l, initialized: c, params: o, el: d } = s,
    f = o.breakpoints;
  if (!f || (f && Object.keys(f).length === 0)) return;
  const m = Ut(),
    g =
      o.breakpointsBase === "window" || !o.breakpointsBase
        ? o.breakpointsBase
        : "container",
    y =
      ["window", "container"].includes(o.breakpointsBase) || !o.breakpointsBase
        ? s.el
        : m.querySelector(o.breakpointsBase),
    p = s.getBreakpoint(f, g, y);
  if (!p || s.currentBreakpoint === p) return;
  const b = (p in f ? f[p] : void 0) || s.originalParams,
    A = zh(s, o),
    R = zh(s, b),
    j = s.params.grabCursor,
    L = b.grabCursor,
    q = o.enabled;
  A && !R
    ? (d.classList.remove(
        `${o.containerModifierClass}grid`,
        `${o.containerModifierClass}grid-column`
      ),
      s.emitContainerClasses())
    : !A &&
      R &&
      (d.classList.add(`${o.containerModifierClass}grid`),
      ((b.grid.fill && b.grid.fill === "column") ||
        (!b.grid.fill && o.grid.fill === "column")) &&
        d.classList.add(`${o.containerModifierClass}grid-column`),
      s.emitContainerClasses()),
    j && !L ? s.unsetGrabCursor() : !j && L && s.setGrabCursor(),
    ["navigation", "pagination", "scrollbar"].forEach((F) => {
      if (typeof b[F] > "u") return;
      const _ = o[F] && o[F].enabled,
        P = b[F] && b[F].enabled;
      _ && !P && s[F].disable(), !_ && P && s[F].enable();
    });
  const E = b.direction && b.direction !== o.direction,
    T = o.loop && (b.slidesPerView !== o.slidesPerView || E),
    C = o.loop;
  E && c && s.changeDirection(), mt(s.params, b);
  const Y = s.params.enabled,
    H = s.params.loop;
  Object.assign(s, {
    allowTouchMove: s.params.allowTouchMove,
    allowSlideNext: s.params.allowSlideNext,
    allowSlidePrev: s.params.allowSlidePrev,
  }),
    q && !Y ? s.disable() : !q && Y && s.enable(),
    (s.currentBreakpoint = p),
    s.emit("_beforeBreakpoint", b),
    c &&
      (T
        ? (s.loopDestroy(), s.loopCreate(l), s.updateSlides())
        : !C && H
        ? (s.loopCreate(l), s.updateSlides())
        : C && !H && s.loopDestroy()),
    s.emit("breakpoint", b);
}
function gb(s, l, c) {
  if ((l === void 0 && (l = "window"), !s || (l === "container" && !c))) return;
  let o = !1;
  const d = $e(),
    f = l === "window" ? d.innerHeight : c.clientHeight,
    m = Object.keys(s).map((g) => {
      if (typeof g == "string" && g.indexOf("@") === 0) {
        const y = parseFloat(g.substr(1));
        return { value: f * y, point: g };
      }
      return { value: g, point: g };
    });
  m.sort((g, y) => parseInt(g.value, 10) - parseInt(y.value, 10));
  for (let g = 0; g < m.length; g += 1) {
    const { point: y, value: p } = m[g];
    l === "window"
      ? d.matchMedia(`(min-width: ${p}px)`).matches && (o = y)
      : p <= c.clientWidth && (o = y);
  }
  return o || "max";
}
var vb = { setBreakpoint: yb, getBreakpoint: gb };
function xb(s, l) {
  const c = [];
  return (
    s.forEach((o) => {
      typeof o == "object"
        ? Object.keys(o).forEach((d) => {
            o[d] && c.push(l + d);
          })
        : typeof o == "string" && c.push(l + o);
    }),
    c
  );
}
function bb() {
  const s = this,
    { classNames: l, params: c, rtl: o, el: d, device: f } = s,
    m = xb(
      [
        "initialized",
        c.direction,
        { "free-mode": s.params.freeMode && c.freeMode.enabled },
        { autoheight: c.autoHeight },
        { rtl: o },
        { grid: c.grid && c.grid.rows > 1 },
        {
          "grid-column": c.grid && c.grid.rows > 1 && c.grid.fill === "column",
        },
        { android: f.android },
        { ios: f.ios },
        { "css-mode": c.cssMode },
        { centered: c.cssMode && c.centeredSlides },
        { "watch-progress": c.watchSlidesProgress },
      ],
      c.containerModifierClass
    );
  l.push(...m), d.classList.add(...l), s.emitContainerClasses();
}
function Ab() {
  const s = this,
    { el: l, classNames: c } = s;
  !l ||
    typeof l == "string" ||
    (l.classList.remove(...c), s.emitContainerClasses());
}
var Sb = { addClasses: bb, removeClasses: Ab };
function wb() {
  const s = this,
    { isLocked: l, params: c } = s,
    { slidesOffsetBefore: o } = c;
  if (o) {
    const d = s.slides.length - 1,
      f = s.slidesGrid[d] + s.slidesSizesGrid[d] + o * 2;
    s.isLocked = s.size > f;
  } else s.isLocked = s.snapGrid.length === 1;
  c.allowSlideNext === !0 && (s.allowSlideNext = !s.isLocked),
    c.allowSlidePrev === !0 && (s.allowSlidePrev = !s.isLocked),
    l && l !== s.isLocked && (s.isEnd = !1),
    l !== s.isLocked && s.emit(s.isLocked ? "lock" : "unlock");
}
var jb = { checkOverflow: wb },
  oc = {
    init: !0,
    direction: "horizontal",
    oneWayMovement: !1,
    swiperElementNodeName: "SWIPER-CONTAINER",
    touchEventsTarget: "wrapper",
    initialSlide: 0,
    speed: 300,
    cssMode: !1,
    updateOnWindowResize: !0,
    resizeObserver: !0,
    nested: !1,
    createElements: !1,
    eventsPrefix: "swiper",
    enabled: !0,
    focusableElements: "input, select, option, textarea, button, video, label",
    width: null,
    height: null,
    preventInteractionOnTransition: !1,
    userAgent: null,
    url: null,
    edgeSwipeDetection: !1,
    edgeSwipeThreshold: 20,
    autoHeight: !1,
    setWrapperSize: !1,
    virtualTranslate: !1,
    effect: "slide",
    breakpoints: void 0,
    breakpointsBase: "window",
    spaceBetween: 0,
    slidesPerView: 1,
    slidesPerGroup: 1,
    slidesPerGroupSkip: 0,
    slidesPerGroupAuto: !1,
    centeredSlides: !1,
    centeredSlidesBounds: !1,
    slidesOffsetBefore: 0,
    slidesOffsetAfter: 0,
    normalizeSlideIndex: !0,
    centerInsufficientSlides: !1,
    watchOverflow: !0,
    roundLengths: !1,
    touchRatio: 1,
    touchAngle: 45,
    simulateTouch: !0,
    shortSwipes: !0,
    longSwipes: !0,
    longSwipesRatio: 0.5,
    longSwipesMs: 300,
    followFinger: !0,
    allowTouchMove: !0,
    threshold: 5,
    touchMoveStopPropagation: !1,
    touchStartPreventDefault: !0,
    touchStartForcePreventDefault: !1,
    touchReleaseOnEdges: !1,
    uniqueNavElements: !0,
    resistance: !0,
    resistanceRatio: 0.85,
    watchSlidesProgress: !1,
    grabCursor: !1,
    preventClicks: !0,
    preventClicksPropagation: !0,
    slideToClickedSlide: !1,
    loop: !1,
    loopAddBlankSlides: !0,
    loopAdditionalSlides: 0,
    loopPreventsSliding: !0,
    rewind: !1,
    allowSlidePrev: !0,
    allowSlideNext: !0,
    swipeHandler: null,
    noSwiping: !0,
    noSwipingClass: "swiper-no-swiping",
    noSwipingSelector: null,
    passiveListeners: !0,
    maxBackfaceHiddenSlides: 10,
    containerModifierClass: "swiper-",
    slideClass: "swiper-slide",
    slideBlankClass: "swiper-slide-blank",
    slideActiveClass: "swiper-slide-active",
    slideVisibleClass: "swiper-slide-visible",
    slideFullyVisibleClass: "swiper-slide-fully-visible",
    slideNextClass: "swiper-slide-next",
    slidePrevClass: "swiper-slide-prev",
    wrapperClass: "swiper-wrapper",
    lazyPreloaderClass: "swiper-lazy-preloader",
    lazyPreloadPrevNext: 0,
    runCallbacksOnInit: !0,
    _emitClasses: !1,
  };
function Tb(s, l) {
  return function (o) {
    o === void 0 && (o = {});
    const d = Object.keys(o)[0],
      f = o[d];
    if (typeof f != "object" || f === null) {
      mt(l, o);
      return;
    }
    if (
      (s[d] === !0 && (s[d] = { enabled: !0 }),
      d === "navigation" &&
        s[d] &&
        s[d].enabled &&
        !s[d].prevEl &&
        !s[d].nextEl &&
        (s[d].auto = !0),
      ["pagination", "scrollbar"].indexOf(d) >= 0 &&
        s[d] &&
        s[d].enabled &&
        !s[d].el &&
        (s[d].auto = !0),
      !(d in s && "enabled" in f))
    ) {
      mt(l, o);
      return;
    }
    typeof s[d] == "object" && !("enabled" in s[d]) && (s[d].enabled = !0),
      s[d] || (s[d] = { enabled: !1 }),
      mt(l, o);
  };
}
const _o = {
    eventsEmitter: Sx,
    update: zx,
    translate: Yx,
    transition: Qx,
    slide: Fx,
    loop: tb,
    grabCursor: ib,
    events: mb,
    breakpoints: vb,
    checkOverflow: jb,
    classes: Sb,
  },
  $o = {};
let vc = class en {
  constructor() {
    let l, c;
    for (var o = arguments.length, d = new Array(o), f = 0; f < o; f++)
      d[f] = arguments[f];
    d.length === 1 &&
    d[0].constructor &&
    Object.prototype.toString.call(d[0]).slice(8, -1) === "Object"
      ? (c = d[0])
      : ([l, c] = d),
      c || (c = {}),
      (c = mt({}, c)),
      l && !c.el && (c.el = l);
    const m = Ut();
    if (
      c.el &&
      typeof c.el == "string" &&
      m.querySelectorAll(c.el).length > 1
    ) {
      const x = [];
      return (
        m.querySelectorAll(c.el).forEach((b) => {
          const A = mt({}, c, { el: b });
          x.push(new en(A));
        }),
        x
      );
    }
    const g = this;
    (g.__swiper__ = !0),
      (g.support = ap()),
      (g.device = ip({ userAgent: c.userAgent })),
      (g.browser = lp()),
      (g.eventsListeners = {}),
      (g.eventsAnyListeners = []),
      (g.modules = [...g.__modules__]),
      c.modules && Array.isArray(c.modules) && g.modules.push(...c.modules);
    const y = {};
    g.modules.forEach((x) => {
      x({
        params: c,
        swiper: g,
        extendParams: Tb(c, y),
        on: g.on.bind(g),
        once: g.once.bind(g),
        off: g.off.bind(g),
        emit: g.emit.bind(g),
      });
    });
    const p = mt({}, oc, y);
    return (
      (g.params = mt({}, p, $o, c)),
      (g.originalParams = mt({}, g.params)),
      (g.passedParams = mt({}, c)),
      g.params &&
        g.params.on &&
        Object.keys(g.params.on).forEach((x) => {
          g.on(x, g.params.on[x]);
        }),
      g.params && g.params.onAny && g.onAny(g.params.onAny),
      Object.assign(g, {
        enabled: g.params.enabled,
        el: l,
        classNames: [],
        slides: [],
        slidesGrid: [],
        snapGrid: [],
        slidesSizesGrid: [],
        isHorizontal() {
          return g.params.direction === "horizontal";
        },
        isVertical() {
          return g.params.direction === "vertical";
        },
        activeIndex: 0,
        realIndex: 0,
        isBeginning: !0,
        isEnd: !1,
        translate: 0,
        previousTranslate: 0,
        progress: 0,
        velocity: 0,
        animating: !1,
        cssOverflowAdjustment() {
          return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
        },
        allowSlideNext: g.params.allowSlideNext,
        allowSlidePrev: g.params.allowSlidePrev,
        touchEventsData: {
          isTouched: void 0,
          isMoved: void 0,
          allowTouchCallbacks: void 0,
          touchStartTime: void 0,
          isScrolling: void 0,
          currentTranslate: void 0,
          startTranslate: void 0,
          allowThresholdMove: void 0,
          focusableElements: g.params.focusableElements,
          lastClickTime: 0,
          clickTimeout: void 0,
          velocities: [],
          allowMomentumBounce: void 0,
          startMoving: void 0,
          pointerId: null,
          touchId: null,
        },
        allowClick: !0,
        allowTouchMove: g.params.allowTouchMove,
        touches: { startX: 0, startY: 0, currentX: 0, currentY: 0, diff: 0 },
        imagesToLoad: [],
        imagesLoaded: 0,
      }),
      g.emit("_swiper"),
      g.params.init && g.init(),
      g
    );
  }
  getDirectionLabel(l) {
    return this.isHorizontal()
      ? l
      : {
          width: "height",
          "margin-top": "margin-left",
          "margin-bottom ": "margin-right",
          "margin-left": "margin-top",
          "margin-right": "margin-bottom",
          "padding-left": "padding-top",
          "padding-right": "padding-bottom",
          marginRight: "marginBottom",
        }[l];
  }
  getSlideIndex(l) {
    const { slidesEl: c, params: o } = this,
      d = Bt(c, `.${o.slideClass}, swiper-slide`),
      f = vs(d[0]);
    return vs(l) - f;
  }
  getSlideIndexByData(l) {
    return this.getSlideIndex(
      this.slides.find(
        (c) => c.getAttribute("data-swiper-slide-index") * 1 === l
      )
    );
  }
  getSlideIndexWhenGrid(l) {
    return (
      this.grid &&
        this.params.grid &&
        this.params.grid.rows > 1 &&
        (this.params.grid.fill === "column"
          ? (l = Math.floor(l / this.params.grid.rows))
          : this.params.grid.fill === "row" &&
            (l = l % Math.ceil(this.slides.length / this.params.grid.rows))),
      l
    );
  }
  recalcSlides() {
    const l = this,
      { slidesEl: c, params: o } = l;
    l.slides = Bt(c, `.${o.slideClass}, swiper-slide`);
  }
  enable() {
    const l = this;
    l.enabled ||
      ((l.enabled = !0),
      l.params.grabCursor && l.setGrabCursor(),
      l.emit("enable"));
  }
  disable() {
    const l = this;
    l.enabled &&
      ((l.enabled = !1),
      l.params.grabCursor && l.unsetGrabCursor(),
      l.emit("disable"));
  }
  setProgress(l, c) {
    const o = this;
    l = Math.min(Math.max(l, 0), 1);
    const d = o.minTranslate(),
      m = (o.maxTranslate() - d) * l + d;
    o.translateTo(m, typeof c > "u" ? 0 : c),
      o.updateActiveIndex(),
      o.updateSlidesClasses();
  }
  emitContainerClasses() {
    const l = this;
    if (!l.params._emitClasses || !l.el) return;
    const c = l.el.className
      .split(" ")
      .filter(
        (o) =>
          o.indexOf("swiper") === 0 ||
          o.indexOf(l.params.containerModifierClass) === 0
      );
    l.emit("_containerClasses", c.join(" "));
  }
  getSlideClasses(l) {
    const c = this;
    return c.destroyed
      ? ""
      : l.className
          .split(" ")
          .filter(
            (o) =>
              o.indexOf("swiper-slide") === 0 ||
              o.indexOf(c.params.slideClass) === 0
          )
          .join(" ");
  }
  emitSlidesClasses() {
    const l = this;
    if (!l.params._emitClasses || !l.el) return;
    const c = [];
    l.slides.forEach((o) => {
      const d = l.getSlideClasses(o);
      c.push({ slideEl: o, classNames: d }), l.emit("_slideClass", o, d);
    }),
      l.emit("_slideClasses", c);
  }
  slidesPerViewDynamic(l, c) {
    l === void 0 && (l = "current"), c === void 0 && (c = !1);
    const o = this,
      {
        params: d,
        slides: f,
        slidesGrid: m,
        slidesSizesGrid: g,
        size: y,
        activeIndex: p,
      } = o;
    let x = 1;
    if (typeof d.slidesPerView == "number") return d.slidesPerView;
    if (d.centeredSlides) {
      let b = f[p] ? Math.ceil(f[p].swiperSlideSize) : 0,
        A;
      for (let R = p + 1; R < f.length; R += 1)
        f[R] &&
          !A &&
          ((b += Math.ceil(f[R].swiperSlideSize)), (x += 1), b > y && (A = !0));
      for (let R = p - 1; R >= 0; R -= 1)
        f[R] &&
          !A &&
          ((b += f[R].swiperSlideSize), (x += 1), b > y && (A = !0));
    } else if (l === "current")
      for (let b = p + 1; b < f.length; b += 1)
        (c ? m[b] + g[b] - m[p] < y : m[b] - m[p] < y) && (x += 1);
    else for (let b = p - 1; b >= 0; b -= 1) m[p] - m[b] < y && (x += 1);
    return x;
  }
  update() {
    const l = this;
    if (!l || l.destroyed) return;
    const { snapGrid: c, params: o } = l;
    o.breakpoints && l.setBreakpoint(),
      [...l.el.querySelectorAll('[loading="lazy"]')].forEach((m) => {
        m.complete && hs(l, m);
      }),
      l.updateSize(),
      l.updateSlides(),
      l.updateProgress(),
      l.updateSlidesClasses();
    function d() {
      const m = l.rtlTranslate ? l.translate * -1 : l.translate,
        g = Math.min(Math.max(m, l.maxTranslate()), l.minTranslate());
      l.setTranslate(g), l.updateActiveIndex(), l.updateSlidesClasses();
    }
    let f;
    if (o.freeMode && o.freeMode.enabled && !o.cssMode)
      d(), o.autoHeight && l.updateAutoHeight();
    else {
      if (
        (o.slidesPerView === "auto" || o.slidesPerView > 1) &&
        l.isEnd &&
        !o.centeredSlides
      ) {
        const m = l.virtual && o.virtual.enabled ? l.virtual.slides : l.slides;
        f = l.slideTo(m.length - 1, 0, !1, !0);
      } else f = l.slideTo(l.activeIndex, 0, !1, !0);
      f || d();
    }
    o.watchOverflow && c !== l.snapGrid && l.checkOverflow(), l.emit("update");
  }
  changeDirection(l, c) {
    c === void 0 && (c = !0);
    const o = this,
      d = o.params.direction;
    return (
      l || (l = d === "horizontal" ? "vertical" : "horizontal"),
      l === d ||
        (l !== "horizontal" && l !== "vertical") ||
        (o.el.classList.remove(`${o.params.containerModifierClass}${d}`),
        o.el.classList.add(`${o.params.containerModifierClass}${l}`),
        o.emitContainerClasses(),
        (o.params.direction = l),
        o.slides.forEach((f) => {
          l === "vertical" ? (f.style.width = "") : (f.style.height = "");
        }),
        o.emit("changeDirection"),
        c && o.update()),
      o
    );
  }
  changeLanguageDirection(l) {
    const c = this;
    (c.rtl && l === "rtl") ||
      (!c.rtl && l === "ltr") ||
      ((c.rtl = l === "rtl"),
      (c.rtlTranslate = c.params.direction === "horizontal" && c.rtl),
      c.rtl
        ? (c.el.classList.add(`${c.params.containerModifierClass}rtl`),
          (c.el.dir = "rtl"))
        : (c.el.classList.remove(`${c.params.containerModifierClass}rtl`),
          (c.el.dir = "ltr")),
      c.update());
  }
  mount(l) {
    const c = this;
    if (c.mounted) return !0;
    let o = l || c.params.el;
    if ((typeof o == "string" && (o = document.querySelector(o)), !o))
      return !1;
    (o.swiper = c),
      o.parentNode &&
        o.parentNode.host &&
        o.parentNode.host.nodeName ===
          c.params.swiperElementNodeName.toUpperCase() &&
        (c.isElement = !0);
    const d = () =>
      `.${(c.params.wrapperClass || "").trim().split(" ").join(".")}`;
    let m =
      o && o.shadowRoot && o.shadowRoot.querySelector
        ? o.shadowRoot.querySelector(d())
        : Bt(o, d())[0];
    return (
      !m &&
        c.params.createElements &&
        ((m = gs("div", c.params.wrapperClass)),
        o.append(m),
        Bt(o, `.${c.params.slideClass}`).forEach((g) => {
          m.append(g);
        })),
      Object.assign(c, {
        el: o,
        wrapperEl: m,
        slidesEl:
          c.isElement && !o.parentNode.host.slideSlots ? o.parentNode.host : m,
        hostEl: c.isElement ? o.parentNode.host : o,
        mounted: !0,
        rtl: o.dir.toLowerCase() === "rtl" || Mn(o, "direction") === "rtl",
        rtlTranslate:
          c.params.direction === "horizontal" &&
          (o.dir.toLowerCase() === "rtl" || Mn(o, "direction") === "rtl"),
        wrongRTL: Mn(m, "display") === "-webkit-box",
      }),
      !0
    );
  }
  init(l) {
    const c = this;
    if (c.initialized || c.mount(l) === !1) return c;
    c.emit("beforeInit"),
      c.params.breakpoints && c.setBreakpoint(),
      c.addClasses(),
      c.updateSize(),
      c.updateSlides(),
      c.params.watchOverflow && c.checkOverflow(),
      c.params.grabCursor && c.enabled && c.setGrabCursor(),
      c.params.loop && c.virtual && c.params.virtual.enabled
        ? c.slideTo(
            c.params.initialSlide + c.virtual.slidesBefore,
            0,
            c.params.runCallbacksOnInit,
            !1,
            !0
          )
        : c.slideTo(
            c.params.initialSlide,
            0,
            c.params.runCallbacksOnInit,
            !1,
            !0
          ),
      c.params.loop && c.loopCreate(void 0, !0),
      c.attachEvents();
    const d = [...c.el.querySelectorAll('[loading="lazy"]')];
    return (
      c.isElement && d.push(...c.hostEl.querySelectorAll('[loading="lazy"]')),
      d.forEach((f) => {
        f.complete
          ? hs(c, f)
          : f.addEventListener("load", (m) => {
              hs(c, m.target);
            });
      }),
      rc(c),
      (c.initialized = !0),
      rc(c),
      c.emit("init"),
      c.emit("afterInit"),
      c
    );
  }
  destroy(l, c) {
    l === void 0 && (l = !0), c === void 0 && (c = !0);
    const o = this,
      { params: d, el: f, wrapperEl: m, slides: g } = o;
    return (
      typeof o.params > "u" ||
        o.destroyed ||
        (o.emit("beforeDestroy"),
        (o.initialized = !1),
        o.detachEvents(),
        d.loop && o.loopDestroy(),
        c &&
          (o.removeClasses(),
          f && typeof f != "string" && f.removeAttribute("style"),
          m && m.removeAttribute("style"),
          g &&
            g.length &&
            g.forEach((y) => {
              y.classList.remove(
                d.slideVisibleClass,
                d.slideFullyVisibleClass,
                d.slideActiveClass,
                d.slideNextClass,
                d.slidePrevClass
              ),
                y.removeAttribute("style"),
                y.removeAttribute("data-swiper-slide-index");
            })),
        o.emit("destroy"),
        Object.keys(o.eventsListeners).forEach((y) => {
          o.off(y);
        }),
        l !== !1 &&
          (o.el && typeof o.el != "string" && (o.el.swiper = null), cx(o)),
        (o.destroyed = !0)),
      null
    );
  }
  static extendDefaults(l) {
    mt($o, l);
  }
  static get extendedDefaults() {
    return $o;
  }
  static get defaults() {
    return oc;
  }
  static installModule(l) {
    en.prototype.__modules__ || (en.prototype.__modules__ = []);
    const c = en.prototype.__modules__;
    typeof l == "function" && c.indexOf(l) < 0 && c.push(l);
  }
  static use(l) {
    return Array.isArray(l)
      ? (l.forEach((c) => en.installModule(c)), en)
      : (en.installModule(l), en);
  }
};
Object.keys(_o).forEach((s) => {
  Object.keys(_o[s]).forEach((l) => {
    vc.prototype[l] = _o[s][l];
  });
});
vc.use([bx, Ax]);
const op = [
  "eventsPrefix",
  "injectStyles",
  "injectStylesUrls",
  "modules",
  "init",
  "_direction",
  "oneWayMovement",
  "swiperElementNodeName",
  "touchEventsTarget",
  "initialSlide",
  "_speed",
  "cssMode",
  "updateOnWindowResize",
  "resizeObserver",
  "nested",
  "focusableElements",
  "_enabled",
  "_width",
  "_height",
  "preventInteractionOnTransition",
  "userAgent",
  "url",
  "_edgeSwipeDetection",
  "_edgeSwipeThreshold",
  "_freeMode",
  "_autoHeight",
  "setWrapperSize",
  "virtualTranslate",
  "_effect",
  "breakpoints",
  "breakpointsBase",
  "_spaceBetween",
  "_slidesPerView",
  "maxBackfaceHiddenSlides",
  "_grid",
  "_slidesPerGroup",
  "_slidesPerGroupSkip",
  "_slidesPerGroupAuto",
  "_centeredSlides",
  "_centeredSlidesBounds",
  "_slidesOffsetBefore",
  "_slidesOffsetAfter",
  "normalizeSlideIndex",
  "_centerInsufficientSlides",
  "_watchOverflow",
  "roundLengths",
  "touchRatio",
  "touchAngle",
  "simulateTouch",
  "_shortSwipes",
  "_longSwipes",
  "longSwipesRatio",
  "longSwipesMs",
  "_followFinger",
  "allowTouchMove",
  "_threshold",
  "touchMoveStopPropagation",
  "touchStartPreventDefault",
  "touchStartForcePreventDefault",
  "touchReleaseOnEdges",
  "uniqueNavElements",
  "_resistance",
  "_resistanceRatio",
  "_watchSlidesProgress",
  "_grabCursor",
  "preventClicks",
  "preventClicksPropagation",
  "_slideToClickedSlide",
  "_loop",
  "loopAdditionalSlides",
  "loopAddBlankSlides",
  "loopPreventsSliding",
  "_rewind",
  "_allowSlidePrev",
  "_allowSlideNext",
  "_swipeHandler",
  "_noSwiping",
  "noSwipingClass",
  "noSwipingSelector",
  "passiveListeners",
  "containerModifierClass",
  "slideClass",
  "slideActiveClass",
  "slideVisibleClass",
  "slideFullyVisibleClass",
  "slideNextClass",
  "slidePrevClass",
  "slideBlankClass",
  "wrapperClass",
  "lazyPreloaderClass",
  "lazyPreloadPrevNext",
  "runCallbacksOnInit",
  "observer",
  "observeParents",
  "observeSlideChildren",
  "a11y",
  "_autoplay",
  "_controller",
  "coverflowEffect",
  "cubeEffect",
  "fadeEffect",
  "flipEffect",
  "creativeEffect",
  "cardsEffect",
  "hashNavigation",
  "history",
  "keyboard",
  "mousewheel",
  "_navigation",
  "_pagination",
  "parallax",
  "_scrollbar",
  "_thumbs",
  "virtual",
  "zoom",
  "control",
];
function Jn(s) {
  return (
    typeof s == "object" &&
    s !== null &&
    s.constructor &&
    Object.prototype.toString.call(s).slice(8, -1) === "Object" &&
    !s.__swiper__
  );
}
function ka(s, l) {
  const c = ["__proto__", "constructor", "prototype"];
  Object.keys(l)
    .filter((o) => c.indexOf(o) < 0)
    .forEach((o) => {
      typeof s[o] > "u"
        ? (s[o] = l[o])
        : Jn(l[o]) && Jn(s[o]) && Object.keys(l[o]).length > 0
        ? l[o].__swiper__
          ? (s[o] = l[o])
          : ka(s[o], l[o])
        : (s[o] = l[o]);
    });
}
function cp(s) {
  return (
    s === void 0 && (s = {}),
    s.navigation &&
      typeof s.navigation.nextEl > "u" &&
      typeof s.navigation.prevEl > "u"
  );
}
function up(s) {
  return s === void 0 && (s = {}), s.pagination && typeof s.pagination.el > "u";
}
function dp(s) {
  return s === void 0 && (s = {}), s.scrollbar && typeof s.scrollbar.el > "u";
}
function fp(s) {
  s === void 0 && (s = "");
  const l = s
      .split(" ")
      .map((o) => o.trim())
      .filter((o) => !!o),
    c = [];
  return (
    l.forEach((o) => {
      c.indexOf(o) < 0 && c.push(o);
    }),
    c.join(" ")
  );
}
function Eb(s) {
  return (
    s === void 0 && (s = ""),
    s
      ? s.includes("swiper-wrapper")
        ? s
        : `swiper-wrapper ${s}`
      : "swiper-wrapper"
  );
}
function Cb(s) {
  let {
    swiper: l,
    slides: c,
    passedParams: o,
    changedParams: d,
    nextEl: f,
    prevEl: m,
    scrollbarEl: g,
    paginationEl: y,
  } = s;
  const p = d.filter(
      (W) => W !== "children" && W !== "direction" && W !== "wrapperClass"
    ),
    {
      params: x,
      pagination: b,
      navigation: A,
      scrollbar: R,
      virtual: j,
      thumbs: L,
    } = l;
  let q, E, T, C, Y, H, F, _;
  d.includes("thumbs") &&
    o.thumbs &&
    o.thumbs.swiper &&
    !o.thumbs.swiper.destroyed &&
    x.thumbs &&
    (!x.thumbs.swiper || x.thumbs.swiper.destroyed) &&
    (q = !0),
    d.includes("controller") &&
      o.controller &&
      o.controller.control &&
      x.controller &&
      !x.controller.control &&
      (E = !0),
    d.includes("pagination") &&
      o.pagination &&
      (o.pagination.el || y) &&
      (x.pagination || x.pagination === !1) &&
      b &&
      !b.el &&
      (T = !0),
    d.includes("scrollbar") &&
      o.scrollbar &&
      (o.scrollbar.el || g) &&
      (x.scrollbar || x.scrollbar === !1) &&
      R &&
      !R.el &&
      (C = !0),
    d.includes("navigation") &&
      o.navigation &&
      (o.navigation.prevEl || m) &&
      (o.navigation.nextEl || f) &&
      (x.navigation || x.navigation === !1) &&
      A &&
      !A.prevEl &&
      !A.nextEl &&
      (Y = !0);
  const P = (W) => {
    l[W] &&
      (l[W].destroy(),
      W === "navigation"
        ? (l.isElement && (l[W].prevEl.remove(), l[W].nextEl.remove()),
          (x[W].prevEl = void 0),
          (x[W].nextEl = void 0),
          (l[W].prevEl = void 0),
          (l[W].nextEl = void 0))
        : (l.isElement && l[W].el.remove(),
          (x[W].el = void 0),
          (l[W].el = void 0)));
  };
  d.includes("loop") &&
    l.isElement &&
    (x.loop && !o.loop ? (H = !0) : !x.loop && o.loop ? (F = !0) : (_ = !0)),
    p.forEach((W) => {
      if (Jn(x[W]) && Jn(o[W]))
        Object.assign(x[W], o[W]),
          (W === "navigation" || W === "pagination" || W === "scrollbar") &&
            "enabled" in o[W] &&
            !o[W].enabled &&
            P(W);
      else {
        const I = o[W];
        (I === !0 || I === !1) &&
        (W === "navigation" || W === "pagination" || W === "scrollbar")
          ? I === !1 && P(W)
          : (x[W] = o[W]);
      }
    }),
    p.includes("controller") &&
      !E &&
      l.controller &&
      l.controller.control &&
      x.controller &&
      x.controller.control &&
      (l.controller.control = x.controller.control),
    d.includes("children") && c && j && x.virtual.enabled
      ? ((j.slides = c), j.update(!0))
      : d.includes("virtual") &&
        j &&
        x.virtual.enabled &&
        (c && (j.slides = c), j.update(!0)),
    d.includes("children") && c && x.loop && (_ = !0),
    q && L.init() && L.update(!0),
    E && (l.controller.control = x.controller.control),
    T &&
      (l.isElement &&
        (!y || typeof y == "string") &&
        ((y = document.createElement("div")),
        y.classList.add("swiper-pagination"),
        y.part.add("pagination"),
        l.el.appendChild(y)),
      y && (x.pagination.el = y),
      b.init(),
      b.render(),
      b.update()),
    C &&
      (l.isElement &&
        (!g || typeof g == "string") &&
        ((g = document.createElement("div")),
        g.classList.add("swiper-scrollbar"),
        g.part.add("scrollbar"),
        l.el.appendChild(g)),
      g && (x.scrollbar.el = g),
      R.init(),
      R.updateSize(),
      R.setTranslate()),
    Y &&
      (l.isElement &&
        ((!f || typeof f == "string") &&
          ((f = document.createElement("div")),
          f.classList.add("swiper-button-next"),
          xs(f, l.hostEl.constructor.nextButtonSvg),
          f.part.add("button-next"),
          l.el.appendChild(f)),
        (!m || typeof m == "string") &&
          ((m = document.createElement("div")),
          m.classList.add("swiper-button-prev"),
          xs(m, l.hostEl.constructor.prevButtonSvg),
          m.part.add("button-prev"),
          l.el.appendChild(m))),
      f && (x.navigation.nextEl = f),
      m && (x.navigation.prevEl = m),
      A.init(),
      A.update()),
    d.includes("allowSlideNext") && (l.allowSlideNext = o.allowSlideNext),
    d.includes("allowSlidePrev") && (l.allowSlidePrev = o.allowSlidePrev),
    d.includes("direction") && l.changeDirection(o.direction, !1),
    (H || _) && l.loopDestroy(),
    (F || _) && l.loopCreate(),
    l.update();
}
function Nb(s, l) {
  s === void 0 && (s = {}), l === void 0 && (l = !0);
  const c = { on: {} },
    o = {},
    d = {};
  ka(c, oc), (c._emitClasses = !0), (c.init = !1);
  const f = {},
    m = op.map((y) => y.replace(/_/, "")),
    g = Object.assign({}, s);
  return (
    Object.keys(g).forEach((y) => {
      typeof s[y] > "u" ||
        (m.indexOf(y) >= 0
          ? Jn(s[y])
            ? ((c[y] = {}), (d[y] = {}), ka(c[y], s[y]), ka(d[y], s[y]))
            : ((c[y] = s[y]), (d[y] = s[y]))
          : y.search(/on[A-Z]/) === 0 && typeof s[y] == "function"
          ? l
            ? (o[`${y[2].toLowerCase()}${y.substr(3)}`] = s[y])
            : (c.on[`${y[2].toLowerCase()}${y.substr(3)}`] = s[y])
          : (f[y] = s[y]));
    }),
    ["navigation", "pagination", "scrollbar"].forEach((y) => {
      c[y] === !0 && (c[y] = {}), c[y] === !1 && delete c[y];
    }),
    { params: c, passedParams: d, rest: f, events: o }
  );
}
function Rb(s, l) {
  let {
    el: c,
    nextEl: o,
    prevEl: d,
    paginationEl: f,
    scrollbarEl: m,
    swiper: g,
  } = s;
  cp(l) &&
    o &&
    d &&
    ((g.params.navigation.nextEl = o),
    (g.originalParams.navigation.nextEl = o),
    (g.params.navigation.prevEl = d),
    (g.originalParams.navigation.prevEl = d)),
    up(l) &&
      f &&
      ((g.params.pagination.el = f), (g.originalParams.pagination.el = f)),
    dp(l) &&
      m &&
      ((g.params.scrollbar.el = m), (g.originalParams.scrollbar.el = m)),
    g.init(c);
}
function Mb(s, l, c, o, d) {
  const f = [];
  if (!l) return f;
  const m = (y) => {
    f.indexOf(y) < 0 && f.push(y);
  };
  if (c && o) {
    const y = o.map(d),
      p = c.map(d);
    y.join("") !== p.join("") && m("children"),
      o.length !== c.length && m("children");
  }
  return (
    op
      .filter((y) => y[0] === "_")
      .map((y) => y.replace(/_/, ""))
      .forEach((y) => {
        if (y in s && y in l)
          if (Jn(s[y]) && Jn(l[y])) {
            const p = Object.keys(s[y]),
              x = Object.keys(l[y]);
            p.length !== x.length
              ? m(y)
              : (p.forEach((b) => {
                  s[y][b] !== l[y][b] && m(y);
                }),
                x.forEach((b) => {
                  s[y][b] !== l[y][b] && m(y);
                }));
          } else s[y] !== l[y] && m(y);
      }),
    f
  );
}
const Ob = (s) => {
  !s ||
    s.destroyed ||
    !s.params.virtual ||
    (s.params.virtual && !s.params.virtual.enabled) ||
    (s.updateSlides(),
    s.updateProgress(),
    s.updateSlidesClasses(),
    s.emit("_virtualUpdated"),
    s.parallax &&
      s.params.parallax &&
      s.params.parallax.enabled &&
      s.parallax.setTranslate());
};
function bs() {
  return (
    (bs = Object.assign
      ? Object.assign.bind()
      : function (s) {
          for (var l = 1; l < arguments.length; l++) {
            var c = arguments[l];
            for (var o in c)
              Object.prototype.hasOwnProperty.call(c, o) && (s[o] = c[o]);
          }
          return s;
        }),
    bs.apply(this, arguments)
  );
}
function hp(s) {
  return (
    s.type && s.type.displayName && s.type.displayName.includes("SwiperSlide")
  );
}
function pp(s) {
  const l = [];
  return (
    qe.Children.toArray(s).forEach((c) => {
      hp(c)
        ? l.push(c)
        : c.props &&
          c.props.children &&
          pp(c.props.children).forEach((o) => l.push(o));
    }),
    l
  );
}
function Db(s) {
  const l = [],
    c = {
      "container-start": [],
      "container-end": [],
      "wrapper-start": [],
      "wrapper-end": [],
    };
  return (
    qe.Children.toArray(s).forEach((o) => {
      if (hp(o)) l.push(o);
      else if (o.props && o.props.slot && c[o.props.slot])
        c[o.props.slot].push(o);
      else if (o.props && o.props.children) {
        const d = pp(o.props.children);
        d.length > 0 ? d.forEach((f) => l.push(f)) : c["container-end"].push(o);
      } else c["container-end"].push(o);
    }),
    { slides: l, slots: c }
  );
}
function zb(s, l, c) {
  if (!c) return null;
  const o = (x) => {
      let b = x;
      return (
        x < 0 ? (b = l.length + x) : b >= l.length && (b = b - l.length), b
      );
    },
    d = s.isHorizontal()
      ? { [s.rtlTranslate ? "right" : "left"]: `${c.offset}px` }
      : { top: `${c.offset}px` },
    { from: f, to: m } = c,
    g = s.params.loop ? -l.length : 0,
    y = s.params.loop ? l.length * 2 : l.length,
    p = [];
  for (let x = g; x < y; x += 1) x >= f && x <= m && p.push(l[o(x)]);
  return p.map((x, b) =>
    qe.cloneElement(x, {
      swiper: s,
      style: d,
      key: x.props.virtualIndex || x.key || `slide-${b}`,
    })
  );
}
function qi(s, l) {
  return typeof window > "u" ? k.useEffect(s, l) : k.useLayoutEffect(s, l);
}
const Bh = k.createContext(null),
  Bb = k.createContext(null),
  mp = k.forwardRef(function (s, l) {
    let {
        className: c,
        tag: o = "div",
        wrapperTag: d = "div",
        children: f,
        onSwiper: m,
        ...g
      } = s === void 0 ? {} : s,
      y = !1;
    const [p, x] = k.useState("swiper"),
      [b, A] = k.useState(null),
      [R, j] = k.useState(!1),
      L = k.useRef(!1),
      q = k.useRef(null),
      E = k.useRef(null),
      T = k.useRef(null),
      C = k.useRef(null),
      Y = k.useRef(null),
      H = k.useRef(null),
      F = k.useRef(null),
      _ = k.useRef(null),
      { params: P, passedParams: W, rest: I, events: J } = Nb(g),
      { slides: te, slots: le } = Db(f),
      pe = () => {
        j(!R);
      };
    Object.assign(P.on, {
      _containerClasses(ae, w) {
        x(w);
      },
    });
    const ue = () => {
      Object.assign(P.on, J), (y = !0);
      const ae = { ...P };
      if (
        (delete ae.wrapperClass,
        (E.current = new vc(ae)),
        E.current.virtual && E.current.params.virtual.enabled)
      ) {
        E.current.virtual.slides = te;
        const w = {
          cache: !1,
          slides: te,
          renderExternal: A,
          renderExternalUpdate: !1,
        };
        ka(E.current.params.virtual, w),
          ka(E.current.originalParams.virtual, w);
      }
    };
    q.current || ue(), E.current && E.current.on("_beforeBreakpoint", pe);
    const O = () => {
        y ||
          !J ||
          !E.current ||
          Object.keys(J).forEach((ae) => {
            E.current.on(ae, J[ae]);
          });
      },
      K = () => {
        !J ||
          !E.current ||
          Object.keys(J).forEach((ae) => {
            E.current.off(ae, J[ae]);
          });
      };
    k.useEffect(() => () => {
      E.current && E.current.off("_beforeBreakpoint", pe);
    }),
      k.useEffect(() => {
        !L.current &&
          E.current &&
          (E.current.emitSlidesClasses(), (L.current = !0));
      }),
      qi(() => {
        if ((l && (l.current = q.current), !!q.current))
          return (
            E.current.destroyed && ue(),
            Rb(
              {
                el: q.current,
                nextEl: Y.current,
                prevEl: H.current,
                paginationEl: F.current,
                scrollbarEl: _.current,
                swiper: E.current,
              },
              P
            ),
            m && !E.current.destroyed && m(E.current),
            () => {
              E.current && !E.current.destroyed && E.current.destroy(!0, !1);
            }
          );
      }, []),
      qi(() => {
        O();
        const ae = Mb(W, T.current, te, C.current, (w) => w.key);
        return (
          (T.current = W),
          (C.current = te),
          ae.length &&
            E.current &&
            !E.current.destroyed &&
            Cb({
              swiper: E.current,
              slides: te,
              passedParams: W,
              changedParams: ae,
              nextEl: Y.current,
              prevEl: H.current,
              scrollbarEl: _.current,
              paginationEl: F.current,
            }),
          () => {
            K();
          }
        );
      }),
      qi(() => {
        Ob(E.current);
      }, [b]);
    function Z() {
      return P.virtual
        ? zb(E.current, te, b)
        : te.map((ae, w) =>
            qe.cloneElement(ae, { swiper: E.current, swiperSlideIndex: w })
          );
    }
    return qe.createElement(
      o,
      bs({ ref: q, className: fp(`${p}${c ? ` ${c}` : ""}`) }, I),
      qe.createElement(
        Bb.Provider,
        { value: E.current },
        le["container-start"],
        qe.createElement(
          d,
          { className: Eb(P.wrapperClass) },
          le["wrapper-start"],
          Z(),
          le["wrapper-end"]
        ),
        cp(P) &&
          qe.createElement(
            qe.Fragment,
            null,
            qe.createElement("div", {
              ref: H,
              className: "swiper-button-prev",
            }),
            qe.createElement("div", { ref: Y, className: "swiper-button-next" })
          ),
        dp(P) &&
          qe.createElement("div", { ref: _, className: "swiper-scrollbar" }),
        up(P) &&
          qe.createElement("div", { ref: F, className: "swiper-pagination" }),
        le["container-end"]
      )
    );
  });
mp.displayName = "Swiper";
const yp = k.forwardRef(function (s, l) {
  let {
    tag: c = "div",
    children: o,
    className: d = "",
    swiper: f,
    zoom: m,
    lazy: g,
    virtualIndex: y,
    swiperSlideIndex: p,
    ...x
  } = s === void 0 ? {} : s;
  const b = k.useRef(null),
    [A, R] = k.useState("swiper-slide"),
    [j, L] = k.useState(!1);
  function q(Y, H, F) {
    H === b.current && R(F);
  }
  qi(() => {
    if (
      (typeof p < "u" && (b.current.swiperSlideIndex = p),
      l && (l.current = b.current),
      !(!b.current || !f))
    ) {
      if (f.destroyed) {
        A !== "swiper-slide" && R("swiper-slide");
        return;
      }
      return (
        f.on("_slideClass", q),
        () => {
          f && f.off("_slideClass", q);
        }
      );
    }
  }),
    qi(() => {
      f && b.current && !f.destroyed && R(f.getSlideClasses(b.current));
    }, [f]);
  const E = {
      isActive: A.indexOf("swiper-slide-active") >= 0,
      isVisible: A.indexOf("swiper-slide-visible") >= 0,
      isPrev: A.indexOf("swiper-slide-prev") >= 0,
      isNext: A.indexOf("swiper-slide-next") >= 0,
    },
    T = () => (typeof o == "function" ? o(E) : o),
    C = () => {
      L(!0);
    };
  return qe.createElement(
    c,
    bs(
      {
        ref: b,
        className: fp(`${A}${d ? ` ${d}` : ""}`),
        "data-swiper-slide-index": y,
        onLoad: C,
      },
      x
    ),
    m &&
      qe.createElement(
        Bh.Provider,
        { value: E },
        qe.createElement(
          "div",
          {
            className: "swiper-zoom-container",
            "data-swiper-zoom": typeof m == "number" ? m : void 0,
          },
          T(),
          g &&
            !j &&
            qe.createElement("div", { className: "swiper-lazy-preloader" })
        )
      ),
    !m &&
      qe.createElement(
        Bh.Provider,
        { value: E },
        T(),
        g &&
          !j &&
          qe.createElement("div", { className: "swiper-lazy-preloader" })
      )
  );
});
yp.displayName = "SwiperSlide";
function Ub(s, l, c, o) {
  return (
    s.params.createElements &&
      Object.keys(o).forEach((d) => {
        if (!c[d] && c.auto === !0) {
          let f = Bt(s.el, `.${o[d]}`)[0];
          f || ((f = gs("div", o[d])), (f.className = o[d]), s.el.append(f)),
            (c[d] = f),
            (l[d] = f);
        }
      }),
    c
  );
}
function Gi(s) {
  return (
    s === void 0 && (s = ""),
    `.${s
      .trim()
      .replace(/([\.:!+\/()[\]])/g, "\\$1")
      .replace(/ /g, ".")}`
  );
}
function kb(s) {
  let { swiper: l, extendParams: c, on: o, emit: d } = s;
  const f = "swiper-pagination";
  c({
    pagination: {
      el: null,
      bulletElement: "span",
      clickable: !1,
      hideOnClick: !1,
      renderBullet: null,
      renderProgressbar: null,
      renderFraction: null,
      renderCustom: null,
      progressbarOpposite: !1,
      type: "bullets",
      dynamicBullets: !1,
      dynamicMainBullets: 1,
      formatFractionCurrent: (T) => T,
      formatFractionTotal: (T) => T,
      bulletClass: `${f}-bullet`,
      bulletActiveClass: `${f}-bullet-active`,
      modifierClass: `${f}-`,
      currentClass: `${f}-current`,
      totalClass: `${f}-total`,
      hiddenClass: `${f}-hidden`,
      progressbarFillClass: `${f}-progressbar-fill`,
      progressbarOppositeClass: `${f}-progressbar-opposite`,
      clickableClass: `${f}-clickable`,
      lockClass: `${f}-lock`,
      horizontalClass: `${f}-horizontal`,
      verticalClass: `${f}-vertical`,
      paginationDisabledClass: `${f}-disabled`,
    },
  }),
    (l.pagination = { el: null, bullets: [] });
  let m,
    g = 0;
  function y() {
    return (
      !l.params.pagination.el ||
      !l.pagination.el ||
      (Array.isArray(l.pagination.el) && l.pagination.el.length === 0)
    );
  }
  function p(T, C) {
    const { bulletActiveClass: Y } = l.params.pagination;
    T &&
      ((T = T[`${C === "prev" ? "previous" : "next"}ElementSibling`]),
      T &&
        (T.classList.add(`${Y}-${C}`),
        (T = T[`${C === "prev" ? "previous" : "next"}ElementSibling`]),
        T && T.classList.add(`${Y}-${C}-${C}`)));
  }
  function x(T, C, Y) {
    if (((T = T % Y), (C = C % Y), C === T + 1)) return "next";
    if (C === T - 1) return "previous";
  }
  function b(T) {
    const C = T.target.closest(Gi(l.params.pagination.bulletClass));
    if (!C) return;
    T.preventDefault();
    const Y = vs(C) * l.params.slidesPerGroup;
    if (l.params.loop) {
      if (l.realIndex === Y) return;
      const H = x(l.realIndex, Y, l.slides.length);
      H === "next"
        ? l.slideNext()
        : H === "previous"
        ? l.slidePrev()
        : l.slideToLoop(Y);
    } else l.slideTo(Y);
  }
  function A() {
    const T = l.rtl,
      C = l.params.pagination;
    if (y()) return;
    let Y = l.pagination.el;
    Y = $t(Y);
    let H, F;
    const _ =
        l.virtual && l.params.virtual.enabled
          ? l.virtual.slides.length
          : l.slides.length,
      P = l.params.loop
        ? Math.ceil(_ / l.params.slidesPerGroup)
        : l.snapGrid.length;
    if (
      (l.params.loop
        ? ((F = l.previousRealIndex || 0),
          (H =
            l.params.slidesPerGroup > 1
              ? Math.floor(l.realIndex / l.params.slidesPerGroup)
              : l.realIndex))
        : typeof l.snapIndex < "u"
        ? ((H = l.snapIndex), (F = l.previousSnapIndex))
        : ((F = l.previousIndex || 0), (H = l.activeIndex || 0)),
      C.type === "bullets" &&
        l.pagination.bullets &&
        l.pagination.bullets.length > 0)
    ) {
      const W = l.pagination.bullets;
      let I, J, te;
      if (
        (C.dynamicBullets &&
          ((m = sc(W[0], l.isHorizontal() ? "width" : "height")),
          Y.forEach((le) => {
            le.style[l.isHorizontal() ? "width" : "height"] = `${
              m * (C.dynamicMainBullets + 4)
            }px`;
          }),
          C.dynamicMainBullets > 1 &&
            F !== void 0 &&
            ((g += H - (F || 0)),
            g > C.dynamicMainBullets - 1
              ? (g = C.dynamicMainBullets - 1)
              : g < 0 && (g = 0)),
          (I = Math.max(H - g, 0)),
          (J = I + (Math.min(W.length, C.dynamicMainBullets) - 1)),
          (te = (J + I) / 2)),
        W.forEach((le) => {
          const pe = [
            ...["", "-next", "-next-next", "-prev", "-prev-prev", "-main"].map(
              (ue) => `${C.bulletActiveClass}${ue}`
            ),
          ]
            .map((ue) =>
              typeof ue == "string" && ue.includes(" ") ? ue.split(" ") : ue
            )
            .flat();
          le.classList.remove(...pe);
        }),
        Y.length > 1)
      )
        W.forEach((le) => {
          const pe = vs(le);
          pe === H
            ? le.classList.add(...C.bulletActiveClass.split(" "))
            : l.isElement && le.setAttribute("part", "bullet"),
            C.dynamicBullets &&
              (pe >= I &&
                pe <= J &&
                le.classList.add(...`${C.bulletActiveClass}-main`.split(" ")),
              pe === I && p(le, "prev"),
              pe === J && p(le, "next"));
        });
      else {
        const le = W[H];
        if (
          (le && le.classList.add(...C.bulletActiveClass.split(" ")),
          l.isElement &&
            W.forEach((pe, ue) => {
              pe.setAttribute("part", ue === H ? "bullet-active" : "bullet");
            }),
          C.dynamicBullets)
        ) {
          const pe = W[I],
            ue = W[J];
          for (let O = I; O <= J; O += 1)
            W[O] &&
              W[O].classList.add(...`${C.bulletActiveClass}-main`.split(" "));
          p(pe, "prev"), p(ue, "next");
        }
      }
      if (C.dynamicBullets) {
        const le = Math.min(W.length, C.dynamicMainBullets + 4),
          pe = (m * le - m) / 2 - te * m,
          ue = T ? "right" : "left";
        W.forEach((O) => {
          O.style[l.isHorizontal() ? ue : "top"] = `${pe}px`;
        });
      }
    }
    Y.forEach((W, I) => {
      if (
        (C.type === "fraction" &&
          (W.querySelectorAll(Gi(C.currentClass)).forEach((J) => {
            J.textContent = C.formatFractionCurrent(H + 1);
          }),
          W.querySelectorAll(Gi(C.totalClass)).forEach((J) => {
            J.textContent = C.formatFractionTotal(P);
          })),
        C.type === "progressbar")
      ) {
        let J;
        C.progressbarOpposite
          ? (J = l.isHorizontal() ? "vertical" : "horizontal")
          : (J = l.isHorizontal() ? "horizontal" : "vertical");
        const te = (H + 1) / P;
        let le = 1,
          pe = 1;
        J === "horizontal" ? (le = te) : (pe = te),
          W.querySelectorAll(Gi(C.progressbarFillClass)).forEach((ue) => {
            (ue.style.transform = `translate3d(0,0,0) scaleX(${le}) scaleY(${pe})`),
              (ue.style.transitionDuration = `${l.params.speed}ms`);
          });
      }
      C.type === "custom" && C.renderCustom
        ? (xs(W, C.renderCustom(l, H + 1, P)),
          I === 0 && d("paginationRender", W))
        : (I === 0 && d("paginationRender", W), d("paginationUpdate", W)),
        l.params.watchOverflow &&
          l.enabled &&
          W.classList[l.isLocked ? "add" : "remove"](C.lockClass);
    });
  }
  function R() {
    const T = l.params.pagination;
    if (y()) return;
    const C =
      l.virtual && l.params.virtual.enabled
        ? l.virtual.slides.length
        : l.grid && l.params.grid.rows > 1
        ? l.slides.length / Math.ceil(l.params.grid.rows)
        : l.slides.length;
    let Y = l.pagination.el;
    Y = $t(Y);
    let H = "";
    if (T.type === "bullets") {
      let F = l.params.loop
        ? Math.ceil(C / l.params.slidesPerGroup)
        : l.snapGrid.length;
      l.params.freeMode && l.params.freeMode.enabled && F > C && (F = C);
      for (let _ = 0; _ < F; _ += 1)
        T.renderBullet
          ? (H += T.renderBullet.call(l, _, T.bulletClass))
          : (H += `<${T.bulletElement} ${
              l.isElement ? 'part="bullet"' : ""
            } class="${T.bulletClass}"></${T.bulletElement}>`);
    }
    T.type === "fraction" &&
      (T.renderFraction
        ? (H = T.renderFraction.call(l, T.currentClass, T.totalClass))
        : (H = `<span class="${T.currentClass}"></span> / <span class="${T.totalClass}"></span>`)),
      T.type === "progressbar" &&
        (T.renderProgressbar
          ? (H = T.renderProgressbar.call(l, T.progressbarFillClass))
          : (H = `<span class="${T.progressbarFillClass}"></span>`)),
      (l.pagination.bullets = []),
      Y.forEach((F) => {
        T.type !== "custom" && xs(F, H || ""),
          T.type === "bullets" &&
            l.pagination.bullets.push(...F.querySelectorAll(Gi(T.bulletClass)));
      }),
      T.type !== "custom" && d("paginationRender", Y[0]);
  }
  function j() {
    l.params.pagination = Ub(
      l,
      l.originalParams.pagination,
      l.params.pagination,
      { el: "swiper-pagination" }
    );
    const T = l.params.pagination;
    if (!T.el) return;
    let C;
    typeof T.el == "string" && l.isElement && (C = l.el.querySelector(T.el)),
      !C &&
        typeof T.el == "string" &&
        (C = [...document.querySelectorAll(T.el)]),
      C || (C = T.el),
      !(!C || C.length === 0) &&
        (l.params.uniqueNavElements &&
          typeof T.el == "string" &&
          Array.isArray(C) &&
          C.length > 1 &&
          ((C = [...l.el.querySelectorAll(T.el)]),
          C.length > 1 && (C = C.find((Y) => np(Y, ".swiper")[0] === l.el))),
        Array.isArray(C) && C.length === 1 && (C = C[0]),
        Object.assign(l.pagination, { el: C }),
        (C = $t(C)),
        C.forEach((Y) => {
          T.type === "bullets" &&
            T.clickable &&
            Y.classList.add(...(T.clickableClass || "").split(" ")),
            Y.classList.add(T.modifierClass + T.type),
            Y.classList.add(
              l.isHorizontal() ? T.horizontalClass : T.verticalClass
            ),
            T.type === "bullets" &&
              T.dynamicBullets &&
              (Y.classList.add(`${T.modifierClass}${T.type}-dynamic`),
              (g = 0),
              T.dynamicMainBullets < 1 && (T.dynamicMainBullets = 1)),
            T.type === "progressbar" &&
              T.progressbarOpposite &&
              Y.classList.add(T.progressbarOppositeClass),
            T.clickable && Y.addEventListener("click", b),
            l.enabled || Y.classList.add(T.lockClass);
        }));
  }
  function L() {
    const T = l.params.pagination;
    if (y()) return;
    let C = l.pagination.el;
    C &&
      ((C = $t(C)),
      C.forEach((Y) => {
        Y.classList.remove(T.hiddenClass),
          Y.classList.remove(T.modifierClass + T.type),
          Y.classList.remove(
            l.isHorizontal() ? T.horizontalClass : T.verticalClass
          ),
          T.clickable &&
            (Y.classList.remove(...(T.clickableClass || "").split(" ")),
            Y.removeEventListener("click", b));
      })),
      l.pagination.bullets &&
        l.pagination.bullets.forEach((Y) =>
          Y.classList.remove(...T.bulletActiveClass.split(" "))
        );
  }
  o("changeDirection", () => {
    if (!l.pagination || !l.pagination.el) return;
    const T = l.params.pagination;
    let { el: C } = l.pagination;
    (C = $t(C)),
      C.forEach((Y) => {
        Y.classList.remove(T.horizontalClass, T.verticalClass),
          Y.classList.add(
            l.isHorizontal() ? T.horizontalClass : T.verticalClass
          );
      });
  }),
    o("init", () => {
      l.params.pagination.enabled === !1 ? E() : (j(), R(), A());
    }),
    o("activeIndexChange", () => {
      typeof l.snapIndex > "u" && A();
    }),
    o("snapIndexChange", () => {
      A();
    }),
    o("snapGridLengthChange", () => {
      R(), A();
    }),
    o("destroy", () => {
      L();
    }),
    o("enable disable", () => {
      let { el: T } = l.pagination;
      T &&
        ((T = $t(T)),
        T.forEach((C) =>
          C.classList[l.enabled ? "remove" : "add"](
            l.params.pagination.lockClass
          )
        ));
    }),
    o("lock unlock", () => {
      A();
    }),
    o("click", (T, C) => {
      const Y = C.target,
        H = $t(l.pagination.el);
      if (
        l.params.pagination.el &&
        l.params.pagination.hideOnClick &&
        H &&
        H.length > 0 &&
        !Y.classList.contains(l.params.pagination.bulletClass)
      ) {
        if (
          l.navigation &&
          ((l.navigation.nextEl && Y === l.navigation.nextEl) ||
            (l.navigation.prevEl && Y === l.navigation.prevEl))
        )
          return;
        const F = H[0].classList.contains(l.params.pagination.hiddenClass);
        d(F === !0 ? "paginationShow" : "paginationHide"),
          H.forEach((_) => _.classList.toggle(l.params.pagination.hiddenClass));
      }
    });
  const q = () => {
      l.el.classList.remove(l.params.pagination.paginationDisabledClass);
      let { el: T } = l.pagination;
      T &&
        ((T = $t(T)),
        T.forEach((C) =>
          C.classList.remove(l.params.pagination.paginationDisabledClass)
        )),
        j(),
        R(),
        A();
    },
    E = () => {
      l.el.classList.add(l.params.pagination.paginationDisabledClass);
      let { el: T } = l.pagination;
      T &&
        ((T = $t(T)),
        T.forEach((C) =>
          C.classList.add(l.params.pagination.paginationDisabledClass)
        )),
        L();
    };
  Object.assign(l.pagination, {
    enable: q,
    disable: E,
    render: R,
    update: A,
    init: j,
    destroy: L,
  });
}
function Lb(s) {
  let { swiper: l, extendParams: c, on: o, emit: d, params: f } = s;
  (l.autoplay = { running: !1, paused: !1, timeLeft: 0 }),
    c({
      autoplay: {
        enabled: !1,
        delay: 3e3,
        waitForTransition: !0,
        disableOnInteraction: !1,
        stopOnLastSlide: !1,
        reverseDirection: !1,
        pauseOnMouseEnter: !1,
      },
    });
  let m,
    g,
    y = f && f.autoplay ? f.autoplay.delay : 3e3,
    p = f && f.autoplay ? f.autoplay.delay : 3e3,
    x,
    b = new Date().getTime(),
    A,
    R,
    j,
    L,
    q,
    E,
    T;
  function C(Z) {
    !l ||
      l.destroyed ||
      !l.wrapperEl ||
      (Z.target === l.wrapperEl &&
        (l.wrapperEl.removeEventListener("transitionend", C),
        !(T || (Z.detail && Z.detail.bySwiperTouchMove)) && I()));
  }
  const Y = () => {
      if (l.destroyed || !l.autoplay.running) return;
      l.autoplay.paused ? (A = !0) : A && ((p = x), (A = !1));
      const Z = l.autoplay.paused ? x : b + p - new Date().getTime();
      (l.autoplay.timeLeft = Z),
        d("autoplayTimeLeft", Z, Z / y),
        (g = requestAnimationFrame(() => {
          Y();
        }));
    },
    H = () => {
      let Z;
      return (
        l.virtual && l.params.virtual.enabled
          ? (Z = l.slides.find((w) =>
              w.classList.contains("swiper-slide-active")
            ))
          : (Z = l.slides[l.activeIndex]),
        Z ? parseInt(Z.getAttribute("data-swiper-autoplay"), 10) : void 0
      );
    },
    F = (Z) => {
      if (l.destroyed || !l.autoplay.running) return;
      cancelAnimationFrame(g), Y();
      let ae = typeof Z > "u" ? l.params.autoplay.delay : Z;
      (y = l.params.autoplay.delay), (p = l.params.autoplay.delay);
      const w = H();
      !Number.isNaN(w) &&
        w > 0 &&
        typeof Z > "u" &&
        ((ae = w), (y = w), (p = w)),
        (x = ae);
      const X = l.params.speed,
        $ = () => {
          !l ||
            l.destroyed ||
            (l.params.autoplay.reverseDirection
              ? !l.isBeginning || l.params.loop || l.params.rewind
                ? (l.slidePrev(X, !0, !0), d("autoplay"))
                : l.params.autoplay.stopOnLastSlide ||
                  (l.slideTo(l.slides.length - 1, X, !0, !0), d("autoplay"))
              : !l.isEnd || l.params.loop || l.params.rewind
              ? (l.slideNext(X, !0, !0), d("autoplay"))
              : l.params.autoplay.stopOnLastSlide ||
                (l.slideTo(0, X, !0, !0), d("autoplay")),
            l.params.cssMode &&
              ((b = new Date().getTime()),
              requestAnimationFrame(() => {
                F();
              })));
        };
      return (
        ae > 0
          ? (clearTimeout(m),
            (m = setTimeout(() => {
              $();
            }, ae)))
          : requestAnimationFrame(() => {
              $();
            }),
        ae
      );
    },
    _ = () => {
      (b = new Date().getTime()),
        (l.autoplay.running = !0),
        F(),
        d("autoplayStart");
    },
    P = () => {
      (l.autoplay.running = !1),
        clearTimeout(m),
        cancelAnimationFrame(g),
        d("autoplayStop");
    },
    W = (Z, ae) => {
      if (l.destroyed || !l.autoplay.running) return;
      clearTimeout(m), Z || (E = !0);
      const w = () => {
        d("autoplayPause"),
          l.params.autoplay.waitForTransition
            ? l.wrapperEl.addEventListener("transitionend", C)
            : I();
      };
      if (((l.autoplay.paused = !0), ae)) {
        q && (x = l.params.autoplay.delay), (q = !1), w();
        return;
      }
      (x = (x || l.params.autoplay.delay) - (new Date().getTime() - b)),
        !(l.isEnd && x < 0 && !l.params.loop) && (x < 0 && (x = 0), w());
    },
    I = () => {
      (l.isEnd && x < 0 && !l.params.loop) ||
        l.destroyed ||
        !l.autoplay.running ||
        ((b = new Date().getTime()),
        E ? ((E = !1), F(x)) : F(),
        (l.autoplay.paused = !1),
        d("autoplayResume"));
    },
    J = () => {
      if (l.destroyed || !l.autoplay.running) return;
      const Z = Ut();
      Z.visibilityState === "hidden" && ((E = !0), W(!0)),
        Z.visibilityState === "visible" && I();
    },
    te = (Z) => {
      Z.pointerType === "mouse" &&
        ((E = !0), (T = !0), !(l.animating || l.autoplay.paused) && W(!0));
    },
    le = (Z) => {
      Z.pointerType === "mouse" && ((T = !1), l.autoplay.paused && I());
    },
    pe = () => {
      l.params.autoplay.pauseOnMouseEnter &&
        (l.el.addEventListener("pointerenter", te),
        l.el.addEventListener("pointerleave", le));
    },
    ue = () => {
      l.el &&
        typeof l.el != "string" &&
        (l.el.removeEventListener("pointerenter", te),
        l.el.removeEventListener("pointerleave", le));
    },
    O = () => {
      Ut().addEventListener("visibilitychange", J);
    },
    K = () => {
      Ut().removeEventListener("visibilitychange", J);
    };
  o("init", () => {
    l.params.autoplay.enabled && (pe(), O(), _());
  }),
    o("destroy", () => {
      ue(), K(), l.autoplay.running && P();
    }),
    o("_freeModeStaticRelease", () => {
      (j || E) && I();
    }),
    o("_freeModeNoMomentumRelease", () => {
      l.params.autoplay.disableOnInteraction ? P() : W(!0, !0);
    }),
    o("beforeTransitionStart", (Z, ae, w) => {
      l.destroyed ||
        !l.autoplay.running ||
        (w || !l.params.autoplay.disableOnInteraction ? W(!0, !0) : P());
    }),
    o("sliderFirstMove", () => {
      if (!(l.destroyed || !l.autoplay.running)) {
        if (l.params.autoplay.disableOnInteraction) {
          P();
          return;
        }
        (R = !0),
          (j = !1),
          (E = !1),
          (L = setTimeout(() => {
            (E = !0), (j = !0), W(!0);
          }, 200));
      }
    }),
    o("touchEnd", () => {
      if (!(l.destroyed || !l.autoplay.running || !R)) {
        if (
          (clearTimeout(L),
          clearTimeout(m),
          l.params.autoplay.disableOnInteraction)
        ) {
          (j = !1), (R = !1);
          return;
        }
        j && l.params.cssMode && I(), (j = !1), (R = !1);
      }
    }),
    o("slideChange", () => {
      l.destroyed || !l.autoplay.running || (q = !0);
    }),
    Object.assign(l.autoplay, { start: _, stop: P, pause: W, resume: I });
}
const Hb = [ex, tx, nx, ax, ix, lx, sx],
  Yb = () =>
    i.jsxs("div", {
      style: { padding: "2rem 0 4rem 0" },
      children: [
        i.jsx("div", {
          className: "section-2-title",
          style: { textAlign: "center", marginBottom: "2rem" },
          children: i.jsx("h2", {
            className: "title-md",
            style: { color: "#fff", fontSize: "3rem", fontWeight: 700 },
            children: "Our Partners",
          }),
        }),
        i.jsx(mp, {
          modules: [kb, Lb],
          slidesPerView: 5,
          spaceBetween: 30,
          pagination: { clickable: !0 },
          autoplay: { delay: 3e3, disableOnInteraction: !1 },
          loop: !0,
          style: {
            maxWidth: "1200px",
            margin: "0 auto",
            paddingBottom: "3rem",
          },
          breakpoints: {
            320: { slidesPerView: 1 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          },
          children: Hb.map((s, l) =>
            i.jsx(
              yp,
              {
                style: {
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                },
                children: i.jsx("img", {
                  src: s,
                  alt: `Partner ${l + 1}`,
                  style: {
                    width: "134px",
                    height: "48px",
                    objectFit: "contain",
                  },
                }),
              },
              l
            )
          ),
        }),
      ],
    }),
  Gb = "/assets/videos/Connect-effortlessly-D1yhOAeG.mp4",
  qb = () =>
    i.jsx("div", {
      className:
        "elementor-element elementor-element-b805bfb e-flex e-con-boxed e-con e-parent e-lazyloaded",
      "data-id": "b805bfb",
      "data-element_type": "container",
      children: i.jsx("div", {
        className: "e-con-inner",
        children: i.jsx("div", {
          className:
            "elementor-element elementor-element-0a49380 elementor-widget elementor-widget-html",
          "data-id": "0a49380",
          "data-element_type": "widget",
          "data-widget_type": "html.default",
          children: i.jsx("div", {
            className: "elementor-widget-container",
            children: i.jsx("div", {
              className: "section-2-title",
              children: i.jsx("h2", {
                className: "title-md",
                children: "Earn with your idle GPUs",
              }),
            }),
          }),
        }),
      }),
    }),
  Vb = () => {
    const s = k.useRef(null),
      l = () => {
        s.current && (s.current.playbackRate = 0.5);
      };
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(qb, {}),
        i.jsx("div", {
          className:
            "elementor-element elementor-element-f84d06e pictor-section e-flex e-con-boxed e-con e-parent e-lazyloaded",
          "data-id": "f84d06e",
          "data-element_type": "container",
          id: "pictor-section-2",
          "data-settings": '{"background_background":"classic"}',
          children: i.jsx("div", {
            className: "e-con-inner",
            children: i.jsxs("div", {
              className:
                "elementor-element elementor-element-3bae0bc e-con-full e-con e-child section2grid-responsive",
              "data-id": "3bae0bc",
              "data-element_type": "container",
              children: [
                i.jsx("div", {
                  className:
                    "elementor-element elementor-element-acdb2e8 elementor-widget elementor-widget-html",
                  "data-id": "acdb2e8",
                  "data-element_type": "widget",
                  "data-widget_type": "html.default",
                  children: i.jsx("div", {
                    className: "elementor-widget-container",
                    children: i.jsxs("div", {
                      className: "section-2-item-new",
                      children: [
                        i.jsxs("div", {
                          className: "section-2-item-ctn",
                          children: [
                            i.jsx("h3", {
                              className: "heading-xl",
                              children:
                                "Connect effortlessly with a desktop app",
                            }),
                            i.jsx("p", {
                              className: "text-sm",
                              children:
                                "Connect, monitor, and earn in just a few clicks",
                            }),
                            i.jsx("p", {
                              className: "text-sm",
                              children: "All in one single interface",
                            }),
                          ],
                        }),
                        i.jsx("div", {
                          className: "section-2-item-bg",
                          children: i.jsxs("video", {
                            ref: s,
                            id: "section-2-item-video-2",
                            autoPlay: !0,
                            muted: !0,
                            loop: !0,
                            playsInline: !0,
                            onLoadedMetadata: l,
                            children: [
                              i.jsx("source", { src: Gb, type: "video/mp4" }),
                              "Your browser does not support the video tag.",
                            ],
                          }),
                        }),
                      ],
                    }),
                  }),
                }),
                i.jsx("div", {
                  className:
                    "elementor-element elementor-element-6c9697c elementor-widget elementor-widget-html",
                  "data-id": "6c9697c",
                  "data-element_type": "widget",
                  "data-widget_type": "html.default",
                  children: i.jsx("div", {
                    className: "elementor-widget-container",
                    children: i.jsx("a", {
                      href: "https://testnet.pictor.network/",
                      className: "section-2-item flex active",
                      style: {
                        height: "100%",
                        overflow: "hidden",
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textDecoration: "none",
                      },
                      children: i.jsxs("div", {
                        className: "connect-btn",
                        children: [
                          i.jsx("h3", {
                            style: { fontWeight: "bold" },
                            className: "heading-xl text-black",
                            children: "Connect Now",
                          }),
                          i.jsx("img", {
                            src: _h,
                            alt: "Connect",
                            style: { width: "100px", marginLeft: "20px" },
                          }),
                        ],
                      }),
                    }),
                  }),
                }),
              ],
            }),
          }),
        }),
      ],
    });
  },
  Qb = [
    {
      id: "pictor-network",
      title: "Pictor Network",
      children: [
        {
          title: "Pictor Render",
          href: "https://docs.pictor.network/docs/products/pictor-render",
        },
        {
          title: "Ultra Render AI",
          href: "https://docs.pictor.network/docs/products/pictor-ultra-render-ai",
        },
        {
          title: "Pictor Worker",
          href: "https://docs.pictor.network/docs/products/pictor-worker",
        },
        {
          title: "Pictor Explorer",
          href: "https://docs.pictor.network/docs/products/pictor-explorer",
        },
      ],
    },
    {
      id: "web3-services",
      title: "Web3 Services",
      children: [
        {
          title: "Checker Node",
          href: "https://docs.pictor.network/docs/products/pictor-checker-node",
        },
        { title: "Staking", href: "http://docs.pictor.network" },
        { title: "Airdrop", href: "http://docs.pictor.network" },
      ],
    },
    { id: "roadmap", title: "Roadmap", href: "https://docs.pictor.network/" },
    {
      id: "company-resources",
      title: "Company Resources",
      children: [
        { title: "Documentation", href: "https://docs.pictor.network/" },
        { title: "Tokenomics", href: "https://docs.pictor.network/" },
        // { title: "Blogs", href: "https://blog.pictor.network/" },
        // { title: "Terms of Service", href: "https://pictor.network/terms/" },
        // {
        //   title: "Privacy Policy",
        //   href: "https://pictor.network/privacy-policy/",
        // },
      ],
    },
  ],
  xc = () => {
    const [s, l] = k.useState(!1),
      [c, o] = k.useState(null),
      d = (f) => {
        o(c === f ? null : f);
      };
    return i.jsxs("div", {
      className: "header-mobile-area",
      children: [
        i.jsxs("div", {
          className: "header-mobile-bar",
          children: [
            i.jsx("a", {
              href: "https://pictor.network/",
              className: "header-mobile-logo",
              children: i.jsx("img", { src: lc, alt: "Pictor Network" }),
            }),
            i.jsxs("button", {
              className: "header-mobile-menu-btn",
              onClick: () => l(!s),
              "aria-label": "Open menu",
              children: [
                i.jsx("span", {}),
                i.jsx("span", {}),
                i.jsx("span", {}),
              ],
            }),
          ],
        }),
        s &&
          i.jsxs("div", {
            className: "header-mobile-overlay",
            children: [
              i.jsxs("div", {
                className: "header-mobile-menu",
                children: [
                  i.jsx("button", {
                    className: "header-mobile-close",
                    onClick: () => l(!1),
                    "aria-label": "Close menu",
                    children: "×",
                  }),
                  i.jsx("ul", {
                    className: "header-mobile-nav",
                    children: Qb.map((f) =>
                      i.jsx(
                        "li",
                        {
                          className: f.children ? "has-dropdown" : "",
                          children: f.children
                            ? i.jsxs(i.Fragment, {
                                children: [
                                  i.jsxs("button", {
                                    className: "header-mobile-link",
                                    onClick: () => d(f.id),
                                    "aria-expanded": c === f.id,
                                    children: [
                                      f.title,
                                      i.jsx("span", {
                                        className: `dropdown-arrow${
                                          c === f.id ? " open" : ""
                                        }`,
                                        children: "▼",
                                      }),
                                    ],
                                  }),
                                  i.jsx("ul", {
                                    className: `header-mobile-dropdown${
                                      c === f.id ? " show" : ""
                                    }`,
                                    children: f.children.map((m) =>
                                      i.jsx(
                                        "li",
                                        {
                                          children: i.jsx("a", {
                                            href: m.href,
                                            target: "_blank",
                                            rel: "noopener",
                                            className: "header-mobile-sublink",
                                            children: m.title,
                                          }),
                                        },
                                        m.title
                                      )
                                    ),
                                  }),
                                ],
                              })
                            : i.jsx("a", {
                                href: f.href,
                                target: "_blank",
                                rel: "noopener",
                                className: "header-mobile-link",
                                children: f.title,
                              }),
                        },
                        f.id
                      )
                    ),
                  }),
                ],
              }),
              i.jsx("div", {
                className: "header-mobile-backdrop",
                onClick: () => l(!1),
              }),
            ],
          }),
      ],
    });
  },
  Xb = "/assets/videos/Earth-Orb-2-Cin15Sl9.webm",
  Wb =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAANCAYAAABPeYUaAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAADMSURBVHgBlZIBEcIwDEVTDgHDwRxQCXPAJMwBOAAJOJiESWhRAA42FDAHIR0plytt6d7d3y655S9JCxCAiA1pIBlSB2txRfhLz8ajiKucyYhx9kFsZN0m8KkT/jvSLGKdM7GQRo4wJ7+iNnVkpAvpGuRaWaciRjW9Gv7zQyllOd/BZ1zrc1ET3ro38G07owlKIIMj6YVxeh514HENhneIEmf8z92NGuRO3x1gOS134XGdV+6INZRzID1FvOxwS48J8vdDcgM+IY6Xxb8Bs3JPtqoLgb0AAAAASUVORK5CYII=",
  Ib =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAPCAYAAAACsSQRAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACMSURBVHgB3ZNbDYAwDEVbggCcgITiAAdIAaTgAAlDAUjAybgl/djnHoQPTtLXkt1sa8cEvPeCoJbKxswnQ6BDcVA+fQU3UBlS0Qv8TKS26GA7pdOq0xY3iNpmoXQ22PXpnFywxWKYK1JTHCvGe8apnyLIJ3WxIqNtGtWFOdmC+DI6NiF93Jw/5HA1dwMtenBcrVlPmgAAAABJRU5ErkJggg==",
  Zb =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPCAYAAAA71pVKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAADGSURBVHgBnVOLEYIwDE2ZADeoGzgCI7mBI6ATeEygm+gGYQPcICbXhAtcKZ93l0speS80jwIsgIguHE/JsAdMiBwDJUiOa4RWiz+OSE4Add0aJzjywKmGdfxCCCdZVH4TtqG3RaVdY6FYRM8cnT7HsV6nOj+jx1UHiLMZNEJ+ZYpN8K4NMCP6ts7+JWon2a85bhli6mxnpumni0BTIE5nRMnfLUDjHPEZ2OcwWqXo1JYenJfOrq/mB5RAe//tjIBMW2xcvFV/7K18srCcAuEAAAAASUVORK5CYII=",
  Kb = "/assets/card1-D8EJyFs_.png",
  Jb = "/assets/card2-Bfz3LPDh.png",
  Pb = "/assets/card3-BCu0jrre.png",
  ec = "https://apiv2.pictor.network",
  tc = {
    TESTNET_TRACTION: `${ec}/api/dashboard/testnet-traction`,
    STATS: `${ec}/api/dashboard/stats`,
    RENDERING_WORKLOADS: `${ec}/api/dashboard/rendering-workloads`,
  },
  nc = {
    TOTAL_WORKERS: 6899,
    TOTAL_GPUS: 6523,
    TOTAL_CPUS: 6899,
    TOTAL_COMPUTE: 112797054e-1,
    TOTAL_JOB: 19838,
    TOTAL_FRAMES: 69084,
    TOTAL_PARTICIPANTS: 13558,
  },
  Fb = () => {
    const [s, l] = k.useState([
        {
          label: "Total Participants",
          value: "0",
          icon: Wb,
          bg: Kb,
          alt: "Participants",
          loading: !0,
        },
        {
          label: "Total Workers",
          value: "0",
          icon: Ib,
          bg: Jb,
          alt: "Workers",
          loading: !0,
        },
        {
          label: "Total Jobs Rendered",
          value: "0",
          icon: Zb,
          bg: Pb,
          alt: "Jobs",
          loading: !0,
        },
      ]),
      [c, o] = k.useState(!0),
      d = (m) =>
        m >= 1e6
          ? (m / 1e6).toFixed(2) + "M"
          : m >= 1e3
          ? (m / 1e3).toFixed(2) + "K"
          : m.toString(),
      f = async () => {
        try {
          const [m, g, y] = await Promise.all([
            fetch(tc.TESTNET_TRACTION),
            fetch(tc.STATS),
            fetch(tc.RENDERING_WORKLOADS),
          ]);
          if (!m.ok || !g.ok || !y.ok)
            throw new Error("One or more API responses failed");
          const p = await m.json(),
            x = await g.json(),
            b = await y.json();
          if (
            !(
              p?.data?.totalParticipants &&
              x?.data?.totalWorkers &&
              b?.data?.totalJobs
            )
          )
            throw new Error("Missing or invalid data from APIs");
          const R = (p.data.totalParticipants || 0) + nc.TOTAL_PARTICIPANTS,
            j = (x.data.totalWorkers || 0) + nc.TOTAL_WORKERS,
            L = (b.data.totalJobs || 0) + nc.TOTAL_JOB;
          l((q) => [
            { ...q[0], value: d(R), loading: !1 },
            { ...q[1], value: d(j), loading: !1 },
            { ...q[2], value: d(L), loading: !1 },
          ]),
            o(!0);
        } catch (m) {
          console.error("Error fetching stats:", m), o(!1);
        }
      };
    return (
      k.useEffect(() => {
        f();
      }, []),
      i.jsx("div", {
        className:
          "elementor-element elementor-element-e3f033f section-1 e-flex e-con-boxed e-con e-parent e-lazyloaded",
        "data-id": "e3f033f",
        "data-element_type": "container",
        children: i.jsx("div", {
          className: "e-con-inner",
          children: i.jsx("div", {
            className:
              "elementor-element elementor-element-dcabd4e elementor-widget elementor-widget-html",
            "data-id": "dcabd4e",
            "data-element_type": "widget",
            "data-widget_type": "html.default",
            children: i.jsx("div", {
              className: "elementor-widget-container",
              children: i.jsxs("div", {
                className: "pictor-section",
                style: { paddingTop: "2rem" },
                children: [
                  i.jsx("div", { className: "top-head-blending" }),
                  i.jsxs("div", {
                    className: "top-head-content",
                    children: [
                      i.jsx("h1", {
                        className: "gradient-text heading-title",
                        style: { fontSize: "3.9rem" },
                        children:
                          "Decentralized GPU Aggregator Network for 3D Rendering and AI Workloads",
                      }),
                      i.jsxs("div", {
                        className: "btn-group-center",
                        children: [
                          i.jsx("a", {
                            href: "https://testnet.pictor.network/",
                            target: "_blank",
                            className: "btn-secondary",
                            children: i.jsx("p", {
                              className: "text-lg",
                              children: "Launch App",
                            }),
                          }),
                          i.jsx("a", {
                            href: "https://pictor.gitbook.io/pictor-docs",
                            target: "_blank",
                            className: "btn-secondary-light",
                            children: i.jsx("p", {
                              className: "text-lg",
                              children: "Learn More",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "bottom-section-1",
                    children: i.jsxs("video", {
                      id: "video-earth-new",
                      autoPlay: !0,
                      muted: !0,
                      loop: !0,
                      playsInline: !0,
                      children: [
                        i.jsx("source", { src: Xb, type: "video/webm" }),
                        "Your browser does not support the video tag.",
                      ],
                    }),
                  }),
                  c &&
                    i.jsx("div", {
                      className: "hero-stats-row",
                      children: s.map((m) =>
                        i.jsxs(
                          "div",
                          {
                            className: "hero-stat-card",
                            style: { backgroundImage: `url(${m.bg})` },
                            children: [
                              i.jsxs("div", {
                                className: "hero-stat-label-row",
                                children: [
                                  i.jsx("span", {
                                    className: "hero-stat-label",
                                    children: m.label,
                                  }),
                                  i.jsx("span", {
                                    className: "hero-stat-icon-wrap",
                                    children: i.jsx("img", {
                                      src: m.icon,
                                      alt: m.alt,
                                      className: "hero-stat-icon",
                                    }),
                                  }),
                                ],
                              }),
                              i.jsx("div", {
                                className: "hero-stat-value",
                                children: m.loading
                                  ? i.jsx("div", {
                                      className: "loading-spinner",
                                      children: "...",
                                    })
                                  : 0,
                              }),
                            ],
                          },
                          m.label
                        )
                      ),
                    }),
                ],
              }),
            }),
          }),
        }),
      })
    );
  },
  _b = () =>
    i.jsxs("div", {
      className: "home",
      children: [
        i.jsx(xc, {}),
        i.jsx(mc, {}),
        i.jsx("div", {
          className: "page-main-content-custom",
          children: i.jsx("div", {
            className: "page-area mt-80",
            children: i.jsx("div", {
              className: "container",
              children: i.jsx("div", {
                id: "post-2012",
                className: "post-2012 page type-page status-publish hentry",
                children: i.jsx("div", {
                  className: "entry-content",
                  children: i.jsxs("div", {
                    "data-elementor-type": "wp-page",
                    "data-elementor-id": "2012",
                    className: "elementor elementor-2012",
                    "data-elementor-post-type": "page",
                    children: [
                      i.jsx(Fb, {}),
                      i.jsx(Vb, {}),
                      i.jsx(Mv, {}),
                      i.jsx(Bv, {}),
                      i.jsx(Iv, {}),
                      i.jsx(Fv, {}),
                      i.jsx($v, {}),
                      i.jsx(Yb, {}),
                    ],
                  }),
                }),
              }),
            }),
          }),
        }),
        i.jsx(yc, {}),
      ],
    }),
  gp =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAA2CAMAAAC7m5rvAAABm1BMVEUAAAD/dG35fGj0a2rvYnD4d2j7fWf4eWf5fGf4dWj3c2r7gGb3dWn6g2P1bWv3dGr6fmX3cGr0a2v3dGn4d2j9jGH0aG36dmnyXnD1bmr7eWn2dWnzZ2z7i2H5fGbzZG75fGf5eWf4d2n5emf1aW36e2j8hmX7f2b9m1fvWXL9mlj/n1D4d2f8g2X8h2PxW3HwW3D+sUvvVHLxX3DzY2/6fWb7gWX+nlf9plHwW3H9sUvvWnH3cmn6eWfuV3H0bmr8g2X9oVX+u0T8gWXvXnD7p079f2TvUHD3hGD/yzn/v0DuVnL9lVz9lFz9oVT9s0r+r0z9wEH0Zm79kF7+imP9iWP+kV77gGX7hGT+xED8w0D7gmb8mVfxY276e2j6f2f9mlr9q079tkfvXnD9q1DxZG39yj78xT38plDvWnD0dWX6qkr6fWf6fWb4dWn5emf5eGj3cWr7gGbwWHLyYG/4c2r8g2XzZW70aW32bmvxXXD9hmT+k13+sUv9iWP+olT+vUP6e2f9jWH9mVn9nVb9plH9qk/9t0j9t0e7L1fpAAAAbXRSTlMAEB8gEL+Pb2A/z89gYO/v77+wr5+Qj49gYFBQQEA/7+/v39/Pv7CvYFAgEO/v7+7f37+/v7+/v7+fn5CQf3Bwb29QT0BAPyAgHxDv7+/v7+7u39/Pz8+/v7+/r6+gn5+fj4+AgHBvYFAwMDAvKbMYUwAAAixJREFUSMed0GVz4lAUgOFDBIeWQot7oaXU3d3X3d2FsNmEBIfdyu7P3ruZZobOQMnJ8yWcS957k0BnR0egx6ePurInT/VUx807x4C33WxuA97y3z9vAW+qVruFr77Vpm7X9tDZ1vnym/P36Gzx7PPe2SK2Gmk0stmbjSwyGz5dAFg4HUZmz09IsXXyGpndqI6QJ61ex1Xh6kMg7lXDqKz/d796wXhQDyuH1u9jqsP6OCjGKxQic1TSoEhXNhFZWnKo/WPtlUGSKPXXmEFbQ23Oj0k2dZqXpGeOw27NvtH2k3i0oy7sKLPNuN/50cyvenO5XO+Q2XDpdMfQxXKbjxpZm8sRSWME2ogYbTlizvS99ZiAMfYrn4+lTNQVr2xOkXvyyZcBgzKa2BgZ48ZIt09Gtvck80TKTJFd2B9EwhPonlm8cXJrnDVRyhj0JP6nrP2Kh6RN7CjHcaPeYOv2X00sR1i9lnaNxZvgCHatzb+U3d3DFQo9bjsNLRiyXCDLHnvnt7CsWnm+wFuD6kLQpcyrFuiC9rt53qVOVt7p2qBBE8ZZYi724EsG0MxV8oPCX+oD7TbUu/tIrx1ddILCWaQBYbAYAiJUHASMgeKAesEIyXeVQ+UQoERlGoCWo4DzQv4A4JP7kJlPnAWYFX3IjBGjDCOKNCDNiLsZcQaw3pVXlsrr6Gy3PDFZ/gJoE4IwCXgrgrAEeBlByAAec01gQIfpadBj3acrOziAjv4BuCttw9pBSBkAAAAASUVORK5CYII=",
  vp = "/assets/banner-shape-1-DyMZTPU-.png",
  xp = "/assets/banner-shape-2-0jZUspXf.png",
  $b = () =>
    i.jsxs("div", {
      className: "App",
      children: [
        i.jsx(mc, {}),
        i.jsx(xc, {}),
        i.jsxs("div", {
          className: "page-banner-area bg-1",
          style: {
            backgroundImage:
              "url(/wp-content/themes/nata/assets/img/page-banner-bg.jpg)",
          },
          children: [
            i.jsx("div", {
              className: "container",
              children: i.jsxs("div", {
                className: "page-banner-content",
                children: [
                  i.jsxs("ul", {
                    children: [
                      i.jsx("li", {
                        children: i.jsx("a", {
                          href: "https://pictor.network/",
                          children: "Home",
                        }),
                      }),
                      i.jsx("li", {
                        children: i.jsx("span", { children: "Privacy Policy" }),
                      }),
                    ],
                  }),
                  i.jsx("h2", { children: "Privacy Policy" }),
                  i.jsx("img", { src: gp, className: "star", alt: "Star" }),
                ],
              }),
            }),
            i.jsx("img", {
              src: vp,
              className: "shape shape-1",
              alt: "Shape1",
            }),
            i.jsx("img", {
              src: xp,
              className: "shape shape-2",
              alt: "Shape2",
            }),
          ],
        }),
        i.jsx("div", {
          className: "page-main-content-custom",
          children: i.jsx("div", {
            className: "page-area",
            children: i.jsx("div", {
              className: "container",
              children: i.jsx("div", {
                id: "post-3991",
                className: "post-3991 page type-page status-publish hentry",
                children: i.jsx("div", {
                  className: "entry-content",
                  children: i.jsx("div", {
                    "data-elementor-type": "wp-page",
                    "data-elementor-id": "3991",
                    className: "elementor elementor-3991",
                    "data-elementor-post-type": "page",
                    children: i.jsx("div", {
                      className:
                        "elementor-element elementor-element-20fafb71 e-flex e-con-boxed e-con e-parent e-lazyloaded",
                      "data-id": "20fafb71",
                      "data-element_type": "container",
                      children: i.jsx("div", {
                        className: "e-con-inner",
                        children: i.jsx("div", {
                          className:
                            "elementor-element elementor-element-2216aa51 elementor-drop-cap-yes e-transform elementor-drop-cap-view-default elementor-widget elementor-widget-text-editor",
                          "data-id": "2216aa51",
                          "data-element_type": "widget",
                          "data-settings":
                            '{"drop_cap":"yes","_transform_scale_effect":{"unit":"px","size":"","sizes":[]},"_transform_scale_effect_tablet":{"unit":"px","size":"","sizes":[]},"_transform_scale_effect_mobile":{"unit":"px","size":"","sizes":[]}}',
                          "data-widget_type": "text-editor.default",
                          children: i.jsxs("div", {
                            className: "elementor-widget-container",
                            children: [
                              i.jsx("p", {}),
                              i.jsx("p", {
                                className: "has-text-align-center",
                                children: i.jsx("em", {
                                  children: "Last updated: February 10, 2025",
                                }),
                              }),
                              i.jsx("p", {
                                className: "has-text-align-center",
                                children: i.jsx("em", { children: " " }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h2", {
                                children: "1. About this Privacy Policy",
                              }),
                              i.jsxs("div", {
                                children: [
                                  i.jsx("span", {
                                    style: {
                                      fontSize: "var(--fontSize)",
                                      backgroundColor: "transparent",
                                      fontFamily: "Roboto",
                                    },
                                    children:
                                      "This Privacy Policy is part of the Pictor Network's Terms of Service at",
                                  }),
                                  i.jsx("span", {
                                    style: {
                                      fontSize: "var(--fontSize)",
                                      backgroundColor: "transparent",
                                      fontFamily: "Roboto",
                                      textDecorationLine: "underline",
                                    },
                                    children: i.jsx("span", {
                                      style: { color: "#1155cc" },
                                      children: i.jsx("a", {
                                        style: { color: "#1155cc" },
                                        href: "https://pictor.network/terms",
                                        target: "_blank",
                                        rel: "noreferrer noopener",
                                        children: i.jsx("span", {
                                          style: {
                                            textDecoration: "underline",
                                          },
                                          children:
                                            " https://pictor.network/terms",
                                        }),
                                      }),
                                    }),
                                  }),
                                  i.jsx("span", {
                                    style: {
                                      fontSize: "var(--fontSize)",
                                      backgroundColor: "transparent",
                                      fontFamily: "Roboto",
                                    },
                                    children:
                                      ". All terms, conditions, and terminology are consistent with the Terms of Service; and the Terms of Service are incorporated into this document by reference.",
                                  }),
                                ],
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsxs("p", {
                                children: [
                                  "This Policy governs the use of the Pictor Network website at",
                                  i.jsx("span", {
                                    style: { textDecoration: "underline" },
                                    children: i.jsx("span", {
                                      style: { color: "#1155cc" },
                                      children: i.jsx("a", {
                                        style: {
                                          color: "#1155cc",
                                          textDecoration: "underline",
                                        },
                                        href: "https://pictor.network/",
                                        target: "_blank",
                                        rel: "noreferrer noopener",
                                        children: " https://pictor.network ",
                                      }),
                                    }),
                                  }),
                                  'and the associated tools and services. Collectively, the website and the associated tools and services are referred to as the "',
                                  i.jsx("strong", { children: "Services" }),
                                  '" in these terms. The operator may offer other tools and services.',
                                ],
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "The Services do not include outside websites or platforms that may be linked or interconnected to the Services. Such outside platforms may have their own terms of service, which control all transactions on such platforms.",
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  'Pictor Network Foundation operates the Services. It and its subsidiaries are referred to in this document as the "foundation", "operator", "we", "our", or "us".',
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  'For the purposes of this Policy, "you" and "your" refer to you as the Services user.',
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "2. The Blockchain",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "Blockchain technology, also known as distributed ledger technology (or simply 'DLT'), is at the core of our business. Blockchains are decentralized and comprise digitally recorded data in a chain of packages called 'blocks'. The manner in which these blocks are linked is chronological, meaning that the data is very difficult to change once recorded. Since the ledger may be distributed all over the world (across several 'nodes' that usually replicate the ledger), there is no single person making decisions or otherwise administering the system (such as an operator of a cloud computing system), and that there is no centralized place where it is located either.",
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsxs("p", {
                                children: [
                                  i.jsx("span", {
                                    style: { color: "#ffffff" },
                                    children: i.jsx("strong", {
                                      children:
                                        "This means that by design, a blockchain's record cannot be changed or deleted and is said to be 'immutable'",
                                    }),
                                  }),
                                  ". This may affect your ability to exercise your rights such as your right to erasure ('right to be forgotten'), or your rights to object or restrict processing, of your personal data. Data on the blockchain cannot be erased or changed. Although smart contracts may be used to revoke certain access rights, and some content may be made invisible to others, it is not deleted.",
                                ],
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "In certain circumstances, in order to comply with our contractual obligations to you (such as delivery of tokens), it will be necessary to write certain personal data, such as your wallet address, onto the blockchain; this requires you to execute such transactions using your wallet's private key.",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "In most cases ultimate decisions to (i) transact on the blockchain using your wallet address, as well as (ii) share the public key relating to your wallet address with anyone (including us) rests with you.",
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children:
                                      "If you want to ensure your privacy rights are not affected in any way, you should not transact on blockchains as certain rights may not be fully available or exercisable by you or us due to the technological infrastructure of the blockchain. The blockchain is available to the public and any personal data shared on the blockchain will become publicly available.",
                                  }),
                                }),
                              }),
                              i.jsx("p", {
                                children: i.jsx("strong", { children: " " }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "3. Children and Minors",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "As per our Terms of Service, individuals under the age of 18 are not permitted to use the Services. As such, we do not knowingly collect, solicit, or maintain personal data from anyone under the age of 18 or knowingly allow such persons to register for the Services.",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "In the event we learn that we have collected personal data from an individual under the age of 18, we will use commercially reasonable efforts to delete that information from our database. Please contact us if you have any concerns. If you are a parent or guardian and you are aware that your child has provided personal data to the Services, please contact us so that we may remove such data. ",
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children: i.jsx("em", {
                                      children:
                                        "Note that we cannot delete information stored on public cryptographic blockchains.",
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {
                                children: i.jsx("strong", {
                                  children: i.jsx("em", { children: " " }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "4. Collecting",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children:
                                      "4.1 Information Provided by You and Others",
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsxs("p", {
                                children: [
                                  i.jsx("strong", {
                                    children:
                                      "Information and content provided by you",
                                  }),
                                  ": We collect the content, communications, and other information you provide when you use our Services, including when you create an account, initiate the use of the Services, create or share content, and message or communicate with others. This information may include, but is not limited to:",
                                ],
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                  }),
                                }),
                              }),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsx("li", { children: "Name" }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsx("li", {
                                      children: "Email",
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsxs("p", {
                                children: [
                                  i.jsx("strong", {
                                    children: "Financial information",
                                  }),
                                  ": In order to transfer funds, you may need to provide us and our third-party financial providers or partners with certain account and other payment information, such as information needed to make payment via wire, electronic checks, cryptocurrency, foreign currency, or any other payment methods. You may agree to your personal and financial information being transferred, stored, and processed by such third parties in accordance with their respective privacy policies.",
                                ],
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsxs("p", {
                                children: [
                                  i.jsx("strong", { children: "Your usage" }),
                                  ": We collect information about how you use our Services, such as the types of content you view or engage with; the features you use; the actions you take; the people or accounts you interact with; and the time, frequency, and duration of your activities.",
                                ],
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsxs("p", {
                                children: [
                                  i.jsx("strong", {
                                    children:
                                      "Information about transactions made on our Services",
                                  }),
                                  ": If you use our Services for transactions of any kind, we collect information about them.",
                                ],
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsxs("p", {
                                children: [
                                  i.jsx("strong", {
                                    children:
                                      "Things others do and information they provide about you",
                                  }),
                                  ": We also receive and analyze content, communications, and information that other people provide when they use our Services.",
                                ],
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children: "4.2 Cookies",
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "We, and our partners, use cookies and similar technologies to give you the best possible content and experience. Cookies are used to remember you and to collect information about how you interact with the Services. If you have an account with the Services, we may link this usage data with other information. You may have the option to either accept or refuse these cookies. If you choose to refuse, you may not be able to use some portions of the Services.",
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children: "4.3 Device Information",
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "As described below, we collect information from and about the computers, phones, and other web-connected devices you use that interact with our Services, and we combine this information across different devices you use.",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "Information we obtain from these devices may include:",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                  }),
                                }),
                              }),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        i.jsx("strong", {
                                          children: "Device attributes",
                                        }),
                                        ": Information such as the operating system, hardware and software versions, battery level, signal strength, available storage space, browser type, app and file names and types, and plugins.",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        i.jsx("strong", {
                                          children: "Device operations",
                                        }),
                                        ": Information about operations and behaviors performed on the device, such as whether a window is foregrounded or backgrounded, or mouse movements (which can help distinguish humans from bots).",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        i.jsx("strong", {
                                          children: "Identifiers",
                                        }),
                                        ": Unique identifiers, device IDs, and other identifiers.",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        i.jsx("strong", {
                                          children: "Network and connections",
                                        }),
                                        ": Information such as the name of your mobile operator or ISP, language, time zone, IP address, connection speed, and, in some cases, information about other devices that are nearby or on your network.",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        i.jsx("strong", {
                                          children: "Cookie data",
                                        }),
                                        ": Data from cookies stored on your device, including cookie IDs and settings. Information from partners.",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children: "4.4 Service Usage Data",
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "When using the Services, we may collect and process personal data. The data will be stored in different instances. We collect and use this information to provide you with the Services, debug issues, and provide support.",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "On the Blockchain, the following data may be stored:",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                  }),
                                }),
                              }),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsx("li", {
                                      children:
                                        "Addresses of externally owned accounts",
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsx("li", {
                                      children: "Transactions made",
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsx("li", {
                                      children: "Token balances",
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children: i.jsx("em", {
                                      children:
                                        "The data will be stored on the Blockchain. Given the technological design of the blockchain, this data will become public and it will not likely be possible to delete or change the data at any given time.",
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "In our web servers, we will store the following data:",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                  }),
                                }),
                              }),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsx("li", {
                                      children:
                                        "Addresses of externally owned accounts",
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsx("li", {
                                      children: "Transactions made",
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", { children: "Log Data:" }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                  }),
                                }),
                              }),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsx("li", {
                                      children:
                                        'The Internet protocol address ("IP address")',
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsx("li", {
                                      children: "Transaction id/Hash",
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "5. Tracking and Uses",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "We use the information we have (subject to choices you make) as described below to provide and support the Services. Here's how:",
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children:
                                      "5.1 Provide, personalize, and improve our Services",
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "We use the information we have to deliver our Services, including to personalize features and content.",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                  }),
                                }),
                              }),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        i.jsx("strong", {
                                          children:
                                            "Information across devices",
                                        }),
                                        ": We connect information about your activities on different devices to provide a more tailored and consistent experience.",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        i.jsx("strong", {
                                          children:
                                            "Location-related information",
                                        }),
                                        ": We use location-related information to improve our Services.",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        i.jsx("strong", {
                                          children:
                                            "Product research and development",
                                        }),
                                        ": We use the information we have to develop, test, and improve our Services, including by conducting surveys and research, and testing and troubleshooting new products and features.",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        i.jsx("strong", {
                                          children:
                                            "Ads and other sponsored content",
                                        }),
                                        ": We use the information we have about you – including information about your interests, actions, and connections – to select and personalize ads, offers, and other sponsored content that we show you.",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children:
                                      "5.2 Provide measurement, analytics, and other business services",
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "We use the information we have (including your activity on our Services) to help advertisers and other partners measure the effectiveness and distribution of their ads and services and understand the types of people who use their services and how people interact with their websites, apps, and services.",
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children:
                                      "5.3 Promote safety, integrity, and security",
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "We use the information we have to verify accounts and activity, combat harmful conduct, detect and prevent spam and other bad experiences, maintain the integrity of our Services, and promote safety and security.",
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("span", {
                                  style: { color: "#ffffff" },
                                  children: i.jsx("strong", {
                                    children: "5.4 Communicate with you",
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "We use the information we have to send you marketing communications, communicate with you about our Services, and let you know about our Policies and Terms. We also use your information to respond to you when you contact us.",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsxs("p", {
                                children: [
                                  "Because recognition of the",
                                  i.jsx("span", {
                                    style: { textDecoration: "underline" },
                                    children: i.jsx("strong", {
                                      children: i.jsx("span", {
                                        style: { color: "#1155cc" },
                                        children: i.jsx("a", {
                                          style: {
                                            color: "#1155cc",
                                            textDecoration: "underline",
                                          },
                                          href: "https://en.wikipedia.org/wiki/Do_Not_Track",
                                          target: "_blank",
                                          rel: "noreferrer noopener",
                                          children:
                                            "Do Not Track HTTP header feature of your web browser",
                                        }),
                                      }),
                                    }),
                                  }),
                                  "is not standardized, the Services do not recognize it for tracking purposes.",
                                ],
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "6. Third-Party Data Collection",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "Third parties may collect or receive certain information about you and/or your use of the Services to provide content, ads (including personalized ads), or functionality, or to measure and analyze ad performance, in or through the Services. These third parties include:",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                  }),
                                }),
                              }),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        "Google (",
                                        i.jsx("span", {
                                          style: {
                                            textDecoration: "underline",
                                          },
                                          children: i.jsxs("span", {
                                            style: {
                                              color: "#1155cc",
                                              textDecoration: "underline",
                                            },
                                            children: [
                                              i.jsx("a", {
                                                style: {
                                                  color: "#1155cc",
                                                  textDecoration: "underline",
                                                },
                                                href: "https://policies.google.com/terms/",
                                                target: "_blank",
                                                rel: "noreferrer noopener",
                                                children: "Terms",
                                              }),
                                              ",",
                                              i.jsx("a", {
                                                style: {
                                                  color: "#1155cc",
                                                  textDecoration: "underline",
                                                },
                                                href: "https://policies.google.com/privacy/",
                                                target: "_blank",
                                                rel: "noreferrer noopener",
                                                children: "Privacy Policy",
                                              }),
                                            ],
                                          }),
                                        }),
                                        ")",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        "Cloudflare (",
                                        i.jsx("span", {
                                          style: {
                                            textDecoration: "underline",
                                          },
                                          children: i.jsxs("span", {
                                            style: {
                                              color: "#1155cc",
                                              textDecoration: "underline",
                                            },
                                            children: [
                                              i.jsx("a", {
                                                style: {
                                                  color: "#1155cc",
                                                  textDecoration: "underline",
                                                },
                                                href: "https://www.cloudflare.com/website-terms/",
                                                target: "_blank",
                                                rel: "noreferrer noopener",
                                                children: "Terms",
                                              }),
                                              ",",
                                              i.jsx("a", {
                                                style: {
                                                  color: "#1155cc",
                                                  textDecoration: "underline",
                                                },
                                                href: "https://www.cloudflare.com/privacypolicy/",
                                                target: "_blank",
                                                rel: "noreferrer noopener",
                                                children: "Privacy Policy",
                                              }),
                                            ],
                                          }),
                                        }),
                                        ")",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        "AWS (",
                                        i.jsx("span", {
                                          style: {
                                            textDecoration: "underline",
                                          },
                                          children: i.jsxs("span", {
                                            style: {
                                              color: "#1155cc",
                                              textDecoration: "underline",
                                            },
                                            children: [
                                              i.jsx("a", {
                                                style: {
                                                  color: "#1155cc",
                                                  textDecoration: "underline",
                                                },
                                                href: "https://aws.amazon.com/service-terms/",
                                                target: "_blank",
                                                rel: "noreferrer noopener",
                                                children: "Terms",
                                              }),
                                              ",",
                                              i.jsx("a", {
                                                style: {
                                                  color: "#1155cc",
                                                  textDecoration: "underline",
                                                },
                                                href: "https://aws.amazon.com/privacy/",
                                                target: "_blank",
                                                rel: "noreferrer noopener",
                                                children: "Privacy Policy",
                                              }),
                                            ],
                                          }),
                                        }),
                                        ")",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        "X (Twitter) (",
                                        i.jsx("span", {
                                          style: {
                                            textDecoration: "underline",
                                          },
                                          children: i.jsxs("span", {
                                            style: {
                                              color: "#1155cc",
                                              textDecoration: "underline",
                                            },
                                            children: [
                                              i.jsx("a", {
                                                style: {
                                                  color: "#1155cc",
                                                  textDecoration: "underline",
                                                },
                                                href: "https://x.com/en/tos",
                                                target: "_blank",
                                                rel: "noreferrer noopener",
                                                children: "Terms",
                                              }),
                                              ",",
                                              i.jsx("a", {
                                                style: {
                                                  color: "#1155cc",
                                                  textDecoration: "underline",
                                                },
                                                href: "https://x.com/en/privacy",
                                                target: "_blank",
                                                rel: "noreferrer noopener",
                                                children: "Privacy Policy",
                                              }),
                                            ],
                                          }),
                                        }),
                                        ")",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                className: "wp-block-list",
                                children: i.jsx("li", {
                                  style: { listStyleType: "none" },
                                  children: i.jsx("ul", {
                                    className: "wp-block-list",
                                    children: i.jsxs("li", {
                                      children: [
                                        "Blender (",
                                        i.jsx("span", {
                                          style: {
                                            textDecoration: "underline",
                                          },
                                          children: i.jsxs("span", {
                                            style: {
                                              color: "#1155cc",
                                              textDecoration: "underline",
                                            },
                                            children: [
                                              i.jsx("a", {
                                                style: {
                                                  color: "#1155cc",
                                                  textDecoration: "underline",
                                                },
                                                href: "https://www.blender.org/about/license/",
                                                target: "_blank",
                                                rel: "noreferrer noopener",
                                                children: "Terms",
                                              }),
                                              ",",
                                              i.jsx("a", {
                                                style: {
                                                  color: "#1155cc",
                                                  textDecoration: "underline",
                                                },
                                                href: "https://www.blender.org/privacy-policy/",
                                                target: "_blank",
                                                rel: "noreferrer noopener",
                                                children: "Privacy Policy",
                                              }),
                                            ],
                                          }),
                                        }),
                                        ")",
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "7. Retention",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "The Services may retain the information we collect about you for as long as you maintain an account with the Service.",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "To request that information collected about you be deleted, please contact us at the email provided in this policy. A valid request must include sufficient information to identify your personal data. ",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children: i.jsx("strong", {
                                  children: i.jsx("em", {
                                    children:
                                      "Note that we cannot delete information stored on public cryptographic blockchains.",
                                  }),
                                }),
                              }),
                              i.jsx("p", {
                                children: i.jsx("strong", {
                                  children: i.jsx("em", { children: " " }),
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "8. Sharing",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "The Services only share information about you with others as follows:",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                children: i.jsx("li", {
                                  children:
                                    "We employ other companies to perform functions on our behalf, such as service providers that assist in the administration of the Services and our advertising and marketing efforts, identity verification services, data analytics companies that help us target our offerings, marketing partners, and payment providers. We may need to share your information with these companies. These partners may access this information so long as you have an account on the Services.",
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                children: i.jsx("li", {
                                  children:
                                    "We may also transfer your personal data to a third party as a result of a business combination, merger, asset sale, reorganization, or similar transaction or to governmental authorities when we reasonably believe it is required by law or appropriate to respond to legal process.",
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                children: i.jsx("li", {
                                  children:
                                    "We will also share your information with third-party companies, organizations, or individuals if we have a good faith belief that access, use, preservation, or disclosure of your information is reasonably necessary to detect or protect against fraud or security issues, enforce our Terms of Service, meet any enforceable government request, defend against legal claims or protect against harm our legal rights or safety. In any such event, and to the extent legally permitted, we will notify you and, if there are material changes in relation to the processing of your data, give you an opportunity to consent to such changes. Any third party with whom we share your data will be required to provide the same or equal protection of such data as stated in our Privacy Policy.",
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                children: i.jsx("li", {
                                  children:
                                    "To operate the Services, we share information about you as needed with our service providers, including financial institutions, accountants, auditors, lawyers, payment processors, information technology consultants, advisors, and our affiliates. We only share information to the extent it is required to fulfill our obligations to you and to regulators and to operate the Services. The information is only shared so long as you have an account on the Services.",
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                children: i.jsx("li", {
                                  children: `We routinely share information with companies closely related to us – our "affiliates" – for certain purposes under this policy. Our affiliates will be entitled to enjoy our rights under this Privacy Policy and we will be responsible for our affiliates' conduct related thereto.`,
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                children: i.jsx("li", {
                                  children:
                                    "We may share information about you with Singapore, or international regulators, MAS (Monetary Authority of Singapore) where we believe doing so is required or appropriate to comply with any laws, regulations, or other legal processes or law enforcement requests, such as court orders, search warrants, or subpoenas.",
                                }),
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("ul", {
                                children: i.jsx("li", {
                                  children:
                                    "The Services may contain links to third-party websites and may redirect you to third-party websites. These sites include, among others, service providers who have a relationship with the operator. Third-party websites are not under our control, and we are not responsible for any third-party websites, or the accuracy, sufficiency, correctness, reliability, veracity, completeness, or timeliness of their information, links, changes, or updates. The inclusion or access to these websites does not imply an endorsement by the operator, or of the provider of such content or services, or of any third-party website. Please be aware that when you enter a third-party website, any information you provide, including financial information, is subject to the Terms of Service and Privacy Policy of that website.",
                                }),
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "9. Opt-Out",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsxs("p", {
                                children: [
                                  'If you wish to stop receiving marketing or promotional communications or to opt out of the use of your information for the purposes described in this policy, please follow the opt-out instructions, such as clicking "Unsubscribe" (or similar opt-out language), in those communications. You can also contact us at',
                                  i.jsx("a", {
                                    href: "mailto:support@pictor.network",
                                    target: "_blank",
                                    rel: "noreferrer noopener",
                                    children: "support@pictor.network",
                                  }),
                                  "to opt out. Despite your indicated email preferences, we may send you service-related communications, including notices of any updates to our terms of service or this policy. Please understand that you will not be allowed to opt–out of certain communications required to comply with applicable laws, rules, and regulations or other legal and related notices concerning your relationship to the Services.",
                                ],
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "10. Security",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors, and other third parties who have a business need to know. They will only process your personal data on our instructions and they are subject to a duty of confidentiality.",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "We have put in place procedures to deal with any suspected personal data breach and will notify you and any applicable regulator of a breach where we are legally required to do so.",
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "11. Contact",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsxs("p", {
                                children: [
                                  "If you have comments or questions about the Privacy Policies of the Services, contact",
                                  i.jsx("span", {
                                    style: { textDecoration: "underline" },
                                    children: i.jsx("span", {
                                      style: { color: "#1155cc" },
                                      children: i.jsx("a", {
                                        style: {
                                          color: "#1155cc",
                                          textDecoration: "underline",
                                        },
                                        href: "mailto:support@pictor.network",
                                        target: "_blank",
                                        rel: "noreferrer noopener",
                                        children: "support@pictor.network",
                                      }),
                                    }),
                                  }),
                                  ".",
                                ],
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("h4", {
                                className: "wp-block-heading",
                                children: "12. Changes",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {
                                children:
                                  "The Services may change their privacy policy at any time. Check this page for the latest.",
                              }),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                              i.jsx("p", {}),
                            ],
                          }),
                        }),
                      }),
                    }),
                  }),
                }),
              }),
            }),
          }),
        }),
        i.jsx(yc, {}),
      ],
    }),
  e0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "1. Acceptance of this Agreement",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "1.1. Acceptance Through Using or Accessing the Services",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "Please review the following terms carefully. By accessing or using the Services (or by clicking on “accept” or “agree” to this Agreement when prompted), you agree to be bound by the terms and conditions of this Agreement on behalf of yourself or the entity or organization that you represent. If you do not agree to the terms and conditions of this Agreement, you may not use or access the Services and must exit the Website immediately.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "1.2. Eligibility Requirements to Use or Access the Services",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "To use the Website or any other Services, you must be at least 18 years old. By accessing or using the Services, you represent and warrant that you meet all the foregoing eligibility requirements. You also represent and warrant that you have the right, authority, and capacity to enter into this Agreement on your behalf or the entity or organization that you represent. If you do not meet all these requirements, you may not use or access the Services.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "1.3. Changes to this Agreement",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "The Company reserves the right to change this Agreement from time to time at its sole discretion without notice to you. The latest version of the Agreement will be posted on the Website and should be reviewed prior to accessing or using the Services. All changes will be effective immediately when posted on the Website and will apply to your use of and access to the Services from that point onward.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "Your continued use of or access to the Services following any changes to this Agreement shall constitute your acknowledgment of such changes and agreement to be bound by the terms and conditions of such changes. You should check this page frequently so that you are aware of any changes since they are binding on you.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  t0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "2. Access to the Services",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "The Services may change from time to time as the Company evolves, refines, or adds more features to the Services. The Company reserves the right to modify, withdraw, or discontinue the Services, in whole or in part, at any time without notice to you. You agree that the Company shall have no liability to you or any third party for any losses or damages caused by the Services not being available, in whole or in part, at any time or for any period.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  n0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "3. Policy for Using the Services",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "3.1. Prohibited Uses",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "You may use the Services for lawful purposes only and in accordance with this Agreement and with the Company-provided documentation accompanying the Services. You agree not to use the Services in any way that could damage the Services or general business of the Company. ",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "3.2. Prohibited Activities",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "You further agree not to engage in any of the following prohibited activities in connection with using the Services:",
          }),
        }),
        i.jsxs("ul", {
          children: [
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children: "a) No Violation of Laws or Obligations:",
                }),
                " Violate any applicable laws or regulations (including intellectual property laws and right of privacy or publicity laws) or any contractual obligations.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "b) No Unsolicited Communications:" }),
                " Send any unsolicited or unauthorized advertising, promotional materials, spam, junk mail, chain letters, or any other form of unsolicited communications, whether commercial or otherwise.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "c) No Impersonation:" }),
                " Impersonate others or otherwise misrepresent your affiliation with a person or entity in an attempt to mislead, confuse, or deceive others.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "d) No Harming of Minors:" }),
                " Exploit or harm minors in any way, including exposing inappropriate content or obtaining personally identifiable information.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children: "e) Compliance with Content Standards:",
                }),
                " Upload, display, distribute, or transmit any material that does not comply with the Content Standards set out below in this Agreement.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children: "f) No Interference with Others’ Enjoyment:",
                }),
                " Harass or interfere with anyone’s use or enjoyment of the Services, or expose the Company or other users to liability or other harm.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children: "g) No Interference or Disabling of the Services:",
                }),
                " Use any device, software, or routine that interferes with the proper working of the Services, or take any action that may interfere with, disrupt, disable, impair, or create an undue burden on the infrastructure of the Services, including servers or networks connected to the Website.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children: "h) No Monitoring or Copying Material:",
                }),
                " Copy, monitor, distribute, or disclose any part of the Services by automated or manual processes, devices, or means. This includes, without limitation, using automatic devices such as robots, spiders, offline readers, crawlers, or scrapers to strip, scrape, or mine data from the Website; provided, however, that the Company conditionally grants to the operators of public search engines revocable permission to use spiders to copy materials from the Website for the sole purpose of and solely to the extent necessary for creating publicly available searchable indices of the materials, but not caches or archives of such materials.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children: "i) No Viruses, Worms, or Other Damaging Software:",
                }),
                " Upload, transmit, or distribute to or through the Services any viruses, Trojan horses, worms, logic bombs, or other materials intended to damage or alter the property of others, including attacking the Services via a denial-of-service or distributed denial-of-service attack.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children:
                    "j) No Unauthorized Access or Violation of Security:",
                }),
                " Violate the security of the Services through (i) any attempt to gain unauthorized access to the Services or to other systems or networks connected to the Services, (ii) the breach or circumvention of encryption or other security codes or tools, or (iii) data mining or interference to any server, computer, database, host, user, or network connected to the Services.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "k) No Reverse Engineering:" }),
                " Reverse engineer, decompile, or otherwise attempt to obtain the source code or underlying information of or relating to the Services.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "l) No Collecting User Data:" }),
                " Collect, harvest, or assemble any data or information regarding any other user without their consent. This includes, without limitation, their emails, usernames, or passwords.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "m) No Other Interference:" }),
                " Otherwise attempt to interfere with the proper working of the Services.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children: "n) Attempt or Assist Others in Attempting:",
                }),
                " Attempt any of the foregoing or assist, permit, or encourage others to do or attempt any of the foregoing.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "o) Money Laundering:" }),
                " The Services shall not be used in connection with money laundering, financing illicit activities, or any other unlawful purposes.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "p) Circumvention:" }),
                " Expect as directly enabled as a feature of the Services, you may not use, employ or operate bots or other forms of automation, or any techniques to modify your internet protocol address (including use of a Virtual Private Network (VPN)) or otherwise circumvent the above restrictions, when using the Services. You may not use a modified device to use the Services if the modification is contrary to the manufacturer's software or hardware guidelines, including disabling hardware or software controls—sometimes referred to as “jailbreaking.”",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "q) Scraping:" }),
                " You may not “screen scrape” or otherwise use any automated means to access the Services or collect any information from the Services, except to index the public-facing portions of the Services for a search engine.",
              ],
            }),
          ],
        }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "3.3. Geographic Restrictions",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "You accept full responsibility for compliance with all local laws. The Company makes no representations that the Services or any of its content are accessible or appropriate in any particular jurisdiction. ",
          }),
        }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "3.4. Consequences of Misuse",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "If the Company has a reasonable suspicion that you are creating a risk or possible legal liabilities or not acting in accordance with the terms of this Agreement, the Company may limit, suspend, or terminate your access to the Services, or portions thereof, and/or take technical and legal steps to prevent you from accessing or using the Services.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "3.5. The Company and/or its partners may have legal obligations under Singapore law or other applicable laws designed to detect money laundering or other crimes, including obligations to report suspicious activity. The Company reserves the right to deny any individual the right to access products that are otherwise available on the Services for any reason, including, without limitation, as a result of information obtained in connection with background checks and whether or not such information is accurate, truthful or complete.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  a0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "4. Paid Services",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "4.1. Billing Policies",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "Certain aspects of the Service may be provided for a fee or other charge. If you elect to use paid aspects of the Service, you agree to our displayed prices on the Site as we may update them from time to time. We may add new services for additional fees and charges, add or amend fees and charges for existing services, at any time in its sole discretion. We use Stripe and Sphere as our third-party service provider for payment services. By using our Service, you agree to be bound by Stripe’s Services Agreement and Sphere’s Terms and Conditions.",
          }),
        }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "4.2. No Refunds",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "You may cancel your account at any time; however, there are no refunds for cancellation. In the event that we suspend or terminate your account or this Agreement, you understand and agree that you shall receive no refund, any unused time on a subscription, any license or subscription fees for any portion of the Service, any content or data associated with your account, or for anything else.",
          }),
        }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "4.3. Taxes",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "You are responsible for paying any applicable taxes, if any, relating to any such purchases, transactions or other monetary transaction interactions with the Services.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  i0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "5. Third-Party Service Providers",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "To provide the Services, the Company may use the following service providers. You authorize the Company to share your information with these and other service providers as necessary for the provision of the Services. You authorize these service providers and their affiliates and service providers to use, disclose and retain your personal data in connection with these terms and the provision of the Services and as required by law. As a condition of the use of the Services, you agree to each of the agreements listed after each service provider.",
          }),
        }),
        i.jsxs("ul", {
          children: [
            i.jsxs("li", {
              children: [
                "Google (",
                i.jsx("a", {
                  href: "https://policies.google.com/terms/",
                  target: "_blank",
                  rel: "noopener",
                  children: "Terms",
                }),
                ", ",
                i.jsx("a", {
                  href: "https://policies.google.com/privacy/",
                  target: "_blank",
                  rel: "noopener",
                  children: "Privacy Policy",
                }),
                ")",
              ],
            }),
            i.jsxs("li", {
              children: [
                "Cloudflare (",
                i.jsx("a", {
                  href: "https://www.cloudflare.com/website-terms/",
                  target: "_blank",
                  rel: "noopener",
                  children: "Terms",
                }),
                ", ",
                i.jsx("a", {
                  href: "https://www.cloudflare.com/privacypolicy/",
                  target: "_blank",
                  rel: "noopener",
                  children: "Privacy Policy",
                }),
                ")",
              ],
            }),
            i.jsxs("li", {
              children: [
                "AWS (",
                i.jsx("a", {
                  href: "https://aws.amazon.com/service-terms/",
                  target: "_blank",
                  rel: "noopener",
                  children: "Terms",
                }),
                ", ",
                i.jsx("a", {
                  href: "https://aws.amazon.com/privacy/",
                  target: "_blank",
                  rel: "noopener",
                  children: "Privacy Policy",
                }),
                ")",
              ],
            }),
            i.jsxs("li", {
              children: [
                "X (Twitter) (",
                i.jsx("a", {
                  href: "https://x.com/en/tos",
                  target: "_blank",
                  rel: "noopener",
                  children: "Terms",
                }),
                ", ",
                i.jsx("a", {
                  href: "https://x.com/en/privacy",
                  target: "_blank",
                  rel: "noopener",
                  children: "Privacy Policy",
                }),
                ")",
              ],
            }),
            i.jsxs("li", {
              children: [
                "Blender (",
                i.jsx("a", {
                  href: "https://www.blender.org/about/license/",
                  target: "_blank",
                  rel: "noopener",
                  children: "Terms",
                }),
                ", ",
                i.jsx("a", {
                  href: "https://www.blender.org/privacy-policy/",
                  target: "_blank",
                  rel: "noopener",
                  children: "Privacy Policy",
                }),
                ")",
              ],
            }),
          ],
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  l0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "6. Blockchain",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "a) Using the Services may require that you pay a fee to other users of the Services (such as merchants) or to the Company. Using the Services may also require that you pay a fee to parties other than users or the Company, such as gas charges on the blockchain to perform a transaction. You acknowledge and agree that the operator has no control over any such transactions, the method of payment of such transactions or any actual payments of transactions. Accordingly, you must ensure that you have a sufficient balance of the applicable cryptocurrency tokens stored at your protocol-compatible wallet address to complete any transaction on the blockchain or Services before initiating such transaction.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "b) You accept all risks associated with your financial, cryptocurrency, and other crypto asset holdings, staking, and transfers. You agree and acknowledge that the Company is not responsible or liable for disclosure of your personal wallet “key,” even if such loss may be attributed to an error or “bug” in the Services.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "c) You understand and accept that your access to your tokens or other cryptocurrency assets may be suspended or terminated or there may be a delay in your access or use which may result in your tokens or other cryptocurrency assets diminishing in value or you being unable to complete a smart contract.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "d) You accept all risks associated with the use of the Services to conduct cryptocurrency transactions, including, but not limited to, in connection with the failure of hardware, software, internet connections, and failures related to any supported network.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "e) You understand and accept that the Services may be suspended or terminated for any or no reason, which may limit your access to your cryptocurrency assets.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "f) You agree that you understand the inherent risks associated with cryptographic systems, including hacking risks and future technological development.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsxs("span", {
            style: { fontWeight: 400 },
            children: [
              "g) You agree that you have an understanding of the usage and intricacies of native cryptographic tokens. ",
              i.jsx("b", {
                style: { color: "#ffffff" },
                children:
                  "You acknowledge and understand that with regard to any cryptographic tokens “stored” in a wallet to which you have custody, you alone are responsible for securing your private key(s).",
              }),
              " The Company does not have access to your private key(s). Losing control of your private key(s) will permanently and irreversibly deny you access to blockchain resources and your blockchain wallet.",
            ],
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "h) You agree that with regard to any cryptographic tokens or other assets stored on resources hosted by the Company, the Company is not liable to you for any loss, failure, or unavailability of any kind, of such tokens or assets, for any reason.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "i) Regardless of anything to the contrary in this Agreement, nothing in this Agreement is a waiver, and we will not assert there has been a waiver, that would not be permissible under Singapore law.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "j) You acknowledge that the Company and its affiliates do not provide investment advice or a recommendation of securities or investments. You should always obtain independent investment and tax advice from your professional advisers before making any investment decisions.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "k) You acknowledge that you are not relying on the Company or any of its affiliates, officers, directors, partners, agents or employees in making an investment decision. Always consider seeking the advice of a qualified professional before making decisions regarding your business and/or investments. The Company does not endorse any investments and shall not be responsible in any way for any transactions you enter into with third parties. You agree that the Company and its affiliates, officers, directors, partners, agents or employees will not be liable for any loss or damages of any sort incurred as a result of any interactions between you and third parties.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "l) It is your responsibility to determine what, if any taxes may apply to the transactions you complete under the Services and it is your responsibility to report and remit the appropriate tax to the relevant taxing authorities. You agree that the operator is not responsible for determining whether taxes apply to the exchanges made under the Services.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  s0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "7. Intellectual Property Rights",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "7.1. Ownership of Intellectual Property",
          }),
        }),
        i.jsx("p", {
          children: i.jsxs("span", {
            style: { fontWeight: 400 },
            children: [
              "You acknowledge that all intellectual property rights, including copyrights, trademarks, trade secrets, and patents, in the Services and its contents, features, and functionality (collectively, the “",
              i.jsx("b", { children: "Content" }),
              "”), are owned by the Company, its licensors, or other providers of such material. The Content is protected by Singapore and international intellectual property or proprietary rights laws. Neither this Agreement nor your access to the Services transfers to you any right, title, or interest in or to such intellectual property rights. Any rights not expressly granted in this Agreement are reserved by the Company and its licensors.",
            ],
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "7.2. License to Use the Services",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "During the Term of this Agreement, the Company grants you a limited, non-exclusive, non-transferable, non-sublicensable, and revocable license to use and access the Content for any business or commercial use in accordance with this Agreement. The Content may not be used for any other purpose. This license will terminate upon your cessation of use of the Services or at the termination of this Agreement.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "7.3. Certain Restrictions",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "The rights granted to you in this Agreement are subject to the following restrictions:",
          }),
        }),
        i.jsxs("ul", {
          children: [
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "a) No Copying or Distribution:" }),
                " You shall not copy, reproduce, publish, display, perform, post, transmit, or distribute any part of the Content in any form or by any means except as expressly permitted herein or as enabled by a feature, product, or the Services when provided to you.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "b) No Modifications:" }),
                " You shall not modify, create derivative works from, translate, adapt, disassemble, reverse compile, or reverse engineer any part of the Content.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "c) No Exploitation:" }),
                " You shall not sell, license, sublicense, transfer, assign, rent, lease, loan, host, or otherwise exploit the Content or the Services in any way, whether in whole or in part.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "d) No Altering of Notices:" }),
                " You shall not delete or alter any copyright, trademark, or other proprietary rights notices from copies of the Content.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "e) No Competition:" }),
                " You shall not access or use the Content in order to build a similar or competitive website, product, or service.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "f) Systematic Retrieval:" }),
                " You shall not use any information retrieval system to create, compile, directly or indirectly, a database, compilation, collection or directory of the Content or other data from the Services.",
              ],
            }),
          ],
        }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "7.4. Trademark Notice",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "All trademarks, logos, and service marks displayed on the Services are either the Company’s property or the property of third parties. You may not use such trademarks, logos, or service marks without the prior written consent of their respective owners.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  r0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "8. User Content",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "8.1. User Generated Content",
          }),
        }),
        i.jsx("p", {
          children: i.jsxs("span", {
            style: { fontWeight: 400 },
            children: [
              "The Services may contain features that allow users to post, upload, submit, or process content or materials (collectively, “",
              i.jsx("b", { children: "User Content" }),
              "”) on or through the Services.",
            ],
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "You are solely responsible for your User Content. Please consider carefully what you choose to share. All User Content must comply with the Content Standards set forth below. Any User Content you post on or through the Services will be considered non-confidential and non-proprietary. You assume all risks associated with the use of your User Content. This includes any reliance on its accuracy, completeness, reliability, or appropriateness by other users and third parties, or any disclosure of your User Content that personally identifies you or any third party. You agree that the Company shall not be responsible or liable to any third party for any User Content posted by you or any other user of the Services.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "You further agree that the Company shall not be responsible for any loss or damage incurred as the result of any interactions between you and other users. Your interactions with other users are solely between you and such users. If there is a dispute between you and any other user, we are under no obligation to become involved.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "8.2. License",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "You hereby grant to the Company an irrevocable, non-exclusive, royalty-free and fully paid, transferable, perpetual, and worldwide license to reproduce, distribute, publicly display and perform, prepare derivative works of, incorporate into other works, and otherwise use and exploit your User Content, and to grant sublicenses of the foregoing rights, in connection with the Services and the Company’s business including, without limitation, for promoting and redistributing part or all of the Services in any media formats and through any media channels.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "You represent and warrant that you have all the rights, power, and authority necessary to grant the rights granted herein to any User Content that you submit. You hereby irrevocably waive all claims and have no recourse against us for any alleged or actual infringement or misappropriation of any proprietary rights in any communication, content, or material submitted to us. Please note that all of the following licenses are subject to our Privacy Policy to the extent they relate to any User Content that contains any personally identifiable information.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "8.3. Content Standards",
          }),
        }),
        i.jsx("p", {
          children: i.jsxs("span", {
            style: { fontWeight: 400 },
            children: [
              "You agree not to send, knowingly receive, upload, transmit, display, or distribute any User Content that does not comply with the following standards (“",
              i.jsx("b", { children: "Content Standards" }),
              "”). User Content must not:",
            ],
          }),
        }),
        i.jsxs("ul", {
          children: [
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "a) Violate Laws or Obligations:" }),
                " Violate any applicable laws or regulations (including intellectual property laws and right of privacy or publicity laws), or any contractual or fiduciary obligations.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children: "b) Promote Illegal Activity or Harm to Others:",
                }),
                " Promote any illegal activity; advocate, promote, or assist any unlawful act; or create any risk of any harm, loss, or damage to any person or property.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children: "c) Infringe Intellectual Property Rights:",
                }),
                " Infringe any copyright, trademark, patent, trade secret, moral right, or other intellectual property rights of any other person.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children:
                    "d) Defamatory, Abusive, or Otherwise Objectionable Material:",
                }),
                " Contain any information or material that we deem to be unlawful, defamatory, trade libelous, invasive of another’s privacy or publicity rights, abusive, threatening, harassing, harmful, violent, hateful, obscene, vulgar, profane, indecent, offensive, inflammatory, humiliating to other people (publicly or otherwise), or otherwise objectionable. This includes any information or material that we deem to cause annoyance, inconvenience, or needless anxiety, or be likely to upset, embarrass, alarm, or annoy another person.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children:
                    "e) Promotion of Sexually Explicit Material or Discrimination:",
                }),
                " Promote sexually explicit or pornographic material, violence, or discrimination based on race, sex, religion, nationality, disability, sexual orientation, or age.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", {
                  children: "f) Fraudulent Information or Impersonation:",
                }),
                " Contain any information or material that is false, intentionally misleading, or otherwise likely to deceive any person including, without limitation, impersonating any person, or misrepresenting your identity or affiliation with any person or organization.",
              ],
            }),
            i.jsxs("li", {
              children: [
                i.jsx("b", { children: "g) Endorsement by the Company:" }),
                " Represent or imply to others that it is in any way provided, sponsored, or endorsed by the Company or any other person or entity, if that is not the case.",
              ],
            }),
          ],
        }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "8.4. Monitoring and Enforcement",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "We reserve the right at all times, but are not obligated, to take any action with respect to any User Content that we deem necessary or appropriate in our sole discretion, including if we believe that such User Content violates the Content Standards or any other provision in this Agreement, or creates liability for the Company or any other person. Such action may include reporting you to law enforcement authorities.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "The Company and its affiliates, and their respective officers, directors, employees or agents, assume no liability for any action or inaction regarding transmissions, communications, or content provided by any user or third party. The Company shall have no liability or responsibility to anyone for the performance or non-performance of the activities described in this Section.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "8.5. Feedback to the Company",
          }),
        }),
        i.jsx("p", {
          children: i.jsxs("span", {
            style: { fontWeight: 400 },
            children: [
              "If you provide the Company with any feedback or suggestions regarding the Services (“",
              i.jsx("b", { children: "Feedback" }),
              "”), you hereby assign to the Company all rights in such Feedback and agree that the Company shall have the right to use and fully exploit such Feedback and related information in any manner it deems appropriate. The Company will treat any Feedback that you provide to the Company as non-confidential and non-proprietary. You agree that you will not submit to the Company any information or ideas that you consider to be confidential or proprietary.",
            ],
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  o0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "9. Assumption of Risk",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "The information presented on or through the Services is made available for general information purposes only. The Company does not warrant the accuracy, completeness, suitability, or quality of any such information. Any reliance on such information is strictly at your own risk. The Company disclaims all liability and responsibility arising from any reliance placed on such information by you or any other user of the Services, or by anyone who may be informed of any of its contents.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  c0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "10. Prevention Of Money Laundering and Terrorist Finance",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "10.1. You represent and warrant that:",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "a) You will not use the Services in any illegal manner or for any illegal purposes, in particular not for any purposes related to money laundering, predicate offenses of money laundering, terrorist financing or other activities that violate applicable law,",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "b) You will not use any proceeds from illegal activities for transactions made in connection with the Services, and",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "c) You will make no transactions in connection with the Services to facilitate or engage in illegal activities, in particular activities related to money laundering, predicate offenses of money laundering, terrorist financing, or other activities that violate applicable law.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "10.2. You represent and warrant that:",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "At the time of any use of the Services, no criminal or regulatory investigations are pending against you or—where you are not a natural person—against any of your affiliates, members of its managing or supervisory body, other senior executives, or shareholders in connection with your business activities. You represent and warrant that, at the time of any use of the Services, no criminal or regulatory investigations are pending against you or—where you are not a natural person—against any of your affiliates, members of your managing or supervisory body, other senior executives, or shareholders in connection with your business activities.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  u0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "11. Privacy",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "For information about how the Company collects, uses, and shares your information, please review our Privacy Policy. You agree that by using the Services you consent to the collection, use, and sharing (as set forth in the Privacy Policy) of such information.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children:
              "The Children's Online Privacy Protection Act requires that online service providers obtain parental consent before they knowingly collect personally identifiable information online from children who are under 13 years old. We do not knowingly collect or solicit personally identifiable information from children under 13 years old. If you are a child under 13 years old, please do not attempt to register for the Services or send any personal information about yourself to us. If we learn we have collected personal information from a child under 13 years old, we will delete that information as quickly as possible. If you believe that a child under 13 years old may have provided us with personal information, please contact us.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  d0 = () =>
    i.jsxs(i.Fragment, {
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: 400 },
            children: "12. Third-Party Links and Ads",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsxs("p", {
          children: [
            i.jsx("span", {
              style: { fontWeight: 400 },
              children:
                "The Services may contain links to third-party websites, resources, and services, as well as advertisements (collectively, “",
            }),
            i.jsx("b", { children: "Third-Party Links" }),
            i.jsx("span", {
              style: { fontWeight: 400 },
              children:
                "”). Third-Party Links are provided for your convenience only. The Company does not review, approve, monitor, endorse, warrant, or make any representations with respect to Third-Party Links. The Company has no control over the contents, products, or services of any Third-Party Link and accepts no responsibility for them or for any loss or damage that may arise from your use of them. If you decide to access any Third-Party Link, you do so entirely at your own risk and subject to the terms and conditions of use for such Third-Party Link. You should make whatever investigation you feel necessary or appropriate before proceeding with any transaction in connection with any Third-Party Link.",
            }),
          ],
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  f0 = () =>
    i.jsxs("div", {
      className: "terms-section",
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "13. Termination",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "13.1. Termination",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "The Company may suspend or terminate your access or rights to use the Services at any time, for any reason, in our sole discretion, and without prior notice, including for any breach of the terms of this Agreement. Upon termination of your access or rights to use the Services, your right to access and use the Services will immediately cease. The Company will not have any liability whatsoever to you for any suspension or termination of your rights under this Agreement, including for termination of your account or deletion of your User Content. If you have registered for an account, you may terminate this Agreement at any time by contacting the Company and requesting termination.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "13.2. Effect of Termination",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "Upon termination of this Agreement, any provisions that by their nature should survive termination shall remain in full force and effect. This includes, without limitation, ownership or intellectual property provisions, warranty disclaimers, and limitations of liability. Termination of your access to and use of the Services shall not relieve you of any obligations arising or accruing prior to termination or limit any liability that you otherwise may have to the Company or any third party. You understand that any termination of your access to and use of the Services may involve deletion of your User Content associated with your account from our databases.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  h0 = () =>
    i.jsxs("div", {
      className: "terms-section",
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "14. No Warranty",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              'The Services are provided on an "as-is" and "as-available" basis. Use of the Services is at your own risk. To the maximum extent permitted by applicable law, the Services are provided without warranties of any kind, whether express, implied, statutory, or otherwise, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, title, quiet enjoyment, accuracy, or non-infringement.',
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "Without limiting the foregoing, the Company and its licensors do not warrant that any content provided in the Services is accurate, reliable, complete, or correct; that the Services will meet your requirements; that the Services will be available at any particular time or location, uninterrupted, error-free, or secure; that any defects or errors will be corrected; that the Services are free of viruses or other harmful components; or that the Services or items obtained through the Services will otherwise meet your requirements or expectations. To the fullest extent provided by law, the Company and its affiliates will not be liable for any loss or damage to your computer system, mobile device, data, or other proprietary material that may result from your use of the Services or items obtained through the Services or your downloading of any material posted on the Services. We do not warrant, endorse, guarantee, or assume responsibility for any product or services advertised or offered by a third party through the Services or third-party links, and we will not be a party to or in any way monitor any transaction between you and any third-party providers of products or services or any other user.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "The Services would not be provided without these limitations. No advice or information, whether oral or written, obtained by you from us through the Services will create any warranty, representation, or guarantee not expressly stated in this agreement. Some jurisdictions do not allow the exclusion of implied warranties, so the above exclusion may not apply to you. If applicable law requires any warranties with respect to the services, all such warranties are limited in duration to ninety (90) days from the date of first use.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  p0 = () =>
    i.jsxs("div", {
      className: "terms-section",
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "15. Limitation of Liability",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "To the fullest extent allowed by applicable law, in no event shall the Company or its affiliates, or their respective licensors, service providers, employees, agents, officers, or directors be liable to you or any third party for any damages of any kind, under any legal theory, arising out of or in connection with your use or inability to use the Services, any third-party link, or any content on the Services or such third-party link, including, without limitation, any loss of use, revenue, or profit, loss of business or anticipated savings, loss of data, loss of goodwill, or diminution in value, or for any consequential, incidental, indirect, exemplary, special, or punitive damages whether arising out of breach of contract, tort (including negligence), or otherwise, regardless of whether such damage was foreseeable and whether or not the Company has been advised of the possibility of such damages. Your sole remedy for dissatisfaction with the services is to stop using the services.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "Some jurisdictions do not allow the exclusion or limitation of certain damages, so the above limitation and exclusions may not apply to you.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  m0 = () =>
    i.jsxs("div", {
      className: "terms-section",
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "16. Indemnification",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: `You agree to indemnify, defend, and hold harmless the Company and its affiliates and their respective officers, directors, employees, agents, affiliates, successors, and permitted assigns (collectively, "Indemnified Party") from and against any and all loss, claims, actions, suits, complaints, damages, liabilities, penalties, interest, judgments, settlements, deficiencies, disbursements, awards, fines, costs, fees, or expenses of whatever kind, including reasonable attorneys' fees, fees and other costs of enforcing any right to indemnification under this Agreement, and the cost of pursuing any insurance providers, arising out of or relating to your breach of this Agreement or your use or misuse of the Services including, but not limited to, your User Content or any actions taken by a third party using your account. The Company reserves the right, at your expense, to assume the exclusive defense and control of any matter for which you are required to indemnify us, and you agree to assist and cooperate with our defense or settlement of these claims.`,
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  y0 = () =>
    i.jsxs("div", {
      className: "terms-section",
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "17. Disputes",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "17.1. Governing Law",
          }),
        }),
        i.jsx("p", {
          children: i.jsxs("span", {
            style: { fontWeight: "400" },
            children: [
              "All matters relating to this Agreement, and all matters arising out of or relating to this Agreement, whether sounding in contract, tort, or statute are governed by, and construed in accordance with, the laws of ",
              i.jsx("span", {
                style: { fontWeight: "400" },
                children: "Singapore",
              }),
              ", without giving effect to any conflict of law principles. The United Nations Convention on Contracts for the International Sale of Goods (CISG) is expressly disclaimed by the parties with respect to this Agreement and the transactions contemplated hereby.",
            ],
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "17.2. Dispute Resolution",
          }),
        }),
        i.jsx("p", {
          children: i.jsxs("span", {
            style: { fontWeight: "400" },
            children: [
              "Any dispute, controversy or claim arising out of or relating to this contract, including the formation, interpretation, breach or termination thereof, including whether the claims asserted are arbitrable, will be referred to and finally determined by arbitration in accordance with the JAMS International Arbitration Rules, including the Expedited Procedures under those rules. The tribunal will consist of a sole arbitrator. The seat of the arbitration will be ",
              i.jsx("span", {
                style: { fontWeight: "400" },
                children: "Singapore",
              }),
              ", but the arbitration will be conducted remotely to the extent permitted by the applicable rules. The language to be used in the arbitral proceedings will be English. Judgment upon the award rendered by the arbitrator may be entered by any court having jurisdiction thereof. The arbitrator may not award any incidental, indirect consequential damages, including damages for lost profits. The arbitrator is not empowered to award punitive or exemplary damages, except where permitted by statute, and the parties waive any right to recover any such damages.",
            ],
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "In any arbitration arising out of or related to this Agreement, the arbitrator shall award to the prevailing party, if any, the reasonable costs for legal representation incurred by the prevailing party in connection with the arbitration. If the arbitrator determines a party to be the prevailing party under the circumstances where the prevailing party won on some but not all of its claims and counterclaims, the arbitrators may award the prevailing party an appropriate percentage of the reasonable costs for legal representation incurred by the prevailing party in connection with the arbitration.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "The parties shall maintain the confidential nature of the arbitration proceeding and any award, including any hearings, except as may be necessary to prepare for or conduct the arbitration hearing on the merits, or except as may be necessary in connection with a court application for a preliminary remedy, a judicial challenge to an award or its enforcement, or unless otherwise required by law or judicial decision.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "In any arbitration arising out of or related to this Agreement, requests for documents:",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "Shall be limited to documents which are directly relevant to significant issues in the case or to the case's outcome;",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "Shall be restricted in terms of time frame, subject matter, and persons or entities to which the requests pertain; and",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              'Shall not include broad phraseology such as "all documents directly or indirectly related to."',
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "In any arbitration arising out of or related to this Agreement:",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "There shall be production of electronic documents only from sources used in the ordinary course of business. Absent a showing of compelling need, no such documents are required to be produced from backup servers, or other media. Absent a showing of compelling need, the production of electronic documents shall normally be made on the basis of generally available technology in a searchable format which is usable by the party receiving the e-documents and convenient and economical for the producing party. Absent a showing of compelling need, the parties need not produce metadata, with the exception of header fields for email correspondence.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "The description of custodians from whom electronic documents may be collected shall be narrowly tailored to include only those individuals whose electronic documents may reasonably be expected to contain evidence that is material to the dispute.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "Where the costs and burdens of discovery are disproportionate to the nature of the dispute or to the amount in controversy, or to the relevance of the materials requested, the arbitrator will either deny such requests or order disclosure on condition that the requesting party advance the reasonable cost of production to the other side, subject to the allocation of costs in the final award.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "In any arbitration arising out of or related to this Agreement, there shall be no interrogatories or requests to admit.",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "You understand and agree that by entering into these terms, you are waiving the right to trial by jury or to participate in a class action.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "17.3. Limitation to Time to File Claims",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "Any cause of action or claim you may have arising out of or relating to this agreement or the services must be commenced within one (1) year after the cause of action arose; otherwise, such cause of action or claim is permanently waived and barred.",
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  g0 = () =>
    i.jsxs("div", {
      className: "terms-section",
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "18. Miscellaneous",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "18.1. Waiver",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "Except as otherwise set forth in this Agreement, no failure of the Company to exercise, or delay by the Company in exercising, any right, remedy, power, or privilege arising from this Agreement shall operate or be construed as a waiver thereof, nor shall any single or partial exercise of any right, remedy, power, or privilege hereunder preclude any other or further exercise thereof or the exercise of any other right, remedy, power, or privilege.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "18.2. Severability",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "If any term or provision of this Agreement is found by a court of competent jurisdiction to be invalid, illegal, or unenforceable, such invalidity, illegality, or unenforceability shall not affect any other term or provision of this Agreement or invalidate or render unenforceable such term or provision in any other jurisdiction.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "18.3. Entire Agreement",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "This Agreement, together with all documents referenced herein, constitutes the entire agreement between you and the Company with respect to the subject matter contained herein. This Agreement supersedes all prior and contemporaneous understandings, agreements, representations, and warranties, both written and oral, with respect to the subject matter hereof.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsxs("h6", {
          children: [
            i.jsx("b", { children: "18.4. Headings" }),
            i.jsx("span", { style: { fontWeight: "400" }, children: " " }),
          ],
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "Headings and titles of sections, clauses, and parts in this Agreement are for convenience only. Such headings and titles shall not affect the meaning of any provisions of the Agreement.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "18.5. No Agency, Partnership, or Joint Venture",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "No agency, partnership, or joint venture has been created between you and the Company as a result of this Agreement. You do not have any authority of any kind to bind the Company in any respect whatsoever.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "18.6. Assignment",
          }),
        }),
        i.jsx("p", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children:
              "You shall not assign or delegate any of your rights or obligations under this Agreement without the prior written consent of the Company. Any purported assignment or delegation in violation of this Section shall be deemed null and void. No assignment or delegation shall relieve you of any of your obligations hereunder. The Company may freely assign or delegate its rights and obligations under this Agreement at any time. Subject to the limits on assignment stated above, this Agreement will inure to the benefit of, be binding on, and be enforceable against each of the parties hereto and their respective successors and assigns.",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("h6", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "18.7. Export Laws",
          }),
        }),
        i.jsx("p", {
          children: i.jsxs("span", {
            style: { fontWeight: "400" },
            children: [
              "The Services may be subject to ",
              i.jsx("span", {
                style: { fontWeight: "400" },
                children: "Singapore",
              }),
              " export control laws and regulations. You agree to abide by these laws and their regulations and not to transfer, by electronic transmission or otherwise, any materials from the Services to either a foreign national or a foreign destination in violation of such laws or regulations.",
            ],
          }),
        }),
        i.jsx("p", { children: " " }),
      ],
    }),
  v0 = () =>
    i.jsxs("div", {
      className: "terms-section",
      children: [
        i.jsx("h4", {
          children: i.jsx("span", {
            style: { fontWeight: "400" },
            children: "19. Contact Information",
          }),
        }),
        i.jsx("p", { children: " " }),
        i.jsx("p", {
          children: i.jsxs("span", {
            style: { fontWeight: "400" },
            children: [
              "All feedback, comments, requests for technical support, and other communications relating to the Services should be directed to ",
              i.jsx("span", {
                style: { textDecoration: "underline" },
                children: i.jsx("span", {
                  style: { color: "#1155cc", textDecoration: "underline" },
                  children: i.jsx("a", {
                    style: { color: "#1155cc", textDecoration: "underline" },
                    href: "mailto:support@pictor.network",
                    target: "_blank",
                    rel: "noopener",
                    children: i.jsx("span", {
                      style: { fontWeight: "400" },
                      children: "support@pictor.network",
                    }),
                  }),
                }),
              }),
              ".",
            ],
          }),
        }),
      ],
    }),
  x0 = () =>
    i.jsxs("div", {
      className: "App",
      children: [
        i.jsx(mc, {}),
        i.jsx(xc, {}),
        i.jsxs("div", {
          className: "page-banner-area bg-1",
          style: {
            backgroundImage:
              "url(/wp-content/themes/nata/assets/img/page-banner-bg.jpg)",
          },
          children: [
            i.jsx("div", {
              className: "container",
              children: i.jsxs("div", {
                className: "page-banner-content",
                children: [
                  i.jsxs("ul", {
                    children: [
                      i.jsx("li", {
                        children: i.jsx("a", {
                          href: "https://pictor.network/",
                          children: "Home",
                        }),
                      }),
                      i.jsx("li", {
                        children: i.jsx("span", {
                          children: "Terms Of Service",
                        }),
                      }),
                    ],
                  }),
                  i.jsx("h2", { children: "Terms Of Service" }),
                  i.jsx("img", { src: gp, className: "star", alt: "Star" }),
                ],
              }),
            }),
            i.jsx("img", {
              src: vp,
              className: "shape shape-1",
              alt: "Shape1",
            }),
            i.jsx("img", {
              src: xp,
              className: "shape shape-2",
              alt: "Shape2",
            }),
          ],
        }),
        i.jsx("div", {
          className: "page-main-content-custom",
          children: i.jsx("div", {
            className: "page-area",
            children: i.jsx("div", {
              className: "container",
              children: i.jsx("div", {
                id: "post-3995",
                className: "post-3995 page type-page status-publish hentry",
                children: i.jsx("div", {
                  className: "entry-content",
                  children: i.jsx("div", {
                    "data-elementor-type": "wp-page",
                    "data-elementor-id": "3995",
                    className: "elementor elementor-3995",
                    "data-elementor-post-type": "page",
                    children: i.jsx("div", {
                      className:
                        "elementor-element elementor-element-17c9c5 e-flex e-con-boxed e-con e-parent e-lazyloaded",
                      "data-id": "17c9c5",
                      "data-element_type": "container",
                      children: i.jsx("div", {
                        className: "e-con-inner",
                        children: i.jsx("div", {
                          className:
                            "elementor-element elementor-element-78ed03b4 elementor-widget elementor-widget-text-editor",
                          "data-id": "78ed03b4",
                          "data-element_type": "widget",
                          "data-widget_type": "text-editor.default",
                          children: i.jsxs("div", {
                            className: "elementor-widget-container",
                            children: [
                              i.jsx("p", {
                                style: { textAlign: "center" },
                                children: i.jsx("i", {
                                  children: i.jsx("span", {
                                    style: { fontWeight: 400 },
                                    children: "Last updated: February 10, 2025",
                                  }),
                                }),
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx("p", {
                                children: i.jsxs("span", {
                                  style: { fontWeight: 400 },
                                  children: [
                                    "This Terms of Service Agreement (the “",
                                    i.jsx("b", { children: "Agreement" }),
                                    "”) is made and entered into by and between you and Pictor Network, a ",
                                    i.jsx("span", {
                                      style: { fontWeight: 400 },
                                      children: "Singaporean",
                                    }),
                                    " corporation (the “",
                                    i.jsx("b", { children: "Company" }),
                                    "”, “",
                                    i.jsx("b", { children: "us" }),
                                    "”, “",
                                    i.jsx("b", { children: "we" }),
                                    "”, or “",
                                    i.jsx("b", { children: "our" }),
                                    "”). This Agreement sets forth the terms and conditions that govern your use of and access to the products, materials, and services provided through or on the pictor.network website (the “",
                                    i.jsx("b", { children: "Website" }),
                                    "”), including any Company-provided computer or mobile software or application (collectively, the “",
                                    i.jsx("b", { children: "Services" }),
                                    "”).",
                                  ],
                                }),
                              }),
                              i.jsx("p", { children: " " }),
                              i.jsx(e0, {}),
                              i.jsx(t0, {}),
                              i.jsx(n0, {}),
                              i.jsx(a0, {}),
                              i.jsx(i0, {}),
                              i.jsx(l0, {}),
                              i.jsx(s0, {}),
                              i.jsx(r0, {}),
                              i.jsx(o0, {}),
                              i.jsx(c0, {}),
                              i.jsx(u0, {}),
                              i.jsx(d0, {}),
                              i.jsx(f0, {}),
                              i.jsx(h0, {}),
                              i.jsx(p0, {}),
                              i.jsx(m0, {}),
                              i.jsx(y0, {}),
                              i.jsx(g0, {}),
                              i.jsx(v0, {}),
                            ],
                          }),
                        }),
                      }),
                    }),
                  }),
                }),
              }),
            }),
          }),
        }),
        i.jsx(yc, {}),
      ],
    });
function b0() {
  return i.jsx(pv, {
    children: i.jsxs(Xg, {
      children: [
        i.jsx(us, { path: "/", element: i.jsx(_b, {}) }),
        i.jsx(us, { path: "/privacy-policy", element: i.jsx($b, {}) }),
        i.jsx(us, { path: "/terms", element: i.jsx(x0, {}) }),
      ],
    }),
  });
}
_y.createRoot(document.getElementById("root")).render(
  i.jsx(k.StrictMode, { children: i.jsx(b0, {}) })
);
