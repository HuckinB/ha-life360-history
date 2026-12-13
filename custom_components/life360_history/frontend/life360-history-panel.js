var S1 = Object.defineProperty;
var T1 = (u, d, m) => d in u ? S1(u, d, { enumerable: !0, configurable: !0, writable: !0, value: m }) : u[d] = m;
var lc = (u, d, m) => T1(u, typeof d != "symbol" ? d + "" : d, m);
function xd(u) {
  return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u;
}
var Zh = { exports: {} }, ds = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jg;
function w1() {
  if (Jg) return ds;
  Jg = 1;
  var u = Symbol.for("react.transitional.element"), d = Symbol.for("react.fragment");
  function m(p, _, S) {
    var E = null;
    if (S !== void 0 && (E = "" + S), _.key !== void 0 && (E = "" + _.key), "key" in _) {
      S = {};
      for (var j in _)
        j !== "key" && (S[j] = _[j]);
    } else S = _;
    return _ = S.ref, {
      $$typeof: u,
      type: p,
      key: E,
      ref: _ !== void 0 ? _ : null,
      props: S
    };
  }
  return ds.Fragment = d, ds.jsx = m, ds.jsxs = m, ds;
}
var Fg;
function z1() {
  return Fg || (Fg = 1, Zh.exports = w1()), Zh.exports;
}
var x = z1(), Ph = { exports: {} }, ms = {}, qh = { exports: {} }, Yh = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wg;
function E1() {
  return Wg || (Wg = 1, (function(u) {
    function d(W, pt) {
      var J = W.length;
      W.push(pt);
      t: for (; 0 < J; ) {
        var Ft = J - 1 >>> 1, lt = W[Ft];
        if (0 < _(lt, pt))
          W[Ft] = pt, W[J] = lt, J = Ft;
        else break t;
      }
    }
    function m(W) {
      return W.length === 0 ? null : W[0];
    }
    function p(W) {
      if (W.length === 0) return null;
      var pt = W[0], J = W.pop();
      if (J !== pt) {
        W[0] = J;
        t: for (var Ft = 0, lt = W.length, Lt = lt >>> 1; Ft < Lt; ) {
          var Yt = 2 * (Ft + 1) - 1, re = W[Yt], w = Yt + 1, H = W[w];
          if (0 > _(re, J))
            w < lt && 0 > _(H, re) ? (W[Ft] = H, W[w] = J, Ft = w) : (W[Ft] = re, W[Yt] = J, Ft = Yt);
          else if (w < lt && 0 > _(H, J))
            W[Ft] = H, W[w] = J, Ft = w;
          else break t;
        }
      }
      return pt;
    }
    function _(W, pt) {
      var J = W.sortIndex - pt.sortIndex;
      return J !== 0 ? J : W.id - pt.id;
    }
    if (u.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var S = performance;
      u.unstable_now = function() {
        return S.now();
      };
    } else {
      var E = Date, j = E.now();
      u.unstable_now = function() {
        return E.now() - j;
      };
    }
    var k = [], G = [], U = 1, T = null, Z = 3, tt = !1, xt = !1, V = !1, P = !1, ot = typeof setTimeout == "function" ? setTimeout : null, et = typeof clearTimeout == "function" ? clearTimeout : null, st = typeof setImmediate < "u" ? setImmediate : null;
    function zt(W) {
      for (var pt = m(G); pt !== null; ) {
        if (pt.callback === null) p(G);
        else if (pt.startTime <= W)
          p(G), pt.sortIndex = pt.expirationTime, d(k, pt);
        else break;
        pt = m(G);
      }
    }
    function vt(W) {
      if (V = !1, zt(W), !xt)
        if (m(k) !== null)
          xt = !0, Q || (Q = !0, Dt());
        else {
          var pt = m(G);
          pt !== null && oe(vt, pt.startTime - W);
        }
    }
    var Q = !1, K = -1, nt = 5, Et = -1;
    function Jt() {
      return P ? !0 : !(u.unstable_now() - Et < nt);
    }
    function yt() {
      if (P = !1, Q) {
        var W = u.unstable_now();
        Et = W;
        var pt = !0;
        try {
          t: {
            xt = !1, V && (V = !1, et(K), K = -1), tt = !0;
            var J = Z;
            try {
              e: {
                for (zt(W), T = m(k); T !== null && !(T.expirationTime > W && Jt()); ) {
                  var Ft = T.callback;
                  if (typeof Ft == "function") {
                    T.callback = null, Z = T.priorityLevel;
                    var lt = Ft(
                      T.expirationTime <= W
                    );
                    if (W = u.unstable_now(), typeof lt == "function") {
                      T.callback = lt, zt(W), pt = !0;
                      break e;
                    }
                    T === m(k) && p(k), zt(W);
                  } else p(k);
                  T = m(k);
                }
                if (T !== null) pt = !0;
                else {
                  var Lt = m(G);
                  Lt !== null && oe(
                    vt,
                    Lt.startTime - W
                  ), pt = !1;
                }
              }
              break t;
            } finally {
              T = null, Z = J, tt = !1;
            }
            pt = void 0;
          }
        } finally {
          pt ? Dt() : Q = !1;
        }
      }
    }
    var Dt;
    if (typeof st == "function")
      Dt = function() {
        st(yt);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), te = ge.port2;
      ge.port1.onmessage = yt, Dt = function() {
        te.postMessage(null);
      };
    } else
      Dt = function() {
        ot(yt, 0);
      };
    function oe(W, pt) {
      K = ot(function() {
        W(u.unstable_now());
      }, pt);
    }
    u.unstable_IdlePriority = 5, u.unstable_ImmediatePriority = 1, u.unstable_LowPriority = 4, u.unstable_NormalPriority = 3, u.unstable_Profiling = null, u.unstable_UserBlockingPriority = 2, u.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, u.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : nt = 0 < W ? Math.floor(1e3 / W) : 5;
    }, u.unstable_getCurrentPriorityLevel = function() {
      return Z;
    }, u.unstable_next = function(W) {
      switch (Z) {
        case 1:
        case 2:
        case 3:
          var pt = 3;
          break;
        default:
          pt = Z;
      }
      var J = Z;
      Z = pt;
      try {
        return W();
      } finally {
        Z = J;
      }
    }, u.unstable_requestPaint = function() {
      P = !0;
    }, u.unstable_runWithPriority = function(W, pt) {
      switch (W) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          W = 3;
      }
      var J = Z;
      Z = W;
      try {
        return pt();
      } finally {
        Z = J;
      }
    }, u.unstable_scheduleCallback = function(W, pt, J) {
      var Ft = u.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? Ft + J : Ft) : J = Ft, W) {
        case 1:
          var lt = -1;
          break;
        case 2:
          lt = 250;
          break;
        case 5:
          lt = 1073741823;
          break;
        case 4:
          lt = 1e4;
          break;
        default:
          lt = 5e3;
      }
      return lt = J + lt, W = {
        id: U++,
        callback: pt,
        priorityLevel: W,
        startTime: J,
        expirationTime: lt,
        sortIndex: -1
      }, J > Ft ? (W.sortIndex = J, d(G, W), m(k) === null && W === m(G) && (V ? (et(K), K = -1) : V = !0, oe(vt, J - Ft))) : (W.sortIndex = lt, d(k, W), xt || tt || (xt = !0, Q || (Q = !0, Dt()))), W;
    }, u.unstable_shouldYield = Jt, u.unstable_wrapCallback = function(W) {
      var pt = Z;
      return function() {
        var J = Z;
        Z = pt;
        try {
          return W.apply(this, arguments);
        } finally {
          Z = J;
        }
      };
    };
  })(Yh)), Yh;
}
var $g;
function A1() {
  return $g || ($g = 1, qh.exports = E1()), qh.exports;
}
var Gh = { exports: {} }, Nt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tv;
function O1() {
  if (tv) return Nt;
  tv = 1;
  var u = Symbol.for("react.transitional.element"), d = Symbol.for("react.portal"), m = Symbol.for("react.fragment"), p = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), E = Symbol.for("react.context"), j = Symbol.for("react.forward_ref"), k = Symbol.for("react.suspense"), G = Symbol.for("react.memo"), U = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), Z = Symbol.for("react.view_transition"), tt = Symbol.iterator;
  function xt(w) {
    return w === null || typeof w != "object" ? null : (w = tt && w[tt] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var V = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, P = Object.assign, ot = {};
  function et(w, H, $) {
    this.props = w, this.context = H, this.refs = ot, this.updater = $ || V;
  }
  et.prototype.isReactComponent = {}, et.prototype.setState = function(w, H) {
    if (typeof w != "object" && typeof w != "function" && w != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, w, H, "setState");
  }, et.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function st() {
  }
  st.prototype = et.prototype;
  function zt(w, H, $) {
    this.props = w, this.context = H, this.refs = ot, this.updater = $ || V;
  }
  var vt = zt.prototype = new st();
  vt.constructor = zt, P(vt, et.prototype), vt.isPureReactComponent = !0;
  var Q = Array.isArray;
  function K() {
  }
  var nt = { H: null, A: null, T: null, S: null }, Et = Object.prototype.hasOwnProperty;
  function Jt(w, H, $) {
    var ut = $.ref;
    return {
      $$typeof: u,
      type: w,
      key: H,
      ref: ut !== void 0 ? ut : null,
      props: $
    };
  }
  function yt(w, H) {
    return Jt(w.type, H, w.props);
  }
  function Dt(w) {
    return typeof w == "object" && w !== null && w.$$typeof === u;
  }
  function ge(w) {
    var H = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function($) {
      return H[$];
    });
  }
  var te = /\/+/g;
  function oe(w, H) {
    return typeof w == "object" && w !== null && w.key != null ? ge("" + w.key) : H.toString(36);
  }
  function W(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (typeof w.status == "string" ? w.then(K, K) : (w.status = "pending", w.then(
          function(H) {
            w.status === "pending" && (w.status = "fulfilled", w.value = H);
          },
          function(H) {
            w.status === "pending" && (w.status = "rejected", w.reason = H);
          }
        )), w.status) {
          case "fulfilled":
            return w.value;
          case "rejected":
            throw w.reason;
        }
    }
    throw w;
  }
  function pt(w, H, $, ut, Ot) {
    var Ut = typeof w;
    (Ut === "undefined" || Ut === "boolean") && (w = null);
    var kt = !1;
    if (w === null) kt = !0;
    else
      switch (Ut) {
        case "bigint":
        case "string":
        case "number":
          kt = !0;
          break;
        case "object":
          switch (w.$$typeof) {
            case u:
            case d:
              kt = !0;
              break;
            case U:
              return kt = w._init, pt(
                kt(w._payload),
                H,
                $,
                ut,
                Ot
              );
          }
      }
    if (kt)
      return Ot = Ot(w), kt = ut === "" ? "." + oe(w, 0) : ut, Q(Ot) ? ($ = "", kt != null && ($ = kt.replace(te, "$&/") + "/"), pt(Ot, H, $, "", function(en) {
        return en;
      })) : Ot != null && (Dt(Ot) && (Ot = yt(
        Ot,
        $ + (Ot.key == null || w && w.key === Ot.key ? "" : ("" + Ot.key).replace(
          te,
          "$&/"
        ) + "/") + kt
      )), H.push(Ot)), 1;
    kt = 0;
    var ft = ut === "" ? "." : ut + ":";
    if (Q(w))
      for (var St = 0; St < w.length; St++)
        ut = w[St], Ut = ft + oe(ut, St), kt += pt(
          ut,
          H,
          $,
          Ut,
          Ot
        );
    else if (St = xt(w), typeof St == "function")
      for (w = St.call(w), St = 0; !(ut = w.next()).done; )
        ut = ut.value, Ut = ft + oe(ut, St++), kt += pt(
          ut,
          H,
          $,
          Ut,
          Ot
        );
    else if (Ut === "object") {
      if (typeof w.then == "function")
        return pt(
          W(w),
          H,
          $,
          ut,
          Ot
        );
      throw H = String(w), Error(
        "Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return kt;
  }
  function J(w, H, $) {
    if (w == null) return w;
    var ut = [], Ot = 0;
    return pt(w, ut, "", "", function(Ut) {
      return H.call($, Ut, Ot++);
    }), ut;
  }
  function Ft(w) {
    if (w._status === -1) {
      var H = w._result, $ = H();
      $.then(
        function(ut) {
          (w._status === 0 || w._status === -1) && (w._status = 1, w._result = ut, $.status === void 0 && ($.status = "fulfilled", $.value = ut));
        },
        function(ut) {
          (w._status === 0 || w._status === -1) && (w._status = 2, w._result = ut, $.status === void 0 && ($.status = "rejected", $.reason = ut));
        }
      ), w._status === -1 && (w._status = 0, w._result = $);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var lt = typeof reportError == "function" ? reportError : function(w) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var H = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof w == "object" && w !== null && typeof w.message == "string" ? String(w.message) : String(w),
        error: w
      });
      if (!window.dispatchEvent(H)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", w);
      return;
    }
    console.error(w);
  };
  function Lt(w) {
    var H = nt.T, $ = {};
    $.types = H !== null ? H.types : null, nt.T = $;
    try {
      var ut = w(), Ot = nt.S;
      Ot !== null && Ot($, ut), typeof ut == "object" && ut !== null && typeof ut.then == "function" && ut.then(K, lt);
    } catch (Ut) {
      lt(Ut);
    } finally {
      H !== null && $.types !== null && (H.types = $.types), nt.T = H;
    }
  }
  function Yt(w) {
    var H = nt.T;
    if (H !== null) {
      var $ = H.types;
      $ === null ? H.types = [w] : $.indexOf(w) === -1 && $.push(w);
    } else Lt(Yt.bind(null, w));
  }
  var re = {
    map: J,
    forEach: function(w, H, $) {
      J(
        w,
        function() {
          H.apply(this, arguments);
        },
        $
      );
    },
    count: function(w) {
      var H = 0;
      return J(w, function() {
        H++;
      }), H;
    },
    toArray: function(w) {
      return J(w, function(H) {
        return H;
      }) || [];
    },
    only: function(w) {
      if (!Dt(w))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return w;
    }
  };
  return Nt.Activity = T, Nt.Children = re, Nt.Component = et, Nt.Fragment = m, Nt.Profiler = _, Nt.PureComponent = zt, Nt.StrictMode = p, Nt.Suspense = k, Nt.ViewTransition = Z, Nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = nt, Nt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(w) {
      return nt.H.useMemoCache(w);
    }
  }, Nt.addTransitionType = Yt, Nt.cache = function(w) {
    return function() {
      return w.apply(null, arguments);
    };
  }, Nt.cacheSignal = function() {
    return null;
  }, Nt.cloneElement = function(w, H, $) {
    if (w == null)
      throw Error(
        "The argument must be a React element, but you passed " + w + "."
      );
    var ut = P({}, w.props), Ot = w.key;
    if (H != null)
      for (Ut in H.key !== void 0 && (Ot = "" + H.key), H)
        !Et.call(H, Ut) || Ut === "key" || Ut === "__self" || Ut === "__source" || Ut === "ref" && H.ref === void 0 || (ut[Ut] = H[Ut]);
    var Ut = arguments.length - 2;
    if (Ut === 1) ut.children = $;
    else if (1 < Ut) {
      for (var kt = Array(Ut), ft = 0; ft < Ut; ft++)
        kt[ft] = arguments[ft + 2];
      ut.children = kt;
    }
    return Jt(w.type, Ot, ut);
  }, Nt.createContext = function(w) {
    return w = {
      $$typeof: E,
      _currentValue: w,
      _currentValue2: w,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, w.Provider = w, w.Consumer = {
      $$typeof: S,
      _context: w
    }, w;
  }, Nt.createElement = function(w, H, $) {
    var ut, Ot = {}, Ut = null;
    if (H != null)
      for (ut in H.key !== void 0 && (Ut = "" + H.key), H)
        Et.call(H, ut) && ut !== "key" && ut !== "__self" && ut !== "__source" && (Ot[ut] = H[ut]);
    var kt = arguments.length - 2;
    if (kt === 1) Ot.children = $;
    else if (1 < kt) {
      for (var ft = Array(kt), St = 0; St < kt; St++)
        ft[St] = arguments[St + 2];
      Ot.children = ft;
    }
    if (w && w.defaultProps)
      for (ut in kt = w.defaultProps, kt)
        Ot[ut] === void 0 && (Ot[ut] = kt[ut]);
    return Jt(w, Ut, Ot);
  }, Nt.createRef = function() {
    return { current: null };
  }, Nt.forwardRef = function(w) {
    return { $$typeof: j, render: w };
  }, Nt.isValidElement = Dt, Nt.lazy = function(w) {
    return {
      $$typeof: U,
      _payload: { _status: -1, _result: w },
      _init: Ft
    };
  }, Nt.memo = function(w, H) {
    return {
      $$typeof: G,
      type: w,
      compare: H === void 0 ? null : H
    };
  }, Nt.startTransition = Lt, Nt.unstable_useCacheRefresh = function() {
    return nt.H.useCacheRefresh();
  }, Nt.use = function(w) {
    return nt.H.use(w);
  }, Nt.useActionState = function(w, H, $) {
    return nt.H.useActionState(w, H, $);
  }, Nt.useCallback = function(w, H) {
    return nt.H.useCallback(w, H);
  }, Nt.useContext = function(w) {
    return nt.H.useContext(w);
  }, Nt.useDebugValue = function() {
  }, Nt.useDeferredValue = function(w, H) {
    return nt.H.useDeferredValue(w, H);
  }, Nt.useEffect = function(w, H) {
    return nt.H.useEffect(w, H);
  }, Nt.useEffectEvent = function(w) {
    return nt.H.useEffectEvent(w);
  }, Nt.useId = function() {
    return nt.H.useId();
  }, Nt.useImperativeHandle = function(w, H, $) {
    return nt.H.useImperativeHandle(w, H, $);
  }, Nt.useInsertionEffect = function(w, H) {
    return nt.H.useInsertionEffect(w, H);
  }, Nt.useLayoutEffect = function(w, H) {
    return nt.H.useLayoutEffect(w, H);
  }, Nt.useMemo = function(w, H) {
    return nt.H.useMemo(w, H);
  }, Nt.useOptimistic = function(w, H) {
    return nt.H.useOptimistic(w, H);
  }, Nt.useReducer = function(w, H, $) {
    return nt.H.useReducer(w, H, $);
  }, Nt.useRef = function(w) {
    return nt.H.useRef(w);
  }, Nt.useState = function(w) {
    return nt.H.useState(w);
  }, Nt.useSyncExternalStore = function(w, H, $) {
    return nt.H.useSyncExternalStore(
      w,
      H,
      $
    );
  }, Nt.useTransition = function() {
    return nt.H.useTransition();
  }, Nt.version = "19.3.1", Nt;
}
var ev;
function Sd() {
  return ev || (ev = 1, Gh.exports = O1()), Gh.exports;
}
var Vh = { exports: {} }, Ke = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var nv;
function M1() {
  if (nv) return Ke;
  nv = 1;
  var u = Sd();
  function d(U) {
    var T = "https://react.dev/errors/" + U;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var Z = 2; Z < arguments.length; Z++)
        T += "&args[]=" + encodeURIComponent(arguments[Z]);
    }
    return "Minified React error #" + U + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function m() {
  }
  var p = {
    d: {
      f: m,
      r: function() {
        throw Error(d(522));
      },
      D: m,
      C: m,
      L: m,
      m,
      X: m,
      S: m,
      M: m
    },
    p: 0,
    findDOMNode: null
  }, _ = Symbol.for("react.portal"), S = Symbol.for("react.recoverable"), E = Symbol.for("react.optimistic_key");
  function j(U, T, Z) {
    var tt = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: tt == null ? null : tt === E ? E : "" + tt,
      children: U,
      containerInfo: T,
      implementation: Z
    };
  }
  var k = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function G(U, T) {
    if (U === "font") return "";
    if (typeof T == "string")
      return T === "use-credentials" ? T : "";
  }
  return Ke.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = p, Ke.browser = function(U) {
    return { $$typeof: S, _reason: U };
  }, Ke.createPortal = function(U, T) {
    var Z = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(d(299));
    return j(U, T, null, Z);
  }, Ke.flushSync = function(U) {
    var T = k.T, Z = p.p;
    try {
      if (k.T = null, p.p = 2, U) return U();
    } finally {
      k.T = T, p.p = Z, p.d.f();
    }
  }, Ke.preconnect = function(U, T) {
    typeof U == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, p.d.C(U, T));
  }, Ke.prefetchDNS = function(U) {
    typeof U == "string" && p.d.D(U);
  }, Ke.preinit = function(U, T) {
    if (typeof U == "string" && T && typeof T.as == "string") {
      var Z = T.as, tt = G(Z, T.crossOrigin), xt = typeof T.integrity == "string" ? T.integrity : void 0, V = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      Z === "style" ? p.d.S(
        U,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: tt,
          integrity: xt,
          fetchPriority: V
        }
      ) : Z === "script" && p.d.X(U, {
        crossOrigin: tt,
        integrity: xt,
        fetchPriority: V,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, Ke.preinitModule = function(U, T) {
    if (typeof U == "string")
      if (typeof T == "object" && T !== null) {
        if (T.as == null || T.as === "script") {
          var Z = G(
            T.as,
            T.crossOrigin
          );
          p.d.M(U, {
            crossOrigin: Z,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
          });
        }
      } else T == null && p.d.M(U);
  }, Ke.preload = function(U, T) {
    if (typeof U == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var Z = T.as, tt = G(Z, T.crossOrigin);
      p.d.L(U, Z, {
        crossOrigin: tt,
        integrity: typeof T.integrity == "string" ? T.integrity : void 0,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0,
        type: typeof T.type == "string" ? T.type : void 0,
        fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0,
        referrerPolicy: typeof T.referrerPolicy == "string" ? T.referrerPolicy : void 0,
        imageSrcSet: typeof T.imageSrcSet == "string" ? T.imageSrcSet : void 0,
        imageSizes: typeof T.imageSizes == "string" ? T.imageSizes : void 0,
        media: typeof T.media == "string" ? T.media : void 0
      });
    }
  }, Ke.preloadModule = function(U, T) {
    if (typeof U == "string")
      if (T) {
        var Z = G(T.as, T.crossOrigin);
        p.d.m(U, {
          as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
          crossOrigin: Z,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
        });
      } else p.d.m(U);
  }, Ke.requestFormReset = function(U) {
    p.d.r(U);
  }, Ke.unstable_batchedUpdates = function(U, T) {
    return U(T);
  }, Ke.useFormState = function(U, T, Z) {
    return k.H.useFormState(U, T, Z);
  }, Ke.useFormStatus = function() {
    return k.H.useHostTransitionStatus();
  }, Ke.version = "19.3.1", Ke;
}
var iv;
function C1() {
  if (iv) return Vh.exports;
  iv = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (d) {
        console.error(d);
      }
  }
  return u(), Vh.exports = M1(), Vh.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var av;
function N1() {
  if (av) return ms;
  av = 1;
  var u = A1(), d = Sd(), m = C1();
  function p(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var i = 2; i < arguments.length; i++)
        e += "&args[]=" + encodeURIComponent(arguments[i]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function _(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function S(t) {
    for (var e = t, i = e; i && !i.alternate; )
      e = i, (e.flags & 4098) !== 0 && (t = e.return), i = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function E(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function j(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function k(t) {
    if (S(t) !== t)
      throw Error(p(188));
  }
  function G(t) {
    var e = t.alternate;
    if (!e) {
      if (e = S(t), e === null) throw Error(p(188));
      return e !== t ? null : t;
    }
    for (var i = t, a = e; ; ) {
      var o = i.return;
      if (o === null) break;
      var r = o.alternate;
      if (r === null) {
        if (a = o.return, a !== null) {
          i = a;
          continue;
        }
        break;
      }
      if (o.child === r.child) {
        for (r = o.child; r; ) {
          if (r === i) return k(o), t;
          if (r === a) return k(o), e;
          r = r.sibling;
        }
        throw Error(p(188));
      }
      if (i.return !== a.return) i = o, a = r;
      else {
        for (var f = !1, g = o.child; g; ) {
          if (g === i) {
            f = !0, i = o, a = r;
            break;
          }
          if (g === a) {
            f = !0, a = o, i = r;
            break;
          }
          g = g.sibling;
        }
        if (!f) {
          for (g = r.child; g; ) {
            if (g === i) {
              f = !0, i = r, a = o;
              break;
            }
            if (g === a) {
              f = !0, a = r, i = o;
              break;
            }
            g = g.sibling;
          }
          if (!f) throw Error(p(189));
        }
      }
      if (i.alternate !== a) throw Error(p(190));
    }
    if (i.tag !== 3) throw Error(p(188));
    return i.stateNode.current === i ? t : e;
  }
  function U(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = U(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function T(t, e, i, a, o, r) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && i(t, a, o, r) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && T(
        t.child,
        e,
        i,
        a,
        o,
        r
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function Z(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function tt(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function xt(t) {
    var e = [null, null], i = Z(t);
    return i === null || V(
      e,
      t,
      i.child,
      { foundSelf: !1 }
    ), e;
  }
  function V(t, e, i, a) {
    for (; i !== null; ) {
      if (i === e) a.foundSelf = !0;
      else if (i.tag === 5 || i.tag === 27 || i.tag === 6) {
        if (a.foundSelf) return t[1] = i, !0;
        t[0] = i;
      } else if ((i.tag !== 22 || i.memoizedState === null) && V(
        t,
        e,
        i.child,
        a
      ))
        return !0;
      i = i.sibling;
    }
    return !1;
  }
  function P(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(p(559));
    }
  }
  var ot = null, et = null;
  function st(t, e, i) {
    return t === i ? !0 : t === e ? (ot = t, !0) : !1;
  }
  function zt(t, e, i) {
    return t === i ? (et = t, !1) : t === e ? (et !== null && (ot = t), !0) : !1;
  }
  function vt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Q(t, e, i) {
    for (var a = 0, o = t; o; o = i(o)) a++;
    o = 0;
    for (var r = e; r; r = i(r)) o++;
    for (; 0 < a - o; ) t = i(t), a--;
    for (; 0 < o - a; ) e = i(e), o--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = i(t), e = i(e);
    }
    return null;
  }
  var K = Object.assign, nt = Symbol.for("react.element"), Et = Symbol.for("react.transitional.element"), Jt = Symbol.for("react.portal"), yt = Symbol.for("react.fragment"), Dt = Symbol.for("react.strict_mode"), ge = Symbol.for("react.profiler"), te = Symbol.for("react.consumer"), oe = Symbol.for("react.context"), W = Symbol.for("react.forward_ref"), pt = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), Ft = Symbol.for("react.memo"), lt = Symbol.for("react.lazy"), Lt = Symbol.for("react.activity"), Yt = Symbol.for("react.legacy_hidden"), re = Symbol.for("react.memo_cache_sentinel"), w = Symbol.for("react.view_transition"), H = Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function ut(t) {
    return t === null || typeof t != "object" ? null : (t = $ && t[$] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Ot = Symbol.for("react.client.reference");
  function Ut(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Ot ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case yt:
        return "Fragment";
      case ge:
        return "Profiler";
      case Dt:
        return "StrictMode";
      case pt:
        return "Suspense";
      case J:
        return "SuspenseList";
      case Lt:
        return "Activity";
      case w:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Jt:
          return "Portal";
        case oe:
          return t.displayName || "Context";
        case te:
          return (t._context.displayName || "Context") + ".Consumer";
        case W:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Ft:
          return e = t.displayName || null, e !== null ? e : Ut(t.type) || "Memo";
        case lt:
          e = t._payload, t = t._init;
          try {
            return Ut(t(e));
          } catch {
          }
      }
    return null;
  }
  var kt = Array.isArray, ft = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, St = m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, en = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Wi = [], Rn = -1;
  function X(t) {
    return { current: t };
  }
  function it(t) {
    0 > Rn || (t.current = Wi[Rn], Wi[Rn] = null, Rn--);
  }
  function dt(t, e) {
    Rn++, Wi[Rn] = t.current, t.current = e;
  }
  var ce = X(null), nn = X(null), Re = X(null), Ci = X(null);
  function Fa(t, e) {
    switch (dt(Re, e), dt(nn, t), dt(ce, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? lg(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = lg(e), t = og(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    it(ce), dt(ce, t);
  }
  function $i() {
    it(ce), it(nn), it(Re);
  }
  function Fo(t) {
    var e = t.memoizedState;
    e !== null && (qo._currentValue = e.memoizedState, dt(Ci, t)), e = ce.current;
    var i = og(e, t.type);
    e !== i && (dt(nn, t), dt(ce, i));
  }
  function ta(t) {
    nn.current === t && (it(ce), it(nn)), Ci.current === t && (it(Ci), qo._currentValue = en);
  }
  var Zl, Wo;
  function ri(t) {
    if (Zl === void 0)
      try {
        throw Error();
      } catch (i) {
        var e = i.stack.trim().match(/\n( *(at )?)/);
        Zl = e && e[1] || "", Wo = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zl + t + Wo;
  }
  var Pl = !1;
  function ql(t, e) {
    if (!t || Pl) return "";
    Pl = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var Y = function() {
                throw Error();
              };
              if (Object.defineProperty(Y.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Y, []);
                } catch (at) {
                  var A = at;
                }
                Reflect.construct(t, [], Y);
              } else {
                try {
                  Y.call();
                } catch (at) {
                  A = at;
                }
                Y = !1;
                try {
                  var D = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Y = !0, new t();
                } finally {
                  Y && (D !== void 0 ? Object.defineProperty(t.prototype, "props", D) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (at) {
                A = at;
              }
              (Y = t()) && typeof Y.catch == "function" && Y.catch(function() {
              });
            }
          } catch (at) {
            if (at && A && typeof at.stack == "string")
              return [at.stack, A.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var o = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      o && o.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var r = a.DetermineComponentFrameRoot(), f = r[0], g = r[1];
      if (f && g) {
        var y = f.split(`
`), M = g.split(`
`);
        for (o = a = 0; a < y.length && !y[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; o < M.length && !M[o].includes(
          "DetermineComponentFrameRoot"
        ); )
          o++;
        if (a === y.length || o === M.length)
          for (a = y.length - 1, o = M.length - 1; 1 <= a && 0 <= o && y[a] !== M[o]; )
            o--;
        for (; 1 <= a && 0 <= o; a--, o--)
          if (y[a] !== M[o]) {
            if (a !== 1 || o !== 1)
              do
                if (a--, o--, 0 > o || y[a] !== M[o]) {
                  var R = `
` + y[a].replace(" at new ", " at ");
                  return t.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", t.displayName)), R;
                }
              while (1 <= a && 0 <= o);
            break;
          }
      }
    } finally {
      Pl = !1, Error.prepareStackTrace = i;
    }
    return (i = t ? t.displayName || t.name : "") ? ri(i) : "";
  }
  function bc(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return ri(t.type);
      case 16:
        return ri("Lazy");
      case 13:
        return t.child !== e && e !== null ? ri("Suspense Fallback") : ri("Suspense");
      case 19:
        return ri("SuspenseList");
      case 0:
      case 15:
        return ql(t.type, !1);
      case 11:
        return ql(t.type.render, !1);
      case 1:
        return ql(t.type, !0);
      case 31:
        return ri("Activity");
      case 30:
        return ri("ViewTransition");
      default:
        return "";
    }
  }
  function $o(t) {
    try {
      var e = "", i = null;
      do
        e += bc(t, i), i = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Wa = Object.prototype.hasOwnProperty, Yl = u.unstable_scheduleCallback, tr = u.unstable_cancelCallback, $a = u.unstable_shouldYield, xc = u.unstable_requestPaint, an = u.unstable_now, zs = u.unstable_getCurrentPriorityLevel, er = u.unstable_ImmediatePriority, nr = u.unstable_UserBlockingPriority, Gl = u.unstable_NormalPriority, Sc = u.unstable_LowPriority, Es = u.unstable_IdlePriority, Tc = u.log, wc = u.unstable_setDisableYieldValue, tl = null, Pe = null;
  function si(t) {
    if (typeof Tc == "function" && wc(t), Pe && typeof Pe.setStrictMode == "function")
      try {
        Pe.setStrictMode(tl, t);
      } catch {
      }
  }
  var ln = Math.clz32 ? Math.clz32 : jn, zc = Math.log, Ec = Math.LN2;
  function jn(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (zc(t) / Ec | 0) | 0;
  }
  var gt = 256, el = 262144, nl = 4194304;
  function ui(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function il(t, e, i) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var o = 0, r = t.suspendedLanes, f = t.pingedLanes;
    t = t.warmLanes;
    var g = a & 134217727;
    return g !== 0 ? (a = g & ~r, a !== 0 ? o = ui(a) : (f &= g, f !== 0 ? o = ui(f) : i || (i = g & ~t, i !== 0 && (o = ui(i))))) : (g = a & ~r, g !== 0 ? o = ui(g) : f !== 0 ? o = ui(f) : i || (i = a & ~t, i !== 0 && (o = ui(i)))), o === 0 ? 0 : e !== 0 && e !== o && (e & r) === 0 && (r = o & -o, i = e & -e, r >= i || r === 32 && (i & 4194048) !== 0) ? e : o;
  }
  function Ni(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function ir(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var i = t.entangledLanes;
    if (i !== 0)
      for (t = t.entanglements, i &= e; 0 < i; ) {
        var a = 31 - ln(i), o = 1 << a;
        e |= t[a], i &= ~o;
      }
    return e;
  }
  function ea(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
        return e + 5e3;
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
  function ar() {
    var t = nl;
    return nl <<= 1, (nl & 62914560) === 0 && (nl = 4194304), t;
  }
  function lr(t) {
    for (var e = [], i = 0; 31 > i; i++) e.push(t);
    return e;
  }
  function al(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Ac(t, e, i, a, o, r) {
    var f = t.pendingLanes;
    t.pendingLanes = i, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= i, t.entangledLanes &= i, t.errorRecoveryDisabledLanes &= i, t.shellSuspendCounter = 0;
    var g = t.entanglements, y = t.expirationTimes, M = t.hiddenUpdates;
    for (i = f & ~i; 0 < i; ) {
      var R = 31 - ln(i), Y = 1 << R;
      g[R] = 0, y[R] = -1;
      var A = M[R];
      if (A !== null)
        for (M[R] = null, R = 0; R < A.length; R++) {
          var D = A[R];
          D !== null && (D.lane &= -536870913);
        }
      i &= ~Y;
    }
    a !== 0 && As(t, a, 0), r !== 0 && o === 0 && t.tag !== 0 && (t.suspendedLanes |= r & ~(f & ~e));
  }
  function As(t, e, i) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - ln(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | i & 261930;
  }
  function or(t, e) {
    var i = t.entangledLanes |= e;
    for (t = t.entanglements; i; ) {
      var a = 31 - ln(i), o = 1 << a;
      o & e | t[a] & e && (t[a] |= e), i &= ~o;
    }
  }
  function Os(t, e) {
    var i = e & -e;
    return i = (i & 42) !== 0 ? 1 : na(i), (i & (t.suspendedLanes | e)) !== 0 ? 0 : i;
  }
  function na(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function rr(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ms() {
    var t = St.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Yg(t.type));
  }
  function Cs(t, e) {
    var i = St.p;
    try {
      return St.p = t, e();
    } finally {
      St.p = i;
    }
  }
  var Kn = Math.random().toString(36).slice(2), Ne = "__reactFiber$" + Kn, je = "__reactProps$" + Kn, Bn = "__reactContainer$" + Kn, sr = "__reactEvents$" + Kn, Ns = "__reactListeners$" + Kn, ll = "__reactHandles$" + Kn, Qt = "__reactResources$" + Kn, ee = "__reactMarker$" + Kn, Li = "__reactLoad$" + Kn;
  function Jn(t) {
    delete t[Ne], delete t[je], delete t[Ns], delete t[ll];
  }
  function dn(t) {
    var e;
    if (e = t[Ne]) return e;
    for (var i = t.parentNode; i; ) {
      if (e = i[Bn] || i[Ne]) {
        if (i = e.alternate, e.child !== null || i !== null && i.child !== null)
          for (t = Tg(t); t !== null; ) {
            if (i = t[Ne]) return i;
            t = Tg(t);
          }
        return e;
      }
      t = i, i = t.parentNode;
    }
    return null;
  }
  function ci(t) {
    if (t = t[Ne] || t[Bn]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Mt(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(p(33));
  }
  function se(t) {
    var e = t[Qt];
    return e || (e = t[Qt] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function be(t) {
    t[ee] = !0;
  }
  function ol(t) {
    t[Li] = void 0;
  }
  var on = /* @__PURE__ */ new Set(), Ls = {};
  function Un(t, e) {
    mn(t, e), mn(t + "Capture", e);
  }
  function mn(t, e) {
    for (Ls[t] = e, t = 0; t < e.length; t++)
      on.add(e[t]);
  }
  var xe = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), fi = {}, ia = {};
  function rl(t) {
    return Wa.call(ia, t) ? !0 : Wa.call(fi, t) ? !1 : xe.test(t) ? ia[t] = !0 : (fi[t] = !0, !1);
  }
  var Gt = !1;
  function aa() {
    var t = Gt;
    return Gt = !1, t;
  }
  function la(t, e, i) {
    if (rl(e))
      if (i === null) t.removeAttribute(e);
      else {
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, i);
      }
  }
  function oa(t, e, i) {
    if (i === null) t.removeAttribute(e);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, i);
    }
  }
  function pn(t, e, i, a) {
    if (a === null) t.removeAttribute(i);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(i);
          return;
      }
      t.setAttributeNS(e, i, a);
    }
  }
  function qe(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Vl(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Xl(t, e, i) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var o = a.get, r = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return o.call(this);
        },
        set: function(f) {
          i = "" + f, r.call(this, f);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return i;
        },
        setValue: function(f) {
          i = "" + f;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Ql(t) {
    if (!t._valueTracker) {
      var e = Vl(t) ? "checked" : "value";
      t._valueTracker = Xl(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Il(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var i = e.getValue(), a = "";
    return t && (a = Vl(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== i ? (e.setValue(t), !0) : !1;
  }
  var Oc = /[\n"\\]/g;
  function Tt(t) {
    return t.replace(
      Oc,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function gn(t, e, i, a, o, r, f, g) {
    t.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"), e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + qe(e)) : t.value !== "" + qe(e) && (t.value = "" + qe(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"), e != null ? f === "number" && t.value == e ? Kl(t, qe(t.value)) : Kl(t, qe(e)) : i != null ? Kl(t, qe(i)) : a != null && t.removeAttribute("value"), o == null && r != null && (t.defaultChecked = !!r), o != null && (t.checked = o && typeof o != "function" && typeof o != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? t.name = "" + qe(g) : t.removeAttribute("name");
  }
  function ne(t, e, i, a, o, r, f, g) {
    if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (t.type = r), e != null || i != null) {
      if (!(r !== "submit" && r !== "reset" || e != null)) {
        Ql(t);
        return;
      }
      i = i != null ? "" + qe(i) : "", e = e != null ? "" + qe(e) : i, g || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? o, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = g ? t.checked : !!a, t.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f), Ql(t);
  }
  function Kl(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function hi(t, e, i, a) {
    if (t = t.options, e) {
      e = {};
      for (var o = 0; o < i.length; o++)
        e["$" + i[o]] = !0;
      for (i = 0; i < t.length; i++)
        o = e.hasOwnProperty("$" + t[i].value), t[i].selected !== o && (t[i].selected = o), o && a && (t[i].defaultSelected = !0);
    } else {
      for (i = "" + qe(i), e = null, o = 0; o < t.length; o++) {
        if (t[o].value === i) {
          t[o].selected = !0, a && (t[o].defaultSelected = !0);
          return;
        }
        e !== null || t[o].disabled || (e = t[o]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Jl(t, e, i) {
    if (e != null && (e = "" + qe(e), e !== t.value && (t.value = e), i == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = i != null ? "" + qe(i) : "";
  }
  function Fl(t, e, i, a) {
    if (e == null) {
      if (a != null) {
        if (i != null) throw Error(p(92));
        if (kt(a)) {
          if (1 < a.length) throw Error(p(93));
          a = a[0];
        }
        i = a;
      }
      i == null && (i = ""), e = i;
    }
    i = qe(e), t.defaultValue = i, a = t.textContent, a === i && a !== "" && a !== null && (t.value = a), Ql(t);
  }
  function vn(t, e) {
    if (e) {
      var i = t.firstChild;
      if (i && i === t.lastChild && i.nodeType === 3) {
        i.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var ur = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ra(t, e, i) {
    var a = e.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, i) : typeof i != "number" || i === 0 || ur.has(e) ? e === "float" ? t.cssFloat = i : t[e] = ("" + i).trim() : t[e] = i + "px";
  }
  function Ee(t, e, i) {
    if (e != null && typeof e != "object")
      throw Error(p(62));
    if (t = t.style, i != null) {
      for (var a in i)
        !i.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Gt = !0);
      for (var o in e)
        a = e[o], e.hasOwnProperty(o) && i[o] !== a && (ra(t, o, a), Gt = !0);
    } else
      for (var r in e)
        e.hasOwnProperty(r) && ra(t, r, e[r]);
  }
  function Fn(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var Ds = /* @__PURE__ */ new Map([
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
    ["maskType", "mask-type"],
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
    ["xHeight", "x-height"]
  ]), Rs = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Wl(t) {
    return Rs.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function zn() {
  }
  var sl = null;
  function cr(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Di = null, Bt = null;
  function js(t) {
    var e = ci(t);
    if (e && (t = e.stateNode)) {
      var i = t[je] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (gn(
            t,
            i.value,
            i.defaultValue,
            i.defaultValue,
            i.checked,
            i.defaultChecked,
            i.type,
            i.name
          ), e = i.name, i.type === "radio" && e != null) {
            for (i = t; i.parentNode; ) i = i.parentNode;
            for (i = i.querySelectorAll(
              'input[name="' + Tt(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < i.length; e++) {
              var a = i[e];
              if (a !== t && a.form === t.form) {
                var o = a[je] || null;
                if (!o) throw Error(p(90));
                gn(
                  a,
                  o.value,
                  o.defaultValue,
                  o.defaultValue,
                  o.checked,
                  o.defaultChecked,
                  o.type,
                  o.name
                );
              }
            }
            for (e = 0; e < i.length; e++)
              a = i[e], a.form === t.form && Il(a);
          }
          break t;
        case "textarea":
          Jl(t, i.value, i.defaultValue);
          break t;
        case "select":
          e = i.value, e != null && hi(t, !!i.multiple, e, !1);
      }
    }
  }
  var rn = !1;
  function sa(t, e, i) {
    if (rn) return t(e, i);
    rn = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (rn = !1, (Di !== null || Bt !== null) && (Pu(), Di && (e = Di, t = Bt, Bt = Di = null, js(e), t)))
        for (e = 0; e < t.length; e++) js(t[e]);
    }
  }
  function ua(t, e) {
    var i = t.stateNode;
    if (i === null) return null;
    var a = i[je] || null;
    if (a === null) return null;
    i = a[e];
    t: switch (e) {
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
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (i && typeof i != "function")
      throw Error(
        p(231, e, typeof i)
      );
    return i;
  }
  var Wn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ul = !1;
  if (Wn)
    try {
      var cl = {};
      Object.defineProperty(cl, "passive", {
        get: function() {
          ul = !0;
        }
      }), window.addEventListener("test", cl, cl), window.removeEventListener("test", cl, cl);
    } catch {
      ul = !1;
    }
  var $n = null, fr = null, $l = null;
  function to() {
    if ($l) return $l;
    var t, e = fr, i = e.length, a, o = "value" in $n ? $n.value : $n.textContent, r = o.length;
    for (t = 0; t < i && e[t] === o[t]; t++) ;
    var f = i - t;
    for (a = 1; a <= f && e[i - a] === o[r - a]; a++) ;
    return $l = o.slice(t, 1 < a ? 1 - a : void 0);
  }
  function eo(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function sn() {
    return !0;
  }
  function Bs() {
    return !1;
  }
  function Be(t) {
    function e(i, a, o, r, f) {
      this._reactName = i, this._targetInst = o, this.type = a, this.nativeEvent = r, this.target = f, this.currentTarget = null;
      for (var g in t)
        t.hasOwnProperty(g) && (i = t[g], this[g] = i ? i(r) : r[g]);
      return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? sn : Bs, this.isPropagationStopped = Bs, this;
    }
    return K(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var i = this.nativeEvent;
        i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = sn);
      },
      stopPropagation: function() {
        var i = this.nativeEvent;
        i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = sn);
      },
      persist: function() {
      },
      isPersistent: sn
    }), e;
  }
  var Ye = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, fl = Be(Ye), ca = K({}, Ye, { view: 0, detail: 0 }), hr = Be(ca), dr, no, fa, io = K({}, ca, {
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
    getModifierState: _r,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== fa && (fa && t.type === "mousemove" ? (dr = t.screenX - fa.screenX, no = t.screenY - fa.screenY) : no = dr = 0, fa = t), dr);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : no;
    }
  }), Us = Be(io), mr = K({}, io, { dataTransfer: 0 }), Mc = Be(mr), ks = K({}, ca, { relatedTarget: 0 }), ao = Be(ks), lo = K({}, Ye, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ri = Be(lo), Cc = K({}, Ye, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), hl = Be(Cc), _n = K({}, Ye, { data: 0 }), pr = Be(_n), Hs = {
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
    MozPrintableKey: "Unidentified"
  }, Nc = {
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
    224: "Meta"
  }, gr = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function vr(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = gr[t]) ? !!e[t] : !1;
  }
  function _r() {
    return vr;
  }
  var Lc = K({}, ca, {
    key: function(t) {
      if (t.key) {
        var e = Hs[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = eo(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Nc[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: _r,
    charCode: function(t) {
      return t.type === "keypress" ? eo(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? eo(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Zs = Be(Lc), Dc = K({}, io, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), yn = Be(Dc), ha = K({}, Ye, { submitter: 0 }), Rc = Be(ha), ti = K({}, ca, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: _r
  }), jc = Be(ti), da = K({}, Ye, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Bc = Be(da), dl = K({}, io, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ps = Be(dl), oo = K({}, Ye, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Uc = Be(oo), di = [9, 13, 27, 32], ma = Wn && "CompositionEvent" in window, ml = null;
  Wn && "documentMode" in document && (ml = document.documentMode);
  var yr = Wn && "TextEvent" in window && !ml, qs = Wn && (!ma || ml && 8 < ml && 11 >= ml), kn = " ", Ys = !1;
  function ji(t, e) {
    switch (t) {
      case "keyup":
        return di.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Gs(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Je = !1;
  function ro(t, e) {
    switch (t) {
      case "compositionend":
        return Gs(e);
      case "keypress":
        return e.which !== 32 ? null : (Ys = !0, kn);
      case "textInput":
        return t = e.data, t === kn && Ys ? null : t;
      default:
        return null;
    }
  }
  function Vs(t, e) {
    if (Je)
      return t === "compositionend" || !ma && ji(t, e) ? (t = to(), $l = fr = $n = null, Je = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return qs && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var br = {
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
    week: !0
  };
  function pl(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!br[t.type] : e === "textarea";
  }
  function so(t, e, i, a) {
    Di ? Bt ? Bt.push(a) : Bt = [a] : Di = a, e = Qu(e, "onChange"), 0 < e.length && (i = new fl(
      "onChange",
      "change",
      null,
      i,
      a
    ), t.push({ event: i, listeners: e }));
  }
  var mi = null, Hn = null;
  function uo(t) {
    $p(t, 0);
  }
  function pa(t) {
    var e = Mt(t);
    if (Il(e)) return t;
  }
  function xr(t, e) {
    if (t === "change") return e;
  }
  var Xs = !1;
  if (Wn) {
    var ga;
    if (Wn) {
      var Sr = "oninput" in document;
      if (!Sr) {
        var Tr = document.createElement("div");
        Tr.setAttribute("oninput", "return;"), Sr = typeof Tr.oninput == "function";
      }
      ga = Sr;
    } else ga = !1;
    Xs = ga && (!document.documentMode || 9 < document.documentMode);
  }
  function Qs() {
    mi && (mi.detachEvent("onpropertychange", wr), Hn = mi = null);
  }
  function wr(t) {
    if (t.propertyName === "value" && pa(Hn)) {
      var e = [];
      so(
        e,
        Hn,
        t,
        cr(t)
      ), sa(uo, e);
    }
  }
  function kc(t, e, i) {
    t === "focusin" ? (Qs(), mi = e, Hn = i, mi.attachEvent("onpropertychange", wr)) : t === "focusout" && Qs();
  }
  function Zn(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return pa(Hn);
  }
  function co(t, e) {
    if (t === "click") return pa(e);
  }
  function Hc(t, e) {
    if (t === "input" || t === "change")
      return pa(e);
  }
  function fo(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var un = typeof Object.is == "function" ? Object.is : fo;
  function va(t, e) {
    if (un(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var i = Object.keys(t), a = Object.keys(e);
    if (i.length !== a.length) return !1;
    for (a = 0; a < i.length; a++) {
      var o = i[a];
      if (!Wa.call(e, o) || !un(t[o], e[o]))
        return !1;
    }
    return !0;
  }
  function zr(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function _a(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Is(t, e) {
    var i = _a(t);
    t = 0;
    for (var a; i; ) {
      if (i.nodeType === 3) {
        if (a = t + i.textContent.length, t <= e && a >= e)
          return { node: i, offset: e - t };
        t = a;
      }
      t: {
        for (; i; ) {
          if (i.nextSibling) {
            i = i.nextSibling;
            break t;
          }
          i = i.parentNode;
        }
        i = void 0;
      }
      i = _a(i);
    }
  }
  function Bi(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Bi(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Er(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = zr(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var i = typeof e.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) t = e.contentWindow;
      else break;
      e = zr(t.document);
    }
    return e;
  }
  function ho(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Zc = Wn && "documentMode" in document && 11 >= document.documentMode, Fe = null, mo = null, ya = null, Ui = !1;
  function Ks(t, e, i) {
    var a = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    Ui || Fe == null || Fe !== zr(a) || (a = Fe, "selectionStart" in a && ho(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), ya && va(ya, a) || (ya = a, a = Qu(mo, "onSelect"), 0 < a.length && (e = new fl(
      "onSelect",
      "select",
      null,
      e,
      i
    ), t.push({ event: e, listeners: a }), e.target = Fe)));
  }
  function Pn(t, e) {
    var i = {};
    return i[t.toLowerCase()] = e.toLowerCase(), i["Webkit" + t] = "webkit" + e, i["Moz" + t] = "moz" + e, i;
  }
  var qn = {
    animationend: Pn("Animation", "AnimationEnd"),
    animationiteration: Pn("Animation", "AnimationIteration"),
    animationstart: Pn("Animation", "AnimationStart"),
    transitionrun: Pn("Transition", "TransitionRun"),
    transitionstart: Pn("Transition", "TransitionStart"),
    transitioncancel: Pn("Transition", "TransitionCancel"),
    transitionend: Pn("Transition", "TransitionEnd")
  }, po = {}, Ar = {};
  Wn && (Ar = document.createElement("div").style, "AnimationEvent" in window || (delete qn.animationend.animation, delete qn.animationiteration.animation, delete qn.animationstart.animation), "TransitionEvent" in window || delete qn.transitionend.transition);
  function ki(t) {
    if (po[t]) return po[t];
    if (!qn[t]) return t;
    var e = qn[t], i;
    for (i in e)
      if (e.hasOwnProperty(i) && i in Ar)
        return po[t] = e[i];
    return t;
  }
  var Or = ki("animationend"), Mr = ki("animationiteration"), Cr = ki("animationstart"), Js = ki("transitionrun"), Fs = ki("transitionstart"), Pc = ki("transitioncancel"), Nr = ki("transitionend"), Lr = /* @__PURE__ */ new Map(), Dr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Dr.push("scrollEnd");
  function n(t, e) {
    Lr.set(t, e), Un(e, [t]);
  }
  var l = 0;
  function s(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = li.identifierPrefix;
    var i = l++;
    return t = "_" + t + "t_" + i.toString(32) + "_", e.autoName = t;
  }
  function c(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, i = Lo;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var o = t[i[a]];
        if (o != null) {
          if (o === "none") return "none";
          e = e == null ? o : e + (" " + o);
        }
      }
    return e ?? t.default;
  }
  function h(t, e) {
    return t = c(t), e = c(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var v = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, b = [], C = 0, B = 0;
  function I() {
    for (var t = C, e = B = C = 0; e < t; ) {
      var i = b[e];
      b[e++] = null;
      var a = b[e];
      b[e++] = null;
      var o = b[e];
      b[e++] = null;
      var r = b[e];
      if (b[e++] = null, a !== null && o !== null) {
        var f = a.pending;
        f === null ? o.next = o : (o.next = f.next, f.next = o), a.pending = o;
      }
      r !== 0 && Ue(i, o, r);
    }
  }
  function rt(t, e, i, a) {
    b[C++] = t, b[C++] = e, b[C++] = i, b[C++] = a, B |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function wt(t, e, i, a) {
    return rt(t, e, i, a), ve(t);
  }
  function Ct(t, e) {
    return rt(t, null, null, e), ve(t);
  }
  function Ue(t, e, i) {
    t.lanes |= i;
    var a = t.alternate;
    a !== null && (a.lanes |= i);
    for (var o = !1, r = t.return; r !== null; )
      r.childLanes |= i, a = r.alternate, a !== null && (a.childLanes |= i), r.tag === 22 && (t = r.stateNode, t === null || t._visibility & 1 || (o = !0)), t = r, r = r.return;
    return t.tag === 3 ? (r = t.stateNode, o && e !== null && (o = 31 - ln(i), t = r.hiddenUpdates, a = t[o], a === null ? t[o] = [e] : a.push(e), e.lane = i | 536870912), r) : null;
  }
  function ve(t) {
    if (50 < es)
      throw es = 0, Zu = null, Error(p(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Le = {};
  function We(t, e, i, a) {
    this.tag = t, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function we(t, e, i, a) {
    return new We(t, e, i, a);
  }
  function Rr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ei(t, e) {
    var i = t.alternate;
    return i === null ? (i = we(
      t.tag,
      e,
      t.key,
      t.mode
    ), i.elementType = t.elementType, i.type = t.type, i.stateNode = t.stateNode, i.alternate = t, t.alternate = i) : (i.pendingProps = e, i.type = t.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = t.flags & 1206910976, i.childLanes = t.childLanes, i.lanes = t.lanes, i.child = t.child, i.memoizedProps = t.memoizedProps, i.memoizedState = t.memoizedState, i.updateQueue = t.updateQueue, e = t.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, i.sibling = t.sibling, i.index = t.index, i.ref = t.ref, i.refCleanup = t.refCleanup, i;
  }
  function Ws(t, e) {
    t.flags &= 1206910978;
    var i = t.alternate;
    return i === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = i.childLanes, t.lanes = i.lanes, t.child = i.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = i.memoizedProps, t.memoizedState = i.memoizedState, t.updateQueue = i.updateQueue, t.type = i.type, e = i.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function gl(t, e, i, a, o, r) {
    var f = 0;
    if (a = t, typeof a == "function") Rr(a) && (f = 1);
    else if (typeof a == "string")
      f = u1(
        t,
        i,
        ce.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case Lt:
          return t = we(31, i, e, o), t.elementType = Lt, t.lanes = r, t;
        case yt:
          return Hi(i.children, o, r, e);
        case Dt:
          f = 8, o |= 24;
          break;
        case ge:
          return t = we(12, i, e, o | 2), t.elementType = ge, t.lanes = r, t;
        case pt:
          return t = we(13, i, e, o), t.elementType = pt, t.lanes = r, t;
        case J:
          return t = we(19, i, e, o), t.elementType = J, t.lanes = r, t;
        case Yt:
        case w:
          return t = o | 32, t = we(30, i, e, t), t.elementType = w, t.lanes = r, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case oe:
                f = 10;
                break t;
              case te:
                f = 9;
                break t;
              case W:
                f = 11;
                break t;
              case Ft:
                f = 14;
                break t;
              case lt:
                f = 16, a = null;
                break t;
            }
          f = 29, i = Error(
            p(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = we(f, i, e, o), e.elementType = t, e.type = a, e.lanes = r, e;
  }
  function Hi(t, e, i, a) {
    return t = we(7, t, a, e), t.lanes = i, t;
  }
  function go(t, e, i) {
    return t = we(6, t, null, e), t.lanes = i, t;
  }
  function _e(t) {
    var e = we(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function ba(t, e, i) {
    return e = we(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = i, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var $s = /* @__PURE__ */ new WeakMap();
  function bn(t, e) {
    if (typeof t == "object" && t !== null) {
      var i = $s.get(t);
      return i !== void 0 ? i : (e = {
        value: t,
        source: e,
        stack: $o(e)
      }, $s.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: $o(e)
    };
  }
  var xa = [], pi = 0, vl = null, _l = 0, Yn = [], Gn = 0, Sa = null, gi = 1, vi = "";
  function Zi(t, e) {
    xa[pi++] = _l, xa[pi++] = vl, vl = t, _l = e;
  }
  function Rd(t, e, i) {
    Yn[Gn++] = gi, Yn[Gn++] = vi, Yn[Gn++] = Sa, Sa = t;
    var a = gi;
    t = vi;
    var o = 32 - ln(a) - 1;
    a &= ~(1 << o), i += 1;
    var r = 32 - ln(e) + o;
    if (30 < r) {
      var f = o - o % 5;
      r = (a & (1 << f) - 1).toString(32), a >>= f, o -= f, gi = 1 << 32 - ln(e) + o | i << o | a, vi = r + t;
    } else
      gi = 1 << r | i << o | a, vi = t;
  }
  function tu(t) {
    t.return !== null && (Zi(t, 1), Rd(t, 1, 0));
  }
  function qc(t) {
    for (; t === vl; )
      vl = xa[--pi], xa[pi] = null, _l = xa[--pi], xa[pi] = null;
    for (; t === Sa; )
      Sa = Yn[--Gn], Yn[Gn] = null, vi = Yn[--Gn], Yn[Gn] = null, gi = Yn[--Gn], Yn[Gn] = null;
  }
  function jd(t, e) {
    Yn[Gn++] = gi, Yn[Gn++] = vi, Yn[Gn++] = Sa, gi = e.id, vi = e.overflow, Sa = t;
  }
  var ke = null, he = null, Ht = !1, Ta = null, Vn = !1, Yc = Error(p(519));
  function wa(t) {
    var e = Error(
      p(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw jr(bn(e, t)), Yc;
  }
  function Bd(t) {
    var e = t.stateNode, i = t.type, a = t.memoizedProps;
    switch (e[Ne] = t, e[je] = a, i) {
      case "dialog":
        qt("cancel", e), qt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        qt("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < is.length; i++)
          qt(is[i], e);
        break;
      case "source":
        qt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        qt("error", e), qt("load", e);
        break;
      case "details":
        qt("toggle", e);
        break;
      case "input":
        qt("invalid", e), ne(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        qt("invalid", e);
        break;
      case "textarea":
        qt("invalid", e), Fl(e, a.value, a.defaultValue, a.children);
    }
    i = a.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || e.textContent === "" + i || a.suppressHydrationWarning === !0 || ig(e.textContent, i) ? (a.popover != null && (qt("beforetoggle", e), qt("toggle", e)), a.onScroll != null && qt("scroll", e), a.onScrollEnd != null && qt("scrollend", e), a.onClick != null && (e.onclick = zn), e = !0) : e = !1, e || wa(t, !0);
  }
  function eu(t) {
    for (ke = t.return; ke; )
      switch (ke.tag) {
        case 5:
        case 31:
        case 13:
          Vn = !1;
          return;
        case 27:
        case 3:
          Vn = !0;
          return;
        default:
          ke = ke.return;
      }
  }
  function vo(t) {
    if (t !== ke) return !1;
    if (!Ht) return eu(t), Ht = !0, !1;
    var e = t.tag, i;
    if ((i = e !== 3 && e !== 27) && ((i = e === 5) && (i = t.type, i = !(i !== "form" && i !== "button") || bh(t.type, t.memoizedProps)), i = !i), i && he && wa(t), eu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(317));
      he = Sg(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(317));
      he = Sg(t);
    } else
      e === 27 ? (e = he, Za(t.type) ? (t = Mh, Mh = null, he = t) : he = e) : he = ke ? Qn(t.stateNode.nextSibling) : null;
    return !0;
  }
  function yl() {
    he = ke = null, Ht = !1;
  }
  function Gc() {
    var t = Ta;
    return t !== null && (Tn === null ? Tn = t : Tn.push.apply(
      Tn,
      t
    ), Ta = null), t;
  }
  function jr(t) {
    Ta === null ? Ta = [t] : Ta.push(t);
  }
  var Vc = X(null), bl = null, Pi = null;
  function za(t, e, i) {
    dt(Vc, e._currentValue), e._currentValue = i;
  }
  function qi(t) {
    t._currentValue = Vc.current, it(Vc);
  }
  function nu(t, e, i) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === i) break;
      t = t.return;
    }
  }
  function Xc(t, e, i, a) {
    var o = t.child;
    for (o !== null && (o.return = t); o !== null; ) {
      var r = o.dependencies;
      if (r !== null) {
        var f = o.child;
        r = r.firstContext;
        t: for (; r !== null; ) {
          var g = r;
          r = o;
          for (var y = 0; y < e.length; y++)
            if (g.context === e[y]) {
              r.lanes |= i, g = r.alternate, g !== null && (g.lanes |= i), nu(
                r.return,
                i,
                t
              ), a || (f = null);
              break t;
            }
          r = g.next;
        }
      } else if (o.tag === 18) {
        if (f = o.return, f === null) throw Error(p(341));
        f.lanes |= i, r = f.alternate, r !== null && (r.lanes |= i), nu(f, i, t), f = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= i, f = o.alternate, f !== null && (f.lanes |= i), nu(
          o.return,
          i,
          t
        ), f = o.child, f = f !== null ? f.sibling : null) : f = o.child;
      if (f !== null) f.return = o;
      else
        for (f = o; f !== null; ) {
          if (f === t) {
            f = null;
            break;
          }
          if (o = f.sibling, o !== null) {
            o.return = f.return, f = o;
            break;
          }
          f = f.return;
        }
      o = f;
    }
  }
  function xl(t, e, i, a) {
    t = null;
    for (var o = e, r = !1; o !== null; ) {
      if (!r) {
        if ((o.flags & 524288) !== 0) r = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var f = o.alternate;
        if (f === null) throw Error(p(387));
        if (f = f.memoizedProps, f !== null) {
          var g = o.type;
          un(o.pendingProps.value, f.value) || (t !== null ? t.push(g) : t = [g]);
        }
      } else if (o === Ci.current) {
        if (f = o.alternate, f === null) throw Error(p(387));
        f.memoizedState.memoizedState !== o.memoizedState.memoizedState && (t !== null ? t.push(qo) : t = [qo]);
      }
      o = o.return;
    }
    return t !== null && Xc(
      e,
      t,
      i,
      a
    ), e.flags |= 262144, t !== null;
  }
  function iu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!un(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Sl(t) {
    bl = t, Pi = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Ge(t) {
    return Ud(bl, t);
  }
  function au(t, e) {
    return bl === null && Sl(t), Ud(t, e);
  }
  function Ud(t, e) {
    var i = e._currentValue;
    if (e = { context: e, memoizedValue: i, next: null }, Pi === null) {
      if (t === null) throw Error(p(308));
      Pi = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Pi = Pi.next = e;
    return i;
  }
  var B0 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(i, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(i) {
        return i();
      });
    };
  }, U0 = u.unstable_scheduleCallback, k0 = u.unstable_NormalPriority, Ae = {
    $$typeof: oe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Qc() {
    return {
      controller: new B0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Br(t) {
    t.refCount--, t.refCount === 0 && U0(k0, function() {
      t.controller.abort();
    });
  }
  function kd(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var i = t.transitionTypes;
      for (i === null && (i = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        i.indexOf(a) === -1 && i.push(a);
      }
    }
  }
  var Ur = null;
  function H0(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var kr = null, Ic = 0, Tl = 0, _o = null;
  function Z0(t, e) {
    if (kr === null) {
      var i = kr = [];
      Ic = 0, Tl = fh(), _o = {
        status: "pending",
        value: void 0,
        then: function(a) {
          i.push(a);
        }
      };
    }
    return Ic++, e.then(Hd, Hd), e;
  }
  function Hd() {
    if (--Ic === 0 && (Ur = null, kr !== null)) {
      _o !== null && (_o.status = "fulfilled");
      var t = kr;
      kr = null, Tl = 0, _o = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function P0(t, e) {
    var i = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(o) {
        i.push(o);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var o = 0; o < i.length; o++) (0, i[o])(e);
      },
      function(o) {
        for (a.status = "rejected", a.reason = o, o = 0; o < i.length; o++)
          (0, i[o])(void 0);
      }
    ), a;
  }
  var Zd = ft.S;
  ft.S = function(t, e) {
    if (Lp = an(), typeof e == "object" && e !== null && typeof e.then == "function" && Z0(t, e), Ur !== null)
      for (var i = Bo; i !== null; )
        kd(i, Ur), i = i.next;
    if (i = t.types, i !== null) {
      for (var a = Bo; a !== null; )
        kd(a, i), a = a.next;
      if (Tl !== 0) {
        a = Ur, a === null && (a = Ur = []);
        for (var o = 0; o < i.length; o++) {
          var r = i[o];
          a.indexOf(r) === -1 && a.push(r);
        }
      }
    }
    Zd !== null && Zd(t, e);
  };
  var wl = X(null);
  function Kc() {
    var t = wl.current;
    return t !== null ? t : fe.pooledCache;
  }
  function lu(t, e) {
    e === null ? dt(wl, wl.current) : dt(wl, e.pool);
  }
  function Pd() {
    var t = Kc();
    return t === null ? null : { parent: Ae._currentValue, pool: t };
  }
  var yo = Error(p(460)), Jc = Error(p(474)), ou = Error(p(542)), ru = { then: function() {
  } };
  function qd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Yd(t, e, i) {
    switch (i = t[i], i === void 0 ? t.push(e) : i !== e && (e.then(zn, zn), e = i), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Vd(t), t === void 0 && !("reason" in e) ? Error(p(600)) : t;
      default:
        if (typeof e.status == "string") e.then(zn, zn);
        else {
          if (t = fe, t !== null && 100 < t.shellSuspendCounter)
            throw Error(p(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var o = e;
                o.status = "fulfilled", o.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var o = e;
                o.status = "rejected", o.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Vd(t), t;
        }
        throw El = e, yo;
    }
  }
  function zl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? (El = i, yo) : i;
    }
  }
  var El = null;
  function Gd() {
    if (El === null) throw Error(p(459));
    var t = El;
    return El = null, t;
  }
  function Vd(t) {
    if (t === yo || t === ou)
      throw Error(p(483));
  }
  var bo = null, Hr = 0;
  function su(t) {
    var e = Hr;
    return Hr += 1, bo === null && (bo = []), Yd(bo, t, e);
  }
  function Ea(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function uu(t, e) {
    throw e.$$typeof === nt ? Error(p(525)) : (t = Object.prototype.toString.call(e), Error(
      p(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Xd(t) {
    function e(O, z) {
      if (t) {
        var N = O.deletions;
        N === null ? (O.deletions = [z], O.flags |= 16) : N.push(z);
      }
    }
    function i(O, z) {
      if (!t) return null;
      for (; z !== null; )
        e(O, z), z = z.sibling;
      return null;
    }
    function a(O) {
      for (var z = /* @__PURE__ */ new Map(); O !== null; )
        O.key === null ? z.set(O.index, O) : z.set(O.key, O), O = O.sibling;
      return z;
    }
    function o(O, z) {
      return O = ei(O, z), O.index = 0, O.sibling = null, O;
    }
    function r(O, z, N) {
      return O.index = N, t ? (N = O.alternate, N !== null ? (N = N.index, N < z ? (O.flags |= 2, z) : N) : (O.flags |= 134217730, z)) : (O.flags |= 1048576, z);
    }
    function f(O) {
      return t && O.alternate === null && (O.flags |= 134217730), O;
    }
    function g(O, z, N, q) {
      return z === null || z.tag !== 6 ? (z = go(N, O.mode, q), z.return = O, z) : (z = o(z, N), z.return = O, z);
    }
    function y(O, z, N, q) {
      var ct = N.type;
      return ct === yt ? (O = R(
        O,
        z,
        N.props.children,
        q,
        N.key
      ), Ea(O, N), O) : z !== null && (z.elementType === ct || typeof ct == "object" && ct !== null && ct.$$typeof === lt && zl(ct) === z.type) ? (z = o(z, N.props), Ea(z, N), z.return = O, z) : (z = gl(
        N.type,
        N.key,
        N.props,
        null,
        O.mode,
        q
      ), Ea(z, N), z.return = O, z);
    }
    function M(O, z, N, q) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== N.containerInfo || z.stateNode.implementation !== N.implementation ? (z = ba(N, O.mode, q), z.return = O, z) : (z = o(z, N.children || []), z.return = O, z);
    }
    function R(O, z, N, q, ct) {
      return z === null || z.tag !== 7 ? (z = Hi(
        N,
        O.mode,
        q,
        ct
      ), z.return = O, z) : (z = o(z, N), z.return = O, z);
    }
    function Y(O, z, N) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return z = go(
          "" + z,
          O.mode,
          N
        ), z.return = O, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Et:
            return N = gl(
              z.type,
              z.key,
              z.props,
              null,
              O.mode,
              N
            ), Ea(N, z), N.return = O, N;
          case Jt:
            return z = ba(
              z,
              O.mode,
              N
            ), z.return = O, z;
          case lt:
            return z = zl(z), Y(O, z, N);
        }
        if (kt(z) || ut(z))
          return z = Hi(
            z,
            O.mode,
            N,
            null
          ), z.return = O, z;
        if (typeof z.then == "function")
          return Y(O, su(z), N);
        if (z.$$typeof === oe)
          return Y(
            O,
            au(O, z),
            N
          );
        uu(O, z);
      }
      return null;
    }
    function A(O, z, N, q) {
      var ct = z !== null ? z.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return ct !== null ? null : g(O, z, "" + N, q);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Et:
            return N.key === ct ? y(O, z, N, q) : null;
          case Jt:
            return N.key === ct ? M(O, z, N, q) : null;
          case lt:
            return N = zl(N), A(O, z, N, q);
        }
        if (kt(N) || ut(N))
          return ct !== null ? null : R(O, z, N, q, null);
        if (typeof N.then == "function")
          return A(
            O,
            z,
            su(N),
            q
          );
        if (N.$$typeof === oe)
          return A(
            O,
            z,
            au(O, N),
            q
          );
        uu(O, N);
      }
      return null;
    }
    function D(O, z, N, q, ct) {
      if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint")
        return O = O.get(N) || null, g(z, O, "" + q, ct);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case Et:
            return O = O.get(
              q.key === null ? N : q.key
            ) || null, y(z, O, q, ct);
          case Jt:
            return O = O.get(
              q.key === null ? N : q.key
            ) || null, M(z, O, q, ct);
          case lt:
            return q = zl(q), D(
              O,
              z,
              N,
              q,
              ct
            );
        }
        if (kt(q) || ut(q))
          return O = O.get(N) || null, R(z, O, q, ct, null);
        if (typeof q.then == "function")
          return D(
            O,
            z,
            N,
            su(q),
            ct
          );
        if (q.$$typeof === oe)
          return D(
            O,
            z,
            N,
            au(z, q),
            ct
          );
        uu(z, q);
      }
      return null;
    }
    function at(O, z, N, q) {
      for (var ct = null, Xt = null, bt = z, At = z = 0, Ce = null; bt !== null && At < N.length; At++) {
        bt.index > At ? (Ce = bt, bt = null) : Ce = bt.sibling;
        var Kt = A(
          O,
          bt,
          N[At],
          q
        );
        if (Kt === null) {
          bt === null && (bt = Ce);
          break;
        }
        t && bt && Kt.alternate === null && e(O, bt), z = r(Kt, z, At), Xt === null ? ct = Kt : Xt.sibling = Kt, Xt = Kt, bt = Ce;
      }
      if (At === N.length)
        return i(O, bt), Ht && Zi(O, At), ct;
      if (bt === null) {
        for (; At < N.length; At++)
          bt = Y(O, N[At], q), bt !== null && (z = r(
            bt,
            z,
            At
          ), Xt === null ? ct = bt : Xt.sibling = bt, Xt = bt);
        return Ht && Zi(O, At), ct;
      }
      for (bt = a(bt); At < N.length; At++)
        Ce = D(
          bt,
          O,
          At,
          N[At],
          q
        ), Ce !== null && (t && (Kt = Ce.alternate, Kt !== null && bt.delete(Kt.key === null ? At : Kt.key)), z = r(
          Ce,
          z,
          At
        ), Xt === null ? ct = Ce : Xt.sibling = Ce, Xt = Ce);
      return t && bt.forEach(function(Va) {
        return e(O, Va);
      }), Ht && Zi(O, At), ct;
    }
    function ht(O, z, N, q) {
      if (N == null) throw Error(p(151));
      for (var ct = null, Xt = null, bt = z, At = z = 0, Ce = null, Kt = N.next(); bt !== null && !Kt.done; At++, Kt = N.next()) {
        bt.index > At ? (Ce = bt, bt = null) : Ce = bt.sibling;
        var Va = A(O, bt, Kt.value, q);
        if (Va === null) {
          bt === null && (bt = Ce);
          break;
        }
        t && bt && Va.alternate === null && e(O, bt), z = r(Va, z, At), Xt === null ? ct = Va : Xt.sibling = Va, Xt = Va, bt = Ce;
      }
      if (Kt.done)
        return i(O, bt), Ht && Zi(O, At), ct;
      if (bt === null) {
        for (; !Kt.done; At++, Kt = N.next())
          Kt = Y(O, Kt.value, q), Kt !== null && (z = r(Kt, z, At), Xt === null ? ct = Kt : Xt.sibling = Kt, Xt = Kt);
        return Ht && Zi(O, At), ct;
      }
      for (bt = a(bt); !Kt.done; At++, Kt = N.next())
        Kt = D(bt, O, At, Kt.value, q), Kt !== null && (t && (Ce = Kt.alternate, Ce !== null && bt.delete(
          Ce.key === null ? At : Ce.key
        )), z = r(Kt, z, At), Xt === null ? ct = Kt : Xt.sibling = Kt, Xt = Kt);
      return t && bt.forEach(function(x1) {
        return e(O, x1);
      }), Ht && Zi(O, At), ct;
    }
    function jt(O, z, N, q) {
      if (typeof N == "object" && N !== null && N.type === yt && N.key === null && N.props.ref === void 0 && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Et:
            t: {
              for (var ct = N.key; z !== null; ) {
                if (z.key === ct) {
                  if (ct = N.type, ct === yt) {
                    if (z.tag === 7) {
                      i(
                        O,
                        z.sibling
                      ), q = o(
                        z,
                        N.props.children
                      ), Ea(q, N), q.return = O, O = q;
                      break t;
                    }
                  } else if (z.elementType === ct || typeof ct == "object" && ct !== null && ct.$$typeof === lt && zl(ct) === z.type) {
                    i(
                      O,
                      z.sibling
                    ), q = o(z, N.props), Ea(q, N), q.return = O, O = q;
                    break t;
                  }
                  i(O, z);
                  break;
                } else e(O, z);
                z = z.sibling;
              }
              N.type === yt ? (q = Hi(
                N.props.children,
                O.mode,
                q,
                N.key
              ), Ea(q, N), q.return = O, O = q) : (q = gl(
                N.type,
                N.key,
                N.props,
                null,
                O.mode,
                q
              ), Ea(q, N), q.return = O, O = q);
            }
            return f(O);
          case Jt:
            t: {
              for (ct = N.key; z !== null; ) {
                if (z.key === ct)
                  if (z.tag === 4 && z.stateNode.containerInfo === N.containerInfo && z.stateNode.implementation === N.implementation) {
                    i(
                      O,
                      z.sibling
                    ), q = o(z, N.children || []), q.return = O, O = q;
                    break t;
                  } else {
                    i(O, z);
                    break;
                  }
                else e(O, z);
                z = z.sibling;
              }
              q = ba(N, O.mode, q), q.return = O, O = q;
            }
            return f(O);
          case lt:
            return N = zl(N), jt(
              O,
              z,
              N,
              q
            );
        }
        if (kt(N))
          return at(
            O,
            z,
            N,
            q
          );
        if (ut(N)) {
          if (ct = ut(N), typeof ct != "function") throw Error(p(150));
          return N = ct.call(N), ht(
            O,
            z,
            N,
            q
          );
        }
        if (typeof N.then == "function")
          return jt(
            O,
            z,
            su(N),
            q
          );
        if (N.$$typeof === oe)
          return jt(
            O,
            z,
            au(O, N),
            q
          );
        uu(O, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N, z !== null && z.tag === 6 ? (i(O, z.sibling), q = o(z, N), q.return = O, O = q) : (i(O, z), q = go(N, O.mode, q), q.return = O, O = q), f(O)) : i(O, z);
    }
    return function(O, z, N, q) {
      try {
        Hr = 0;
        var ct = jt(
          O,
          z,
          N,
          q
        );
        return bo = null, ct;
      } catch (bt) {
        if (bt === yo || bt === ou) throw bt;
        var Xt = we(29, bt, null, O.mode);
        return Xt.lanes = q, Xt.return = O, Xt;
      } finally {
      }
    };
  }
  var Al = Xd(!0), Qd = Xd(!1), Aa = !1;
  function Fc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Wc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Oa(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ma(t, e, i) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Wt & 2) !== 0) {
      var o = a.pending;
      return o === null ? e.next = e : (e.next = o.next, o.next = e), a.pending = e, e = ve(t), Ue(t, null, i), e;
    }
    return rt(t, a, e, i), ve(t);
  }
  function Zr(t, e, i) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (i & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, i |= a, e.lanes = i, or(t, i);
    }
  }
  function $c(t, e) {
    var i = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, i === a)) {
      var o = null, r = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var f = {
            lane: i.lane,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          };
          r === null ? o = r = f : r = r.next = f, i = i.next;
        } while (i !== null);
        r === null ? o = r = e : r = r.next = e;
      } else o = r = e;
      i = {
        baseState: a.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: r,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = i;
      return;
    }
    t = i.lastBaseUpdate, t === null ? i.firstBaseUpdate = e : t.next = e, i.lastBaseUpdate = e;
  }
  var tf = !1;
  function Pr() {
    if (tf) {
      var t = _o;
      if (t !== null) throw t;
    }
  }
  function qr(t, e, i, a) {
    tf = !1;
    var o = t.updateQueue;
    Aa = !1;
    var r = o.firstBaseUpdate, f = o.lastBaseUpdate, g = o.shared.pending;
    if (g !== null) {
      o.shared.pending = null;
      var y = g, M = y.next;
      y.next = null, f === null ? r = M : f.next = M, f = y;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, g = R.lastBaseUpdate, g !== f && (g === null ? R.firstBaseUpdate = M : g.next = M, R.lastBaseUpdate = y));
    }
    if (r !== null) {
      var Y = o.baseState;
      f = 0, R = M = y = null, g = r;
      do {
        var A = g.lane & -536870913, D = A !== g.lane;
        if (D ? (Vt & A) === A : (a & A) === A) {
          A !== 0 && A === Tl && (tf = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          t: {
            var at = t, ht = g;
            A = e;
            var jt = i;
            switch (ht.tag) {
              case 1:
                if (at = ht.payload, typeof at == "function") {
                  Y = at.call(jt, Y, A);
                  break t;
                }
                Y = at;
                break t;
              case 3:
                at.flags = at.flags & -65537 | 128;
              case 0:
                if (at = ht.payload, A = typeof at == "function" ? at.call(jt, Y, A) : at, A == null) break t;
                Y = K({}, Y, A);
                break t;
              case 2:
                Aa = !0;
            }
          }
          A = g.callback, A !== null && (t.flags |= 64, D && (t.flags |= 8192), D = o.callbacks, D === null ? o.callbacks = [A] : D.push(A));
        } else
          D = {
            lane: A,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          }, R === null ? (M = R = D, y = Y) : R = R.next = D, f |= A;
        if (g = g.next, g === null) {
          if (g = o.shared.pending, g === null)
            break;
          D = g, g = D.next, D.next = null, o.lastBaseUpdate = D, o.shared.pending = null;
        }
      } while (!0);
      R === null && (y = Y), o.baseState = y, o.firstBaseUpdate = M, o.lastBaseUpdate = R, r === null && (o.shared.lanes = 0), Ba |= f, t.lanes = f, t.memoizedState = Y;
    }
  }
  function Id(t, e) {
    if (typeof t != "function")
      throw Error(p(191, t));
    t.call(e);
  }
  function Kd(t, e) {
    var i = t.callbacks;
    if (i !== null)
      for (t.callbacks = null, t = 0; t < i.length; t++)
        Id(i[t], e);
  }
  var Ca = X(null), cu = X(0);
  function Jd(t, e) {
    t = Qi, dt(cu, t), dt(Ca, e), Qi = t | e.baseLanes;
  }
  function ef() {
    dt(cu, Qi), dt(Ca, Ca.current);
  }
  function nf() {
    Qi = cu.current, it(Ca), it(cu);
  }
  var Ve = X(null), $e = null;
  function Na(t) {
    var e = t.alternate;
    dt(Xe, Xe.current & 1), dt(Ve, t), $e === null && (e === null || Ca.current !== null || e.memoizedState !== null) && ($e = t);
  }
  function af(t) {
    dt(Xe, Xe.current), dt(Ve, t), $e === null && ($e = t);
  }
  function Fd(t) {
    t.tag === 22 ? (dt(Xe, Xe.current), dt(Ve, t), $e === null && ($e = t)) : La();
  }
  function La() {
    dt(Xe, Xe.current), dt(Ve, Ve.current);
  }
  function En(t) {
    it(Ve), $e === t && ($e = null), it(Xe);
  }
  var Xe = X(0);
  function Yr(t, e) {
    dt(Ve, Ve.current), dt(Xe, e);
  }
  function lf(t) {
    it(Xe), it(Ve), $e === t && ($e = null);
  }
  function fu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var i = e.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || Ah(i) || Oh(i)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Yi = 0, Rt = null, ue = null, Oe = null, hu = !1, xo = !1, Ol = !1, du = 0, Gr = 0, So = null, q0 = 0;
  function Se() {
    throw Error(p(321));
  }
  function of(t, e) {
    if (e === null) return !1;
    for (var i = 0; i < e.length && i < t.length; i++)
      if (!un(t[i], e[i])) return !1;
    return !0;
  }
  function rf(t, e, i, a, o, r) {
    return Yi = r, Rt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, ft.H = t === null || t.memoizedState === null ? Rm : jm, Ol = !1, r = i(a, o), Ol = !1, xo && (r = $d(
      e,
      i,
      a,
      o
    )), Wd(t), r;
  }
  function Wd(t) {
    ft.H = bu;
    var e = ue !== null && ue.next !== null;
    if (Yi = 0, Oe = ue = Rt = null, hu = !1, Gr = 0, So = null, e) throw Error(p(300));
    t === null || Me || (t = t.dependencies, t !== null && iu(t) && (Me = !0));
  }
  function $d(t, e, i, a) {
    Rt = t;
    var o = 0;
    do {
      if (xo && (So = null), Gr = 0, xo = !1, 25 <= o) throw Error(p(301));
      if (o += 1, Oe = ue = null, t.updateQueue != null) {
        var r = t.updateQueue;
        r.lastEffect = null, r.events = null, r.stores = null, r.memoCache != null && (r.memoCache.index = 0);
      }
      ft.H = J0, r = e(i, a);
    } while (xo);
    return r;
  }
  function Y0() {
    var t = ft.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Vr(e) : e, t = t.useState()[0], (ue !== null ? ue.memoizedState : null) !== t && (Rt.flags |= 1024), e;
  }
  function sf() {
    var t = du !== 0;
    return du = 0, t;
  }
  function uf(t, e, i) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~i;
  }
  function cf(t) {
    if (hu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      hu = !1;
    }
    Yi = 0, Oe = ue = Rt = null, xo = !1, Gr = du = 0, So = null;
  }
  function cn() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Oe === null ? Rt.memoizedState = Oe = t : Oe = Oe.next = t, Oe;
  }
  function ze() {
    if (ue === null) {
      var t = Rt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ue.next;
    var e = Oe === null ? Rt.memoizedState : Oe.next;
    if (e !== null)
      Oe = e, ue = t;
    else {
      if (t === null)
        throw Rt.alternate === null ? Error(p(467)) : Error(p(310));
      ue = t, t = {
        memoizedState: ue.memoizedState,
        baseState: ue.baseState,
        baseQueue: ue.baseQueue,
        queue: ue.queue,
        next: null
      }, Oe === null ? Rt.memoizedState = Oe = t : Oe = Oe.next = t;
    }
    return Oe;
  }
  function mu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Vr(t) {
    var e = Gr;
    return Gr += 1, So === null && (So = []), t = Yd(So, t, e), e = Rt, (Oe === null ? e.memoizedState : Oe.next) === null && (e = e.alternate, ft.H = e === null || e.memoizedState === null ? Rm : jm), t;
  }
  function pu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Vr(t);
      if (t.$$typeof === H) return;
      if (t.$$typeof === oe) return Ge(t);
    }
    throw Error(p(438, String(t)));
  }
  function ff(t) {
    var e = null, i = Rt.updateQueue;
    if (i !== null && (e = i.memoCache), e == null) {
      var a = Rt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(o) {
          return o.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), i === null && (i = mu(), Rt.updateQueue = i), i.memoCache = e, i = e.data[e.index], i === void 0)
      for (i = e.data[e.index] = Array(t), a = 0; a < t; a++)
        i[a] = re;
    return e.index++, i;
  }
  function Gi(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function gu(t) {
    var e = ze();
    return hf(e, ue, t);
  }
  function hf(t, e, i) {
    var a = t.queue;
    if (a === null) throw Error(p(311));
    a.lastRenderedReducer = i;
    var o = t.baseQueue, r = a.pending;
    if (r !== null) {
      if (o !== null) {
        var f = o.next;
        o.next = r.next, r.next = f;
      }
      e.baseQueue = o = r, a.pending = null;
    }
    if (r = t.baseState, o === null) t.memoizedState = r;
    else {
      e = o.next;
      var g = f = null, y = null, M = e, R = !1;
      do {
        var Y = M.lane & -536870913;
        if (Y !== M.lane ? (Vt & Y) === Y : (Yi & Y) === Y) {
          var A = M.revertLane;
          if (A === 0)
            y !== null && (y = y.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }), Y === Tl && (R = !0);
          else if ((Yi & A) === A) {
            M = M.next, A === Tl && (R = !0);
            continue;
          } else
            Y = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }, y === null ? (g = y = Y, f = r) : y = y.next = Y, Rt.lanes |= A, Ba |= A;
          Y = M.action, Ol && i(r, Y), r = M.hasEagerState ? M.eagerState : i(r, Y);
        } else
          A = {
            lane: Y,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, y === null ? (g = y = A, f = r) : y = y.next = A, Rt.lanes |= Y, Ba |= Y;
        M = M.next;
      } while (M !== null && M !== e);
      if (y === null ? f = r : y.next = g, !un(r, t.memoizedState) && (Me = !0, R && (i = _o, i !== null)))
        throw i;
      t.memoizedState = r, t.baseState = f, t.baseQueue = y, a.lastRenderedState = r;
    }
    return o === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function df(t) {
    var e = ze(), i = e.queue;
    if (i === null) throw Error(p(311));
    i.lastRenderedReducer = t;
    var a = i.dispatch, o = i.pending, r = e.memoizedState;
    if (o !== null) {
      i.pending = null;
      var f = o = o.next;
      do
        r = t(r, f.action), f = f.next;
      while (f !== o);
      un(r, e.memoizedState) || (Me = !0), e.memoizedState = r, e.baseQueue === null && (e.baseState = r), i.lastRenderedState = r;
    }
    return [r, a];
  }
  function tm(t, e, i) {
    var a = Rt, o = ze(), r = Ht;
    if (r) {
      if (i === void 0) throw Error(p(407));
      i = i();
    } else i = e();
    var f = !un(
      (ue || o).memoizedState,
      i
    );
    if (f && (o.memoizedState = i, Me = !0), o = o.queue, gf(im.bind(null, a, o, t), [
      t
    ]), t = o.getSnapshot !== e || f || Oe !== null && (Oe.memoizedState.tag & 1) !== 0, To(
      t ? 9 : 8,
      { destroy: void 0 },
      nm.bind(null, a, o, i, e),
      null
    ), t) {
      if (a.flags |= 2048, fe === null) throw Error(p(349));
      r || (Yi & 127) !== 0 || em(a, e, i);
    }
    return i;
  }
  function em(t, e, i) {
    t.flags |= 16384, t = { getSnapshot: e, value: i }, e = Rt.updateQueue, e === null ? (e = mu(), Rt.updateQueue = e, e.stores = [t]) : (i = e.stores, i === null ? e.stores = [t] : i.push(t));
  }
  function nm(t, e, i, a) {
    e.value = i, e.getSnapshot = a, am(e) && lm(t);
  }
  function im(t, e, i) {
    return i(function() {
      am(e) && lm(t);
    });
  }
  function am(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var i = e();
      return !un(t, i);
    } catch {
      return !0;
    }
  }
  function lm(t) {
    var e = Ct(t, 2);
    e !== null && wn(e, t, 2);
  }
  function mf(t) {
    var e = cn();
    if (typeof t == "function") {
      var i = t;
      if (t = i(), Ol) {
        si(!0);
        try {
          i();
        } finally {
          si(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Gi,
      lastRenderedState: t
    }, e;
  }
  function om(t, e, i, a) {
    return t.baseState = i, hf(
      t,
      ue,
      typeof a == "function" ? a : Gi
    );
  }
  function G0(t, e, i, a, o) {
    if (yu(t)) throw Error(p(485));
    if (t = e.action, t !== null) {
      var r = {
        payload: o,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          r.listeners.push(f);
        }
      };
      ft.T !== null ? i(!0) : r.isTransition = !1, a(r), i = e.pending, i === null ? (r.next = e.pending = r, rm(e, r)) : (r.next = i.next, e.pending = i.next = r);
    }
  }
  function rm(t, e) {
    var i = e.action, a = e.payload, o = t.state;
    if (e.isTransition) {
      var r = ft.T, f = {};
      f.types = r !== null ? r.types : null, ft.T = f;
      try {
        var g = i(o, a), y = ft.S;
        y !== null && y(f, g), sm(t, e, g);
      } catch (M) {
        pf(t, e, M);
      } finally {
        r !== null && f.types !== null && (r.types = f.types), ft.T = r;
      }
    } else
      try {
        r = i(o, a), sm(t, e, r);
      } catch (M) {
        pf(t, e, M);
      }
  }
  function sm(t, e, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(a) {
        um(t, e, a);
      },
      function(a) {
        return pf(t, e, a);
      }
    ) : um(t, e, i);
  }
  function um(t, e, i) {
    e.status = "fulfilled", e.value = i, cm(e), t.state = i, e = t.pending, e !== null && (i = e.next, i === e ? t.pending = null : (i = i.next, e.next = i, rm(t, i)));
  }
  function pf(t, e, i) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = i, cm(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function cm(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function fm(t, e) {
    return e;
  }
  function hm(t, e) {
    if (Ht) {
      var i = fe.formState;
      if (i !== null) {
        t: {
          var a = Rt;
          if (Ht) {
            if (he) {
              e: {
                for (var o = he, r = Vn; o.nodeType !== 8; ) {
                  if (!r) {
                    o = null;
                    break e;
                  }
                  if (o = Qn(
                    o.nextSibling
                  ), o === null) {
                    o = null;
                    break e;
                  }
                }
                r = o.data, o = r === "F!" || r === "F" ? o : null;
              }
              if (o) {
                he = Qn(
                  o.nextSibling
                ), a = o.data === "F!";
                break t;
              }
            }
            wa(a);
          }
          a = !1;
        }
        a && (e = i[0]);
      }
    }
    return i = cn(), i.memoizedState = i.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: fm,
      lastRenderedState: e
    }, i.queue = a, i = Nm.bind(
      null,
      Rt,
      a
    ), a.dispatch = i, a = mf(!1), r = xf.bind(
      null,
      Rt,
      !1,
      a.queue
    ), a = cn(), o = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = o, i = G0.bind(
      null,
      Rt,
      o,
      r,
      i
    ), o.dispatch = i, a.memoizedState = t, [e, i, !1];
  }
  function dm(t) {
    var e = ze();
    return mm(e, ue, t);
  }
  function mm(t, e, i) {
    if (e = hf(
      t,
      e,
      fm
    )[0], t = gu(Gi)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Vr(e);
      } catch (f) {
        throw f === yo ? ou : f;
      }
    else a = e;
    e = ze();
    var o = e.queue, r = o.dispatch;
    return i !== e.memoizedState && (Rt.flags |= 2048, To(
      9,
      { destroy: void 0 },
      V0.bind(null, o, i),
      null
    )), [a, r, t];
  }
  function V0(t, e) {
    t.action = e;
  }
  function pm(t) {
    var e = ze(), i = ue;
    if (i !== null)
      return mm(e, i, t);
    ze(), e = e.memoizedState, i = ze();
    var a = i.queue.dispatch;
    return i.memoizedState = t, [e, a, !1];
  }
  function To(t, e, i, a) {
    return t = { tag: t, create: i, deps: a, inst: e, next: null }, e = Rt.updateQueue, e === null && (e = mu(), Rt.updateQueue = e), i = e.lastEffect, i === null ? e.lastEffect = t.next = t : (a = i.next, i.next = t, t.next = a, e.lastEffect = t), t;
  }
  function gm() {
    return ze().memoizedState;
  }
  function vu(t, e, i, a) {
    var o = cn();
    Rt.flags |= t, o.memoizedState = To(
      1 | e,
      { destroy: void 0 },
      i,
      a === void 0 ? null : a
    );
  }
  function _u(t, e, i, a) {
    var o = ze();
    a = a === void 0 ? null : a;
    var r = o.memoizedState.inst;
    ue !== null && a !== null && of(a, ue.memoizedState.deps) ? o.memoizedState = To(e, r, i, a) : (Rt.flags |= t, o.memoizedState = To(
      1 | e,
      r,
      i,
      a
    ));
  }
  function vm(t, e) {
    vu(8390656, 8, t, e);
  }
  function gf(t, e) {
    _u(2048, 8, t, e);
  }
  function X0(t) {
    Rt.flags |= 4;
    var e = Rt.updateQueue;
    if (e === null)
      e = mu(), Rt.updateQueue = e, e.events = [t];
    else {
      var i = e.events;
      i === null ? e.events = [t] : i.push(t);
    }
  }
  function _m(t) {
    var e = ze().memoizedState;
    return X0({ ref: e, nextImpl: t }), function() {
      if ((Wt & 2) !== 0) throw Error(p(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function ym(t, e) {
    return _u(4, 2, t, e);
  }
  function bm(t, e) {
    return _u(4, 4, t, e);
  }
  function xm(t, e) {
    if (typeof e == "function") {
      t = t();
      var i = e(t);
      return function() {
        typeof i == "function" ? i() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Sm(t, e, i) {
    i = i != null ? i.concat([t]) : null, _u(4, 4, xm.bind(null, e, t), i);
  }
  function vf() {
  }
  function Tm(t, e) {
    var i = ze();
    e = e === void 0 ? null : e;
    var a = i.memoizedState;
    return e !== null && of(e, a[1]) ? a[0] : (i.memoizedState = [t, e], t);
  }
  function wm(t, e) {
    var i = ze();
    e = e === void 0 ? null : e;
    var a = i.memoizedState;
    if (e !== null && of(e, a[1]))
      return a[0];
    if (a = t(), Ol) {
      si(!0);
      try {
        t();
      } finally {
        si(!1);
      }
    }
    return i.memoizedState = [a, e], a;
  }
  function _f(t, e, i) {
    return i === void 0 || (Yi & 1073741824) !== 0 && (Vt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = i, t = Rp(), Rt.lanes |= t, Ba |= t, i);
  }
  function zm(t, e, i, a) {
    return un(i, e) ? i : Ca.current !== null ? (t = _f(t, i, a), un(t, e) || (Me = !0), t) : (Yi & 106) === 0 || (Yi & 1073741824) !== 0 && (Vt & 261930) === 0 ? (Me = !0, t.memoizedState = i) : (t = Rp(), Rt.lanes |= t, Ba |= t, e);
  }
  function Em(t, e, i, a, o) {
    var r = St.p;
    St.p = r !== 0 && 8 > r ? r : 8;
    var f = ft.T, g = {};
    g.types = f !== null ? f.types : null, ft.T = g, xf(t, !1, e, i);
    try {
      var y = o(), M = ft.S;
      if (M !== null && M(g, y), y !== null && typeof y == "object" && typeof y.then == "function") {
        var R = P0(
          y,
          a
        );
        Xr(
          t,
          e,
          R,
          Cn(t)
        );
      } else
        Xr(
          t,
          e,
          a,
          Cn(t)
        );
    } catch (Y) {
      Xr(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: Y },
        Cn()
      );
    } finally {
      St.p = r, f !== null && g.types !== null && (f.types = g.types), ft.T = f;
    }
  }
  function Q0() {
  }
  function yf(t, e, i, a) {
    if (t.tag !== 5) throw Error(p(476));
    var o = Am(t).queue;
    Em(
      t,
      o,
      e,
      en,
      i === null ? Q0 : function() {
        return Om(t), i(a);
      }
    );
  }
  function Am(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: en,
      baseState: en,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Gi,
        lastRenderedState: en
      },
      next: null
    };
    var i = {};
    return e.next = {
      memoizedState: i,
      baseState: i,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Gi,
        lastRenderedState: i
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Om(t) {
    var e = Am(t);
    e.next === null && (e = t.alternate.memoizedState), Xr(
      t,
      e.next.queue,
      {},
      Cn()
    );
  }
  function bf() {
    return Ge(qo);
  }
  function Mm() {
    return ze().memoizedState;
  }
  function Cm() {
    return ze().memoizedState;
  }
  function I0(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var i = Cn();
          t = Oa(i);
          var a = Ma(e, t, i);
          a !== null && (wn(a, e, i), Zr(a, e, i)), e = { cache: Qc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function K0(t, e, i) {
    var a = Cn();
    i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, yu(t) ? Lm(e, i) : (i = wt(t, e, i, a), i !== null && (wn(i, t, a), Dm(i, e, a)));
  }
  function Nm(t, e, i) {
    var a = Cn();
    Xr(t, e, i, a);
  }
  function Xr(t, e, i, a) {
    var o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (yu(t)) Lm(e, o);
    else {
      var r = t.alternate;
      if (t.lanes === 0 && (r === null || r.lanes === 0) && (r = e.lastRenderedReducer, r !== null))
        try {
          var f = e.lastRenderedState, g = r(f, i);
          if (o.hasEagerState = !0, o.eagerState = g, un(g, f))
            return rt(t, e, o, 0), fe === null && I(), !1;
        } catch {
        } finally {
        }
      if (i = wt(t, e, o, a), i !== null)
        return wn(i, t, a), Dm(i, e, a), !0;
    }
    return !1;
  }
  function xf(t, e, i, a) {
    if (a = {
      lane: 2,
      revertLane: fh(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, yu(t)) {
      if (e) throw Error(p(479));
    } else
      e = wt(
        t,
        i,
        a,
        2
      ), e !== null && wn(e, t, 2);
  }
  function yu(t) {
    var e = t.alternate;
    return t === Rt || e !== null && e === Rt;
  }
  function Lm(t, e) {
    xo = hu = !0;
    var i = t.pending;
    i === null ? e.next = e : (e.next = i.next, i.next = e), t.pending = e;
  }
  function Dm(t, e, i) {
    if ((i & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, i |= a, e.lanes = i, or(t, i);
    }
  }
  var bu = {
    readContext: Ge,
    use: pu,
    useCallback: Se,
    useContext: Se,
    useEffect: Se,
    useImperativeHandle: Se,
    useLayoutEffect: Se,
    useInsertionEffect: Se,
    useMemo: Se,
    useReducer: Se,
    useRef: Se,
    useState: Se,
    useDebugValue: Se,
    useDeferredValue: Se,
    useTransition: Se,
    useSyncExternalStore: Se,
    useId: Se,
    useHostTransitionStatus: Se,
    useFormState: Se,
    useActionState: Se,
    useOptimistic: Se,
    useMemoCache: Se,
    useCacheRefresh: Se,
    useEffectEvent: Se
  }, Rm = {
    readContext: Ge,
    use: pu,
    useCallback: function(t, e) {
      return cn().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Ge,
    useEffect: vm,
    useImperativeHandle: function(t, e, i) {
      i = i != null ? i.concat([t]) : null, vu(
        4194308,
        4,
        xm.bind(null, e, t),
        i
      );
    },
    useLayoutEffect: function(t, e) {
      return vu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      vu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var i = cn();
      e = e === void 0 ? null : e;
      var a = t();
      if (Ol) {
        si(!0);
        try {
          t();
        } finally {
          si(!1);
        }
      }
      return i.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, i) {
      var a = cn();
      if (i !== void 0) {
        var o = i(e);
        if (Ol) {
          si(!0);
          try {
            i(e);
          } finally {
            si(!1);
          }
        }
      } else o = e;
      return a.memoizedState = a.baseState = o, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: o
      }, a.queue = t, t = t.dispatch = K0.bind(
        null,
        Rt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = cn();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = mf(t);
      var e = t.queue, i = Nm.bind(null, Rt, e);
      return e.dispatch = i, [t.memoizedState, i];
    },
    useDebugValue: vf,
    useDeferredValue: function(t, e) {
      var i = cn();
      return _f(i, t, e);
    },
    useTransition: function() {
      var t = mf(!1);
      return t = Em.bind(
        null,
        Rt,
        t.queue,
        !0,
        !1
      ), cn().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, i) {
      var a = Rt, o = cn();
      if (Ht) {
        if (i === void 0)
          throw Error(p(407));
        i = i();
      } else {
        if (i = e(), fe === null)
          throw Error(p(349));
        (Vt & 127) !== 0 || em(a, e, i);
      }
      o.memoizedState = i;
      var r = { value: i, getSnapshot: e };
      return o.queue = r, vm(im.bind(null, a, r, t), [
        t
      ]), a.flags |= 2048, To(
        9,
        { destroy: void 0 },
        nm.bind(
          null,
          a,
          r,
          i,
          e
        ),
        null
      ), i;
    },
    useId: function() {
      var t = cn(), e = fe.identifierPrefix;
      if (Ht) {
        var i = vi, a = gi;
        i = (a & ~(1 << 32 - ln(a) - 1)).toString(32) + i, e = "_" + e + "R_" + i, i = du++, 0 < i && (e += "H" + i.toString(32)), e += "_";
      } else
        i = q0++, e = "_" + e + "r_" + i.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: bf,
    useFormState: hm,
    useActionState: hm,
    useOptimistic: function(t) {
      var e = cn();
      e.memoizedState = e.baseState = t;
      var i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = i, e = xf.bind(
        null,
        Rt,
        !0,
        i
      ), i.dispatch = e, [t, e];
    },
    useMemoCache: ff,
    useCacheRefresh: function() {
      return cn().memoizedState = I0.bind(
        null,
        Rt
      );
    },
    useEffectEvent: function(t) {
      var e = cn(), i = { impl: t };
      return e.memoizedState = i, function() {
        if ((Wt & 2) !== 0)
          throw Error(p(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, jm = {
    readContext: Ge,
    use: pu,
    useCallback: Tm,
    useContext: Ge,
    useEffect: gf,
    useImperativeHandle: Sm,
    useInsertionEffect: ym,
    useLayoutEffect: bm,
    useMemo: wm,
    useReducer: gu,
    useRef: gm,
    useState: function() {
      return gu(Gi);
    },
    useDebugValue: vf,
    useDeferredValue: function(t, e) {
      var i = ze();
      return zm(
        i,
        ue.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = gu(Gi)[0], e = ze().memoizedState;
      return [
        typeof t == "boolean" ? t : Vr(t),
        e
      ];
    },
    useSyncExternalStore: tm,
    useId: Mm,
    useHostTransitionStatus: bf,
    useFormState: dm,
    useActionState: dm,
    useOptimistic: function(t, e) {
      var i = ze();
      return om(i, ue, t, e);
    },
    useMemoCache: ff,
    useCacheRefresh: Cm,
    useEffectEvent: _m
  }, J0 = {
    readContext: Ge,
    use: pu,
    useCallback: Tm,
    useContext: Ge,
    useEffect: gf,
    useImperativeHandle: Sm,
    useInsertionEffect: ym,
    useLayoutEffect: bm,
    useMemo: wm,
    useReducer: df,
    useRef: gm,
    useState: function() {
      return df(Gi);
    },
    useDebugValue: vf,
    useDeferredValue: function(t, e) {
      var i = ze();
      return ue === null ? _f(i, t, e) : zm(
        i,
        ue.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = df(Gi)[0], e = ze().memoizedState;
      return [
        typeof t == "boolean" ? t : Vr(t),
        e
      ];
    },
    useSyncExternalStore: tm,
    useId: Mm,
    useHostTransitionStatus: bf,
    useFormState: pm,
    useActionState: pm,
    useOptimistic: function(t, e) {
      var i = ze();
      return ue !== null ? om(i, ue, t, e) : (i.baseState = t, [t, i.queue.dispatch]);
    },
    useMemoCache: ff,
    useCacheRefresh: Cm,
    useEffectEvent: _m
  };
  function Sf(t, e, i, a) {
    e = t.memoizedState, i = i(a, e), i = i == null ? e : K({}, e, i), t.memoizedState = i, t.lanes === 0 && (t.updateQueue.baseState = i);
  }
  var Tf = {
    enqueueSetState: function(t, e, i) {
      t = t._reactInternals;
      var a = Cn(), o = Oa(a);
      o.payload = e, i != null && (o.callback = i), e = Ma(t, o, a), e !== null && (wn(e, t, a), Zr(e, t, a));
    },
    enqueueReplaceState: function(t, e, i) {
      t = t._reactInternals;
      var a = Cn(), o = Oa(a);
      o.tag = 1, o.payload = e, i != null && (o.callback = i), e = Ma(t, o, a), e !== null && (wn(e, t, a), Zr(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var i = Cn(), a = Oa(i);
      a.tag = 2, e != null && (a.callback = e), e = Ma(t, a, i), e !== null && (wn(e, t, i), Zr(e, t, i));
    }
  };
  function Bm(t, e, i, a, o, r, f) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, r, f) : e.prototype && e.prototype.isPureReactComponent ? !va(i, a) || !va(o, r) : !0;
  }
  function Um(t, e, i, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(i, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(i, a), e.state !== t && Tf.enqueueReplaceState(e, e.state, null);
  }
  function Ml(t, e) {
    var i = e;
    if ("ref" in e) {
      i = {};
      for (var a in e)
        a !== "ref" && (i[a] = e[a]);
    }
    if (t = t.defaultProps) {
      i === e && (i = K({}, i));
      for (var o in t)
        i[o] === void 0 && (i[o] = t[o]);
    }
    return i;
  }
  function km(t) {
    v(t);
  }
  function Hm(t) {
    console.error(t);
  }
  function Zm(t) {
    v(t);
  }
  function xu(t, e) {
    try {
      var i = t.onUncaughtError;
      i(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Pm(t, e, i) {
    try {
      var a = t.onCaughtError;
      a(i.value, {
        componentStack: i.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function wf(t, e, i) {
    return i = Oa(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      xu(t, e);
    }, i;
  }
  function qm(t) {
    return t = Oa(t), t.tag = 3, t;
  }
  function Ym(t, e, i, a) {
    var o = i.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var r = a.value;
      t.payload = function() {
        return o(r);
      }, t.callback = function() {
        Pm(e, i, a);
      };
    }
    var f = i.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
      Pm(e, i, a), typeof o != "function" && (Ua === null ? Ua = /* @__PURE__ */ new Set([this]) : Ua.add(this));
      var g = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function F0(t, e, i, a, o) {
    if (i.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = i.alternate, e !== null && xl(
        e,
        i,
        o,
        !0
      ), i = Ve.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return $e === null ? qu() : i.alternate === null && Te === 0 && (Te = 3), i.flags &= -257, i.flags |= 65536, i.lanes = o, a === ru ? i.flags |= 16384 : (e = i.updateQueue, e === null ? i.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), sh(t, a, o)), !1;
          case 22:
            return i.flags |= 65536, a === ru ? i.flags |= 16384 : (e = i.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, i.updateQueue = e) : (i = e.retryQueue, i === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : i.add(a)), sh(t, a, o)), !1;
        }
        throw Error(p(435, i.tag));
      }
      return sh(t, a, o), qu(), !1;
    }
    if (Ht)
      return e = Ve.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = o, a !== Yc && (t = Error(p(422), { cause: a }), jr(bn(t, i)))) : (a !== Yc && (e = Error(p(423), {
        cause: a
      }), jr(
        bn(e, i)
      )), t = t.current.alternate, t.flags |= 65536, o &= -o, t.lanes |= o, a = bn(a, i), o = wf(
        t.stateNode,
        a,
        o
      ), $c(t, o), Te !== 4 && (Te = 2)), !1;
    var r = Error(p(520), { cause: a });
    if (r = bn(r, i), ts === null ? ts = [r] : ts.push(r), Te !== 4 && (Te = 2), e === null) return !0;
    a = bn(a, i), i = e;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, t = o & -o, i.lanes |= t, t = wf(i.stateNode, a, t), $c(i, t), !1;
        case 1:
          if (e = i.type, r = i.stateNode, (i.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (Ua === null || !Ua.has(r))))
            return i.flags |= 65536, o &= -o, i.lanes |= o, o = qm(o), Ym(
              o,
              t,
              i,
              a
            ), $c(i, o), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var zf = Error(p(461)), Me = !1;
  function De(t, e, i, a) {
    e.child = t === null ? Qd(e, null, i, a) : Al(
      e,
      t.child,
      i,
      a
    );
  }
  function Gm(t, e, i, a, o) {
    i = i.render;
    var r = e.ref;
    if ("ref" in a) {
      var f = {};
      for (var g in a)
        g !== "ref" && (f[g] = a[g]);
    } else f = a;
    return Sl(e), a = rf(
      t,
      e,
      i,
      f,
      r,
      o
    ), g = sf(), t !== null && !Me ? (uf(t, e, o), Vi(t, e, o)) : (Ht && g && tu(e), e.flags |= 1, De(t, e, a, o), e.child);
  }
  function Vm(t, e, i, a, o) {
    if (t === null) {
      var r = i.type;
      return typeof r == "function" && !Rr(r) && r.defaultProps === void 0 && i.compare === null ? (e.tag = 15, e.type = r, Xm(
        t,
        e,
        r,
        a,
        o
      )) : (t = gl(
        i.type,
        null,
        a,
        e,
        e.mode,
        o
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (r = t.child, !Df(t, o)) {
      var f = r.memoizedProps;
      if (i = i.compare, i = i !== null ? i : va, i(f, a) && t.ref === e.ref)
        return Vi(t, e, o);
    }
    return e.flags |= 1, t = ei(r, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Xm(t, e, i, a, o) {
    if (t !== null) {
      var r = t.memoizedProps;
      if (va(r, a) && t.ref === e.ref)
        if (Me = !1, e.pendingProps = a = r, Df(t, o))
          (t.flags & 131072) !== 0 && (Me = !0);
        else
          return e.lanes = t.lanes, Vi(t, e, o);
    }
    return Ef(
      t,
      e,
      i,
      a,
      o
    );
  }
  function Qm(t, e, i, a) {
    var o = a.children, r = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (r = r !== null ? r.baseLanes | i : i, t !== null) {
          for (a = e.child = t.child, o = 0; a !== null; )
            o = o | a.lanes | a.childLanes, a = a.sibling;
          a = o & ~r;
        } else a = 0, e.child = null;
        return Im(
          t,
          e,
          r,
          i,
          a
        );
      }
      if ((i & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && lu(
          e,
          r !== null ? r.cachePool : null
        ), r !== null ? Jd(e, r) : ef(), Fd(e);
      else
        return a = e.lanes = 536870912, Im(
          t,
          e,
          r !== null ? r.baseLanes | i : i,
          i,
          a
        );
    } else
      r !== null ? (lu(e, r.cachePool), Jd(e, r), La(), e.memoizedState = null) : (t !== null && lu(e, null), ef(), La());
    return De(t, e, o, i), e.child;
  }
  function Qr(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Im(t, e, i, a, o) {
    var r = Kc();
    return r = r === null ? null : { parent: Ae._currentValue, pool: r }, e.memoizedState = {
      baseLanes: i,
      cachePool: r
    }, t !== null && lu(e, null), ef(), Fd(e), t !== null && xl(t, e, a, !0), e.childLanes = o, null;
  }
  function Su(t, e) {
    return e = Tu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Km(t, e, i) {
    return Al(e, t.child, null, i), t = Su(e, e.pendingProps), t.flags |= 2, En(e), e.memoizedState = null, t;
  }
  function W0(t, e, i) {
    var a = e.pendingProps, o = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (Ht) {
        if (a.mode === "hidden")
          return t = Su(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Qr(null, t);
        if (af(e), (t = he) ? (t = xg(
          t,
          Vn
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Sa !== null ? { id: gi, overflow: vi } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = _e(t), i.return = e, e.child = i, ke = e, he = null)) : t = null, t === null) throw wa(e);
        return e.lanes = 536870912, null;
      }
      return Su(e, a);
    }
    var r = t.memoizedState;
    if (r !== null) {
      var f = r.dehydrated;
      if (af(e), o)
        if (e.flags & 256)
          e.flags &= -257, e = Km(
            t,
            e,
            i
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(p(558));
      else if (Me || xl(t, e, i, !1), o = (i & t.childLanes) !== 0, Me || o) {
        if (Ca.current === null) {
          if (a = fe, a !== null && (f = Os(a, i), f !== 0 && f !== r.retryLane))
            throw r.retryLane = f, Ct(t, f), wn(a, t, f), zf;
          qu();
        }
        e = Km(
          t,
          e,
          i
        );
      } else
        t = r.treeContext, he = Qn(f.nextSibling), ke = e, Ht = !0, Ta = null, Vn = !1, t !== null && jd(e, t), e = Su(e, a), e.flags |= 134221824;
      return e;
    }
    return t = ei(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function wo(t, e) {
    var i = e.ref;
    if (i === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof i != "function" && typeof i != "object")
        throw Error(p(284));
      (t === null || t.ref !== i) && (e.flags |= 4194816);
    }
  }
  function Ef(t, e, i, a, o) {
    return Sl(e), i = rf(
      t,
      e,
      i,
      a,
      void 0,
      o
    ), a = sf(), t !== null && !Me ? (uf(t, e, o), Vi(t, e, o)) : (Ht && a && tu(e), e.flags |= 1, De(t, e, i, o), e.child);
  }
  function Jm(t, e, i, a, o, r) {
    return Sl(e), e.updateQueue = null, i = $d(
      e,
      a,
      i,
      o
    ), Wd(t), a = sf(), t !== null && !Me ? (uf(t, e, r), Vi(t, e, r)) : (Ht && a && tu(e), e.flags |= 1, De(t, e, i, r), e.child);
  }
  function Fm(t, e, i, a, o) {
    if (Sl(e), e.stateNode === null) {
      var r = Le, f = i.contextType;
      typeof f == "object" && f !== null && (r = Ge(f)), r = new i(a, r), e.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = Tf, e.stateNode = r, r._reactInternals = e, r = e.stateNode, r.props = a, r.state = e.memoizedState, r.refs = {}, Fc(e), f = i.contextType, r.context = typeof f == "object" && f !== null ? Ge(f) : Le, r.state = e.memoizedState, f = i.getDerivedStateFromProps, typeof f == "function" && (Sf(
        e,
        i,
        f,
        a
      ), r.state = e.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (f = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), f !== r.state && Tf.enqueueReplaceState(r, r.state, null), qr(e, a, r, o), Pr(), r.state = e.memoizedState), typeof r.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      r = e.stateNode;
      var g = e.memoizedProps, y = Ml(i, g);
      r.props = y;
      var M = r.context, R = i.contextType;
      f = Le, typeof R == "object" && R !== null && (f = Ge(R));
      var Y = i.getDerivedStateFromProps;
      R = typeof Y == "function" || typeof r.getSnapshotBeforeUpdate == "function", g = e.pendingProps !== g, R || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (g || M !== f) && Um(
        e,
        r,
        a,
        f
      ), Aa = !1;
      var A = e.memoizedState;
      r.state = A, qr(e, a, r, o), Pr(), M = e.memoizedState, g || A !== M || Aa ? (typeof Y == "function" && (Sf(
        e,
        i,
        Y,
        a
      ), M = e.memoizedState), (y = Aa || Bm(
        e,
        i,
        y,
        a,
        A,
        M,
        f
      )) ? (R || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()), typeof r.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = M), r.props = a, r.state = M, r.context = f, a = y) : (typeof r.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      r = e.stateNode, Wc(t, e), f = e.memoizedProps, R = Ml(i, f), r.props = R, Y = e.pendingProps, A = r.context, M = i.contextType, y = Le, typeof M == "object" && M !== null && (y = Ge(M)), g = i.getDerivedStateFromProps, (M = typeof g == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (f !== Y || A !== y) && Um(
        e,
        r,
        a,
        y
      ), Aa = !1, A = e.memoizedState, r.state = A, qr(e, a, r, o), Pr();
      var D = e.memoizedState;
      f !== Y || A !== D || Aa || t !== null && t.dependencies !== null && iu(t.dependencies) ? (typeof g == "function" && (Sf(
        e,
        i,
        g,
        a
      ), D = e.memoizedState), (R = Aa || Bm(
        e,
        i,
        R,
        a,
        A,
        D,
        y
      ) || t !== null && t.dependencies !== null && iu(t.dependencies)) ? (M || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(a, D, y), typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(
        a,
        D,
        y
      )), typeof r.componentDidUpdate == "function" && (e.flags |= 4), typeof r.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof r.componentDidUpdate != "function" || f === t.memoizedProps && A === t.memoizedState || (e.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && A === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = D), r.props = a, r.state = D, r.context = y, a = R) : (typeof r.componentDidUpdate != "function" || f === t.memoizedProps && A === t.memoizedState || (e.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && A === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return r = a, wo(t, e), a = (e.flags & 128) !== 0, r || a ? (r = e.stateNode, i = a && typeof i.getDerivedStateFromError != "function" ? null : r.render(), e.flags |= 1, t !== null && a ? (e.child = Al(
      e,
      t.child,
      null,
      o
    ), e.child = Al(
      e,
      null,
      i,
      o
    )) : De(t, e, i, o), e.memoizedState = r.state, t = e.child) : t = Vi(
      t,
      e,
      o
    ), t;
  }
  function Wm(t, e, i, a) {
    return yl(), e.flags |= 256, De(t, e, i, a), e.child;
  }
  var Af = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Of(t) {
    return { baseLanes: t, cachePool: Pd() };
  }
  function Mf(t, e, i) {
    return t = t !== null ? t.childLanes & ~i : 0, e && (t |= Mn), t;
  }
  function $m(t, e, i) {
    var a = e.pendingProps, o = !1, r = (e.flags & 128) !== 0, f;
    if ((f = r) || (f = t !== null && t.memoizedState === null ? !1 : (Xe.current & 2) !== 0), f && (o = !0, e.flags &= -129), f = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (Ht) {
        if (o ? Na(e) : La(), (t = he) ? (t = xg(
          t,
          Vn
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Sa !== null ? { id: gi, overflow: vi } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = _e(t), i.return = e, e.child = i, ke = e, he = null)) : t = null, t === null) throw wa(e);
        return Oh(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return r = a.children, a = a.fallback, o ? (La(), o = e.mode, r = Tu(
        { mode: "hidden", children: r },
        o
      ), a = Hi(
        a,
        o,
        i,
        null
      ), r.return = e, a.return = e, r.sibling = a, e.child = r, a = e.child, a.memoizedState = Of(i), a.childLanes = Mf(
        t,
        f,
        i
      ), e.memoizedState = Af, Qr(null, a)) : (Na(e), Cf(e, r));
    }
    var g = t.memoizedState;
    if (g !== null) {
      var y = g.dehydrated;
      if (y !== null)
        return $0(
          t,
          e,
          r,
          f,
          a,
          y,
          g,
          i
        );
    }
    return o ? (La(), o = a.fallback, r = e.mode, g = t.child, y = g.sibling, a = ei(g, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = g.subtreeFlags & 1206910976, y !== null ? o = ei(y, o) : (o = Hi(
      o,
      r,
      i,
      null
    ), o.flags |= 2), o.return = e, a.return = e, a.sibling = o, e.child = a, Qr(null, a), a = e.child, o = t.child.memoizedState, o === null ? o = Of(i) : (r = o.cachePool, r !== null ? (g = Ae._currentValue, r = r.parent !== g ? { parent: g, pool: g } : r) : r = Pd(), o = {
      baseLanes: o.baseLanes | i,
      cachePool: r
    }), a.memoizedState = o, a.childLanes = Mf(
      t,
      f,
      i
    ), e.memoizedState = Af, Qr(t.child, a)) : (Na(e), i = t.child, t = i.sibling, i = ei(i, {
      mode: "visible",
      children: a.children
    }), i.return = e, i.sibling = null, t !== null && (f = e.deletions, f === null ? (e.deletions = [t], e.flags |= 16) : f.push(t)), e.child = i, e.memoizedState = null, i);
  }
  function Cf(t, e) {
    return e = Tu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Tu(t, e) {
    return t = we(22, t, null, e), t.lanes = 0, t;
  }
  function wu(t, e, i) {
    return Al(e, t.child, null, i), t = Cf(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function $0(t, e, i, a, o, r, f, g) {
    if (i)
      return e.flags & 256 ? (Na(e), e.flags &= -257, wu(
        t,
        e,
        g
      )) : e.memoizedState !== null ? (La(), e.child = t.child, e.flags |= 128, null) : (La(), r = o.fallback, f = e.mode, o = Tu(
        { mode: "visible", children: o.children },
        f
      ), r = Hi(
        r,
        f,
        g,
        null
      ), r.flags |= 2, o.return = e, r.return = e, o.sibling = r, e.child = o, Al(e, t.child, null, g), o = e.child, o.memoizedState = Of(g), o.childLanes = Mf(
        t,
        a,
        g
      ), e.memoizedState = Af, Qr(null, o));
    if (Na(e), Oh(r)) {
      if (a = r.nextSibling && r.nextSibling.dataset, a) var y = a.dgst;
      return a = y, a !== "" && (o = Error(p(419)), o.stack = "", o.digest = a, jr({ value: o, source: null, stack: null })), wu(
        t,
        e,
        g
      );
    }
    if (Me || xl(t, e, g, !1), a = (g & t.childLanes) !== 0, Me || a) {
      if (Ca.current !== null)
        return wu(
          t,
          e,
          g
        );
      if (a = fe, a !== null && (o = Os(
        a,
        g
      ), o !== 0 && o !== f.retryLane))
        throw f.retryLane = o, Ct(t, o), wn(a, t, o), zf;
      return Ah(r) || qu(), wu(
        t,
        e,
        g
      );
    }
    return Ah(r) ? (e.flags |= 192, e.child = t.child, null) : (t = f.treeContext, he = Qn(r.nextSibling), ke = e, Ht = !0, Ta = null, Vn = !1, t !== null && jd(e, t), e = Cf(
      e,
      o.children
    ), e.flags |= 134221824, e);
  }
  function tp(t, e, i) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), nu(t.return, e, i);
  }
  function ep(t) {
    for (var e = null; t !== null; ) {
      var i = t.alternate;
      i !== null && fu(i) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function zu(t, e, i, a, o, r) {
    var f = t.memoizedState;
    f === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: i,
      tailMode: o,
      treeForkCount: r
    } : (f.isBackwards = e, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = i, f.tailMode = o, f.treeForkCount = r);
  }
  function Nf(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var i = e.sibling;
      e.sibling = t.child, t.child = e, e = i;
    }
  }
  function Lf(t, e, i) {
    var a = e.pendingProps, o = a.revealOrder, r = a.tail;
    a = a.children;
    var f = Xe.current;
    if (e.flags & 128)
      return Yr(e, f), null;
    var g = (f & 2) !== 0;
    if (g ? (f = f & 1 | 2, e.flags |= 128) : f &= 1, Yr(e, f), o === "backwards" && t !== null ? (Nf(t), De(t, e, a, i), Nf(t)) : De(t, e, a, i), a = Ht ? _l : 0, !g && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && tp(t, i, e);
        else if (t.tag === 19)
          tp(t, i, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (o) {
      case "backwards":
        i = ep(e.child), i === null ? (o = e.child, e.child = null) : (o = i.sibling, i.sibling = null, Nf(e)), zu(
          e,
          !0,
          o,
          null,
          r,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (i = null, o = e.child, e.child = null; o !== null; ) {
          if (t = o.alternate, t !== null && fu(t) === null) {
            e.child = o;
            break;
          }
          t = o.sibling, o.sibling = i, i = o, o = t;
        }
        zu(
          e,
          !0,
          i,
          null,
          r,
          a
        );
        break;
      case "together":
        zu(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        i = ep(e.child), i === null ? (o = e.child, e.child = null) : (o = i.sibling, i.sibling = null), zu(
          e,
          !1,
          o,
          i,
          r,
          a
        );
    }
    return e.child;
  }
  function np(t, e, i) {
    var a = e.pendingProps;
    return za(e, e.type, a.value), De(t, e, a.children, i), e.child;
  }
  function Vi(t, e, i) {
    if (t !== null && (e.dependencies = t.dependencies), Ba |= e.lanes, (i & e.childLanes) === 0)
      if (t !== null) {
        if (xl(
          t,
          e,
          i,
          !1
        ), (i & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(p(153));
    if (e.child !== null) {
      for (t = e.child, i = ei(t, t.pendingProps), e.child = i, i.return = e; t.sibling !== null; )
        t = t.sibling, i = i.sibling = ei(t, t.pendingProps), i.return = e;
      i.sibling = null;
    }
    return e.child;
  }
  function Df(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && iu(t)));
  }
  function t_(t, e, i) {
    switch (e.tag) {
      case 3:
        Fa(e, e.stateNode.containerInfo), za(e, Ae, t.memoizedState.cache), yl();
        break;
      case 27:
      case 5:
        Fo(e);
        break;
      case 4:
        Fa(e, e.stateNode.containerInfo);
        break;
      case 10:
        za(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, af(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Na(e), e.flags |= 128, null;
          a = xl(
            t,
            e,
            i,
            !1
          );
          var o = e.child.childLanes;
          return a || (i & o) !== 0 ? $m(t, e, i) : (Na(e), t = Vi(
            t,
            e,
            i
          ), t !== null ? t.sibling : null);
        }
        Na(e);
        break;
      case 19:
        if (e.flags & 128)
          return Lf(
            t,
            e,
            i
          );
        if (o = (t.flags & 128) !== 0, a = (i & e.childLanes) !== 0, a || (xl(
          t,
          e,
          i,
          !1
        ), a = (i & e.childLanes) !== 0), o) {
          if (a)
            return Lf(
              t,
              e,
              i
            );
          e.flags |= 128;
        }
        if (o = e.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Yr(e, Xe.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Qm(
          t,
          e,
          i,
          e.pendingProps
        );
      case 24:
        za(e, Ae, t.memoizedState.cache);
    }
    return Vi(t, e, i);
  }
  function ip(t, e, i) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Me = !0;
      else {
        if (!Df(t, i) && (e.flags & 128) === 0)
          return Me = !1, t_(
            t,
            e,
            i
          );
        Me = (t.flags & 131072) !== 0;
      }
    else
      Me = !1, Ht && (e.flags & 1048576) !== 0 && Rd(e, _l, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = zl(e.elementType), e.type = t, typeof t == "function")
            Rr(t) ? (a = Ml(t, a), e.tag = 1, e = Fm(
              null,
              e,
              t,
              a,
              i
            )) : (e.tag = 0, e = Ef(
              null,
              e,
              t,
              a,
              i
            ));
          else {
            if (t != null) {
              var o = t.$$typeof;
              if (o === W) {
                e.tag = 11, e = Gm(
                  null,
                  e,
                  t,
                  a,
                  i
                );
                break t;
              } else if (o === Ft) {
                e.tag = 14, e = Vm(
                  null,
                  e,
                  t,
                  a,
                  i
                );
                break t;
              } else if (o === oe) {
                e.tag = 10, e.type = t, e = np(
                  null,
                  e,
                  i
                );
                break t;
              }
            }
            throw e = Ut(t) || t, Error(p(306, e, ""));
          }
        }
        return e;
      case 0:
        return Ef(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 1:
        return a = e.type, o = Ml(
          a,
          e.pendingProps
        ), Fm(
          t,
          e,
          a,
          o,
          i
        );
      case 3:
        t: {
          if (Fa(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(p(387));
          a = e.pendingProps;
          var r = e.memoizedState;
          o = r.element, Wc(t, e), qr(e, a, null, i);
          var f = e.memoizedState;
          if (a = f.cache, za(e, Ae, a), a !== r.cache && Xc(
            e,
            [Ae],
            i,
            !0
          ), Pr(), a = f.element, r.isDehydrated)
            if (r = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, e.updateQueue.baseState = r, e.memoizedState = r, e.flags & 256) {
              e = Wm(
                t,
                e,
                a,
                i
              );
              break t;
            } else if (a !== o) {
              o = bn(
                Error(p(424)),
                e
              ), jr(o), e = Wm(
                t,
                e,
                a,
                i
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (he = Qn(t.firstChild), ke = e, Ht = !0, Ta = null, Vn = !0, i = Qd(
                e,
                null,
                a,
                i
              ), e.child = i; i; )
                i.flags = i.flags & -3 | 134221824, i = i.sibling;
            }
          else {
            if (yl(), a === o) {
              e = Vi(
                t,
                e,
                i
              );
              break t;
            }
            De(t, e, a, i);
          }
          e = e.child;
        }
        return e;
      case 26:
        return wo(t, e), t === null ? (i = Og(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = i : Ht || (e.stateNode = rg(
          e.type,
          e.pendingProps,
          Re.current,
          e
        )) : e.memoizedState = Og(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Fo(e), t === null && Ht && (a = e.stateNode = wg(
          e.type,
          e.pendingProps,
          Re.current
        ), ke = e, Vn = !0, o = he, Za(e.type) ? (Mh = o, he = Qn(a.firstChild)) : he = o), De(
          t,
          e,
          e.pendingProps.children,
          i
        ), wo(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && Ht && ((o = a = he) && (a = I_(
          a,
          e.type,
          e.pendingProps,
          Vn
        ), a !== null ? (e.stateNode = a, ke = e, he = Qn(a.firstChild), Vn = !1, o = !0) : o = !1), o || wa(e)), Fo(e), o = e.type, r = e.pendingProps, f = t !== null ? t.memoizedProps : null, a = r.children, bh(o, r) ? a = null : f !== null && bh(o, f) && (e.flags |= 32), e.memoizedState !== null && (o = rf(
          t,
          e,
          Y0,
          null,
          null,
          i
        ), qo._currentValue = o), wo(t, e), De(t, e, a, i), e.child;
      case 6:
        return t === null && Ht && ((t = i = he) && (i = K_(
          i,
          e.pendingProps,
          Vn
        ), i !== null ? (e.stateNode = i, ke = e, he = null, t = !0) : t = !1), t || wa(e)), null;
      case 13:
        return $m(t, e, i);
      case 4:
        return Fa(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Al(
          e,
          null,
          a,
          i
        ) : De(t, e, a, i), e.child;
      case 11:
        return Gm(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 7:
        return a = e.pendingProps, wo(t, e), De(t, e, a, i), e.child;
      case 8:
        return De(
          t,
          e,
          e.pendingProps.children,
          i
        ), e.child;
      case 12:
        return De(
          t,
          e,
          e.pendingProps.children,
          i
        ), e.child;
      case 10:
        return np(t, e, i);
      case 9:
        return o = e.type._context, a = e.pendingProps.children, Sl(e), o = Ge(o), a = a(o), e.flags |= 1, De(t, e, a, i), e.child;
      case 14:
        return Vm(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 15:
        return Xm(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 19:
        return Lf(t, e, i);
      case 31:
        return W0(t, e, i);
      case 22:
        return Qm(
          t,
          e,
          i,
          e.pendingProps
        );
      case 24:
        return Sl(e), a = Ge(Ae), t === null ? (o = Kc(), o === null && (o = fe, r = Qc(), o.pooledCache = r, r.refCount++, r !== null && (o.pooledCacheLanes |= i), o = r), e.memoizedState = { parent: a, cache: o }, Fc(e), za(e, Ae, o)) : ((t.lanes & i) !== 0 && (Wc(t, e), qr(e, null, null, i), Pr()), o = t.memoizedState, r = e.memoizedState, o.parent !== a ? (o = { parent: a, cache: a }, e.memoizedState = o, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = o), za(e, Ae, a)) : (a = r.cache, za(e, Ae, a), a !== o.cache && Xc(
          e,
          [Ae],
          i,
          !0
        ))), De(
          t,
          e,
          e.pendingProps.children,
          i
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : Ht && tu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : wo(t, e), De(t, e, a.children, i), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(p(156, e.tag));
  }
  function Xi(t) {
    t.flags |= 4;
  }
  function Rf(t, e, i, a, o) {
    var r;
    if ((r = (t.mode & 32) !== 0) && (r = i === null ? Lg(e, a) : Lg(e, a) && (a.src !== i.src || a.srcSet !== i.srcSet)), r) {
      if (t.flags |= 16777216, (o & 335544128) === o)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (kp()) t.flags |= 8192;
        else
          throw El = ru, Jc;
    } else t.flags &= -16777217;
  }
  function ap(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Dg(e))
      if (kp()) t.flags |= 8192;
      else
        throw El = ru, Jc;
  }
  function Eu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? ar() : 536870912, t.lanes |= e, Mo |= e);
  }
  function Ir(t, e) {
    if (!Ht)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var i = t.tail, a = null; i !== null; )
            i.alternate !== null && (a = i), i = i.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, i = null; e !== null; )
            e.alternate !== null && (i = e), e = e.sibling;
          i === null ? t.tail = null : i.sibling = null;
      }
  }
  function de(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, i = 0, a = 0;
    if (e)
      for (var o = t.child; o !== null; )
        i |= o.lanes | o.childLanes, a |= o.subtreeFlags & 1206910976, a |= o.flags & 1206910976, o.return = t, o = o.sibling;
    else
      for (o = t.child; o !== null; )
        i |= o.lanes | o.childLanes, a |= o.subtreeFlags, a |= o.flags, o.return = t, o = o.sibling;
    return t.subtreeFlags |= a, t.childLanes = i, e;
  }
  function e_(t, e, i) {
    var a = e.pendingProps;
    switch (qc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return de(e), null;
      case 1:
        return de(e), null;
      case 3:
        return i = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), qi(Ae), $i(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (t === null || t.child === null) && (vo(e) ? Xi(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Gc())), de(e), null;
      case 26:
        var o = e.type, r = e.memoizedState;
        return t === null ? (Xi(e), r !== null ? (de(e), ap(e, r)) : (de(e), Rf(
          e,
          o,
          null,
          a,
          i
        ))) : r ? r !== t.memoizedState ? (Xi(e), de(e), ap(e, r)) : (de(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Xi(e), de(e), Rf(
          e,
          o,
          t,
          a,
          i
        )), null;
      case 27:
        if (ta(e), i = Re.current, o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Xi(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(p(166));
            return de(e), e.subtreeFlags &= -33554433, null;
          }
          t = ce.current, vo(e) ? Bd(e) : (t = wg(o, a, i), e.stateNode = t, Xi(e));
        }
        return de(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (ta(e), o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Xi(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(p(166));
            return de(e), e.subtreeFlags &= -33554433, null;
          }
          if (r = ce.current, vo(e))
            Bd(e);
          else {
            var f = ls(
              Re.current
            );
            switch (r) {
              case 1:
                r = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  o
                );
                break;
              case 2:
                r = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  o
                );
                break;
              default:
                switch (o) {
                  case "svg":
                    r = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      o
                    );
                    break;
                  case "math":
                    r = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o
                    );
                    break;
                  case "script":
                    r = f.createElement("div"), r.innerHTML = "<script><\/script>", r = r.removeChild(
                      r.firstChild
                    );
                    break;
                  case "select":
                    r = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? r.multiple = !0 : a.size && (r.size = a.size);
                    break;
                  default:
                    r = typeof a.is == "string" ? f.createElement(o, { is: a.is }) : f.createElement(o);
                }
            }
            r[Ne] = e, r[je] = a;
            t: for (f = e.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                r.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === e) break t;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === e)
                  break t;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            e.stateNode = r;
            t: switch (Ie(r, o, a), o) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Xi(e);
          }
        }
        return de(e), e.subtreeFlags &= -33554433, Rf(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          i
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Xi(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(p(166));
          if (t = Re.current, vo(e)) {
            if (t = e.stateNode, i = e.memoizedProps, a = null, o = ke, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  a = o.memoizedProps;
              }
            t[Ne] = e, t = !!(t.nodeValue === i || a !== null && a.suppressHydrationWarning === !0 || ig(t.nodeValue, i)), t || wa(e, !0);
          } else
            t = ls(t).createTextNode(
              a
            ), t[Ne] = e, e.stateNode = t;
        }
        return de(e), null;
      case 31:
        if (i = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = vo(e), i !== null) {
            if (t === null) {
              if (!a) throw Error(p(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(557));
              t[Ne] = e;
            } else
              yl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            de(e), t = !1;
          } else
            i = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), t = !0;
          if (!t)
            return e.flags & 256 ? (En(e), e) : (En(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(p(558));
        }
        return de(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (o = vo(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!o) throw Error(p(318));
              if (o = e.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(p(317));
              o[Ne] = e;
            } else
              yl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            de(e), o = !1;
          } else
            o = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return e.flags & 256 ? (En(e), e) : (En(e), null);
        }
        return En(e), (e.flags & 128) !== 0 ? (e.lanes = i, e) : (i = a !== null, t = t !== null && t.memoizedState !== null, i && (a = e.child, o = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (o = a.alternate.memoizedState.cachePool.pool), r = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (r = a.memoizedState.cachePool.pool), r !== o && (a.flags |= 2048)), i !== t && i && (e.child.flags |= 8192), Eu(e, e.updateQueue), de(e), null);
      case 4:
        return $i(), t === null && ph(e.stateNode.containerInfo), e.flags |= 67108864, de(e), null;
      case 10:
        return qi(e.type), de(e), null;
      case 19:
        if (lf(e), a = e.memoizedState, a === null) return de(e), null;
        if (o = (e.flags & 128) !== 0, r = a.rendering, r === null)
          if (o) Ir(a, !1);
          else {
            if (Te !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (r = fu(t), r !== null) {
                  for (e.flags |= 128, Ir(a, !1), t = r.updateQueue, e.updateQueue = t, Eu(e, t), e.subtreeFlags = 0, t = i, i = e.child; i !== null; )
                    Ws(i, t), i = i.sibling;
                  return Yr(
                    e,
                    Xe.current & 1 | 2
                  ), Ht && Zi(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && an() > ku && (e.flags |= 128, o = !0, Ir(a, !1), e.lanes = 4194304);
          }
        else {
          if (!o)
            if (t = fu(r), t !== null) {
              if (e.flags |= 128, o = !0, t = t.updateQueue, e.updateQueue = t, Eu(e, t), Ir(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !r.alternate && !Ht)
                return de(e), null;
            } else
              2 * an() - a.renderingStartTime > ku && i !== 536870912 && (e.flags |= 128, o = !0, Ir(a, !1), e.lanes = 4194304);
          a.isBackwards ? (r.sibling = e.child, e.child = r) : (t = a.last, t !== null ? t.sibling = r : e.child = r, a.last = r);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (i = t; i !== null; ) {
              if (i.alternate !== null) {
                i = !1;
                break t;
              }
              i = i.sibling;
            }
            i = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = an(), t.sibling = null, r = Xe.current, r = o ? r & 1 | 2 : r & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !i || Ht ? Yr(e, r) : (i = r, dt(Ve, e), dt(Xe, i), $e === null && ($e = e)), Ht && Zi(e, a.treeForkCount), t;
        }
        return de(e), null;
      case 22:
      case 23:
        return En(e), nf(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (i & 536870912) !== 0 && (e.flags & 128) === 0 && (de(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : de(e), i = e.updateQueue, i !== null && Eu(e, i.retryQueue), i = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== i && (e.flags |= 2048), t !== null && it(wl), null;
      case 24:
        return i = null, t !== null && (i = t.memoizedState.cache), e.memoizedState.cache !== i && (e.flags |= 2048), qi(Ae), de(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, de(e), null;
    }
    throw Error(p(156, e.tag));
  }
  function n_(t, e) {
    switch (qc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return qi(Ae), $i(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return ta(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (En(e), e.alternate === null)
            throw Error(p(340));
          yl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (En(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(p(340));
          yl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return lf(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return $i(), null;
      case 10:
        return qi(e.type), null;
      case 22:
      case 23:
        return En(e), nf(), t !== null && it(wl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return qi(Ae), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function lp(t, e) {
    switch (qc(e), e.tag) {
      case 3:
        qi(Ae), $i();
        break;
      case 26:
      case 27:
      case 5:
        ta(e);
        break;
      case 4:
        $i();
        break;
      case 31:
        e.memoizedState !== null && En(e);
        break;
      case 13:
        En(e);
        break;
      case 19:
        lf(e);
        break;
      case 10:
        qi(e.type);
        break;
      case 22:
      case 23:
        En(e), nf(), t !== null && it(wl);
        break;
      case 24:
        qi(Ae);
    }
  }
  function Kr(t, e) {
    try {
      var i = e.updateQueue, a = i !== null ? i.lastEffect : null;
      if (a !== null) {
        var o = a.next;
        i = o;
        do {
          if ((i.tag & t) === t) {
            a = void 0;
            var r = i.create, f = i.inst;
            a = r(), f.destroy = a;
          }
          i = i.next;
        } while (i !== o);
      }
    } catch (g) {
      ae(e, e.return, g);
    }
  }
  function Da(t, e, i) {
    try {
      var a = e.updateQueue, o = a !== null ? a.lastEffect : null;
      if (o !== null) {
        var r = o.next;
        a = r;
        do {
          if ((a.tag & t) === t) {
            var f = a.inst, g = f.destroy;
            if (g !== void 0) {
              f.destroy = void 0, o = e;
              var y = i, M = g;
              try {
                M();
              } catch (R) {
                ae(
                  o,
                  y,
                  R
                );
              }
            }
          }
          a = a.next;
        } while (a !== r);
      }
    } catch (R) {
      ae(e, e.return, R);
    }
  }
  function op(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var i = t.stateNode;
      try {
        Kd(e, i);
      } catch (a) {
        ae(t, t.return, a);
      }
    }
  }
  function rp(t, e, i) {
    i.props = Ml(
      t.type,
      t.memoizedProps
    ), i.state = t.memoizedState;
    try {
      i.componentWillUnmount();
    } catch (a) {
      ae(t, e, a);
    }
  }
  function _i(t, e) {
    try {
      var i = t.ref;
      if (i !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var o = t.stateNode, r = s(t.memoizedProps, o);
            (o.ref === null || o.ref.name !== r) && (o.ref = mg(r)), a = o.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var f = new Nn(t);
              T(
                t.child,
                !1,
                X_,
                f,
                void 0,
                void 0
              ), t.stateNode = f;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof i == "function" ? t.refCleanup = i(a) : i.current = a;
      }
    } catch (g) {
      ae(t, e, g);
    }
  }
  function Qe(t, e) {
    var i = t.ref, a = t.refCleanup;
    if (i !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (o) {
          ae(t, e, o);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof i == "function")
        try {
          i(null);
        } catch (o) {
          ae(t, e, o);
        }
      else i.current = null;
  }
  function Au(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var i = 0; i < e.length; i++)
        bg(
          t.stateNode,
          e[i]
        );
  }
  function sp(t) {
    for (var e = t.return; e !== null && (Bf(e) && bg(t.stateNode, e.stateNode), !jf(e)); )
      e = e.return;
  }
  function Jr(t) {
    for (var e = t.return; e !== null && (Bf(e) && Q_(t.stateNode, e.stateNode), !jf(e)); )
      e = e.return;
  }
  function jf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Bf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Uf(t) {
    var e = t.type, i = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          i.autoFocus && a.focus();
          break t;
        case "img":
          i.src ? a.src = i.src : i.srcSet && (a.srcset = i.srcSet);
      }
    } catch (o) {
      ae(t, t.return, o);
    }
  }
  function kf(t, e, i) {
    try {
      var a = t.stateNode;
      O_(a, t.type, i, e), a[je] = e;
    } catch (o) {
      ae(t, t.return, o);
    }
  }
  function up(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Za(t.type) || t.tag === 4;
  }
  function Hf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || up(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Za(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Zf(t, e, i, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(o, e) : (e = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, e.appendChild(o), i = i._reactRootContainer, i != null || e.onclick !== null || (e.onclick = zn)), Au(t, a), Gt = !0;
    else if (o !== 4 && (o === 27 && (Au(t, a), a = null, Za(t.type) && (i = t.stateNode, e = null)), t = t.child, t !== null))
      for (Zf(
        t,
        e,
        i,
        a
      ), t = t.sibling; t !== null; )
        Zf(
          t,
          e,
          i,
          a
        ), t = t.sibling;
  }
  function Ou(t, e, i, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? i.insertBefore(o, e) : i.appendChild(o), Au(t, a), Gt = !0;
    else if (o !== 4 && (o === 27 && (Au(t, a), a = null, Za(t.type) && (i = t.stateNode)), t = t.child, t !== null))
      for (Ou(
        t,
        e,
        i,
        a
      ), t = t.sibling; t !== null; )
        Ou(
          t,
          e,
          i,
          a
        ), t = t.sibling;
  }
  function cp(t) {
    var e = t.stateNode, i = t.memoizedProps;
    try {
      for (var a = t.type, o = e.attributes; o.length; )
        e.removeAttributeNode(o[0]);
      Ie(e, a, i), e[Ne] = t, e[je] = i;
    } catch (r) {
      ae(t, t.return, r);
    }
  }
  var Mu = !1, An = null;
  function fp(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Mu = !0);
  }
  var yi = null;
  function hp() {
    var t = yi;
    return yi = null, t;
  }
  var xn = 0;
  function zo(t, e, i, a, o) {
    return xn = 0, dp(
      t.child,
      e,
      i,
      a,
      o
    );
  }
  function dp(t, e, i, a, o) {
    for (var r = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (a !== null) {
          var g = Th(f);
          a.push(g), g.view && (r = !0);
        } else
          r || Th(f).view && (r = !0);
        Mu = !0, hg(
          f,
          xn === 0 ? e : e + "_" + xn,
          i
        ), xn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o || dp(
        t.child,
        e,
        i,
        a,
        o
      ) && (r = !0));
      t = t.sibling;
    }
    return r;
  }
  function bi(t, e) {
    for (; t !== null; )
      t.tag === 5 ? dg(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || bi(
        t.child,
        e
      )), t = t.sibling;
  }
  function Cu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Cu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(p(544));
          var i = e.name;
          e = h(e.default, e.share), e !== "none" && (zo(
            t,
            i,
            e,
            null,
            !1
          ) || bi(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Pf(t, e) {
    if (t.tag === 30) {
      var i = t.stateNode, a = t.memoizedProps, o = s(a, i), r = h(
        a.default,
        i.paired ? a.share : a.enter
      );
      r !== "none" ? zo(t, o, r, null, !1) ? (Cu(t), i.paired || e || Do(t, a.onEnter)) : bi(t.child, !1) : Cu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Pf(t, e), t = t.sibling;
    else Cu(t);
  }
  function qf(t) {
    if (An !== null && An.size !== 0) {
      var e = An;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var i = t.memoizedProps, a = i.name;
              if (a != null && a !== "auto") {
                var o = e.get(a);
                if (o !== void 0) {
                  var r = h(
                    i.default,
                    i.share
                  );
                  if (r !== "none" && (zo(
                    t,
                    a,
                    r,
                    null,
                    !1
                  ) ? (r = t.stateNode, o.paired = r, r.paired = o, Do(t, i.onShare)) : bi(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            qf(t);
          }
          t = t.sibling;
        }
    }
  }
  function Yf(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, i = s(e, t.stateNode), a = An !== null ? An.get(i) : void 0, o = h(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      o !== "none" && (zo(t, i, o, null, !1) ? a !== void 0 ? (o = t.stateNode, a.paired = o, o.paired = a, An.delete(i), Do(t, e.onShare)) : Do(t, e.onExit) : bi(t.child, !1)), An !== null && qf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Yf(t), t = t.sibling;
    else
      An !== null && qf(t);
  }
  function mp(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, i = s(e, t.stateNode);
        e = h(e.default, e.update), t.flags &= -5, e !== "none" && zo(
          t,
          i,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && mp(t);
      t = t.sibling;
    }
  }
  function Gf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, bi(t.child, !1));
          }
          Gf(t);
        }
        t = t.sibling;
      }
  }
  function Nu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, bi(t.child, !1), Gf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Nu(t), t = t.sibling;
    else Gf(t);
  }
  function pp(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? bi(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && pp(t), t = t.sibling;
  }
  function Vf(t, e, i, a, o, r, f) {
    for (var g = !1; e !== null; ) {
      if (e.tag === 5) {
        var y = e.stateNode;
        if (r !== null && xn < r.length) {
          var M = r[xn], R = Th(y);
          (M.view || R.view) && (g = !0);
          var Y;
          if (Y = (t.flags & 4) === 0)
            if (R.clip) Y = !0;
            else {
              Y = M.rect;
              var A = R.rect;
              Y = Y.y !== A.y || Y.x !== A.x || Y.height !== A.height || Y.width !== A.width;
            }
          Y && (t.flags |= 4), R.abs ? R = !M.abs : (M = M.rect, R = R.rect, R = M.height !== R.height || M.width !== R.width), R && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && hg(
          y,
          xn === 0 ? i : i + "_" + xn,
          o
        ), g && (t.flags & 4) !== 0 || (yi === null && (yi = []), yi.push(
          y,
          xn === 0 ? a : a + "_" + xn,
          e.memoizedProps
        )), xn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && f ? t.flags |= e.flags & 32 : Vf(
        t,
        e.child,
        i,
        a,
        o,
        r,
        f
      ) && (g = !0));
      e = e.sibling;
    }
    return g;
  }
  function gp(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var i = t.memoizedProps, a = t.stateNode, o = s(i, a), r = h(i.default, i.update), f;
        f = t.memoizedState, t.memoizedState = null, a = t;
        var g = t.child;
        xn = 0, o = Vf(
          a,
          g,
          o,
          o,
          r,
          f,
          !1
        ), (t.flags & 4) !== 0 && o && Do(t, i.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && gp(t);
      t = t.sibling;
    }
  }
  var He = !1, $t = !1, xi = !1, Xf = !1, vp = typeof WeakSet == "function" ? WeakSet : Set, Ze = null, Si = !1, Fr = !1, Lu = !1, Qf = !1;
  function i_(t, e, i) {
    if (t = t.containerInfo, _h = Yo, t = Er(t), ho(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var o = a.getSelection && a.getSelection();
          if (o && o.rangeCount !== 0) {
            a = o.anchorNode;
            var r = o.anchorOffset, f = o.focusNode;
            o = o.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break t;
            }
            var g = 0, y = -1, M = -1, R = 0, Y = 0, A = t, D = null;
            e: for (; ; ) {
              for (var at; A !== a || r !== 0 && A.nodeType !== 3 || (y = g + r), A !== f || o !== 0 && A.nodeType !== 3 || (M = g + o), A.nodeType === 3 && (g += A.nodeValue.length), (at = A.firstChild) !== null; )
                D = A, A = at;
              for (; ; ) {
                if (A === t) break e;
                if (D === a && ++R === r && (y = g), D === f && ++Y === o && (M = g), (at = A.nextSibling) !== null) break;
                A = D, D = A.parentNode;
              }
              A = at;
            }
            a = y === -1 || M === -1 ? null : { start: y, end: M };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (yh = { focusedElem: t, selectionRange: a }, Yo = !1, i = (i & 335544064) === i, Ze = e, e = i ? 9270 : 1024; Ze !== null; ) {
      if (t = Ze, i && (a = t.deletions, a !== null))
        for (r = 0; r < a.length; r++)
          i && Yf(a[r]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        i && fp(t), Du(i);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && i && Yf(a), Du(i);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            i && fp(t), Du(i);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Ze = a) : (i && mp(t), Du(i));
      }
    }
    An = null;
  }
  function Du(t) {
    for (; Ze !== null; ) {
      var e = Ze, i = t, a = e.alternate, o = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((o & 1024) !== 0 && a !== null) {
            i = void 0, o = a.memoizedProps, a = a.memoizedState;
            var r = e.stateNode;
            try {
              var f = Ml(
                e.type,
                o
              );
              i = r.getSnapshotBeforeUpdate(
                f,
                a
              ), r.__reactInternalSnapshotBeforeUpdate = i;
            } catch (g) {
              ae(e, e.return, g);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, i = a.nodeType, i === 9)
              Eh(a);
            else if (i === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Eh(a);
                  break;
                default:
                  a.textContent = "";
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
        case 30:
          i && a !== null && (i = s(
            a.memoizedProps,
            a.stateNode
          ), o = e.memoizedProps, o = h(o.default, o.update), o !== "none" && zo(
            a,
            i,
            o,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((o & 1024) !== 0) throw Error(p(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, Ze = a;
        break;
      }
      Ze = e.return;
    }
  }
  function _p(t, e, i) {
    var a = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        Ti(t, i), a & 4 && Kr(5, i);
        break;
      case 1:
        if (Ti(t, i), a & 4)
          if (t = i.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (f) {
              ae(i, i.return, f);
            }
          else {
            var o = Ml(
              i.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                o,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              ae(
                i,
                i.return,
                f
              );
            }
          }
        a & 64 && op(i), a & 512 && _i(i, i.return);
        break;
      case 3:
        if (Ti(t, i), a & 64 && (t = i.updateQueue, t !== null)) {
          if (e = null, i.child !== null)
            switch (i.child.tag) {
              case 27:
              case 5:
                e = i.child.stateNode;
                break;
              case 1:
                e = i.child.stateNode;
            }
          try {
            Kd(t, e);
          } catch (f) {
            ae(i, i.return, f);
          }
        }
        break;
      case 27:
        e === null && a & 4 && cp(i);
      case 26:
      case 5:
        Ti(t, i), e === null && a & 4 && Uf(i), a & 512 && _i(i, i.return);
        break;
      case 12:
        Ti(t, i);
        break;
      case 31:
        Ti(t, i), a & 4 && Sp(t, i);
        break;
      case 13:
        Ti(t, i), a & 4 && Tp(t, i), a & 64 && (t = i.memoizedState, t !== null && (t = t.dehydrated, t !== null && (i = p_.bind(
          null,
          i
        ), J_(t, i))));
        break;
      case 22:
        if (a = i.memoizedState !== null || He, !a) {
          var r = e !== null && e.memoizedState !== null || $t;
          e = He, o = $t, He = a, ($t = r) && !o ? (a = 2, (i.subtreeFlags & 8772) !== 0 && (a |= 1), ai(
            t,
            i,
            a
          )) : Ti(t, i), He = e, $t = o;
        }
        break;
      case 30:
        Ti(t, i), a & 512 && _i(i, i.return);
        break;
      case 7:
        a & 512 && _i(i, i.return);
      default:
        Ti(t, i);
    }
  }
  function If(t, e) {
    for (t = t.child; t !== null; )
      yp(t, e), t = t.sibling;
  }
  function yp(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var i = t.stateNode;
          if (e) {
            var a = i.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var o = t.stateNode, r = t.memoizedProps.style, f = r != null && r.hasOwnProperty("display") ? r.display : null;
            o.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (y) {
          ae(t, t.return, y);
        }
        Kf(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Gt = !0;
        } catch (y) {
          ae(t, t.return, y);
        }
        break;
      case 18:
        try {
          var g = t.stateNode;
          e ? fg(g, !0) : fg(t.stateNode, !1);
        } catch (y) {
          ae(t, t.return, y);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && If(t, e);
        break;
      default:
        If(t, e);
    }
  }
  function Kf(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var i = t, a = e;
          switch (i.tag) {
            case 4:
              yp(i, a);
              break t;
            case 22:
              i.memoizedState === null && Kf(i, a);
              break t;
            default:
              Kf(i, a);
          }
        }
        t = t.sibling;
      }
  }
  function bp(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, bp(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Jn(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var pe = null, Sn = !1;
  function ni(t, e, i) {
    for (i = i.child; i !== null; )
      xp(t, e, i), i = i.sibling;
  }
  function xp(t, e, i) {
    if (Pe && typeof Pe.onCommitFiberUnmount == "function")
      try {
        Pe.onCommitFiberUnmount(tl, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        $t || Qe(i, e), ni(
          t,
          e,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !$t && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        $t || Qe(i, e), Jr(i);
        var a = pe, o = Sn;
        Za(i.type) && (pe = i.stateNode, Sn = !1), ni(
          t,
          e,
          i
        ), zg(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), pe = a, Sn = o;
        break;
      case 5:
        $t || Qe(i, e), Jr(i);
      case 6:
        if (i.tag === 6 && Jr(i), a = pe, o = Sn, pe = null, ni(
          t,
          e,
          i
        ), pe = a, Sn = o, pe !== null)
          if (Sn)
            try {
              (pe.nodeType === 9 ? pe.body : pe.nodeName === "HTML" ? pe.ownerDocument.body : pe).removeChild(i.stateNode), Gt = !0;
            } catch (r) {
              ae(
                i,
                e,
                r
              );
            }
          else
            try {
              pe.removeChild(i.stateNode), Gt = !0;
            } catch (r) {
              ae(
                i,
                e,
                r
              );
            }
        break;
      case 18:
        pe !== null && (Sn ? (t = pe, cg(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          i.stateNode
        ), Go(t)) : cg(pe, i.stateNode));
        break;
      case 4:
        a = pe, o = Sn, pe = i.stateNode.containerInfo, Sn = !0, ni(
          t,
          e,
          i
        ), pe = a, Sn = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Da(2, i, e), $t || Da(4, i, e), ni(
          t,
          e,
          i
        );
        break;
      case 1:
        $t || (Qe(i, e), a = i.stateNode, typeof a.componentWillUnmount == "function" && rp(
          i,
          e,
          a
        )), ni(
          t,
          e,
          i
        );
        break;
      case 21:
        ni(
          t,
          e,
          i
        );
        break;
      case 22:
        $t = (a = $t) || i.memoizedState !== null, ni(
          t,
          e,
          i
        ), $t = a;
        break;
      case 30:
        Qe(i, e), ni(
          t,
          e,
          i
        );
        break;
      case 7:
        $t || Qe(i, e), ni(
          t,
          e,
          i
        );
        break;
      default:
        ni(
          t,
          e,
          i
        );
    }
  }
  function Sp(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Go(t);
      } catch (i) {
        ae(e, e.return, i);
      }
    }
  }
  function Tp(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Go(t);
      } catch (i) {
        ae(e, e.return, i);
      }
  }
  function a_(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new vp()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new vp()), e;
      default:
        throw Error(p(435, t.tag));
    }
  }
  function Ru(t, e) {
    var i = a_(t);
    e.forEach(function(a) {
      if (!i.has(a)) {
        i.add(a);
        var o = g_.bind(null, t, a);
        a.then(o, o);
      }
    });
  }
  function fn(t, e, i) {
    var a = e.deletions;
    if (a !== null)
      for (var o = 0; o < a.length; o++) {
        var r = a[o], f = t, g = e, y = g;
        t: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (Za(y.type)) {
                pe = y.stateNode, Sn = !1;
                break t;
              }
              break;
            case 5:
              pe = y.stateNode, Sn = !1;
              break t;
            case 3:
            case 4:
              pe = y.stateNode.containerInfo, Sn = !0;
              break t;
          }
          y = y.return;
        }
        if (pe === null) throw Error(p(160));
        xp(f, g, r), pe = null, Sn = !1, f = r.alternate, f !== null && (f.return = null), r.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        wp(e, t, i), e = e.sibling;
  }
  var ii = null;
  function wp(t, e, i) {
    var a = t.alternate, o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (o & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var r = 0; r < a.length; r++) {
            var f = a[r];
            f.ref.impl = f.nextImpl;
          }
        fn(e, t, i), hn(t), o & 4 && (Da(3, t, t.return), Kr(3, t), Da(5, t, t.return));
        break;
      case 1:
        fn(e, t, i), hn(t), o & 512 && ($t || a === null || Qe(a, a.return)), o & 64 && He && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (i = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = i === null ? e : i.concat(e))));
        break;
      case 26:
        if (r = ii, fn(e, t, i), hn(t), o & 512 && ($t || a === null || Qe(a, a.return)), o & 4)
          if (o = a !== null ? a.memoizedState : null, i = t.memoizedState, a === null)
            if (i === null)
              if (t.stateNode === null)
                if (He)
                  t.stateNode = rg(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, i = t.memoizedProps, o = r.ownerDocument || r;
                    e: switch (e) {
                      case "title":
                        a = o.getElementsByTagName("title")[0], (!a || a[ee] || a[Ne] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = o.createElement(e), o.head.insertBefore(
                          a,
                          o.querySelector("head > title")
                        )), Ie(a, e, i), a[Ne] = t, be(a), e = a;
                        break t;
                      case "link":
                        if (r = Ng(
                          "link",
                          "href",
                          o
                        ).get(e + (i.href || ""))) {
                          for (f = 0; f < r.length; f++)
                            if (a = r[f], a.getAttribute("href") === (i.href == null || i.href === "" ? null : i.href) && a.getAttribute("rel") === (i.rel == null ? null : i.rel) && a.getAttribute("title") === (i.title == null ? null : i.title) && a.getAttribute("crossorigin") === (i.crossOrigin == null ? null : i.crossOrigin)) {
                              r.splice(f, 1);
                              break e;
                            }
                        }
                        a = o.createElement(e), Ie(a, e, i), o.head.appendChild(a);
                        break;
                      case "meta":
                        if (r = Ng(
                          "meta",
                          "content",
                          o
                        ).get(e + (i.content || ""))) {
                          for (f = 0; f < r.length; f++)
                            if (a = r[f], a.getAttribute("content") === (i.content == null ? null : "" + i.content) && a.getAttribute("name") === (i.name == null ? null : i.name) && a.getAttribute("property") === (i.property == null ? null : i.property) && a.getAttribute("http-equiv") === (i.httpEquiv == null ? null : i.httpEquiv) && a.getAttribute("charset") === (i.charSet == null ? null : i.charSet)) {
                              r.splice(f, 1);
                              break e;
                            }
                        }
                        a = o.createElement(e), Ie(a, e, i), o.head.appendChild(a);
                        break;
                      default:
                        throw Error(p(468, e));
                    }
                    a[Ne] = t, be(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                He || Dh(r, t.type, t.stateNode);
            else
              t.stateNode = Cg(
                r,
                i,
                t.memoizedProps
              );
          else
            o !== i ? (o === null ? (e = a.stateNode, e === null || $t || e.parentNode.removeChild(e)) : o.count--, i === null ? He || Dh(r, t.type, t.stateNode) : Cg(r, i, t.memoizedProps)) : i === null && t.stateNode !== null && kf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        fn(e, t, i), hn(t), o & 512 && ($t || a === null || Qe(a, a.return)), a !== null && o & 4 && kf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (r = xi, xi = !1, fn(e, t, i), xi = r, hn(t), o & 512 && ($t || a === null || Qe(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            vn(e, ""), Gt = !0;
          } catch (R) {
            ae(t, t.return, R);
          }
        }
        o & 4 && t.stateNode != null && (e = t.memoizedProps, kf(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), o & 1024 && (Xf = !0);
        break;
      case 6:
        if (fn(e, t, i), hn(t), o & 4) {
          if (t.stateNode === null)
            throw Error(p(162));
          e = t.memoizedProps, i = t.stateNode;
          try {
            i.nodeValue = e, Gt = !0;
          } catch (R) {
            ae(t, t.return, R);
          }
        }
        break;
      case 3:
        if (Gt = !1, Ku = null, r = ii, ii = os(e.containerInfo), fn(e, t, i), ii = r, hn(t), o & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Go(e.containerInfo);
          } catch (R) {
            ae(t, t.return, R);
          }
        Xf && (Xf = !1, zp(t)), Gt = !1;
        break;
      case 4:
        o = xi, xi = He, a = aa(), r = ii, ii = os(
          t.stateNode.containerInfo
        ), fn(e, t, i), hn(t), ii = r, Gt && Fr && (Lu = !0), Gt = a, xi = o;
        break;
      case 12:
        fn(e, t, i), hn(t);
        break;
      case 31:
        fn(e, t, i), hn(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ru(t, e)));
        break;
      case 13:
        fn(e, t, i), hn(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Uu = an()), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ru(t, e)));
        break;
      case 22:
        r = t.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var g = He, y = $t, M = xi;
        He = g || r, xi = M || r, $t = y || f, fn(e, t, i), $t = y, xi = M, He = g, hn(t), o & 8192 && (e = t.stateNode, e._visibility = r ? e._visibility & -2 : e._visibility | 1, !r || a === null || f || He || $t || (e = f || $t, i = He, a = $t, He = r || He, $t = e, Ra(t, 2), He = i, $t = a), !r && xi || If(t, r)), o & 4 && (e = t.updateQueue, e !== null && (i = e.retryQueue, i !== null && (e.retryQueue = null, Ru(t, i))));
        break;
      case 19:
        fn(e, t, i), hn(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ru(t, e)));
        break;
      case 30:
        o & 512 && ($t || a === null || Qe(a, a.return)), o = aa(), r = Fr, f = (i & 335544064) === i, g = t.memoizedProps, Fr = f && h(
          g.default,
          g.update
        ) !== "none", fn(e, t, i), hn(t), f && a !== null && Gt && (t.flags |= 4), Fr = r, Gt = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && ($t || a === null || Qe(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        fn(e, t, i), hn(t);
    }
  }
  function hn(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var i, a = t.return; a !== null; ) {
          if (up(a)) {
            i = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var o = t.return; o !== null; ) {
          if (Bf(o)) {
            var r = o.stateNode;
            a === null ? a = [r] : a.push(r);
          }
          if (jf(o)) break;
          o = o.return;
        }
        var f = a;
        if (i == null) throw Error(p(160));
        switch (i.tag) {
          case 27:
            var g = i.stateNode, y = Hf(t);
            Ou(
              t,
              y,
              g,
              f
            );
            break;
          case 5:
            var M = i.stateNode;
            i.flags & 32 && (vn(M, ""), i.flags &= -33);
            var R = Hf(t);
            Ou(
              t,
              R,
              M,
              f
            );
            break;
          case 3:
          case 4:
            var Y = i.stateNode.containerInfo, A = Hf(t);
            Zf(
              t,
              A,
              Y,
              f
            );
            break;
          default:
            throw Error(p(161));
        }
      } catch (D) {
        ae(t, t.return, D);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function zp(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        zp(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Yo = !0, e.reset(), Yo = !1), t = t.sibling;
      }
  }
  function Eo(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Ep(e, t), e = e.sibling;
    else gp(e);
  }
  function Ep(t, e) {
    var i = t.alternate;
    if (i === null) Pf(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Qf = Si = !1, hp(), Eo(e, t), !Si && !Lu) {
            if (t = yi, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                i = t[a];
                var o = t[a + 1];
                dg(i, t[a + 2]), i = i.ownerDocument.documentElement, i !== null && i.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + o + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Qf = !0;
          }
          yi = null;
          break;
        case 5:
          Eo(e, t);
          break;
        case 4:
          a = Si, Si = !1, Eo(e, t), Si && (Lu = !0), Si = a;
          break;
        case 22:
          t.memoizedState === null && (i.memoizedState !== null ? Pf(t, !1) : Eo(e, t));
          break;
        case 30:
          a = Si, o = hp(), Si = !1, Eo(e, t), Si && (t.flags |= 4);
          var r = t.memoizedProps, f = t.stateNode;
          e = s(r, f), f = s(i.memoizedProps, f);
          var g = h(r.default, r.update);
          g === "none" ? e = !1 : (r = i.memoizedState, i.memoizedState = null, i = t.child, xn = 0, e = Vf(
            t,
            i,
            e,
            f,
            g,
            r,
            !0
          ), xn !== (r === null ? 0 : r.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Do(
            t,
            t.memoizedProps.onUpdate
          ), yi = o) : o !== null && (o.push.apply(o, yi), yi = o), Si = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Eo(e, t);
      }
  }
  function Ti(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        _p(t, e.alternate, e), e = e.sibling;
  }
  function Ra(t, e) {
    for (t = t.child; t !== null; ) {
      var i = t, a = e;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Da(4, i, i.return), Ra(
            i,
            a
          );
          break;
        case 1:
          Qe(i, i.return);
          var o = i.stateNode;
          typeof o.componentWillUnmount == "function" && rp(
            i,
            i.return,
            o
          ), Ra(
            i,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && zg(
            i.stateNode,
            i.type,
            i.memoizedProps
          );
        case 5:
          Qe(i, i.return), i.tag !== 5 && i.tag !== 27 || Jr(i), Ra(
            i,
            a
          );
          break;
        case 6:
          Jr(i);
          break;
        case 26:
          Qe(i, i.return), o = i.stateNode, i.memoizedState !== null || o === null || $t || o.parentNode.removeChild(o), Ra(
            i,
            a
          );
          break;
        case 22:
          i.memoizedState === null && Ra(
            i,
            a
          );
          break;
        case 30:
          Qe(i, i.return), Ra(
            i,
            a
          );
          break;
        case 7:
          Qe(i, i.return);
        default:
          Ra(
            i,
            a
          );
      }
      t = t.sibling;
    }
  }
  function ai(t, e, i) {
    for (i = (e.subtreeFlags & 8772) !== 0 ? i : i & -2, e = e.child; e !== null; ) {
      var a = e.alternate, o = t, r = e, f = r.flags, g = (i & 1) !== 0;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          ai(
            o,
            r,
            i
          ), Kr(4, r);
          break;
        case 1:
          if (ai(
            o,
            r,
            i
          ), a = r, o = a.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (R) {
              ae(a, a.return, R);
            }
          if (a = r, o = a.updateQueue, o !== null) {
            var y = a.stateNode;
            try {
              var M = o.shared.hiddenCallbacks;
              if (M !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < M.length; o++)
                  Id(M[o], y);
            } catch (R) {
              ae(a, a.return, R);
            }
          }
          g && f & 64 && op(r), _i(r, r.return);
          break;
        case 27:
          (i & 2) !== 0 && cp(r);
        case 5:
          r.tag !== 5 && r.tag !== 27 || sp(r), ai(
            o,
            r,
            i
          ), g && a === null && f & 4 && Uf(r), _i(r, r.return);
          break;
        case 6:
          sp(r);
          break;
        case 26:
          y = r.stateNode, r.memoizedState !== null || y === null || He || Dh(
            os(y.ownerDocument),
            r.type,
            y
          ), ai(
            o,
            r,
            i
          ), g && a === null && f & 4 && Uf(r), _i(r, r.return);
          break;
        case 12:
          ai(
            o,
            r,
            i
          );
          break;
        case 31:
          ai(
            o,
            r,
            i
          ), g && f & 4 && Sp(o, r);
          break;
        case 13:
          ai(
            o,
            r,
            i
          ), g && f & 4 && Tp(o, r);
          break;
        case 22:
          r.memoizedState === null && ai(
            o,
            r,
            i
          ), _i(r, r.return);
          break;
        case 30:
          ai(
            o,
            r,
            i
          ), _i(r, r.return);
          break;
        case 7:
          _i(r, r.return);
        default:
          ai(
            o,
            r,
            i
          );
      }
      e = e.sibling;
    }
  }
  function Jf(t, e) {
    var i = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== i && (t != null && t.refCount++, i != null && Br(i));
  }
  function Ff(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Br(t));
  }
  function Xn(t, e, i, a) {
    var o = (i & 335544064) === i;
    if (e.subtreeFlags & (o ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Ap(
          t,
          e,
          i,
          a
        ), e = e.sibling;
    else o && pp(e);
  }
  function Ap(t, e, i, a) {
    var o = (i & 335544064) === i;
    o && e.alternate === null && e.return !== null && e.return.alternate !== null && Nu(e);
    var r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Xn(
          t,
          e,
          i,
          a
        ), r & 2048 && Kr(9, e);
        break;
      case 1:
        Xn(
          t,
          e,
          i,
          a
        );
        break;
      case 3:
        Xn(
          t,
          e,
          i,
          a
        ), o && Qf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), r & 2048 && (r = null, e.alternate !== null && (r = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== r && (e.refCount++, r != null && Br(r)));
        break;
      case 12:
        if (r & 2048) {
          Xn(
            t,
            e,
            i,
            a
          ), r = e.stateNode;
          try {
            var f = e.memoizedProps, g = f.id, y = f.onPostCommit;
            typeof y == "function" && y(
              g,
              e.alternate === null ? "mount" : "update",
              r.passiveEffectDuration,
              -0
            );
          } catch (M) {
            ae(e, e.return, M);
          }
        } else
          Xn(
            t,
            e,
            i,
            a
          );
        break;
      case 31:
        Xn(
          t,
          e,
          i,
          a
        );
        break;
      case 13:
        Xn(
          t,
          e,
          i,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = e.stateNode, g = e.alternate, e.memoizedState !== null ? (o && g !== null && g.memoizedState === null && Nu(g), f._visibility & 2 ? Xn(
          t,
          e,
          i,
          a
        ) : Wr(
          t,
          e
        )) : (o && g !== null && g.memoizedState !== null && Nu(e), f._visibility & 2 ? Xn(
          t,
          e,
          i,
          a
        ) : (f._visibility |= 2, Ao(
          t,
          e,
          i,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), r & 2048 && Jf(g, e);
        break;
      case 24:
        Xn(
          t,
          e,
          i,
          a
        ), r & 2048 && Ff(e.alternate, e);
        break;
      case 30:
        o && (r = e.alternate, r !== null && (bi(r.child, !0), bi(e.child, !0))), Xn(
          t,
          e,
          i,
          a
        );
        break;
      default:
        Xn(
          t,
          e,
          i,
          a
        );
    }
  }
  function Ao(t, e, i, a, o) {
    for (o = o && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var r = t, f = e, g = i, y = a, M = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Ao(
            r,
            f,
            g,
            y,
            o
          ), Kr(8, f);
          break;
        case 23:
          break;
        case 22:
          var R = f.stateNode;
          f.memoizedState !== null ? R._visibility & 2 ? Ao(
            r,
            f,
            g,
            y,
            o
          ) : Wr(
            r,
            f
          ) : (R._visibility |= 2, Ao(
            r,
            f,
            g,
            y,
            o
          )), o && M & 2048 && Jf(
            f.alternate,
            f
          );
          break;
        case 24:
          Ao(
            r,
            f,
            g,
            y,
            o
          ), o && M & 2048 && Ff(f.alternate, f);
          break;
        default:
          Ao(
            r,
            f,
            g,
            y,
            o
          );
      }
      e = e.sibling;
    }
  }
  function Wr(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var i = t, a = e, o = a.flags;
        switch (a.tag) {
          case 22:
            Wr(i, a), o & 2048 && Jf(
              a.alternate,
              a
            );
            break;
          case 24:
            Wr(i, a), o & 2048 && Ff(a.alternate, a);
            break;
          default:
            Wr(i, a);
        }
        e = e.sibling;
      }
  }
  var Cl = 8192;
  function Nl(t, e, i) {
    if (t.subtreeFlags & Cl)
      for (t = t.child; t !== null; )
        Op(
          t,
          e,
          i
        ), t = t.sibling;
  }
  function Op(t, e, i) {
    switch (t.tag) {
      case 26:
        Nl(
          t,
          e,
          i
        ), t.flags & Cl && (t.memoizedState !== null ? c1(
          i,
          ii,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && jg(i, t)));
        break;
      case 5:
        Nl(
          t,
          e,
          i
        ), t.flags & Cl && (t = t.stateNode, (e & 335544128) === e && jg(i, t));
        break;
      case 3:
      case 4:
        var a = ii;
        ii = os(t.stateNode.containerInfo), Nl(
          t,
          e,
          i
        ), ii = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Cl, Cl = 16777216, Nl(
          t,
          e,
          i
        ), Cl = a) : Nl(
          t,
          e,
          i
        ));
        break;
      case 30:
        if ((t.flags & Cl) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var o = t.stateNode;
          o.paired = null, An === null && (An = /* @__PURE__ */ new Map()), An.set(a, o);
        }
        Nl(
          t,
          e,
          i
        );
        break;
      default:
        Nl(
          t,
          e,
          i
        );
    }
  }
  function Mp(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function $r(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var i = 0; i < e.length; i++) {
          var a = e[i];
          Ze = a, Np(
            a,
            t
          );
        }
      Mp(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Cp(t), t = t.sibling;
  }
  function Cp(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        $r(t), t.flags & 2048 && Da(9, t, t.return);
        break;
      case 3:
        $r(t);
        break;
      case 12:
        $r(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, ju(t)) : $r(t);
        break;
      default:
        $r(t);
    }
  }
  function ju(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var i = 0; i < e.length; i++) {
          var a = e[i];
          Ze = a, Np(
            a,
            t
          );
        }
      Mp(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Da(8, e, e.return), ju(e);
          break;
        case 22:
          i = e.stateNode, i._visibility & 2 && (i._visibility &= -3, ju(e));
          break;
        default:
          ju(e);
      }
      t = t.sibling;
    }
  }
  function Np(t, e) {
    for (; Ze !== null; ) {
      var i = Ze;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Da(8, i, e);
          break;
        case 23:
        case 22:
          if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
            var a = i.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Br(i.memoizedState.cache);
      }
      if (a = i.child, a !== null) a.return = i, Ze = a;
      else
        t: for (i = t; Ze !== null; ) {
          a = Ze;
          var o = a.sibling, r = a.return;
          if (bp(a), a === i) {
            Ze = null;
            break t;
          }
          if (o !== null) {
            o.return = r, Ze = o;
            break t;
          }
          Ze = r;
        }
    }
  }
  var l_ = {
    getCacheForType: function(t) {
      var e = Ge(Ae), i = e.data.get(t);
      return i === void 0 && (i = t(), e.data.set(t, i)), i;
    },
    cacheSignal: function() {
      return Ge(Ae).controller.signal;
    }
  }, o_ = typeof WeakMap == "function" ? WeakMap : Map, Wt = 0, fe = null, Pt = null, Vt = 0, ie = 0, On = null, ja = !1, Oo = !1, Wf = !1, Qi = 0, Te = 0, Ba = 0, Ll = 0, Bu = 0, Mn = 0, Mo = 0, ts = null, Tn = null, $f = !1, Uu = 0, Lp = 0, ku = 1 / 0, Hu = null, Ua = null, ye = 0, li = null, Dl = null, wi = 0, th = 0, eh = null, Dp = null, Co = null, No = null, Lo = null, es = 0, Zu = null;
  function Cn() {
    return (Wt & 2) !== 0 && Vt !== 0 ? Vt & -Vt : ft.T !== null ? fh() : Ms();
  }
  function Rp() {
    if (Mn === 0)
      if ((Vt & 536870912) === 0 || Ht) {
        var t = el;
        el <<= 1, (el & 3932160) === 0 && (el = 262144), Mn = t;
      } else Mn = 536870912;
    return t = Ve.current, t !== null && (t.flags |= 32), Mn;
  }
  function Do(t, e) {
    if (e != null) {
      var i = t.stateNode, a = i.ref;
      a === null && (a = i.ref = mg(
        s(t.memoizedProps, i)
      )), No === null && (No = []), No.push(e.bind(null, a));
    }
  }
  function wn(t, e, i) {
    (t === fe && (ie === 2 || ie === 9) || t.cancelPendingCommit !== null) && (Ro(t, 0), ka(
      t,
      Vt,
      Mn,
      !1
    )), al(t, i), ((Wt & 2) === 0 || t !== fe) && (t === fe && ((Wt & 2) === 0 && (Ll |= i), Te === 4 && ka(
      t,
      Vt,
      Mn,
      !1
    )), zi(t));
  }
  function jp(t, e, i) {
    if ((Wt & 6) !== 0) throw Error(p(327));
    var a = !i && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ni(t, e), o = a ? u_(t, e) : ih(t, e, !0), r = a;
    do {
      if (o === 0) {
        Oo && !a && ka(t, e, 0, !1);
        break;
      } else {
        if (i = t.current.alternate, r && !r_(i)) {
          o = ih(t, e, !1), r = !1;
          continue;
        }
        if (o === 2) {
          if (r = e, t.errorRecoveryDisabledLanes & r)
            var f = 0;
          else
            f = t.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            e = f;
            t: {
              var g = t;
              o = ts;
              var y = g.current.memoizedState.isDehydrated;
              if (y && (Ro(g, f).flags |= 256), f = ih(
                g,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Wf && !y) {
                  g.errorRecoveryDisabledLanes |= r, Ll |= r, o = 4;
                  break t;
                }
                r = Tn, Tn = o, r !== null && (Tn === null ? Tn = r : Tn.push.apply(
                  Tn,
                  r
                ));
              }
              o = f;
            }
            if (r = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          Ro(t, 0), ka(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, r = o, r) {
            case 0:
            case 1:
              throw Error(p(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              ka(
                a,
                e,
                Mn,
                !ja
              );
              break t;
            case 2:
              Tn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(p(329));
          }
          if ((e & 62914560) === e && (o = Uu + 300 - an(), 10 < o)) {
            if (ka(
              a,
              e,
              Mn,
              !ja
            ), il(a, 0, !0) !== 0) break t;
            wi = e, a.timeoutHandle = Sh(
              Bp.bind(
                null,
                a,
                i,
                Tn,
                Hu,
                $f,
                e,
                Mn,
                Ll,
                Mo,
                ja,
                r,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break t;
          }
          Bp(
            a,
            i,
            Tn,
            Hu,
            $f,
            e,
            Mn,
            Ll,
            Mo,
            ja,
            r,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    zi(t);
  }
  function Bp(t, e, i, a, o, r, f, g, y, M, R, Y, A, D) {
    t.timeoutHandle = -1;
    var at = e.subtreeFlags, ht = (r & 335544064) === r;
    if (Y = null, (ht || at & 8192 || (at & 16785408) === 16785408) && (Y = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: zn
    }, An = null, Op(
      e,
      r,
      Y
    ), ht && (at = Y, ht = t.containerInfo, ht = (ht.nodeType === 9 ? ht : ht.ownerDocument).__reactViewTransition, ht != null && (at.count++, at.waitingForViewTransition = !0, at = us.bind(at), ht.finished.then(at, at))), at = (r & 62914560) === r ? Uu - an() : (r & 4194048) === r ? Lp - an() : 0, at = f1(
      Y,
      at
    ), at !== null)) {
      wi = r, t.cancelPendingCommit = at(
        Gp.bind(
          null,
          t,
          e,
          r,
          i,
          a,
          o,
          f,
          g,
          y,
          M,
          R,
          Y,
          null,
          A,
          D
        )
      ), ka(t, r, f, !M);
      return;
    }
    Gp(
      t,
      e,
      r,
      i,
      a,
      o,
      f,
      g,
      y,
      M,
      R,
      Y
    );
  }
  function r_(t) {
    for (var e = t; ; ) {
      var i = e.tag;
      if ((i === 0 || i === 11 || i === 15) && e.flags & 16384 && (i = e.updateQueue, i !== null && (i = i.stores, i !== null)))
        for (var a = 0; a < i.length; a++) {
          var o = i[a], r = o.getSnapshot;
          o = o.value;
          try {
            if (!un(r(), o)) return !1;
          } catch {
            return !1;
          }
        }
      if (i = e.child, e.subtreeFlags & 16384 && i !== null)
        i.return = e, e = i;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function ka(t, e, i, a) {
    e = ir(t, e), e &= ~Bu, e &= ~Ll, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var o = e; 0 < o; ) {
      var r = 31 - ln(o), f = 1 << r;
      a[r] = -1, o &= ~f;
    }
    i !== 0 && As(t, i, e);
  }
  function Pu() {
    return (Wt & 6) === 0 ? (ns(0), !1) : !0;
  }
  function nh() {
    if (Pt !== null) {
      if (ie === 0)
        var t = Pt.return;
      else
        t = Pt, Pi = bl = null, cf(t), bo = null, Hr = 0, t = Pt;
      for (; t !== null; )
        lp(t.alternate, t), t = t.return;
      Pt = null;
    }
  }
  function Ro(t, e) {
    var i = t.timeoutHandle;
    return i !== -1 && (t.timeoutHandle = -1, N_(i)), i = t.cancelPendingCommit, i !== null && (t.cancelPendingCommit = null, i()), wi = 0, nh(), fe = t, Pt = i = ei(t.current, null), Vt = e, ie = 0, On = null, ja = !1, Oo = Ni(t, e), Wf = !1, Mo = Mn = Bu = Ll = Ba = Te = 0, Tn = ts = null, $f = !1, Qi = ir(t, e), I(), i;
  }
  function Up(t, e) {
    Rt = null, ft.H = bu, e === yo || e === ou ? (e = Gd(), ie = 3) : e === Jc ? (e = Gd(), ie = 4) : ie = e === zf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, On = e, Pt === null && (Te = 1, xu(
      t,
      bn(e, t.current)
    ));
  }
  function kp() {
    var t = Ve.current;
    return t === null ? !0 : (Vt & 4194048) === Vt ? $e === null : (Vt & 62914560) === Vt || (Vt & 536870912) !== 0 ? t === $e : !1;
  }
  function Hp() {
    var t = ft.H;
    return ft.H = bu, t === null ? bu : t;
  }
  function Zp() {
    var t = ft.A;
    return ft.A = l_, t;
  }
  function qu() {
    Te = 4, ja || (Vt & 4194048) !== Vt && Ve.current !== null || (Oo = !0), (Ba & 134217727) === 0 && (Ll & 134217727) === 0 || fe === null || ka(
      fe,
      Vt,
      Mn,
      !1
    );
  }
  function ih(t, e, i) {
    var a = Wt;
    Wt |= 2;
    var o = Hp(), r = Zp();
    (fe !== t || Vt !== e) && (Hu = null, Ro(t, e)), e = !1;
    var f = Te;
    t: do
      try {
        if (ie !== 0 && Pt !== null) {
          var g = Pt, y = On;
          switch (ie) {
            case 8:
              nh(), f = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Ve.current === null && (e = !0);
              var M = ie;
              if (ie = 0, On = null, jo(t, g, y, M), i && Oo) {
                f = 0;
                break t;
              }
              break;
            default:
              M = ie, ie = 0, On = null, jo(t, g, y, M);
          }
        }
        s_(), f = Te;
        break;
      } catch (R) {
        Up(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Pi = bl = null, Wt = a, ft.H = o, ft.A = r, Pt === null && (fe = null, Vt = 0, I()), f;
  }
  function s_() {
    for (; Pt !== null; ) Pp(Pt);
  }
  function u_(t, e) {
    var i = Wt;
    Wt |= 2;
    var a = Hp(), o = Zp();
    fe !== t || Vt !== e ? (Hu = null, ku = an() + 500, Ro(t, e)) : Oo = Ni(
      t,
      e
    );
    t: do
      try {
        if (ie !== 0 && Pt !== null) {
          e = Pt;
          var r = On;
          e: switch (ie) {
            case 1:
              ie = 0, On = null, jo(t, e, r, 1);
              break;
            case 2:
            case 9:
              if (qd(r)) {
                ie = 0, On = null, qp(e);
                break;
              }
              e = function() {
                ie !== 2 && ie !== 9 || fe !== t || (ie = 7), zi(t);
              }, r.then(e, e);
              break t;
            case 3:
              ie = 7;
              break t;
            case 4:
              ie = 5;
              break t;
            case 7:
              qd(r) ? (ie = 0, On = null, qp(e)) : (ie = 0, On = null, jo(t, e, r, 7));
              break;
            case 5:
              var f = null;
              switch (Pt.tag) {
                case 26:
                  f = Pt.memoizedState;
                case 5:
                case 27:
                  var g = Pt;
                  if (f ? Dg(f) : g.stateNode.complete) {
                    ie = 0, On = null;
                    var y = g.sibling;
                    if (y !== null) Pt = y;
                    else {
                      var M = g.return;
                      M !== null ? (Pt = M, Yu(M)) : Pt = null;
                    }
                    break e;
                  }
              }
              ie = 0, On = null, jo(t, e, r, 5);
              break;
            case 6:
              ie = 0, On = null, jo(t, e, r, 6);
              break;
            case 8:
              nh(), Te = 6;
              break t;
            default:
              throw Error(p(462));
          }
        }
        c_();
        break;
      } catch (R) {
        Up(t, R);
      }
    while (!0);
    return Pi = bl = null, ft.H = a, ft.A = o, Wt = i, Pt !== null ? 0 : (fe = null, Vt = 0, I(), Te);
  }
  function c_() {
    for (; Pt !== null && !$a(); )
      Pp(Pt);
  }
  function Pp(t) {
    var e = ip(t.alternate, t, Qi);
    t.memoizedProps = t.pendingProps, e === null ? Yu(t) : Pt = e;
  }
  function qp(t) {
    var e = t, i = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Jm(
          i,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Vt
        );
        break;
      case 11:
        e = Jm(
          i,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Vt
        );
        break;
      case 5:
        cf(e);
        var a = e;
        a === ke && (Ht ? (eu(a), a.tag === 5 && a.stateNode != null && (he = a.stateNode)) : (eu(a), Ht = !0));
      default:
        lp(i, e), e = Pt = Ws(e, Qi), e = ip(i, e, Qi);
    }
    t.memoizedProps = t.pendingProps, e === null ? Yu(t) : Pt = e;
  }
  function jo(t, e, i, a) {
    Pi = bl = null, cf(e), bo = null, Hr = 0;
    var o = e.return;
    try {
      if (F0(
        t,
        o,
        e,
        i,
        Vt
      )) {
        Te = 1, xu(
          t,
          bn(i, t.current)
        ), Pt = null;
        return;
      }
    } catch (r) {
      if (o !== null) throw Pt = o, r;
      Te = 1, xu(
        t,
        bn(i, t.current)
      ), Pt = null;
      return;
    }
    e.flags & 32768 ? (Ht || a === 1 ? t = !0 : Oo || (Vt & 536870912) !== 0 ? t = !1 : (ja = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Ve.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Yp(e, t)) : Yu(e);
  }
  function Yu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Yp(
          e,
          ja
        );
        return;
      }
      t = e.return;
      var i = e_(
        e.alternate,
        e,
        Qi
      );
      if (i !== null) {
        Pt = i;
        return;
      }
      if (e = e.sibling, e !== null) {
        Pt = e;
        return;
      }
      Pt = e = t;
    } while (e !== null);
    Te === 0 && (Te = 5);
  }
  function Yp(t, e) {
    do {
      var i = n_(t.alternate, t);
      if (i !== null) {
        i.flags &= 32767, Pt = i;
        return;
      }
      if (i = t.return, i !== null && (i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null), !e && (t = t.sibling, t !== null)) {
        Pt = t;
        return;
      }
      Pt = t = i;
    } while (t !== null);
    Te = 6, Pt = null;
  }
  function Gp(t, e, i, a, o, r, f, g, y, M, R, Y) {
    t.cancelPendingCommit = null;
    do
      Gu();
    while (ye !== 0);
    if ((Wt & 6) !== 0) throw Error(p(327));
    if (e !== null) {
      if (e === t.current) throw Error(p(177));
      t === fe && (Pt = fe = null, Vt = 0), Dl = e, li = t, wi = i, eh = o, Dp = a, f_(
        t,
        e,
        i,
        f,
        g,
        y,
        Y
      );
    }
  }
  function f_(t, e, i, a, o, r, f) {
    var g = e.lanes | e.childLanes;
    if (th = g, g |= B, Ac(
      t,
      i,
      g,
      a,
      o,
      r
    ), No = null, (i & 335544064) === i ? (Lo = H0(t), a = 10262) : (Lo = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, v_(Gl, function() {
      return rh(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Mu = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = ft.T, ft.T = null, o = St.p, St.p = 2, r = Wt, Wt |= 4;
      try {
        i_(t, e, i);
      } finally {
        Wt = r, St.p = o, ft.T = a;
      }
    }
    ye = 1, Mu ? Co = U_(
      f,
      t.containerInfo,
      Lo,
      ah,
      lh,
      d_,
      oh,
      rh,
      h_
    ) : (ah(), lh(), oh());
  }
  function h_(t) {
    if (ye !== 0) {
      var e = li.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function d_() {
    ye === 3 && (ye = 0, Ep(Dl, li), ye = 4);
  }
  function ah() {
    if (ye === 1) {
      ye = 0;
      var t = li, e = Dl, i = wi, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = ft.T, ft.T = null;
        var o = St.p;
        St.p = 2;
        var r = Wt;
        Wt |= 4;
        try {
          Fr = Lu = !1, wp(e, t, i), i = yh;
          var f = Er(t.containerInfo), g = i.focusedElem, y = i.selectionRange;
          if (f !== g && g && g.ownerDocument && Bi(
            g.ownerDocument.documentElement,
            g
          )) {
            if (y !== null && ho(g)) {
              var M = y.start, R = y.end;
              if (R === void 0 && (R = M), "selectionStart" in g)
                g.selectionStart = M, g.selectionEnd = Math.min(
                  R,
                  g.value.length
                );
              else {
                var Y = g.ownerDocument || document, A = Y && Y.defaultView || window;
                if (A.getSelection) {
                  var D = A.getSelection(), at = g.textContent.length, ht = Math.min(y.start, at), jt = y.end === void 0 ? ht : Math.min(y.end, at);
                  !D.extend && ht > jt && (f = jt, jt = ht, ht = f);
                  var O = Is(
                    g,
                    ht
                  ), z = Is(
                    g,
                    jt
                  );
                  if (O && z && (D.rangeCount !== 1 || D.anchorNode !== O.node || D.anchorOffset !== O.offset || D.focusNode !== z.node || D.focusOffset !== z.offset)) {
                    var N = Y.createRange();
                    N.setStart(O.node, O.offset), D.removeAllRanges(), ht > jt ? (D.addRange(N), D.extend(z.node, z.offset)) : (N.setEnd(z.node, z.offset), D.addRange(N));
                  }
                }
              }
            }
            for (Y = [], D = g; D = D.parentNode; )
              D.nodeType === 1 && Y.push({
                element: D,
                left: D.scrollLeft,
                top: D.scrollTop
              });
            for (typeof g.focus == "function" && g.focus(), g = 0; g < Y.length; g++) {
              var q = Y[g];
              q.element.scrollLeft = q.left, q.element.scrollTop = q.top;
            }
          }
          Yo = !!_h, yh = _h = null;
        } finally {
          Wt = r, St.p = o, ft.T = a;
        }
      }
      t.current = e, ye = 2;
    }
  }
  function lh() {
    if (ye === 2) {
      ye = 0;
      var t = li, e = Dl, i = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || i) {
        i = ft.T, ft.T = null;
        var a = St.p;
        St.p = 2;
        var o = Wt;
        Wt |= 4;
        try {
          _p(t, e.alternate, e);
        } finally {
          Wt = o, St.p = a, ft.T = i;
        }
      }
      ye = 3;
    }
  }
  function oh() {
    if (ye === 4 || ye === 3) {
      ye = 0;
      var t = Co;
      Co = null, xc();
      var e = li, i = Dl, a = wi, o = Dp, r = (a & 335544064) === a ? 10262 : 10256;
      if ((i.subtreeFlags & r) !== 0 || (i.flags & r) !== 0 ? ye = 5 : (ye = 0, Dl = li = null, Vp(e, e.pendingLanes)), r = e.pendingLanes, r === 0 && (Ua = null), rr(a), i = i.stateNode, Pe && typeof Pe.onCommitFiberRoot == "function")
        try {
          Pe.onCommitFiberRoot(
            tl,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        i = ft.T, r = St.p, St.p = 2, ft.T = null;
        try {
          for (var f = e.onRecoverableError, g = 0; g < o.length; g++) {
            var y = o[g];
            f(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          ft.T = i, St.p = r;
        }
      }
      if (o = No, f = Lo, Lo = null, o !== null && (No = null, f === null && (f = []), t !== null))
        for (y = 0; y < o.length; y++)
          i = (0, o[y])(
            f
          ), i !== void 0 && t.finished.finally(i);
      (wi & 3) !== 0 && Gu(), zi(e), r = e.pendingLanes, (a & 261930) !== 0 && (r & 42) !== 0 ? e === Zu ? es++ : (es = 0, Zu = e) : (es = 0, Zu = null), ns(0);
    }
  }
  function Vp(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Br(e)));
  }
  function Gu() {
    return Co !== null && (Co.skipTransition(), Co = null), ah(), lh(), oh(), rh();
  }
  function rh() {
    if (ye !== 5) return !1;
    var t = li, e = th;
    th = 0;
    var i = rr(wi), a = ft.T, o = St.p;
    try {
      St.p = 32 > i ? 32 : i, ft.T = null, i = eh, eh = null;
      var r = li, f = wi;
      if (ye = 0, Dl = li = null, wi = 0, (Wt & 6) !== 0) throw Error(p(331));
      var g = Wt;
      if (Wt |= 4, Cp(r.current), Ap(
        r,
        r.current,
        f,
        i
      ), Wt = g, ns(0, !1), Pe && typeof Pe.onPostCommitFiberRoot == "function")
        try {
          Pe.onPostCommitFiberRoot(tl, r);
        } catch {
        }
      return !0;
    } finally {
      St.p = o, ft.T = a, Vp(t, e);
    }
  }
  function Xp(t, e, i) {
    e = bn(i, e), e = wf(t.stateNode, e, 2), t = Ma(t, e, 2), t !== null && (al(t, 2), zi(t));
  }
  function ae(t, e, i) {
    if (t.tag === 3)
      Xp(t, t, i);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Xp(
            e,
            t,
            i
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ua === null || !Ua.has(a))) {
            t = bn(i, t), i = qm(2), a = Ma(e, i, 2), a !== null && (Ym(
              i,
              a,
              e,
              t
            ), al(a, 2), zi(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function sh(t, e, i) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new o_();
      var o = /* @__PURE__ */ new Set();
      a.set(e, o);
    } else
      o = a.get(e), o === void 0 && (o = /* @__PURE__ */ new Set(), a.set(e, o));
    o.has(i) || (Wf = !0, o.add(i), t = m_.bind(null, t, e, i), e.then(t, t));
  }
  function m_(t, e, i) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & i, t.warmLanes &= ~i, fe === t && (Vt & i) === i && ((Te === 4 || Te === 3 && (Vt & 62914560) === Vt && 300 > an() - Uu) && (Wt & 2) === 0 ? Ro(t, 0) : Bu |= i, Mo === Vt && (Mo = 0)), zi(t);
  }
  function Qp(t, e) {
    e === 0 && (e = ar()), t = Ct(t, e), t !== null && (al(t, e), zi(t));
  }
  function p_(t) {
    var e = t.memoizedState, i = 0;
    e !== null && (i = e.retryLane), Qp(t, i);
  }
  function g_(t, e) {
    var i = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, o = t.memoizedState;
        o !== null && (i = o.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(p(314));
    }
    a !== null && a.delete(e), Qp(t, i);
  }
  function v_(t, e) {
    return Yl(t, e);
  }
  var Bo = null, Uo = null, uh = !1, Vu = !1, ch = !1, Ha = 0;
  function zi(t) {
    t !== Uo && t.next === null && (Uo === null ? Bo = Uo = t : Uo = Uo.next = t), Vu = !0, uh || (uh = !0, y_());
  }
  function ns(t, e) {
    if (!ch && Vu) {
      ch = !0;
      do
        for (var i = !1, a = Bo; a !== null; ) {
          if (t !== 0) {
            var o = a.pendingLanes;
            if (o === 0) var r = 0;
            else {
              var f = a.suspendedLanes, g = a.pingedLanes;
              r = (1 << 31 - ln(42 | t) + 1) - 1, r &= o & ~(f & ~g), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (i = !0, Fp(a, r));
          } else
            r = Vt, r = il(
              a,
              a === fe ? r : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (r & 3) === 0 || Ni(a, r) || (i = !0, Fp(a, r));
          a = a.next;
        }
      while (i);
      ch = !1;
    }
  }
  function __() {
    Ip();
  }
  function Ip() {
    Vu = uh = !1;
    var t = 0;
    Ha !== 0 && C_() && (t = Ha);
    for (var e = an(), i = null, a = Bo; a !== null; ) {
      var o = a.next, r = Kp(a, e);
      r === 0 ? (a.next = null, i === null ? Bo = o : i.next = o, o === null && (Uo = i)) : (i = a, (t !== 0 || (r & 3) !== 0) && (Vu = !0)), a = o;
    }
    ye !== 0 && ye !== 5 || ns(t), Ha !== 0 && (Ha = 0);
  }
  function Kp(t, e) {
    for (var i = t.suspendedLanes, a = t.pingedLanes, o = t.expirationTimes, r = t.pendingLanes & -62914561; 0 < r; ) {
      var f = 31 - ln(r), g = 1 << f, y = o[f];
      y === -1 ? ((g & i) === 0 || (g & a) !== 0) && (o[f] = ea(g, e)) : y <= e && (t.expiredLanes |= g), r &= ~g;
    }
    if (e = fe, i = Vt, i = il(
      t,
      t === e ? i : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, i === 0 || t === e && (ie === 2 || ie === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && tr(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((i & 3) === 0 || Ni(t, i)) {
      if (e = i & -i, e === t.callbackPriority) return e;
      switch (a !== null && tr(a), rr(i)) {
        case 2:
        case 8:
          i = nr;
          break;
        case 32:
          i = Gl;
          break;
        case 268435456:
          i = Es;
          break;
        default:
          i = Gl;
      }
      return a = Jp.bind(null, t), i = Yl(i, a), t.callbackPriority = e, t.callbackNode = i, e;
    }
    return a !== null && a !== null && tr(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Jp(t, e) {
    if (ye !== 0 && ye !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var i = t.callbackNode;
    if (Gu() && t.callbackNode !== i)
      return null;
    var a = Vt;
    return a = il(
      t,
      t === fe ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (jp(t, a, e), Kp(t, an()), t.callbackNode != null && t.callbackNode === i ? Jp.bind(null, t) : null);
  }
  function Fp(t, e) {
    if (Gu()) return null;
    jp(t, e, !0);
  }
  function y_() {
    L_(function() {
      (Wt & 6) !== 0 ? Yl(
        er,
        __
      ) : Ip();
    });
  }
  function fh() {
    if (Ha === 0) {
      var t = Tl;
      t === 0 && (t = gt, gt <<= 1, (gt & 261888) === 0 && (gt = 256)), Ha = t;
    }
    return Ha;
  }
  function Wp(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Wl(t);
  }
  function b_(t, e, i, a, o) {
    if (e === "submit" && i && i.stateNode === o) {
      var r = Wp(
        (o[je] || null).action
      ), f = a.submitter;
      f && (e = (e = f[je] || null) ? Wp(e.formAction) : f.getAttribute("formAction"), e !== null && (r = e, f = null));
      var g = new fl(
        "action",
        "action",
        null,
        a,
        o
      );
      t.push({
        event: g,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ha !== 0) {
                  var y = new FormData(o, f);
                  yf(
                    i,
                    {
                      pending: !0,
                      data: y,
                      method: o.method,
                      action: r
                    },
                    null,
                    y
                  );
                }
              } else
                typeof r == "function" && (g.preventDefault(), y = new FormData(o, f), yf(
                  i,
                  {
                    pending: !0,
                    data: y,
                    method: o.method,
                    action: r
                  },
                  r,
                  y
                ));
            },
            currentTarget: o
          }
        ]
      });
    }
  }
  for (var hh = 0; hh < Dr.length; hh++) {
    var dh = Dr[hh], x_ = dh.toLowerCase(), S_ = dh[0].toUpperCase() + dh.slice(1);
    n(
      x_,
      "on" + S_
    );
  }
  n(Or, "onAnimationEnd"), n(Mr, "onAnimationIteration"), n(Cr, "onAnimationStart"), n("dblclick", "onDoubleClick"), n("focusin", "onFocus"), n("focusout", "onBlur"), n(Js, "onTransitionRun"), n(Fs, "onTransitionStart"), n(Pc, "onTransitionCancel"), n(Nr, "onTransitionEnd"), mn("onMouseEnter", ["mouseout", "mouseover"]), mn("onMouseLeave", ["mouseout", "mouseover"]), mn("onPointerEnter", ["pointerout", "pointerover"]), mn("onPointerLeave", ["pointerout", "pointerover"]), Un(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Un(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Un("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Un(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Un(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Un(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var is = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), T_ = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(is)
  );
  function $p(t, e) {
    e = (e & 4) !== 0;
    for (var i = 0; i < t.length; i++) {
      var a = t[i], o = a.event;
      a = a.listeners;
      t: {
        var r = void 0;
        if (e)
          for (var f = a.length - 1; 0 <= f; f--) {
            var g = a[f], y = g.instance, M = g.currentTarget;
            if (g = g.listener, y !== r && o.isPropagationStopped())
              break t;
            r = g, o.currentTarget = M;
            try {
              r(o);
            } catch (R) {
              v(R);
            }
            o.currentTarget = null, r = y;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (g = a[f], y = g.instance, M = g.currentTarget, g = g.listener, y !== r && o.isPropagationStopped())
              break t;
            r = g, o.currentTarget = M;
            try {
              r(o);
            } catch (R) {
              v(R);
            }
            o.currentTarget = null, r = y;
          }
      }
    }
  }
  function qt(t, e) {
    var i = e[sr];
    i === void 0 && (i = e[sr] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    i.has(a) || (tg(e, t, 2, !1), i.add(a));
  }
  function mh(t, e, i) {
    var a = 0;
    e && (a |= 4), tg(
      i,
      t,
      a,
      e
    );
  }
  var Xu = "_reactListening" + Math.random().toString(36).slice(2);
  function ph(t) {
    if (!t[Xu]) {
      t[Xu] = !0, on.forEach(function(i) {
        i !== "selectionchange" && (T_.has(i) || mh(i, !1, t), mh(i, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Xu] || (e[Xu] = !0, mh("selectionchange", !1, e));
    }
  }
  function tg(t, e, i, a) {
    switch (Yg(e)) {
      case 2:
        var o = p1;
        break;
      case 8:
        o = g1;
        break;
      default:
        o = jh;
    }
    i = o.bind(
      null,
      e,
      i,
      t
    ), o = void 0, !ul || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (o = !0), a ? o !== void 0 ? t.addEventListener(e, i, {
      capture: !0,
      passive: o
    }) : t.addEventListener(e, i, !0) : o !== void 0 ? t.addEventListener(e, i, {
      passive: o
    }) : t.addEventListener(e, i, !1);
  }
  function gh(t, e, i, a, o) {
    var r = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var g = a.stateNode.containerInfo;
          if (g === o) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var y = f.tag;
              if ((y === 3 || y === 4) && f.stateNode.containerInfo === o)
                return;
              f = f.return;
            }
          for (; g !== null; ) {
            if (f = dn(g), f === null) return;
            if (y = f.tag, y === 5 || y === 6 || y === 26 || y === 27) {
              a = r = f;
              continue t;
            }
            g = g.parentNode;
          }
        }
        a = a.return;
      }
    sa(function() {
      var M = r, R = cr(i), Y = [];
      t: {
        var A = Lr.get(t);
        if (A !== void 0) {
          var D = fl, at = t;
          switch (t) {
            case "keypress":
              if (eo(i) === 0) break t;
            case "keydown":
            case "keyup":
              D = Zs;
              break;
            case "focusin":
              at = "focus", D = ao;
              break;
            case "focusout":
              at = "blur", D = ao;
              break;
            case "beforeblur":
            case "afterblur":
              D = ao;
              break;
            case "click":
              if (i.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              D = Us;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              D = Mc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              D = jc;
              break;
            case Or:
            case Mr:
            case Cr:
              D = Ri;
              break;
            case Nr:
              D = Bc;
              break;
            case "scroll":
            case "scrollend":
              D = hr;
              break;
            case "wheel":
              D = Ps;
              break;
            case "copy":
            case "cut":
            case "paste":
              D = hl;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              D = yn;
              break;
            case "submit":
              D = Rc;
              break;
            case "toggle":
            case "beforetoggle":
              D = Uc;
          }
          var ht = (e & 4) !== 0, jt = !ht && (t === "scroll" || t === "scrollend"), O = ht ? A !== null ? A + "Capture" : null : A;
          ht = [];
          for (var z = M, N; z !== null; ) {
            var q = z;
            if (N = q.stateNode, q = q.tag, q !== 5 && q !== 26 && q !== 27 || N === null || O === null || (q = ua(z, O), q != null && ht.push(
              as(z, q, N)
            )), jt) break;
            z = z.return;
          }
          0 < ht.length && (A = new D(
            A,
            at,
            null,
            i,
            R
          ), Y.push({ event: A, listeners: ht }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (D = t === "mouseover" || t === "pointerover", A = t === "mouseout" || t === "pointerout", D && i !== sl && (at = i.relatedTarget || i.fromElement) && (dn(at) || at[Bn]))
            break t;
          (A || D) && (at = R.window === R ? R : (D = R.ownerDocument) ? D.defaultView || D.parentWindow : window, A ? (D = i.relatedTarget || i.toElement, A = M, D = D ? dn(D) : null, D !== null && (jt = S(D), ht = D.tag, D !== jt || ht !== 5 && ht !== 27 && ht !== 6) && (D = null)) : (A = null, D = M), A !== D && (ht = Us, q = "onMouseLeave", O = "onMouseEnter", z = "mouse", (t === "pointerout" || t === "pointerover") && (ht = yn, q = "onPointerLeave", O = "onPointerEnter", z = "pointer"), jt = A == null ? at : Mt(A), N = D == null ? at : Mt(D), at = new ht(
            q,
            z + "leave",
            A,
            i,
            R
          ), at.target = jt, at.relatedTarget = N, q = null, dn(R) === M && (ht = new ht(
            O,
            z + "enter",
            D,
            i,
            R
          ), ht.target = N, ht.relatedTarget = jt, q = ht), jt = q, ht = A && D ? Q(
            A,
            D,
            w_
          ) : null, A !== null && eg(
            Y,
            at,
            A,
            ht,
            !1
          ), D !== null && jt !== null && eg(
            Y,
            jt,
            D,
            ht,
            !0
          )));
        }
        t: {
          if (A = M ? Mt(M) : window, D = A.nodeName && A.nodeName.toLowerCase(), D === "select" || D === "input" && A.type === "file")
            var ct = xr;
          else if (pl(A))
            if (Xs)
              ct = Hc;
            else {
              ct = Zn;
              var Xt = kc;
            }
          else
            D = A.nodeName, !D || D.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? M && Fn(M.elementType) && (ct = xr) : ct = co;
          if (ct && (ct = ct(t, M))) {
            so(
              Y,
              ct,
              i,
              R
            );
            break t;
          }
          Xt && Xt(t, A, M);
        }
        switch (Xt = M ? Mt(M) : window, t) {
          case "focusin":
            (pl(Xt) || Xt.contentEditable === "true") && (Fe = Xt, mo = M, ya = null);
            break;
          case "focusout":
            ya = mo = Fe = null;
            break;
          case "mousedown":
            Ui = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ui = !1, Ks(Y, i, R);
            break;
          case "selectionchange":
            if (Zc) break;
          case "keydown":
          case "keyup":
            Ks(Y, i, R);
        }
        var bt;
        if (ma)
          t: {
            switch (t) {
              case "compositionstart":
                var At = "onCompositionStart";
                break t;
              case "compositionend":
                At = "onCompositionEnd";
                break t;
              case "compositionupdate":
                At = "onCompositionUpdate";
                break t;
            }
            At = void 0;
          }
        else
          Je ? ji(t, i) && (At = "onCompositionEnd") : t === "keydown" && i.keyCode === 229 && (At = "onCompositionStart");
        At && (qs && i.locale !== "ko" && (Je || At !== "onCompositionStart" ? At === "onCompositionEnd" && Je && (bt = to()) : ($n = R, fr = "value" in $n ? $n.value : $n.textContent, Je = !0)), Xt = Qu(M, At), 0 < Xt.length && (At = new pr(
          At,
          t,
          null,
          i,
          R
        ), Y.push({ event: At, listeners: Xt }), bt ? At.data = bt : (bt = Gs(i), bt !== null && (At.data = bt)))), (bt = yr ? ro(t, i) : Vs(t, i)) && (At = Qu(M, "onBeforeInput"), 0 < At.length && (Xt = new pr(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          R
        ), Y.push({
          event: Xt,
          listeners: At
        }), Xt.data = bt)), b_(
          Y,
          t,
          M,
          i,
          R
        );
      }
      $p(Y, e);
    });
  }
  function as(t, e, i) {
    return {
      instance: t,
      listener: e,
      currentTarget: i
    };
  }
  function Qu(t, e) {
    for (var i = e + "Capture", a = []; t !== null; ) {
      var o = t, r = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || r === null || (o = ua(t, i), o != null && a.unshift(
        as(t, o, r)
      ), o = ua(t, e), o != null && a.push(
        as(t, o, r)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function w_(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function eg(t, e, i, a, o) {
    for (var r = e._reactName, f = []; i !== null && i !== a; ) {
      var g = i, y = g.alternate, M = g.stateNode;
      if (g = g.tag, y !== null && y === a) break;
      g !== 5 && g !== 26 && g !== 27 || M === null || (y = M, o ? (M = ua(i, r), M != null && f.unshift(
        as(i, M, y)
      )) : o || (M = ua(i, r), M != null && f.push(
        as(i, M, y)
      ))), i = i.return;
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var z_ = /\r\n?/g, E_ = /\u0000|\uFFFD/g;
  function ng(t) {
    return (typeof t == "string" ? t : "" + t).replace(z_, `
`).replace(E_, "");
  }
  function ig(t, e) {
    return e = ng(e), ng(t) === e;
  }
  function le(t, e, i, a, o, r) {
    switch (i) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || vn(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && vn(t, "" + a);
        else return;
        break;
      case "className":
        oa(t, "class", a);
        break;
      case "tabIndex":
        oa(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        oa(t, i, a);
        break;
      case "style":
        Ee(t, a, r);
        return;
      case "data":
        if (e !== "object") {
          oa(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || i !== "href")) {
          t.removeAttribute(i);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(i);
          break;
        }
        a = Wl(a), t.setAttribute(i, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            i,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof r == "function" && (i === "formAction" ? (e !== "input" && le(t, e, "name", o.name, o, null), le(
            t,
            e,
            "formEncType",
            o.formEncType,
            o,
            null
          ), le(
            t,
            e,
            "formMethod",
            o.formMethod,
            o,
            null
          ), le(
            t,
            e,
            "formTarget",
            o.formTarget,
            o,
            null
          )) : (le(t, e, "encType", o.encType, o, null), le(t, e, "method", o.method, o, null), le(t, e, "target", o.target, o, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(i);
          break;
        }
        a = Wl(a), t.setAttribute(i, a);
        break;
      case "onClick":
        a != null && (t.onclick = zn);
        return;
      case "onScroll":
        a != null && qt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && qt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(p(61));
          if (i = a.__html, i != null) {
            if (o.children != null) throw Error(p(60));
            (r != null ? r.__html : void 0) !== i && (t.innerHTML = i);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        i = Wl(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          i
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(i, a) : t.removeAttribute(i);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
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
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(i, "") : t.removeAttribute(i);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(i, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(i, a) : t.removeAttribute(i);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(i, a) : t.removeAttribute(i);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(i) : t.setAttribute(i, a);
        break;
      case "popover":
        qt("beforetoggle", t), qt("toggle", t), la(t, "popover", a);
        break;
      case "xlinkActuate":
        pn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        pn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        pn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        pn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        pn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        pn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        pn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        pn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        pn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        la(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = Ds.get(i) || i, la(t, i, a);
        else return;
    }
    Gt = !0;
  }
  function vh(t, e, i, a, o, r) {
    switch (i) {
      case "style":
        Ee(t, a, r);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(p(61));
          if (i = a.__html, i != null) {
            if (o.children != null) throw Error(p(60));
            (r != null ? r.__html : void 0) !== i && (t.innerHTML = i);
          }
        }
        break;
      case "children":
        if (typeof a == "string") vn(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          vn(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && qt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && qt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = zn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Ls.hasOwnProperty(i))
          t: {
            if (i[0] === "o" && i[1] === "n" && (o = i.endsWith("Capture"), r = i.slice(2, o ? i.length - 7 : void 0), e = t[je] || null, e = e != null ? e[i] : null, typeof e == "function" && t.removeEventListener(r, e, o), typeof a == "function")) {
              typeof e != "function" && e !== null && (i in t ? t[i] = null : t.hasAttribute(i) && t.removeAttribute(i)), t.addEventListener(r, a, o);
              break t;
            }
            Gt = !0, i in t ? t[i] = a : a === !0 ? t.setAttribute(i, "") : la(t, i, a);
          }
        return;
    }
    Gt = !0;
  }
  function Ie(t, e, i) {
    switch (e) {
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
        qt("error", t), qt("load", t);
        var a = !1, o = !1, r;
        for (r in i)
          if (i.hasOwnProperty(r)) {
            var f = i[r];
            if (f != null)
              switch (r) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(p(137, e));
                default:
                  le(t, e, r, f, i, null);
              }
          }
        o && le(t, e, "srcSet", i.srcSet, i, null), a && le(t, e, "src", i.src, i, null);
        return;
      case "input":
        qt("invalid", t);
        var g = r = f = o = null, y = null, M = null;
        for (a in i)
          if (i.hasOwnProperty(a)) {
            var R = i[a];
            if (R != null)
              switch (a) {
                case "name":
                  o = R;
                  break;
                case "type":
                  f = R;
                  break;
                case "checked":
                  y = R;
                  break;
                case "defaultChecked":
                  M = R;
                  break;
                case "value":
                  r = R;
                  break;
                case "defaultValue":
                  g = R;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (R != null)
                    throw Error(p(137, e));
                  break;
                default:
                  le(t, e, a, R, i, null);
              }
          }
        ne(
          t,
          r,
          g,
          y,
          M,
          f,
          o,
          !1
        );
        return;
      case "select":
        qt("invalid", t), a = f = r = null;
        for (o in i)
          if (i.hasOwnProperty(o) && (g = i[o], g != null))
            switch (o) {
              case "value":
                r = g;
                break;
              case "defaultValue":
                f = g;
                break;
              case "multiple":
                a = g;
              default:
                le(t, e, o, g, i, null);
            }
        e = r, i = f, t.multiple = !!a, e != null ? hi(t, !!a, e, !1) : i != null && hi(t, !!a, i, !0);
        return;
      case "textarea":
        qt("invalid", t), r = o = a = null;
        for (f in i)
          if (i.hasOwnProperty(f) && (g = i[f], g != null))
            switch (f) {
              case "value":
                a = g;
                break;
              case "defaultValue":
                o = g;
                break;
              case "children":
                r = g;
                break;
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(p(91));
                break;
              default:
                le(t, e, f, g, i, null);
            }
        Fl(t, a, o, r);
        return;
      case "option":
        for (y in i)
          if (i.hasOwnProperty(y) && (a = i[y], a != null))
            switch (y) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                le(t, e, y, a, i, null);
            }
        return;
      case "dialog":
        qt("beforetoggle", t), qt("toggle", t), qt("cancel", t), qt("close", t);
        break;
      case "iframe":
      case "object":
        qt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < is.length; a++)
          qt(is[a], t);
        break;
      case "image":
        qt("error", t), qt("load", t);
        break;
      case "details":
        qt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        qt("error", t), qt("load", t);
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
        for (M in i)
          if (i.hasOwnProperty(M) && (a = i[M], a != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(p(137, e));
              default:
                le(t, e, M, a, i, null);
            }
        return;
      default:
        if (Fn(e)) {
          for (R in i)
            i.hasOwnProperty(R) && (a = i[R], a !== void 0 && vh(
              t,
              e,
              R,
              a,
              i,
              void 0
            ));
          return;
        }
    }
    for (g in i)
      i.hasOwnProperty(g) && (a = i[g], a != null && le(t, e, g, a, i, null));
  }
  var A_ = {};
  function O_(t, e, i, a) {
    switch (e) {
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
        var o = null, r = null, f = null, g = null, y = null, M = null, R = null;
        for (D in i) {
          var Y = i[D];
          if (i.hasOwnProperty(D) && Y != null)
            switch (D) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                y = Y;
              default:
                a.hasOwnProperty(D) || le(t, e, D, null, a, Y);
            }
        }
        for (var A in a) {
          var D = a[A];
          if (Y = i[A], a.hasOwnProperty(A) && (D != null || Y != null))
            switch (A) {
              case "type":
                D !== Y && (Gt = !0), r = D;
                break;
              case "name":
                D !== Y && (Gt = !0), o = D;
                break;
              case "checked":
                D !== Y && (Gt = !0), M = D;
                break;
              case "defaultChecked":
                D !== Y && (Gt = !0), R = D;
                break;
              case "value":
                D !== Y && (Gt = !0), f = D;
                break;
              case "defaultValue":
                D !== Y && (Gt = !0), g = D;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (D != null)
                  throw Error(p(137, e));
                break;
              default:
                D !== Y && le(
                  t,
                  e,
                  A,
                  D,
                  a,
                  Y
                );
            }
        }
        gn(
          t,
          f,
          g,
          y,
          M,
          R,
          r,
          o
        );
        return;
      case "select":
        D = f = g = A = null;
        for (r in i)
          if (y = i[r], i.hasOwnProperty(r) && y != null)
            switch (r) {
              case "value":
                break;
              case "multiple":
                D = y;
              default:
                a.hasOwnProperty(r) || le(
                  t,
                  e,
                  r,
                  null,
                  a,
                  y
                );
            }
        for (o in a)
          if (r = a[o], y = i[o], a.hasOwnProperty(o) && (r != null || y != null))
            switch (o) {
              case "value":
                r !== y && (Gt = !0), A = r;
                break;
              case "defaultValue":
                r !== y && (Gt = !0), g = r;
                break;
              case "multiple":
                r !== y && (Gt = !0), f = r;
              default:
                r !== y && le(
                  t,
                  e,
                  o,
                  r,
                  a,
                  y
                );
            }
        e = g, i = f, a = D, A != null ? hi(t, !!i, A, !1) : !!a != !!i && (e != null ? hi(t, !!i, e, !0) : hi(t, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        D = A = null;
        for (g in i)
          if (o = i[g], i.hasOwnProperty(g) && o != null && !a.hasOwnProperty(g))
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                le(t, e, g, null, a, o);
            }
        for (f in a)
          if (o = a[f], r = i[f], a.hasOwnProperty(f) && (o != null || r != null))
            switch (f) {
              case "value":
                o !== r && (Gt = !0), A = o;
                break;
              case "defaultValue":
                o !== r && (Gt = !0), D = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(p(91));
                break;
              default:
                o !== r && le(t, e, f, o, a, r);
            }
        Jl(t, A, D);
        return;
      case "option":
        for (var at in i)
          if (A = i[at], i.hasOwnProperty(at) && A != null && !a.hasOwnProperty(at))
            switch (at) {
              case "selected":
                t.selected = !1;
                break;
              default:
                le(
                  t,
                  e,
                  at,
                  null,
                  a,
                  A
                );
            }
        for (y in a)
          if (A = a[y], D = i[y], a.hasOwnProperty(y) && A !== D && (A != null || D != null))
            switch (y) {
              case "selected":
                A !== D && (Gt = !0), t.selected = A && typeof A != "function" && typeof A != "symbol";
                break;
              default:
                le(
                  t,
                  e,
                  y,
                  A,
                  a,
                  D
                );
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
        for (var ht in i)
          A = i[ht], i.hasOwnProperty(ht) && A != null && !a.hasOwnProperty(ht) && le(t, e, ht, null, a, A);
        for (M in a)
          if (A = a[M], D = i[M], a.hasOwnProperty(M) && A !== D && (A != null || D != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(p(137, e));
                break;
              default:
                le(
                  t,
                  e,
                  M,
                  A,
                  a,
                  D
                );
            }
        return;
      default:
        if (Fn(e)) {
          for (var jt in i)
            A = i[jt], i.hasOwnProperty(jt) && A !== void 0 && !a.hasOwnProperty(jt) && vh(
              t,
              e,
              jt,
              void 0,
              a,
              A
            );
          for (R in a)
            A = a[R], D = i[R], !a.hasOwnProperty(R) || A === D || A === void 0 && D === void 0 || vh(
              t,
              e,
              R,
              A,
              a,
              D
            );
          return;
        }
    }
    for (var O in i)
      A = i[O], i.hasOwnProperty(O) && A != null && !a.hasOwnProperty(O) && le(t, e, O, null, a, A);
    for (Y in a)
      A = a[Y], D = i[Y], !a.hasOwnProperty(Y) || A === D || A == null && D == null || le(t, e, Y, A, a, D);
  }
  function ag(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function M_() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, i = performance.getEntriesByType("resource"), a = 0; a < i.length; a++) {
        var o = i[a], r = o.transferSize, f = o.initiatorType, g = o.duration;
        if (r && g && ag(f)) {
          for (f = 0, g = o.responseEnd, a += 1; a < i.length; a++) {
            var y = i[a], M = y.startTime;
            if (M > g) break;
            var R = y.transferSize, Y = y.initiatorType;
            R && ag(Y) && (y = y.responseEnd, f += R * (y < g ? 1 : (g - M) / (y - M)));
          }
          if (--a, e += 8 * (r + f) / (o.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var _h = null, yh = null;
  function ls(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function lg(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function og(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function rg(t, e, i, a) {
    return i = ls(
      i
    ).createElement(t), i[Ne] = a, i[je] = e, Ie(i, t, e), be(i), i;
  }
  function bh(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var xh = null;
  function C_() {
    var t = window.event;
    return t && t.type === "popstate" ? t === xh ? !1 : (xh = t, !0) : (xh = null, !1);
  }
  var Sh = typeof setTimeout == "function" ? setTimeout : void 0, N_ = typeof clearTimeout == "function" ? clearTimeout : void 0, sg = typeof Promise == "function" ? Promise : void 0, ug = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Sh, L_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof sg < "u" ? function(t) {
    return sg.resolve(null).then(t).catch(D_);
  } : Sh;
  function D_(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Za(t) {
    return t === "head";
  }
  function cg(t, e) {
    var i = e, a = 0;
    do {
      var o = i.nextSibling;
      if (t.removeChild(i), o && o.nodeType === 8)
        if (i = o.data, i === "/$" || i === "/&") {
          if (a === 0) {
            t.removeChild(o), Go(e);
            return;
          }
          a--;
        } else if (i === "$" || i === "$?" || i === "$~" || i === "$!" || i === "&")
          a++;
        else if (i === "html")
          Ch(
            t.ownerDocument.documentElement
          );
        else if (i === "head") {
          i = t.ownerDocument.head, Ch(i);
          for (var r = i.firstChild; r; ) {
            var f = r.nextSibling, g = r.nodeName;
            r[ee] || g === "SCRIPT" || g === "STYLE" || g === "LINK" && r.rel.toLowerCase() === "stylesheet" || i.removeChild(r), r = f;
          }
        } else
          i === "body" && Ch(t.ownerDocument.body);
      i = o;
    } while (i);
    Go(e);
  }
  function fg(t, e) {
    var i = t;
    t = 0;
    do {
      var a = i.nextSibling;
      if (i.nodeType === 1 ? e ? (i._stashedDisplay = i.style.display, i.style.display = "none") : (i.style.display = i._stashedDisplay || "", i.getAttribute("style") === "" && i.removeAttribute("style")) : i.nodeType === 3 && (e ? (i._stashedText = i.nodeValue, i.nodeValue = "") : i.nodeValue = i._stashedText || ""), a && a.nodeType === 8)
        if (i = a.data, i === "/$") {
          if (t === 0) break;
          t--;
        } else
          i !== "$" && i !== "$?" && i !== "$~" && i !== "$!" || t++;
      i = a;
    } while (i);
  }
  function hg(t, e, i) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, i != null && (t.style.viewTransitionClass = i), i = getComputedStyle(t), i.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var o = a = 0; o < e.length; o++) {
          var r = e[o];
          0 < r.width && 0 < r.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + i.paddingTop, t.marginBottom = "-" + i.paddingBottom);
    }
  }
  function dg(t, e) {
    t = t.style, e = e.style;
    var i = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), i = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (i = e.display, t.display = i == null || typeof i == "boolean" ? "" : i, i = e.margin, i != null ? t.margin = i : (i = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = i == null || typeof i == "boolean" ? "" : i, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function R_(t, e, i) {
    return i = i.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= i.innerHeight && t.left <= i.innerWidth
    };
  }
  function Th(t) {
    var e = t.getBoundingClientRect(), i = getComputedStyle(t);
    return R_(e, i, t);
  }
  function j_(t) {
    return t.documentElement.clientHeight;
  }
  function B_(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function U_(t, e, i, a, o, r, f, g, y) {
    var M = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = M.startViewTransition({
        update: function() {
          var A = M.defaultView, D = A.navigation && A.navigation.transition, at = M.fonts.status;
          a();
          var ht = [];
          if (at === "loaded" && (j_(M), M.fonts.status === "loading" && ht.push(M.fonts.ready)), at = ht.length, t !== null)
            for (var jt = t.suspenseyImages, O = 0, z = 0; z < jt.length; z++) {
              var N = jt[z];
              if (!N.complete) {
                var q = N.getBoundingClientRect();
                if (0 < q.bottom && 0 < q.right && q.top < A.innerHeight && q.left < A.innerWidth) {
                  if (O += Rg(N), O > Ju) {
                    ht.length = at;
                    break;
                  }
                  N = new Promise(
                    B_.bind(N)
                  ), ht.push(N);
                }
              }
            }
          if (0 < ht.length)
            return A = Promise.race([
              Promise.all(ht),
              new Promise(function(ct) {
                return setTimeout(ct, 500);
              })
            ]).then(o, o), (D ? Promise.allSettled([D.finished, A]) : A).then(r, r);
          if (o(), D)
            return D.finished.then(
              r,
              r
            );
          r();
        },
        types: i
      });
      M.__reactViewTransition = R;
      var Y = [];
      return R.ready.then(
        function() {
          for (var A = M.documentElement.getAnimations({
            subtree: !0
          }), D = 0; D < A.length; D++) {
            var at = A[D], ht = at.effect, jt = ht.pseudoElement;
            if (jt != null && jt.startsWith("::view-transition")) {
              Y.push(at), at = ht.getKeyframes();
              for (var O = jt = void 0, z = !0, N = 0; N < at.length; N++) {
                var q = at[N], ct = q.width;
                if (jt === void 0) jt = ct;
                else if (jt !== ct) {
                  z = !1;
                  break;
                }
                if (ct = q.height, O === void 0) O = ct;
                else if (O !== ct) {
                  z = !1;
                  break;
                }
                delete q.width, delete q.height, q.transform === "none" && delete q.transform;
              }
              z && jt !== void 0 && O !== void 0 && (ht.setKeyframes(at), z = getComputedStyle(
                ht.target,
                ht.pseudoElement
              ), z.width !== jt || z.height !== O) && (z = at[0], z.width = jt, z.height = O, z = at[at.length - 1], z.width = jt, z.height = O, ht.setKeyframes(at));
            }
          }
          f();
        },
        function(A) {
          M.__reactViewTransition === R && (M.__reactViewTransition = null);
          try {
            if (typeof A == "object" && A !== null)
              switch (A.name) {
                case "InvalidStateError":
                  (A.message === "View transition was skipped because document visibility state is hidden." || A.message === "Skipping view transition because document visibility state has become hidden." || A.message === "Skipping view transition because viewport size changed." || A.message === "Transition was aborted because of invalid state") && (A = null);
              }
            A !== null && y(A);
          } finally {
            a(), o(), f();
          }
        }
      ), R.finished.finally(function() {
        for (var A = 0; A < Y.length; A++)
          Y[A].cancel();
        M.__reactViewTransition === R && (M.__reactViewTransition = null), g();
      }), R;
    } catch {
      return a(), o(), f(), null;
    }
  }
  function Rl(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Rl.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : K({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Rl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, i = t.getAnimations({ subtree: !0 }), a = [], o = 0; o < i.length; o++) {
      var r = i[o].effect;
      r !== null && r.target === t && r.pseudoElement === e && a.push(i[o]);
    }
    return a;
  }, Rl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function mg(t) {
    return {
      name: t,
      group: new Rl("group", t),
      imagePair: new Rl("image-pair", t),
      old: new Rl("old", t),
      new: new Rl("new", t)
    };
  }
  function Nn(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Nn.prototype.addEventListener = function(t, e, i) {
    var a = null, o = null;
    if (!(i != null && typeof i != "boolean" && (a = i.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var r = this._eventListeners;
      if (gg(r, t, e, i) === -1) {
        var f = this, g = e;
        i != null && typeof i != "boolean" && i.once === !0 && (g = function(y) {
          f.removeEventListener(
            t,
            e,
            i
          ), typeof e == "function" ? e.call(this, y) : e.handleEvent(y);
        }), a !== null && (o = f.removeEventListener.bind(
          f,
          t,
          e,
          i
        ), a.addEventListener("abort", o, { once: !0 }), o = a.removeEventListener.bind(a, "abort", o)), a = ko(i), r.push({
          type: t,
          listener: e,
          optionsOrUseCapture: i,
          attachedListener: g,
          cleanup: o
        }), T(
          this._fragmentFiber.child,
          !1,
          k_,
          t,
          g,
          a
        );
      }
      this._eventListeners = r;
    }
  };
  function k_(t, e, i, a) {
    return P(t).addEventListener(
      e,
      i,
      a
    ), !1;
  }
  Nn.prototype.removeEventListener = function(t, e, i) {
    var a = this._eventListeners;
    if (a !== null && (e = gg(
      a,
      t,
      e,
      i
    ), e !== -1)) {
      var o = a[e];
      i = o.attachedListener;
      var r = o.cleanup;
      o = ko(o.optionsOrUseCapture), T(
        this._fragmentFiber.child,
        !1,
        H_,
        t,
        i,
        o
      ), a.splice(e, 1), r !== null && r();
    }
  };
  function H_(t, e, i, a) {
    return P(t).removeEventListener(
      e,
      i,
      a
    ), !1;
  }
  function ko(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function pg(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function gg(t, e, i, a) {
    if (t.length === 0) return -1;
    a = pg(a);
    for (var o = 0; o < t.length; o++) {
      var r = t[o];
      if (r.type === e && r.listener === i && pg(r.optionsOrUseCapture) === a)
        return o;
    }
    return -1;
  }
  Nn.prototype.dispatchEvent = function(t) {
    var e = Z(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = P(e);
    var i = this._eventListeners;
    if (i !== null && 0 < i.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (i)
        for (var o = 0; o < i.length; o++) {
          var r = i[o];
          a.addEventListener(
            r.type,
            r.attachedListener,
            ko(r.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), i)
        for (o = 0; o < i.length; o++)
          r = i[o], a.removeEventListener(
            r.type,
            r.attachedListener,
            ko(r.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Nn.prototype.focus = function(t) {
    T(
      this._fragmentFiber.child,
      !0,
      vg,
      t,
      void 0,
      void 0
    );
  };
  function vg(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), F_(t, e));
  }
  Nn.prototype.focusLast = function(t) {
    var e = [];
    T(
      this._fragmentFiber.child,
      !0,
      wh,
      e,
      void 0,
      void 0
    );
    for (var i = e.length - 1; 0 <= i && !vg(e[i], t); i--) ;
  };
  function wh(t, e) {
    return e.push(t), !1;
  }
  Nn.prototype.blur = function() {
    var t = Z(
      this._fragmentFiber
    );
    t !== null && (t = P(t), t = ls(t).activeElement, t !== null && T(
      this._fragmentFiber.child,
      !1,
      Z_,
      t,
      void 0,
      void 0
    ));
  };
  function Z_(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Nn.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), T(
      this._fragmentFiber.child,
      !1,
      P_,
      t,
      void 0,
      void 0
    );
  };
  function P_(t, e) {
    return t.tag === 6 || (t = P(t), e.observe(t)), !1;
  }
  Nn.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), T(
        this._fragmentFiber.child,
        !1,
        q_,
        t,
        void 0,
        void 0
      );
      for (var i = e = 0; i < oi.length; i++) {
        var a = oi[i];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : oi[e++] = a;
      }
      oi.length = e;
    }
  };
  function q_(t, e) {
    return t.tag === 6 || (t = P(t), e.unobserve(t)), !1;
  }
  var oi = [], zh = !1;
  function Y_(t, e, i) {
    oi.push({
      fragmentInstance: t,
      observer: e,
      instance: i
    }), zh || (zh = !0, W_(function() {
      zh = !1;
      var a = oi;
      oi = [];
      for (var o = 0; o < a.length; o++) {
        var r = a[o];
        r.observer.unobserve(r.instance);
      }
    }));
  }
  Nn.prototype.getClientRects = function() {
    var t = [];
    return T(
      this._fragmentFiber.child,
      !1,
      G_,
      t,
      void 0,
      void 0
    ), t;
  };
  function G_(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var i = t.ownerDocument.createRange();
      i.selectNodeContents(t), e.push.apply(e, i.getClientRects());
    } else
      t = P(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Nn.prototype.getRootNode = function(t) {
    var e = Z(
      this._fragmentFiber
    );
    return e === null ? this : P(e).getRootNode(t);
  }, Nn.prototype.compareDocumentPosition = function(t) {
    var e = Z(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    T(
      this._fragmentFiber.child,
      !1,
      wh,
      i,
      void 0,
      void 0
    );
    var a = P(e);
    if (i.length === 0) {
      if (i = a, tt(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (i = e);
      }
      e = this._fragmentFiber;
      var o = a = i.compareDocumentPosition(t);
      return i === t ? o = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = xt(e)[1], i === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (t = P(i).compareDocumentPosition(
        t
      ), o = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = P(i[0]), o = P(i[i.length - 1]);
    var r = tt(this._fragmentFiber) ? e.parentElement : a;
    if (r == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = r.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, r = r.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = e.compareDocumentPosition(t), g = o.compareDocumentPosition(t), y = f & Node.DOCUMENT_POSITION_CONTAINED_BY || g & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return g = a && r && f & Node.DOCUMENT_POSITION_FOLLOWING && g & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || r && o === t || y || g ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !r && o === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || V_(
      e,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function V_(t, e, i, a, o) {
    var r = dn(o);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (i = !!r)
        t: {
          for (; r !== null; ) {
            if (r.tag === 7 && (r === e || r.alternate === e)) {
              i = !0;
              break t;
            }
            r = r.return;
          }
          i = !1;
        }
      return i;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (r === null)
        return r = o.ownerDocument, o === r || o === r.documentElement || o === r.body;
      t: {
        for (r = e, e = Z(e); r !== null; ) {
          if (!(r.tag !== 5 && r.tag !== 3 && r.tag !== 27 || r !== e && r.alternate !== e)) {
            r = !0;
            break t;
          }
          r = r.return;
        }
        r = !1;
      }
      return r;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!r) && !(e = r === i) && (e = Q(
      i,
      r,
      vt
    ), e === null ? e = !1 : (T(
      e,
      !0,
      st,
      r,
      i
    ), r = ot, ot = null, e = r !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!r) && !(e = r === a) && (e = Q(
      a,
      r,
      vt
    ), e === null ? e = !1 : (T(
      e,
      !0,
      zt,
      r,
      a
    ), r = ot, et = ot = null, e = r !== null)), e) : !1;
  }
  function _g(t, e) {
    var i = t.ownerDocument.createRange();
    i.selectNodeContents(t), t = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Nn.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(p(566));
    var e = [];
    T(
      this._fragmentFiber.child,
      !1,
      wh,
      e,
      void 0,
      void 0
    );
    var i = t !== !1;
    if (e.length === 0) {
      var a = xt(
        this._fragmentFiber
      );
      if (a = i ? a[1] || a[0] || Z(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = P(a), _g(t, i);
        return;
      }
      if (a = P(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          i = "host" in a ? a.host : null, i !== null && i.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = i ? e.length - 1 : 0; a !== (i ? -1 : e.length); ) {
      var o = e[a];
      o.tag === 6 ? (o = P(o), _g(o, i)) : P(o).scrollIntoView(t), a += i ? -1 : 1;
    }
  };
  function X_(t, e) {
    return t = P(t), yg(t, e), !1;
  }
  function yg(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function bg(t, e) {
    var i = e._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var o = i[a];
        t.addEventListener(
          o.type,
          o.attachedListener,
          ko(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (i = e._observers, i !== null && i.forEach(function(r) {
      for (var f = 0, g = 0; g < oi.length; g++) {
        var y = oi[g];
        (y.fragmentInstance !== e || y.observer !== r || y.instance !== t) && (oi[f++] = y);
      }
      oi.length = f, r.observe(t);
    }), yg(t, e));
  }
  function Q_(t, e) {
    var i = e._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var o = i[a];
        t.removeEventListener(
          o.type,
          o.attachedListener,
          ko(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (i = e._observers, i !== null && i.forEach(function(r) {
      typeof r.rootMargin == "string" ? Y_(
        e,
        r,
        t
      ) : r.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Eh(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var i = e;
      switch (e = e.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Eh(i), Jn(i);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (i.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(i);
    }
  }
  function I_(t, e, i, a) {
    for (; t.nodeType === 1; ) {
      var o = i;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[ee])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (r = t.getAttribute("rel"), r === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (r !== o.rel || t.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || t.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || t.getAttribute("title") !== (o.title == null ? null : o.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (r = t.getAttribute("src"), (r !== (o.src == null ? null : o.src) || t.getAttribute("type") !== (o.type == null ? null : o.type) || t.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && r && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var r = o.name == null ? null : "" + o.name;
        if (o.type === "hidden" && t.getAttribute("name") === r)
          return t;
      } else return t;
      if (t = Qn(t.nextSibling), t === null) break;
    }
    return null;
  }
  function K_(t, e, i) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !i || (t = Qn(t.nextSibling), t === null)) return null;
    return t;
  }
  function xg(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Qn(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ah(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Oh(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function J_(t, e) {
    var i = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || i.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), i.removeEventListener("DOMContentLoaded", a);
      };
      i.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Qn(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Mh = null;
  function Sg(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var i = t.data;
        if (i === "/$" || i === "/&") {
          if (e === 0)
            return Qn(t.nextSibling);
          e--;
        } else
          i !== "$" && i !== "$!" && i !== "$?" && i !== "$~" && i !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Tg(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var i = t.data;
        if (i === "$" || i === "$!" || i === "$?" || i === "$~" || i === "&") {
          if (e === 0) return t;
          e--;
        } else i !== "/$" && i !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function F_(t, e) {
    function i() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", i, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", i, !0);
    }
    return a;
  }
  function W_(t) {
    ug(function() {
      ug(function(e) {
        return t(e);
      });
    });
  }
  function wg(t, e, i) {
    switch (e = ls(i), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(p(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(p(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(p(454));
        return t;
      default:
        throw Error(p(451));
    }
  }
  function zg(t, e, i) {
    for (var a in i) {
      var o = i[a];
      i.hasOwnProperty(a) && o != null && le(t, e, a, null, A_, o);
    }
    i.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === zn && (t.onclick = null), Jn(t);
  }
  function Ch(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Jn(t);
  }
  var In = /* @__PURE__ */ new Map(), Eg = /* @__PURE__ */ new Set();
  function os(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ii = St.d;
  St.d = {
    f: $_,
    r: t1,
    D: e1,
    C: n1,
    L: i1,
    m: a1,
    X: o1,
    S: l1,
    M: r1
  };
  function $_() {
    var t = Ii.f(), e = Pu();
    return t || e;
  }
  function t1(t) {
    var e = ci(t);
    e !== null && e.tag === 5 && e.type === "form" ? Om(e) : Ii.r(t);
  }
  var Ho = typeof document > "u" ? null : document;
  function Ag(t, e, i) {
    var a = Ho;
    if (a && typeof e == "string" && e) {
      var o = Tt(e);
      o = 'link[rel="' + t + '"][href="' + o + '"]', typeof i == "string" && (o += '[crossorigin="' + i + '"]'), Eg.has(o) || (Eg.add(o), t = { rel: t, crossOrigin: i, href: e }, a.querySelector(o) === null && (e = a.createElement("link"), Ie(e, "link", t), be(e), a.head.appendChild(e)));
    }
  }
  function e1(t) {
    Ii.D(t), Ag("dns-prefetch", t, null);
  }
  function n1(t, e) {
    Ii.C(t, e), Ag("preconnect", t, e);
  }
  function i1(t, e, i) {
    Ii.L(t, e, i);
    var a = Ho;
    if (a && t && e) {
      var o = 'link[rel="preload"][as="' + Tt(e) + '"]';
      e === "image" && i && i.imageSrcSet ? (o += '[imagesrcset="' + Tt(
        i.imageSrcSet
      ) + '"]', typeof i.imageSizes == "string" && (o += '[imagesizes="' + Tt(
        i.imageSizes
      ) + '"]')) : o += '[href="' + Tt(t) + '"]';
      var r = o;
      switch (e) {
        case "style":
          r = Zo(t);
          break;
        case "script":
          r = Po(t);
      }
      if (!(In.has(r) || (t = K(
        {
          rel: "preload",
          href: e === "image" && i && i.imageSrcSet ? void 0 : t,
          as: e
        },
        i
      ), In.set(r, t), a.querySelector(o) !== null || e === "style" && a.querySelector(rs(r)) || e === "script" && a.querySelector(ss(r))))) {
        var f = a.createElement("link");
        Ie(f, "link", t), e === "style" && (f[Li] = !0, f.onload = f.onerror = function() {
          ol(f);
        }), be(f), a.head.appendChild(f);
      }
    }
  }
  function a1(t, e) {
    Ii.m(t, e);
    var i = Ho;
    if (i && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", o = 'link[rel="modulepreload"][as="' + Tt(a) + '"][href="' + Tt(t) + '"]', r = o;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = Po(t);
      }
      if (!In.has(r) && (t = K({ rel: "modulepreload", href: t }, e), In.set(r, t), i.querySelector(o) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (i.querySelector(ss(r)))
              return;
        }
        a = i.createElement("link"), Ie(a, "link", t), be(a), i.head.appendChild(a);
      }
    }
  }
  function l1(t, e, i) {
    Ii.S(t, e, i);
    var a = Ho;
    if (a && t) {
      var o = se(a).hoistableStyles, r = Zo(t);
      e = e || "default";
      var f = o.get(r);
      if (!f) {
        var g = { loading: 0, preload: null };
        if (f = a.querySelector(
          rs(r)
        ))
          g.loading = 5;
        else {
          t = K(
            { rel: "stylesheet", href: t, "data-precedence": e },
            i
          ), (i = In.get(r)) && Nh(t, i);
          var y = f = a.createElement("link");
          be(y), Ie(y, "link", t), y._p = new Promise(function(M, R) {
            y.onload = M, y.onerror = R;
          }), y.addEventListener("load", function() {
            g.loading |= 1;
          }), y.addEventListener("error", function() {
            g.loading |= 2;
          }), g.loading |= 4, Iu(f, e, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: g
        }, o.set(r, f);
      }
    }
  }
  function o1(t, e) {
    Ii.X(t, e);
    var i = Ho;
    if (i && t) {
      var a = se(i).hoistableScripts, o = Po(t), r = a.get(o);
      r || (r = i.querySelector(ss(o)), r || (t = K({ src: t, async: !0 }, e), (e = In.get(o)) && Lh(t, e), r = i.createElement("script"), be(r), Ie(r, "link", t), i.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function r1(t, e) {
    Ii.M(t, e);
    var i = Ho;
    if (i && t) {
      var a = se(i).hoistableScripts, o = Po(t), r = a.get(o);
      r || (r = i.querySelector(ss(o)), r || (t = K({ src: t, async: !0, type: "module" }, e), (e = In.get(o)) && Lh(t, e), r = i.createElement("script"), be(r), Ie(r, "link", t), i.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function Og(t, e, i, a) {
    var o = (o = Re.current) ? os(o) : null;
    if (!o) throw Error(p(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof i.precedence == "string" && typeof i.href == "string" ? (i = Zo(i.href), e = se(
          o
        ).hoistableStyles, a = e.get(i), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(i, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (i.rel === "stylesheet" && typeof i.href == "string" && typeof i.precedence == "string") {
          t = Zo(i.href);
          var r = se(
            o
          ).hoistableStyles, f = r.get(t);
          if (f || (o = o.ownerDocument || o, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, r.set(t, f), (r = o.querySelector(
            rs(t)
          )) ? r._p || (f.instance = r, f.state.loading = 5) : (r = In.get(t), r || (r = {
            rel: "preload",
            as: "style",
            href: i.href,
            crossOrigin: i.crossOrigin,
            integrity: i.integrity,
            media: i.media,
            hrefLang: i.hrefLang,
            referrerPolicy: i.referrerPolicy
          }, In.set(t, r)), s1(
            o,
            t,
            r,
            f.state
          ))), e && a === null)
            throw Error(p(528, ""));
          return f;
        }
        if (e && a !== null)
          throw Error(p(529, ""));
        return null;
      case "script":
        return e = i.async, i = i.src, typeof i == "string" && e && typeof e != "function" && typeof e != "symbol" ? (i = Po(i), e = se(
          o
        ).hoistableScripts, a = e.get(i), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(i, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(p(444, t));
    }
  }
  function Zo(t) {
    return 'href="' + Tt(t) + '"';
  }
  function rs(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Mg(t) {
    return K({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function s1(t, e, i, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Li] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Li] = !0, e.onload = e.onerror = ol.bind(null, e), Ie(e, "link", i), be(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Po(t) {
    return '[src="' + Tt(t) + '"]';
  }
  function ss(t) {
    return "script[async]" + t;
  }
  function Cg(t, e, i) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Tt(i.href) + '"]'
          );
          if (a)
            return e.instance = a, be(a), a;
          var o = K({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), be(a), Ie(a, "style", o), Iu(a, i.precedence, t), e.instance = a;
        case "stylesheet":
          o = Zo(i.href);
          var r = t.querySelector(
            rs(o)
          );
          if (r)
            return e.state.loading |= 4, e.instance = r, be(r), r;
          a = Mg(i), (o = In.get(o)) && Nh(a, o), r = (t.ownerDocument || t).createElement("link"), be(r);
          var f = r;
          return f._p = new Promise(function(g, y) {
            f.onload = g, f.onerror = y;
          }), Ie(r, "link", a), e.state.loading |= 4, Iu(r, i.precedence, t), e.instance = r;
        case "script":
          return r = Po(i.src), (o = t.querySelector(
            ss(r)
          )) ? (e.instance = o, be(o), o) : (a = i, (o = In.get(r)) && (a = K({}, i), Lh(a, o)), t = t.ownerDocument || t, o = t.createElement("script"), be(o), Ie(o, "link", a), t.head.appendChild(o), e.instance = o);
        case "void":
          return null;
        default:
          throw Error(p(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Iu(a, i.precedence, t));
    return e.instance;
  }
  function Iu(t, e, i) {
    for (var a = i.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = a.length ? a[a.length - 1] : null, r = o, f = 0; f < a.length; f++) {
      var g = a[f];
      if (g.dataset.precedence === e) r = g;
      else if (r !== o) break;
    }
    r ? r.parentNode.insertBefore(t, r.nextSibling) : (e = i.nodeType === 9 ? i.head : i, e.insertBefore(t, e.firstChild));
  }
  function Nh(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Lh(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Ku = null;
  function Ng(t, e, i) {
    if (Ku === null) {
      var a = /* @__PURE__ */ new Map(), o = Ku = /* @__PURE__ */ new Map();
      o.set(i, a);
    } else
      o = Ku, a = o.get(i), a || (a = /* @__PURE__ */ new Map(), o.set(i, a));
    if (a.has(t)) return a;
    for (a.set(t, null), i = i.getElementsByTagName(t), o = 0; o < i.length; o++) {
      var r = i[o];
      if (!(r[ee] || r[Ne] || t === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = r.getAttribute(e) || "";
        f = t + f;
        var g = a.get(f);
        g ? g.push(r) : a.set(f, [r]);
      }
    }
    return a;
  }
  function Dh(t, e, i) {
    t = t.ownerDocument || t, t.head.insertBefore(
      i,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function u1(t, e, i) {
    if (i === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function Lg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Dg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Rg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function jg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Rg(e), t.suspenseyImages.push(e)), t = h1.bind(t), e.decode().then(t, t));
  }
  function c1(t, e, i, a) {
    if (i.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var o = Zo(a.href), r = e.querySelector(
          rs(o)
        );
        if (r) {
          e = r._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = us.bind(t), e.then(t, t)), i.state.loading |= 4, i.instance = r, be(r);
          return;
        }
        r = e.ownerDocument || e, a = Mg(a), (o = In.get(o)) && Nh(a, o), r = r.createElement("link"), be(r);
        var f = r;
        f._p = new Promise(function(g, y) {
          f.onload = g, f.onerror = y;
        }), Ie(r, "link", a), i.instance = r;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(i, e), (e = i.state.preload) && (i.state.loading & 3) === 0 && (t.count++, i = us.bind(t), e.addEventListener("load", i), e.addEventListener("error", i));
    }
  }
  var Ju = 0;
  function f1(t, e) {
    return t.stylesheets && t.count === 0 && Wu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(i) {
      var a = setTimeout(function() {
        if (t.stylesheets && Wu(t, t.stylesheets), t.unsuspend) {
          var r = t.unsuspend;
          t.unsuspend = null, r();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Ju === 0 && (Ju = 62500 * M_());
      var o = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Wu(t, t.stylesheets), t.unsuspend)) {
            var r = t.unsuspend;
            t.unsuspend = null, r();
          }
        },
        (t.imgBytes > Ju ? 50 : 800) + e
      );
      return t.unsuspend = i, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(o);
      };
    } : null;
  }
  function Bg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Wu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function us() {
    this.count--, Bg(this);
  }
  function h1() {
    this.imgCount--, Bg(this);
  }
  var Fu = null;
  function Wu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Fu = /* @__PURE__ */ new Map(), e.forEach(d1, t), Fu = null, us.call(t));
  }
  function d1(t, e) {
    if (!(e.state.loading & 4)) {
      var i = Fu.get(t);
      if (i) var a = i.get(null);
      else {
        i = /* @__PURE__ */ new Map(), Fu.set(t, i);
        for (var o = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), r = 0; r < o.length; r++) {
          var f = o[r];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (i.set(f.dataset.precedence, f), a = f);
        }
        a && i.set(null, a);
      }
      o = e.instance, f = o.getAttribute("data-precedence"), r = i.get(f) || a, r === a && i.set(null, o), i.set(f, o), this.count++, a = us.bind(this), o.addEventListener("load", a), o.addEventListener("error", a), r ? r.parentNode.insertBefore(o, r.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(o, t.firstChild)), e.state.loading |= 4;
    }
  }
  var qo = {
    $$typeof: oe,
    Provider: null,
    Consumer: null,
    _currentValue: en,
    _currentValue2: en,
    _threadCount: 0
  };
  function m1(t, e, i, a, o, r, f, g, y) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = lr(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = lr(0), this.hiddenUpdates = lr(null), this.identifierPrefix = a, this.onUncaughtError = o, this.onCaughtError = r, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = y, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ug(t, e, i, a, o, r, f, g, y, M, R, Y) {
    return t = new m1(
      t,
      e,
      i,
      f,
      y,
      M,
      R,
      Y,
      g
    ), e = 1, r === !0 && (e |= 24), r = we(3, null, null, e), t.current = r, r.stateNode = t, e = Qc(), e.refCount++, t.pooledCache = e, e.refCount++, r.memoizedState = {
      element: a,
      isDehydrated: i,
      cache: e
    }, Fc(r), t;
  }
  function kg(t) {
    return t ? (t = Le, t) : Le;
  }
  function Hg(t, e, i, a, o, r) {
    o = kg(o), a.context === null ? a.context = o : a.pendingContext = o, a = Oa(e), a.payload = { element: i }, r = r === void 0 ? null : r, r !== null && (a.callback = r), i = Ma(t, a, e), i !== null && (wn(i, t, e), Zr(i, t, e));
  }
  function Zg(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var i = t.retryLane;
      t.retryLane = i !== 0 && i < e ? i : e;
    }
  }
  function Rh(t, e) {
    Zg(t, e), (t = t.alternate) && Zg(t, e);
  }
  function Pg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ct(t, 67108864);
      e !== null && wn(e, t, 67108864), Rh(t, 67108864);
    }
  }
  function qg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Cn();
      e = na(e);
      var i = Ct(t, e);
      i !== null && wn(i, t, e), Rh(t, e);
    }
  }
  var Yo = !0;
  function p1(t, e, i, a) {
    var o = ft.T;
    ft.T = null;
    var r = St.p;
    try {
      St.p = 2, jh(t, e, i, a);
    } finally {
      St.p = r, ft.T = o;
    }
  }
  function g1(t, e, i, a) {
    var o = ft.T;
    ft.T = null;
    var r = St.p;
    try {
      St.p = 8, jh(t, e, i, a);
    } finally {
      St.p = r, ft.T = o;
    }
  }
  function jh(t, e, i, a) {
    if (Yo) {
      var o = Bh(a);
      if (o === null)
        gh(
          t,
          e,
          a,
          $u,
          i
        ), Gg(t, a);
      else if (_1(
        o,
        t,
        e,
        i,
        a
      ))
        a.stopPropagation();
      else if (Gg(t, a), e & 4 && -1 < v1.indexOf(t)) {
        for (; o !== null; ) {
          var r = ci(o);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
                  var f = ui(r.pendingLanes);
                  if (f !== 0) {
                    var g = r;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; f; ) {
                      var y = 1 << 31 - ln(f);
                      g.entanglements[1] |= y, f &= ~y;
                    }
                    zi(r), (Wt & 6) === 0 && (ku = an() + 500, ns(0));
                  }
                }
                break;
              case 31:
              case 13:
                g = Ct(r, 2), g !== null && wn(g, r, 2), Pu(), Rh(r, 2);
            }
          if (r = Bh(a), r === null && gh(
            t,
            e,
            a,
            $u,
            i
          ), r === o) break;
          o = r;
        }
        o !== null && a.stopPropagation();
      } else
        gh(
          t,
          e,
          a,
          null,
          i
        );
    }
  }
  function Bh(t) {
    return t = cr(t), Uh(t);
  }
  var $u = null;
  function Uh(t) {
    if ($u = null, t = dn(t), t !== null) {
      var e = S(t);
      if (e === null) t = null;
      else {
        var i = e.tag;
        if (i === 13) {
          if (t = E(e), t !== null) return t;
          t = null;
        } else if (i === 31) {
          if (t = j(e), t !== null) return t;
          t = null;
        } else if (i === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return $u = t, null;
  }
  function Yg(t) {
    switch (t) {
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
      case "fullscreenerror":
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (zs()) {
          case er:
            return 2;
          case nr:
            return 8;
          case Gl:
          case Sc:
            return 32;
          case Es:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var kh = !1, Pa = null, qa = null, Ya = null, cs = /* @__PURE__ */ new Map(), fs = /* @__PURE__ */ new Map(), Ga = [], v1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Gg(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Pa = null;
        break;
      case "dragenter":
      case "dragleave":
        qa = null;
        break;
      case "mouseover":
      case "mouseout":
        Ya = null;
        break;
      case "pointerover":
      case "pointerout":
        cs.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        fs.delete(e.pointerId);
    }
  }
  function hs(t, e, i, a, o, r) {
    return t === null || t.nativeEvent !== r ? (t = {
      blockedOn: e,
      domEventName: i,
      eventSystemFlags: a,
      nativeEvent: r,
      targetContainers: [o]
    }, e !== null && (e = ci(e), e !== null && Pg(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, o !== null && e.indexOf(o) === -1 && e.push(o), t);
  }
  function _1(t, e, i, a, o) {
    switch (e) {
      case "focusin":
        return Pa = hs(
          Pa,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "dragenter":
        return qa = hs(
          qa,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "mouseover":
        return Ya = hs(
          Ya,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "pointerover":
        var r = o.pointerId;
        return cs.set(
          r,
          hs(
            cs.get(r) || null,
            t,
            e,
            i,
            a,
            o
          )
        ), !0;
      case "gotpointercapture":
        return r = o.pointerId, fs.set(
          r,
          hs(
            fs.get(r) || null,
            t,
            e,
            i,
            a,
            o
          )
        ), !0;
    }
    return !1;
  }
  function Vg(t) {
    var e = dn(t.target);
    if (e !== null) {
      var i = S(e);
      if (i !== null) {
        if (e = i.tag, e === 13) {
          if (e = E(i), e !== null) {
            t.blockedOn = e, Cs(t.priority, function() {
              qg(i);
            });
            return;
          }
        } else if (e === 31) {
          if (e = j(i), e !== null) {
            t.blockedOn = e, Cs(t.priority, function() {
              qg(i);
            });
            return;
          }
        } else if (e === 3 && i.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function tc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var i = Bh(t.nativeEvent);
      if (i === null) {
        i = t.nativeEvent;
        var a = new i.constructor(
          i.type,
          i
        );
        sl = a, i.target.dispatchEvent(a), sl = null;
      } else
        return e = ci(i), e !== null && Pg(e), t.blockedOn = i, !1;
      e.shift();
    }
    return !0;
  }
  function Xg(t, e, i) {
    tc(t) && i.delete(e);
  }
  function y1() {
    kh = !1, Pa !== null && tc(Pa) && (Pa = null), qa !== null && tc(qa) && (qa = null), Ya !== null && tc(Ya) && (Ya = null), cs.forEach(Xg), fs.forEach(Xg);
  }
  function ec(t, e) {
    t.blockedOn === e && (t.blockedOn = null, kh || (kh = !0, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      y1
    )));
  }
  var nc = null;
  function Qg(t) {
    nc !== t && (nc = t, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      function() {
        nc === t && (nc = null);
        for (var e = 0; e < t.length; e += 3) {
          var i = t[e], a = t[e + 1], o = t[e + 2];
          if (typeof a != "function") {
            if (Uh(a || i) === null)
              continue;
            break;
          }
          var r = ci(i);
          r !== null && (t.splice(e, 3), e -= 3, yf(
            r,
            {
              pending: !0,
              data: o,
              method: i.method,
              action: a
            },
            a,
            o
          ));
        }
      }
    ));
  }
  function Go(t) {
    function e(y) {
      return ec(y, t);
    }
    Pa !== null && ec(Pa, t), qa !== null && ec(qa, t), Ya !== null && ec(Ya, t), cs.forEach(e), fs.forEach(e);
    for (var i = 0; i < Ga.length; i++) {
      var a = Ga[i];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Ga.length && (i = Ga[0], i.blockedOn === null); )
      Vg(i), i.blockedOn === null && Ga.shift();
    if (i = (t.ownerDocument || t).$$reactFormReplay, i != null)
      for (a = 0; a < i.length; a += 3) {
        var o = i[a], r = i[a + 1], f = o[je] || null;
        if (typeof r == "function")
          f || Qg(i);
        else if (f) {
          var g = null;
          if (r && r.hasAttribute("formAction")) {
            if (o = r, f = r[je] || null)
              g = f.formAction;
            else if (Uh(o) !== null) continue;
          } else g = f.action;
          typeof g == "function" ? i[a + 1] = g : (i.splice(a, 3), a -= 3), Qg(i);
        }
      }
  }
  function Ig() {
    function t(r) {
      r.canIntercept && r.info === "react-transition" && r.intercept({
        handler: function() {
          return new Promise(function(f) {
            return o = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      o !== null && (o(), o = null), a || setTimeout(i, 20);
    }
    function i() {
      if (!a && !navigation.transition) {
        var r = navigation.currentEntry;
        r && r.url != null && navigation.navigate(r.url, {
          state: r.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, o = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(i, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), o !== null && (o(), o = null);
      };
    }
  }
  function Hh(t) {
    this._internalRoot = t;
  }
  ic.prototype.render = Hh.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(p(409));
    var i = e.current, a = Cn();
    Hg(i, a, t, e, null, null);
  }, ic.prototype.unmount = Hh.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Hg(t.current, 2, null, t, null, null), Pu(), e[Bn] = null;
    }
  };
  function ic(t) {
    this._internalRoot = t;
  }
  ic.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Ms();
      t = { blockedOn: null, target: t, priority: e };
      for (var i = 0; i < Ga.length && e !== 0 && e < Ga[i].priority; i++) ;
      Ga.splice(i, 0, t), i === 0 && Vg(t);
    }
  };
  var Kg = d.version;
  if (Kg !== "19.3.1")
    throw Error(
      p(
        527,
        Kg,
        "19.3.1"
      )
    );
  St.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(p(188)) : (t = Object.keys(t).join(","), Error(p(268, t)));
    return t = G(e), t = t !== null ? U(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var b1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ft,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ac = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ac.isDisabled && ac.supportsFiber)
      try {
        tl = ac.inject(
          b1
        ), Pe = ac;
      } catch {
      }
  }
  return ms.createRoot = function(t, e) {
    if (!_(t)) throw Error(p(299));
    var i = !1, a = "", o = km, r = Hm, f = Zm;
    return e != null && (e.unstable_strictMode === !0 && (i = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (o = e.onUncaughtError), e.onCaughtError !== void 0 && (r = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError)), e = Ug(
      t,
      1,
      !1,
      null,
      null,
      i,
      a,
      null,
      o,
      r,
      f,
      Ig
    ), t[Bn] = e.current, ph(t), new Hh(e);
  }, ms.hydrateRoot = function(t, e, i) {
    if (!_(t)) throw Error(p(299));
    var a = !1, o = "", r = km, f = Hm, g = Zm, y = null;
    return i != null && (i.unstable_strictMode === !0 && (a = !0), i.identifierPrefix !== void 0 && (o = i.identifierPrefix), i.onUncaughtError !== void 0 && (r = i.onUncaughtError), i.onCaughtError !== void 0 && (f = i.onCaughtError), i.onRecoverableError !== void 0 && (g = i.onRecoverableError), i.formState !== void 0 && (y = i.formState)), e = Ug(
      t,
      1,
      !0,
      e,
      i ?? null,
      a,
      o,
      y,
      r,
      f,
      g,
      Ig
    ), e.context = kg(null), i = e.current, a = Cn(), a = na(a), o = Oa(a), o.callback = null, Ma(i, o, a), i = a, e.current.lanes = i, al(e, i), zi(e), t[Bn] = e.current, ph(t), new ic(e);
  }, ms.version = "19.3.1", ms;
}
var lv;
function L1() {
  if (lv) return Ph.exports;
  lv = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (d) {
        console.error(d);
      }
  }
  return u(), Ph.exports = N1(), Ph.exports;
}
var D1 = L1();
/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */
function R1(u, d, m) {
  return (d = B1(d)) in u ? Object.defineProperty(u, d, {
    value: m,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : u[d] = m, u;
}
function ov(u, d) {
  var m = Object.keys(u);
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(u);
    d && (p = p.filter(function(_) {
      return Object.getOwnPropertyDescriptor(u, _).enumerable;
    })), m.push.apply(m, p);
  }
  return m;
}
function F(u) {
  for (var d = 1; d < arguments.length; d++) {
    var m = arguments[d] != null ? arguments[d] : {};
    d % 2 ? ov(Object(m), !0).forEach(function(p) {
      R1(u, p, m[p]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(u, Object.getOwnPropertyDescriptors(m)) : ov(Object(m)).forEach(function(p) {
      Object.defineProperty(u, p, Object.getOwnPropertyDescriptor(m, p));
    });
  }
  return u;
}
function j1(u, d) {
  if (typeof u != "object" || !u) return u;
  var m = u[Symbol.toPrimitive];
  if (m !== void 0) {
    var p = m.call(u, d);
    if (typeof p != "object") return p;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (d === "string" ? String : Number)(u);
}
function B1(u) {
  var d = j1(u, "string");
  return typeof d == "symbol" ? d : d + "";
}
const rv = () => {
};
let Td = {}, Kv = {}, Jv = null, Fv = {
  mark: rv,
  measure: rv
};
try {
  typeof window < "u" && (Td = window), typeof document < "u" && (Kv = document), typeof MutationObserver < "u" && (Jv = MutationObserver), typeof performance < "u" && (Fv = performance);
} catch {
}
const {
  userAgent: sv = ""
} = Td.navigator || {}, Ia = Td, me = Kv, uv = Jv, oc = Fv;
Ia.document;
const Fi = !!me.documentElement && !!me.head && typeof me.addEventListener == "function" && typeof me.createElement == "function", Wv = ~sv.indexOf("MSIE") || ~sv.indexOf("Trident/");
var U1 = /fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/, k1 = /Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i, $v = {
  classic: {
    fa: "solid",
    fas: "solid",
    "fa-solid": "solid",
    far: "regular",
    "fa-regular": "regular",
    fal: "light",
    "fa-light": "light",
    fat: "thin",
    "fa-thin": "thin",
    fab: "brands",
    "fa-brands": "brands"
  },
  duotone: {
    fa: "solid",
    fad: "solid",
    "fa-solid": "solid",
    "fa-duotone": "solid",
    fadr: "regular",
    "fa-regular": "regular",
    fadl: "light",
    "fa-light": "light",
    fadt: "thin",
    "fa-thin": "thin"
  },
  sharp: {
    fa: "solid",
    fass: "solid",
    "fa-solid": "solid",
    fasr: "regular",
    "fa-regular": "regular",
    fasl: "light",
    "fa-light": "light",
    fast: "thin",
    "fa-thin": "thin"
  },
  "sharp-duotone": {
    fa: "solid",
    fasds: "solid",
    "fa-solid": "solid",
    fasdr: "regular",
    "fa-regular": "regular",
    fasdl: "light",
    "fa-light": "light",
    fasdt: "thin",
    "fa-thin": "thin"
  }
}, H1 = {
  GROUP: "duotone-group",
  PRIMARY: "primary",
  SECONDARY: "secondary"
}, t0 = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone"], tn = "classic", pc = "duotone", Z1 = "sharp", P1 = "sharp-duotone", e0 = [tn, pc, Z1, P1], q1 = {
  classic: {
    900: "fas",
    400: "far",
    normal: "far",
    300: "fal",
    100: "fat"
  },
  duotone: {
    900: "fad",
    400: "fadr",
    300: "fadl",
    100: "fadt"
  },
  sharp: {
    900: "fass",
    400: "fasr",
    300: "fasl",
    100: "fast"
  },
  "sharp-duotone": {
    900: "fasds",
    400: "fasdr",
    300: "fasdl",
    100: "fasdt"
  }
}, Y1 = {
  "Font Awesome 6 Free": {
    900: "fas",
    400: "far"
  },
  "Font Awesome 6 Pro": {
    900: "fas",
    400: "far",
    normal: "far",
    300: "fal",
    100: "fat"
  },
  "Font Awesome 6 Brands": {
    400: "fab",
    normal: "fab"
  },
  "Font Awesome 6 Duotone": {
    900: "fad",
    400: "fadr",
    normal: "fadr",
    300: "fadl",
    100: "fadt"
  },
  "Font Awesome 6 Sharp": {
    900: "fass",
    400: "fasr",
    normal: "fasr",
    300: "fasl",
    100: "fast"
  },
  "Font Awesome 6 Sharp Duotone": {
    900: "fasds",
    400: "fasdr",
    normal: "fasdr",
    300: "fasdl",
    100: "fasdt"
  }
}, G1 = /* @__PURE__ */ new Map([["classic", {
  defaultShortPrefixId: "fas",
  defaultStyleId: "solid",
  styleIds: ["solid", "regular", "light", "thin", "brands"],
  futureStyleIds: [],
  defaultFontWeight: 900
}], ["sharp", {
  defaultShortPrefixId: "fass",
  defaultStyleId: "solid",
  styleIds: ["solid", "regular", "light", "thin"],
  futureStyleIds: [],
  defaultFontWeight: 900
}], ["duotone", {
  defaultShortPrefixId: "fad",
  defaultStyleId: "solid",
  styleIds: ["solid", "regular", "light", "thin"],
  futureStyleIds: [],
  defaultFontWeight: 900
}], ["sharp-duotone", {
  defaultShortPrefixId: "fasds",
  defaultStyleId: "solid",
  styleIds: ["solid", "regular", "light", "thin"],
  futureStyleIds: [],
  defaultFontWeight: 900
}]]), V1 = {
  classic: {
    solid: "fas",
    regular: "far",
    light: "fal",
    thin: "fat",
    brands: "fab"
  },
  duotone: {
    solid: "fad",
    regular: "fadr",
    light: "fadl",
    thin: "fadt"
  },
  sharp: {
    solid: "fass",
    regular: "fasr",
    light: "fasl",
    thin: "fast"
  },
  "sharp-duotone": {
    solid: "fasds",
    regular: "fasdr",
    light: "fasdl",
    thin: "fasdt"
  }
}, X1 = ["fak", "fa-kit", "fakd", "fa-kit-duotone"], cv = {
  kit: {
    fak: "kit",
    "fa-kit": "kit"
  },
  "kit-duotone": {
    fakd: "kit-duotone",
    "fa-kit-duotone": "kit-duotone"
  }
}, Q1 = ["kit"], I1 = {
  kit: {
    "fa-kit": "fak"
  }
}, K1 = ["fak", "fakd"], J1 = {
  kit: {
    fak: "fa-kit"
  }
}, fv = {
  kit: {
    kit: "fak"
  },
  "kit-duotone": {
    "kit-duotone": "fakd"
  }
}, rc = {
  GROUP: "duotone-group",
  SWAP_OPACITY: "swap-opacity",
  PRIMARY: "primary",
  SECONDARY: "secondary"
}, F1 = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone"], W1 = ["fak", "fa-kit", "fakd", "fa-kit-duotone"], $1 = {
  "Font Awesome Kit": {
    400: "fak",
    normal: "fak"
  },
  "Font Awesome Kit Duotone": {
    400: "fakd",
    normal: "fakd"
  }
}, ty = {
  classic: {
    "fa-brands": "fab",
    "fa-duotone": "fad",
    "fa-light": "fal",
    "fa-regular": "far",
    "fa-solid": "fas",
    "fa-thin": "fat"
  },
  duotone: {
    "fa-regular": "fadr",
    "fa-light": "fadl",
    "fa-thin": "fadt"
  },
  sharp: {
    "fa-solid": "fass",
    "fa-regular": "fasr",
    "fa-light": "fasl",
    "fa-thin": "fast"
  },
  "sharp-duotone": {
    "fa-solid": "fasds",
    "fa-regular": "fasdr",
    "fa-light": "fasdl",
    "fa-thin": "fasdt"
  }
}, ey = {
  classic: ["fas", "far", "fal", "fat", "fad"],
  duotone: ["fadr", "fadl", "fadt"],
  sharp: ["fass", "fasr", "fasl", "fast"],
  "sharp-duotone": ["fasds", "fasdr", "fasdl", "fasdt"]
}, ed = {
  classic: {
    fab: "fa-brands",
    fad: "fa-duotone",
    fal: "fa-light",
    far: "fa-regular",
    fas: "fa-solid",
    fat: "fa-thin"
  },
  duotone: {
    fadr: "fa-regular",
    fadl: "fa-light",
    fadt: "fa-thin"
  },
  sharp: {
    fass: "fa-solid",
    fasr: "fa-regular",
    fasl: "fa-light",
    fast: "fa-thin"
  },
  "sharp-duotone": {
    fasds: "fa-solid",
    fasdr: "fa-regular",
    fasdl: "fa-light",
    fasdt: "fa-thin"
  }
}, ny = ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands"], nd = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", ...F1, ...ny], iy = ["solid", "regular", "light", "thin", "duotone", "brands"], n0 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ay = n0.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]), ly = [...Object.keys(ey), ...iy, "2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "fw", "inverse", "layers-counter", "layers-text", "layers", "li", "pull-left", "pull-right", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", rc.GROUP, rc.SWAP_OPACITY, rc.PRIMARY, rc.SECONDARY].concat(n0.map((u) => "".concat(u, "x"))).concat(ay.map((u) => "w-".concat(u))), oy = {
  "Font Awesome 5 Free": {
    900: "fas",
    400: "far"
  },
  "Font Awesome 5 Pro": {
    900: "fas",
    400: "far",
    normal: "far",
    300: "fal"
  },
  "Font Awesome 5 Brands": {
    400: "fab",
    normal: "fab"
  },
  "Font Awesome 5 Duotone": {
    900: "fad"
  }
};
const Ki = "___FONT_AWESOME___", id = 16, i0 = "fa", a0 = "svg-inline--fa", kl = "data-fa-i2svg", ad = "data-fa-pseudo-element", ry = "data-fa-pseudo-element-pending", wd = "data-prefix", zd = "data-icon", hv = "fontawesome-i2svg", sy = "async", uy = ["HTML", "HEAD", "STYLE", "SCRIPT"], l0 = (() => {
  try {
    return !0;
  } catch {
    return !1;
  }
})();
function Ts(u) {
  return new Proxy(u, {
    get(d, m) {
      return m in d ? d[m] : d[tn];
    }
  });
}
const o0 = F({}, $v);
o0[tn] = F(F(F(F({}, {
  "fa-duotone": "duotone"
}), $v[tn]), cv.kit), cv["kit-duotone"]);
const cy = Ts(o0), ld = F({}, V1);
ld[tn] = F(F(F(F({}, {
  duotone: "fad"
}), ld[tn]), fv.kit), fv["kit-duotone"]);
const dv = Ts(ld), od = F({}, ed);
od[tn] = F(F({}, od[tn]), J1.kit);
const Ed = Ts(od), rd = F({}, ty);
rd[tn] = F(F({}, rd[tn]), I1.kit);
Ts(rd);
const fy = U1, r0 = "fa-layers-text", hy = k1, dy = F({}, q1);
Ts(dy);
const my = ["class", "data-prefix", "data-icon", "data-fa-transform", "data-fa-mask"], Xh = H1, py = [...Q1, ...ly], ys = Ia.FontAwesomeConfig || {};
function gy(u) {
  var d = me.querySelector("script[" + u + "]");
  if (d)
    return d.getAttribute(u);
}
function vy(u) {
  return u === "" ? !0 : u === "false" ? !1 : u === "true" ? !0 : u;
}
me && typeof me.querySelector == "function" && [["data-family-prefix", "familyPrefix"], ["data-css-prefix", "cssPrefix"], ["data-family-default", "familyDefault"], ["data-style-default", "styleDefault"], ["data-replacement-class", "replacementClass"], ["data-auto-replace-svg", "autoReplaceSvg"], ["data-auto-add-css", "autoAddCss"], ["data-auto-a11y", "autoA11y"], ["data-search-pseudo-elements", "searchPseudoElements"], ["data-observe-mutations", "observeMutations"], ["data-mutate-approach", "mutateApproach"], ["data-keep-original-source", "keepOriginalSource"], ["data-measure-performance", "measurePerformance"], ["data-show-missing-icons", "showMissingIcons"]].forEach((d) => {
  let [m, p] = d;
  const _ = vy(gy(m));
  _ != null && (ys[p] = _);
});
const s0 = {
  styleDefault: "solid",
  familyDefault: tn,
  cssPrefix: i0,
  replacementClass: a0,
  autoReplaceSvg: !0,
  autoAddCss: !0,
  autoA11y: !0,
  searchPseudoElements: !1,
  observeMutations: !0,
  mutateApproach: "async",
  keepOriginalSource: !0,
  measurePerformance: !1,
  showMissingIcons: !0
};
ys.familyPrefix && (ys.cssPrefix = ys.familyPrefix);
const Io = F(F({}, s0), ys);
Io.autoReplaceSvg || (Io.observeMutations = !1);
const _t = {};
Object.keys(s0).forEach((u) => {
  Object.defineProperty(_t, u, {
    enumerable: !0,
    set: function(d) {
      Io[u] = d, bs.forEach((m) => m(_t));
    },
    get: function() {
      return Io[u];
    }
  });
});
Object.defineProperty(_t, "familyPrefix", {
  enumerable: !0,
  set: function(u) {
    Io.cssPrefix = u, bs.forEach((d) => d(_t));
  },
  get: function() {
    return Io.cssPrefix;
  }
});
Ia.FontAwesomeConfig = _t;
const bs = [];
function _y(u) {
  return bs.push(u), () => {
    bs.splice(bs.indexOf(u), 1);
  };
}
const Xa = id, Ai = {
  size: 16,
  x: 0,
  y: 0,
  rotate: 0,
  flipX: !1,
  flipY: !1
};
function yy(u) {
  if (!u || !Fi)
    return;
  const d = me.createElement("style");
  d.setAttribute("type", "text/css"), d.innerHTML = u;
  const m = me.head.childNodes;
  let p = null;
  for (let _ = m.length - 1; _ > -1; _--) {
    const S = m[_], E = (S.tagName || "").toUpperCase();
    ["STYLE", "LINK"].indexOf(E) > -1 && (p = S);
  }
  return me.head.insertBefore(d, p), u;
}
const by = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function xs() {
  let u = 12, d = "";
  for (; u-- > 0; )
    d += by[Math.random() * 62 | 0];
  return d;
}
function Jo(u) {
  const d = [];
  for (let m = (u || []).length >>> 0; m--; )
    d[m] = u[m];
  return d;
}
function Ad(u) {
  return u.classList ? Jo(u.classList) : (u.getAttribute("class") || "").split(" ").filter((d) => d);
}
function u0(u) {
  return "".concat(u).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function xy(u) {
  return Object.keys(u || {}).reduce((d, m) => d + "".concat(m, '="').concat(u0(u[m]), '" '), "").trim();
}
function gc(u) {
  return Object.keys(u || {}).reduce((d, m) => d + "".concat(m, ": ").concat(u[m].trim(), ";"), "");
}
function Od(u) {
  return u.size !== Ai.size || u.x !== Ai.x || u.y !== Ai.y || u.rotate !== Ai.rotate || u.flipX || u.flipY;
}
function Sy(u) {
  let {
    transform: d,
    containerWidth: m,
    iconWidth: p
  } = u;
  const _ = {
    transform: "translate(".concat(m / 2, " 256)")
  }, S = "translate(".concat(d.x * 32, ", ").concat(d.y * 32, ") "), E = "scale(".concat(d.size / 16 * (d.flipX ? -1 : 1), ", ").concat(d.size / 16 * (d.flipY ? -1 : 1), ") "), j = "rotate(".concat(d.rotate, " 0 0)"), k = {
    transform: "".concat(S, " ").concat(E, " ").concat(j)
  }, G = {
    transform: "translate(".concat(p / 2 * -1, " -256)")
  };
  return {
    outer: _,
    inner: k,
    path: G
  };
}
function Ty(u) {
  let {
    transform: d,
    width: m = id,
    height: p = id,
    startCentered: _ = !1
  } = u, S = "";
  return _ && Wv ? S += "translate(".concat(d.x / Xa - m / 2, "em, ").concat(d.y / Xa - p / 2, "em) ") : _ ? S += "translate(calc(-50% + ".concat(d.x / Xa, "em), calc(-50% + ").concat(d.y / Xa, "em)) ") : S += "translate(".concat(d.x / Xa, "em, ").concat(d.y / Xa, "em) "), S += "scale(".concat(d.size / Xa * (d.flipX ? -1 : 1), ", ").concat(d.size / Xa * (d.flipY ? -1 : 1), ") "), S += "rotate(".concat(d.rotate, "deg) "), S;
}
var wy = `:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Free";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Free";
  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Pro";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Pro";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-regular: normal 400 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-light: normal 300 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-thin: normal 100 1em/1 "Font Awesome 6 Duotone";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-duotone-solid: normal 900 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-regular: normal 400 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-light: normal 300 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-thin: normal 100 1em/1 "Font Awesome 6 Sharp Duotone";
}

svg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {
  overflow: visible;
  box-sizing: content-box;
}

.svg-inline--fa {
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285705em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left {
  margin-right: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-pull-right {
  margin-left: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  top: 0.25em;
}
.svg-inline--fa.fa-fw {
  width: var(--fa-fw-width, 1.25em);
}

.fa-layers svg.svg-inline--fa {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: 1em;
}
.fa-layers svg.svg-inline--fa {
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: 0.625em;
  line-height: 0.1em;
  vertical-align: 0.225em;
}

.fa-xs {
  font-size: 0.75em;
  line-height: 0.0833333337em;
  vertical-align: 0.125em;
}

.fa-sm {
  font-size: 0.875em;
  line-height: 0.0714285718em;
  vertical-align: 0.0535714295em;
}

.fa-lg {
  font-size: 1.25em;
  line-height: 0.05em;
  vertical-align: -0.075em;
}

.fa-xl {
  font-size: 1.5em;
  line-height: 0.0416666682em;
  vertical-align: -0.125em;
}

.fa-2xl {
  font-size: 2em;
  line-height: 0.03125em;
  vertical-align: -0.1875em;
}

.fa-fw {
  text-align: center;
  width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-left: var(--fa-li-margin, 2.5em);
  padding-left: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  left: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.08em);
  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
}

.fa-pull-left {
  float: left;
  margin-right: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right {
  float: right;
  margin-left: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
.fa-bounce,
.fa-fade,
.fa-beat-fade,
.fa-flip,
.fa-pulse,
.fa-shake,
.fa-spin,
.fa-spin-pulse {
    animation-delay: -1ms;
    animation-duration: 1ms;
    animation-iteration-count: 1;
    transition-delay: 0s;
    transition-duration: 0s;
  }
}
@keyframes fa-beat {
  0%, 90% {
    transform: scale(1);
  }
  45% {
    transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
  }
  10% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    transform: scale(1, 1) translateY(0);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-flip {
  50% {
    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(-15deg);
  }
  4% {
    transform: rotate(15deg);
  }
  8%, 24% {
    transform: rotate(-18deg);
  }
  12%, 28% {
    transform: rotate(18deg);
  }
  16% {
    transform: rotate(-22deg);
  }
  20% {
    transform: rotate(22deg);
  }
  32% {
    transform: rotate(-12deg);
  }
  36% {
    transform: rotate(12deg);
  }
  40%, 100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.fa-stack {
  display: inline-block;
  vertical-align: middle;
  height: 2em;
  position: relative;
  width: 2.5em;
}

.fa-stack-1x,
.fa-stack-2x {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  z-index: var(--fa-stack-z-index, auto);
}

.svg-inline--fa.fa-stack-1x {
  height: 1em;
  width: 1.25em;
}
.svg-inline--fa.fa-stack-2x {
  height: 2em;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.sr-only,
.fa-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only-focusable:not(:focus),
.fa-sr-only-focusable:not(:focus) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}`;
function c0() {
  const u = i0, d = a0, m = _t.cssPrefix, p = _t.replacementClass;
  let _ = wy;
  if (m !== u || p !== d) {
    const S = new RegExp("\\.".concat(u, "\\-"), "g"), E = new RegExp("\\--".concat(u, "\\-"), "g"), j = new RegExp("\\.".concat(d), "g");
    _ = _.replace(S, ".".concat(m, "-")).replace(E, "--".concat(m, "-")).replace(j, ".".concat(p));
  }
  return _;
}
let mv = !1;
function Qh() {
  _t.autoAddCss && !mv && (yy(c0()), mv = !0);
}
var zy = {
  mixout() {
    return {
      dom: {
        css: c0,
        insertCss: Qh
      }
    };
  },
  hooks() {
    return {
      beforeDOMElementCreation() {
        Qh();
      },
      beforeI2svg() {
        Qh();
      }
    };
  }
};
const Ji = Ia || {};
Ji[Ki] || (Ji[Ki] = {});
Ji[Ki].styles || (Ji[Ki].styles = {});
Ji[Ki].hooks || (Ji[Ki].hooks = {});
Ji[Ki].shims || (Ji[Ki].shims = []);
var Oi = Ji[Ki];
const f0 = [], h0 = function() {
  me.removeEventListener("DOMContentLoaded", h0), hc = 1, f0.map((u) => u());
};
let hc = !1;
Fi && (hc = (me.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(me.readyState), hc || me.addEventListener("DOMContentLoaded", h0));
function Ey(u) {
  Fi && (hc ? setTimeout(u, 0) : f0.push(u));
}
function ws(u) {
  const {
    tag: d,
    attributes: m = {},
    children: p = []
  } = u;
  return typeof u == "string" ? u0(u) : "<".concat(d, " ").concat(xy(m), ">").concat(p.map(ws).join(""), "</").concat(d, ">");
}
function pv(u, d, m) {
  if (u && u[d] && u[d][m])
    return {
      prefix: d,
      iconName: m,
      icon: u[d][m]
    };
}
var Ih = function(d, m, p, _) {
  var S = Object.keys(d), E = S.length, j = m, k, G, U;
  for (p === void 0 ? (k = 1, U = d[S[0]]) : (k = 0, U = p); k < E; k++)
    G = S[k], U = j(U, d[G], G, d);
  return U;
};
function Ay(u) {
  const d = [];
  let m = 0;
  const p = u.length;
  for (; m < p; ) {
    const _ = u.charCodeAt(m++);
    if (_ >= 55296 && _ <= 56319 && m < p) {
      const S = u.charCodeAt(m++);
      (S & 64512) == 56320 ? d.push(((_ & 1023) << 10) + (S & 1023) + 65536) : (d.push(_), m--);
    } else
      d.push(_);
  }
  return d;
}
function sd(u) {
  const d = Ay(u);
  return d.length === 1 ? d[0].toString(16) : null;
}
function Oy(u, d) {
  const m = u.length;
  let p = u.charCodeAt(d), _;
  return p >= 55296 && p <= 56319 && m > d + 1 && (_ = u.charCodeAt(d + 1), _ >= 56320 && _ <= 57343) ? (p - 55296) * 1024 + _ - 56320 + 65536 : p;
}
function gv(u) {
  return Object.keys(u).reduce((d, m) => {
    const p = u[m];
    return !!p.icon ? d[p.iconName] = p.icon : d[m] = p, d;
  }, {});
}
function ud(u, d) {
  let m = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  const {
    skipHooks: p = !1
  } = m, _ = gv(d);
  typeof Oi.hooks.addPack == "function" && !p ? Oi.hooks.addPack(u, gv(d)) : Oi.styles[u] = F(F({}, Oi.styles[u] || {}), _), u === "fas" && ud("fa", d);
}
const {
  styles: Ss,
  shims: My
} = Oi, d0 = Object.keys(Ed), Cy = d0.reduce((u, d) => (u[d] = Object.keys(Ed[d]), u), {});
let Md = null, m0 = {}, p0 = {}, g0 = {}, v0 = {}, _0 = {};
function Ny(u) {
  return ~py.indexOf(u);
}
function Ly(u, d) {
  const m = d.split("-"), p = m[0], _ = m.slice(1).join("-");
  return p === u && _ !== "" && !Ny(_) ? _ : null;
}
const y0 = () => {
  const u = (p) => Ih(Ss, (_, S, E) => (_[E] = Ih(S, p, {}), _), {});
  m0 = u((p, _, S) => (_[3] && (p[_[3]] = S), _[2] && _[2].filter((j) => typeof j == "number").forEach((j) => {
    p[j.toString(16)] = S;
  }), p)), p0 = u((p, _, S) => (p[S] = S, _[2] && _[2].filter((j) => typeof j == "string").forEach((j) => {
    p[j] = S;
  }), p)), _0 = u((p, _, S) => {
    const E = _[2];
    return p[S] = S, E.forEach((j) => {
      p[j] = S;
    }), p;
  });
  const d = "far" in Ss || _t.autoFetchSvg, m = Ih(My, (p, _) => {
    const S = _[0];
    let E = _[1];
    const j = _[2];
    return E === "far" && !d && (E = "fas"), typeof S == "string" && (p.names[S] = {
      prefix: E,
      iconName: j
    }), typeof S == "number" && (p.unicodes[S.toString(16)] = {
      prefix: E,
      iconName: j
    }), p;
  }, {
    names: {},
    unicodes: {}
  });
  g0 = m.names, v0 = m.unicodes, Md = vc(_t.styleDefault, {
    family: _t.familyDefault
  });
};
_y((u) => {
  Md = vc(u.styleDefault, {
    family: _t.familyDefault
  });
});
y0();
function Cd(u, d) {
  return (m0[u] || {})[d];
}
function Dy(u, d) {
  return (p0[u] || {})[d];
}
function Bl(u, d) {
  return (_0[u] || {})[d];
}
function b0(u) {
  return g0[u] || {
    prefix: null,
    iconName: null
  };
}
function Ry(u) {
  const d = v0[u], m = Cd("fas", u);
  return d || (m ? {
    prefix: "fas",
    iconName: m
  } : null) || {
    prefix: null,
    iconName: null
  };
}
function Ka() {
  return Md;
}
const x0 = () => ({
  prefix: null,
  iconName: null,
  rest: []
});
function jy(u) {
  let d = tn;
  const m = d0.reduce((p, _) => (p[_] = "".concat(_t.cssPrefix, "-").concat(_), p), {});
  return e0.forEach((p) => {
    (u.includes(m[p]) || u.some((_) => Cy[p].includes(_))) && (d = p);
  }), d;
}
function vc(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    family: m = tn
  } = d, p = cy[m][u];
  if (m === pc && !u)
    return "fad";
  const _ = dv[m][u] || dv[m][p], S = u in Oi.styles ? u : null;
  return _ || S || null;
}
function By(u) {
  let d = [], m = null;
  return u.forEach((p) => {
    const _ = Ly(_t.cssPrefix, p);
    _ ? m = _ : p && d.push(p);
  }), {
    iconName: m,
    rest: d
  };
}
function vv(u) {
  return u.sort().filter((d, m, p) => p.indexOf(d) === m);
}
function _c(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    skipLookups: m = !1
  } = d;
  let p = null;
  const _ = nd.concat(W1), S = vv(u.filter((T) => _.includes(T))), E = vv(u.filter((T) => !nd.includes(T))), j = S.filter((T) => (p = T, !t0.includes(T))), [k = null] = j, G = jy(S), U = F(F({}, By(E)), {}, {
    prefix: vc(k, {
      family: G
    })
  });
  return F(F(F({}, U), Zy({
    values: u,
    family: G,
    styles: Ss,
    config: _t,
    canonical: U,
    givenPrefix: p
  })), Uy(m, p, U));
}
function Uy(u, d, m) {
  let {
    prefix: p,
    iconName: _
  } = m;
  if (u || !p || !_)
    return {
      prefix: p,
      iconName: _
    };
  const S = d === "fa" ? b0(_) : {}, E = Bl(p, _);
  return _ = S.iconName || E || _, p = S.prefix || p, p === "far" && !Ss.far && Ss.fas && !_t.autoFetchSvg && (p = "fas"), {
    prefix: p,
    iconName: _
  };
}
const ky = e0.filter((u) => u !== tn || u !== pc), Hy = Object.keys(ed).filter((u) => u !== tn).map((u) => Object.keys(ed[u])).flat();
function Zy(u) {
  const {
    values: d,
    family: m,
    canonical: p,
    givenPrefix: _ = "",
    styles: S = {},
    config: E = {}
  } = u, j = m === pc, k = d.includes("fa-duotone") || d.includes("fad"), G = E.familyDefault === "duotone", U = p.prefix === "fad" || p.prefix === "fa-duotone";
  if (!j && (k || G || U) && (p.prefix = "fad"), (d.includes("fa-brands") || d.includes("fab")) && (p.prefix = "fab"), !p.prefix && ky.includes(m) && (Object.keys(S).find((Z) => Hy.includes(Z)) || E.autoFetchSvg)) {
    const Z = G1.get(m).defaultShortPrefixId;
    p.prefix = Z, p.iconName = Bl(p.prefix, p.iconName) || p.iconName;
  }
  return (p.prefix === "fa" || _ === "fa") && (p.prefix = Ka() || "fas"), p;
}
class Py {
  constructor() {
    this.definitions = {};
  }
  add() {
    for (var d = arguments.length, m = new Array(d), p = 0; p < d; p++)
      m[p] = arguments[p];
    const _ = m.reduce(this._pullDefinitions, {});
    Object.keys(_).forEach((S) => {
      this.definitions[S] = F(F({}, this.definitions[S] || {}), _[S]), ud(S, _[S]);
      const E = Ed[tn][S];
      E && ud(E, _[S]), y0();
    });
  }
  reset() {
    this.definitions = {};
  }
  _pullDefinitions(d, m) {
    const p = m.prefix && m.iconName && m.icon ? {
      0: m
    } : m;
    return Object.keys(p).map((_) => {
      const {
        prefix: S,
        iconName: E,
        icon: j
      } = p[_], k = j[2];
      d[S] || (d[S] = {}), k.length > 0 && k.forEach((G) => {
        typeof G == "string" && (d[S][G] = j);
      }), d[S][E] = j;
    }), d;
  }
}
let _v = [], Vo = {};
const Xo = {}, qy = Object.keys(Xo);
function Yy(u, d) {
  let {
    mixoutsTo: m
  } = d;
  return _v = u, Vo = {}, Object.keys(Xo).forEach((p) => {
    qy.indexOf(p) === -1 && delete Xo[p];
  }), _v.forEach((p) => {
    const _ = p.mixout ? p.mixout() : {};
    if (Object.keys(_).forEach((S) => {
      typeof _[S] == "function" && (m[S] = _[S]), typeof _[S] == "object" && Object.keys(_[S]).forEach((E) => {
        m[S] || (m[S] = {}), m[S][E] = _[S][E];
      });
    }), p.hooks) {
      const S = p.hooks();
      Object.keys(S).forEach((E) => {
        Vo[E] || (Vo[E] = []), Vo[E].push(S[E]);
      });
    }
    p.provides && p.provides(Xo);
  }), m;
}
function cd(u, d) {
  for (var m = arguments.length, p = new Array(m > 2 ? m - 2 : 0), _ = 2; _ < m; _++)
    p[_ - 2] = arguments[_];
  return (Vo[u] || []).forEach((E) => {
    d = E.apply(null, [d, ...p]);
  }), d;
}
function Hl(u) {
  for (var d = arguments.length, m = new Array(d > 1 ? d - 1 : 0), p = 1; p < d; p++)
    m[p - 1] = arguments[p];
  (Vo[u] || []).forEach((S) => {
    S.apply(null, m);
  });
}
function Ja() {
  const u = arguments[0], d = Array.prototype.slice.call(arguments, 1);
  return Xo[u] ? Xo[u].apply(null, d) : void 0;
}
function fd(u) {
  u.prefix === "fa" && (u.prefix = "fas");
  let {
    iconName: d
  } = u;
  const m = u.prefix || Ka();
  if (d)
    return d = Bl(m, d) || d, pv(S0.definitions, m, d) || pv(Oi.styles, m, d);
}
const S0 = new Py(), Gy = () => {
  _t.autoReplaceSvg = !1, _t.observeMutations = !1, Hl("noAuto");
}, Vy = {
  i2svg: function() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    return Fi ? (Hl("beforeI2svg", u), Ja("pseudoElements2svg", u), Ja("i2svg", u)) : Promise.reject(new Error("Operation requires a DOM of some kind."));
  },
  watch: function() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    const {
      autoReplaceSvgRoot: d
    } = u;
    _t.autoReplaceSvg === !1 && (_t.autoReplaceSvg = !0), _t.observeMutations = !0, Ey(() => {
      Qy({
        autoReplaceSvgRoot: d
      }), Hl("watch", u);
    });
  }
}, Xy = {
  icon: (u) => {
    if (u === null)
      return null;
    if (typeof u == "object" && u.prefix && u.iconName)
      return {
        prefix: u.prefix,
        iconName: Bl(u.prefix, u.iconName) || u.iconName
      };
    if (Array.isArray(u) && u.length === 2) {
      const d = u[1].indexOf("fa-") === 0 ? u[1].slice(3) : u[1], m = vc(u[0]);
      return {
        prefix: m,
        iconName: Bl(m, d) || d
      };
    }
    if (typeof u == "string" && (u.indexOf("".concat(_t.cssPrefix, "-")) > -1 || u.match(fy))) {
      const d = _c(u.split(" "), {
        skipLookups: !0
      });
      return {
        prefix: d.prefix || Ka(),
        iconName: Bl(d.prefix, d.iconName) || d.iconName
      };
    }
    if (typeof u == "string") {
      const d = Ka();
      return {
        prefix: d,
        iconName: Bl(d, u) || u
      };
    }
  }
}, Dn = {
  noAuto: Gy,
  config: _t,
  dom: Vy,
  parse: Xy,
  library: S0,
  findIconDefinition: fd,
  toHtml: ws
}, Qy = function() {
  let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const {
    autoReplaceSvgRoot: d = me
  } = u;
  (Object.keys(Oi.styles).length > 0 || _t.autoFetchSvg) && Fi && _t.autoReplaceSvg && Dn.dom.i2svg({
    node: d
  });
};
function yc(u, d) {
  return Object.defineProperty(u, "abstract", {
    get: d
  }), Object.defineProperty(u, "html", {
    get: function() {
      return u.abstract.map((m) => ws(m));
    }
  }), Object.defineProperty(u, "node", {
    get: function() {
      if (!Fi) return;
      const m = me.createElement("div");
      return m.innerHTML = u.html, m.children;
    }
  }), u;
}
function Iy(u) {
  let {
    children: d,
    main: m,
    mask: p,
    attributes: _,
    styles: S,
    transform: E
  } = u;
  if (Od(E) && m.found && !p.found) {
    const {
      width: j,
      height: k
    } = m, G = {
      x: j / k / 2,
      y: 0.5
    };
    _.style = gc(F(F({}, S), {}, {
      "transform-origin": "".concat(G.x + E.x / 16, "em ").concat(G.y + E.y / 16, "em")
    }));
  }
  return [{
    tag: "svg",
    attributes: _,
    children: d
  }];
}
function Ky(u) {
  let {
    prefix: d,
    iconName: m,
    children: p,
    attributes: _,
    symbol: S
  } = u;
  const E = S === !0 ? "".concat(d, "-").concat(_t.cssPrefix, "-").concat(m) : S;
  return [{
    tag: "svg",
    attributes: {
      style: "display: none;"
    },
    children: [{
      tag: "symbol",
      attributes: F(F({}, _), {}, {
        id: E
      }),
      children: p
    }]
  }];
}
function Nd(u) {
  const {
    icons: {
      main: d,
      mask: m
    },
    prefix: p,
    iconName: _,
    transform: S,
    symbol: E,
    title: j,
    maskId: k,
    titleId: G,
    extra: U,
    watchable: T = !1
  } = u, {
    width: Z,
    height: tt
  } = m.found ? m : d, xt = K1.includes(p), V = [_t.replacementClass, _ ? "".concat(_t.cssPrefix, "-").concat(_) : ""].filter((vt) => U.classes.indexOf(vt) === -1).filter((vt) => vt !== "" || !!vt).concat(U.classes).join(" ");
  let P = {
    children: [],
    attributes: F(F({}, U.attributes), {}, {
      "data-prefix": p,
      "data-icon": _,
      class: V,
      role: U.attributes.role || "img",
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 ".concat(Z, " ").concat(tt)
    })
  };
  const ot = xt && !~U.classes.indexOf("fa-fw") ? {
    width: "".concat(Z / tt * 16 * 0.0625, "em")
  } : {};
  T && (P.attributes[kl] = ""), j && (P.children.push({
    tag: "title",
    attributes: {
      id: P.attributes["aria-labelledby"] || "title-".concat(G || xs())
    },
    children: [j]
  }), delete P.attributes.title);
  const et = F(F({}, P), {}, {
    prefix: p,
    iconName: _,
    main: d,
    mask: m,
    maskId: k,
    transform: S,
    symbol: E,
    styles: F(F({}, ot), U.styles)
  }), {
    children: st,
    attributes: zt
  } = m.found && d.found ? Ja("generateAbstractMask", et) || {
    children: [],
    attributes: {}
  } : Ja("generateAbstractIcon", et) || {
    children: [],
    attributes: {}
  };
  return et.children = st, et.attributes = zt, E ? Ky(et) : Iy(et);
}
function yv(u) {
  const {
    content: d,
    width: m,
    height: p,
    transform: _,
    title: S,
    extra: E,
    watchable: j = !1
  } = u, k = F(F(F({}, E.attributes), S ? {
    title: S
  } : {}), {}, {
    class: E.classes.join(" ")
  });
  j && (k[kl] = "");
  const G = F({}, E.styles);
  Od(_) && (G.transform = Ty({
    transform: _,
    startCentered: !0,
    width: m,
    height: p
  }), G["-webkit-transform"] = G.transform);
  const U = gc(G);
  U.length > 0 && (k.style = U);
  const T = [];
  return T.push({
    tag: "span",
    attributes: k,
    children: [d]
  }), S && T.push({
    tag: "span",
    attributes: {
      class: "sr-only"
    },
    children: [S]
  }), T;
}
function Jy(u) {
  const {
    content: d,
    title: m,
    extra: p
  } = u, _ = F(F(F({}, p.attributes), m ? {
    title: m
  } : {}), {}, {
    class: p.classes.join(" ")
  }), S = gc(p.styles);
  S.length > 0 && (_.style = S);
  const E = [];
  return E.push({
    tag: "span",
    attributes: _,
    children: [d]
  }), m && E.push({
    tag: "span",
    attributes: {
      class: "sr-only"
    },
    children: [m]
  }), E;
}
const {
  styles: Kh
} = Oi;
function hd(u) {
  const d = u[0], m = u[1], [p] = u.slice(4);
  let _ = null;
  return Array.isArray(p) ? _ = {
    tag: "g",
    attributes: {
      class: "".concat(_t.cssPrefix, "-").concat(Xh.GROUP)
    },
    children: [{
      tag: "path",
      attributes: {
        class: "".concat(_t.cssPrefix, "-").concat(Xh.SECONDARY),
        fill: "currentColor",
        d: p[0]
      }
    }, {
      tag: "path",
      attributes: {
        class: "".concat(_t.cssPrefix, "-").concat(Xh.PRIMARY),
        fill: "currentColor",
        d: p[1]
      }
    }]
  } : _ = {
    tag: "path",
    attributes: {
      fill: "currentColor",
      d: p
    }
  }, {
    found: !0,
    width: d,
    height: m,
    icon: _
  };
}
const Fy = {
  found: !1,
  width: 512,
  height: 512
};
function Wy(u, d) {
  !l0 && !_t.showMissingIcons && u && console.error('Icon with name "'.concat(u, '" and prefix "').concat(d, '" is missing.'));
}
function dd(u, d) {
  let m = d;
  return d === "fa" && _t.styleDefault !== null && (d = Ka()), new Promise((p, _) => {
    if (m === "fa") {
      const S = b0(u) || {};
      u = S.iconName || u, d = S.prefix || d;
    }
    if (u && d && Kh[d] && Kh[d][u]) {
      const S = Kh[d][u];
      return p(hd(S));
    }
    Wy(u, d), p(F(F({}, Fy), {}, {
      icon: _t.showMissingIcons && u ? Ja("missingIconAbstract") || {} : {}
    }));
  });
}
const bv = () => {
}, md = _t.measurePerformance && oc && oc.mark && oc.measure ? oc : {
  mark: bv,
  measure: bv
}, ps = 'FA "6.7.2"', $y = (u) => (md.mark("".concat(ps, " ").concat(u, " begins")), () => T0(u)), T0 = (u) => {
  md.mark("".concat(ps, " ").concat(u, " ends")), md.measure("".concat(ps, " ").concat(u), "".concat(ps, " ").concat(u, " begins"), "".concat(ps, " ").concat(u, " ends"));
};
var Ld = {
  begin: $y,
  end: T0
};
const sc = () => {
};
function xv(u) {
  return typeof (u.getAttribute ? u.getAttribute(kl) : null) == "string";
}
function t2(u) {
  const d = u.getAttribute ? u.getAttribute(wd) : null, m = u.getAttribute ? u.getAttribute(zd) : null;
  return d && m;
}
function e2(u) {
  return u && u.classList && u.classList.contains && u.classList.contains(_t.replacementClass);
}
function n2() {
  return _t.autoReplaceSvg === !0 ? uc.replace : uc[_t.autoReplaceSvg] || uc.replace;
}
function i2(u) {
  return me.createElementNS("http://www.w3.org/2000/svg", u);
}
function a2(u) {
  return me.createElement(u);
}
function w0(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    ceFn: m = u.tag === "svg" ? i2 : a2
  } = d;
  if (typeof u == "string")
    return me.createTextNode(u);
  const p = m(u.tag);
  return Object.keys(u.attributes || []).forEach(function(S) {
    p.setAttribute(S, u.attributes[S]);
  }), (u.children || []).forEach(function(S) {
    p.appendChild(w0(S, {
      ceFn: m
    }));
  }), p;
}
function l2(u) {
  let d = " ".concat(u.outerHTML, " ");
  return d = "".concat(d, "Font Awesome fontawesome.com "), d;
}
const uc = {
  replace: function(u) {
    const d = u[0];
    if (d.parentNode)
      if (u[1].forEach((m) => {
        d.parentNode.insertBefore(w0(m), d);
      }), d.getAttribute(kl) === null && _t.keepOriginalSource) {
        let m = me.createComment(l2(d));
        d.parentNode.replaceChild(m, d);
      } else
        d.remove();
  },
  nest: function(u) {
    const d = u[0], m = u[1];
    if (~Ad(d).indexOf(_t.replacementClass))
      return uc.replace(u);
    const p = new RegExp("".concat(_t.cssPrefix, "-.*"));
    if (delete m[0].attributes.id, m[0].attributes.class) {
      const S = m[0].attributes.class.split(" ").reduce((E, j) => (j === _t.replacementClass || j.match(p) ? E.toSvg.push(j) : E.toNode.push(j), E), {
        toNode: [],
        toSvg: []
      });
      m[0].attributes.class = S.toSvg.join(" "), S.toNode.length === 0 ? d.removeAttribute("class") : d.setAttribute("class", S.toNode.join(" "));
    }
    const _ = m.map((S) => ws(S)).join(`
`);
    d.setAttribute(kl, ""), d.innerHTML = _;
  }
};
function Sv(u) {
  u();
}
function z0(u, d) {
  const m = typeof d == "function" ? d : sc;
  if (u.length === 0)
    m();
  else {
    let p = Sv;
    _t.mutateApproach === sy && (p = Ia.requestAnimationFrame || Sv), p(() => {
      const _ = n2(), S = Ld.begin("mutate");
      u.map(_), S(), m();
    });
  }
}
let Dd = !1;
function E0() {
  Dd = !0;
}
function pd() {
  Dd = !1;
}
let dc = null;
function Tv(u) {
  if (!uv || !_t.observeMutations)
    return;
  const {
    treeCallback: d = sc,
    nodeCallback: m = sc,
    pseudoElementsCallback: p = sc,
    observeMutationsRoot: _ = me
  } = u;
  dc = new uv((S) => {
    if (Dd) return;
    const E = Ka();
    Jo(S).forEach((j) => {
      if (j.type === "childList" && j.addedNodes.length > 0 && !xv(j.addedNodes[0]) && (_t.searchPseudoElements && p(j.target), d(j.target)), j.type === "attributes" && j.target.parentNode && _t.searchPseudoElements && p(j.target.parentNode), j.type === "attributes" && xv(j.target) && ~my.indexOf(j.attributeName))
        if (j.attributeName === "class" && t2(j.target)) {
          const {
            prefix: k,
            iconName: G
          } = _c(Ad(j.target));
          j.target.setAttribute(wd, k || E), G && j.target.setAttribute(zd, G);
        } else e2(j.target) && m(j.target);
    });
  }), Fi && dc.observe(_, {
    childList: !0,
    attributes: !0,
    characterData: !0,
    subtree: !0
  });
}
function o2() {
  dc && dc.disconnect();
}
function r2(u) {
  const d = u.getAttribute("style");
  let m = [];
  return d && (m = d.split(";").reduce((p, _) => {
    const S = _.split(":"), E = S[0], j = S.slice(1);
    return E && j.length > 0 && (p[E] = j.join(":").trim()), p;
  }, {})), m;
}
function s2(u) {
  const d = u.getAttribute("data-prefix"), m = u.getAttribute("data-icon"), p = u.innerText !== void 0 ? u.innerText.trim() : "";
  let _ = _c(Ad(u));
  return _.prefix || (_.prefix = Ka()), d && m && (_.prefix = d, _.iconName = m), _.iconName && _.prefix || (_.prefix && p.length > 0 && (_.iconName = Dy(_.prefix, u.innerText) || Cd(_.prefix, sd(u.innerText))), !_.iconName && _t.autoFetchSvg && u.firstChild && u.firstChild.nodeType === Node.TEXT_NODE && (_.iconName = u.firstChild.data)), _;
}
function u2(u) {
  const d = Jo(u.attributes).reduce((_, S) => (_.name !== "class" && _.name !== "style" && (_[S.name] = S.value), _), {}), m = u.getAttribute("title"), p = u.getAttribute("data-fa-title-id");
  return _t.autoA11y && (m ? d["aria-labelledby"] = "".concat(_t.replacementClass, "-title-").concat(p || xs()) : (d["aria-hidden"] = "true", d.focusable = "false")), d;
}
function c2() {
  return {
    iconName: null,
    title: null,
    titleId: null,
    prefix: null,
    transform: Ai,
    symbol: !1,
    mask: {
      iconName: null,
      prefix: null,
      rest: []
    },
    maskId: null,
    extra: {
      classes: [],
      styles: {},
      attributes: {}
    }
  };
}
function wv(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
    styleParser: !0
  };
  const {
    iconName: m,
    prefix: p,
    rest: _
  } = s2(u), S = u2(u), E = cd("parseNodeAttributes", {}, u);
  let j = d.styleParser ? r2(u) : [];
  return F({
    iconName: m,
    title: u.getAttribute("title"),
    titleId: u.getAttribute("data-fa-title-id"),
    prefix: p,
    transform: Ai,
    mask: {
      iconName: null,
      prefix: null,
      rest: []
    },
    maskId: null,
    symbol: !1,
    extra: {
      classes: _,
      styles: j,
      attributes: S
    }
  }, E);
}
const {
  styles: f2
} = Oi;
function A0(u) {
  const d = _t.autoReplaceSvg === "nest" ? wv(u, {
    styleParser: !1
  }) : wv(u);
  return ~d.extra.classes.indexOf(r0) ? Ja("generateLayersText", u, d) : Ja("generateSvgReplacementMutation", u, d);
}
function h2() {
  return [...X1, ...nd];
}
function zv(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
  if (!Fi) return Promise.resolve();
  const m = me.documentElement.classList, p = (U) => m.add("".concat(hv, "-").concat(U)), _ = (U) => m.remove("".concat(hv, "-").concat(U)), S = _t.autoFetchSvg ? h2() : t0.concat(Object.keys(f2));
  S.includes("fa") || S.push("fa");
  const E = [".".concat(r0, ":not([").concat(kl, "])")].concat(S.map((U) => ".".concat(U, ":not([").concat(kl, "])"))).join(", ");
  if (E.length === 0)
    return Promise.resolve();
  let j = [];
  try {
    j = Jo(u.querySelectorAll(E));
  } catch {
  }
  if (j.length > 0)
    p("pending"), _("complete");
  else
    return Promise.resolve();
  const k = Ld.begin("onTree"), G = j.reduce((U, T) => {
    try {
      const Z = A0(T);
      Z && U.push(Z);
    } catch (Z) {
      l0 || Z.name === "MissingIcon" && console.error(Z);
    }
    return U;
  }, []);
  return new Promise((U, T) => {
    Promise.all(G).then((Z) => {
      z0(Z, () => {
        p("active"), p("complete"), _("pending"), typeof d == "function" && d(), k(), U();
      });
    }).catch((Z) => {
      k(), T(Z);
    });
  });
}
function d2(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
  A0(u).then((m) => {
    m && z0([m], d);
  });
}
function m2(u) {
  return function(d) {
    let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const p = (d || {}).icon ? d : fd(d || {});
    let {
      mask: _
    } = m;
    return _ && (_ = (_ || {}).icon ? _ : fd(_ || {})), u(p, F(F({}, m), {}, {
      mask: _
    }));
  };
}
const p2 = function(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    transform: m = Ai,
    symbol: p = !1,
    mask: _ = null,
    maskId: S = null,
    title: E = null,
    titleId: j = null,
    classes: k = [],
    attributes: G = {},
    styles: U = {}
  } = d;
  if (!u) return;
  const {
    prefix: T,
    iconName: Z,
    icon: tt
  } = u;
  return yc(F({
    type: "icon"
  }, u), () => (Hl("beforeDOMElementCreation", {
    iconDefinition: u,
    params: d
  }), _t.autoA11y && (E ? G["aria-labelledby"] = "".concat(_t.replacementClass, "-title-").concat(j || xs()) : (G["aria-hidden"] = "true", G.focusable = "false")), Nd({
    icons: {
      main: hd(tt),
      mask: _ ? hd(_.icon) : {
        found: !1,
        width: null,
        height: null,
        icon: {}
      }
    },
    prefix: T,
    iconName: Z,
    transform: F(F({}, Ai), m),
    symbol: p,
    title: E,
    maskId: S,
    titleId: j,
    extra: {
      attributes: G,
      styles: U,
      classes: k
    }
  })));
};
var g2 = {
  mixout() {
    return {
      icon: m2(p2)
    };
  },
  hooks() {
    return {
      mutationObserverCallbacks(u) {
        return u.treeCallback = zv, u.nodeCallback = d2, u;
      }
    };
  },
  provides(u) {
    u.i2svg = function(d) {
      const {
        node: m = me,
        callback: p = () => {
        }
      } = d;
      return zv(m, p);
    }, u.generateSvgReplacementMutation = function(d, m) {
      const {
        iconName: p,
        title: _,
        titleId: S,
        prefix: E,
        transform: j,
        symbol: k,
        mask: G,
        maskId: U,
        extra: T
      } = m;
      return new Promise((Z, tt) => {
        Promise.all([dd(p, E), G.iconName ? dd(G.iconName, G.prefix) : Promise.resolve({
          found: !1,
          width: 512,
          height: 512,
          icon: {}
        })]).then((xt) => {
          let [V, P] = xt;
          Z([d, Nd({
            icons: {
              main: V,
              mask: P
            },
            prefix: E,
            iconName: p,
            transform: j,
            symbol: k,
            maskId: U,
            title: _,
            titleId: S,
            extra: T,
            watchable: !0
          })]);
        }).catch(tt);
      });
    }, u.generateAbstractIcon = function(d) {
      let {
        children: m,
        attributes: p,
        main: _,
        transform: S,
        styles: E
      } = d;
      const j = gc(E);
      j.length > 0 && (p.style = j);
      let k;
      return Od(S) && (k = Ja("generateAbstractTransformGrouping", {
        main: _,
        transform: S,
        containerWidth: _.width,
        iconWidth: _.width
      })), m.push(k || _.icon), {
        children: m,
        attributes: p
      };
    };
  }
}, v2 = {
  mixout() {
    return {
      layer(u) {
        let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          classes: m = []
        } = d;
        return yc({
          type: "layer"
        }, () => {
          Hl("beforeDOMElementCreation", {
            assembler: u,
            params: d
          });
          let p = [];
          return u((_) => {
            Array.isArray(_) ? _.map((S) => {
              p = p.concat(S.abstract);
            }) : p = p.concat(_.abstract);
          }), [{
            tag: "span",
            attributes: {
              class: ["".concat(_t.cssPrefix, "-layers"), ...m].join(" ")
            },
            children: p
          }];
        });
      }
    };
  }
}, _2 = {
  mixout() {
    return {
      counter(u) {
        let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          title: m = null,
          classes: p = [],
          attributes: _ = {},
          styles: S = {}
        } = d;
        return yc({
          type: "counter",
          content: u
        }, () => (Hl("beforeDOMElementCreation", {
          content: u,
          params: d
        }), Jy({
          content: u.toString(),
          title: m,
          extra: {
            attributes: _,
            styles: S,
            classes: ["".concat(_t.cssPrefix, "-layers-counter"), ...p]
          }
        })));
      }
    };
  }
}, y2 = {
  mixout() {
    return {
      text(u) {
        let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          transform: m = Ai,
          title: p = null,
          classes: _ = [],
          attributes: S = {},
          styles: E = {}
        } = d;
        return yc({
          type: "text",
          content: u
        }, () => (Hl("beforeDOMElementCreation", {
          content: u,
          params: d
        }), yv({
          content: u,
          transform: F(F({}, Ai), m),
          title: p,
          extra: {
            attributes: S,
            styles: E,
            classes: ["".concat(_t.cssPrefix, "-layers-text"), ..._]
          }
        })));
      }
    };
  },
  provides(u) {
    u.generateLayersText = function(d, m) {
      const {
        title: p,
        transform: _,
        extra: S
      } = m;
      let E = null, j = null;
      if (Wv) {
        const k = parseInt(getComputedStyle(d).fontSize, 10), G = d.getBoundingClientRect();
        E = G.width / k, j = G.height / k;
      }
      return _t.autoA11y && !p && (S.attributes["aria-hidden"] = "true"), Promise.resolve([d, yv({
        content: d.innerHTML,
        width: E,
        height: j,
        transform: _,
        title: p,
        extra: S,
        watchable: !0
      })]);
    };
  }
};
const b2 = new RegExp('"', "ug"), Ev = [1105920, 1112319], Av = F(F(F(F({}, {
  FontAwesome: {
    normal: "fas",
    400: "fas"
  }
}), Y1), oy), $1), gd = Object.keys(Av).reduce((u, d) => (u[d.toLowerCase()] = Av[d], u), {}), x2 = Object.keys(gd).reduce((u, d) => {
  const m = gd[d];
  return u[d] = m[900] || [...Object.entries(m)][0][1], u;
}, {});
function S2(u) {
  const d = u.replace(b2, ""), m = Oy(d, 0), p = m >= Ev[0] && m <= Ev[1], _ = d.length === 2 ? d[0] === d[1] : !1;
  return {
    value: sd(_ ? d[0] : d),
    isSecondary: p || _
  };
}
function T2(u, d) {
  const m = u.replace(/^['"]|['"]$/g, "").toLowerCase(), p = parseInt(d), _ = isNaN(p) ? "normal" : p;
  return (gd[m] || {})[_] || x2[m];
}
function Ov(u, d) {
  const m = "".concat(ry).concat(d.replace(":", "-"));
  return new Promise((p, _) => {
    if (u.getAttribute(m) !== null)
      return p();
    const E = Jo(u.children).filter((Z) => Z.getAttribute(ad) === d)[0], j = Ia.getComputedStyle(u, d), k = j.getPropertyValue("font-family"), G = k.match(hy), U = j.getPropertyValue("font-weight"), T = j.getPropertyValue("content");
    if (E && !G)
      return u.removeChild(E), p();
    if (G && T !== "none" && T !== "") {
      const Z = j.getPropertyValue("content");
      let tt = T2(k, U);
      const {
        value: xt,
        isSecondary: V
      } = S2(Z), P = G[0].startsWith("FontAwesome");
      let ot = Cd(tt, xt), et = ot;
      if (P) {
        const st = Ry(xt);
        st.iconName && st.prefix && (ot = st.iconName, tt = st.prefix);
      }
      if (ot && !V && (!E || E.getAttribute(wd) !== tt || E.getAttribute(zd) !== et)) {
        u.setAttribute(m, et), E && u.removeChild(E);
        const st = c2(), {
          extra: zt
        } = st;
        zt.attributes[ad] = d, dd(ot, tt).then((vt) => {
          const Q = Nd(F(F({}, st), {}, {
            icons: {
              main: vt,
              mask: x0()
            },
            prefix: tt,
            iconName: et,
            extra: zt,
            watchable: !0
          })), K = me.createElementNS("http://www.w3.org/2000/svg", "svg");
          d === "::before" ? u.insertBefore(K, u.firstChild) : u.appendChild(K), K.outerHTML = Q.map((nt) => ws(nt)).join(`
`), u.removeAttribute(m), p();
        }).catch(_);
      } else
        p();
    } else
      p();
  });
}
function w2(u) {
  return Promise.all([Ov(u, "::before"), Ov(u, "::after")]);
}
function z2(u) {
  return u.parentNode !== document.head && !~uy.indexOf(u.tagName.toUpperCase()) && !u.getAttribute(ad) && (!u.parentNode || u.parentNode.tagName !== "svg");
}
function Mv(u) {
  if (Fi)
    return new Promise((d, m) => {
      const p = Jo(u.querySelectorAll("*")).filter(z2).map(w2), _ = Ld.begin("searchPseudoElements");
      E0(), Promise.all(p).then(() => {
        _(), pd(), d();
      }).catch(() => {
        _(), pd(), m();
      });
    });
}
var E2 = {
  hooks() {
    return {
      mutationObserverCallbacks(u) {
        return u.pseudoElementsCallback = Mv, u;
      }
    };
  },
  provides(u) {
    u.pseudoElements2svg = function(d) {
      const {
        node: m = me
      } = d;
      _t.searchPseudoElements && Mv(m);
    };
  }
};
let Cv = !1;
var A2 = {
  mixout() {
    return {
      dom: {
        unwatch() {
          E0(), Cv = !0;
        }
      }
    };
  },
  hooks() {
    return {
      bootstrap() {
        Tv(cd("mutationObserverCallbacks", {}));
      },
      noAuto() {
        o2();
      },
      watch(u) {
        const {
          observeMutationsRoot: d
        } = u;
        Cv ? pd() : Tv(cd("mutationObserverCallbacks", {
          observeMutationsRoot: d
        }));
      }
    };
  }
};
const Nv = (u) => {
  let d = {
    size: 16,
    x: 0,
    y: 0,
    flipX: !1,
    flipY: !1,
    rotate: 0
  };
  return u.toLowerCase().split(" ").reduce((m, p) => {
    const _ = p.toLowerCase().split("-"), S = _[0];
    let E = _.slice(1).join("-");
    if (S && E === "h")
      return m.flipX = !0, m;
    if (S && E === "v")
      return m.flipY = !0, m;
    if (E = parseFloat(E), isNaN(E))
      return m;
    switch (S) {
      case "grow":
        m.size = m.size + E;
        break;
      case "shrink":
        m.size = m.size - E;
        break;
      case "left":
        m.x = m.x - E;
        break;
      case "right":
        m.x = m.x + E;
        break;
      case "up":
        m.y = m.y - E;
        break;
      case "down":
        m.y = m.y + E;
        break;
      case "rotate":
        m.rotate = m.rotate + E;
        break;
    }
    return m;
  }, d);
};
var O2 = {
  mixout() {
    return {
      parse: {
        transform: (u) => Nv(u)
      }
    };
  },
  hooks() {
    return {
      parseNodeAttributes(u, d) {
        const m = d.getAttribute("data-fa-transform");
        return m && (u.transform = Nv(m)), u;
      }
    };
  },
  provides(u) {
    u.generateAbstractTransformGrouping = function(d) {
      let {
        main: m,
        transform: p,
        containerWidth: _,
        iconWidth: S
      } = d;
      const E = {
        transform: "translate(".concat(_ / 2, " 256)")
      }, j = "translate(".concat(p.x * 32, ", ").concat(p.y * 32, ") "), k = "scale(".concat(p.size / 16 * (p.flipX ? -1 : 1), ", ").concat(p.size / 16 * (p.flipY ? -1 : 1), ") "), G = "rotate(".concat(p.rotate, " 0 0)"), U = {
        transform: "".concat(j, " ").concat(k, " ").concat(G)
      }, T = {
        transform: "translate(".concat(S / 2 * -1, " -256)")
      }, Z = {
        outer: E,
        inner: U,
        path: T
      };
      return {
        tag: "g",
        attributes: F({}, Z.outer),
        children: [{
          tag: "g",
          attributes: F({}, Z.inner),
          children: [{
            tag: m.icon.tag,
            children: m.icon.children,
            attributes: F(F({}, m.icon.attributes), Z.path)
          }]
        }]
      };
    };
  }
};
const Jh = {
  x: 0,
  y: 0,
  width: "100%",
  height: "100%"
};
function Lv(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  return u.attributes && (u.attributes.fill || d) && (u.attributes.fill = "black"), u;
}
function M2(u) {
  return u.tag === "g" ? u.children : [u];
}
var C2 = {
  hooks() {
    return {
      parseNodeAttributes(u, d) {
        const m = d.getAttribute("data-fa-mask"), p = m ? _c(m.split(" ").map((_) => _.trim())) : x0();
        return p.prefix || (p.prefix = Ka()), u.mask = p, u.maskId = d.getAttribute("data-fa-mask-id"), u;
      }
    };
  },
  provides(u) {
    u.generateAbstractMask = function(d) {
      let {
        children: m,
        attributes: p,
        main: _,
        mask: S,
        maskId: E,
        transform: j
      } = d;
      const {
        width: k,
        icon: G
      } = _, {
        width: U,
        icon: T
      } = S, Z = Sy({
        transform: j,
        containerWidth: U,
        iconWidth: k
      }), tt = {
        tag: "rect",
        attributes: F(F({}, Jh), {}, {
          fill: "white"
        })
      }, xt = G.children ? {
        children: G.children.map(Lv)
      } : {}, V = {
        tag: "g",
        attributes: F({}, Z.inner),
        children: [Lv(F({
          tag: G.tag,
          attributes: F(F({}, G.attributes), Z.path)
        }, xt))]
      }, P = {
        tag: "g",
        attributes: F({}, Z.outer),
        children: [V]
      }, ot = "mask-".concat(E || xs()), et = "clip-".concat(E || xs()), st = {
        tag: "mask",
        attributes: F(F({}, Jh), {}, {
          id: ot,
          maskUnits: "userSpaceOnUse",
          maskContentUnits: "userSpaceOnUse"
        }),
        children: [tt, P]
      }, zt = {
        tag: "defs",
        children: [{
          tag: "clipPath",
          attributes: {
            id: et
          },
          children: M2(T)
        }, st]
      };
      return m.push(zt, {
        tag: "rect",
        attributes: F({
          fill: "currentColor",
          "clip-path": "url(#".concat(et, ")"),
          mask: "url(#".concat(ot, ")")
        }, Jh)
      }), {
        children: m,
        attributes: p
      };
    };
  }
}, N2 = {
  provides(u) {
    let d = !1;
    Ia.matchMedia && (d = Ia.matchMedia("(prefers-reduced-motion: reduce)").matches), u.missingIconAbstract = function() {
      const m = [], p = {
        fill: "currentColor"
      }, _ = {
        attributeType: "XML",
        repeatCount: "indefinite",
        dur: "2s"
      };
      m.push({
        tag: "path",
        attributes: F(F({}, p), {}, {
          d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
        })
      });
      const S = F(F({}, _), {}, {
        attributeName: "opacity"
      }), E = {
        tag: "circle",
        attributes: F(F({}, p), {}, {
          cx: "256",
          cy: "364",
          r: "28"
        }),
        children: []
      };
      return d || E.children.push({
        tag: "animate",
        attributes: F(F({}, _), {}, {
          attributeName: "r",
          values: "28;14;28;28;14;28;"
        })
      }, {
        tag: "animate",
        attributes: F(F({}, S), {}, {
          values: "1;0;1;1;0;1;"
        })
      }), m.push(E), m.push({
        tag: "path",
        attributes: F(F({}, p), {}, {
          opacity: "1",
          d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
        }),
        children: d ? [] : [{
          tag: "animate",
          attributes: F(F({}, S), {}, {
            values: "1;0;0;0;0;1;"
          })
        }]
      }), d || m.push({
        tag: "path",
        attributes: F(F({}, p), {}, {
          opacity: "0",
          d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
        }),
        children: [{
          tag: "animate",
          attributes: F(F({}, S), {}, {
            values: "0;0;1;1;0;0;"
          })
        }]
      }), {
        tag: "g",
        attributes: {
          class: "missing"
        },
        children: m
      };
    };
  }
}, L2 = {
  hooks() {
    return {
      parseNodeAttributes(u, d) {
        const m = d.getAttribute("data-fa-symbol"), p = m === null ? !1 : m === "" ? !0 : m;
        return u.symbol = p, u;
      }
    };
  }
}, D2 = [zy, g2, v2, _2, y2, E2, A2, O2, C2, N2, L2];
Yy(D2, {
  mixoutsTo: Dn
});
Dn.noAuto;
const R2 = Dn.config;
Dn.library;
const j2 = Dn.dom, vd = Dn.parse;
Dn.findIconDefinition;
Dn.toHtml;
const B2 = Dn.icon;
Dn.layer;
Dn.text;
Dn.counter;
var mt = Sd();
const O0 = /* @__PURE__ */ xd(mt);
var Fh = { exports: {} }, Wh, Dv;
function U2() {
  if (Dv) return Wh;
  Dv = 1;
  var u = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Wh = u, Wh;
}
var $h, Rv;
function k2() {
  if (Rv) return $h;
  Rv = 1;
  var u = /* @__PURE__ */ U2();
  function d() {
  }
  function m() {
  }
  return m.resetWarningCache = d, $h = function() {
    function p(E, j, k, G, U, T) {
      if (T !== u) {
        var Z = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw Z.name = "Invariant Violation", Z;
      }
    }
    p.isRequired = p;
    function _() {
      return p;
    }
    var S = {
      array: p,
      bigint: p,
      bool: p,
      func: p,
      number: p,
      object: p,
      string: p,
      symbol: p,
      any: p,
      arrayOf: _,
      element: p,
      elementType: p,
      instanceOf: _,
      node: p,
      objectOf: _,
      oneOf: _,
      oneOfType: _,
      shape: _,
      exact: _,
      checkPropTypes: m,
      resetWarningCache: d
    };
    return S.PropTypes = S, S;
  }, $h;
}
var jv;
function H2() {
  return jv || (jv = 1, Fh.exports = /* @__PURE__ */ k2()()), Fh.exports;
}
var Z2 = /* @__PURE__ */ H2();
const Zt = /* @__PURE__ */ xd(Z2);
function _d(u, d) {
  (d == null || d > u.length) && (d = u.length);
  for (var m = 0, p = Array(d); m < d; m++) p[m] = u[m];
  return p;
}
function P2(u) {
  if (Array.isArray(u)) return u;
}
function q2(u) {
  if (Array.isArray(u)) return _d(u);
}
function Qa(u, d, m) {
  return (d = J2(d)) in u ? Object.defineProperty(u, d, {
    value: m,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : u[d] = m, u;
}
function Y2(u) {
  if (typeof Symbol < "u" && u[Symbol.iterator] != null || u["@@iterator"] != null) return Array.from(u);
}
function G2(u, d) {
  var m = u == null ? null : typeof Symbol < "u" && u[Symbol.iterator] || u["@@iterator"];
  if (m != null) {
    var p, _, S, E, j = [], k = !0, G = !1;
    try {
      if (S = (m = m.call(u)).next, d !== 0) for (; !(k = (p = S.call(m)).done) && (j.push(p.value), j.length !== d); k = !0) ;
    } catch (U) {
      G = !0, _ = U;
    } finally {
      try {
        if (!k && m.return != null && (E = m.return(), Object(E) !== E)) return;
      } finally {
        if (G) throw _;
      }
    }
    return j;
  }
}
function V2() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function X2() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Bv(u, d) {
  var m = Object.keys(u);
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(u);
    d && (p = p.filter(function(_) {
      return Object.getOwnPropertyDescriptor(u, _).enumerable;
    })), m.push.apply(m, p);
  }
  return m;
}
function Ei(u) {
  for (var d = 1; d < arguments.length; d++) {
    var m = arguments[d] != null ? arguments[d] : {};
    d % 2 ? Bv(Object(m), !0).forEach(function(p) {
      Qa(u, p, m[p]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(u, Object.getOwnPropertyDescriptors(m)) : Bv(Object(m)).forEach(function(p) {
      Object.defineProperty(u, p, Object.getOwnPropertyDescriptor(m, p));
    });
  }
  return u;
}
function Q2(u, d) {
  if (u == null) return {};
  var m, p, _ = I2(u, d);
  if (Object.getOwnPropertySymbols) {
    var S = Object.getOwnPropertySymbols(u);
    for (p = 0; p < S.length; p++) m = S[p], d.indexOf(m) === -1 && {}.propertyIsEnumerable.call(u, m) && (_[m] = u[m]);
  }
  return _;
}
function I2(u, d) {
  if (u == null) return {};
  var m = {};
  for (var p in u) if ({}.hasOwnProperty.call(u, p)) {
    if (d.indexOf(p) !== -1) continue;
    m[p] = u[p];
  }
  return m;
}
function Uv(u, d) {
  return P2(u) || G2(u, d) || M0(u, d) || V2();
}
function yd(u) {
  return q2(u) || Y2(u) || M0(u) || X2();
}
function K2(u, d) {
  if (typeof u != "object" || !u) return u;
  var m = u[Symbol.toPrimitive];
  if (m !== void 0) {
    var p = m.call(u, d);
    if (typeof p != "object") return p;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (d === "string" ? String : Number)(u);
}
function J2(u) {
  var d = K2(u, "string");
  return typeof d == "symbol" ? d : d + "";
}
function mc(u) {
  "@babel/helpers - typeof";
  return mc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(d) {
    return typeof d;
  } : function(d) {
    return d && typeof Symbol == "function" && d.constructor === Symbol && d !== Symbol.prototype ? "symbol" : typeof d;
  }, mc(u);
}
function M0(u, d) {
  if (u) {
    if (typeof u == "string") return _d(u, d);
    var m = {}.toString.call(u).slice(8, -1);
    return m === "Object" && u.constructor && (m = u.constructor.name), m === "Map" || m === "Set" ? Array.from(u) : m === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(m) ? _d(u, d) : void 0;
  }
}
var F2 = "7.0.0", bd;
try {
  var W2 = require("@fortawesome/fontawesome-svg-core/package.json");
  bd = W2.version;
} catch {
  bd = typeof process < "u" && process.env.FA_VERSION || "7.0.0";
}
function $2(u) {
  var d = u.beat, m = u.fade, p = u.beatFade, _ = u.bounce, S = u.shake, E = u.flash, j = u.spin, k = u.spinPulse, G = u.spinReverse, U = u.pulse, T = u.fixedWidth, Z = u.inverse, tt = u.border, xt = u.listItem, V = u.flip, P = u.size, ot = u.rotation, et = u.pull, st = u.swapOpacity, zt = u.rotateBy, vt = u.widthAuto, Q = tb(bd, F2), K = Qa(Qa(Qa(Qa(Qa(Qa({
    "fa-beat": d,
    "fa-fade": m,
    "fa-beat-fade": p,
    "fa-bounce": _,
    "fa-shake": S,
    "fa-flash": E,
    "fa-spin": j,
    "fa-spin-reverse": G,
    "fa-spin-pulse": k,
    "fa-pulse": U,
    "fa-fw": T,
    "fa-inverse": Z,
    "fa-border": tt,
    "fa-li": xt,
    "fa-flip": V === !0,
    "fa-flip-horizontal": V === "horizontal" || V === "both",
    "fa-flip-vertical": V === "vertical" || V === "both"
  }, "fa-".concat(P), typeof P < "u" && P !== null), "fa-rotate-".concat(ot), typeof ot < "u" && ot !== null && ot !== 0), "fa-pull-".concat(et), typeof et < "u" && et !== null), "fa-swap-opacity", st), "fa-rotate-by", Q && zt), "fa-width-auto", Q && vt);
  return Object.keys(K).map(function(nt) {
    return K[nt] ? nt : null;
  }).filter(function(nt) {
    return nt;
  });
}
function tb(u, d) {
  for (var m = u.split("-"), p = Uv(m, 2), _ = p[0], S = p[1], E = d.split("-"), j = Uv(E, 2), k = j[0], G = j[1], U = _.split("."), T = k.split("."), Z = 0; Z < Math.max(U.length, T.length); Z++) {
    var tt = U[Z] || "0", xt = T[Z] || "0", V = parseInt(tt, 10), P = parseInt(xt, 10);
    if (V !== P)
      return V > P;
  }
  for (var ot = 0; ot < Math.max(U.length, T.length); ot++) {
    var et = U[ot] || "0", st = T[ot] || "0";
    if (et !== st && et.length !== st.length)
      return et.length < st.length;
  }
  return !(S && !G);
}
function eb(u) {
  return u = u - 0, u === u;
}
function C0(u) {
  return eb(u) ? u : (u = u.replace(/[\-_\s]+(.)?/g, function(d, m) {
    return m ? m.toUpperCase() : "";
  }), u.substr(0, 1).toLowerCase() + u.substr(1));
}
var nb = ["style"];
function ib(u) {
  return u.charAt(0).toUpperCase() + u.slice(1);
}
function ab(u) {
  return u.split(";").map(function(d) {
    return d.trim();
  }).filter(function(d) {
    return d;
  }).reduce(function(d, m) {
    var p = m.indexOf(":"), _ = C0(m.slice(0, p)), S = m.slice(p + 1).trim();
    return _.startsWith("webkit") ? d[ib(_)] = S : d[_] = S, d;
  }, {});
}
function N0(u, d) {
  var m = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  if (typeof d == "string")
    return d;
  var p = (d.children || []).map(function(k) {
    return N0(u, k);
  }), _ = Object.keys(d.attributes || {}).reduce(function(k, G) {
    var U = d.attributes[G];
    switch (G) {
      case "class":
        k.attrs.className = U, delete d.attributes.class;
        break;
      case "style":
        k.attrs.style = ab(U);
        break;
      default:
        G.indexOf("aria-") === 0 || G.indexOf("data-") === 0 ? k.attrs[G.toLowerCase()] = U : k.attrs[C0(G)] = U;
    }
    return k;
  }, {
    attrs: {}
  }), S = m.style, E = S === void 0 ? {} : S, j = Q2(m, nb);
  return _.attrs.style = Ei(Ei({}, _.attrs.style), E), u.apply(void 0, [d.tag, Ei(Ei({}, _.attrs), j)].concat(yd(p)));
}
var L0 = !1;
try {
  L0 = !0;
} catch {
}
function lb() {
  if (!L0 && console && typeof console.error == "function") {
    var u;
    (u = console).error.apply(u, arguments);
  }
}
function kv(u) {
  if (u && mc(u) === "object" && u.prefix && u.iconName && u.icon)
    return u;
  if (vd.icon)
    return vd.icon(u);
  if (u === null)
    return null;
  if (u && mc(u) === "object" && u.prefix && u.iconName)
    return u;
  if (Array.isArray(u) && u.length === 2)
    return {
      prefix: u[0],
      iconName: u[1]
    };
  if (typeof u == "string")
    return {
      prefix: "fas",
      iconName: u
    };
}
function td(u, d) {
  return Array.isArray(d) && d.length > 0 || !Array.isArray(d) && d ? Qa({}, u, d) : {};
}
var Hv = {
  border: !1,
  className: "",
  mask: null,
  maskId: null,
  // the fixedWidth property has been deprecated as of version 7
  fixedWidth: !1,
  inverse: !1,
  flip: !1,
  icon: null,
  listItem: !1,
  pull: null,
  pulse: !1,
  rotation: null,
  rotateBy: !1,
  size: null,
  spin: !1,
  spinPulse: !1,
  spinReverse: !1,
  beat: !1,
  fade: !1,
  beatFade: !1,
  bounce: !1,
  shake: !1,
  symbol: !1,
  title: "",
  titleId: null,
  transform: null,
  swapOpacity: !1,
  widthAuto: !1
}, It = /* @__PURE__ */ O0.forwardRef(function(u, d) {
  var m = Ei(Ei({}, Hv), u), p = m.icon, _ = m.mask, S = m.symbol, E = m.className, j = m.title, k = m.titleId, G = m.maskId, U = kv(p), T = td("classes", [].concat(yd($2(m)), yd((E || "").split(" ")))), Z = td("transform", typeof m.transform == "string" ? vd.transform(m.transform) : m.transform), tt = td("mask", kv(_)), xt = B2(U, Ei(Ei(Ei(Ei({}, T), Z), tt), {}, {
    symbol: S,
    title: j,
    titleId: k,
    maskId: G
  }));
  if (!xt)
    return lb("Could not find icon", U), null;
  var V = xt.abstract, P = {
    ref: d
  };
  return Object.keys(m).forEach(function(ot) {
    Hv.hasOwnProperty(ot) || (P[ot] = m[ot]);
  }), ob(V[0], P);
});
It.displayName = "FontAwesomeIcon";
It.propTypes = {
  beat: Zt.bool,
  border: Zt.bool,
  beatFade: Zt.bool,
  bounce: Zt.bool,
  className: Zt.string,
  fade: Zt.bool,
  flash: Zt.bool,
  mask: Zt.oneOfType([Zt.object, Zt.array, Zt.string]),
  maskId: Zt.string,
  // the fixedWidth property has been deprecated as of version 7
  fixedWidth: Zt.bool,
  inverse: Zt.bool,
  flip: Zt.oneOf([!0, !1, "horizontal", "vertical", "both"]),
  icon: Zt.oneOfType([Zt.object, Zt.array, Zt.string]),
  listItem: Zt.bool,
  pull: Zt.oneOf(["right", "left"]),
  pulse: Zt.bool,
  rotation: Zt.oneOf([0, 90, 180, 270]),
  rotateBy: Zt.bool,
  shake: Zt.bool,
  size: Zt.oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
  spin: Zt.bool,
  spinPulse: Zt.bool,
  spinReverse: Zt.bool,
  symbol: Zt.oneOfType([Zt.bool, Zt.string]),
  title: Zt.string,
  titleId: Zt.string,
  transform: Zt.oneOfType([Zt.string, Zt.object]),
  swapOpacity: Zt.bool,
  widthAuto: Zt.bool
};
var ob = N0.bind(null, O0.createElement);
/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */
const rb = {
  prefix: "fas",
  iconName: "right-from-bracket",
  icon: [512, 512, ["sign-out-alt"], "f2f5", "M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"]
}, sb = {
  prefix: "fas",
  iconName: "bars",
  icon: [448, 512, ["navicon"], "f0c9", "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"]
}, Zv = {
  prefix: "fas",
  iconName: "users",
  icon: [640, 512, [], "f0c0", "M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192l42.7 0c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0L21.3 320C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7l42.7 0C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3l-213.3 0zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352l117.3 0C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7l-330.7 0c-14.7 0-26.7-11.9-26.7-26.7z"]
}, ub = {
  prefix: "fas",
  iconName: "right-to-bracket",
  icon: [512, 512, ["sign-in-alt"], "f2f6", "M217.9 105.9L340.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L217.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1L32 320c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM352 416l64 0c17.7 0 32-14.3 32-32l0-256c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0c53 0 96 43 96 96l0 256c0 53-43 96-96 96l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"]
}, cb = {
  prefix: "fas",
  iconName: "person-walking",
  icon: [320, 512, [128694, "walking"], "f554", "M160 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM126.5 199.3c-1 .4-1.9 .8-2.9 1.2l-8 3.5c-16.4 7.3-29 21.2-34.7 38.2l-2.6 7.8c-5.6 16.8-23.7 25.8-40.5 20.2s-25.8-23.7-20.2-40.5l2.6-7.8c11.4-34.1 36.6-61.9 69.4-76.5l8-3.5c20.8-9.2 43.3-14 66.1-14c44.6 0 84.8 26.8 101.9 67.9L281 232.7l21.4 10.7c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3L247 287.3c-10.3-5.2-18.4-13.8-22.8-24.5l-9.6-23-19.3 65.5 49.5 54c5.4 5.9 9.2 13 11.2 20.8l23 92.1c4.3 17.1-6.1 34.5-23.3 38.8s-34.5-6.1-38.8-23.3l-22-88.1-70.7-77.1c-14.8-16.1-20.3-38.6-14.7-59.7l16.9-63.5zM68.7 398l25-62.4c2.1 3 4.5 5.8 7 8.6l40.7 44.4-14.5 36.2c-2.4 6-6 11.5-10.6 16.1L54.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L68.7 398z"]
}, fb = {
  prefix: "fas",
  iconName: "map-location-dot",
  icon: [576, 512, ["map-marked-alt"], "f5a0", "M408 120c0 54.6-73.1 151.9-105.2 192c-7.7 9.6-22 9.6-29.6 0C241.1 271.9 168 174.6 168 120C168 53.7 221.7 0 288 0s120 53.7 120 120zm8 80.4c3.5-6.9 6.7-13.8 9.6-20.6c.5-1.2 1-2.5 1.5-3.7l116-46.4C558.9 123.4 576 135 576 152l0 270.8c0 9.8-6 18.6-15.1 22.3L416 503l0-302.6zM137.6 138.3c2.4 14.1 7.2 28.3 12.8 41.5c2.9 6.8 6.1 13.7 9.6 20.6l0 251.4L32.9 502.7C17.1 509 0 497.4 0 480.4L0 209.6c0-9.8 6-18.6 15.1-22.3l122.6-49zM327.8 332c13.9-17.4 35.7-45.7 56.2-77l0 249.3L192 449.4 192 255c20.5 31.3 42.3 59.6 56.2 77c20.5 25.6 59.1 25.6 79.6 0zM288 152a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"]
}, hb = {
  prefix: "fas",
  iconName: "handshake",
  icon: [640, 512, [], "f2b5", "M323.4 85.2l-96.8 78.4c-16.1 13-19.2 36.4-7 53.1c12.9 17.8 38 21.3 55.3 7.8l99.3-77.2c7-5.4 17-4.2 22.5 2.8s4.2 17-2.8 22.5l-20.9 16.2L512 316.8 512 128l-.7 0-3.9-2.5L434.8 79c-15.3-9.8-33.2-15-51.4-15c-21.8 0-43 7.5-60 21.2zm22.8 124.4l-51.7 40.2C263 274.4 217.3 268 193.7 235.6c-22.2-30.5-16.6-73.1 12.7-96.8l83.2-67.3c-11.6-4.9-24.1-7.4-36.8-7.4C234 64 215.7 69.6 200 80l-72 48 0 224 28.2 0 91.4 83.4c19.6 17.9 49.9 16.5 67.8-3.1c5.5-6.1 9.2-13.2 11.1-20.6l17 15.6c19.5 17.9 49.9 16.6 67.8-2.9c4.5-4.9 7.8-10.6 9.9-16.5c19.4 13 45.8 10.3 62.1-7.5c17.9-19.5 16.6-49.9-2.9-67.8l-134.2-123zM16 128c-8.8 0-16 7.2-16 16L0 352c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32l0-224-80 0zM48 320a16 16 0 1 1 0 32 16 16 0 1 1 0-32zM544 128l0 224c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32l0-208c0-8.8-7.2-16-16-16l-80 0zm32 208a16 16 0 1 1 32 0 16 16 0 1 1 -32 0z"]
}, db = {
  prefix: "fas",
  iconName: "pause",
  icon: [320, 512, [9208], "f04c", "M48 64C21.5 64 0 85.5 0 112L0 400c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48L48 64zm192 0c-26.5 0-48 21.5-48 48l0 288c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48l-32 0z"]
}, mb = {
  prefix: "fas",
  iconName: "arrows-rotate",
  icon: [512, 512, [128472, "refresh", "sync"], "f021", "M105.1 202.6c7.7-21.8 20.2-42.3 37.8-59.8c62.5-62.5 163.8-62.5 226.3 0L386.3 160 352 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l111.5 0c0 0 0 0 0 0l.4 0c17.7 0 32-14.3 32-32l0-112c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 35.2L414.4 97.6c-87.5-87.5-229.3-87.5-316.8 0C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5zM39 289.3c-5 1.5-9.8 4.2-13.7 8.2c-4 4-6.7 8.8-8.1 14c-.3 1.2-.6 2.5-.8 3.8c-.3 1.7-.4 3.4-.4 5.1L16 432c0 17.7 14.3 32 32 32s32-14.3 32-32l0-35.1 17.6 17.5c0 0 0 0 0 0c87.5 87.4 229.3 87.4 316.7 0c24.4-24.4 42.1-53.1 52.9-83.8c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.5 62.5-163.8 62.5-226.3 0l-.1-.1L125.6 352l34.4 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L48.4 288c-1.6 0-3.2 .1-4.8 .3s-3.1 .5-4.6 1z"]
}, Pv = {
  prefix: "fas",
  iconName: "location-crosshairs",
  icon: [512, 512, ["location"], "f601", "M256 0c17.7 0 32 14.3 32 32l0 34.7C368.4 80.1 431.9 143.6 445.3 224l34.7 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-34.7 0C431.9 368.4 368.4 431.9 288 445.3l0 34.7c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-34.7C143.6 431.9 80.1 368.4 66.7 288L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l34.7 0C80.1 143.6 143.6 80.1 224 66.7L224 32c0-17.7 14.3-32 32-32zM128 256a128 128 0 1 0 256 0 128 128 0 1 0 -256 0zm128-80a80 80 0 1 1 0 160 80 80 0 1 1 0-160z"]
}, pb = {
  prefix: "fas",
  iconName: "backward-step",
  icon: [320, 512, ["step-backward"], "f048", "M267.5 440.6c9.5 7.9 22.8 9.7 34.1 4.4s18.4-16.6 18.4-29l0-320c0-12.4-7.2-23.7-18.4-29s-24.5-3.6-34.1 4.4l-192 160L64 241 64 96c0-17.7-14.3-32-32-32S0 78.3 0 96L0 416c0 17.7 14.3 32 32 32s32-14.3 32-32l0-145 11.5 9.6 192 160z"]
}, gb = {
  prefix: "fas",
  iconName: "timeline",
  icon: [640, 512, [], "e29c", "M128 72a24 24 0 1 1 0 48 24 24 0 1 1 0-48zm32 97.3c28.3-12.3 48-40.5 48-73.3c0-44.2-35.8-80-80-80S48 51.8 48 96c0 32.8 19.7 61 48 73.3L96 224l-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l256 0 0 54.7c-28.3 12.3-48 40.5-48 73.3c0 44.2 35.8 80 80 80s80-35.8 80-80c0-32.8-19.7-61-48-73.3l0-54.7 256 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-54.7c28.3-12.3 48-40.5 48-73.3c0-44.2-35.8-80-80-80s-80 35.8-80 80c0 32.8 19.7 61 48 73.3l0 54.7-320 0 0-54.7zM488 96a24 24 0 1 1 48 0 24 24 0 1 1 -48 0zM320 392a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"]
}, gs = {
  prefix: "fas",
  iconName: "car",
  icon: [512, 512, [128664, "automobile"], "f1b9", "M135.2 117.4L109.1 192l293.8 0-26.1-74.6C372.3 104.6 360.2 96 346.6 96L165.4 96c-13.6 0-25.7 8.6-30.2 21.4zM39.6 196.8L74.8 96.3C88.3 57.8 124.6 32 165.4 32l181.2 0c40.8 0 77.1 25.8 90.6 64.3l35.2 100.5c23.2 9.6 39.6 32.5 39.6 59.2l0 144 0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L96 400l0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L0 256c0-26.7 16.4-49.6 39.6-59.2zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"]
}, D0 = {
  prefix: "fas",
  iconName: "location-dot",
  icon: [384, 512, ["map-marker-alt"], "f3c5", "M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"]
}, vb = {
  prefix: "fas",
  iconName: "link",
  icon: [640, 512, [128279, "chain"], "f0c1", "M579.8 267.7c56.5-56.5 56.5-148 0-204.5c-50-50-128.8-56.5-186.3-15.4l-1.6 1.1c-14.4 10.3-17.7 30.3-7.4 44.6s30.3 17.7 44.6 7.4l1.6-1.1c32.1-22.9 76-19.3 103.8 8.6c31.5 31.5 31.5 82.5 0 114L422.3 334.8c-31.5 31.5-82.5 31.5-114 0c-27.9-27.9-31.5-71.8-8.6-103.8l1.1-1.6c10.3-14.4 6.9-34.4-7.4-44.6s-34.4-6.9-44.6 7.4l-1.1 1.6C206.5 251.2 213 330 263 380c56.5 56.5 148 56.5 204.5 0L579.8 267.7zM60.2 244.3c-56.5 56.5-56.5 148 0 204.5c50 50 128.8 56.5 186.3 15.4l1.6-1.1c14.4-10.3 17.7-30.3 7.4-44.6s-30.3-17.7-44.6-7.4l-1.6 1.1c-32.1 22.9-76 19.3-103.8-8.6C74 372 74 321 105.5 289.5L217.7 177.2c31.5-31.5 82.5-31.5 114 0c27.9 27.9 31.5 71.8 8.6 103.9l-1.1 1.6c-10.3 14.4-6.9 34.4 7.4 44.6s34.4 6.9 44.6-7.4l1.1-1.6C433.5 260.8 427 182 377 132c-56.5-56.5-148-56.5-204.5 0L60.2 244.3z"]
}, _b = {
  prefix: "fas",
  iconName: "play",
  icon: [384, 512, [9654], "f04b", "M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"]
}, R0 = {
  prefix: "fas",
  iconName: "xmark",
  icon: [384, 512, [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"], "f00d", "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"]
}, cc = {
  prefix: "fas",
  iconName: "chevron-left",
  icon: [320, 512, [9001], "f053", "M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"]
}, fc = {
  prefix: "fas",
  iconName: "chevron-right",
  icon: [320, 512, [9002], "f054", "M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"]
}, yb = {
  prefix: "fas",
  iconName: "thumbtack",
  icon: [384, 512, [128204, 128392, "thumb-tack"], "f08d", "M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 11.4 148.2c36.7 19.9 65.7 53.2 79.5 94.7l1 3c3.3 9.8 1.6 20.5-4.4 28.8s-15.7 13.3-26 13.3L32 352c-10.3 0-19.9-4.9-26-13.3s-7.7-19.1-4.4-28.8l1-3c13.8-41.5 42.8-74.8 79.5-94.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 384l64 0 0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96z"]
}, bb = {
  prefix: "fas",
  iconName: "chart-column",
  icon: [512, 512, [], "e0e3", "M32 32c17.7 0 32 14.3 32 32l0 336c0 8.8 7.2 16 16 16l400 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L80 480c-44.2 0-80-35.8-80-80L0 64C0 46.3 14.3 32 32 32zM160 224c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32zm128-64l0 160c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160c0-17.7 14.3-32 32-32s32 14.3 32 32zm64 32c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96c0-17.7 14.3-32 32-32zM480 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-224c0-17.7 14.3-32 32-32s32 14.3 32 32z"]
}, xb = {
  prefix: "fas",
  iconName: "check",
  icon: [448, 512, [10003, 10004], "f00c", "M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"]
};
var vs = { exports: {} };
/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
var Sb = vs.exports, qv;
function Tb() {
  return qv || (qv = 1, (function(u, d) {
    (function(m, p) {
      p(d);
    })(Sb, (function(m) {
      var p = "1.9.4";
      function _(n) {
        var l, s, c, h;
        for (s = 1, c = arguments.length; s < c; s++) {
          h = arguments[s];
          for (l in h)
            n[l] = h[l];
        }
        return n;
      }
      var S = Object.create || /* @__PURE__ */ (function() {
        function n() {
        }
        return function(l) {
          return n.prototype = l, new n();
        };
      })();
      function E(n, l) {
        var s = Array.prototype.slice;
        if (n.bind)
          return n.bind.apply(n, s.call(arguments, 1));
        var c = s.call(arguments, 2);
        return function() {
          return n.apply(l, c.length ? c.concat(s.call(arguments)) : arguments);
        };
      }
      var j = 0;
      function k(n) {
        return "_leaflet_id" in n || (n._leaflet_id = ++j), n._leaflet_id;
      }
      function G(n, l, s) {
        var c, h, v, b;
        return b = function() {
          c = !1, h && (v.apply(s, h), h = !1);
        }, v = function() {
          c ? h = arguments : (n.apply(s, arguments), setTimeout(b, l), c = !0);
        }, v;
      }
      function U(n, l, s) {
        var c = l[1], h = l[0], v = c - h;
        return n === c && s ? n : ((n - h) % v + v) % v + h;
      }
      function T() {
        return !1;
      }
      function Z(n, l) {
        if (l === !1)
          return n;
        var s = Math.pow(10, l === void 0 ? 6 : l);
        return Math.round(n * s) / s;
      }
      function tt(n) {
        return n.trim ? n.trim() : n.replace(/^\s+|\s+$/g, "");
      }
      function xt(n) {
        return tt(n).split(/\s+/);
      }
      function V(n, l) {
        Object.prototype.hasOwnProperty.call(n, "options") || (n.options = n.options ? S(n.options) : {});
        for (var s in l)
          n.options[s] = l[s];
        return n.options;
      }
      function P(n, l, s) {
        var c = [];
        for (var h in n)
          c.push(encodeURIComponent(s ? h.toUpperCase() : h) + "=" + encodeURIComponent(n[h]));
        return (!l || l.indexOf("?") === -1 ? "?" : "&") + c.join("&");
      }
      var ot = /\{ *([\w_ -]+) *\}/g;
      function et(n, l) {
        return n.replace(ot, function(s, c) {
          var h = l[c];
          if (h === void 0)
            throw new Error("No value provided for variable " + s);
          return typeof h == "function" && (h = h(l)), h;
        });
      }
      var st = Array.isArray || function(n) {
        return Object.prototype.toString.call(n) === "[object Array]";
      };
      function zt(n, l) {
        for (var s = 0; s < n.length; s++)
          if (n[s] === l)
            return s;
        return -1;
      }
      var vt = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
      function Q(n) {
        return window["webkit" + n] || window["moz" + n] || window["ms" + n];
      }
      var K = 0;
      function nt(n) {
        var l = +/* @__PURE__ */ new Date(), s = Math.max(0, 16 - (l - K));
        return K = l + s, window.setTimeout(n, s);
      }
      var Et = window.requestAnimationFrame || Q("RequestAnimationFrame") || nt, Jt = window.cancelAnimationFrame || Q("CancelAnimationFrame") || Q("CancelRequestAnimationFrame") || function(n) {
        window.clearTimeout(n);
      };
      function yt(n, l, s) {
        if (s && Et === nt)
          n.call(l);
        else
          return Et.call(window, E(n, l));
      }
      function Dt(n) {
        n && Jt.call(window, n);
      }
      var ge = {
        __proto__: null,
        extend: _,
        create: S,
        bind: E,
        get lastId() {
          return j;
        },
        stamp: k,
        throttle: G,
        wrapNum: U,
        falseFn: T,
        formatNum: Z,
        trim: tt,
        splitWords: xt,
        setOptions: V,
        getParamString: P,
        template: et,
        isArray: st,
        indexOf: zt,
        emptyImageUrl: vt,
        requestFn: Et,
        cancelFn: Jt,
        requestAnimFrame: yt,
        cancelAnimFrame: Dt
      };
      function te() {
      }
      te.extend = function(n) {
        var l = function() {
          V(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
        }, s = l.__super__ = this.prototype, c = S(s);
        c.constructor = l, l.prototype = c;
        for (var h in this)
          Object.prototype.hasOwnProperty.call(this, h) && h !== "prototype" && h !== "__super__" && (l[h] = this[h]);
        return n.statics && _(l, n.statics), n.includes && (oe(n.includes), _.apply(null, [c].concat(n.includes))), _(c, n), delete c.statics, delete c.includes, c.options && (c.options = s.options ? S(s.options) : {}, _(c.options, n.options)), c._initHooks = [], c.callInitHooks = function() {
          if (!this._initHooksCalled) {
            s.callInitHooks && s.callInitHooks.call(this), this._initHooksCalled = !0;
            for (var v = 0, b = c._initHooks.length; v < b; v++)
              c._initHooks[v].call(this);
          }
        }, l;
      }, te.include = function(n) {
        var l = this.prototype.options;
        return _(this.prototype, n), n.options && (this.prototype.options = l, this.mergeOptions(n.options)), this;
      }, te.mergeOptions = function(n) {
        return _(this.prototype.options, n), this;
      }, te.addInitHook = function(n) {
        var l = Array.prototype.slice.call(arguments, 1), s = typeof n == "function" ? n : function() {
          this[n].apply(this, l);
        };
        return this.prototype._initHooks = this.prototype._initHooks || [], this.prototype._initHooks.push(s), this;
      };
      function oe(n) {
        if (!(typeof L > "u" || !L || !L.Mixin)) {
          n = st(n) ? n : [n];
          for (var l = 0; l < n.length; l++)
            n[l] === L.Mixin.Events && console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", new Error().stack);
        }
      }
      var W = {
        /* @method on(type: String, fn: Function, context?: Object): this
         * Adds a listener function (`fn`) to a particular event type of the object. You can optionally specify the context of the listener (object the this keyword will point to). You can also pass several space-separated types (e.g. `'click dblclick'`).
         *
         * @alternative
         * @method on(eventMap: Object): this
         * Adds a set of type/listener pairs, e.g. `{click: onClick, mousemove: onMouseMove}`
         */
        on: function(n, l, s) {
          if (typeof n == "object")
            for (var c in n)
              this._on(c, n[c], l);
          else {
            n = xt(n);
            for (var h = 0, v = n.length; h < v; h++)
              this._on(n[h], l, s);
          }
          return this;
        },
        /* @method off(type: String, fn?: Function, context?: Object): this
         * Removes a previously added listener function. If no function is specified, it will remove all the listeners of that particular event from the object. Note that if you passed a custom context to `on`, you must pass the same context to `off` in order to remove the listener.
         *
         * @alternative
         * @method off(eventMap: Object): this
         * Removes a set of type/listener pairs.
         *
         * @alternative
         * @method off: this
         * Removes all listeners to all events on the object. This includes implicitly attached events.
         */
        off: function(n, l, s) {
          if (!arguments.length)
            delete this._events;
          else if (typeof n == "object")
            for (var c in n)
              this._off(c, n[c], l);
          else {
            n = xt(n);
            for (var h = arguments.length === 1, v = 0, b = n.length; v < b; v++)
              h ? this._off(n[v]) : this._off(n[v], l, s);
          }
          return this;
        },
        // attach listener (without syntactic sugar now)
        _on: function(n, l, s, c) {
          if (typeof l != "function") {
            console.warn("wrong listener type: " + typeof l);
            return;
          }
          if (this._listens(n, l, s) === !1) {
            s === this && (s = void 0);
            var h = { fn: l, ctx: s };
            c && (h.once = !0), this._events = this._events || {}, this._events[n] = this._events[n] || [], this._events[n].push(h);
          }
        },
        _off: function(n, l, s) {
          var c, h, v;
          if (this._events && (c = this._events[n], !!c)) {
            if (arguments.length === 1) {
              if (this._firingCount)
                for (h = 0, v = c.length; h < v; h++)
                  c[h].fn = T;
              delete this._events[n];
              return;
            }
            if (typeof l != "function") {
              console.warn("wrong listener type: " + typeof l);
              return;
            }
            var b = this._listens(n, l, s);
            if (b !== !1) {
              var C = c[b];
              this._firingCount && (C.fn = T, this._events[n] = c = c.slice()), c.splice(b, 1);
            }
          }
        },
        // @method fire(type: String, data?: Object, propagate?: Boolean): this
        // Fires an event of the specified type. You can optionally provide a data
        // object — the first argument of the listener function will contain its
        // properties. The event can optionally be propagated to event parents.
        fire: function(n, l, s) {
          if (!this.listens(n, s))
            return this;
          var c = _({}, l, {
            type: n,
            target: this,
            sourceTarget: l && l.sourceTarget || this
          });
          if (this._events) {
            var h = this._events[n];
            if (h) {
              this._firingCount = this._firingCount + 1 || 1;
              for (var v = 0, b = h.length; v < b; v++) {
                var C = h[v], B = C.fn;
                C.once && this.off(n, B, C.ctx), B.call(C.ctx || this, c);
              }
              this._firingCount--;
            }
          }
          return s && this._propagateEvent(c), this;
        },
        // @method listens(type: String, propagate?: Boolean): Boolean
        // @method listens(type: String, fn: Function, context?: Object, propagate?: Boolean): Boolean
        // Returns `true` if a particular event type has any listeners attached to it.
        // The verification can optionally be propagated, it will return `true` if parents have the listener attached to it.
        listens: function(n, l, s, c) {
          typeof n != "string" && console.warn('"string" type argument expected');
          var h = l;
          typeof l != "function" && (c = !!l, h = void 0, s = void 0);
          var v = this._events && this._events[n];
          if (v && v.length && this._listens(n, h, s) !== !1)
            return !0;
          if (c) {
            for (var b in this._eventParents)
              if (this._eventParents[b].listens(n, l, s, c))
                return !0;
          }
          return !1;
        },
        // returns the index (number) or false
        _listens: function(n, l, s) {
          if (!this._events)
            return !1;
          var c = this._events[n] || [];
          if (!l)
            return !!c.length;
          s === this && (s = void 0);
          for (var h = 0, v = c.length; h < v; h++)
            if (c[h].fn === l && c[h].ctx === s)
              return h;
          return !1;
        },
        // @method once(…): this
        // Behaves as [`on(…)`](#evented-on), except the listener will only get fired once and then removed.
        once: function(n, l, s) {
          if (typeof n == "object")
            for (var c in n)
              this._on(c, n[c], l, !0);
          else {
            n = xt(n);
            for (var h = 0, v = n.length; h < v; h++)
              this._on(n[h], l, s, !0);
          }
          return this;
        },
        // @method addEventParent(obj: Evented): this
        // Adds an event parent - an `Evented` that will receive propagated events
        addEventParent: function(n) {
          return this._eventParents = this._eventParents || {}, this._eventParents[k(n)] = n, this;
        },
        // @method removeEventParent(obj: Evented): this
        // Removes an event parent, so it will stop receiving propagated events
        removeEventParent: function(n) {
          return this._eventParents && delete this._eventParents[k(n)], this;
        },
        _propagateEvent: function(n) {
          for (var l in this._eventParents)
            this._eventParents[l].fire(n.type, _({
              layer: n.target,
              propagatedFrom: n.target
            }, n), !0);
        }
      };
      W.addEventListener = W.on, W.removeEventListener = W.clearAllEventListeners = W.off, W.addOneTimeEventListener = W.once, W.fireEvent = W.fire, W.hasEventListeners = W.listens;
      var pt = te.extend(W);
      function J(n, l, s) {
        this.x = s ? Math.round(n) : n, this.y = s ? Math.round(l) : l;
      }
      var Ft = Math.trunc || function(n) {
        return n > 0 ? Math.floor(n) : Math.ceil(n);
      };
      J.prototype = {
        // @method clone(): Point
        // Returns a copy of the current point.
        clone: function() {
          return new J(this.x, this.y);
        },
        // @method add(otherPoint: Point): Point
        // Returns the result of addition of the current and the given points.
        add: function(n) {
          return this.clone()._add(lt(n));
        },
        _add: function(n) {
          return this.x += n.x, this.y += n.y, this;
        },
        // @method subtract(otherPoint: Point): Point
        // Returns the result of subtraction of the given point from the current.
        subtract: function(n) {
          return this.clone()._subtract(lt(n));
        },
        _subtract: function(n) {
          return this.x -= n.x, this.y -= n.y, this;
        },
        // @method divideBy(num: Number): Point
        // Returns the result of division of the current point by the given number.
        divideBy: function(n) {
          return this.clone()._divideBy(n);
        },
        _divideBy: function(n) {
          return this.x /= n, this.y /= n, this;
        },
        // @method multiplyBy(num: Number): Point
        // Returns the result of multiplication of the current point by the given number.
        multiplyBy: function(n) {
          return this.clone()._multiplyBy(n);
        },
        _multiplyBy: function(n) {
          return this.x *= n, this.y *= n, this;
        },
        // @method scaleBy(scale: Point): Point
        // Multiply each coordinate of the current point by each coordinate of
        // `scale`. In linear algebra terms, multiply the point by the
        // [scaling matrix](https://en.wikipedia.org/wiki/Scaling_%28geometry%29#Matrix_representation)
        // defined by `scale`.
        scaleBy: function(n) {
          return new J(this.x * n.x, this.y * n.y);
        },
        // @method unscaleBy(scale: Point): Point
        // Inverse of `scaleBy`. Divide each coordinate of the current point by
        // each coordinate of `scale`.
        unscaleBy: function(n) {
          return new J(this.x / n.x, this.y / n.y);
        },
        // @method round(): Point
        // Returns a copy of the current point with rounded coordinates.
        round: function() {
          return this.clone()._round();
        },
        _round: function() {
          return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
        },
        // @method floor(): Point
        // Returns a copy of the current point with floored coordinates (rounded down).
        floor: function() {
          return this.clone()._floor();
        },
        _floor: function() {
          return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
        },
        // @method ceil(): Point
        // Returns a copy of the current point with ceiled coordinates (rounded up).
        ceil: function() {
          return this.clone()._ceil();
        },
        _ceil: function() {
          return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
        },
        // @method trunc(): Point
        // Returns a copy of the current point with truncated coordinates (rounded towards zero).
        trunc: function() {
          return this.clone()._trunc();
        },
        _trunc: function() {
          return this.x = Ft(this.x), this.y = Ft(this.y), this;
        },
        // @method distanceTo(otherPoint: Point): Number
        // Returns the cartesian distance between the current and the given points.
        distanceTo: function(n) {
          n = lt(n);
          var l = n.x - this.x, s = n.y - this.y;
          return Math.sqrt(l * l + s * s);
        },
        // @method equals(otherPoint: Point): Boolean
        // Returns `true` if the given point has the same coordinates.
        equals: function(n) {
          return n = lt(n), n.x === this.x && n.y === this.y;
        },
        // @method contains(otherPoint: Point): Boolean
        // Returns `true` if both coordinates of the given point are less than the corresponding current point coordinates (in absolute values).
        contains: function(n) {
          return n = lt(n), Math.abs(n.x) <= Math.abs(this.x) && Math.abs(n.y) <= Math.abs(this.y);
        },
        // @method toString(): String
        // Returns a string representation of the point for debugging purposes.
        toString: function() {
          return "Point(" + Z(this.x) + ", " + Z(this.y) + ")";
        }
      };
      function lt(n, l, s) {
        return n instanceof J ? n : st(n) ? new J(n[0], n[1]) : n == null ? n : typeof n == "object" && "x" in n && "y" in n ? new J(n.x, n.y) : new J(n, l, s);
      }
      function Lt(n, l) {
        if (n)
          for (var s = l ? [n, l] : n, c = 0, h = s.length; c < h; c++)
            this.extend(s[c]);
      }
      Lt.prototype = {
        // @method extend(point: Point): this
        // Extends the bounds to contain the given point.
        // @alternative
        // @method extend(otherBounds: Bounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var l, s;
          if (!n)
            return this;
          if (n instanceof J || typeof n[0] == "number" || "x" in n)
            l = s = lt(n);
          else if (n = Yt(n), l = n.min, s = n.max, !l || !s)
            return this;
          return !this.min && !this.max ? (this.min = l.clone(), this.max = s.clone()) : (this.min.x = Math.min(l.x, this.min.x), this.max.x = Math.max(s.x, this.max.x), this.min.y = Math.min(l.y, this.min.y), this.max.y = Math.max(s.y, this.max.y)), this;
        },
        // @method getCenter(round?: Boolean): Point
        // Returns the center point of the bounds.
        getCenter: function(n) {
          return lt(
            (this.min.x + this.max.x) / 2,
            (this.min.y + this.max.y) / 2,
            n
          );
        },
        // @method getBottomLeft(): Point
        // Returns the bottom-left point of the bounds.
        getBottomLeft: function() {
          return lt(this.min.x, this.max.y);
        },
        // @method getTopRight(): Point
        // Returns the top-right point of the bounds.
        getTopRight: function() {
          return lt(this.max.x, this.min.y);
        },
        // @method getTopLeft(): Point
        // Returns the top-left point of the bounds (i.e. [`this.min`](#bounds-min)).
        getTopLeft: function() {
          return this.min;
        },
        // @method getBottomRight(): Point
        // Returns the bottom-right point of the bounds (i.e. [`this.max`](#bounds-max)).
        getBottomRight: function() {
          return this.max;
        },
        // @method getSize(): Point
        // Returns the size of the given bounds
        getSize: function() {
          return this.max.subtract(this.min);
        },
        // @method contains(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle contains the given one.
        // @alternative
        // @method contains(point: Point): Boolean
        // Returns `true` if the rectangle contains the given point.
        contains: function(n) {
          var l, s;
          return typeof n[0] == "number" || n instanceof J ? n = lt(n) : n = Yt(n), n instanceof Lt ? (l = n.min, s = n.max) : l = s = n, l.x >= this.min.x && s.x <= this.max.x && l.y >= this.min.y && s.y <= this.max.y;
        },
        // @method intersects(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds
        // intersect if they have at least one point in common.
        intersects: function(n) {
          n = Yt(n);
          var l = this.min, s = this.max, c = n.min, h = n.max, v = h.x >= l.x && c.x <= s.x, b = h.y >= l.y && c.y <= s.y;
          return v && b;
        },
        // @method overlaps(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds
        // overlap if their intersection is an area.
        overlaps: function(n) {
          n = Yt(n);
          var l = this.min, s = this.max, c = n.min, h = n.max, v = h.x > l.x && c.x < s.x, b = h.y > l.y && c.y < s.y;
          return v && b;
        },
        // @method isValid(): Boolean
        // Returns `true` if the bounds are properly initialized.
        isValid: function() {
          return !!(this.min && this.max);
        },
        // @method pad(bufferRatio: Number): Bounds
        // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
        // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
        // Negative values will retract the bounds.
        pad: function(n) {
          var l = this.min, s = this.max, c = Math.abs(l.x - s.x) * n, h = Math.abs(l.y - s.y) * n;
          return Yt(
            lt(l.x - c, l.y - h),
            lt(s.x + c, s.y + h)
          );
        },
        // @method equals(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle is equivalent to the given bounds.
        equals: function(n) {
          return n ? (n = Yt(n), this.min.equals(n.getTopLeft()) && this.max.equals(n.getBottomRight())) : !1;
        }
      };
      function Yt(n, l) {
        return !n || n instanceof Lt ? n : new Lt(n, l);
      }
      function re(n, l) {
        if (n)
          for (var s = l ? [n, l] : n, c = 0, h = s.length; c < h; c++)
            this.extend(s[c]);
      }
      re.prototype = {
        // @method extend(latlng: LatLng): this
        // Extend the bounds to contain the given point
        // @alternative
        // @method extend(otherBounds: LatLngBounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var l = this._southWest, s = this._northEast, c, h;
          if (n instanceof H)
            c = n, h = n;
          else if (n instanceof re) {
            if (c = n._southWest, h = n._northEast, !c || !h)
              return this;
          } else
            return n ? this.extend($(n) || w(n)) : this;
          return !l && !s ? (this._southWest = new H(c.lat, c.lng), this._northEast = new H(h.lat, h.lng)) : (l.lat = Math.min(c.lat, l.lat), l.lng = Math.min(c.lng, l.lng), s.lat = Math.max(h.lat, s.lat), s.lng = Math.max(h.lng, s.lng)), this;
        },
        // @method pad(bufferRatio: Number): LatLngBounds
        // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
        // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
        // Negative values will retract the bounds.
        pad: function(n) {
          var l = this._southWest, s = this._northEast, c = Math.abs(l.lat - s.lat) * n, h = Math.abs(l.lng - s.lng) * n;
          return new re(
            new H(l.lat - c, l.lng - h),
            new H(s.lat + c, s.lng + h)
          );
        },
        // @method getCenter(): LatLng
        // Returns the center point of the bounds.
        getCenter: function() {
          return new H(
            (this._southWest.lat + this._northEast.lat) / 2,
            (this._southWest.lng + this._northEast.lng) / 2
          );
        },
        // @method getSouthWest(): LatLng
        // Returns the south-west point of the bounds.
        getSouthWest: function() {
          return this._southWest;
        },
        // @method getNorthEast(): LatLng
        // Returns the north-east point of the bounds.
        getNorthEast: function() {
          return this._northEast;
        },
        // @method getNorthWest(): LatLng
        // Returns the north-west point of the bounds.
        getNorthWest: function() {
          return new H(this.getNorth(), this.getWest());
        },
        // @method getSouthEast(): LatLng
        // Returns the south-east point of the bounds.
        getSouthEast: function() {
          return new H(this.getSouth(), this.getEast());
        },
        // @method getWest(): Number
        // Returns the west longitude of the bounds
        getWest: function() {
          return this._southWest.lng;
        },
        // @method getSouth(): Number
        // Returns the south latitude of the bounds
        getSouth: function() {
          return this._southWest.lat;
        },
        // @method getEast(): Number
        // Returns the east longitude of the bounds
        getEast: function() {
          return this._northEast.lng;
        },
        // @method getNorth(): Number
        // Returns the north latitude of the bounds
        getNorth: function() {
          return this._northEast.lat;
        },
        // @method contains(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle contains the given one.
        // @alternative
        // @method contains (latlng: LatLng): Boolean
        // Returns `true` if the rectangle contains the given point.
        contains: function(n) {
          typeof n[0] == "number" || n instanceof H || "lat" in n ? n = $(n) : n = w(n);
          var l = this._southWest, s = this._northEast, c, h;
          return n instanceof re ? (c = n.getSouthWest(), h = n.getNorthEast()) : c = h = n, c.lat >= l.lat && h.lat <= s.lat && c.lng >= l.lng && h.lng <= s.lng;
        },
        // @method intersects(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds intersect if they have at least one point in common.
        intersects: function(n) {
          n = w(n);
          var l = this._southWest, s = this._northEast, c = n.getSouthWest(), h = n.getNorthEast(), v = h.lat >= l.lat && c.lat <= s.lat, b = h.lng >= l.lng && c.lng <= s.lng;
          return v && b;
        },
        // @method overlaps(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds overlap if their intersection is an area.
        overlaps: function(n) {
          n = w(n);
          var l = this._southWest, s = this._northEast, c = n.getSouthWest(), h = n.getNorthEast(), v = h.lat > l.lat && c.lat < s.lat, b = h.lng > l.lng && c.lng < s.lng;
          return v && b;
        },
        // @method toBBoxString(): String
        // Returns a string with bounding box coordinates in a 'southwest_lng,southwest_lat,northeast_lng,northeast_lat' format. Useful for sending requests to web services that return geo data.
        toBBoxString: function() {
          return [this.getWest(), this.getSouth(), this.getEast(), this.getNorth()].join(",");
        },
        // @method equals(otherBounds: LatLngBounds, maxMargin?: Number): Boolean
        // Returns `true` if the rectangle is equivalent (within a small margin of error) to the given bounds. The margin of error can be overridden by setting `maxMargin` to a small number.
        equals: function(n, l) {
          return n ? (n = w(n), this._southWest.equals(n.getSouthWest(), l) && this._northEast.equals(n.getNorthEast(), l)) : !1;
        },
        // @method isValid(): Boolean
        // Returns `true` if the bounds are properly initialized.
        isValid: function() {
          return !!(this._southWest && this._northEast);
        }
      };
      function w(n, l) {
        return n instanceof re ? n : new re(n, l);
      }
      function H(n, l, s) {
        if (isNaN(n) || isNaN(l))
          throw new Error("Invalid LatLng object: (" + n + ", " + l + ")");
        this.lat = +n, this.lng = +l, s !== void 0 && (this.alt = +s);
      }
      H.prototype = {
        // @method equals(otherLatLng: LatLng, maxMargin?: Number): Boolean
        // Returns `true` if the given `LatLng` point is at the same position (within a small margin of error). The margin of error can be overridden by setting `maxMargin` to a small number.
        equals: function(n, l) {
          if (!n)
            return !1;
          n = $(n);
          var s = Math.max(
            Math.abs(this.lat - n.lat),
            Math.abs(this.lng - n.lng)
          );
          return s <= (l === void 0 ? 1e-9 : l);
        },
        // @method toString(): String
        // Returns a string representation of the point (for debugging purposes).
        toString: function(n) {
          return "LatLng(" + Z(this.lat, n) + ", " + Z(this.lng, n) + ")";
        },
        // @method distanceTo(otherLatLng: LatLng): Number
        // Returns the distance (in meters) to the given `LatLng` calculated using the [Spherical Law of Cosines](https://en.wikipedia.org/wiki/Spherical_law_of_cosines).
        distanceTo: function(n) {
          return Ot.distance(this, $(n));
        },
        // @method wrap(): LatLng
        // Returns a new `LatLng` object with the longitude wrapped so it's always between -180 and +180 degrees.
        wrap: function() {
          return Ot.wrapLatLng(this);
        },
        // @method toBounds(sizeInMeters: Number): LatLngBounds
        // Returns a new `LatLngBounds` object in which each boundary is `sizeInMeters/2` meters apart from the `LatLng`.
        toBounds: function(n) {
          var l = 180 * n / 40075017, s = l / Math.cos(Math.PI / 180 * this.lat);
          return w(
            [this.lat - l, this.lng - s],
            [this.lat + l, this.lng + s]
          );
        },
        clone: function() {
          return new H(this.lat, this.lng, this.alt);
        }
      };
      function $(n, l, s) {
        return n instanceof H ? n : st(n) && typeof n[0] != "object" ? n.length === 3 ? new H(n[0], n[1], n[2]) : n.length === 2 ? new H(n[0], n[1]) : null : n == null ? n : typeof n == "object" && "lat" in n ? new H(n.lat, "lng" in n ? n.lng : n.lon, n.alt) : l === void 0 ? null : new H(n, l, s);
      }
      var ut = {
        // @method latLngToPoint(latlng: LatLng, zoom: Number): Point
        // Projects geographical coordinates into pixel coordinates for a given zoom.
        latLngToPoint: function(n, l) {
          var s = this.projection.project(n), c = this.scale(l);
          return this.transformation._transform(s, c);
        },
        // @method pointToLatLng(point: Point, zoom: Number): LatLng
        // The inverse of `latLngToPoint`. Projects pixel coordinates on a given
        // zoom into geographical coordinates.
        pointToLatLng: function(n, l) {
          var s = this.scale(l), c = this.transformation.untransform(n, s);
          return this.projection.unproject(c);
        },
        // @method project(latlng: LatLng): Point
        // Projects geographical coordinates into coordinates in units accepted for
        // this CRS (e.g. meters for EPSG:3857, for passing it to WMS services).
        project: function(n) {
          return this.projection.project(n);
        },
        // @method unproject(point: Point): LatLng
        // Given a projected coordinate returns the corresponding LatLng.
        // The inverse of `project`.
        unproject: function(n) {
          return this.projection.unproject(n);
        },
        // @method scale(zoom: Number): Number
        // Returns the scale used when transforming projected coordinates into
        // pixel coordinates for a particular zoom. For example, it returns
        // `256 * 2^zoom` for Mercator-based CRS.
        scale: function(n) {
          return 256 * Math.pow(2, n);
        },
        // @method zoom(scale: Number): Number
        // Inverse of `scale()`, returns the zoom level corresponding to a scale
        // factor of `scale`.
        zoom: function(n) {
          return Math.log(n / 256) / Math.LN2;
        },
        // @method getProjectedBounds(zoom: Number): Bounds
        // Returns the projection's bounds scaled and transformed for the provided `zoom`.
        getProjectedBounds: function(n) {
          if (this.infinite)
            return null;
          var l = this.projection.bounds, s = this.scale(n), c = this.transformation.transform(l.min, s), h = this.transformation.transform(l.max, s);
          return new Lt(c, h);
        },
        // @method distance(latlng1: LatLng, latlng2: LatLng): Number
        // Returns the distance between two geographical coordinates.
        // @property code: String
        // Standard code name of the CRS passed into WMS services (e.g. `'EPSG:3857'`)
        //
        // @property wrapLng: Number[]
        // An array of two numbers defining whether the longitude (horizontal) coordinate
        // axis wraps around a given range and how. Defaults to `[-180, 180]` in most
        // geographical CRSs. If `undefined`, the longitude axis does not wrap around.
        //
        // @property wrapLat: Number[]
        // Like `wrapLng`, but for the latitude (vertical) axis.
        // wrapLng: [min, max],
        // wrapLat: [min, max],
        // @property infinite: Boolean
        // If true, the coordinate space will be unbounded (infinite in both axes)
        infinite: !1,
        // @method wrapLatLng(latlng: LatLng): LatLng
        // Returns a `LatLng` where lat and lng has been wrapped according to the
        // CRS's `wrapLat` and `wrapLng` properties, if they are outside the CRS's bounds.
        wrapLatLng: function(n) {
          var l = this.wrapLng ? U(n.lng, this.wrapLng, !0) : n.lng, s = this.wrapLat ? U(n.lat, this.wrapLat, !0) : n.lat, c = n.alt;
          return new H(s, l, c);
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring
        // that its center is within the CRS's bounds.
        // Only accepts actual `L.LatLngBounds` instances, not arrays.
        wrapLatLngBounds: function(n) {
          var l = n.getCenter(), s = this.wrapLatLng(l), c = l.lat - s.lat, h = l.lng - s.lng;
          if (c === 0 && h === 0)
            return n;
          var v = n.getSouthWest(), b = n.getNorthEast(), C = new H(v.lat - c, v.lng - h), B = new H(b.lat - c, b.lng - h);
          return new re(C, B);
        }
      }, Ot = _({}, ut, {
        wrapLng: [-180, 180],
        // Mean Earth Radius, as recommended for use by
        // the International Union of Geodesy and Geophysics,
        // see https://rosettacode.org/wiki/Haversine_formula
        R: 6371e3,
        // distance between two geographical points using spherical law of cosines approximation
        distance: function(n, l) {
          var s = Math.PI / 180, c = n.lat * s, h = l.lat * s, v = Math.sin((l.lat - n.lat) * s / 2), b = Math.sin((l.lng - n.lng) * s / 2), C = v * v + Math.cos(c) * Math.cos(h) * b * b, B = 2 * Math.atan2(Math.sqrt(C), Math.sqrt(1 - C));
          return this.R * B;
        }
      }), Ut = 6378137, kt = {
        R: Ut,
        MAX_LATITUDE: 85.0511287798,
        project: function(n) {
          var l = Math.PI / 180, s = this.MAX_LATITUDE, c = Math.max(Math.min(s, n.lat), -s), h = Math.sin(c * l);
          return new J(
            this.R * n.lng * l,
            this.R * Math.log((1 + h) / (1 - h)) / 2
          );
        },
        unproject: function(n) {
          var l = 180 / Math.PI;
          return new H(
            (2 * Math.atan(Math.exp(n.y / this.R)) - Math.PI / 2) * l,
            n.x * l / this.R
          );
        },
        bounds: (function() {
          var n = Ut * Math.PI;
          return new Lt([-n, -n], [n, n]);
        })()
      };
      function ft(n, l, s, c) {
        if (st(n)) {
          this._a = n[0], this._b = n[1], this._c = n[2], this._d = n[3];
          return;
        }
        this._a = n, this._b = l, this._c = s, this._d = c;
      }
      ft.prototype = {
        // @method transform(point: Point, scale?: Number): Point
        // Returns a transformed point, optionally multiplied by the given scale.
        // Only accepts actual `L.Point` instances, not arrays.
        transform: function(n, l) {
          return this._transform(n.clone(), l);
        },
        // destructive transform (faster)
        _transform: function(n, l) {
          return l = l || 1, n.x = l * (this._a * n.x + this._b), n.y = l * (this._c * n.y + this._d), n;
        },
        // @method untransform(point: Point, scale?: Number): Point
        // Returns the reverse transformation of the given point, optionally divided
        // by the given scale. Only accepts actual `L.Point` instances, not arrays.
        untransform: function(n, l) {
          return l = l || 1, new J(
            (n.x / l - this._b) / this._a,
            (n.y / l - this._d) / this._c
          );
        }
      };
      function St(n, l, s, c) {
        return new ft(n, l, s, c);
      }
      var en = _({}, Ot, {
        code: "EPSG:3857",
        projection: kt,
        transformation: (function() {
          var n = 0.5 / (Math.PI * kt.R);
          return St(n, 0.5, -n, 0.5);
        })()
      }), Wi = _({}, en, {
        code: "EPSG:900913"
      });
      function Rn(n) {
        return document.createElementNS("http://www.w3.org/2000/svg", n);
      }
      function X(n, l) {
        var s = "", c, h, v, b, C, B;
        for (c = 0, v = n.length; c < v; c++) {
          for (C = n[c], h = 0, b = C.length; h < b; h++)
            B = C[h], s += (h ? "L" : "M") + B.x + " " + B.y;
          s += l ? gt.svg ? "z" : "x" : "";
        }
        return s || "M0 0";
      }
      var it = document.documentElement.style, dt = "ActiveXObject" in window, ce = dt && !document.addEventListener, nn = "msLaunchUri" in navigator && !("documentMode" in document), Re = jn("webkit"), Ci = jn("android"), Fa = jn("android 2") || jn("android 3"), $i = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), Fo = Ci && jn("Google") && $i < 537 && !("AudioNode" in window), ta = !!window.opera, Zl = !nn && jn("chrome"), Wo = jn("gecko") && !Re && !ta && !dt, ri = !Zl && jn("safari"), Pl = jn("phantom"), ql = "OTransition" in it, bc = navigator.platform.indexOf("Win") === 0, $o = dt && "transition" in it, Wa = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !Fa, Yl = "MozPerspective" in it, tr = !window.L_DISABLE_3D && ($o || Wa || Yl) && !ql && !Pl, $a = typeof orientation < "u" || jn("mobile"), xc = $a && Re, an = $a && Wa, zs = !window.PointerEvent && window.MSPointerEvent, er = !!(window.PointerEvent || zs), nr = "ontouchstart" in window || !!window.TouchEvent, Gl = !window.L_NO_TOUCH && (nr || er), Sc = $a && ta, Es = $a && Wo, Tc = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1, wc = (function() {
        var n = !1;
        try {
          var l = Object.defineProperty({}, "passive", {
            get: function() {
              n = !0;
            }
          });
          window.addEventListener("testPassiveEventSupport", T, l), window.removeEventListener("testPassiveEventSupport", T, l);
        } catch {
        }
        return n;
      })(), tl = (function() {
        return !!document.createElement("canvas").getContext;
      })(), Pe = !!(document.createElementNS && Rn("svg").createSVGRect), si = !!Pe && (function() {
        var n = document.createElement("div");
        return n.innerHTML = "<svg/>", (n.firstChild && n.firstChild.namespaceURI) === "http://www.w3.org/2000/svg";
      })(), ln = !Pe && (function() {
        try {
          var n = document.createElement("div");
          n.innerHTML = '<v:shape adj="1"/>';
          var l = n.firstChild;
          return l.style.behavior = "url(#default#VML)", l && typeof l.adj == "object";
        } catch {
          return !1;
        }
      })(), zc = navigator.platform.indexOf("Mac") === 0, Ec = navigator.platform.indexOf("Linux") === 0;
      function jn(n) {
        return navigator.userAgent.toLowerCase().indexOf(n) >= 0;
      }
      var gt = {
        ie: dt,
        ielt9: ce,
        edge: nn,
        webkit: Re,
        android: Ci,
        android23: Fa,
        androidStock: Fo,
        opera: ta,
        chrome: Zl,
        gecko: Wo,
        safari: ri,
        phantom: Pl,
        opera12: ql,
        win: bc,
        ie3d: $o,
        webkit3d: Wa,
        gecko3d: Yl,
        any3d: tr,
        mobile: $a,
        mobileWebkit: xc,
        mobileWebkit3d: an,
        msPointer: zs,
        pointer: er,
        touch: Gl,
        touchNative: nr,
        mobileOpera: Sc,
        mobileGecko: Es,
        retina: Tc,
        passiveEvents: wc,
        canvas: tl,
        svg: Pe,
        vml: ln,
        inlineSvg: si,
        mac: zc,
        linux: Ec
      }, el = gt.msPointer ? "MSPointerDown" : "pointerdown", nl = gt.msPointer ? "MSPointerMove" : "pointermove", ui = gt.msPointer ? "MSPointerUp" : "pointerup", il = gt.msPointer ? "MSPointerCancel" : "pointercancel", Ni = {
        touchstart: el,
        touchmove: nl,
        touchend: ui,
        touchcancel: il
      }, ir = {
        touchstart: rr,
        touchmove: na,
        touchend: na,
        touchcancel: na
      }, ea = {}, ar = !1;
      function lr(n, l, s) {
        return l === "touchstart" && Os(), ir[l] ? (s = ir[l].bind(this, s), n.addEventListener(Ni[l], s, !1), s) : (console.warn("wrong event specified:", l), T);
      }
      function al(n, l, s) {
        if (!Ni[l]) {
          console.warn("wrong event specified:", l);
          return;
        }
        n.removeEventListener(Ni[l], s, !1);
      }
      function Ac(n) {
        ea[n.pointerId] = n;
      }
      function As(n) {
        ea[n.pointerId] && (ea[n.pointerId] = n);
      }
      function or(n) {
        delete ea[n.pointerId];
      }
      function Os() {
        ar || (document.addEventListener(el, Ac, !0), document.addEventListener(nl, As, !0), document.addEventListener(ui, or, !0), document.addEventListener(il, or, !0), ar = !0);
      }
      function na(n, l) {
        if (l.pointerType !== (l.MSPOINTER_TYPE_MOUSE || "mouse")) {
          l.touches = [];
          for (var s in ea)
            l.touches.push(ea[s]);
          l.changedTouches = [l], n(l);
        }
      }
      function rr(n, l) {
        l.MSPOINTER_TYPE_TOUCH && l.pointerType === l.MSPOINTER_TYPE_TOUCH && Ee(l), na(n, l);
      }
      function Ms(n) {
        var l = {}, s, c;
        for (c in n)
          s = n[c], l[c] = s && s.bind ? s.bind(n) : s;
        return n = l, l.type = "dblclick", l.detail = 2, l.isTrusted = !1, l._simulated = !0, l;
      }
      var Cs = 200;
      function Kn(n, l) {
        n.addEventListener("dblclick", l);
        var s = 0, c;
        function h(v) {
          if (v.detail !== 1) {
            c = v.detail;
            return;
          }
          if (!(v.pointerType === "mouse" || v.sourceCapabilities && !v.sourceCapabilities.firesTouchEvents)) {
            var b = Ds(v);
            if (!(b.some(function(B) {
              return B instanceof HTMLLabelElement && B.attributes.for;
            }) && !b.some(function(B) {
              return B instanceof HTMLInputElement || B instanceof HTMLSelectElement;
            }))) {
              var C = Date.now();
              C - s <= Cs ? (c++, c === 2 && l(Ms(v))) : c = 1, s = C;
            }
          }
        }
        return n.addEventListener("click", h), {
          dblclick: l,
          simDblclick: h
        };
      }
      function Ne(n, l) {
        n.removeEventListener("dblclick", l.dblclick), n.removeEventListener("click", l.simDblclick);
      }
      var je = Un(
        ["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]
      ), Bn = Un(
        ["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]
      ), sr = Bn === "webkitTransition" || Bn === "OTransition" ? Bn + "End" : "transitionend";
      function Ns(n) {
        return typeof n == "string" ? document.getElementById(n) : n;
      }
      function ll(n, l) {
        var s = n.style[l] || n.currentStyle && n.currentStyle[l];
        if ((!s || s === "auto") && document.defaultView) {
          var c = document.defaultView.getComputedStyle(n, null);
          s = c ? c[l] : null;
        }
        return s === "auto" ? null : s;
      }
      function Qt(n, l, s) {
        var c = document.createElement(n);
        return c.className = l || "", s && s.appendChild(c), c;
      }
      function ee(n) {
        var l = n.parentNode;
        l && l.removeChild(n);
      }
      function Li(n) {
        for (; n.firstChild; )
          n.removeChild(n.firstChild);
      }
      function Jn(n) {
        var l = n.parentNode;
        l && l.lastChild !== n && l.appendChild(n);
      }
      function dn(n) {
        var l = n.parentNode;
        l && l.firstChild !== n && l.insertBefore(n, l.firstChild);
      }
      function ci(n, l) {
        if (n.classList !== void 0)
          return n.classList.contains(l);
        var s = ol(n);
        return s.length > 0 && new RegExp("(^|\\s)" + l + "(\\s|$)").test(s);
      }
      function Mt(n, l) {
        if (n.classList !== void 0)
          for (var s = xt(l), c = 0, h = s.length; c < h; c++)
            n.classList.add(s[c]);
        else if (!ci(n, l)) {
          var v = ol(n);
          be(n, (v ? v + " " : "") + l);
        }
      }
      function se(n, l) {
        n.classList !== void 0 ? n.classList.remove(l) : be(n, tt((" " + ol(n) + " ").replace(" " + l + " ", " ")));
      }
      function be(n, l) {
        n.className.baseVal === void 0 ? n.className = l : n.className.baseVal = l;
      }
      function ol(n) {
        return n.correspondingElement && (n = n.correspondingElement), n.className.baseVal === void 0 ? n.className : n.className.baseVal;
      }
      function on(n, l) {
        "opacity" in n.style ? n.style.opacity = l : "filter" in n.style && Ls(n, l);
      }
      function Ls(n, l) {
        var s = !1, c = "DXImageTransform.Microsoft.Alpha";
        try {
          s = n.filters.item(c);
        } catch {
          if (l === 1)
            return;
        }
        l = Math.round(l * 100), s ? (s.Enabled = l !== 100, s.Opacity = l) : n.style.filter += " progid:" + c + "(opacity=" + l + ")";
      }
      function Un(n) {
        for (var l = document.documentElement.style, s = 0; s < n.length; s++)
          if (n[s] in l)
            return n[s];
        return !1;
      }
      function mn(n, l, s) {
        var c = l || new J(0, 0);
        n.style[je] = (gt.ie3d ? "translate(" + c.x + "px," + c.y + "px)" : "translate3d(" + c.x + "px," + c.y + "px,0)") + (s ? " scale(" + s + ")" : "");
      }
      function xe(n, l) {
        n._leaflet_pos = l, gt.any3d ? mn(n, l) : (n.style.left = l.x + "px", n.style.top = l.y + "px");
      }
      function fi(n) {
        return n._leaflet_pos || new J(0, 0);
      }
      var ia, rl, Gt;
      if ("onselectstart" in document)
        ia = function() {
          Tt(window, "selectstart", Ee);
        }, rl = function() {
          ne(window, "selectstart", Ee);
        };
      else {
        var aa = Un(
          ["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]
        );
        ia = function() {
          if (aa) {
            var n = document.documentElement.style;
            Gt = n[aa], n[aa] = "none";
          }
        }, rl = function() {
          aa && (document.documentElement.style[aa] = Gt, Gt = void 0);
        };
      }
      function la() {
        Tt(window, "dragstart", Ee);
      }
      function oa() {
        ne(window, "dragstart", Ee);
      }
      var pn, qe;
      function Vl(n) {
        for (; n.tabIndex === -1; )
          n = n.parentNode;
        n.style && (Xl(), pn = n, qe = n.style.outlineStyle, n.style.outlineStyle = "none", Tt(window, "keydown", Xl));
      }
      function Xl() {
        pn && (pn.style.outlineStyle = qe, pn = void 0, qe = void 0, ne(window, "keydown", Xl));
      }
      function Ql(n) {
        do
          n = n.parentNode;
        while ((!n.offsetWidth || !n.offsetHeight) && n !== document.body);
        return n;
      }
      function Il(n) {
        var l = n.getBoundingClientRect();
        return {
          x: l.width / n.offsetWidth || 1,
          y: l.height / n.offsetHeight || 1,
          boundingClientRect: l
        };
      }
      var Oc = {
        __proto__: null,
        TRANSFORM: je,
        TRANSITION: Bn,
        TRANSITION_END: sr,
        get: Ns,
        getStyle: ll,
        create: Qt,
        remove: ee,
        empty: Li,
        toFront: Jn,
        toBack: dn,
        hasClass: ci,
        addClass: Mt,
        removeClass: se,
        setClass: be,
        getClass: ol,
        setOpacity: on,
        testProp: Un,
        setTransform: mn,
        setPosition: xe,
        getPosition: fi,
        get disableTextSelection() {
          return ia;
        },
        get enableTextSelection() {
          return rl;
        },
        disableImageDrag: la,
        enableImageDrag: oa,
        preventOutline: Vl,
        restoreOutline: Xl,
        getSizedParentNode: Ql,
        getScale: Il
      };
      function Tt(n, l, s, c) {
        if (l && typeof l == "object")
          for (var h in l)
            Jl(n, h, l[h], s);
        else {
          l = xt(l);
          for (var v = 0, b = l.length; v < b; v++)
            Jl(n, l[v], s, c);
        }
        return this;
      }
      var gn = "_leaflet_events";
      function ne(n, l, s, c) {
        if (arguments.length === 1)
          Kl(n), delete n[gn];
        else if (l && typeof l == "object")
          for (var h in l)
            Fl(n, h, l[h], s);
        else if (l = xt(l), arguments.length === 2)
          Kl(n, function(C) {
            return zt(l, C) !== -1;
          });
        else
          for (var v = 0, b = l.length; v < b; v++)
            Fl(n, l[v], s, c);
        return this;
      }
      function Kl(n, l) {
        for (var s in n[gn]) {
          var c = s.split(/\d/)[0];
          (!l || l(c)) && Fl(n, c, null, null, s);
        }
      }
      var hi = {
        mouseenter: "mouseover",
        mouseleave: "mouseout",
        wheel: !("onwheel" in window) && "mousewheel"
      };
      function Jl(n, l, s, c) {
        var h = l + k(s) + (c ? "_" + k(c) : "");
        if (n[gn] && n[gn][h])
          return this;
        var v = function(C) {
          return s.call(c || n, C || window.event);
        }, b = v;
        !gt.touchNative && gt.pointer && l.indexOf("touch") === 0 ? v = lr(n, l, v) : gt.touch && l === "dblclick" ? v = Kn(n, v) : "addEventListener" in n ? l === "touchstart" || l === "touchmove" || l === "wheel" || l === "mousewheel" ? n.addEventListener(hi[l] || l, v, gt.passiveEvents ? { passive: !1 } : !1) : l === "mouseenter" || l === "mouseleave" ? (v = function(C) {
          C = C || window.event, sl(n, C) && b(C);
        }, n.addEventListener(hi[l], v, !1)) : n.addEventListener(l, b, !1) : n.attachEvent("on" + l, v), n[gn] = n[gn] || {}, n[gn][h] = v;
      }
      function Fl(n, l, s, c, h) {
        h = h || l + k(s) + (c ? "_" + k(c) : "");
        var v = n[gn] && n[gn][h];
        if (!v)
          return this;
        !gt.touchNative && gt.pointer && l.indexOf("touch") === 0 ? al(n, l, v) : gt.touch && l === "dblclick" ? Ne(n, v) : "removeEventListener" in n ? n.removeEventListener(hi[l] || l, v, !1) : n.detachEvent("on" + l, v), n[gn][h] = null;
      }
      function vn(n) {
        return n.stopPropagation ? n.stopPropagation() : n.originalEvent ? n.originalEvent._stopped = !0 : n.cancelBubble = !0, this;
      }
      function ur(n) {
        return Jl(n, "wheel", vn), this;
      }
      function ra(n) {
        return Tt(n, "mousedown touchstart dblclick contextmenu", vn), n._leaflet_disable_click = !0, this;
      }
      function Ee(n) {
        return n.preventDefault ? n.preventDefault() : n.returnValue = !1, this;
      }
      function Fn(n) {
        return Ee(n), vn(n), this;
      }
      function Ds(n) {
        if (n.composedPath)
          return n.composedPath();
        for (var l = [], s = n.target; s; )
          l.push(s), s = s.parentNode;
        return l;
      }
      function Rs(n, l) {
        if (!l)
          return new J(n.clientX, n.clientY);
        var s = Il(l), c = s.boundingClientRect;
        return new J(
          // offset.left/top values are in page scale (like clientX/Y),
          // whereas clientLeft/Top (border width) values are the original values (before CSS scale applies).
          (n.clientX - c.left) / s.x - l.clientLeft,
          (n.clientY - c.top) / s.y - l.clientTop
        );
      }
      var Wl = gt.linux && gt.chrome ? window.devicePixelRatio : gt.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
      function zn(n) {
        return gt.edge ? n.wheelDeltaY / 2 : (
          // Don't trust window-geometry-based delta
          n.deltaY && n.deltaMode === 0 ? -n.deltaY / Wl : (
            // Pixels
            n.deltaY && n.deltaMode === 1 ? -n.deltaY * 20 : (
              // Lines
              n.deltaY && n.deltaMode === 2 ? -n.deltaY * 60 : (
                // Pages
                n.deltaX || n.deltaZ ? 0 : (
                  // Skip horizontal/depth wheel events
                  n.wheelDelta ? (n.wheelDeltaY || n.wheelDelta) / 2 : (
                    // Legacy IE pixels
                    n.detail && Math.abs(n.detail) < 32765 ? -n.detail * 20 : (
                      // Legacy Moz lines
                      n.detail ? n.detail / -32765 * 60 : (
                        // Legacy Moz pages
                        0
                      )
                    )
                  )
                )
              )
            )
          )
        );
      }
      function sl(n, l) {
        var s = l.relatedTarget;
        if (!s)
          return !0;
        try {
          for (; s && s !== n; )
            s = s.parentNode;
        } catch {
          return !1;
        }
        return s !== n;
      }
      var cr = {
        __proto__: null,
        on: Tt,
        off: ne,
        stopPropagation: vn,
        disableScrollPropagation: ur,
        disableClickPropagation: ra,
        preventDefault: Ee,
        stop: Fn,
        getPropagationPath: Ds,
        getMousePosition: Rs,
        getWheelDelta: zn,
        isExternalTarget: sl,
        addListener: Tt,
        removeListener: ne
      }, Di = pt.extend({
        // @method run(el: HTMLElement, newPos: Point, duration?: Number, easeLinearity?: Number)
        // Run an animation of a given element to a new position, optionally setting
        // duration in seconds (`0.25` by default) and easing linearity factor (3rd
        // argument of the [cubic bezier curve](https://cubic-bezier.com/#0,0,.5,1),
        // `0.5` by default).
        run: function(n, l, s, c) {
          this.stop(), this._el = n, this._inProgress = !0, this._duration = s || 0.25, this._easeOutPower = 1 / Math.max(c || 0.5, 0.2), this._startPos = fi(n), this._offset = l.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
        },
        // @method stop()
        // Stops the animation (if currently running).
        stop: function() {
          this._inProgress && (this._step(!0), this._complete());
        },
        _animate: function() {
          this._animId = yt(this._animate, this), this._step();
        },
        _step: function(n) {
          var l = +/* @__PURE__ */ new Date() - this._startTime, s = this._duration * 1e3;
          l < s ? this._runFrame(this._easeOut(l / s), n) : (this._runFrame(1), this._complete());
        },
        _runFrame: function(n, l) {
          var s = this._startPos.add(this._offset.multiplyBy(n));
          l && s._round(), xe(this._el, s), this.fire("step");
        },
        _complete: function() {
          Dt(this._animId), this._inProgress = !1, this.fire("end");
        },
        _easeOut: function(n) {
          return 1 - Math.pow(1 - n, this._easeOutPower);
        }
      }), Bt = pt.extend({
        options: {
          // @section Map State Options
          // @option crs: CRS = L.CRS.EPSG3857
          // The [Coordinate Reference System](#crs) to use. Don't change this if you're not
          // sure what it means.
          crs: en,
          // @option center: LatLng = undefined
          // Initial geographic center of the map
          center: void 0,
          // @option zoom: Number = undefined
          // Initial map zoom level
          zoom: void 0,
          // @option minZoom: Number = *
          // Minimum zoom level of the map.
          // If not specified and at least one `GridLayer` or `TileLayer` is in the map,
          // the lowest of their `minZoom` options will be used instead.
          minZoom: void 0,
          // @option maxZoom: Number = *
          // Maximum zoom level of the map.
          // If not specified and at least one `GridLayer` or `TileLayer` is in the map,
          // the highest of their `maxZoom` options will be used instead.
          maxZoom: void 0,
          // @option layers: Layer[] = []
          // Array of layers that will be added to the map initially
          layers: [],
          // @option maxBounds: LatLngBounds = null
          // When this option is set, the map restricts the view to the given
          // geographical bounds, bouncing the user back if the user tries to pan
          // outside the view. To set the restriction dynamically, use
          // [`setMaxBounds`](#map-setmaxbounds) method.
          maxBounds: void 0,
          // @option renderer: Renderer = *
          // The default method for drawing vector layers on the map. `L.SVG`
          // or `L.Canvas` by default depending on browser support.
          renderer: void 0,
          // @section Animation Options
          // @option zoomAnimation: Boolean = true
          // Whether the map zoom animation is enabled. By default it's enabled
          // in all browsers that support CSS3 Transitions except Android.
          zoomAnimation: !0,
          // @option zoomAnimationThreshold: Number = 4
          // Won't animate zoom if the zoom difference exceeds this value.
          zoomAnimationThreshold: 4,
          // @option fadeAnimation: Boolean = true
          // Whether the tile fade animation is enabled. By default it's enabled
          // in all browsers that support CSS3 Transitions except Android.
          fadeAnimation: !0,
          // @option markerZoomAnimation: Boolean = true
          // Whether markers animate their zoom with the zoom animation, if disabled
          // they will disappear for the length of the animation. By default it's
          // enabled in all browsers that support CSS3 Transitions except Android.
          markerZoomAnimation: !0,
          // @option transform3DLimit: Number = 2^23
          // Defines the maximum size of a CSS translation transform. The default
          // value should not be changed unless a web browser positions layers in
          // the wrong place after doing a large `panBy`.
          transform3DLimit: 8388608,
          // Precision limit of a 32-bit float
          // @section Interaction Options
          // @option zoomSnap: Number = 1
          // Forces the map's zoom level to always be a multiple of this, particularly
          // right after a [`fitBounds()`](#map-fitbounds) or a pinch-zoom.
          // By default, the zoom level snaps to the nearest integer; lower values
          // (e.g. `0.5` or `0.1`) allow for greater granularity. A value of `0`
          // means the zoom level will not be snapped after `fitBounds` or a pinch-zoom.
          zoomSnap: 1,
          // @option zoomDelta: Number = 1
          // Controls how much the map's zoom level will change after a
          // [`zoomIn()`](#map-zoomin), [`zoomOut()`](#map-zoomout), pressing `+`
          // or `-` on the keyboard, or using the [zoom controls](#control-zoom).
          // Values smaller than `1` (e.g. `0.5`) allow for greater granularity.
          zoomDelta: 1,
          // @option trackResize: Boolean = true
          // Whether the map automatically handles browser window resize to update itself.
          trackResize: !0
        },
        initialize: function(n, l) {
          l = V(this, l), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(n), this._initLayout(), this._onResize = E(this._onResize, this), this._initEvents(), l.maxBounds && this.setMaxBounds(l.maxBounds), l.zoom !== void 0 && (this._zoom = this._limitZoom(l.zoom)), l.center && l.zoom !== void 0 && this.setView($(l.center), l.zoom, { reset: !0 }), this.callInitHooks(), this._zoomAnimated = Bn && gt.any3d && !gt.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), Tt(this._proxy, sr, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
        },
        // @section Methods for modifying map state
        // @method setView(center: LatLng, zoom: Number, options?: Zoom/pan options): this
        // Sets the view of the map (geographical center and zoom) with the given
        // animation options.
        setView: function(n, l, s) {
          if (l = l === void 0 ? this._zoom : this._limitZoom(l), n = this._limitCenter($(n), l, this.options.maxBounds), s = s || {}, this._stop(), this._loaded && !s.reset && s !== !0) {
            s.animate !== void 0 && (s.zoom = _({ animate: s.animate }, s.zoom), s.pan = _({ animate: s.animate, duration: s.duration }, s.pan));
            var c = this._zoom !== l ? this._tryAnimatedZoom && this._tryAnimatedZoom(n, l, s.zoom) : this._tryAnimatedPan(n, s.pan);
            if (c)
              return clearTimeout(this._sizeTimer), this;
          }
          return this._resetView(n, l, s.pan && s.pan.noMoveStart), this;
        },
        // @method setZoom(zoom: Number, options?: Zoom/pan options): this
        // Sets the zoom of the map.
        setZoom: function(n, l) {
          return this._loaded ? this.setView(this.getCenter(), n, { zoom: l }) : (this._zoom = n, this);
        },
        // @method zoomIn(delta?: Number, options?: Zoom options): this
        // Increases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
        zoomIn: function(n, l) {
          return n = n || (gt.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom + n, l);
        },
        // @method zoomOut(delta?: Number, options?: Zoom options): this
        // Decreases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
        zoomOut: function(n, l) {
          return n = n || (gt.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom - n, l);
        },
        // @method setZoomAround(latlng: LatLng, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified geographical point on the map
        // stationary (e.g. used internally for scroll zoom and double-click zoom).
        // @alternative
        // @method setZoomAround(offset: Point, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified pixel on the map (relative to the top-left corner) stationary.
        setZoomAround: function(n, l, s) {
          var c = this.getZoomScale(l), h = this.getSize().divideBy(2), v = n instanceof J ? n : this.latLngToContainerPoint(n), b = v.subtract(h).multiplyBy(1 - 1 / c), C = this.containerPointToLatLng(h.add(b));
          return this.setView(C, l, { zoom: s });
        },
        _getBoundsCenterZoom: function(n, l) {
          l = l || {}, n = n.getBounds ? n.getBounds() : w(n);
          var s = lt(l.paddingTopLeft || l.padding || [0, 0]), c = lt(l.paddingBottomRight || l.padding || [0, 0]), h = this.getBoundsZoom(n, !1, s.add(c));
          if (h = typeof l.maxZoom == "number" ? Math.min(l.maxZoom, h) : h, h === 1 / 0)
            return {
              center: n.getCenter(),
              zoom: h
            };
          var v = c.subtract(s).divideBy(2), b = this.project(n.getSouthWest(), h), C = this.project(n.getNorthEast(), h), B = this.unproject(b.add(C).divideBy(2).add(v), h);
          return {
            center: B,
            zoom: h
          };
        },
        // @method fitBounds(bounds: LatLngBounds, options?: fitBounds options): this
        // Sets a map view that contains the given geographical bounds with the
        // maximum zoom level possible.
        fitBounds: function(n, l) {
          if (n = w(n), !n.isValid())
            throw new Error("Bounds are not valid.");
          var s = this._getBoundsCenterZoom(n, l);
          return this.setView(s.center, s.zoom, l);
        },
        // @method fitWorld(options?: fitBounds options): this
        // Sets a map view that mostly contains the whole world with the maximum
        // zoom level possible.
        fitWorld: function(n) {
          return this.fitBounds([[-90, -180], [90, 180]], n);
        },
        // @method panTo(latlng: LatLng, options?: Pan options): this
        // Pans the map to a given center.
        panTo: function(n, l) {
          return this.setView(n, this._zoom, { pan: l });
        },
        // @method panBy(offset: Point, options?: Pan options): this
        // Pans the map by a given number of pixels (animated).
        panBy: function(n, l) {
          if (n = lt(n).round(), l = l || {}, !n.x && !n.y)
            return this.fire("moveend");
          if (l.animate !== !0 && !this.getSize().contains(n))
            return this._resetView(this.unproject(this.project(this.getCenter()).add(n)), this.getZoom()), this;
          if (this._panAnim || (this._panAnim = new Di(), this._panAnim.on({
            step: this._onPanTransitionStep,
            end: this._onPanTransitionEnd
          }, this)), l.noMoveStart || this.fire("movestart"), l.animate !== !1) {
            Mt(this._mapPane, "leaflet-pan-anim");
            var s = this._getMapPanePos().subtract(n).round();
            this._panAnim.run(this._mapPane, s, l.duration || 0.25, l.easeLinearity);
          } else
            this._rawPanBy(n), this.fire("move").fire("moveend");
          return this;
        },
        // @method flyTo(latlng: LatLng, zoom?: Number, options?: Zoom/pan options): this
        // Sets the view of the map (geographical center and zoom) performing a smooth
        // pan-zoom animation.
        flyTo: function(n, l, s) {
          if (s = s || {}, s.animate === !1 || !gt.any3d)
            return this.setView(n, l, s);
          this._stop();
          var c = this.project(this.getCenter()), h = this.project(n), v = this.getSize(), b = this._zoom;
          n = $(n), l = l === void 0 ? b : l;
          var C = Math.max(v.x, v.y), B = C * this.getZoomScale(b, l), I = h.distanceTo(c) || 1, rt = 1.42, wt = rt * rt;
          function Ct(_e) {
            var ba = _e ? -1 : 1, $s = _e ? B : C, bn = B * B - C * C + ba * wt * wt * I * I, xa = 2 * $s * wt * I, pi = bn / xa, vl = Math.sqrt(pi * pi + 1) - pi, _l = vl < 1e-9 ? -18 : Math.log(vl);
            return _l;
          }
          function Ue(_e) {
            return (Math.exp(_e) - Math.exp(-_e)) / 2;
          }
          function ve(_e) {
            return (Math.exp(_e) + Math.exp(-_e)) / 2;
          }
          function Le(_e) {
            return Ue(_e) / ve(_e);
          }
          var We = Ct(0);
          function we(_e) {
            return C * (ve(We) / ve(We + rt * _e));
          }
          function Rr(_e) {
            return C * (ve(We) * Le(We + rt * _e) - Ue(We)) / wt;
          }
          function ei(_e) {
            return 1 - Math.pow(1 - _e, 1.5);
          }
          var Ws = Date.now(), gl = (Ct(1) - We) / rt, Hi = s.duration ? 1e3 * s.duration : 1e3 * gl * 0.8;
          function go() {
            var _e = (Date.now() - Ws) / Hi, ba = ei(_e) * gl;
            _e <= 1 ? (this._flyToFrame = yt(go, this), this._move(
              this.unproject(c.add(h.subtract(c).multiplyBy(Rr(ba) / I)), b),
              this.getScaleZoom(C / we(ba), b),
              { flyTo: !0 }
            )) : this._move(n, l)._moveEnd(!0);
          }
          return this._moveStart(!0, s.noMoveStart), go.call(this), this;
        },
        // @method flyToBounds(bounds: LatLngBounds, options?: fitBounds options): this
        // Sets the view of the map with a smooth animation like [`flyTo`](#map-flyto),
        // but takes a bounds parameter like [`fitBounds`](#map-fitbounds).
        flyToBounds: function(n, l) {
          var s = this._getBoundsCenterZoom(n, l);
          return this.flyTo(s.center, s.zoom, l);
        },
        // @method setMaxBounds(bounds: LatLngBounds): this
        // Restricts the map view to the given bounds (see the [maxBounds](#map-maxbounds) option).
        setMaxBounds: function(n) {
          return n = w(n), this.listens("moveend", this._panInsideMaxBounds) && this.off("moveend", this._panInsideMaxBounds), n.isValid() ? (this.options.maxBounds = n, this._loaded && this._panInsideMaxBounds(), this.on("moveend", this._panInsideMaxBounds)) : (this.options.maxBounds = null, this);
        },
        // @method setMinZoom(zoom: Number): this
        // Sets the lower limit for the available zoom levels (see the [minZoom](#map-minzoom) option).
        setMinZoom: function(n) {
          var l = this.options.minZoom;
          return this.options.minZoom = n, this._loaded && l !== n && (this.fire("zoomlevelschange"), this.getZoom() < this.options.minZoom) ? this.setZoom(n) : this;
        },
        // @method setMaxZoom(zoom: Number): this
        // Sets the upper limit for the available zoom levels (see the [maxZoom](#map-maxzoom) option).
        setMaxZoom: function(n) {
          var l = this.options.maxZoom;
          return this.options.maxZoom = n, this._loaded && l !== n && (this.fire("zoomlevelschange"), this.getZoom() > this.options.maxZoom) ? this.setZoom(n) : this;
        },
        // @method panInsideBounds(bounds: LatLngBounds, options?: Pan options): this
        // Pans the map to the closest view that would lie inside the given bounds (if it's not already), controlling the animation using the options specific, if any.
        panInsideBounds: function(n, l) {
          this._enforcingBounds = !0;
          var s = this.getCenter(), c = this._limitCenter(s, this._zoom, w(n));
          return s.equals(c) || this.panTo(c, l), this._enforcingBounds = !1, this;
        },
        // @method panInside(latlng: LatLng, options?: padding options): this
        // Pans the map the minimum amount to make the `latlng` visible. Use
        // padding options to fit the display to more restricted bounds.
        // If `latlng` is already within the (optionally padded) display bounds,
        // the map will not be panned.
        panInside: function(n, l) {
          l = l || {};
          var s = lt(l.paddingTopLeft || l.padding || [0, 0]), c = lt(l.paddingBottomRight || l.padding || [0, 0]), h = this.project(this.getCenter()), v = this.project(n), b = this.getPixelBounds(), C = Yt([b.min.add(s), b.max.subtract(c)]), B = C.getSize();
          if (!C.contains(v)) {
            this._enforcingBounds = !0;
            var I = v.subtract(C.getCenter()), rt = C.extend(v).getSize().subtract(B);
            h.x += I.x < 0 ? -rt.x : rt.x, h.y += I.y < 0 ? -rt.y : rt.y, this.panTo(this.unproject(h), l), this._enforcingBounds = !1;
          }
          return this;
        },
        // @method invalidateSize(options: Zoom/pan options): this
        // Checks if the map container size changed and updates the map if so —
        // call it after you've changed the map size dynamically, also animating
        // pan by default. If `options.pan` is `false`, panning will not occur.
        // If `options.debounceMoveend` is `true`, it will delay `moveend` event so
        // that it doesn't happen often even if the method is called many
        // times in a row.
        // @alternative
        // @method invalidateSize(animate: Boolean): this
        // Checks if the map container size changed and updates the map if so —
        // call it after you've changed the map size dynamically, also animating
        // pan by default.
        invalidateSize: function(n) {
          if (!this._loaded)
            return this;
          n = _({
            animate: !1,
            pan: !0
          }, n === !0 ? { animate: !0 } : n);
          var l = this.getSize();
          this._sizeChanged = !0, this._lastCenter = null;
          var s = this.getSize(), c = l.divideBy(2).round(), h = s.divideBy(2).round(), v = c.subtract(h);
          return !v.x && !v.y ? this : (n.animate && n.pan ? this.panBy(v) : (n.pan && this._rawPanBy(v), this.fire("move"), n.debounceMoveend ? (clearTimeout(this._sizeTimer), this._sizeTimer = setTimeout(E(this.fire, this, "moveend"), 200)) : this.fire("moveend")), this.fire("resize", {
            oldSize: l,
            newSize: s
          }));
        },
        // @section Methods for modifying map state
        // @method stop(): this
        // Stops the currently running `panTo` or `flyTo` animation, if any.
        stop: function() {
          return this.setZoom(this._limitZoom(this._zoom)), this.options.zoomSnap || this.fire("viewreset"), this._stop();
        },
        // @section Geolocation methods
        // @method locate(options?: Locate options): this
        // Tries to locate the user using the Geolocation API, firing a [`locationfound`](#map-locationfound)
        // event with location data on success or a [`locationerror`](#map-locationerror) event on failure,
        // and optionally sets the map view to the user's location with respect to
        // detection accuracy (or to the world view if geolocation failed).
        // Note that, if your page doesn't use HTTPS, this method will fail in
        // modern browsers ([Chrome 50 and newer](https://sites.google.com/a/chromium.org/dev/Home/chromium-security/deprecating-powerful-features-on-insecure-origins))
        // See `Locate options` for more details.
        locate: function(n) {
          if (n = this._locateOptions = _({
            timeout: 1e4,
            watch: !1
            // setView: false
            // maxZoom: <Number>
            // maximumAge: 0
            // enableHighAccuracy: false
          }, n), !("geolocation" in navigator))
            return this._handleGeolocationError({
              code: 0,
              message: "Geolocation not supported."
            }), this;
          var l = E(this._handleGeolocationResponse, this), s = E(this._handleGeolocationError, this);
          return n.watch ? this._locationWatchId = navigator.geolocation.watchPosition(l, s, n) : navigator.geolocation.getCurrentPosition(l, s, n), this;
        },
        // @method stopLocate(): this
        // Stops watching location previously initiated by `map.locate({watch: true})`
        // and aborts resetting the map view if map.locate was called with
        // `{setView: true}`.
        stopLocate: function() {
          return navigator.geolocation && navigator.geolocation.clearWatch && navigator.geolocation.clearWatch(this._locationWatchId), this._locateOptions && (this._locateOptions.setView = !1), this;
        },
        _handleGeolocationError: function(n) {
          if (this._container._leaflet_id) {
            var l = n.code, s = n.message || (l === 1 ? "permission denied" : l === 2 ? "position unavailable" : "timeout");
            this._locateOptions.setView && !this._loaded && this.fitWorld(), this.fire("locationerror", {
              code: l,
              message: "Geolocation error: " + s + "."
            });
          }
        },
        _handleGeolocationResponse: function(n) {
          if (this._container._leaflet_id) {
            var l = n.coords.latitude, s = n.coords.longitude, c = new H(l, s), h = c.toBounds(n.coords.accuracy * 2), v = this._locateOptions;
            if (v.setView) {
              var b = this.getBoundsZoom(h);
              this.setView(c, v.maxZoom ? Math.min(b, v.maxZoom) : b);
            }
            var C = {
              latlng: c,
              bounds: h,
              timestamp: n.timestamp
            };
            for (var B in n.coords)
              typeof n.coords[B] == "number" && (C[B] = n.coords[B]);
            this.fire("locationfound", C);
          }
        },
        // TODO Appropriate docs section?
        // @section Other Methods
        // @method addHandler(name: String, HandlerClass: Function): this
        // Adds a new `Handler` to the map, given its name and constructor function.
        addHandler: function(n, l) {
          if (!l)
            return this;
          var s = this[n] = new l(this);
          return this._handlers.push(s), this.options[n] && s.enable(), this;
        },
        // @method remove(): this
        // Destroys the map and clears all related event listeners.
        remove: function() {
          if (this._initEvents(!0), this.options.maxBounds && this.off("moveend", this._panInsideMaxBounds), this._containerId !== this._container._leaflet_id)
            throw new Error("Map container is being reused by another instance");
          try {
            delete this._container._leaflet_id, delete this._containerId;
          } catch {
            this._container._leaflet_id = void 0, this._containerId = void 0;
          }
          this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), ee(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest && (Dt(this._resizeRequest), this._resizeRequest = null), this._clearHandlers(), this._loaded && this.fire("unload");
          var n;
          for (n in this._layers)
            this._layers[n].remove();
          for (n in this._panes)
            ee(this._panes[n]);
          return this._layers = [], this._panes = [], delete this._mapPane, delete this._renderer, this;
        },
        // @section Other Methods
        // @method createPane(name: String, container?: HTMLElement): HTMLElement
        // Creates a new [map pane](#map-pane) with the given name if it doesn't exist already,
        // then returns it. The pane is created as a child of `container`, or
        // as a child of the main map pane if not set.
        createPane: function(n, l) {
          var s = "leaflet-pane" + (n ? " leaflet-" + n.replace("Pane", "") + "-pane" : ""), c = Qt("div", s, l || this._mapPane);
          return n && (this._panes[n] = c), c;
        },
        // @section Methods for Getting Map State
        // @method getCenter(): LatLng
        // Returns the geographical center of the map view
        getCenter: function() {
          return this._checkIfLoaded(), this._lastCenter && !this._moved() ? this._lastCenter.clone() : this.layerPointToLatLng(this._getCenterLayerPoint());
        },
        // @method getZoom(): Number
        // Returns the current zoom level of the map view
        getZoom: function() {
          return this._zoom;
        },
        // @method getBounds(): LatLngBounds
        // Returns the geographical bounds visible in the current map view
        getBounds: function() {
          var n = this.getPixelBounds(), l = this.unproject(n.getBottomLeft()), s = this.unproject(n.getTopRight());
          return new re(l, s);
        },
        // @method getMinZoom(): Number
        // Returns the minimum zoom level of the map (if set in the `minZoom` option of the map or of any layers), or `0` by default.
        getMinZoom: function() {
          return this.options.minZoom === void 0 ? this._layersMinZoom || 0 : this.options.minZoom;
        },
        // @method getMaxZoom(): Number
        // Returns the maximum zoom level of the map (if set in the `maxZoom` option of the map or of any layers).
        getMaxZoom: function() {
          return this.options.maxZoom === void 0 ? this._layersMaxZoom === void 0 ? 1 / 0 : this._layersMaxZoom : this.options.maxZoom;
        },
        // @method getBoundsZoom(bounds: LatLngBounds, inside?: Boolean, padding?: Point): Number
        // Returns the maximum zoom level on which the given bounds fit to the map
        // view in its entirety. If `inside` (optional) is set to `true`, the method
        // instead returns the minimum zoom level on which the map view fits into
        // the given bounds in its entirety.
        getBoundsZoom: function(n, l, s) {
          n = w(n), s = lt(s || [0, 0]);
          var c = this.getZoom() || 0, h = this.getMinZoom(), v = this.getMaxZoom(), b = n.getNorthWest(), C = n.getSouthEast(), B = this.getSize().subtract(s), I = Yt(this.project(C, c), this.project(b, c)).getSize(), rt = gt.any3d ? this.options.zoomSnap : 1, wt = B.x / I.x, Ct = B.y / I.y, Ue = l ? Math.max(wt, Ct) : Math.min(wt, Ct);
          return c = this.getScaleZoom(Ue, c), rt && (c = Math.round(c / (rt / 100)) * (rt / 100), c = l ? Math.ceil(c / rt) * rt : Math.floor(c / rt) * rt), Math.max(h, Math.min(v, c));
        },
        // @method getSize(): Point
        // Returns the current size of the map container (in pixels).
        getSize: function() {
          return (!this._size || this._sizeChanged) && (this._size = new J(
            this._container.clientWidth || 0,
            this._container.clientHeight || 0
          ), this._sizeChanged = !1), this._size.clone();
        },
        // @method getPixelBounds(): Bounds
        // Returns the bounds of the current map view in projected pixel
        // coordinates (sometimes useful in layer and overlay implementations).
        getPixelBounds: function(n, l) {
          var s = this._getTopLeftPoint(n, l);
          return new Lt(s, s.add(this.getSize()));
        },
        // TODO: Check semantics - isn't the pixel origin the 0,0 coord relative to
        // the map pane? "left point of the map layer" can be confusing, specially
        // since there can be negative offsets.
        // @method getPixelOrigin(): Point
        // Returns the projected pixel coordinates of the top left point of
        // the map layer (useful in custom layer and overlay implementations).
        getPixelOrigin: function() {
          return this._checkIfLoaded(), this._pixelOrigin;
        },
        // @method getPixelWorldBounds(zoom?: Number): Bounds
        // Returns the world's bounds in pixel coordinates for zoom level `zoom`.
        // If `zoom` is omitted, the map's current zoom level is used.
        getPixelWorldBounds: function(n) {
          return this.options.crs.getProjectedBounds(n === void 0 ? this.getZoom() : n);
        },
        // @section Other Methods
        // @method getPane(pane: String|HTMLElement): HTMLElement
        // Returns a [map pane](#map-pane), given its name or its HTML element (its identity).
        getPane: function(n) {
          return typeof n == "string" ? this._panes[n] : n;
        },
        // @method getPanes(): Object
        // Returns a plain object containing the names of all [panes](#map-pane) as keys and
        // the panes as values.
        getPanes: function() {
          return this._panes;
        },
        // @method getContainer: HTMLElement
        // Returns the HTML element that contains the map.
        getContainer: function() {
          return this._container;
        },
        // @section Conversion Methods
        // @method getZoomScale(toZoom: Number, fromZoom: Number): Number
        // Returns the scale factor to be applied to a map transition from zoom level
        // `fromZoom` to `toZoom`. Used internally to help with zoom animations.
        getZoomScale: function(n, l) {
          var s = this.options.crs;
          return l = l === void 0 ? this._zoom : l, s.scale(n) / s.scale(l);
        },
        // @method getScaleZoom(scale: Number, fromZoom: Number): Number
        // Returns the zoom level that the map would end up at, if it is at `fromZoom`
        // level and everything is scaled by a factor of `scale`. Inverse of
        // [`getZoomScale`](#map-getZoomScale).
        getScaleZoom: function(n, l) {
          var s = this.options.crs;
          l = l === void 0 ? this._zoom : l;
          var c = s.zoom(n * s.scale(l));
          return isNaN(c) ? 1 / 0 : c;
        },
        // @method project(latlng: LatLng, zoom: Number): Point
        // Projects a geographical coordinate `LatLng` according to the projection
        // of the map's CRS, then scales it according to `zoom` and the CRS's
        // `Transformation`. The result is pixel coordinate relative to
        // the CRS origin.
        project: function(n, l) {
          return l = l === void 0 ? this._zoom : l, this.options.crs.latLngToPoint($(n), l);
        },
        // @method unproject(point: Point, zoom: Number): LatLng
        // Inverse of [`project`](#map-project).
        unproject: function(n, l) {
          return l = l === void 0 ? this._zoom : l, this.options.crs.pointToLatLng(lt(n), l);
        },
        // @method layerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding geographical coordinate (for the current zoom level).
        layerPointToLatLng: function(n) {
          var l = lt(n).add(this.getPixelOrigin());
          return this.unproject(l);
        },
        // @method latLngToLayerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the [origin pixel](#map-getpixelorigin).
        latLngToLayerPoint: function(n) {
          var l = this.project($(n))._round();
          return l._subtract(this.getPixelOrigin());
        },
        // @method wrapLatLng(latlng: LatLng): LatLng
        // Returns a `LatLng` where `lat` and `lng` has been wrapped according to the
        // map's CRS's `wrapLat` and `wrapLng` properties, if they are outside the
        // CRS's bounds.
        // By default this means longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees.
        wrapLatLng: function(n) {
          return this.options.crs.wrapLatLng($(n));
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring that
        // its center is within the CRS's bounds.
        // By default this means the center longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees, and the majority of the bounds
        // overlaps the CRS's bounds.
        wrapLatLngBounds: function(n) {
          return this.options.crs.wrapLatLngBounds(w(n));
        },
        // @method distance(latlng1: LatLng, latlng2: LatLng): Number
        // Returns the distance between two geographical coordinates according to
        // the map's CRS. By default this measures distance in meters.
        distance: function(n, l) {
          return this.options.crs.distance($(n), $(l));
        },
        // @method containerPointToLayerPoint(point: Point): Point
        // Given a pixel coordinate relative to the map container, returns the corresponding
        // pixel coordinate relative to the [origin pixel](#map-getpixelorigin).
        containerPointToLayerPoint: function(n) {
          return lt(n).subtract(this._getMapPanePos());
        },
        // @method layerPointToContainerPoint(point: Point): Point
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding pixel coordinate relative to the map container.
        layerPointToContainerPoint: function(n) {
          return lt(n).add(this._getMapPanePos());
        },
        // @method containerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the map container, returns
        // the corresponding geographical coordinate (for the current zoom level).
        containerPointToLatLng: function(n) {
          var l = this.containerPointToLayerPoint(lt(n));
          return this.layerPointToLatLng(l);
        },
        // @method latLngToContainerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the map container.
        latLngToContainerPoint: function(n) {
          return this.layerPointToContainerPoint(this.latLngToLayerPoint($(n)));
        },
        // @method mouseEventToContainerPoint(ev: MouseEvent): Point
        // Given a MouseEvent object, returns the pixel coordinate relative to the
        // map container where the event took place.
        mouseEventToContainerPoint: function(n) {
          return Rs(n, this._container);
        },
        // @method mouseEventToLayerPoint(ev: MouseEvent): Point
        // Given a MouseEvent object, returns the pixel coordinate relative to
        // the [origin pixel](#map-getpixelorigin) where the event took place.
        mouseEventToLayerPoint: function(n) {
          return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n));
        },
        // @method mouseEventToLatLng(ev: MouseEvent): LatLng
        // Given a MouseEvent object, returns geographical coordinate where the
        // event took place.
        mouseEventToLatLng: function(n) {
          return this.layerPointToLatLng(this.mouseEventToLayerPoint(n));
        },
        // map initialization methods
        _initContainer: function(n) {
          var l = this._container = Ns(n);
          if (l) {
            if (l._leaflet_id)
              throw new Error("Map container is already initialized.");
          } else throw new Error("Map container not found.");
          Tt(l, "scroll", this._onScroll, this), this._containerId = k(l);
        },
        _initLayout: function() {
          var n = this._container;
          this._fadeAnimated = this.options.fadeAnimation && gt.any3d, Mt(n, "leaflet-container" + (gt.touch ? " leaflet-touch" : "") + (gt.retina ? " leaflet-retina" : "") + (gt.ielt9 ? " leaflet-oldie" : "") + (gt.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
          var l = ll(n, "position");
          l !== "absolute" && l !== "relative" && l !== "fixed" && l !== "sticky" && (n.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
        },
        _initPanes: function() {
          var n = this._panes = {};
          this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), xe(this._mapPane, new J(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (Mt(n.markerPane, "leaflet-zoom-hide"), Mt(n.shadowPane, "leaflet-zoom-hide"));
        },
        // private methods that modify map state
        // @section Map state change events
        _resetView: function(n, l, s) {
          xe(this._mapPane, new J(0, 0));
          var c = !this._loaded;
          this._loaded = !0, l = this._limitZoom(l), this.fire("viewprereset");
          var h = this._zoom !== l;
          this._moveStart(h, s)._move(n, l)._moveEnd(h), this.fire("viewreset"), c && this.fire("load");
        },
        _moveStart: function(n, l) {
          return n && this.fire("zoomstart"), l || this.fire("movestart"), this;
        },
        _move: function(n, l, s, c) {
          l === void 0 && (l = this._zoom);
          var h = this._zoom !== l;
          return this._zoom = l, this._lastCenter = n, this._pixelOrigin = this._getNewPixelOrigin(n), c ? s && s.pinch && this.fire("zoom", s) : ((h || s && s.pinch) && this.fire("zoom", s), this.fire("move", s)), this;
        },
        _moveEnd: function(n) {
          return n && this.fire("zoomend"), this.fire("moveend");
        },
        _stop: function() {
          return Dt(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
        },
        _rawPanBy: function(n) {
          xe(this._mapPane, this._getMapPanePos().subtract(n));
        },
        _getZoomSpan: function() {
          return this.getMaxZoom() - this.getMinZoom();
        },
        _panInsideMaxBounds: function() {
          this._enforcingBounds || this.panInsideBounds(this.options.maxBounds);
        },
        _checkIfLoaded: function() {
          if (!this._loaded)
            throw new Error("Set map center and zoom first.");
        },
        // DOM event handling
        // @section Interaction events
        _initEvents: function(n) {
          this._targets = {}, this._targets[k(this._container)] = this;
          var l = n ? ne : Tt;
          l(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && l(window, "resize", this._onResize, this), gt.any3d && this.options.transform3DLimit && (n ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
        },
        _onResize: function() {
          Dt(this._resizeRequest), this._resizeRequest = yt(
            function() {
              this.invalidateSize({ debounceMoveend: !0 });
            },
            this
          );
        },
        _onScroll: function() {
          this._container.scrollTop = 0, this._container.scrollLeft = 0;
        },
        _onMoveEnd: function() {
          var n = this._getMapPanePos();
          Math.max(Math.abs(n.x), Math.abs(n.y)) >= this.options.transform3DLimit && this._resetView(this.getCenter(), this.getZoom());
        },
        _findEventTargets: function(n, l) {
          for (var s = [], c, h = l === "mouseout" || l === "mouseover", v = n.target || n.srcElement, b = !1; v; ) {
            if (c = this._targets[k(v)], c && (l === "click" || l === "preclick") && this._draggableMoved(c)) {
              b = !0;
              break;
            }
            if (c && c.listens(l, !0) && (h && !sl(v, n) || (s.push(c), h)) || v === this._container)
              break;
            v = v.parentNode;
          }
          return !s.length && !b && !h && this.listens(l, !0) && (s = [this]), s;
        },
        _isClickDisabled: function(n) {
          for (; n && n !== this._container; ) {
            if (n._leaflet_disable_click)
              return !0;
            n = n.parentNode;
          }
        },
        _handleDOMEvent: function(n) {
          var l = n.target || n.srcElement;
          if (!(!this._loaded || l._leaflet_disable_events || n.type === "click" && this._isClickDisabled(l))) {
            var s = n.type;
            s === "mousedown" && Vl(l), this._fireDOMEvent(n, s);
          }
        },
        _mouseEvents: ["click", "dblclick", "mouseover", "mouseout", "contextmenu"],
        _fireDOMEvent: function(n, l, s) {
          if (n.type === "click") {
            var c = _({}, n);
            c.type = "preclick", this._fireDOMEvent(c, c.type, s);
          }
          var h = this._findEventTargets(n, l);
          if (s) {
            for (var v = [], b = 0; b < s.length; b++)
              s[b].listens(l, !0) && v.push(s[b]);
            h = v.concat(h);
          }
          if (h.length) {
            l === "contextmenu" && Ee(n);
            var C = h[0], B = {
              originalEvent: n
            };
            if (n.type !== "keypress" && n.type !== "keydown" && n.type !== "keyup") {
              var I = C.getLatLng && (!C._radius || C._radius <= 10);
              B.containerPoint = I ? this.latLngToContainerPoint(C.getLatLng()) : this.mouseEventToContainerPoint(n), B.layerPoint = this.containerPointToLayerPoint(B.containerPoint), B.latlng = I ? C.getLatLng() : this.layerPointToLatLng(B.layerPoint);
            }
            for (b = 0; b < h.length; b++)
              if (h[b].fire(l, B, !0), B.originalEvent._stopped || h[b].options.bubblingMouseEvents === !1 && zt(this._mouseEvents, l) !== -1)
                return;
          }
        },
        _draggableMoved: function(n) {
          return n = n.dragging && n.dragging.enabled() ? n : this, n.dragging && n.dragging.moved() || this.boxZoom && this.boxZoom.moved();
        },
        _clearHandlers: function() {
          for (var n = 0, l = this._handlers.length; n < l; n++)
            this._handlers[n].disable();
        },
        // @section Other Methods
        // @method whenReady(fn: Function, context?: Object): this
        // Runs the given function `fn` when the map gets initialized with
        // a view (center and zoom) and at least one layer, or immediately
        // if it's already initialized, optionally passing a function context.
        whenReady: function(n, l) {
          return this._loaded ? n.call(l || this, { target: this }) : this.on("load", n, l), this;
        },
        // private methods for getting map state
        _getMapPanePos: function() {
          return fi(this._mapPane) || new J(0, 0);
        },
        _moved: function() {
          var n = this._getMapPanePos();
          return n && !n.equals([0, 0]);
        },
        _getTopLeftPoint: function(n, l) {
          var s = n && l !== void 0 ? this._getNewPixelOrigin(n, l) : this.getPixelOrigin();
          return s.subtract(this._getMapPanePos());
        },
        _getNewPixelOrigin: function(n, l) {
          var s = this.getSize()._divideBy(2);
          return this.project(n, l)._subtract(s)._add(this._getMapPanePos())._round();
        },
        _latLngToNewLayerPoint: function(n, l, s) {
          var c = this._getNewPixelOrigin(s, l);
          return this.project(n, l)._subtract(c);
        },
        _latLngBoundsToNewLayerBounds: function(n, l, s) {
          var c = this._getNewPixelOrigin(s, l);
          return Yt([
            this.project(n.getSouthWest(), l)._subtract(c),
            this.project(n.getNorthWest(), l)._subtract(c),
            this.project(n.getSouthEast(), l)._subtract(c),
            this.project(n.getNorthEast(), l)._subtract(c)
          ]);
        },
        // layer point of the current center
        _getCenterLayerPoint: function() {
          return this.containerPointToLayerPoint(this.getSize()._divideBy(2));
        },
        // offset of the specified place to the current center in pixels
        _getCenterOffset: function(n) {
          return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint());
        },
        // adjust center for view to get inside bounds
        _limitCenter: function(n, l, s) {
          if (!s)
            return n;
          var c = this.project(n, l), h = this.getSize().divideBy(2), v = new Lt(c.subtract(h), c.add(h)), b = this._getBoundsOffset(v, s, l);
          return Math.abs(b.x) <= 1 && Math.abs(b.y) <= 1 ? n : this.unproject(c.add(b), l);
        },
        // adjust offset for view to get inside bounds
        _limitOffset: function(n, l) {
          if (!l)
            return n;
          var s = this.getPixelBounds(), c = new Lt(s.min.add(n), s.max.add(n));
          return n.add(this._getBoundsOffset(c, l));
        },
        // returns offset needed for pxBounds to get inside maxBounds at a specified zoom
        _getBoundsOffset: function(n, l, s) {
          var c = Yt(
            this.project(l.getNorthEast(), s),
            this.project(l.getSouthWest(), s)
          ), h = c.min.subtract(n.min), v = c.max.subtract(n.max), b = this._rebound(h.x, -v.x), C = this._rebound(h.y, -v.y);
          return new J(b, C);
        },
        _rebound: function(n, l) {
          return n + l > 0 ? Math.round(n - l) / 2 : Math.max(0, Math.ceil(n)) - Math.max(0, Math.floor(l));
        },
        _limitZoom: function(n) {
          var l = this.getMinZoom(), s = this.getMaxZoom(), c = gt.any3d ? this.options.zoomSnap : 1;
          return c && (n = Math.round(n / c) * c), Math.max(l, Math.min(s, n));
        },
        _onPanTransitionStep: function() {
          this.fire("move");
        },
        _onPanTransitionEnd: function() {
          se(this._mapPane, "leaflet-pan-anim"), this.fire("moveend");
        },
        _tryAnimatedPan: function(n, l) {
          var s = this._getCenterOffset(n)._trunc();
          return (l && l.animate) !== !0 && !this.getSize().contains(s) ? !1 : (this.panBy(s, l), !0);
        },
        _createAnimProxy: function() {
          var n = this._proxy = Qt("div", "leaflet-proxy leaflet-zoom-animated");
          this._panes.mapPane.appendChild(n), this.on("zoomanim", function(l) {
            var s = je, c = this._proxy.style[s];
            mn(this._proxy, this.project(l.center, l.zoom), this.getZoomScale(l.zoom, 1)), c === this._proxy.style[s] && this._animatingZoom && this._onZoomTransitionEnd();
          }, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
        },
        _destroyAnimProxy: function() {
          ee(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
        },
        _animMoveEnd: function() {
          var n = this.getCenter(), l = this.getZoom();
          mn(this._proxy, this.project(n, l), this.getZoomScale(l, 1));
        },
        _catchTransitionEnd: function(n) {
          this._animatingZoom && n.propertyName.indexOf("transform") >= 0 && this._onZoomTransitionEnd();
        },
        _nothingToAnimate: function() {
          return !this._container.getElementsByClassName("leaflet-zoom-animated").length;
        },
        _tryAnimatedZoom: function(n, l, s) {
          if (this._animatingZoom)
            return !0;
          if (s = s || {}, !this._zoomAnimated || s.animate === !1 || this._nothingToAnimate() || Math.abs(l - this._zoom) > this.options.zoomAnimationThreshold)
            return !1;
          var c = this.getZoomScale(l), h = this._getCenterOffset(n)._divideBy(1 - 1 / c);
          return s.animate !== !0 && !this.getSize().contains(h) ? !1 : (yt(function() {
            this._moveStart(!0, s.noMoveStart || !1)._animateZoom(n, l, !0);
          }, this), !0);
        },
        _animateZoom: function(n, l, s, c) {
          this._mapPane && (s && (this._animatingZoom = !0, this._animateToCenter = n, this._animateToZoom = l, Mt(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", {
            center: n,
            zoom: l,
            noUpdate: c
          }), this._tempFireZoomEvent || (this._tempFireZoomEvent = this._zoom !== this._animateToZoom), this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(E(this._onZoomTransitionEnd, this), 250));
        },
        _onZoomTransitionEnd: function() {
          this._animatingZoom && (this._mapPane && se(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0));
        }
      });
      function js(n, l) {
        return new Bt(n, l);
      }
      var rn = te.extend({
        // @section
        // @aka Control Options
        options: {
          // @option position: String = 'topright'
          // The position of the control (one of the map corners). Possible values are `'topleft'`,
          // `'topright'`, `'bottomleft'` or `'bottomright'`
          position: "topright"
        },
        initialize: function(n) {
          V(this, n);
        },
        /* @section
         * Classes extending L.Control will inherit the following methods:
         *
         * @method getPosition: string
         * Returns the position of the control.
         */
        getPosition: function() {
          return this.options.position;
        },
        // @method setPosition(position: string): this
        // Sets the position of the control.
        setPosition: function(n) {
          var l = this._map;
          return l && l.removeControl(this), this.options.position = n, l && l.addControl(this), this;
        },
        // @method getContainer: HTMLElement
        // Returns the HTMLElement that contains the control.
        getContainer: function() {
          return this._container;
        },
        // @method addTo(map: Map): this
        // Adds the control to the given map.
        addTo: function(n) {
          this.remove(), this._map = n;
          var l = this._container = this.onAdd(n), s = this.getPosition(), c = n._controlCorners[s];
          return Mt(l, "leaflet-control"), s.indexOf("bottom") !== -1 ? c.insertBefore(l, c.firstChild) : c.appendChild(l), this._map.on("unload", this.remove, this), this;
        },
        // @method remove: this
        // Removes the control from the map it is currently active on.
        remove: function() {
          return this._map ? (ee(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), this._map = null, this) : this;
        },
        _refocusOnMap: function(n) {
          this._map && n && n.screenX > 0 && n.screenY > 0 && this._map.getContainer().focus();
        }
      }), sa = function(n) {
        return new rn(n);
      };
      Bt.include({
        // @method addControl(control: Control): this
        // Adds the given control to the map
        addControl: function(n) {
          return n.addTo(this), this;
        },
        // @method removeControl(control: Control): this
        // Removes the given control from the map
        removeControl: function(n) {
          return n.remove(), this;
        },
        _initControlPos: function() {
          var n = this._controlCorners = {}, l = "leaflet-", s = this._controlContainer = Qt("div", l + "control-container", this._container);
          function c(h, v) {
            var b = l + h + " " + l + v;
            n[h + v] = Qt("div", b, s);
          }
          c("top", "left"), c("top", "right"), c("bottom", "left"), c("bottom", "right");
        },
        _clearControlPos: function() {
          for (var n in this._controlCorners)
            ee(this._controlCorners[n]);
          ee(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
        }
      });
      var ua = rn.extend({
        // @section
        // @aka Control.Layers options
        options: {
          // @option collapsed: Boolean = true
          // If `true`, the control will be collapsed into an icon and expanded on mouse hover, touch, or keyboard activation.
          collapsed: !0,
          position: "topright",
          // @option autoZIndex: Boolean = true
          // If `true`, the control will assign zIndexes in increasing order to all of its layers so that the order is preserved when switching them on/off.
          autoZIndex: !0,
          // @option hideSingleBase: Boolean = false
          // If `true`, the base layers in the control will be hidden when there is only one.
          hideSingleBase: !1,
          // @option sortLayers: Boolean = false
          // Whether to sort the layers. When `false`, layers will keep the order
          // in which they were added to the control.
          sortLayers: !1,
          // @option sortFunction: Function = *
          // A [compare function](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
          // that will be used for sorting the layers, when `sortLayers` is `true`.
          // The function receives both the `L.Layer` instances and their names, as in
          // `sortFunction(layerA, layerB, nameA, nameB)`.
          // By default, it sorts layers alphabetically by their name.
          sortFunction: function(n, l, s, c) {
            return s < c ? -1 : c < s ? 1 : 0;
          }
        },
        initialize: function(n, l, s) {
          V(this, s), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = !1, this._preventClick = !1;
          for (var c in n)
            this._addLayer(n[c], c);
          for (c in l)
            this._addLayer(l[c], c, !0);
        },
        onAdd: function(n) {
          this._initLayout(), this._update(), this._map = n, n.on("zoomend", this._checkDisabledLayers, this);
          for (var l = 0; l < this._layers.length; l++)
            this._layers[l].layer.on("add remove", this._onLayerChange, this);
          return this._container;
        },
        addTo: function(n) {
          return rn.prototype.addTo.call(this, n), this._expandIfNotCollapsed();
        },
        onRemove: function() {
          this._map.off("zoomend", this._checkDisabledLayers, this);
          for (var n = 0; n < this._layers.length; n++)
            this._layers[n].layer.off("add remove", this._onLayerChange, this);
        },
        // @method addBaseLayer(layer: Layer, name: String): this
        // Adds a base layer (radio button entry) with the given name to the control.
        addBaseLayer: function(n, l) {
          return this._addLayer(n, l), this._map ? this._update() : this;
        },
        // @method addOverlay(layer: Layer, name: String): this
        // Adds an overlay (checkbox entry) with the given name to the control.
        addOverlay: function(n, l) {
          return this._addLayer(n, l, !0), this._map ? this._update() : this;
        },
        // @method removeLayer(layer: Layer): this
        // Remove the given layer from the control.
        removeLayer: function(n) {
          n.off("add remove", this._onLayerChange, this);
          var l = this._getLayer(k(n));
          return l && this._layers.splice(this._layers.indexOf(l), 1), this._map ? this._update() : this;
        },
        // @method expand(): this
        // Expand the control container if collapsed.
        expand: function() {
          Mt(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
          var n = this._map.getSize().y - (this._container.offsetTop + 50);
          return n < this._section.clientHeight ? (Mt(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = n + "px") : se(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
        },
        // @method collapse(): this
        // Collapse the control container if expanded.
        collapse: function() {
          return se(this._container, "leaflet-control-layers-expanded"), this;
        },
        _initLayout: function() {
          var n = "leaflet-control-layers", l = this._container = Qt("div", n), s = this.options.collapsed;
          l.setAttribute("aria-haspopup", !0), ra(l), ur(l);
          var c = this._section = Qt("section", n + "-list");
          s && (this._map.on("click", this.collapse, this), Tt(l, {
            mouseenter: this._expandSafely,
            mouseleave: this.collapse
          }, this));
          var h = this._layersLink = Qt("a", n + "-toggle", l);
          h.href = "#", h.title = "Layers", h.setAttribute("role", "button"), Tt(h, {
            keydown: function(v) {
              v.keyCode === 13 && this._expandSafely();
            },
            // Certain screen readers intercept the key event and instead send a click event
            click: function(v) {
              Ee(v), this._expandSafely();
            }
          }, this), s || this.expand(), this._baseLayersList = Qt("div", n + "-base", c), this._separator = Qt("div", n + "-separator", c), this._overlaysList = Qt("div", n + "-overlays", c), l.appendChild(c);
        },
        _getLayer: function(n) {
          for (var l = 0; l < this._layers.length; l++)
            if (this._layers[l] && k(this._layers[l].layer) === n)
              return this._layers[l];
        },
        _addLayer: function(n, l, s) {
          this._map && n.on("add remove", this._onLayerChange, this), this._layers.push({
            layer: n,
            name: l,
            overlay: s
          }), this.options.sortLayers && this._layers.sort(E(function(c, h) {
            return this.options.sortFunction(c.layer, h.layer, c.name, h.name);
          }, this)), this.options.autoZIndex && n.setZIndex && (this._lastZIndex++, n.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed();
        },
        _update: function() {
          if (!this._container)
            return this;
          Li(this._baseLayersList), Li(this._overlaysList), this._layerControlInputs = [];
          var n, l, s, c, h = 0;
          for (s = 0; s < this._layers.length; s++)
            c = this._layers[s], this._addItem(c), l = l || c.overlay, n = n || !c.overlay, h += c.overlay ? 0 : 1;
          return this.options.hideSingleBase && (n = n && h > 1, this._baseLayersList.style.display = n ? "" : "none"), this._separator.style.display = l && n ? "" : "none", this;
        },
        _onLayerChange: function(n) {
          this._handlingClick || this._update();
          var l = this._getLayer(k(n.target)), s = l.overlay ? n.type === "add" ? "overlayadd" : "overlayremove" : n.type === "add" ? "baselayerchange" : null;
          s && this._map.fire(s, l);
        },
        // IE7 bugs out if you create a radio dynamically, so you have to do it this hacky way (see https://stackoverflow.com/a/119079)
        _createRadioElement: function(n, l) {
          var s = '<input type="radio" class="leaflet-control-layers-selector" name="' + n + '"' + (l ? ' checked="checked"' : "") + "/>", c = document.createElement("div");
          return c.innerHTML = s, c.firstChild;
        },
        _addItem: function(n) {
          var l = document.createElement("label"), s = this._map.hasLayer(n.layer), c;
          n.overlay ? (c = document.createElement("input"), c.type = "checkbox", c.className = "leaflet-control-layers-selector", c.defaultChecked = s) : c = this._createRadioElement("leaflet-base-layers_" + k(this), s), this._layerControlInputs.push(c), c.layerId = k(n.layer), Tt(c, "click", this._onInputClick, this);
          var h = document.createElement("span");
          h.innerHTML = " " + n.name;
          var v = document.createElement("span");
          l.appendChild(v), v.appendChild(c), v.appendChild(h);
          var b = n.overlay ? this._overlaysList : this._baseLayersList;
          return b.appendChild(l), this._checkDisabledLayers(), l;
        },
        _onInputClick: function() {
          if (!this._preventClick) {
            var n = this._layerControlInputs, l, s, c = [], h = [];
            this._handlingClick = !0;
            for (var v = n.length - 1; v >= 0; v--)
              l = n[v], s = this._getLayer(l.layerId).layer, l.checked ? c.push(s) : l.checked || h.push(s);
            for (v = 0; v < h.length; v++)
              this._map.hasLayer(h[v]) && this._map.removeLayer(h[v]);
            for (v = 0; v < c.length; v++)
              this._map.hasLayer(c[v]) || this._map.addLayer(c[v]);
            this._handlingClick = !1, this._refocusOnMap();
          }
        },
        _checkDisabledLayers: function() {
          for (var n = this._layerControlInputs, l, s, c = this._map.getZoom(), h = n.length - 1; h >= 0; h--)
            l = n[h], s = this._getLayer(l.layerId).layer, l.disabled = s.options.minZoom !== void 0 && c < s.options.minZoom || s.options.maxZoom !== void 0 && c > s.options.maxZoom;
        },
        _expandIfNotCollapsed: function() {
          return this._map && !this.options.collapsed && this.expand(), this;
        },
        _expandSafely: function() {
          var n = this._section;
          this._preventClick = !0, Tt(n, "click", Ee), this.expand();
          var l = this;
          setTimeout(function() {
            ne(n, "click", Ee), l._preventClick = !1;
          });
        }
      }), Wn = function(n, l, s) {
        return new ua(n, l, s);
      }, ul = rn.extend({
        // @section
        // @aka Control.Zoom options
        options: {
          position: "topleft",
          // @option zoomInText: String = '<span aria-hidden="true">+</span>'
          // The text set on the 'zoom in' button.
          zoomInText: '<span aria-hidden="true">+</span>',
          // @option zoomInTitle: String = 'Zoom in'
          // The title set on the 'zoom in' button.
          zoomInTitle: "Zoom in",
          // @option zoomOutText: String = '<span aria-hidden="true">&#x2212;</span>'
          // The text set on the 'zoom out' button.
          zoomOutText: '<span aria-hidden="true">&#x2212;</span>',
          // @option zoomOutTitle: String = 'Zoom out'
          // The title set on the 'zoom out' button.
          zoomOutTitle: "Zoom out"
        },
        onAdd: function(n) {
          var l = "leaflet-control-zoom", s = Qt("div", l + " leaflet-bar"), c = this.options;
          return this._zoomInButton = this._createButton(
            c.zoomInText,
            c.zoomInTitle,
            l + "-in",
            s,
            this._zoomIn
          ), this._zoomOutButton = this._createButton(
            c.zoomOutText,
            c.zoomOutTitle,
            l + "-out",
            s,
            this._zoomOut
          ), this._updateDisabled(), n.on("zoomend zoomlevelschange", this._updateDisabled, this), s;
        },
        onRemove: function(n) {
          n.off("zoomend zoomlevelschange", this._updateDisabled, this);
        },
        disable: function() {
          return this._disabled = !0, this._updateDisabled(), this;
        },
        enable: function() {
          return this._disabled = !1, this._updateDisabled(), this;
        },
        _zoomIn: function(n) {
          !this._disabled && this._map._zoom < this._map.getMaxZoom() && this._map.zoomIn(this._map.options.zoomDelta * (n.shiftKey ? 3 : 1));
        },
        _zoomOut: function(n) {
          !this._disabled && this._map._zoom > this._map.getMinZoom() && this._map.zoomOut(this._map.options.zoomDelta * (n.shiftKey ? 3 : 1));
        },
        _createButton: function(n, l, s, c, h) {
          var v = Qt("a", s, c);
          return v.innerHTML = n, v.href = "#", v.title = l, v.setAttribute("role", "button"), v.setAttribute("aria-label", l), ra(v), Tt(v, "click", Fn), Tt(v, "click", h, this), Tt(v, "click", this._refocusOnMap, this), v;
        },
        _updateDisabled: function() {
          var n = this._map, l = "leaflet-disabled";
          se(this._zoomInButton, l), se(this._zoomOutButton, l), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), (this._disabled || n._zoom === n.getMinZoom()) && (Mt(this._zoomOutButton, l), this._zoomOutButton.setAttribute("aria-disabled", "true")), (this._disabled || n._zoom === n.getMaxZoom()) && (Mt(this._zoomInButton, l), this._zoomInButton.setAttribute("aria-disabled", "true"));
        }
      });
      Bt.mergeOptions({
        zoomControl: !0
      }), Bt.addInitHook(function() {
        this.options.zoomControl && (this.zoomControl = new ul(), this.addControl(this.zoomControl));
      });
      var cl = function(n) {
        return new ul(n);
      }, $n = rn.extend({
        // @section
        // @aka Control.Scale options
        options: {
          position: "bottomleft",
          // @option maxWidth: Number = 100
          // Maximum width of the control in pixels. The width is set dynamically to show round values (e.g. 100, 200, 500).
          maxWidth: 100,
          // @option metric: Boolean = True
          // Whether to show the metric scale line (m/km).
          metric: !0,
          // @option imperial: Boolean = True
          // Whether to show the imperial scale line (mi/ft).
          imperial: !0
          // @option updateWhenIdle: Boolean = false
          // If `true`, the control is updated on [`moveend`](#map-moveend), otherwise it's always up-to-date (updated on [`move`](#map-move)).
        },
        onAdd: function(n) {
          var l = "leaflet-control-scale", s = Qt("div", l), c = this.options;
          return this._addScales(c, l + "-line", s), n.on(c.updateWhenIdle ? "moveend" : "move", this._update, this), n.whenReady(this._update, this), s;
        },
        onRemove: function(n) {
          n.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
        },
        _addScales: function(n, l, s) {
          n.metric && (this._mScale = Qt("div", l, s)), n.imperial && (this._iScale = Qt("div", l, s));
        },
        _update: function() {
          var n = this._map, l = n.getSize().y / 2, s = n.distance(
            n.containerPointToLatLng([0, l]),
            n.containerPointToLatLng([this.options.maxWidth, l])
          );
          this._updateScales(s);
        },
        _updateScales: function(n) {
          this.options.metric && n && this._updateMetric(n), this.options.imperial && n && this._updateImperial(n);
        },
        _updateMetric: function(n) {
          var l = this._getRoundNum(n), s = l < 1e3 ? l + " m" : l / 1e3 + " km";
          this._updateScale(this._mScale, s, l / n);
        },
        _updateImperial: function(n) {
          var l = n * 3.2808399, s, c, h;
          l > 5280 ? (s = l / 5280, c = this._getRoundNum(s), this._updateScale(this._iScale, c + " mi", c / s)) : (h = this._getRoundNum(l), this._updateScale(this._iScale, h + " ft", h / l));
        },
        _updateScale: function(n, l, s) {
          n.style.width = Math.round(this.options.maxWidth * s) + "px", n.innerHTML = l;
        },
        _getRoundNum: function(n) {
          var l = Math.pow(10, (Math.floor(n) + "").length - 1), s = n / l;
          return s = s >= 10 ? 10 : s >= 5 ? 5 : s >= 3 ? 3 : s >= 2 ? 2 : 1, l * s;
        }
      }), fr = function(n) {
        return new $n(n);
      }, $l = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>', to = rn.extend({
        // @section
        // @aka Control.Attribution options
        options: {
          position: "bottomright",
          // @option prefix: String|false = 'Leaflet'
          // The HTML text shown before the attributions. Pass `false` to disable.
          prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + (gt.inlineSvg ? $l + " " : "") + "Leaflet</a>"
        },
        initialize: function(n) {
          V(this, n), this._attributions = {};
        },
        onAdd: function(n) {
          n.attributionControl = this, this._container = Qt("div", "leaflet-control-attribution"), ra(this._container);
          for (var l in n._layers)
            n._layers[l].getAttribution && this.addAttribution(n._layers[l].getAttribution());
          return this._update(), n.on("layeradd", this._addAttribution, this), this._container;
        },
        onRemove: function(n) {
          n.off("layeradd", this._addAttribution, this);
        },
        _addAttribution: function(n) {
          n.layer.getAttribution && (this.addAttribution(n.layer.getAttribution()), n.layer.once("remove", function() {
            this.removeAttribution(n.layer.getAttribution());
          }, this));
        },
        // @method setPrefix(prefix: String|false): this
        // The HTML text shown before the attributions. Pass `false` to disable.
        setPrefix: function(n) {
          return this.options.prefix = n, this._update(), this;
        },
        // @method addAttribution(text: String): this
        // Adds an attribution text (e.g. `'&copy; OpenStreetMap contributors'`).
        addAttribution: function(n) {
          return n ? (this._attributions[n] || (this._attributions[n] = 0), this._attributions[n]++, this._update(), this) : this;
        },
        // @method removeAttribution(text: String): this
        // Removes an attribution text.
        removeAttribution: function(n) {
          return n ? (this._attributions[n] && (this._attributions[n]--, this._update()), this) : this;
        },
        _update: function() {
          if (this._map) {
            var n = [];
            for (var l in this._attributions)
              this._attributions[l] && n.push(l);
            var s = [];
            this.options.prefix && s.push(this.options.prefix), n.length && s.push(n.join(", ")), this._container.innerHTML = s.join(' <span aria-hidden="true">|</span> ');
          }
        }
      });
      Bt.mergeOptions({
        attributionControl: !0
      }), Bt.addInitHook(function() {
        this.options.attributionControl && new to().addTo(this);
      });
      var eo = function(n) {
        return new to(n);
      };
      rn.Layers = ua, rn.Zoom = ul, rn.Scale = $n, rn.Attribution = to, sa.layers = Wn, sa.zoom = cl, sa.scale = fr, sa.attribution = eo;
      var sn = te.extend({
        initialize: function(n) {
          this._map = n;
        },
        // @method enable(): this
        // Enables the handler
        enable: function() {
          return this._enabled ? this : (this._enabled = !0, this.addHooks(), this);
        },
        // @method disable(): this
        // Disables the handler
        disable: function() {
          return this._enabled ? (this._enabled = !1, this.removeHooks(), this) : this;
        },
        // @method enabled(): Boolean
        // Returns `true` if the handler is enabled
        enabled: function() {
          return !!this._enabled;
        }
        // @section Extension methods
        // Classes inheriting from `Handler` must implement the two following methods:
        // @method addHooks()
        // Called when the handler is enabled, should add event hooks.
        // @method removeHooks()
        // Called when the handler is disabled, should remove the event hooks added previously.
      });
      sn.addTo = function(n, l) {
        return n.addHandler(l, this), this;
      };
      var Bs = { Events: W }, Be = gt.touch ? "touchstart mousedown" : "mousedown", Ye = pt.extend({
        options: {
          // @section
          // @aka Draggable options
          // @option clickTolerance: Number = 3
          // The max number of pixels a user can shift the mouse pointer during a click
          // for it to be considered a valid click (as opposed to a mouse drag).
          clickTolerance: 3
        },
        // @constructor L.Draggable(el: HTMLElement, dragHandle?: HTMLElement, preventOutline?: Boolean, options?: Draggable options)
        // Creates a `Draggable` object for moving `el` when you start dragging the `dragHandle` element (equals `el` itself by default).
        initialize: function(n, l, s, c) {
          V(this, c), this._element = n, this._dragStartTarget = l || n, this._preventOutline = s;
        },
        // @method enable()
        // Enables the dragging ability
        enable: function() {
          this._enabled || (Tt(this._dragStartTarget, Be, this._onDown, this), this._enabled = !0);
        },
        // @method disable()
        // Disables the dragging ability
        disable: function() {
          this._enabled && (Ye._dragging === this && this.finishDrag(!0), ne(this._dragStartTarget, Be, this._onDown, this), this._enabled = !1, this._moved = !1);
        },
        _onDown: function(n) {
          if (this._enabled && (this._moved = !1, !ci(this._element, "leaflet-zoom-anim"))) {
            if (n.touches && n.touches.length !== 1) {
              Ye._dragging === this && this.finishDrag();
              return;
            }
            if (!(Ye._dragging || n.shiftKey || n.which !== 1 && n.button !== 1 && !n.touches) && (Ye._dragging = this, this._preventOutline && Vl(this._element), la(), ia(), !this._moving)) {
              this.fire("down");
              var l = n.touches ? n.touches[0] : n, s = Ql(this._element);
              this._startPoint = new J(l.clientX, l.clientY), this._startPos = fi(this._element), this._parentScale = Il(s);
              var c = n.type === "mousedown";
              Tt(document, c ? "mousemove" : "touchmove", this._onMove, this), Tt(document, c ? "mouseup" : "touchend touchcancel", this._onUp, this);
            }
          }
        },
        _onMove: function(n) {
          if (this._enabled) {
            if (n.touches && n.touches.length > 1) {
              this._moved = !0;
              return;
            }
            var l = n.touches && n.touches.length === 1 ? n.touches[0] : n, s = new J(l.clientX, l.clientY)._subtract(this._startPoint);
            !s.x && !s.y || Math.abs(s.x) + Math.abs(s.y) < this.options.clickTolerance || (s.x /= this._parentScale.x, s.y /= this._parentScale.y, Ee(n), this._moved || (this.fire("dragstart"), this._moved = !0, Mt(document.body, "leaflet-dragging"), this._lastTarget = n.target || n.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), Mt(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(s), this._moving = !0, this._lastEvent = n, this._updatePosition());
          }
        },
        _updatePosition: function() {
          var n = { originalEvent: this._lastEvent };
          this.fire("predrag", n), xe(this._element, this._newPos), this.fire("drag", n);
        },
        _onUp: function() {
          this._enabled && this.finishDrag();
        },
        finishDrag: function(n) {
          se(document.body, "leaflet-dragging"), this._lastTarget && (se(this._lastTarget, "leaflet-drag-target"), this._lastTarget = null), ne(document, "mousemove touchmove", this._onMove, this), ne(document, "mouseup touchend touchcancel", this._onUp, this), oa(), rl();
          var l = this._moved && this._moving;
          this._moving = !1, Ye._dragging = !1, l && this.fire("dragend", {
            noInertia: n,
            distance: this._newPos.distanceTo(this._startPos)
          });
        }
      });
      function fl(n, l, s) {
        var c, h = [1, 4, 2, 8], v, b, C, B, I, rt, wt, Ct;
        for (v = 0, rt = n.length; v < rt; v++)
          n[v]._code = Ri(n[v], l);
        for (C = 0; C < 4; C++) {
          for (wt = h[C], c = [], v = 0, rt = n.length, b = rt - 1; v < rt; b = v++)
            B = n[v], I = n[b], B._code & wt ? I._code & wt || (Ct = lo(I, B, wt, l, s), Ct._code = Ri(Ct, l), c.push(Ct)) : (I._code & wt && (Ct = lo(I, B, wt, l, s), Ct._code = Ri(Ct, l), c.push(Ct)), c.push(B));
          n = c;
        }
        return n;
      }
      function ca(n, l) {
        var s, c, h, v, b, C, B, I, rt;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        _n(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var wt = $([0, 0]), Ct = w(n), Ue = Ct.getNorthWest().distanceTo(Ct.getSouthWest()) * Ct.getNorthEast().distanceTo(Ct.getNorthWest());
        Ue < 1700 && (wt = hr(n));
        var ve = n.length, Le = [];
        for (s = 0; s < ve; s++) {
          var We = $(n[s]);
          Le.push(l.project($([We.lat - wt.lat, We.lng - wt.lng])));
        }
        for (C = B = I = 0, s = 0, c = ve - 1; s < ve; c = s++)
          h = Le[s], v = Le[c], b = h.y * v.x - v.y * h.x, B += (h.x + v.x) * b, I += (h.y + v.y) * b, C += b * 3;
        C === 0 ? rt = Le[0] : rt = [B / C, I / C];
        var we = l.unproject(lt(rt));
        return $([we.lat + wt.lat, we.lng + wt.lng]);
      }
      function hr(n) {
        for (var l = 0, s = 0, c = 0, h = 0; h < n.length; h++) {
          var v = $(n[h]);
          l += v.lat, s += v.lng, c++;
        }
        return $([l / c, s / c]);
      }
      var dr = {
        __proto__: null,
        clipPolygon: fl,
        polygonCenter: ca,
        centroid: hr
      };
      function no(n, l) {
        if (!l || !n.length)
          return n.slice();
        var s = l * l;
        return n = Mc(n, s), n = Us(n, s), n;
      }
      function fa(n, l, s) {
        return Math.sqrt(hl(n, l, s, !0));
      }
      function io(n, l, s) {
        return hl(n, l, s);
      }
      function Us(n, l) {
        var s = n.length, c = typeof Uint8Array < "u" ? Uint8Array : Array, h = new c(s);
        h[0] = h[s - 1] = 1, mr(n, h, l, 0, s - 1);
        var v, b = [];
        for (v = 0; v < s; v++)
          h[v] && b.push(n[v]);
        return b;
      }
      function mr(n, l, s, c, h) {
        var v = 0, b, C, B;
        for (C = c + 1; C <= h - 1; C++)
          B = hl(n[C], n[c], n[h], !0), B > v && (b = C, v = B);
        v > s && (l[b] = 1, mr(n, l, s, c, b), mr(n, l, s, b, h));
      }
      function Mc(n, l) {
        for (var s = [n[0]], c = 1, h = 0, v = n.length; c < v; c++)
          Cc(n[c], n[h]) > l && (s.push(n[c]), h = c);
        return h < v - 1 && s.push(n[v - 1]), s;
      }
      var ks;
      function ao(n, l, s, c, h) {
        var v = c ? ks : Ri(n, s), b = Ri(l, s), C, B, I;
        for (ks = b; ; ) {
          if (!(v | b))
            return [n, l];
          if (v & b)
            return !1;
          C = v || b, B = lo(n, l, C, s, h), I = Ri(B, s), C === v ? (n = B, v = I) : (l = B, b = I);
        }
      }
      function lo(n, l, s, c, h) {
        var v = l.x - n.x, b = l.y - n.y, C = c.min, B = c.max, I, rt;
        return s & 8 ? (I = n.x + v * (B.y - n.y) / b, rt = B.y) : s & 4 ? (I = n.x + v * (C.y - n.y) / b, rt = C.y) : s & 2 ? (I = B.x, rt = n.y + b * (B.x - n.x) / v) : s & 1 && (I = C.x, rt = n.y + b * (C.x - n.x) / v), new J(I, rt, h);
      }
      function Ri(n, l) {
        var s = 0;
        return n.x < l.min.x ? s |= 1 : n.x > l.max.x && (s |= 2), n.y < l.min.y ? s |= 4 : n.y > l.max.y && (s |= 8), s;
      }
      function Cc(n, l) {
        var s = l.x - n.x, c = l.y - n.y;
        return s * s + c * c;
      }
      function hl(n, l, s, c) {
        var h = l.x, v = l.y, b = s.x - h, C = s.y - v, B = b * b + C * C, I;
        return B > 0 && (I = ((n.x - h) * b + (n.y - v) * C) / B, I > 1 ? (h = s.x, v = s.y) : I > 0 && (h += b * I, v += C * I)), b = n.x - h, C = n.y - v, c ? b * b + C * C : new J(h, v);
      }
      function _n(n) {
        return !st(n[0]) || typeof n[0][0] != "object" && typeof n[0][0] < "u";
      }
      function pr(n) {
        return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), _n(n);
      }
      function Hs(n, l) {
        var s, c, h, v, b, C, B, I;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        _n(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var rt = $([0, 0]), wt = w(n), Ct = wt.getNorthWest().distanceTo(wt.getSouthWest()) * wt.getNorthEast().distanceTo(wt.getNorthWest());
        Ct < 1700 && (rt = hr(n));
        var Ue = n.length, ve = [];
        for (s = 0; s < Ue; s++) {
          var Le = $(n[s]);
          ve.push(l.project($([Le.lat - rt.lat, Le.lng - rt.lng])));
        }
        for (s = 0, c = 0; s < Ue - 1; s++)
          c += ve[s].distanceTo(ve[s + 1]) / 2;
        if (c === 0)
          I = ve[0];
        else
          for (s = 0, v = 0; s < Ue - 1; s++)
            if (b = ve[s], C = ve[s + 1], h = b.distanceTo(C), v += h, v > c) {
              B = (v - c) / h, I = [
                C.x - B * (C.x - b.x),
                C.y - B * (C.y - b.y)
              ];
              break;
            }
        var We = l.unproject(lt(I));
        return $([We.lat + rt.lat, We.lng + rt.lng]);
      }
      var Nc = {
        __proto__: null,
        simplify: no,
        pointToSegmentDistance: fa,
        closestPointOnSegment: io,
        clipSegment: ao,
        _getEdgeIntersection: lo,
        _getBitCode: Ri,
        _sqClosestPointOnSegment: hl,
        isFlat: _n,
        _flat: pr,
        polylineCenter: Hs
      }, gr = {
        project: function(n) {
          return new J(n.lng, n.lat);
        },
        unproject: function(n) {
          return new H(n.y, n.x);
        },
        bounds: new Lt([-180, -90], [180, 90])
      }, vr = {
        R: 6378137,
        R_MINOR: 6356752314245179e-9,
        bounds: new Lt([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]),
        project: function(n) {
          var l = Math.PI / 180, s = this.R, c = n.lat * l, h = this.R_MINOR / s, v = Math.sqrt(1 - h * h), b = v * Math.sin(c), C = Math.tan(Math.PI / 4 - c / 2) / Math.pow((1 - b) / (1 + b), v / 2);
          return c = -s * Math.log(Math.max(C, 1e-10)), new J(n.lng * l * s, c);
        },
        unproject: function(n) {
          for (var l = 180 / Math.PI, s = this.R, c = this.R_MINOR / s, h = Math.sqrt(1 - c * c), v = Math.exp(-n.y / s), b = Math.PI / 2 - 2 * Math.atan(v), C = 0, B = 0.1, I; C < 15 && Math.abs(B) > 1e-7; C++)
            I = h * Math.sin(b), I = Math.pow((1 - I) / (1 + I), h / 2), B = Math.PI / 2 - 2 * Math.atan(v * I) - b, b += B;
          return new H(b * l, n.x * l / s);
        }
      }, _r = {
        __proto__: null,
        LonLat: gr,
        Mercator: vr,
        SphericalMercator: kt
      }, Lc = _({}, Ot, {
        code: "EPSG:3395",
        projection: vr,
        transformation: (function() {
          var n = 0.5 / (Math.PI * vr.R);
          return St(n, 0.5, -n, 0.5);
        })()
      }), Zs = _({}, Ot, {
        code: "EPSG:4326",
        projection: gr,
        transformation: St(1 / 180, 1, -1 / 180, 0.5)
      }), Dc = _({}, ut, {
        projection: gr,
        transformation: St(1, 0, -1, 0),
        scale: function(n) {
          return Math.pow(2, n);
        },
        zoom: function(n) {
          return Math.log(n) / Math.LN2;
        },
        distance: function(n, l) {
          var s = l.lng - n.lng, c = l.lat - n.lat;
          return Math.sqrt(s * s + c * c);
        },
        infinite: !0
      });
      ut.Earth = Ot, ut.EPSG3395 = Lc, ut.EPSG3857 = en, ut.EPSG900913 = Wi, ut.EPSG4326 = Zs, ut.Simple = Dc;
      var yn = pt.extend({
        // Classes extending `L.Layer` will inherit the following options:
        options: {
          // @option pane: String = 'overlayPane'
          // By default the layer will be added to the map's [overlay pane](#map-overlaypane). Overriding this option will cause the layer to be placed on another pane by default.
          pane: "overlayPane",
          // @option attribution: String = null
          // String to be shown in the attribution control, e.g. "© OpenStreetMap contributors". It describes the layer data and is often a legal obligation towards copyright holders and tile providers.
          attribution: null,
          bubblingMouseEvents: !0
        },
        /* @section
         * Classes extending `L.Layer` will inherit the following methods:
         *
         * @method addTo(map: Map|LayerGroup): this
         * Adds the layer to the given map or layer group.
         */
        addTo: function(n) {
          return n.addLayer(this), this;
        },
        // @method remove: this
        // Removes the layer from the map it is currently active on.
        remove: function() {
          return this.removeFrom(this._map || this._mapToAdd);
        },
        // @method removeFrom(map: Map): this
        // Removes the layer from the given map
        //
        // @alternative
        // @method removeFrom(group: LayerGroup): this
        // Removes the layer from the given `LayerGroup`
        removeFrom: function(n) {
          return n && n.removeLayer(this), this;
        },
        // @method getPane(name? : String): HTMLElement
        // Returns the `HTMLElement` representing the named pane on the map. If `name` is omitted, returns the pane for this layer.
        getPane: function(n) {
          return this._map.getPane(n ? this.options[n] || n : this.options.pane);
        },
        addInteractiveTarget: function(n) {
          return this._map._targets[k(n)] = this, this;
        },
        removeInteractiveTarget: function(n) {
          return delete this._map._targets[k(n)], this;
        },
        // @method getAttribution: String
        // Used by the `attribution control`, returns the [attribution option](#gridlayer-attribution).
        getAttribution: function() {
          return this.options.attribution;
        },
        _layerAdd: function(n) {
          var l = n.target;
          if (l.hasLayer(this)) {
            if (this._map = l, this._zoomAnimated = l._zoomAnimated, this.getEvents) {
              var s = this.getEvents();
              l.on(s, this), this.once("remove", function() {
                l.off(s, this);
              }, this);
            }
            this.onAdd(l), this.fire("add"), l.fire("layeradd", { layer: this });
          }
        }
      });
      Bt.include({
        // @method addLayer(layer: Layer): this
        // Adds the given layer to the map
        addLayer: function(n) {
          if (!n._layerAdd)
            throw new Error("The provided object is not a Layer.");
          var l = k(n);
          return this._layers[l] ? this : (this._layers[l] = n, n._mapToAdd = this, n.beforeAdd && n.beforeAdd(this), this.whenReady(n._layerAdd, n), this);
        },
        // @method removeLayer(layer: Layer): this
        // Removes the given layer from the map.
        removeLayer: function(n) {
          var l = k(n);
          return this._layers[l] ? (this._loaded && n.onRemove(this), delete this._layers[l], this._loaded && (this.fire("layerremove", { layer: n }), n.fire("remove")), n._map = n._mapToAdd = null, this) : this;
        },
        // @method hasLayer(layer: Layer): Boolean
        // Returns `true` if the given layer is currently added to the map
        hasLayer: function(n) {
          return k(n) in this._layers;
        },
        /* @method eachLayer(fn: Function, context?: Object): this
         * Iterates over the layers of the map, optionally specifying context of the iterator function.
         * ```
         * map.eachLayer(function(layer){
         *     layer.bindPopup('Hello');
         * });
         * ```
         */
        eachLayer: function(n, l) {
          for (var s in this._layers)
            n.call(l, this._layers[s]);
          return this;
        },
        _addLayers: function(n) {
          n = n ? st(n) ? n : [n] : [];
          for (var l = 0, s = n.length; l < s; l++)
            this.addLayer(n[l]);
        },
        _addZoomLimit: function(n) {
          (!isNaN(n.options.maxZoom) || !isNaN(n.options.minZoom)) && (this._zoomBoundLayers[k(n)] = n, this._updateZoomLevels());
        },
        _removeZoomLimit: function(n) {
          var l = k(n);
          this._zoomBoundLayers[l] && (delete this._zoomBoundLayers[l], this._updateZoomLevels());
        },
        _updateZoomLevels: function() {
          var n = 1 / 0, l = -1 / 0, s = this._getZoomSpan();
          for (var c in this._zoomBoundLayers) {
            var h = this._zoomBoundLayers[c].options;
            n = h.minZoom === void 0 ? n : Math.min(n, h.minZoom), l = h.maxZoom === void 0 ? l : Math.max(l, h.maxZoom);
          }
          this._layersMaxZoom = l === -1 / 0 ? void 0 : l, this._layersMinZoom = n === 1 / 0 ? void 0 : n, s !== this._getZoomSpan() && this.fire("zoomlevelschange"), this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom);
        }
      });
      var ha = yn.extend({
        initialize: function(n, l) {
          V(this, l), this._layers = {};
          var s, c;
          if (n)
            for (s = 0, c = n.length; s < c; s++)
              this.addLayer(n[s]);
        },
        // @method addLayer(layer: Layer): this
        // Adds the given layer to the group.
        addLayer: function(n) {
          var l = this.getLayerId(n);
          return this._layers[l] = n, this._map && this._map.addLayer(n), this;
        },
        // @method removeLayer(layer: Layer): this
        // Removes the given layer from the group.
        // @alternative
        // @method removeLayer(id: Number): this
        // Removes the layer with the given internal ID from the group.
        removeLayer: function(n) {
          var l = n in this._layers ? n : this.getLayerId(n);
          return this._map && this._layers[l] && this._map.removeLayer(this._layers[l]), delete this._layers[l], this;
        },
        // @method hasLayer(layer: Layer): Boolean
        // Returns `true` if the given layer is currently added to the group.
        // @alternative
        // @method hasLayer(id: Number): Boolean
        // Returns `true` if the given internal ID is currently added to the group.
        hasLayer: function(n) {
          var l = typeof n == "number" ? n : this.getLayerId(n);
          return l in this._layers;
        },
        // @method clearLayers(): this
        // Removes all the layers from the group.
        clearLayers: function() {
          return this.eachLayer(this.removeLayer, this);
        },
        // @method invoke(methodName: String, …): this
        // Calls `methodName` on every layer contained in this group, passing any
        // additional parameters. Has no effect if the layers contained do not
        // implement `methodName`.
        invoke: function(n) {
          var l = Array.prototype.slice.call(arguments, 1), s, c;
          for (s in this._layers)
            c = this._layers[s], c[n] && c[n].apply(c, l);
          return this;
        },
        onAdd: function(n) {
          this.eachLayer(n.addLayer, n);
        },
        onRemove: function(n) {
          this.eachLayer(n.removeLayer, n);
        },
        // @method eachLayer(fn: Function, context?: Object): this
        // Iterates over the layers of the group, optionally specifying context of the iterator function.
        // ```js
        // group.eachLayer(function (layer) {
        // 	layer.bindPopup('Hello');
        // });
        // ```
        eachLayer: function(n, l) {
          for (var s in this._layers)
            n.call(l, this._layers[s]);
          return this;
        },
        // @method getLayer(id: Number): Layer
        // Returns the layer with the given internal ID.
        getLayer: function(n) {
          return this._layers[n];
        },
        // @method getLayers(): Layer[]
        // Returns an array of all the layers added to the group.
        getLayers: function() {
          var n = [];
          return this.eachLayer(n.push, n), n;
        },
        // @method setZIndex(zIndex: Number): this
        // Calls `setZIndex` on every layer contained in this group, passing the z-index.
        setZIndex: function(n) {
          return this.invoke("setZIndex", n);
        },
        // @method getLayerId(layer: Layer): Number
        // Returns the internal ID for a layer
        getLayerId: function(n) {
          return k(n);
        }
      }), Rc = function(n, l) {
        return new ha(n, l);
      }, ti = ha.extend({
        addLayer: function(n) {
          return this.hasLayer(n) ? this : (n.addEventParent(this), ha.prototype.addLayer.call(this, n), this.fire("layeradd", { layer: n }));
        },
        removeLayer: function(n) {
          return this.hasLayer(n) ? (n in this._layers && (n = this._layers[n]), n.removeEventParent(this), ha.prototype.removeLayer.call(this, n), this.fire("layerremove", { layer: n })) : this;
        },
        // @method setStyle(style: Path options): this
        // Sets the given path options to each layer of the group that has a `setStyle` method.
        setStyle: function(n) {
          return this.invoke("setStyle", n);
        },
        // @method bringToFront(): this
        // Brings the layer group to the top of all other layers
        bringToFront: function() {
          return this.invoke("bringToFront");
        },
        // @method bringToBack(): this
        // Brings the layer group to the back of all other layers
        bringToBack: function() {
          return this.invoke("bringToBack");
        },
        // @method getBounds(): LatLngBounds
        // Returns the LatLngBounds of the Feature Group (created from bounds and coordinates of its children).
        getBounds: function() {
          var n = new re();
          for (var l in this._layers) {
            var s = this._layers[l];
            n.extend(s.getBounds ? s.getBounds() : s.getLatLng());
          }
          return n;
        }
      }), jc = function(n, l) {
        return new ti(n, l);
      }, da = te.extend({
        /* @section
         * @aka Icon options
         *
         * @option iconUrl: String = null
         * **(required)** The URL to the icon image (absolute or relative to your script path).
         *
         * @option iconRetinaUrl: String = null
         * The URL to a retina sized version of the icon image (absolute or relative to your
         * script path). Used for Retina screen devices.
         *
         * @option iconSize: Point = null
         * Size of the icon image in pixels.
         *
         * @option iconAnchor: Point = null
         * The coordinates of the "tip" of the icon (relative to its top left corner). The icon
         * will be aligned so that this point is at the marker's geographical location. Centered
         * by default if size is specified, also can be set in CSS with negative margins.
         *
         * @option popupAnchor: Point = [0, 0]
         * The coordinates of the point from which popups will "open", relative to the icon anchor.
         *
         * @option tooltipAnchor: Point = [0, 0]
         * The coordinates of the point from which tooltips will "open", relative to the icon anchor.
         *
         * @option shadowUrl: String = null
         * The URL to the icon shadow image. If not specified, no shadow image will be created.
         *
         * @option shadowRetinaUrl: String = null
         *
         * @option shadowSize: Point = null
         * Size of the shadow image in pixels.
         *
         * @option shadowAnchor: Point = null
         * The coordinates of the "tip" of the shadow (relative to its top left corner) (the same
         * as iconAnchor if not specified).
         *
         * @option className: String = ''
         * A custom class name to assign to both icon and shadow images. Empty by default.
         */
        options: {
          popupAnchor: [0, 0],
          tooltipAnchor: [0, 0],
          // @option crossOrigin: Boolean|String = false
          // Whether the crossOrigin attribute will be added to the tiles.
          // If a String is provided, all tiles will have their crossOrigin attribute set to the String provided. This is needed if you want to access tile pixel data.
          // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
          crossOrigin: !1
        },
        initialize: function(n) {
          V(this, n);
        },
        // @method createIcon(oldIcon?: HTMLElement): HTMLElement
        // Called internally when the icon has to be shown, returns a `<img>` HTML element
        // styled according to the options.
        createIcon: function(n) {
          return this._createIcon("icon", n);
        },
        // @method createShadow(oldIcon?: HTMLElement): HTMLElement
        // As `createIcon`, but for the shadow beneath it.
        createShadow: function(n) {
          return this._createIcon("shadow", n);
        },
        _createIcon: function(n, l) {
          var s = this._getIconUrl(n);
          if (!s) {
            if (n === "icon")
              throw new Error("iconUrl not set in Icon options (see the docs).");
            return null;
          }
          var c = this._createImg(s, l && l.tagName === "IMG" ? l : null);
          return this._setIconStyles(c, n), (this.options.crossOrigin || this.options.crossOrigin === "") && (c.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), c;
        },
        _setIconStyles: function(n, l) {
          var s = this.options, c = s[l + "Size"];
          typeof c == "number" && (c = [c, c]);
          var h = lt(c), v = lt(l === "shadow" && s.shadowAnchor || s.iconAnchor || h && h.divideBy(2, !0));
          n.className = "leaflet-marker-" + l + " " + (s.className || ""), v && (n.style.marginLeft = -v.x + "px", n.style.marginTop = -v.y + "px"), h && (n.style.width = h.x + "px", n.style.height = h.y + "px");
        },
        _createImg: function(n, l) {
          return l = l || document.createElement("img"), l.src = n, l;
        },
        _getIconUrl: function(n) {
          return gt.retina && this.options[n + "RetinaUrl"] || this.options[n + "Url"];
        }
      });
      function Bc(n) {
        return new da(n);
      }
      var dl = da.extend({
        options: {
          iconUrl: "marker-icon.png",
          iconRetinaUrl: "marker-icon-2x.png",
          shadowUrl: "marker-shadow.png",
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          tooltipAnchor: [16, -28],
          shadowSize: [41, 41]
        },
        _getIconUrl: function(n) {
          return typeof dl.imagePath != "string" && (dl.imagePath = this._detectIconPath()), (this.options.imagePath || dl.imagePath) + da.prototype._getIconUrl.call(this, n);
        },
        _stripUrl: function(n) {
          var l = function(s, c, h) {
            var v = c.exec(s);
            return v && v[h];
          };
          return n = l(n, /^url\((['"])?(.+)\1\)$/, 2), n && l(n, /^(.*)marker-icon\.png$/, 1);
        },
        _detectIconPath: function() {
          var n = Qt("div", "leaflet-default-icon-path", document.body), l = ll(n, "background-image") || ll(n, "backgroundImage");
          if (document.body.removeChild(n), l = this._stripUrl(l), l)
            return l;
          var s = document.querySelector('link[href$="leaflet.css"]');
          return s ? s.href.substring(0, s.href.length - 11 - 1) : "";
        }
      }), Ps = sn.extend({
        initialize: function(n) {
          this._marker = n;
        },
        addHooks: function() {
          var n = this._marker._icon;
          this._draggable || (this._draggable = new Ye(n, n, !0)), this._draggable.on({
            dragstart: this._onDragStart,
            predrag: this._onPreDrag,
            drag: this._onDrag,
            dragend: this._onDragEnd
          }, this).enable(), Mt(n, "leaflet-marker-draggable");
        },
        removeHooks: function() {
          this._draggable.off({
            dragstart: this._onDragStart,
            predrag: this._onPreDrag,
            drag: this._onDrag,
            dragend: this._onDragEnd
          }, this).disable(), this._marker._icon && se(this._marker._icon, "leaflet-marker-draggable");
        },
        moved: function() {
          return this._draggable && this._draggable._moved;
        },
        _adjustPan: function(n) {
          var l = this._marker, s = l._map, c = this._marker.options.autoPanSpeed, h = this._marker.options.autoPanPadding, v = fi(l._icon), b = s.getPixelBounds(), C = s.getPixelOrigin(), B = Yt(
            b.min._subtract(C).add(h),
            b.max._subtract(C).subtract(h)
          );
          if (!B.contains(v)) {
            var I = lt(
              (Math.max(B.max.x, v.x) - B.max.x) / (b.max.x - B.max.x) - (Math.min(B.min.x, v.x) - B.min.x) / (b.min.x - B.min.x),
              (Math.max(B.max.y, v.y) - B.max.y) / (b.max.y - B.max.y) - (Math.min(B.min.y, v.y) - B.min.y) / (b.min.y - B.min.y)
            ).multiplyBy(c);
            s.panBy(I, { animate: !1 }), this._draggable._newPos._add(I), this._draggable._startPos._add(I), xe(l._icon, this._draggable._newPos), this._onDrag(n), this._panRequest = yt(this._adjustPan.bind(this, n));
          }
        },
        _onDragStart: function() {
          this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
        },
        _onPreDrag: function(n) {
          this._marker.options.autoPan && (Dt(this._panRequest), this._panRequest = yt(this._adjustPan.bind(this, n)));
        },
        _onDrag: function(n) {
          var l = this._marker, s = l._shadow, c = fi(l._icon), h = l._map.layerPointToLatLng(c);
          s && xe(s, c), l._latlng = h, n.latlng = h, n.oldLatLng = this._oldLatLng, l.fire("move", n).fire("drag", n);
        },
        _onDragEnd: function(n) {
          Dt(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", n);
        }
      }), oo = yn.extend({
        // @section
        // @aka Marker options
        options: {
          // @option icon: Icon = *
          // Icon instance to use for rendering the marker.
          // See [Icon documentation](#L.Icon) for details on how to customize the marker icon.
          // If not specified, a common instance of `L.Icon.Default` is used.
          icon: new dl(),
          // Option inherited from "Interactive layer" abstract class
          interactive: !0,
          // @option keyboard: Boolean = true
          // Whether the marker can be tabbed to with a keyboard and clicked by pressing enter.
          keyboard: !0,
          // @option title: String = ''
          // Text for the browser tooltip that appear on marker hover (no tooltip by default).
          // [Useful for accessibility](https://leafletjs.com/examples/accessibility/#markers-must-be-labelled).
          title: "",
          // @option alt: String = 'Marker'
          // Text for the `alt` attribute of the icon image.
          // [Useful for accessibility](https://leafletjs.com/examples/accessibility/#markers-must-be-labelled).
          alt: "Marker",
          // @option zIndexOffset: Number = 0
          // By default, marker images zIndex is set automatically based on its latitude. Use this option if you want to put the marker on top of all others (or below), specifying a high value like `1000` (or high negative value, respectively).
          zIndexOffset: 0,
          // @option opacity: Number = 1.0
          // The opacity of the marker.
          opacity: 1,
          // @option riseOnHover: Boolean = false
          // If `true`, the marker will get on top of others when you hover the mouse over it.
          riseOnHover: !1,
          // @option riseOffset: Number = 250
          // The z-index offset used for the `riseOnHover` feature.
          riseOffset: 250,
          // @option pane: String = 'markerPane'
          // `Map pane` where the markers icon will be added.
          pane: "markerPane",
          // @option shadowPane: String = 'shadowPane'
          // `Map pane` where the markers shadow will be added.
          shadowPane: "shadowPane",
          // @option bubblingMouseEvents: Boolean = false
          // When `true`, a mouse event on this marker will trigger the same event on the map
          // (unless [`L.DomEvent.stopPropagation`](#domevent-stoppropagation) is used).
          bubblingMouseEvents: !1,
          // @option autoPanOnFocus: Boolean = true
          // When `true`, the map will pan whenever the marker is focused (via
          // e.g. pressing `tab` on the keyboard) to ensure the marker is
          // visible within the map's bounds
          autoPanOnFocus: !0,
          // @section Draggable marker options
          // @option draggable: Boolean = false
          // Whether the marker is draggable with mouse/touch or not.
          draggable: !1,
          // @option autoPan: Boolean = false
          // Whether to pan the map when dragging this marker near its edge or not.
          autoPan: !1,
          // @option autoPanPadding: Point = Point(50, 50)
          // Distance (in pixels to the left/right and to the top/bottom) of the
          // map edge to start panning the map.
          autoPanPadding: [50, 50],
          // @option autoPanSpeed: Number = 10
          // Number of pixels the map should pan by.
          autoPanSpeed: 10
        },
        /* @section
         *
         * In addition to [shared layer methods](#Layer) like `addTo()` and `remove()` and [popup methods](#Popup) like bindPopup() you can also use the following methods:
         */
        initialize: function(n, l) {
          V(this, l), this._latlng = $(n);
        },
        onAdd: function(n) {
          this._zoomAnimated = this._zoomAnimated && n.options.markerZoomAnimation, this._zoomAnimated && n.on("zoomanim", this._animateZoom, this), this._initIcon(), this.update();
        },
        onRemove: function(n) {
          this.dragging && this.dragging.enabled() && (this.options.draggable = !0, this.dragging.removeHooks()), delete this.dragging, this._zoomAnimated && n.off("zoomanim", this._animateZoom, this), this._removeIcon(), this._removeShadow();
        },
        getEvents: function() {
          return {
            zoom: this.update,
            viewreset: this.update
          };
        },
        // @method getLatLng: LatLng
        // Returns the current geographical position of the marker.
        getLatLng: function() {
          return this._latlng;
        },
        // @method setLatLng(latlng: LatLng): this
        // Changes the marker position to the given point.
        setLatLng: function(n) {
          var l = this._latlng;
          return this._latlng = $(n), this.update(), this.fire("move", { oldLatLng: l, latlng: this._latlng });
        },
        // @method setZIndexOffset(offset: Number): this
        // Changes the [zIndex offset](#marker-zindexoffset) of the marker.
        setZIndexOffset: function(n) {
          return this.options.zIndexOffset = n, this.update();
        },
        // @method getIcon: Icon
        // Returns the current icon used by the marker
        getIcon: function() {
          return this.options.icon;
        },
        // @method setIcon(icon: Icon): this
        // Changes the marker icon.
        setIcon: function(n) {
          return this.options.icon = n, this._map && (this._initIcon(), this.update()), this._popup && this.bindPopup(this._popup, this._popup.options), this;
        },
        getElement: function() {
          return this._icon;
        },
        update: function() {
          if (this._icon && this._map) {
            var n = this._map.latLngToLayerPoint(this._latlng).round();
            this._setPos(n);
          }
          return this;
        },
        _initIcon: function() {
          var n = this.options, l = "leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide"), s = n.icon.createIcon(this._icon), c = !1;
          s !== this._icon && (this._icon && this._removeIcon(), c = !0, n.title && (s.title = n.title), s.tagName === "IMG" && (s.alt = n.alt || "")), Mt(s, l), n.keyboard && (s.tabIndex = "0", s.setAttribute("role", "button")), this._icon = s, n.riseOnHover && this.on({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && Tt(s, "focus", this._panOnFocus, this);
          var h = n.icon.createShadow(this._shadow), v = !1;
          h !== this._shadow && (this._removeShadow(), v = !0), h && (Mt(h, l), h.alt = ""), this._shadow = h, n.opacity < 1 && this._updateOpacity(), c && this.getPane().appendChild(this._icon), this._initInteraction(), h && v && this.getPane(n.shadowPane).appendChild(this._shadow);
        },
        _removeIcon: function() {
          this.options.riseOnHover && this.off({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && ne(this._icon, "focus", this._panOnFocus, this), ee(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null;
        },
        _removeShadow: function() {
          this._shadow && ee(this._shadow), this._shadow = null;
        },
        _setPos: function(n) {
          this._icon && xe(this._icon, n), this._shadow && xe(this._shadow, n), this._zIndex = n.y + this.options.zIndexOffset, this._resetZIndex();
        },
        _updateZIndex: function(n) {
          this._icon && (this._icon.style.zIndex = this._zIndex + n);
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center).round();
          this._setPos(l);
        },
        _initInteraction: function() {
          if (this.options.interactive && (Mt(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), Ps)) {
            var n = this.options.draggable;
            this.dragging && (n = this.dragging.enabled(), this.dragging.disable()), this.dragging = new Ps(this), n && this.dragging.enable();
          }
        },
        // @method setOpacity(opacity: Number): this
        // Changes the opacity of the marker.
        setOpacity: function(n) {
          return this.options.opacity = n, this._map && this._updateOpacity(), this;
        },
        _updateOpacity: function() {
          var n = this.options.opacity;
          this._icon && on(this._icon, n), this._shadow && on(this._shadow, n);
        },
        _bringToFront: function() {
          this._updateZIndex(this.options.riseOffset);
        },
        _resetZIndex: function() {
          this._updateZIndex(0);
        },
        _panOnFocus: function() {
          var n = this._map;
          if (n) {
            var l = this.options.icon.options, s = l.iconSize ? lt(l.iconSize) : lt(0, 0), c = l.iconAnchor ? lt(l.iconAnchor) : lt(0, 0);
            n.panInside(this._latlng, {
              paddingTopLeft: c,
              paddingBottomRight: s.subtract(c)
            });
          }
        },
        _getPopupAnchor: function() {
          return this.options.icon.options.popupAnchor;
        },
        _getTooltipAnchor: function() {
          return this.options.icon.options.tooltipAnchor;
        }
      });
      function Uc(n, l) {
        return new oo(n, l);
      }
      var di = yn.extend({
        // @section
        // @aka Path options
        options: {
          // @option stroke: Boolean = true
          // Whether to draw stroke along the path. Set it to `false` to disable borders on polygons or circles.
          stroke: !0,
          // @option color: String = '#3388ff'
          // Stroke color
          color: "#3388ff",
          // @option weight: Number = 3
          // Stroke width in pixels
          weight: 3,
          // @option opacity: Number = 1.0
          // Stroke opacity
          opacity: 1,
          // @option lineCap: String= 'round'
          // A string that defines [shape to be used at the end](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) of the stroke.
          lineCap: "round",
          // @option lineJoin: String = 'round'
          // A string that defines [shape to be used at the corners](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linejoin) of the stroke.
          lineJoin: "round",
          // @option dashArray: String = null
          // A string that defines the stroke [dash pattern](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-dasharray). Doesn't work on `Canvas`-powered layers in [some old browsers](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/setLineDash#Browser_compatibility).
          dashArray: null,
          // @option dashOffset: String = null
          // A string that defines the [distance into the dash pattern to start the dash](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-dashoffset). Doesn't work on `Canvas`-powered layers in [some old browsers](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/setLineDash#Browser_compatibility).
          dashOffset: null,
          // @option fill: Boolean = depends
          // Whether to fill the path with color. Set it to `false` to disable filling on polygons or circles.
          fill: !1,
          // @option fillColor: String = *
          // Fill color. Defaults to the value of the [`color`](#path-color) option
          fillColor: null,
          // @option fillOpacity: Number = 0.2
          // Fill opacity.
          fillOpacity: 0.2,
          // @option fillRule: String = 'evenodd'
          // A string that defines [how the inside of a shape](https://developer.mozilla.org/docs/Web/SVG/Attribute/fill-rule) is determined.
          fillRule: "evenodd",
          // className: '',
          // Option inherited from "Interactive layer" abstract class
          interactive: !0,
          // @option bubblingMouseEvents: Boolean = true
          // When `true`, a mouse event on this path will trigger the same event on the map
          // (unless [`L.DomEvent.stopPropagation`](#domevent-stoppropagation) is used).
          bubblingMouseEvents: !0
        },
        beforeAdd: function(n) {
          this._renderer = n.getRenderer(this);
        },
        onAdd: function() {
          this._renderer._initPath(this), this._reset(), this._renderer._addPath(this);
        },
        onRemove: function() {
          this._renderer._removePath(this);
        },
        // @method redraw(): this
        // Redraws the layer. Sometimes useful after you changed the coordinates that the path uses.
        redraw: function() {
          return this._map && this._renderer._updatePath(this), this;
        },
        // @method setStyle(style: Path options): this
        // Changes the appearance of a Path based on the options in the `Path options` object.
        setStyle: function(n) {
          return V(this, n), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && n && Object.prototype.hasOwnProperty.call(n, "weight") && this._updateBounds()), this;
        },
        // @method bringToFront(): this
        // Brings the layer to the top of all path layers.
        bringToFront: function() {
          return this._renderer && this._renderer._bringToFront(this), this;
        },
        // @method bringToBack(): this
        // Brings the layer to the bottom of all path layers.
        bringToBack: function() {
          return this._renderer && this._renderer._bringToBack(this), this;
        },
        getElement: function() {
          return this._path;
        },
        _reset: function() {
          this._project(), this._update();
        },
        _clickTolerance: function() {
          return (this.options.stroke ? this.options.weight / 2 : 0) + (this._renderer.options.tolerance || 0);
        }
      }), ma = di.extend({
        // @section
        // @aka CircleMarker options
        options: {
          fill: !0,
          // @option radius: Number = 10
          // Radius of the circle marker, in pixels
          radius: 10
        },
        initialize: function(n, l) {
          V(this, l), this._latlng = $(n), this._radius = this.options.radius;
        },
        // @method setLatLng(latLng: LatLng): this
        // Sets the position of a circle marker to a new location.
        setLatLng: function(n) {
          var l = this._latlng;
          return this._latlng = $(n), this.redraw(), this.fire("move", { oldLatLng: l, latlng: this._latlng });
        },
        // @method getLatLng(): LatLng
        // Returns the current geographical position of the circle marker
        getLatLng: function() {
          return this._latlng;
        },
        // @method setRadius(radius: Number): this
        // Sets the radius of a circle marker. Units are in pixels.
        setRadius: function(n) {
          return this.options.radius = this._radius = n, this.redraw();
        },
        // @method getRadius(): Number
        // Returns the current radius of the circle
        getRadius: function() {
          return this._radius;
        },
        setStyle: function(n) {
          var l = n && n.radius || this._radius;
          return di.prototype.setStyle.call(this, n), this.setRadius(l), this;
        },
        _project: function() {
          this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds();
        },
        _updateBounds: function() {
          var n = this._radius, l = this._radiusY || n, s = this._clickTolerance(), c = [n + s, l + s];
          this._pxBounds = new Lt(this._point.subtract(c), this._point.add(c));
        },
        _update: function() {
          this._map && this._updatePath();
        },
        _updatePath: function() {
          this._renderer._updateCircle(this);
        },
        _empty: function() {
          return this._radius && !this._renderer._bounds.intersects(this._pxBounds);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n) {
          return n.distanceTo(this._point) <= this._radius + this._clickTolerance();
        }
      });
      function ml(n, l) {
        return new ma(n, l);
      }
      var yr = ma.extend({
        initialize: function(n, l, s) {
          if (typeof l == "number" && (l = _({}, s, { radius: l })), V(this, l), this._latlng = $(n), isNaN(this.options.radius))
            throw new Error("Circle radius cannot be NaN");
          this._mRadius = this.options.radius;
        },
        // @method setRadius(radius: Number): this
        // Sets the radius of a circle. Units are in meters.
        setRadius: function(n) {
          return this._mRadius = n, this.redraw();
        },
        // @method getRadius(): Number
        // Returns the current radius of a circle. Units are in meters.
        getRadius: function() {
          return this._mRadius;
        },
        // @method getBounds(): LatLngBounds
        // Returns the `LatLngBounds` of the path.
        getBounds: function() {
          var n = [this._radius, this._radiusY || this._radius];
          return new re(
            this._map.layerPointToLatLng(this._point.subtract(n)),
            this._map.layerPointToLatLng(this._point.add(n))
          );
        },
        setStyle: di.prototype.setStyle,
        _project: function() {
          var n = this._latlng.lng, l = this._latlng.lat, s = this._map, c = s.options.crs;
          if (c.distance === Ot.distance) {
            var h = Math.PI / 180, v = this._mRadius / Ot.R / h, b = s.project([l + v, n]), C = s.project([l - v, n]), B = b.add(C).divideBy(2), I = s.unproject(B).lat, rt = Math.acos((Math.cos(v * h) - Math.sin(l * h) * Math.sin(I * h)) / (Math.cos(l * h) * Math.cos(I * h))) / h;
            (isNaN(rt) || rt === 0) && (rt = v / Math.cos(Math.PI / 180 * l)), this._point = B.subtract(s.getPixelOrigin()), this._radius = isNaN(rt) ? 0 : B.x - s.project([I, n - rt]).x, this._radiusY = B.y - b.y;
          } else {
            var wt = c.unproject(c.project(this._latlng).subtract([this._mRadius, 0]));
            this._point = s.latLngToLayerPoint(this._latlng), this._radius = this._point.x - s.latLngToLayerPoint(wt).x;
          }
          this._updateBounds();
        }
      });
      function qs(n, l, s) {
        return new yr(n, l, s);
      }
      var kn = di.extend({
        // @section
        // @aka Polyline options
        options: {
          // @option smoothFactor: Number = 1.0
          // How much to simplify the polyline on each zoom level. More means
          // better performance and smoother look, and less means more accurate representation.
          smoothFactor: 1,
          // @option noClip: Boolean = false
          // Disable polyline clipping.
          noClip: !1
        },
        initialize: function(n, l) {
          V(this, l), this._setLatLngs(n);
        },
        // @method getLatLngs(): LatLng[]
        // Returns an array of the points in the path, or nested arrays of points in case of multi-polyline.
        getLatLngs: function() {
          return this._latlngs;
        },
        // @method setLatLngs(latlngs: LatLng[]): this
        // Replaces all the points in the polyline with the given array of geographical points.
        setLatLngs: function(n) {
          return this._setLatLngs(n), this.redraw();
        },
        // @method isEmpty(): Boolean
        // Returns `true` if the Polyline has no LatLngs.
        isEmpty: function() {
          return !this._latlngs.length;
        },
        // @method closestLayerPoint(p: Point): Point
        // Returns the point closest to `p` on the Polyline.
        closestLayerPoint: function(n) {
          for (var l = 1 / 0, s = null, c = hl, h, v, b = 0, C = this._parts.length; b < C; b++)
            for (var B = this._parts[b], I = 1, rt = B.length; I < rt; I++) {
              h = B[I - 1], v = B[I];
              var wt = c(n, h, v, !0);
              wt < l && (l = wt, s = c(n, h, v));
            }
          return s && (s.distance = Math.sqrt(l)), s;
        },
        // @method getCenter(): LatLng
        // Returns the center ([centroid](https://en.wikipedia.org/wiki/Centroid)) of the polyline.
        getCenter: function() {
          if (!this._map)
            throw new Error("Must add layer to map before using getCenter()");
          return Hs(this._defaultShape(), this._map.options.crs);
        },
        // @method getBounds(): LatLngBounds
        // Returns the `LatLngBounds` of the path.
        getBounds: function() {
          return this._bounds;
        },
        // @method addLatLng(latlng: LatLng, latlngs?: LatLng[]): this
        // Adds a given point to the polyline. By default, adds to the first ring of
        // the polyline in case of a multi-polyline, but can be overridden by passing
        // a specific ring as a LatLng array (that you can earlier access with [`getLatLngs`](#polyline-getlatlngs)).
        addLatLng: function(n, l) {
          return l = l || this._defaultShape(), n = $(n), l.push(n), this._bounds.extend(n), this.redraw();
        },
        _setLatLngs: function(n) {
          this._bounds = new re(), this._latlngs = this._convertLatLngs(n);
        },
        _defaultShape: function() {
          return _n(this._latlngs) ? this._latlngs : this._latlngs[0];
        },
        // recursively convert latlngs input into actual LatLng instances; calculate bounds along the way
        _convertLatLngs: function(n) {
          for (var l = [], s = _n(n), c = 0, h = n.length; c < h; c++)
            s ? (l[c] = $(n[c]), this._bounds.extend(l[c])) : l[c] = this._convertLatLngs(n[c]);
          return l;
        },
        _project: function() {
          var n = new Lt();
          this._rings = [], this._projectLatlngs(this._latlngs, this._rings, n), this._bounds.isValid() && n.isValid() && (this._rawPxBounds = n, this._updateBounds());
        },
        _updateBounds: function() {
          var n = this._clickTolerance(), l = new J(n, n);
          this._rawPxBounds && (this._pxBounds = new Lt([
            this._rawPxBounds.min.subtract(l),
            this._rawPxBounds.max.add(l)
          ]));
        },
        // recursively turns latlngs into a set of rings with projected coordinates
        _projectLatlngs: function(n, l, s) {
          var c = n[0] instanceof H, h = n.length, v, b;
          if (c) {
            for (b = [], v = 0; v < h; v++)
              b[v] = this._map.latLngToLayerPoint(n[v]), s.extend(b[v]);
            l.push(b);
          } else
            for (v = 0; v < h; v++)
              this._projectLatlngs(n[v], l, s);
        },
        // clip polyline by renderer bounds so that we have less to render for performance
        _clipPoints: function() {
          var n = this._renderer._bounds;
          if (this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(n))) {
            if (this.options.noClip) {
              this._parts = this._rings;
              return;
            }
            var l = this._parts, s, c, h, v, b, C, B;
            for (s = 0, h = 0, v = this._rings.length; s < v; s++)
              for (B = this._rings[s], c = 0, b = B.length; c < b - 1; c++)
                C = ao(B[c], B[c + 1], n, c, !0), C && (l[h] = l[h] || [], l[h].push(C[0]), (C[1] !== B[c + 1] || c === b - 2) && (l[h].push(C[1]), h++));
          }
        },
        // simplify each clipped part of the polyline for performance
        _simplifyPoints: function() {
          for (var n = this._parts, l = this.options.smoothFactor, s = 0, c = n.length; s < c; s++)
            n[s] = no(n[s], l);
        },
        _update: function() {
          this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath());
        },
        _updatePath: function() {
          this._renderer._updatePoly(this);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n, l) {
          var s, c, h, v, b, C, B = this._clickTolerance();
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (s = 0, v = this._parts.length; s < v; s++)
            for (C = this._parts[s], c = 0, b = C.length, h = b - 1; c < b; h = c++)
              if (!(!l && c === 0) && fa(n, C[h], C[c]) <= B)
                return !0;
          return !1;
        }
      });
      function Ys(n, l) {
        return new kn(n, l);
      }
      kn._flat = pr;
      var ji = kn.extend({
        options: {
          fill: !0
        },
        isEmpty: function() {
          return !this._latlngs.length || !this._latlngs[0].length;
        },
        // @method getCenter(): LatLng
        // Returns the center ([centroid](http://en.wikipedia.org/wiki/Centroid)) of the Polygon.
        getCenter: function() {
          if (!this._map)
            throw new Error("Must add layer to map before using getCenter()");
          return ca(this._defaultShape(), this._map.options.crs);
        },
        _convertLatLngs: function(n) {
          var l = kn.prototype._convertLatLngs.call(this, n), s = l.length;
          return s >= 2 && l[0] instanceof H && l[0].equals(l[s - 1]) && l.pop(), l;
        },
        _setLatLngs: function(n) {
          kn.prototype._setLatLngs.call(this, n), _n(this._latlngs) && (this._latlngs = [this._latlngs]);
        },
        _defaultShape: function() {
          return _n(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0];
        },
        _clipPoints: function() {
          var n = this._renderer._bounds, l = this.options.weight, s = new J(l, l);
          if (n = new Lt(n.min.subtract(s), n.max.add(s)), this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(n))) {
            if (this.options.noClip) {
              this._parts = this._rings;
              return;
            }
            for (var c = 0, h = this._rings.length, v; c < h; c++)
              v = fl(this._rings[c], n, !0), v.length && this._parts.push(v);
          }
        },
        _updatePath: function() {
          this._renderer._updatePoly(this, !0);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n) {
          var l = !1, s, c, h, v, b, C, B, I;
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (v = 0, B = this._parts.length; v < B; v++)
            for (s = this._parts[v], b = 0, I = s.length, C = I - 1; b < I; C = b++)
              c = s[b], h = s[C], c.y > n.y != h.y > n.y && n.x < (h.x - c.x) * (n.y - c.y) / (h.y - c.y) + c.x && (l = !l);
          return l || kn.prototype._containsPoint.call(this, n, !0);
        }
      });
      function Gs(n, l) {
        return new ji(n, l);
      }
      var Je = ti.extend({
        /* @section
         * @aka GeoJSON options
         *
         * @option pointToLayer: Function = *
         * A `Function` defining how GeoJSON points spawn Leaflet layers. It is internally
         * called when data is added, passing the GeoJSON point feature and its `LatLng`.
         * The default is to spawn a default `Marker`:
         * ```js
         * function(geoJsonPoint, latlng) {
         * 	return L.marker(latlng);
         * }
         * ```
         *
         * @option style: Function = *
         * A `Function` defining the `Path options` for styling GeoJSON lines and polygons,
         * called internally when data is added.
         * The default value is to not override any defaults:
         * ```js
         * function (geoJsonFeature) {
         * 	return {}
         * }
         * ```
         *
         * @option onEachFeature: Function = *
         * A `Function` that will be called once for each created `Feature`, after it has
         * been created and styled. Useful for attaching events and popups to features.
         * The default is to do nothing with the newly created layers:
         * ```js
         * function (feature, layer) {}
         * ```
         *
         * @option filter: Function = *
         * A `Function` that will be used to decide whether to include a feature or not.
         * The default is to include all features:
         * ```js
         * function (geoJsonFeature) {
         * 	return true;
         * }
         * ```
         * Note: dynamically changing the `filter` option will have effect only on newly
         * added data. It will _not_ re-evaluate already included features.
         *
         * @option coordsToLatLng: Function = *
         * A `Function` that will be used for converting GeoJSON coordinates to `LatLng`s.
         * The default is the `coordsToLatLng` static method.
         *
         * @option markersInheritOptions: Boolean = false
         * Whether default Markers for "Point" type Features inherit from group options.
         */
        initialize: function(n, l) {
          V(this, l), this._layers = {}, n && this.addData(n);
        },
        // @method addData( <GeoJSON> data ): this
        // Adds a GeoJSON object to the layer.
        addData: function(n) {
          var l = st(n) ? n : n.features, s, c, h;
          if (l) {
            for (s = 0, c = l.length; s < c; s++)
              h = l[s], (h.geometries || h.geometry || h.features || h.coordinates) && this.addData(h);
            return this;
          }
          var v = this.options;
          if (v.filter && !v.filter(n))
            return this;
          var b = ro(n, v);
          return b ? (b.feature = uo(n), b.defaultOptions = b.options, this.resetStyle(b), v.onEachFeature && v.onEachFeature(n, b), this.addLayer(b)) : this;
        },
        // @method resetStyle( <Path> layer? ): this
        // Resets the given vector layer's style to the original GeoJSON style, useful for resetting style after hover events.
        // If `layer` is omitted, the style of all features in the current layer is reset.
        resetStyle: function(n) {
          return n === void 0 ? this.eachLayer(this.resetStyle, this) : (n.options = _({}, n.defaultOptions), this._setLayerStyle(n, this.options.style), this);
        },
        // @method setStyle( <Function> style ): this
        // Changes styles of GeoJSON vector layers with the given style function.
        setStyle: function(n) {
          return this.eachLayer(function(l) {
            this._setLayerStyle(l, n);
          }, this);
        },
        _setLayerStyle: function(n, l) {
          n.setStyle && (typeof l == "function" && (l = l(n.feature)), n.setStyle(l));
        }
      });
      function ro(n, l) {
        var s = n.type === "Feature" ? n.geometry : n, c = s ? s.coordinates : null, h = [], v = l && l.pointToLayer, b = l && l.coordsToLatLng || br, C, B, I, rt;
        if (!c && !s)
          return null;
        switch (s.type) {
          case "Point":
            return C = b(c), Vs(v, n, C, l);
          case "MultiPoint":
            for (I = 0, rt = c.length; I < rt; I++)
              C = b(c[I]), h.push(Vs(v, n, C, l));
            return new ti(h);
          case "LineString":
          case "MultiLineString":
            return B = pl(c, s.type === "LineString" ? 0 : 1, b), new kn(B, l);
          case "Polygon":
          case "MultiPolygon":
            return B = pl(c, s.type === "Polygon" ? 1 : 2, b), new ji(B, l);
          case "GeometryCollection":
            for (I = 0, rt = s.geometries.length; I < rt; I++) {
              var wt = ro({
                geometry: s.geometries[I],
                type: "Feature",
                properties: n.properties
              }, l);
              wt && h.push(wt);
            }
            return new ti(h);
          case "FeatureCollection":
            for (I = 0, rt = s.features.length; I < rt; I++) {
              var Ct = ro(s.features[I], l);
              Ct && h.push(Ct);
            }
            return new ti(h);
          default:
            throw new Error("Invalid GeoJSON object.");
        }
      }
      function Vs(n, l, s, c) {
        return n ? n(l, s) : new oo(s, c && c.markersInheritOptions && c);
      }
      function br(n) {
        return new H(n[1], n[0], n[2]);
      }
      function pl(n, l, s) {
        for (var c = [], h = 0, v = n.length, b; h < v; h++)
          b = l ? pl(n[h], l - 1, s) : (s || br)(n[h]), c.push(b);
        return c;
      }
      function so(n, l) {
        return n = $(n), n.alt !== void 0 ? [Z(n.lng, l), Z(n.lat, l), Z(n.alt, l)] : [Z(n.lng, l), Z(n.lat, l)];
      }
      function mi(n, l, s, c) {
        for (var h = [], v = 0, b = n.length; v < b; v++)
          h.push(l ? mi(n[v], _n(n[v]) ? 0 : l - 1, s, c) : so(n[v], c));
        return !l && s && h.length > 0 && h.push(h[0].slice()), h;
      }
      function Hn(n, l) {
        return n.feature ? _({}, n.feature, { geometry: l }) : uo(l);
      }
      function uo(n) {
        return n.type === "Feature" || n.type === "FeatureCollection" ? n : {
          type: "Feature",
          properties: {},
          geometry: n
        };
      }
      var pa = {
        toGeoJSON: function(n) {
          return Hn(this, {
            type: "Point",
            coordinates: so(this.getLatLng(), n)
          });
        }
      };
      oo.include(pa), yr.include(pa), ma.include(pa), kn.include({
        toGeoJSON: function(n) {
          var l = !_n(this._latlngs), s = mi(this._latlngs, l ? 1 : 0, !1, n);
          return Hn(this, {
            type: (l ? "Multi" : "") + "LineString",
            coordinates: s
          });
        }
      }), ji.include({
        toGeoJSON: function(n) {
          var l = !_n(this._latlngs), s = l && !_n(this._latlngs[0]), c = mi(this._latlngs, s ? 2 : l ? 1 : 0, !0, n);
          return l || (c = [c]), Hn(this, {
            type: (s ? "Multi" : "") + "Polygon",
            coordinates: c
          });
        }
      }), ha.include({
        toMultiPoint: function(n) {
          var l = [];
          return this.eachLayer(function(s) {
            l.push(s.toGeoJSON(n).geometry.coordinates);
          }), Hn(this, {
            type: "MultiPoint",
            coordinates: l
          });
        },
        // @method toGeoJSON(precision?: Number|false): Object
        // Coordinates values are rounded with [`formatNum`](#util-formatnum) function with given `precision`.
        // Returns a [`GeoJSON`](https://en.wikipedia.org/wiki/GeoJSON) representation of the layer group (as a GeoJSON `FeatureCollection`, `GeometryCollection`, or `MultiPoint`).
        toGeoJSON: function(n) {
          var l = this.feature && this.feature.geometry && this.feature.geometry.type;
          if (l === "MultiPoint")
            return this.toMultiPoint(n);
          var s = l === "GeometryCollection", c = [];
          return this.eachLayer(function(h) {
            if (h.toGeoJSON) {
              var v = h.toGeoJSON(n);
              if (s)
                c.push(v.geometry);
              else {
                var b = uo(v);
                b.type === "FeatureCollection" ? c.push.apply(c, b.features) : c.push(b);
              }
            }
          }), s ? Hn(this, {
            geometries: c,
            type: "GeometryCollection"
          }) : {
            type: "FeatureCollection",
            features: c
          };
        }
      });
      function xr(n, l) {
        return new Je(n, l);
      }
      var Xs = xr, ga = yn.extend({
        // @section
        // @aka ImageOverlay options
        options: {
          // @option opacity: Number = 1.0
          // The opacity of the image overlay.
          opacity: 1,
          // @option alt: String = ''
          // Text for the `alt` attribute of the image (useful for accessibility).
          alt: "",
          // @option interactive: Boolean = false
          // If `true`, the image overlay will emit [mouse events](#interactive-layer) when clicked or hovered.
          interactive: !1,
          // @option crossOrigin: Boolean|String = false
          // Whether the crossOrigin attribute will be added to the image.
          // If a String is provided, the image will have its crossOrigin attribute set to the String provided. This is needed if you want to access image pixel data.
          // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
          crossOrigin: !1,
          // @option errorOverlayUrl: String = ''
          // URL to the overlay image to show in place of the overlay that failed to load.
          errorOverlayUrl: "",
          // @option zIndex: Number = 1
          // The explicit [zIndex](https://developer.mozilla.org/docs/Web/CSS/CSS_Positioning/Understanding_z_index) of the overlay layer.
          zIndex: 1,
          // @option className: String = ''
          // A custom class name to assign to the image. Empty by default.
          className: ""
        },
        initialize: function(n, l, s) {
          this._url = n, this._bounds = w(l), V(this, s);
        },
        onAdd: function() {
          this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (Mt(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset();
        },
        onRemove: function() {
          ee(this._image), this.options.interactive && this.removeInteractiveTarget(this._image);
        },
        // @method setOpacity(opacity: Number): this
        // Sets the opacity of the overlay.
        setOpacity: function(n) {
          return this.options.opacity = n, this._image && this._updateOpacity(), this;
        },
        setStyle: function(n) {
          return n.opacity && this.setOpacity(n.opacity), this;
        },
        // @method bringToFront(): this
        // Brings the layer to the top of all overlays.
        bringToFront: function() {
          return this._map && Jn(this._image), this;
        },
        // @method bringToBack(): this
        // Brings the layer to the bottom of all overlays.
        bringToBack: function() {
          return this._map && dn(this._image), this;
        },
        // @method setUrl(url: String): this
        // Changes the URL of the image.
        setUrl: function(n) {
          return this._url = n, this._image && (this._image.src = n), this;
        },
        // @method setBounds(bounds: LatLngBounds): this
        // Update the bounds that this ImageOverlay covers
        setBounds: function(n) {
          return this._bounds = w(n), this._map && this._reset(), this;
        },
        getEvents: function() {
          var n = {
            zoom: this._reset,
            viewreset: this._reset
          };
          return this._zoomAnimated && (n.zoomanim = this._animateZoom), n;
        },
        // @method setZIndex(value: Number): this
        // Changes the [zIndex](#imageoverlay-zindex) of the image overlay.
        setZIndex: function(n) {
          return this.options.zIndex = n, this._updateZIndex(), this;
        },
        // @method getBounds(): LatLngBounds
        // Get the bounds that this ImageOverlay covers
        getBounds: function() {
          return this._bounds;
        },
        // @method getElement(): HTMLElement
        // Returns the instance of [`HTMLImageElement`](https://developer.mozilla.org/docs/Web/API/HTMLImageElement)
        // used by this overlay.
        getElement: function() {
          return this._image;
        },
        _initImage: function() {
          var n = this._url.tagName === "IMG", l = this._image = n ? this._url : Qt("img");
          if (Mt(l, "leaflet-image-layer"), this._zoomAnimated && Mt(l, "leaflet-zoom-animated"), this.options.className && Mt(l, this.options.className), l.onselectstart = T, l.onmousemove = T, l.onload = E(this.fire, this, "load"), l.onerror = E(this._overlayOnError, this, "error"), (this.options.crossOrigin || this.options.crossOrigin === "") && (l.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), n) {
            this._url = l.src;
            return;
          }
          l.src = this._url, l.alt = this.options.alt;
        },
        _animateZoom: function(n) {
          var l = this._map.getZoomScale(n.zoom), s = this._map._latLngBoundsToNewLayerBounds(this._bounds, n.zoom, n.center).min;
          mn(this._image, s, l);
        },
        _reset: function() {
          var n = this._image, l = new Lt(
            this._map.latLngToLayerPoint(this._bounds.getNorthWest()),
            this._map.latLngToLayerPoint(this._bounds.getSouthEast())
          ), s = l.getSize();
          xe(n, l.min), n.style.width = s.x + "px", n.style.height = s.y + "px";
        },
        _updateOpacity: function() {
          on(this._image, this.options.opacity);
        },
        _updateZIndex: function() {
          this._image && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._image.style.zIndex = this.options.zIndex);
        },
        _overlayOnError: function() {
          this.fire("error");
          var n = this.options.errorOverlayUrl;
          n && this._url !== n && (this._url = n, this._image.src = n);
        },
        // @method getCenter(): LatLng
        // Returns the center of the ImageOverlay.
        getCenter: function() {
          return this._bounds.getCenter();
        }
      }), Sr = function(n, l, s) {
        return new ga(n, l, s);
      }, Tr = ga.extend({
        // @section
        // @aka VideoOverlay options
        options: {
          // @option autoplay: Boolean = true
          // Whether the video starts playing automatically when loaded.
          // On some browsers autoplay will only work with `muted: true`
          autoplay: !0,
          // @option loop: Boolean = true
          // Whether the video will loop back to the beginning when played.
          loop: !0,
          // @option keepAspectRatio: Boolean = true
          // Whether the video will save aspect ratio after the projection.
          // Relevant for supported browsers. See [browser compatibility](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)
          keepAspectRatio: !0,
          // @option muted: Boolean = false
          // Whether the video starts on mute when loaded.
          muted: !1,
          // @option playsInline: Boolean = true
          // Mobile browsers will play the video right where it is instead of open it up in fullscreen mode.
          playsInline: !0
        },
        _initImage: function() {
          var n = this._url.tagName === "VIDEO", l = this._image = n ? this._url : Qt("video");
          if (Mt(l, "leaflet-image-layer"), this._zoomAnimated && Mt(l, "leaflet-zoom-animated"), this.options.className && Mt(l, this.options.className), l.onselectstart = T, l.onmousemove = T, l.onloadeddata = E(this.fire, this, "load"), n) {
            for (var s = l.getElementsByTagName("source"), c = [], h = 0; h < s.length; h++)
              c.push(s[h].src);
            this._url = s.length > 0 ? c : [l.src];
            return;
          }
          st(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(l.style, "objectFit") && (l.style.objectFit = "fill"), l.autoplay = !!this.options.autoplay, l.loop = !!this.options.loop, l.muted = !!this.options.muted, l.playsInline = !!this.options.playsInline;
          for (var v = 0; v < this._url.length; v++) {
            var b = Qt("source");
            b.src = this._url[v], l.appendChild(b);
          }
        }
        // @method getElement(): HTMLVideoElement
        // Returns the instance of [`HTMLVideoElement`](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement)
        // used by this overlay.
      });
      function Qs(n, l, s) {
        return new Tr(n, l, s);
      }
      var wr = ga.extend({
        _initImage: function() {
          var n = this._image = this._url;
          Mt(n, "leaflet-image-layer"), this._zoomAnimated && Mt(n, "leaflet-zoom-animated"), this.options.className && Mt(n, this.options.className), n.onselectstart = T, n.onmousemove = T;
        }
        // @method getElement(): SVGElement
        // Returns the instance of [`SVGElement`](https://developer.mozilla.org/docs/Web/API/SVGElement)
        // used by this overlay.
      });
      function kc(n, l, s) {
        return new wr(n, l, s);
      }
      var Zn = yn.extend({
        // @section
        // @aka DivOverlay options
        options: {
          // @option interactive: Boolean = false
          // If true, the popup/tooltip will listen to the mouse events.
          interactive: !1,
          // @option offset: Point = Point(0, 0)
          // The offset of the overlay position.
          offset: [0, 0],
          // @option className: String = ''
          // A custom CSS class name to assign to the overlay.
          className: "",
          // @option pane: String = undefined
          // `Map pane` where the overlay will be added.
          pane: void 0,
          // @option content: String|HTMLElement|Function = ''
          // Sets the HTML content of the overlay while initializing. If a function is passed the source layer will be
          // passed to the function. The function should return a `String` or `HTMLElement` to be used in the overlay.
          content: ""
        },
        initialize: function(n, l) {
          n && (n instanceof H || st(n)) ? (this._latlng = $(n), V(this, l)) : (V(this, n), this._source = l), this.options.content && (this._content = this.options.content);
        },
        // @method openOn(map: Map): this
        // Adds the overlay to the map.
        // Alternative to `map.openPopup(popup)`/`.openTooltip(tooltip)`.
        openOn: function(n) {
          return n = arguments.length ? n : this._source._map, n.hasLayer(this) || n.addLayer(this), this;
        },
        // @method close(): this
        // Closes the overlay.
        // Alternative to `map.closePopup(popup)`/`.closeTooltip(tooltip)`
        // and `layer.closePopup()`/`.closeTooltip()`.
        close: function() {
          return this._map && this._map.removeLayer(this), this;
        },
        // @method toggle(layer?: Layer): this
        // Opens or closes the overlay bound to layer depending on its current state.
        // Argument may be omitted only for overlay bound to layer.
        // Alternative to `layer.togglePopup()`/`.toggleTooltip()`.
        toggle: function(n) {
          return this._map ? this.close() : (arguments.length ? this._source = n : n = this._source, this._prepareOpen(), this.openOn(n._map)), this;
        },
        onAdd: function(n) {
          this._zoomAnimated = n._zoomAnimated, this._container || this._initLayout(), n._fadeAnimated && on(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), n._fadeAnimated && on(this._container, 1), this.bringToFront(), this.options.interactive && (Mt(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
        },
        onRemove: function(n) {
          n._fadeAnimated ? (on(this._container, 0), this._removeTimeout = setTimeout(E(ee, void 0, this._container), 200)) : ee(this._container), this.options.interactive && (se(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
        },
        // @namespace DivOverlay
        // @method getLatLng: LatLng
        // Returns the geographical point of the overlay.
        getLatLng: function() {
          return this._latlng;
        },
        // @method setLatLng(latlng: LatLng): this
        // Sets the geographical point where the overlay will open.
        setLatLng: function(n) {
          return this._latlng = $(n), this._map && (this._updatePosition(), this._adjustPan()), this;
        },
        // @method getContent: String|HTMLElement
        // Returns the content of the overlay.
        getContent: function() {
          return this._content;
        },
        // @method setContent(htmlContent: String|HTMLElement|Function): this
        // Sets the HTML content of the overlay. If a function is passed the source layer will be passed to the function.
        // The function should return a `String` or `HTMLElement` to be used in the overlay.
        setContent: function(n) {
          return this._content = n, this.update(), this;
        },
        // @method getElement: String|HTMLElement
        // Returns the HTML container of the overlay.
        getElement: function() {
          return this._container;
        },
        // @method update: null
        // Updates the overlay content, layout and position. Useful for updating the overlay after something inside changed, e.g. image loaded.
        update: function() {
          this._map && (this._container.style.visibility = "hidden", this._updateContent(), this._updateLayout(), this._updatePosition(), this._container.style.visibility = "", this._adjustPan());
        },
        getEvents: function() {
          var n = {
            zoom: this._updatePosition,
            viewreset: this._updatePosition
          };
          return this._zoomAnimated && (n.zoomanim = this._animateZoom), n;
        },
        // @method isOpen: Boolean
        // Returns `true` when the overlay is visible on the map.
        isOpen: function() {
          return !!this._map && this._map.hasLayer(this);
        },
        // @method bringToFront: this
        // Brings this overlay in front of other overlays (in the same map pane).
        bringToFront: function() {
          return this._map && Jn(this._container), this;
        },
        // @method bringToBack: this
        // Brings this overlay to the back of other overlays (in the same map pane).
        bringToBack: function() {
          return this._map && dn(this._container), this;
        },
        // prepare bound overlay to open: update latlng pos / content source (for FeatureGroup)
        _prepareOpen: function(n) {
          var l = this._source;
          if (!l._map)
            return !1;
          if (l instanceof ti) {
            l = null;
            var s = this._source._layers;
            for (var c in s)
              if (s[c]._map) {
                l = s[c];
                break;
              }
            if (!l)
              return !1;
            this._source = l;
          }
          if (!n)
            if (l.getCenter)
              n = l.getCenter();
            else if (l.getLatLng)
              n = l.getLatLng();
            else if (l.getBounds)
              n = l.getBounds().getCenter();
            else
              throw new Error("Unable to get source layer LatLng.");
          return this.setLatLng(n), this._map && this.update(), !0;
        },
        _updateContent: function() {
          if (this._content) {
            var n = this._contentNode, l = typeof this._content == "function" ? this._content(this._source || this) : this._content;
            if (typeof l == "string")
              n.innerHTML = l;
            else {
              for (; n.hasChildNodes(); )
                n.removeChild(n.firstChild);
              n.appendChild(l);
            }
            this.fire("contentupdate");
          }
        },
        _updatePosition: function() {
          if (this._map) {
            var n = this._map.latLngToLayerPoint(this._latlng), l = lt(this.options.offset), s = this._getAnchor();
            this._zoomAnimated ? xe(this._container, n.add(s)) : l = l.add(n).add(s);
            var c = this._containerBottom = -l.y, h = this._containerLeft = -Math.round(this._containerWidth / 2) + l.x;
            this._container.style.bottom = c + "px", this._container.style.left = h + "px";
          }
        },
        _getAnchor: function() {
          return [0, 0];
        }
      });
      Bt.include({
        _initOverlay: function(n, l, s, c) {
          var h = l;
          return h instanceof n || (h = new n(c).setContent(l)), s && h.setLatLng(s), h;
        }
      }), yn.include({
        _initOverlay: function(n, l, s, c) {
          var h = s;
          return h instanceof n ? (V(h, c), h._source = this) : (h = l && !c ? l : new n(c, this), h.setContent(s)), h;
        }
      });
      var co = Zn.extend({
        // @section
        // @aka Popup options
        options: {
          // @option pane: String = 'popupPane'
          // `Map pane` where the popup will be added.
          pane: "popupPane",
          // @option offset: Point = Point(0, 7)
          // The offset of the popup position.
          offset: [0, 7],
          // @option maxWidth: Number = 300
          // Max width of the popup, in pixels.
          maxWidth: 300,
          // @option minWidth: Number = 50
          // Min width of the popup, in pixels.
          minWidth: 50,
          // @option maxHeight: Number = null
          // If set, creates a scrollable container of the given height
          // inside a popup if its content exceeds it.
          // The scrollable container can be styled using the
          // `leaflet-popup-scrolled` CSS class selector.
          maxHeight: null,
          // @option autoPan: Boolean = true
          // Set it to `false` if you don't want the map to do panning animation
          // to fit the opened popup.
          autoPan: !0,
          // @option autoPanPaddingTopLeft: Point = null
          // The margin between the popup and the top left corner of the map
          // view after autopanning was performed.
          autoPanPaddingTopLeft: null,
          // @option autoPanPaddingBottomRight: Point = null
          // The margin between the popup and the bottom right corner of the map
          // view after autopanning was performed.
          autoPanPaddingBottomRight: null,
          // @option autoPanPadding: Point = Point(5, 5)
          // Equivalent of setting both top left and bottom right autopan padding to the same value.
          autoPanPadding: [5, 5],
          // @option keepInView: Boolean = false
          // Set it to `true` if you want to prevent users from panning the popup
          // off of the screen while it is open.
          keepInView: !1,
          // @option closeButton: Boolean = true
          // Controls the presence of a close button in the popup.
          closeButton: !0,
          // @option autoClose: Boolean = true
          // Set it to `false` if you want to override the default behavior of
          // the popup closing when another popup is opened.
          autoClose: !0,
          // @option closeOnEscapeKey: Boolean = true
          // Set it to `false` if you want to override the default behavior of
          // the ESC key for closing of the popup.
          closeOnEscapeKey: !0,
          // @option closeOnClick: Boolean = *
          // Set it if you want to override the default behavior of the popup closing when user clicks
          // on the map. Defaults to the map's [`closePopupOnClick`](#map-closepopuponclick) option.
          // @option className: String = ''
          // A custom CSS class name to assign to the popup.
          className: ""
        },
        // @namespace Popup
        // @method openOn(map: Map): this
        // Alternative to `map.openPopup(popup)`.
        // Adds the popup to the map and closes the previous one.
        openOn: function(n) {
          return n = arguments.length ? n : this._source._map, !n.hasLayer(this) && n._popup && n._popup.options.autoClose && n.removeLayer(n._popup), n._popup = this, Zn.prototype.openOn.call(this, n);
        },
        onAdd: function(n) {
          Zn.prototype.onAdd.call(this, n), n.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, !0), this._source instanceof di || this._source.on("preclick", vn));
        },
        onRemove: function(n) {
          Zn.prototype.onRemove.call(this, n), n.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, !0), this._source instanceof di || this._source.off("preclick", vn));
        },
        getEvents: function() {
          var n = Zn.prototype.getEvents.call(this);
          return (this.options.closeOnClick !== void 0 ? this.options.closeOnClick : this._map.options.closePopupOnClick) && (n.preclick = this.close), this.options.keepInView && (n.moveend = this._adjustPan), n;
        },
        _initLayout: function() {
          var n = "leaflet-popup", l = this._container = Qt(
            "div",
            n + " " + (this.options.className || "") + " leaflet-zoom-animated"
          ), s = this._wrapper = Qt("div", n + "-content-wrapper", l);
          if (this._contentNode = Qt("div", n + "-content", s), ra(l), ur(this._contentNode), Tt(l, "contextmenu", vn), this._tipContainer = Qt("div", n + "-tip-container", l), this._tip = Qt("div", n + "-tip", this._tipContainer), this.options.closeButton) {
            var c = this._closeButton = Qt("a", n + "-close-button", l);
            c.setAttribute("role", "button"), c.setAttribute("aria-label", "Close popup"), c.href = "#close", c.innerHTML = '<span aria-hidden="true">&#215;</span>', Tt(c, "click", function(h) {
              Ee(h), this.close();
            }, this);
          }
        },
        _updateLayout: function() {
          var n = this._contentNode, l = n.style;
          l.width = "", l.whiteSpace = "nowrap";
          var s = n.offsetWidth;
          s = Math.min(s, this.options.maxWidth), s = Math.max(s, this.options.minWidth), l.width = s + 1 + "px", l.whiteSpace = "", l.height = "";
          var c = n.offsetHeight, h = this.options.maxHeight, v = "leaflet-popup-scrolled";
          h && c > h ? (l.height = h + "px", Mt(n, v)) : se(n, v), this._containerWidth = this._container.offsetWidth;
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center), s = this._getAnchor();
          xe(this._container, l.add(s));
        },
        _adjustPan: function() {
          if (this.options.autoPan) {
            if (this._map._panAnim && this._map._panAnim.stop(), this._autopanning) {
              this._autopanning = !1;
              return;
            }
            var n = this._map, l = parseInt(ll(this._container, "marginBottom"), 10) || 0, s = this._container.offsetHeight + l, c = this._containerWidth, h = new J(this._containerLeft, -s - this._containerBottom);
            h._add(fi(this._container));
            var v = n.layerPointToContainerPoint(h), b = lt(this.options.autoPanPadding), C = lt(this.options.autoPanPaddingTopLeft || b), B = lt(this.options.autoPanPaddingBottomRight || b), I = n.getSize(), rt = 0, wt = 0;
            v.x + c + B.x > I.x && (rt = v.x + c - I.x + B.x), v.x - rt - C.x < 0 && (rt = v.x - C.x), v.y + s + B.y > I.y && (wt = v.y + s - I.y + B.y), v.y - wt - C.y < 0 && (wt = v.y - C.y), (rt || wt) && (this.options.keepInView && (this._autopanning = !0), n.fire("autopanstart").panBy([rt, wt]));
          }
        },
        _getAnchor: function() {
          return lt(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
        }
      }), Hc = function(n, l) {
        return new co(n, l);
      };
      Bt.mergeOptions({
        closePopupOnClick: !0
      }), Bt.include({
        // @method openPopup(popup: Popup): this
        // Opens the specified popup while closing the previously opened (to make sure only one is opened at one time for usability).
        // @alternative
        // @method openPopup(content: String|HTMLElement, latlng: LatLng, options?: Popup options): this
        // Creates a popup with the specified content and options and opens it in the given point on a map.
        openPopup: function(n, l, s) {
          return this._initOverlay(co, n, l, s).openOn(this), this;
        },
        // @method closePopup(popup?: Popup): this
        // Closes the popup previously opened with [openPopup](#map-openpopup) (or the given one).
        closePopup: function(n) {
          return n = arguments.length ? n : this._popup, n && n.close(), this;
        }
      }), yn.include({
        // @method bindPopup(content: String|HTMLElement|Function|Popup, options?: Popup options): this
        // Binds a popup to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindPopup: function(n, l) {
          return this._popup = this._initOverlay(co, this._popup, n, l), this._popupHandlersAdded || (this.on({
            click: this._openPopup,
            keypress: this._onKeyPress,
            remove: this.closePopup,
            move: this._movePopup
          }), this._popupHandlersAdded = !0), this;
        },
        // @method unbindPopup(): this
        // Removes the popup previously bound with `bindPopup`.
        unbindPopup: function() {
          return this._popup && (this.off({
            click: this._openPopup,
            keypress: this._onKeyPress,
            remove: this.closePopup,
            move: this._movePopup
          }), this._popupHandlersAdded = !1, this._popup = null), this;
        },
        // @method openPopup(latlng?: LatLng): this
        // Opens the bound popup at the specified `latlng` or at the default popup anchor if no `latlng` is passed.
        openPopup: function(n) {
          return this._popup && (this instanceof ti || (this._popup._source = this), this._popup._prepareOpen(n || this._latlng) && this._popup.openOn(this._map)), this;
        },
        // @method closePopup(): this
        // Closes the popup bound to this layer if it is open.
        closePopup: function() {
          return this._popup && this._popup.close(), this;
        },
        // @method togglePopup(): this
        // Opens or closes the popup bound to this layer depending on its current state.
        togglePopup: function() {
          return this._popup && this._popup.toggle(this), this;
        },
        // @method isPopupOpen(): boolean
        // Returns `true` if the popup bound to this layer is currently open.
        isPopupOpen: function() {
          return this._popup ? this._popup.isOpen() : !1;
        },
        // @method setPopupContent(content: String|HTMLElement|Popup): this
        // Sets the content of the popup bound to this layer.
        setPopupContent: function(n) {
          return this._popup && this._popup.setContent(n), this;
        },
        // @method getPopup(): Popup
        // Returns the popup bound to this layer.
        getPopup: function() {
          return this._popup;
        },
        _openPopup: function(n) {
          if (!(!this._popup || !this._map)) {
            Fn(n);
            var l = n.layer || n.target;
            if (this._popup._source === l && !(l instanceof di)) {
              this._map.hasLayer(this._popup) ? this.closePopup() : this.openPopup(n.latlng);
              return;
            }
            this._popup._source = l, this.openPopup(n.latlng);
          }
        },
        _movePopup: function(n) {
          this._popup.setLatLng(n.latlng);
        },
        _onKeyPress: function(n) {
          n.originalEvent.keyCode === 13 && this._openPopup(n);
        }
      });
      var fo = Zn.extend({
        // @section
        // @aka Tooltip options
        options: {
          // @option pane: String = 'tooltipPane'
          // `Map pane` where the tooltip will be added.
          pane: "tooltipPane",
          // @option offset: Point = Point(0, 0)
          // Optional offset of the tooltip position.
          offset: [0, 0],
          // @option direction: String = 'auto'
          // Direction where to open the tooltip. Possible values are: `right`, `left`,
          // `top`, `bottom`, `center`, `auto`.
          // `auto` will dynamically switch between `right` and `left` according to the tooltip
          // position on the map.
          direction: "auto",
          // @option permanent: Boolean = false
          // Whether to open the tooltip permanently or only on mouseover.
          permanent: !1,
          // @option sticky: Boolean = false
          // If true, the tooltip will follow the mouse instead of being fixed at the feature center.
          sticky: !1,
          // @option opacity: Number = 0.9
          // Tooltip container opacity.
          opacity: 0.9
        },
        onAdd: function(n) {
          Zn.prototype.onAdd.call(this, n), this.setOpacity(this.options.opacity), n.fire("tooltipopen", { tooltip: this }), this._source && (this.addEventParent(this._source), this._source.fire("tooltipopen", { tooltip: this }, !0));
        },
        onRemove: function(n) {
          Zn.prototype.onRemove.call(this, n), n.fire("tooltipclose", { tooltip: this }), this._source && (this.removeEventParent(this._source), this._source.fire("tooltipclose", { tooltip: this }, !0));
        },
        getEvents: function() {
          var n = Zn.prototype.getEvents.call(this);
          return this.options.permanent || (n.preclick = this.close), n;
        },
        _initLayout: function() {
          var n = "leaflet-tooltip", l = n + " " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
          this._contentNode = this._container = Qt("div", l), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + k(this));
        },
        _updateLayout: function() {
        },
        _adjustPan: function() {
        },
        _setPosition: function(n) {
          var l, s, c = this._map, h = this._container, v = c.latLngToContainerPoint(c.getCenter()), b = c.layerPointToContainerPoint(n), C = this.options.direction, B = h.offsetWidth, I = h.offsetHeight, rt = lt(this.options.offset), wt = this._getAnchor();
          C === "top" ? (l = B / 2, s = I) : C === "bottom" ? (l = B / 2, s = 0) : C === "center" ? (l = B / 2, s = I / 2) : C === "right" ? (l = 0, s = I / 2) : C === "left" ? (l = B, s = I / 2) : b.x < v.x ? (C = "right", l = 0, s = I / 2) : (C = "left", l = B + (rt.x + wt.x) * 2, s = I / 2), n = n.subtract(lt(l, s, !0)).add(rt).add(wt), se(h, "leaflet-tooltip-right"), se(h, "leaflet-tooltip-left"), se(h, "leaflet-tooltip-top"), se(h, "leaflet-tooltip-bottom"), Mt(h, "leaflet-tooltip-" + C), xe(h, n);
        },
        _updatePosition: function() {
          var n = this._map.latLngToLayerPoint(this._latlng);
          this._setPosition(n);
        },
        setOpacity: function(n) {
          this.options.opacity = n, this._container && on(this._container, n);
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center);
          this._setPosition(l);
        },
        _getAnchor: function() {
          return lt(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
        }
      }), un = function(n, l) {
        return new fo(n, l);
      };
      Bt.include({
        // @method openTooltip(tooltip: Tooltip): this
        // Opens the specified tooltip.
        // @alternative
        // @method openTooltip(content: String|HTMLElement, latlng: LatLng, options?: Tooltip options): this
        // Creates a tooltip with the specified content and options and open it.
        openTooltip: function(n, l, s) {
          return this._initOverlay(fo, n, l, s).openOn(this), this;
        },
        // @method closeTooltip(tooltip: Tooltip): this
        // Closes the tooltip given as parameter.
        closeTooltip: function(n) {
          return n.close(), this;
        }
      }), yn.include({
        // @method bindTooltip(content: String|HTMLElement|Function|Tooltip, options?: Tooltip options): this
        // Binds a tooltip to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindTooltip: function(n, l) {
          return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(fo, this._tooltip, n, l), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this;
        },
        // @method unbindTooltip(): this
        // Removes the tooltip previously bound with `bindTooltip`.
        unbindTooltip: function() {
          return this._tooltip && (this._initTooltipInteractions(!0), this.closeTooltip(), this._tooltip = null), this;
        },
        _initTooltipInteractions: function(n) {
          if (!(!n && this._tooltipHandlersAdded)) {
            var l = n ? "off" : "on", s = {
              remove: this.closeTooltip,
              move: this._moveTooltip
            };
            this._tooltip.options.permanent ? s.add = this._openTooltip : (s.mouseover = this._openTooltip, s.mouseout = this.closeTooltip, s.click = this._openTooltip, this._map ? this._addFocusListeners() : s.add = this._addFocusListeners), this._tooltip.options.sticky && (s.mousemove = this._moveTooltip), this[l](s), this._tooltipHandlersAdded = !n;
          }
        },
        // @method openTooltip(latlng?: LatLng): this
        // Opens the bound tooltip at the specified `latlng` or at the default tooltip anchor if no `latlng` is passed.
        openTooltip: function(n) {
          return this._tooltip && (this instanceof ti || (this._tooltip._source = this), this._tooltip._prepareOpen(n) && (this._tooltip.openOn(this._map), this.getElement ? this._setAriaDescribedByOnLayer(this) : this.eachLayer && this.eachLayer(this._setAriaDescribedByOnLayer, this))), this;
        },
        // @method closeTooltip(): this
        // Closes the tooltip bound to this layer if it is open.
        closeTooltip: function() {
          if (this._tooltip)
            return this._tooltip.close();
        },
        // @method toggleTooltip(): this
        // Opens or closes the tooltip bound to this layer depending on its current state.
        toggleTooltip: function() {
          return this._tooltip && this._tooltip.toggle(this), this;
        },
        // @method isTooltipOpen(): boolean
        // Returns `true` if the tooltip bound to this layer is currently open.
        isTooltipOpen: function() {
          return this._tooltip.isOpen();
        },
        // @method setTooltipContent(content: String|HTMLElement|Tooltip): this
        // Sets the content of the tooltip bound to this layer.
        setTooltipContent: function(n) {
          return this._tooltip && this._tooltip.setContent(n), this;
        },
        // @method getTooltip(): Tooltip
        // Returns the tooltip bound to this layer.
        getTooltip: function() {
          return this._tooltip;
        },
        _addFocusListeners: function() {
          this.getElement ? this._addFocusListenersOnLayer(this) : this.eachLayer && this.eachLayer(this._addFocusListenersOnLayer, this);
        },
        _addFocusListenersOnLayer: function(n) {
          var l = typeof n.getElement == "function" && n.getElement();
          l && (Tt(l, "focus", function() {
            this._tooltip._source = n, this.openTooltip();
          }, this), Tt(l, "blur", this.closeTooltip, this));
        },
        _setAriaDescribedByOnLayer: function(n) {
          var l = typeof n.getElement == "function" && n.getElement();
          l && l.setAttribute("aria-describedby", this._tooltip._container.id);
        },
        _openTooltip: function(n) {
          if (!(!this._tooltip || !this._map)) {
            if (this._map.dragging && this._map.dragging.moving() && !this._openOnceFlag) {
              this._openOnceFlag = !0;
              var l = this;
              this._map.once("moveend", function() {
                l._openOnceFlag = !1, l._openTooltip(n);
              });
              return;
            }
            this._tooltip._source = n.layer || n.target, this.openTooltip(this._tooltip.options.sticky ? n.latlng : void 0);
          }
        },
        _moveTooltip: function(n) {
          var l = n.latlng, s, c;
          this._tooltip.options.sticky && n.originalEvent && (s = this._map.mouseEventToContainerPoint(n.originalEvent), c = this._map.containerPointToLayerPoint(s), l = this._map.layerPointToLatLng(c)), this._tooltip.setLatLng(l);
        }
      });
      var va = da.extend({
        options: {
          // @section
          // @aka DivIcon options
          iconSize: [12, 12],
          // also can be set through CSS
          // iconAnchor: (Point),
          // popupAnchor: (Point),
          // @option html: String|HTMLElement = ''
          // Custom HTML code to put inside the div element, empty by default. Alternatively,
          // an instance of `HTMLElement`.
          html: !1,
          // @option bgPos: Point = [0, 0]
          // Optional relative position of the background, in pixels
          bgPos: null,
          className: "leaflet-div-icon"
        },
        createIcon: function(n) {
          var l = n && n.tagName === "DIV" ? n : document.createElement("div"), s = this.options;
          if (s.html instanceof Element ? (Li(l), l.appendChild(s.html)) : l.innerHTML = s.html !== !1 ? s.html : "", s.bgPos) {
            var c = lt(s.bgPos);
            l.style.backgroundPosition = -c.x + "px " + -c.y + "px";
          }
          return this._setIconStyles(l, "icon"), l;
        },
        createShadow: function() {
          return null;
        }
      });
      function zr(n) {
        return new va(n);
      }
      da.Default = dl;
      var _a = yn.extend({
        // @section
        // @aka GridLayer options
        options: {
          // @option tileSize: Number|Point = 256
          // Width and height of tiles in the grid. Use a number if width and height are equal, or `L.point(width, height)` otherwise.
          tileSize: 256,
          // @option opacity: Number = 1.0
          // Opacity of the tiles. Can be used in the `createTile()` function.
          opacity: 1,
          // @option updateWhenIdle: Boolean = (depends)
          // Load new tiles only when panning ends.
          // `true` by default on mobile browsers, in order to avoid too many requests and keep smooth navigation.
          // `false` otherwise in order to display new tiles _during_ panning, since it is easy to pan outside the
          // [`keepBuffer`](#gridlayer-keepbuffer) option in desktop browsers.
          updateWhenIdle: gt.mobile,
          // @option updateWhenZooming: Boolean = true
          // By default, a smooth zoom animation (during a [touch zoom](#map-touchzoom) or a [`flyTo()`](#map-flyto)) will update grid layers every integer zoom level. Setting this option to `false` will update the grid layer only when the smooth animation ends.
          updateWhenZooming: !0,
          // @option updateInterval: Number = 200
          // Tiles will not update more than once every `updateInterval` milliseconds when panning.
          updateInterval: 200,
          // @option zIndex: Number = 1
          // The explicit zIndex of the tile layer.
          zIndex: 1,
          // @option bounds: LatLngBounds = undefined
          // If set, tiles will only be loaded inside the set `LatLngBounds`.
          bounds: null,
          // @option minZoom: Number = 0
          // The minimum zoom level down to which this layer will be displayed (inclusive).
          minZoom: 0,
          // @option maxZoom: Number = undefined
          // The maximum zoom level up to which this layer will be displayed (inclusive).
          maxZoom: void 0,
          // @option maxNativeZoom: Number = undefined
          // Maximum zoom number the tile source has available. If it is specified,
          // the tiles on all zoom levels higher than `maxNativeZoom` will be loaded
          // from `maxNativeZoom` level and auto-scaled.
          maxNativeZoom: void 0,
          // @option minNativeZoom: Number = undefined
          // Minimum zoom number the tile source has available. If it is specified,
          // the tiles on all zoom levels lower than `minNativeZoom` will be loaded
          // from `minNativeZoom` level and auto-scaled.
          minNativeZoom: void 0,
          // @option noWrap: Boolean = false
          // Whether the layer is wrapped around the antimeridian. If `true`, the
          // GridLayer will only be displayed once at low zoom levels. Has no
          // effect when the [map CRS](#map-crs) doesn't wrap around. Can be used
          // in combination with [`bounds`](#gridlayer-bounds) to prevent requesting
          // tiles outside the CRS limits.
          noWrap: !1,
          // @option pane: String = 'tilePane'
          // `Map pane` where the grid layer will be added.
          pane: "tilePane",
          // @option className: String = ''
          // A custom class name to assign to the tile layer. Empty by default.
          className: "",
          // @option keepBuffer: Number = 2
          // When panning the map, keep this many rows and columns of tiles before unloading them.
          keepBuffer: 2
        },
        initialize: function(n) {
          V(this, n);
        },
        onAdd: function() {
          this._initContainer(), this._levels = {}, this._tiles = {}, this._resetView();
        },
        beforeAdd: function(n) {
          n._addZoomLimit(this);
        },
        onRemove: function(n) {
          this._removeAllTiles(), ee(this._container), n._removeZoomLimit(this), this._container = null, this._tileZoom = void 0;
        },
        // @method bringToFront: this
        // Brings the tile layer to the top of all tile layers.
        bringToFront: function() {
          return this._map && (Jn(this._container), this._setAutoZIndex(Math.max)), this;
        },
        // @method bringToBack: this
        // Brings the tile layer to the bottom of all tile layers.
        bringToBack: function() {
          return this._map && (dn(this._container), this._setAutoZIndex(Math.min)), this;
        },
        // @method getContainer: HTMLElement
        // Returns the HTML element that contains the tiles for this layer.
        getContainer: function() {
          return this._container;
        },
        // @method setOpacity(opacity: Number): this
        // Changes the [opacity](#gridlayer-opacity) of the grid layer.
        setOpacity: function(n) {
          return this.options.opacity = n, this._updateOpacity(), this;
        },
        // @method setZIndex(zIndex: Number): this
        // Changes the [zIndex](#gridlayer-zindex) of the grid layer.
        setZIndex: function(n) {
          return this.options.zIndex = n, this._updateZIndex(), this;
        },
        // @method isLoading: Boolean
        // Returns `true` if any tile in the grid layer has not finished loading.
        isLoading: function() {
          return this._loading;
        },
        // @method redraw: this
        // Causes the layer to clear all the tiles and request them again.
        redraw: function() {
          if (this._map) {
            this._removeAllTiles();
            var n = this._clampZoom(this._map.getZoom());
            n !== this._tileZoom && (this._tileZoom = n, this._updateLevels()), this._update();
          }
          return this;
        },
        getEvents: function() {
          var n = {
            viewprereset: this._invalidateAll,
            viewreset: this._resetView,
            zoom: this._resetView,
            moveend: this._onMoveEnd
          };
          return this.options.updateWhenIdle || (this._onMove || (this._onMove = G(this._onMoveEnd, this.options.updateInterval, this)), n.move = this._onMove), this._zoomAnimated && (n.zoomanim = this._animateZoom), n;
        },
        // @section Extension methods
        // Layers extending `GridLayer` shall reimplement the following method.
        // @method createTile(coords: Object, done?: Function): HTMLElement
        // Called only internally, must be overridden by classes extending `GridLayer`.
        // Returns the `HTMLElement` corresponding to the given `coords`. If the `done` callback
        // is specified, it must be called when the tile has finished loading and drawing.
        createTile: function() {
          return document.createElement("div");
        },
        // @section
        // @method getTileSize: Point
        // Normalizes the [tileSize option](#gridlayer-tilesize) into a point. Used by the `createTile()` method.
        getTileSize: function() {
          var n = this.options.tileSize;
          return n instanceof J ? n : new J(n, n);
        },
        _updateZIndex: function() {
          this._container && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._container.style.zIndex = this.options.zIndex);
        },
        _setAutoZIndex: function(n) {
          for (var l = this.getPane().children, s = -n(-1 / 0, 1 / 0), c = 0, h = l.length, v; c < h; c++)
            v = l[c].style.zIndex, l[c] !== this._container && v && (s = n(s, +v));
          isFinite(s) && (this.options.zIndex = s + n(-1, 1), this._updateZIndex());
        },
        _updateOpacity: function() {
          if (this._map && !gt.ielt9) {
            on(this._container, this.options.opacity);
            var n = +/* @__PURE__ */ new Date(), l = !1, s = !1;
            for (var c in this._tiles) {
              var h = this._tiles[c];
              if (!(!h.current || !h.loaded)) {
                var v = Math.min(1, (n - h.loaded) / 200);
                on(h.el, v), v < 1 ? l = !0 : (h.active ? s = !0 : this._onOpaqueTile(h), h.active = !0);
              }
            }
            s && !this._noPrune && this._pruneTiles(), l && (Dt(this._fadeFrame), this._fadeFrame = yt(this._updateOpacity, this));
          }
        },
        _onOpaqueTile: T,
        _initContainer: function() {
          this._container || (this._container = Qt("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container));
        },
        _updateLevels: function() {
          var n = this._tileZoom, l = this.options.maxZoom;
          if (n !== void 0) {
            for (var s in this._levels)
              s = Number(s), this._levels[s].el.children.length || s === n ? (this._levels[s].el.style.zIndex = l - Math.abs(n - s), this._onUpdateLevel(s)) : (ee(this._levels[s].el), this._removeTilesAtZoom(s), this._onRemoveLevel(s), delete this._levels[s]);
            var c = this._levels[n], h = this._map;
            return c || (c = this._levels[n] = {}, c.el = Qt("div", "leaflet-tile-container leaflet-zoom-animated", this._container), c.el.style.zIndex = l, c.origin = h.project(h.unproject(h.getPixelOrigin()), n).round(), c.zoom = n, this._setZoomTransform(c, h.getCenter(), h.getZoom()), T(c.el.offsetWidth), this._onCreateLevel(c)), this._level = c, c;
          }
        },
        _onUpdateLevel: T,
        _onRemoveLevel: T,
        _onCreateLevel: T,
        _pruneTiles: function() {
          if (this._map) {
            var n, l, s = this._map.getZoom();
            if (s > this.options.maxZoom || s < this.options.minZoom) {
              this._removeAllTiles();
              return;
            }
            for (n in this._tiles)
              l = this._tiles[n], l.retain = l.current;
            for (n in this._tiles)
              if (l = this._tiles[n], l.current && !l.active) {
                var c = l.coords;
                this._retainParent(c.x, c.y, c.z, c.z - 5) || this._retainChildren(c.x, c.y, c.z, c.z + 2);
              }
            for (n in this._tiles)
              this._tiles[n].retain || this._removeTile(n);
          }
        },
        _removeTilesAtZoom: function(n) {
          for (var l in this._tiles)
            this._tiles[l].coords.z === n && this._removeTile(l);
        },
        _removeAllTiles: function() {
          for (var n in this._tiles)
            this._removeTile(n);
        },
        _invalidateAll: function() {
          for (var n in this._levels)
            ee(this._levels[n].el), this._onRemoveLevel(Number(n)), delete this._levels[n];
          this._removeAllTiles(), this._tileZoom = void 0;
        },
        _retainParent: function(n, l, s, c) {
          var h = Math.floor(n / 2), v = Math.floor(l / 2), b = s - 1, C = new J(+h, +v);
          C.z = +b;
          var B = this._tileCoordsToKey(C), I = this._tiles[B];
          return I && I.active ? (I.retain = !0, !0) : (I && I.loaded && (I.retain = !0), b > c ? this._retainParent(h, v, b, c) : !1);
        },
        _retainChildren: function(n, l, s, c) {
          for (var h = 2 * n; h < 2 * n + 2; h++)
            for (var v = 2 * l; v < 2 * l + 2; v++) {
              var b = new J(h, v);
              b.z = s + 1;
              var C = this._tileCoordsToKey(b), B = this._tiles[C];
              if (B && B.active) {
                B.retain = !0;
                continue;
              } else B && B.loaded && (B.retain = !0);
              s + 1 < c && this._retainChildren(h, v, s + 1, c);
            }
        },
        _resetView: function(n) {
          var l = n && (n.pinch || n.flyTo);
          this._setView(this._map.getCenter(), this._map.getZoom(), l, l);
        },
        _animateZoom: function(n) {
          this._setView(n.center, n.zoom, !0, n.noUpdate);
        },
        _clampZoom: function(n) {
          var l = this.options;
          return l.minNativeZoom !== void 0 && n < l.minNativeZoom ? l.minNativeZoom : l.maxNativeZoom !== void 0 && l.maxNativeZoom < n ? l.maxNativeZoom : n;
        },
        _setView: function(n, l, s, c) {
          var h = Math.round(l);
          this.options.maxZoom !== void 0 && h > this.options.maxZoom || this.options.minZoom !== void 0 && h < this.options.minZoom ? h = void 0 : h = this._clampZoom(h);
          var v = this.options.updateWhenZooming && h !== this._tileZoom;
          (!c || v) && (this._tileZoom = h, this._abortLoading && this._abortLoading(), this._updateLevels(), this._resetGrid(), h !== void 0 && this._update(n), s || this._pruneTiles(), this._noPrune = !!s), this._setZoomTransforms(n, l);
        },
        _setZoomTransforms: function(n, l) {
          for (var s in this._levels)
            this._setZoomTransform(this._levels[s], n, l);
        },
        _setZoomTransform: function(n, l, s) {
          var c = this._map.getZoomScale(s, n.zoom), h = n.origin.multiplyBy(c).subtract(this._map._getNewPixelOrigin(l, s)).round();
          gt.any3d ? mn(n.el, h, c) : xe(n.el, h);
        },
        _resetGrid: function() {
          var n = this._map, l = n.options.crs, s = this._tileSize = this.getTileSize(), c = this._tileZoom, h = this._map.getPixelWorldBounds(this._tileZoom);
          h && (this._globalTileRange = this._pxBoundsToTileRange(h)), this._wrapX = l.wrapLng && !this.options.noWrap && [
            Math.floor(n.project([0, l.wrapLng[0]], c).x / s.x),
            Math.ceil(n.project([0, l.wrapLng[1]], c).x / s.y)
          ], this._wrapY = l.wrapLat && !this.options.noWrap && [
            Math.floor(n.project([l.wrapLat[0], 0], c).y / s.x),
            Math.ceil(n.project([l.wrapLat[1], 0], c).y / s.y)
          ];
        },
        _onMoveEnd: function() {
          !this._map || this._map._animatingZoom || this._update();
        },
        _getTiledPixelBounds: function(n) {
          var l = this._map, s = l._animatingZoom ? Math.max(l._animateToZoom, l.getZoom()) : l.getZoom(), c = l.getZoomScale(s, this._tileZoom), h = l.project(n, this._tileZoom).floor(), v = l.getSize().divideBy(c * 2);
          return new Lt(h.subtract(v), h.add(v));
        },
        // Private method to load tiles in the grid's active zoom level according to map bounds
        _update: function(n) {
          var l = this._map;
          if (l) {
            var s = this._clampZoom(l.getZoom());
            if (n === void 0 && (n = l.getCenter()), this._tileZoom !== void 0) {
              var c = this._getTiledPixelBounds(n), h = this._pxBoundsToTileRange(c), v = h.getCenter(), b = [], C = this.options.keepBuffer, B = new Lt(
                h.getBottomLeft().subtract([C, -C]),
                h.getTopRight().add([C, -C])
              );
              if (!(isFinite(h.min.x) && isFinite(h.min.y) && isFinite(h.max.x) && isFinite(h.max.y)))
                throw new Error("Attempted to load an infinite number of tiles");
              for (var I in this._tiles) {
                var rt = this._tiles[I].coords;
                (rt.z !== this._tileZoom || !B.contains(new J(rt.x, rt.y))) && (this._tiles[I].current = !1);
              }
              if (Math.abs(s - this._tileZoom) > 1) {
                this._setView(n, s);
                return;
              }
              for (var wt = h.min.y; wt <= h.max.y; wt++)
                for (var Ct = h.min.x; Ct <= h.max.x; Ct++) {
                  var Ue = new J(Ct, wt);
                  if (Ue.z = this._tileZoom, !!this._isValidTile(Ue)) {
                    var ve = this._tiles[this._tileCoordsToKey(Ue)];
                    ve ? ve.current = !0 : b.push(Ue);
                  }
                }
              if (b.sort(function(We, we) {
                return We.distanceTo(v) - we.distanceTo(v);
              }), b.length !== 0) {
                this._loading || (this._loading = !0, this.fire("loading"));
                var Le = document.createDocumentFragment();
                for (Ct = 0; Ct < b.length; Ct++)
                  this._addTile(b[Ct], Le);
                this._level.el.appendChild(Le);
              }
            }
          }
        },
        _isValidTile: function(n) {
          var l = this._map.options.crs;
          if (!l.infinite) {
            var s = this._globalTileRange;
            if (!l.wrapLng && (n.x < s.min.x || n.x > s.max.x) || !l.wrapLat && (n.y < s.min.y || n.y > s.max.y))
              return !1;
          }
          if (!this.options.bounds)
            return !0;
          var c = this._tileCoordsToBounds(n);
          return w(this.options.bounds).overlaps(c);
        },
        _keyToBounds: function(n) {
          return this._tileCoordsToBounds(this._keyToTileCoords(n));
        },
        _tileCoordsToNwSe: function(n) {
          var l = this._map, s = this.getTileSize(), c = n.scaleBy(s), h = c.add(s), v = l.unproject(c, n.z), b = l.unproject(h, n.z);
          return [v, b];
        },
        // converts tile coordinates to its geographical bounds
        _tileCoordsToBounds: function(n) {
          var l = this._tileCoordsToNwSe(n), s = new re(l[0], l[1]);
          return this.options.noWrap || (s = this._map.wrapLatLngBounds(s)), s;
        },
        // converts tile coordinates to key for the tile cache
        _tileCoordsToKey: function(n) {
          return n.x + ":" + n.y + ":" + n.z;
        },
        // converts tile cache key to coordinates
        _keyToTileCoords: function(n) {
          var l = n.split(":"), s = new J(+l[0], +l[1]);
          return s.z = +l[2], s;
        },
        _removeTile: function(n) {
          var l = this._tiles[n];
          l && (ee(l.el), delete this._tiles[n], this.fire("tileunload", {
            tile: l.el,
            coords: this._keyToTileCoords(n)
          }));
        },
        _initTile: function(n) {
          Mt(n, "leaflet-tile");
          var l = this.getTileSize();
          n.style.width = l.x + "px", n.style.height = l.y + "px", n.onselectstart = T, n.onmousemove = T, gt.ielt9 && this.options.opacity < 1 && on(n, this.options.opacity);
        },
        _addTile: function(n, l) {
          var s = this._getTilePos(n), c = this._tileCoordsToKey(n), h = this.createTile(this._wrapCoords(n), E(this._tileReady, this, n));
          this._initTile(h), this.createTile.length < 2 && yt(E(this._tileReady, this, n, null, h)), xe(h, s), this._tiles[c] = {
            el: h,
            coords: n,
            current: !0
          }, l.appendChild(h), this.fire("tileloadstart", {
            tile: h,
            coords: n
          });
        },
        _tileReady: function(n, l, s) {
          l && this.fire("tileerror", {
            error: l,
            tile: s,
            coords: n
          });
          var c = this._tileCoordsToKey(n);
          s = this._tiles[c], s && (s.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? (on(s.el, 0), Dt(this._fadeFrame), this._fadeFrame = yt(this._updateOpacity, this)) : (s.active = !0, this._pruneTiles()), l || (Mt(s.el, "leaflet-tile-loaded"), this.fire("tileload", {
            tile: s.el,
            coords: n
          })), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), gt.ielt9 || !this._map._fadeAnimated ? yt(this._pruneTiles, this) : setTimeout(E(this._pruneTiles, this), 250)));
        },
        _getTilePos: function(n) {
          return n.scaleBy(this.getTileSize()).subtract(this._level.origin);
        },
        _wrapCoords: function(n) {
          var l = new J(
            this._wrapX ? U(n.x, this._wrapX) : n.x,
            this._wrapY ? U(n.y, this._wrapY) : n.y
          );
          return l.z = n.z, l;
        },
        _pxBoundsToTileRange: function(n) {
          var l = this.getTileSize();
          return new Lt(
            n.min.unscaleBy(l).floor(),
            n.max.unscaleBy(l).ceil().subtract([1, 1])
          );
        },
        _noTilesToLoad: function() {
          for (var n in this._tiles)
            if (!this._tiles[n].loaded)
              return !1;
          return !0;
        }
      });
      function Is(n) {
        return new _a(n);
      }
      var Bi = _a.extend({
        // @section
        // @aka TileLayer options
        options: {
          // @option minZoom: Number = 0
          // The minimum zoom level down to which this layer will be displayed (inclusive).
          minZoom: 0,
          // @option maxZoom: Number = 18
          // The maximum zoom level up to which this layer will be displayed (inclusive).
          maxZoom: 18,
          // @option subdomains: String|String[] = 'abc'
          // Subdomains of the tile service. Can be passed in the form of one string (where each letter is a subdomain name) or an array of strings.
          subdomains: "abc",
          // @option errorTileUrl: String = ''
          // URL to the tile image to show in place of the tile that failed to load.
          errorTileUrl: "",
          // @option zoomOffset: Number = 0
          // The zoom number used in tile URLs will be offset with this value.
          zoomOffset: 0,
          // @option tms: Boolean = false
          // If `true`, inverses Y axis numbering for tiles (turn this on for [TMS](https://en.wikipedia.org/wiki/Tile_Map_Service) services).
          tms: !1,
          // @option zoomReverse: Boolean = false
          // If set to true, the zoom number used in tile URLs will be reversed (`maxZoom - zoom` instead of `zoom`)
          zoomReverse: !1,
          // @option detectRetina: Boolean = false
          // If `true` and user is on a retina display, it will request four tiles of half the specified size and a bigger zoom level in place of one to utilize the high resolution.
          detectRetina: !1,
          // @option crossOrigin: Boolean|String = false
          // Whether the crossOrigin attribute will be added to the tiles.
          // If a String is provided, all tiles will have their crossOrigin attribute set to the String provided. This is needed if you want to access tile pixel data.
          // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
          crossOrigin: !1,
          // @option referrerPolicy: Boolean|String = false
          // Whether the referrerPolicy attribute will be added to the tiles.
          // If a String is provided, all tiles will have their referrerPolicy attribute set to the String provided.
          // This may be needed if your map's rendering context has a strict default but your tile provider expects a valid referrer
          // (e.g. to validate an API token).
          // Refer to [HTMLImageElement.referrerPolicy](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/referrerPolicy) for valid String values.
          referrerPolicy: !1
        },
        initialize: function(n, l) {
          this._url = n, l = V(this, l), l.detectRetina && gt.retina && l.maxZoom > 0 ? (l.tileSize = Math.floor(l.tileSize / 2), l.zoomReverse ? (l.zoomOffset--, l.minZoom = Math.min(l.maxZoom, l.minZoom + 1)) : (l.zoomOffset++, l.maxZoom = Math.max(l.minZoom, l.maxZoom - 1)), l.minZoom = Math.max(0, l.minZoom)) : l.zoomReverse ? l.minZoom = Math.min(l.maxZoom, l.minZoom) : l.maxZoom = Math.max(l.minZoom, l.maxZoom), typeof l.subdomains == "string" && (l.subdomains = l.subdomains.split("")), this.on("tileunload", this._onTileRemove);
        },
        // @method setUrl(url: String, noRedraw?: Boolean): this
        // Updates the layer's URL template and redraws it (unless `noRedraw` is set to `true`).
        // If the URL does not change, the layer will not be redrawn unless
        // the noRedraw parameter is set to false.
        setUrl: function(n, l) {
          return this._url === n && l === void 0 && (l = !0), this._url = n, l || this.redraw(), this;
        },
        // @method createTile(coords: Object, done?: Function): HTMLElement
        // Called only internally, overrides GridLayer's [`createTile()`](#gridlayer-createtile)
        // to return an `<img>` HTML element with the appropriate image URL given `coords`. The `done`
        // callback is called when the tile has been loaded.
        createTile: function(n, l) {
          var s = document.createElement("img");
          return Tt(s, "load", E(this._tileOnLoad, this, l, s)), Tt(s, "error", E(this._tileOnError, this, l, s)), (this.options.crossOrigin || this.options.crossOrigin === "") && (s.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (s.referrerPolicy = this.options.referrerPolicy), s.alt = "", s.src = this.getTileUrl(n), s;
        },
        // @section Extension methods
        // @uninheritable
        // Layers extending `TileLayer` might reimplement the following method.
        // @method getTileUrl(coords: Object): String
        // Called only internally, returns the URL for a tile given its coordinates.
        // Classes extending `TileLayer` can override this function to provide custom tile URL naming schemes.
        getTileUrl: function(n) {
          var l = {
            r: gt.retina ? "@2x" : "",
            s: this._getSubdomain(n),
            x: n.x,
            y: n.y,
            z: this._getZoomForUrl()
          };
          if (this._map && !this._map.options.crs.infinite) {
            var s = this._globalTileRange.max.y - n.y;
            this.options.tms && (l.y = s), l["-y"] = s;
          }
          return et(this._url, _(l, this.options));
        },
        _tileOnLoad: function(n, l) {
          gt.ielt9 ? setTimeout(E(n, this, null, l), 0) : n(null, l);
        },
        _tileOnError: function(n, l, s) {
          var c = this.options.errorTileUrl;
          c && l.getAttribute("src") !== c && (l.src = c), n(s, l);
        },
        _onTileRemove: function(n) {
          n.tile.onload = null;
        },
        _getZoomForUrl: function() {
          var n = this._tileZoom, l = this.options.maxZoom, s = this.options.zoomReverse, c = this.options.zoomOffset;
          return s && (n = l - n), n + c;
        },
        _getSubdomain: function(n) {
          var l = Math.abs(n.x + n.y) % this.options.subdomains.length;
          return this.options.subdomains[l];
        },
        // stops loading all tiles in the background layer
        _abortLoading: function() {
          var n, l;
          for (n in this._tiles)
            if (this._tiles[n].coords.z !== this._tileZoom && (l = this._tiles[n].el, l.onload = T, l.onerror = T, !l.complete)) {
              l.src = vt;
              var s = this._tiles[n].coords;
              ee(l), delete this._tiles[n], this.fire("tileabort", {
                tile: l,
                coords: s
              });
            }
        },
        _removeTile: function(n) {
          var l = this._tiles[n];
          if (l)
            return l.el.setAttribute("src", vt), _a.prototype._removeTile.call(this, n);
        },
        _tileReady: function(n, l, s) {
          if (!(!this._map || s && s.getAttribute("src") === vt))
            return _a.prototype._tileReady.call(this, n, l, s);
        }
      });
      function Er(n, l) {
        return new Bi(n, l);
      }
      var ho = Bi.extend({
        // @section
        // @aka TileLayer.WMS options
        // If any custom options not documented here are used, they will be sent to the
        // WMS server as extra parameters in each request URL. This can be useful for
        // [non-standard vendor WMS parameters](https://docs.geoserver.org/stable/en/user/services/wms/vendor.html).
        defaultWmsParams: {
          service: "WMS",
          request: "GetMap",
          // @option layers: String = ''
          // **(required)** Comma-separated list of WMS layers to show.
          layers: "",
          // @option styles: String = ''
          // Comma-separated list of WMS styles.
          styles: "",
          // @option format: String = 'image/jpeg'
          // WMS image format (use `'image/png'` for layers with transparency).
          format: "image/jpeg",
          // @option transparent: Boolean = false
          // If `true`, the WMS service will return images with transparency.
          transparent: !1,
          // @option version: String = '1.1.1'
          // Version of the WMS service to use
          version: "1.1.1"
        },
        options: {
          // @option crs: CRS = null
          // Coordinate Reference System to use for the WMS requests, defaults to
          // map CRS. Don't change this if you're not sure what it means.
          crs: null,
          // @option uppercase: Boolean = false
          // If `true`, WMS request parameter keys will be uppercase.
          uppercase: !1
        },
        initialize: function(n, l) {
          this._url = n;
          var s = _({}, this.defaultWmsParams);
          for (var c in l)
            c in this.options || (s[c] = l[c]);
          l = V(this, l);
          var h = l.detectRetina && gt.retina ? 2 : 1, v = this.getTileSize();
          s.width = v.x * h, s.height = v.y * h, this.wmsParams = s;
        },
        onAdd: function(n) {
          this._crs = this.options.crs || n.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
          var l = this._wmsVersion >= 1.3 ? "crs" : "srs";
          this.wmsParams[l] = this._crs.code, Bi.prototype.onAdd.call(this, n);
        },
        getTileUrl: function(n) {
          var l = this._tileCoordsToNwSe(n), s = this._crs, c = Yt(s.project(l[0]), s.project(l[1])), h = c.min, v = c.max, b = (this._wmsVersion >= 1.3 && this._crs === Zs ? [h.y, h.x, v.y, v.x] : [h.x, h.y, v.x, v.y]).join(","), C = Bi.prototype.getTileUrl.call(this, n);
          return C + P(this.wmsParams, C, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + b;
        },
        // @method setParams(params: Object, noRedraw?: Boolean): this
        // Merges an object with the new parameters and re-requests tiles on the current screen (unless `noRedraw` was set to true).
        setParams: function(n, l) {
          return _(this.wmsParams, n), l || this.redraw(), this;
        }
      });
      function Zc(n, l) {
        return new ho(n, l);
      }
      Bi.WMS = ho, Er.wms = Zc;
      var Fe = yn.extend({
        // @section
        // @aka Renderer options
        options: {
          // @option padding: Number = 0.1
          // How much to extend the clip area around the map view (relative to its size)
          // e.g. 0.1 would be 10% of map view in each direction
          padding: 0.1
        },
        initialize: function(n) {
          V(this, n), k(this), this._layers = this._layers || {};
        },
        onAdd: function() {
          this._container || (this._initContainer(), Mt(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this);
        },
        onRemove: function() {
          this.off("update", this._updatePaths, this), this._destroyContainer();
        },
        getEvents: function() {
          var n = {
            viewreset: this._reset,
            zoom: this._onZoom,
            moveend: this._update,
            zoomend: this._onZoomEnd
          };
          return this._zoomAnimated && (n.zoomanim = this._onAnimZoom), n;
        },
        _onAnimZoom: function(n) {
          this._updateTransform(n.center, n.zoom);
        },
        _onZoom: function() {
          this._updateTransform(this._map.getCenter(), this._map.getZoom());
        },
        _updateTransform: function(n, l) {
          var s = this._map.getZoomScale(l, this._zoom), c = this._map.getSize().multiplyBy(0.5 + this.options.padding), h = this._map.project(this._center, l), v = c.multiplyBy(-s).add(h).subtract(this._map._getNewPixelOrigin(n, l));
          gt.any3d ? mn(this._container, v, s) : xe(this._container, v);
        },
        _reset: function() {
          this._update(), this._updateTransform(this._center, this._zoom);
          for (var n in this._layers)
            this._layers[n]._reset();
        },
        _onZoomEnd: function() {
          for (var n in this._layers)
            this._layers[n]._project();
        },
        _updatePaths: function() {
          for (var n in this._layers)
            this._layers[n]._update();
        },
        _update: function() {
          var n = this.options.padding, l = this._map.getSize(), s = this._map.containerPointToLayerPoint(l.multiplyBy(-n)).round();
          this._bounds = new Lt(s, s.add(l.multiplyBy(1 + n * 2)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom();
        }
      }), mo = Fe.extend({
        // @section
        // @aka Canvas options
        options: {
          // @option tolerance: Number = 0
          // How much to extend the click tolerance around a path/object on the map.
          tolerance: 0
        },
        getEvents: function() {
          var n = Fe.prototype.getEvents.call(this);
          return n.viewprereset = this._onViewPreReset, n;
        },
        _onViewPreReset: function() {
          this._postponeUpdatePaths = !0;
        },
        onAdd: function() {
          Fe.prototype.onAdd.call(this), this._draw();
        },
        _initContainer: function() {
          var n = this._container = document.createElement("canvas");
          Tt(n, "mousemove", this._onMouseMove, this), Tt(n, "click dblclick mousedown mouseup contextmenu", this._onClick, this), Tt(n, "mouseout", this._handleMouseOut, this), n._leaflet_disable_events = !0, this._ctx = n.getContext("2d");
        },
        _destroyContainer: function() {
          Dt(this._redrawRequest), delete this._ctx, ee(this._container), ne(this._container), delete this._container;
        },
        _updatePaths: function() {
          if (!this._postponeUpdatePaths) {
            var n;
            this._redrawBounds = null;
            for (var l in this._layers)
              n = this._layers[l], n._update();
            this._redraw();
          }
        },
        _update: function() {
          if (!(this._map._animatingZoom && this._bounds)) {
            Fe.prototype._update.call(this);
            var n = this._bounds, l = this._container, s = n.getSize(), c = gt.retina ? 2 : 1;
            xe(l, n.min), l.width = c * s.x, l.height = c * s.y, l.style.width = s.x + "px", l.style.height = s.y + "px", gt.retina && this._ctx.scale(2, 2), this._ctx.translate(-n.min.x, -n.min.y), this.fire("update");
          }
        },
        _reset: function() {
          Fe.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths());
        },
        _initPath: function(n) {
          this._updateDashArray(n), this._layers[k(n)] = n;
          var l = n._order = {
            layer: n,
            prev: this._drawLast,
            next: null
          };
          this._drawLast && (this._drawLast.next = l), this._drawLast = l, this._drawFirst = this._drawFirst || this._drawLast;
        },
        _addPath: function(n) {
          this._requestRedraw(n);
        },
        _removePath: function(n) {
          var l = n._order, s = l.next, c = l.prev;
          s ? s.prev = c : this._drawLast = c, c ? c.next = s : this._drawFirst = s, delete n._order, delete this._layers[k(n)], this._requestRedraw(n);
        },
        _updatePath: function(n) {
          this._extendRedrawBounds(n), n._project(), n._update(), this._requestRedraw(n);
        },
        _updateStyle: function(n) {
          this._updateDashArray(n), this._requestRedraw(n);
        },
        _updateDashArray: function(n) {
          if (typeof n.options.dashArray == "string") {
            var l = n.options.dashArray.split(/[, ]+/), s = [], c, h;
            for (h = 0; h < l.length; h++) {
              if (c = Number(l[h]), isNaN(c))
                return;
              s.push(c);
            }
            n.options._dashArray = s;
          } else
            n.options._dashArray = n.options.dashArray;
        },
        _requestRedraw: function(n) {
          this._map && (this._extendRedrawBounds(n), this._redrawRequest = this._redrawRequest || yt(this._redraw, this));
        },
        _extendRedrawBounds: function(n) {
          if (n._pxBounds) {
            var l = (n.options.weight || 0) + 1;
            this._redrawBounds = this._redrawBounds || new Lt(), this._redrawBounds.extend(n._pxBounds.min.subtract([l, l])), this._redrawBounds.extend(n._pxBounds.max.add([l, l]));
          }
        },
        _redraw: function() {
          this._redrawRequest = null, this._redrawBounds && (this._redrawBounds.min._floor(), this._redrawBounds.max._ceil()), this._clear(), this._draw(), this._redrawBounds = null;
        },
        _clear: function() {
          var n = this._redrawBounds;
          if (n) {
            var l = n.getSize();
            this._ctx.clearRect(n.min.x, n.min.y, l.x, l.y);
          } else
            this._ctx.save(), this._ctx.setTransform(1, 0, 0, 1, 0, 0), this._ctx.clearRect(0, 0, this._container.width, this._container.height), this._ctx.restore();
        },
        _draw: function() {
          var n, l = this._redrawBounds;
          if (this._ctx.save(), l) {
            var s = l.getSize();
            this._ctx.beginPath(), this._ctx.rect(l.min.x, l.min.y, s.x, s.y), this._ctx.clip();
          }
          this._drawing = !0;
          for (var c = this._drawFirst; c; c = c.next)
            n = c.layer, (!l || n._pxBounds && n._pxBounds.intersects(l)) && n._updatePath();
          this._drawing = !1, this._ctx.restore();
        },
        _updatePoly: function(n, l) {
          if (this._drawing) {
            var s, c, h, v, b = n._parts, C = b.length, B = this._ctx;
            if (C) {
              for (B.beginPath(), s = 0; s < C; s++) {
                for (c = 0, h = b[s].length; c < h; c++)
                  v = b[s][c], B[c ? "lineTo" : "moveTo"](v.x, v.y);
                l && B.closePath();
              }
              this._fillStroke(B, n);
            }
          }
        },
        _updateCircle: function(n) {
          if (!(!this._drawing || n._empty())) {
            var l = n._point, s = this._ctx, c = Math.max(Math.round(n._radius), 1), h = (Math.max(Math.round(n._radiusY), 1) || c) / c;
            h !== 1 && (s.save(), s.scale(1, h)), s.beginPath(), s.arc(l.x, l.y / h, c, 0, Math.PI * 2, !1), h !== 1 && s.restore(), this._fillStroke(s, n);
          }
        },
        _fillStroke: function(n, l) {
          var s = l.options;
          s.fill && (n.globalAlpha = s.fillOpacity, n.fillStyle = s.fillColor || s.color, n.fill(s.fillRule || "evenodd")), s.stroke && s.weight !== 0 && (n.setLineDash && n.setLineDash(l.options && l.options._dashArray || []), n.globalAlpha = s.opacity, n.lineWidth = s.weight, n.strokeStyle = s.color, n.lineCap = s.lineCap, n.lineJoin = s.lineJoin, n.stroke());
        },
        // Canvas obviously doesn't have mouse events for individual drawn objects,
        // so we emulate that by calculating what's under the mouse on mousemove/click manually
        _onClick: function(n) {
          for (var l = this._map.mouseEventToLayerPoint(n), s, c, h = this._drawFirst; h; h = h.next)
            s = h.layer, s.options.interactive && s._containsPoint(l) && (!(n.type === "click" || n.type === "preclick") || !this._map._draggableMoved(s)) && (c = s);
          this._fireEvent(c ? [c] : !1, n);
        },
        _onMouseMove: function(n) {
          if (!(!this._map || this._map.dragging.moving() || this._map._animatingZoom)) {
            var l = this._map.mouseEventToLayerPoint(n);
            this._handleMouseHover(n, l);
          }
        },
        _handleMouseOut: function(n) {
          var l = this._hoveredLayer;
          l && (se(this._container, "leaflet-interactive"), this._fireEvent([l], n, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = !1);
        },
        _handleMouseHover: function(n, l) {
          if (!this._mouseHoverThrottled) {
            for (var s, c, h = this._drawFirst; h; h = h.next)
              s = h.layer, s.options.interactive && s._containsPoint(l) && (c = s);
            c !== this._hoveredLayer && (this._handleMouseOut(n), c && (Mt(this._container, "leaflet-interactive"), this._fireEvent([c], n, "mouseover"), this._hoveredLayer = c)), this._fireEvent(this._hoveredLayer ? [this._hoveredLayer] : !1, n), this._mouseHoverThrottled = !0, setTimeout(E(function() {
              this._mouseHoverThrottled = !1;
            }, this), 32);
          }
        },
        _fireEvent: function(n, l, s) {
          this._map._fireDOMEvent(l, s || l.type, n);
        },
        _bringToFront: function(n) {
          var l = n._order;
          if (l) {
            var s = l.next, c = l.prev;
            if (s)
              s.prev = c;
            else
              return;
            c ? c.next = s : s && (this._drawFirst = s), l.prev = this._drawLast, this._drawLast.next = l, l.next = null, this._drawLast = l, this._requestRedraw(n);
          }
        },
        _bringToBack: function(n) {
          var l = n._order;
          if (l) {
            var s = l.next, c = l.prev;
            if (c)
              c.next = s;
            else
              return;
            s ? s.prev = c : c && (this._drawLast = c), l.prev = null, l.next = this._drawFirst, this._drawFirst.prev = l, this._drawFirst = l, this._requestRedraw(n);
          }
        }
      });
      function ya(n) {
        return gt.canvas ? new mo(n) : null;
      }
      var Ui = (function() {
        try {
          return document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml"), function(n) {
            return document.createElement("<lvml:" + n + ' class="lvml">');
          };
        } catch {
        }
        return function(n) {
          return document.createElement("<" + n + ' xmlns="urn:schemas-microsoft.com:vml" class="lvml">');
        };
      })(), Ks = {
        _initContainer: function() {
          this._container = Qt("div", "leaflet-vml-container");
        },
        _update: function() {
          this._map._animatingZoom || (Fe.prototype._update.call(this), this.fire("update"));
        },
        _initPath: function(n) {
          var l = n._container = Ui("shape");
          Mt(l, "leaflet-vml-shape " + (this.options.className || "")), l.coordsize = "1 1", n._path = Ui("path"), l.appendChild(n._path), this._updateStyle(n), this._layers[k(n)] = n;
        },
        _addPath: function(n) {
          var l = n._container;
          this._container.appendChild(l), n.options.interactive && n.addInteractiveTarget(l);
        },
        _removePath: function(n) {
          var l = n._container;
          ee(l), n.removeInteractiveTarget(l), delete this._layers[k(n)];
        },
        _updateStyle: function(n) {
          var l = n._stroke, s = n._fill, c = n.options, h = n._container;
          h.stroked = !!c.stroke, h.filled = !!c.fill, c.stroke ? (l || (l = n._stroke = Ui("stroke")), h.appendChild(l), l.weight = c.weight + "px", l.color = c.color, l.opacity = c.opacity, c.dashArray ? l.dashStyle = st(c.dashArray) ? c.dashArray.join(" ") : c.dashArray.replace(/( *, *)/g, " ") : l.dashStyle = "", l.endcap = c.lineCap.replace("butt", "flat"), l.joinstyle = c.lineJoin) : l && (h.removeChild(l), n._stroke = null), c.fill ? (s || (s = n._fill = Ui("fill")), h.appendChild(s), s.color = c.fillColor || c.color, s.opacity = c.fillOpacity) : s && (h.removeChild(s), n._fill = null);
        },
        _updateCircle: function(n) {
          var l = n._point.round(), s = Math.round(n._radius), c = Math.round(n._radiusY || s);
          this._setPath(n, n._empty() ? "M0 0" : "AL " + l.x + "," + l.y + " " + s + "," + c + " 0," + 65535 * 360);
        },
        _setPath: function(n, l) {
          n._path.v = l;
        },
        _bringToFront: function(n) {
          Jn(n._container);
        },
        _bringToBack: function(n) {
          dn(n._container);
        }
      }, Pn = gt.vml ? Ui : Rn, qn = Fe.extend({
        _initContainer: function() {
          this._container = Pn("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = Pn("g"), this._container.appendChild(this._rootGroup);
        },
        _destroyContainer: function() {
          ee(this._container), ne(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
        },
        _update: function() {
          if (!(this._map._animatingZoom && this._bounds)) {
            Fe.prototype._update.call(this);
            var n = this._bounds, l = n.getSize(), s = this._container;
            (!this._svgSize || !this._svgSize.equals(l)) && (this._svgSize = l, s.setAttribute("width", l.x), s.setAttribute("height", l.y)), xe(s, n.min), s.setAttribute("viewBox", [n.min.x, n.min.y, l.x, l.y].join(" ")), this.fire("update");
          }
        },
        // methods below are called by vector layers implementations
        _initPath: function(n) {
          var l = n._path = Pn("path");
          n.options.className && Mt(l, n.options.className), n.options.interactive && Mt(l, "leaflet-interactive"), this._updateStyle(n), this._layers[k(n)] = n;
        },
        _addPath: function(n) {
          this._rootGroup || this._initContainer(), this._rootGroup.appendChild(n._path), n.addInteractiveTarget(n._path);
        },
        _removePath: function(n) {
          ee(n._path), n.removeInteractiveTarget(n._path), delete this._layers[k(n)];
        },
        _updatePath: function(n) {
          n._project(), n._update();
        },
        _updateStyle: function(n) {
          var l = n._path, s = n.options;
          l && (s.stroke ? (l.setAttribute("stroke", s.color), l.setAttribute("stroke-opacity", s.opacity), l.setAttribute("stroke-width", s.weight), l.setAttribute("stroke-linecap", s.lineCap), l.setAttribute("stroke-linejoin", s.lineJoin), s.dashArray ? l.setAttribute("stroke-dasharray", s.dashArray) : l.removeAttribute("stroke-dasharray"), s.dashOffset ? l.setAttribute("stroke-dashoffset", s.dashOffset) : l.removeAttribute("stroke-dashoffset")) : l.setAttribute("stroke", "none"), s.fill ? (l.setAttribute("fill", s.fillColor || s.color), l.setAttribute("fill-opacity", s.fillOpacity), l.setAttribute("fill-rule", s.fillRule || "evenodd")) : l.setAttribute("fill", "none"));
        },
        _updatePoly: function(n, l) {
          this._setPath(n, X(n._parts, l));
        },
        _updateCircle: function(n) {
          var l = n._point, s = Math.max(Math.round(n._radius), 1), c = Math.max(Math.round(n._radiusY), 1) || s, h = "a" + s + "," + c + " 0 1,0 ", v = n._empty() ? "M0 0" : "M" + (l.x - s) + "," + l.y + h + s * 2 + ",0 " + h + -s * 2 + ",0 ";
          this._setPath(n, v);
        },
        _setPath: function(n, l) {
          n._path.setAttribute("d", l);
        },
        // SVG does not have the concept of zIndex so we resort to changing the DOM order of elements
        _bringToFront: function(n) {
          Jn(n._path);
        },
        _bringToBack: function(n) {
          dn(n._path);
        }
      });
      gt.vml && qn.include(Ks);
      function po(n) {
        return gt.svg || gt.vml ? new qn(n) : null;
      }
      Bt.include({
        // @namespace Map; @method getRenderer(layer: Path): Renderer
        // Returns the instance of `Renderer` that should be used to render the given
        // `Path`. It will ensure that the `renderer` options of the map and paths
        // are respected, and that the renderers do exist on the map.
        getRenderer: function(n) {
          var l = n.options.renderer || this._getPaneRenderer(n.options.pane) || this.options.renderer || this._renderer;
          return l || (l = this._renderer = this._createRenderer()), this.hasLayer(l) || this.addLayer(l), l;
        },
        _getPaneRenderer: function(n) {
          if (n === "overlayPane" || n === void 0)
            return !1;
          var l = this._paneRenderers[n];
          return l === void 0 && (l = this._createRenderer({ pane: n }), this._paneRenderers[n] = l), l;
        },
        _createRenderer: function(n) {
          return this.options.preferCanvas && ya(n) || po(n);
        }
      });
      var Ar = ji.extend({
        initialize: function(n, l) {
          ji.prototype.initialize.call(this, this._boundsToLatLngs(n), l);
        },
        // @method setBounds(latLngBounds: LatLngBounds): this
        // Redraws the rectangle with the passed bounds.
        setBounds: function(n) {
          return this.setLatLngs(this._boundsToLatLngs(n));
        },
        _boundsToLatLngs: function(n) {
          return n = w(n), [
            n.getSouthWest(),
            n.getNorthWest(),
            n.getNorthEast(),
            n.getSouthEast()
          ];
        }
      });
      function ki(n, l) {
        return new Ar(n, l);
      }
      qn.create = Pn, qn.pointsToPath = X, Je.geometryToLayer = ro, Je.coordsToLatLng = br, Je.coordsToLatLngs = pl, Je.latLngToCoords = so, Je.latLngsToCoords = mi, Je.getFeature = Hn, Je.asFeature = uo, Bt.mergeOptions({
        // @option boxZoom: Boolean = true
        // Whether the map can be zoomed to a rectangular area specified by
        // dragging the mouse while pressing the shift key.
        boxZoom: !0
      });
      var Or = sn.extend({
        initialize: function(n) {
          this._map = n, this._container = n._container, this._pane = n._panes.overlayPane, this._resetStateTimeout = 0, n.on("unload", this._destroy, this);
        },
        addHooks: function() {
          Tt(this._container, "mousedown", this._onMouseDown, this);
        },
        removeHooks: function() {
          ne(this._container, "mousedown", this._onMouseDown, this);
        },
        moved: function() {
          return this._moved;
        },
        _destroy: function() {
          ee(this._pane), delete this._pane;
        },
        _resetState: function() {
          this._resetStateTimeout = 0, this._moved = !1;
        },
        _clearDeferredResetState: function() {
          this._resetStateTimeout !== 0 && (clearTimeout(this._resetStateTimeout), this._resetStateTimeout = 0);
        },
        _onMouseDown: function(n) {
          if (!n.shiftKey || n.which !== 1 && n.button !== 1)
            return !1;
          this._clearDeferredResetState(), this._resetState(), ia(), la(), this._startPoint = this._map.mouseEventToContainerPoint(n), Tt(document, {
            contextmenu: Fn,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseMove: function(n) {
          this._moved || (this._moved = !0, this._box = Qt("div", "leaflet-zoom-box", this._container), Mt(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(n);
          var l = new Lt(this._point, this._startPoint), s = l.getSize();
          xe(this._box, l.min), this._box.style.width = s.x + "px", this._box.style.height = s.y + "px";
        },
        _finish: function() {
          this._moved && (ee(this._box), se(this._container, "leaflet-crosshair")), rl(), oa(), ne(document, {
            contextmenu: Fn,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseUp: function(n) {
          if (!(n.which !== 1 && n.button !== 1) && (this._finish(), !!this._moved)) {
            this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(E(this._resetState, this), 0);
            var l = new re(
              this._map.containerPointToLatLng(this._startPoint),
              this._map.containerPointToLatLng(this._point)
            );
            this._map.fitBounds(l).fire("boxzoomend", { boxZoomBounds: l });
          }
        },
        _onKeyDown: function(n) {
          n.keyCode === 27 && (this._finish(), this._clearDeferredResetState(), this._resetState());
        }
      });
      Bt.addInitHook("addHandler", "boxZoom", Or), Bt.mergeOptions({
        // @option doubleClickZoom: Boolean|String = true
        // Whether the map can be zoomed in by double clicking on it and
        // zoomed out by double clicking while holding shift. If passed
        // `'center'`, double-click zoom will zoom to the center of the
        //  view regardless of where the mouse was.
        doubleClickZoom: !0
      });
      var Mr = sn.extend({
        addHooks: function() {
          this._map.on("dblclick", this._onDoubleClick, this);
        },
        removeHooks: function() {
          this._map.off("dblclick", this._onDoubleClick, this);
        },
        _onDoubleClick: function(n) {
          var l = this._map, s = l.getZoom(), c = l.options.zoomDelta, h = n.originalEvent.shiftKey ? s - c : s + c;
          l.options.doubleClickZoom === "center" ? l.setZoom(h) : l.setZoomAround(n.containerPoint, h);
        }
      });
      Bt.addInitHook("addHandler", "doubleClickZoom", Mr), Bt.mergeOptions({
        // @option dragging: Boolean = true
        // Whether the map is draggable with mouse/touch or not.
        dragging: !0,
        // @section Panning Inertia Options
        // @option inertia: Boolean = *
        // If enabled, panning of the map will have an inertia effect where
        // the map builds momentum while dragging and continues moving in
        // the same direction for some time. Feels especially nice on touch
        // devices. Enabled by default.
        inertia: !0,
        // @option inertiaDeceleration: Number = 3000
        // The rate with which the inertial movement slows down, in pixels/second².
        inertiaDeceleration: 3400,
        // px/s^2
        // @option inertiaMaxSpeed: Number = Infinity
        // Max speed of the inertial movement, in pixels/second.
        inertiaMaxSpeed: 1 / 0,
        // px/s
        // @option easeLinearity: Number = 0.2
        easeLinearity: 0.2,
        // TODO refactor, move to CRS
        // @option worldCopyJump: Boolean = false
        // With this option enabled, the map tracks when you pan to another "copy"
        // of the world and seamlessly jumps to the original one so that all overlays
        // like markers and vector layers are still visible.
        worldCopyJump: !1,
        // @option maxBoundsViscosity: Number = 0.0
        // If `maxBounds` is set, this option will control how solid the bounds
        // are when dragging the map around. The default value of `0.0` allows the
        // user to drag outside the bounds at normal speed, higher values will
        // slow down map dragging outside bounds, and `1.0` makes the bounds fully
        // solid, preventing the user from dragging outside the bounds.
        maxBoundsViscosity: 0
      });
      var Cr = sn.extend({
        addHooks: function() {
          if (!this._draggable) {
            var n = this._map;
            this._draggable = new Ye(n._mapPane, n._container), this._draggable.on({
              dragstart: this._onDragStart,
              drag: this._onDrag,
              dragend: this._onDragEnd
            }, this), this._draggable.on("predrag", this._onPreDragLimit, this), n.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), n.on("zoomend", this._onZoomEnd, this), n.whenReady(this._onZoomEnd, this));
          }
          Mt(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
        },
        removeHooks: function() {
          se(this._map._container, "leaflet-grab"), se(this._map._container, "leaflet-touch-drag"), this._draggable.disable();
        },
        moved: function() {
          return this._draggable && this._draggable._moved;
        },
        moving: function() {
          return this._draggable && this._draggable._moving;
        },
        _onDragStart: function() {
          var n = this._map;
          if (n._stop(), this._map.options.maxBounds && this._map.options.maxBoundsViscosity) {
            var l = w(this._map.options.maxBounds);
            this._offsetLimit = Yt(
              this._map.latLngToContainerPoint(l.getNorthWest()).multiplyBy(-1),
              this._map.latLngToContainerPoint(l.getSouthEast()).multiplyBy(-1).add(this._map.getSize())
            ), this._viscosity = Math.min(1, Math.max(0, this._map.options.maxBoundsViscosity));
          } else
            this._offsetLimit = null;
          n.fire("movestart").fire("dragstart"), n.options.inertia && (this._positions = [], this._times = []);
        },
        _onDrag: function(n) {
          if (this._map.options.inertia) {
            var l = this._lastTime = +/* @__PURE__ */ new Date(), s = this._lastPos = this._draggable._absPos || this._draggable._newPos;
            this._positions.push(s), this._times.push(l), this._prunePositions(l);
          }
          this._map.fire("move", n).fire("drag", n);
        },
        _prunePositions: function(n) {
          for (; this._positions.length > 1 && n - this._times[0] > 50; )
            this._positions.shift(), this._times.shift();
        },
        _onZoomEnd: function() {
          var n = this._map.getSize().divideBy(2), l = this._map.latLngToLayerPoint([0, 0]);
          this._initialWorldOffset = l.subtract(n).x, this._worldWidth = this._map.getPixelWorldBounds().getSize().x;
        },
        _viscousLimit: function(n, l) {
          return n - (n - l) * this._viscosity;
        },
        _onPreDragLimit: function() {
          if (!(!this._viscosity || !this._offsetLimit)) {
            var n = this._draggable._newPos.subtract(this._draggable._startPos), l = this._offsetLimit;
            n.x < l.min.x && (n.x = this._viscousLimit(n.x, l.min.x)), n.y < l.min.y && (n.y = this._viscousLimit(n.y, l.min.y)), n.x > l.max.x && (n.x = this._viscousLimit(n.x, l.max.x)), n.y > l.max.y && (n.y = this._viscousLimit(n.y, l.max.y)), this._draggable._newPos = this._draggable._startPos.add(n);
          }
        },
        _onPreDragWrap: function() {
          var n = this._worldWidth, l = Math.round(n / 2), s = this._initialWorldOffset, c = this._draggable._newPos.x, h = (c - l + s) % n + l - s, v = (c + l + s) % n - l - s, b = Math.abs(h + s) < Math.abs(v + s) ? h : v;
          this._draggable._absPos = this._draggable._newPos.clone(), this._draggable._newPos.x = b;
        },
        _onDragEnd: function(n) {
          var l = this._map, s = l.options, c = !s.inertia || n.noInertia || this._times.length < 2;
          if (l.fire("dragend", n), c)
            l.fire("moveend");
          else {
            this._prunePositions(+/* @__PURE__ */ new Date());
            var h = this._lastPos.subtract(this._positions[0]), v = (this._lastTime - this._times[0]) / 1e3, b = s.easeLinearity, C = h.multiplyBy(b / v), B = C.distanceTo([0, 0]), I = Math.min(s.inertiaMaxSpeed, B), rt = C.multiplyBy(I / B), wt = I / (s.inertiaDeceleration * b), Ct = rt.multiplyBy(-wt / 2).round();
            !Ct.x && !Ct.y ? l.fire("moveend") : (Ct = l._limitOffset(Ct, l.options.maxBounds), yt(function() {
              l.panBy(Ct, {
                duration: wt,
                easeLinearity: b,
                noMoveStart: !0,
                animate: !0
              });
            }));
          }
        }
      });
      Bt.addInitHook("addHandler", "dragging", Cr), Bt.mergeOptions({
        // @option keyboard: Boolean = true
        // Makes the map focusable and allows users to navigate the map with keyboard
        // arrows and `+`/`-` keys.
        keyboard: !0,
        // @option keyboardPanDelta: Number = 80
        // Amount of pixels to pan when pressing an arrow key.
        keyboardPanDelta: 80
      });
      var Js = sn.extend({
        keyCodes: {
          left: [37],
          right: [39],
          down: [40],
          up: [38],
          zoomIn: [187, 107, 61, 171],
          zoomOut: [189, 109, 54, 173]
        },
        initialize: function(n) {
          this._map = n, this._setPanDelta(n.options.keyboardPanDelta), this._setZoomDelta(n.options.zoomDelta);
        },
        addHooks: function() {
          var n = this._map._container;
          n.tabIndex <= 0 && (n.tabIndex = "0"), Tt(n, {
            focus: this._onFocus,
            blur: this._onBlur,
            mousedown: this._onMouseDown
          }, this), this._map.on({
            focus: this._addHooks,
            blur: this._removeHooks
          }, this);
        },
        removeHooks: function() {
          this._removeHooks(), ne(this._map._container, {
            focus: this._onFocus,
            blur: this._onBlur,
            mousedown: this._onMouseDown
          }, this), this._map.off({
            focus: this._addHooks,
            blur: this._removeHooks
          }, this);
        },
        _onMouseDown: function() {
          if (!this._focused) {
            var n = document.body, l = document.documentElement, s = n.scrollTop || l.scrollTop, c = n.scrollLeft || l.scrollLeft;
            this._map._container.focus(), window.scrollTo(c, s);
          }
        },
        _onFocus: function() {
          this._focused = !0, this._map.fire("focus");
        },
        _onBlur: function() {
          this._focused = !1, this._map.fire("blur");
        },
        _setPanDelta: function(n) {
          var l = this._panKeys = {}, s = this.keyCodes, c, h;
          for (c = 0, h = s.left.length; c < h; c++)
            l[s.left[c]] = [-1 * n, 0];
          for (c = 0, h = s.right.length; c < h; c++)
            l[s.right[c]] = [n, 0];
          for (c = 0, h = s.down.length; c < h; c++)
            l[s.down[c]] = [0, n];
          for (c = 0, h = s.up.length; c < h; c++)
            l[s.up[c]] = [0, -1 * n];
        },
        _setZoomDelta: function(n) {
          var l = this._zoomKeys = {}, s = this.keyCodes, c, h;
          for (c = 0, h = s.zoomIn.length; c < h; c++)
            l[s.zoomIn[c]] = n;
          for (c = 0, h = s.zoomOut.length; c < h; c++)
            l[s.zoomOut[c]] = -n;
        },
        _addHooks: function() {
          Tt(document, "keydown", this._onKeyDown, this);
        },
        _removeHooks: function() {
          ne(document, "keydown", this._onKeyDown, this);
        },
        _onKeyDown: function(n) {
          if (!(n.altKey || n.ctrlKey || n.metaKey)) {
            var l = n.keyCode, s = this._map, c;
            if (l in this._panKeys) {
              if (!s._panAnim || !s._panAnim._inProgress)
                if (c = this._panKeys[l], n.shiftKey && (c = lt(c).multiplyBy(3)), s.options.maxBounds && (c = s._limitOffset(lt(c), s.options.maxBounds)), s.options.worldCopyJump) {
                  var h = s.wrapLatLng(s.unproject(s.project(s.getCenter()).add(c)));
                  s.panTo(h);
                } else
                  s.panBy(c);
            } else if (l in this._zoomKeys)
              s.setZoom(s.getZoom() + (n.shiftKey ? 3 : 1) * this._zoomKeys[l]);
            else if (l === 27 && s._popup && s._popup.options.closeOnEscapeKey)
              s.closePopup();
            else
              return;
            Fn(n);
          }
        }
      });
      Bt.addInitHook("addHandler", "keyboard", Js), Bt.mergeOptions({
        // @section Mouse wheel options
        // @option scrollWheelZoom: Boolean|String = true
        // Whether the map can be zoomed by using the mouse wheel. If passed `'center'`,
        // it will zoom to the center of the view regardless of where the mouse was.
        scrollWheelZoom: !0,
        // @option wheelDebounceTime: Number = 40
        // Limits the rate at which a wheel can fire (in milliseconds). By default
        // user can't zoom via wheel more often than once per 40 ms.
        wheelDebounceTime: 40,
        // @option wheelPxPerZoomLevel: Number = 60
        // How many scroll pixels (as reported by [L.DomEvent.getWheelDelta](#domevent-getwheeldelta))
        // mean a change of one full zoom level. Smaller values will make wheel-zooming
        // faster (and vice versa).
        wheelPxPerZoomLevel: 60
      });
      var Fs = sn.extend({
        addHooks: function() {
          Tt(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
        },
        removeHooks: function() {
          ne(this._map._container, "wheel", this._onWheelScroll, this);
        },
        _onWheelScroll: function(n) {
          var l = zn(n), s = this._map.options.wheelDebounceTime;
          this._delta += l, this._lastMousePos = this._map.mouseEventToContainerPoint(n), this._startTime || (this._startTime = +/* @__PURE__ */ new Date());
          var c = Math.max(s - (+/* @__PURE__ */ new Date() - this._startTime), 0);
          clearTimeout(this._timer), this._timer = setTimeout(E(this._performZoom, this), c), Fn(n);
        },
        _performZoom: function() {
          var n = this._map, l = n.getZoom(), s = this._map.options.zoomSnap || 0;
          n._stop();
          var c = this._delta / (this._map.options.wheelPxPerZoomLevel * 4), h = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(c)))) / Math.LN2, v = s ? Math.ceil(h / s) * s : h, b = n._limitZoom(l + (this._delta > 0 ? v : -v)) - l;
          this._delta = 0, this._startTime = null, b && (n.options.scrollWheelZoom === "center" ? n.setZoom(l + b) : n.setZoomAround(this._lastMousePos, l + b));
        }
      });
      Bt.addInitHook("addHandler", "scrollWheelZoom", Fs);
      var Pc = 600;
      Bt.mergeOptions({
        // @section Touch interaction options
        // @option tapHold: Boolean
        // Enables simulation of `contextmenu` event, default is `true` for mobile Safari.
        tapHold: gt.touchNative && gt.safari && gt.mobile,
        // @option tapTolerance: Number = 15
        // The max number of pixels a user can shift his finger during touch
        // for it to be considered a valid tap.
        tapTolerance: 15
      });
      var Nr = sn.extend({
        addHooks: function() {
          Tt(this._map._container, "touchstart", this._onDown, this);
        },
        removeHooks: function() {
          ne(this._map._container, "touchstart", this._onDown, this);
        },
        _onDown: function(n) {
          if (clearTimeout(this._holdTimeout), n.touches.length === 1) {
            var l = n.touches[0];
            this._startPos = this._newPos = new J(l.clientX, l.clientY), this._holdTimeout = setTimeout(E(function() {
              this._cancel(), this._isTapValid() && (Tt(document, "touchend", Ee), Tt(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", l));
            }, this), Pc), Tt(document, "touchend touchcancel contextmenu", this._cancel, this), Tt(document, "touchmove", this._onMove, this);
          }
        },
        _cancelClickPrevent: function n() {
          ne(document, "touchend", Ee), ne(document, "touchend touchcancel", n);
        },
        _cancel: function() {
          clearTimeout(this._holdTimeout), ne(document, "touchend touchcancel contextmenu", this._cancel, this), ne(document, "touchmove", this._onMove, this);
        },
        _onMove: function(n) {
          var l = n.touches[0];
          this._newPos = new J(l.clientX, l.clientY);
        },
        _isTapValid: function() {
          return this._newPos.distanceTo(this._startPos) <= this._map.options.tapTolerance;
        },
        _simulateEvent: function(n, l) {
          var s = new MouseEvent(n, {
            bubbles: !0,
            cancelable: !0,
            view: window,
            // detail: 1,
            screenX: l.screenX,
            screenY: l.screenY,
            clientX: l.clientX,
            clientY: l.clientY
            // button: 2,
            // buttons: 2
          });
          s._simulated = !0, l.target.dispatchEvent(s);
        }
      });
      Bt.addInitHook("addHandler", "tapHold", Nr), Bt.mergeOptions({
        // @section Touch interaction options
        // @option touchZoom: Boolean|String = *
        // Whether the map can be zoomed by touch-dragging with two fingers. If
        // passed `'center'`, it will zoom to the center of the view regardless of
        // where the touch events (fingers) were. Enabled for touch-capable web
        // browsers.
        touchZoom: gt.touch,
        // @option bounceAtZoomLimits: Boolean = true
        // Set it to false if you don't want the map to zoom beyond min/max zoom
        // and then bounce back when pinch-zooming.
        bounceAtZoomLimits: !0
      });
      var Lr = sn.extend({
        addHooks: function() {
          Mt(this._map._container, "leaflet-touch-zoom"), Tt(this._map._container, "touchstart", this._onTouchStart, this);
        },
        removeHooks: function() {
          se(this._map._container, "leaflet-touch-zoom"), ne(this._map._container, "touchstart", this._onTouchStart, this);
        },
        _onTouchStart: function(n) {
          var l = this._map;
          if (!(!n.touches || n.touches.length !== 2 || l._animatingZoom || this._zooming)) {
            var s = l.mouseEventToContainerPoint(n.touches[0]), c = l.mouseEventToContainerPoint(n.touches[1]);
            this._centerPoint = l.getSize()._divideBy(2), this._startLatLng = l.containerPointToLatLng(this._centerPoint), l.options.touchZoom !== "center" && (this._pinchStartLatLng = l.containerPointToLatLng(s.add(c)._divideBy(2))), this._startDist = s.distanceTo(c), this._startZoom = l.getZoom(), this._moved = !1, this._zooming = !0, l._stop(), Tt(document, "touchmove", this._onTouchMove, this), Tt(document, "touchend touchcancel", this._onTouchEnd, this), Ee(n);
          }
        },
        _onTouchMove: function(n) {
          if (!(!n.touches || n.touches.length !== 2 || !this._zooming)) {
            var l = this._map, s = l.mouseEventToContainerPoint(n.touches[0]), c = l.mouseEventToContainerPoint(n.touches[1]), h = s.distanceTo(c) / this._startDist;
            if (this._zoom = l.getScaleZoom(h, this._startZoom), !l.options.bounceAtZoomLimits && (this._zoom < l.getMinZoom() && h < 1 || this._zoom > l.getMaxZoom() && h > 1) && (this._zoom = l._limitZoom(this._zoom)), l.options.touchZoom === "center") {
              if (this._center = this._startLatLng, h === 1)
                return;
            } else {
              var v = s._add(c)._divideBy(2)._subtract(this._centerPoint);
              if (h === 1 && v.x === 0 && v.y === 0)
                return;
              this._center = l.unproject(l.project(this._pinchStartLatLng, this._zoom).subtract(v), this._zoom);
            }
            this._moved || (l._moveStart(!0, !1), this._moved = !0), Dt(this._animRequest);
            var b = E(l._move, l, this._center, this._zoom, { pinch: !0, round: !1 }, void 0);
            this._animRequest = yt(b, this, !0), Ee(n);
          }
        },
        _onTouchEnd: function() {
          if (!this._moved || !this._zooming) {
            this._zooming = !1;
            return;
          }
          this._zooming = !1, Dt(this._animRequest), ne(document, "touchmove", this._onTouchMove, this), ne(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom));
        }
      });
      Bt.addInitHook("addHandler", "touchZoom", Lr), Bt.BoxZoom = Or, Bt.DoubleClickZoom = Mr, Bt.Drag = Cr, Bt.Keyboard = Js, Bt.ScrollWheelZoom = Fs, Bt.TapHold = Nr, Bt.TouchZoom = Lr, m.Bounds = Lt, m.Browser = gt, m.CRS = ut, m.Canvas = mo, m.Circle = yr, m.CircleMarker = ma, m.Class = te, m.Control = rn, m.DivIcon = va, m.DivOverlay = Zn, m.DomEvent = cr, m.DomUtil = Oc, m.Draggable = Ye, m.Evented = pt, m.FeatureGroup = ti, m.GeoJSON = Je, m.GridLayer = _a, m.Handler = sn, m.Icon = da, m.ImageOverlay = ga, m.LatLng = H, m.LatLngBounds = re, m.Layer = yn, m.LayerGroup = ha, m.LineUtil = Nc, m.Map = Bt, m.Marker = oo, m.Mixin = Bs, m.Path = di, m.Point = J, m.PolyUtil = dr, m.Polygon = ji, m.Polyline = kn, m.Popup = co, m.PosAnimation = Di, m.Projection = _r, m.Rectangle = Ar, m.Renderer = Fe, m.SVG = qn, m.SVGOverlay = wr, m.TileLayer = Bi, m.Tooltip = fo, m.Transformation = ft, m.Util = ge, m.VideoOverlay = Tr, m.bind = E, m.bounds = Yt, m.canvas = ya, m.circle = qs, m.circleMarker = ml, m.control = sa, m.divIcon = zr, m.extend = _, m.featureGroup = jc, m.geoJSON = xr, m.geoJson = Xs, m.gridLayer = Is, m.icon = Bc, m.imageOverlay = Sr, m.latLng = $, m.latLngBounds = w, m.layerGroup = Rc, m.map = js, m.marker = Uc, m.point = lt, m.polygon = Gs, m.polyline = Ys, m.popup = Hc, m.rectangle = ki, m.setOptions = V, m.stamp = k, m.svg = po, m.svgOverlay = kc, m.tileLayer = Er, m.tooltip = un, m.transformation = St, m.version = p, m.videoOverlay = Qs;
      var Dr = window.L;
      m.noConflict = function() {
        return window.L = Dr, this;
      }, window.L = m;
    }));
  })(vs, vs.exports)), vs.exports;
}
var wb = Tb();
const Ln = /* @__PURE__ */ xd(wb), Yv = [
  "#ef4444",
  "#3b82f6",
  "#22c55e",
  "#f59e0b",
  "#a855f7",
  "#14b8a6",
  "#ec4899",
  "#84cc16",
  "#06b6d4",
  "#f97316",
  "#8b5cf6",
  "#eab308",
  "#10b981",
  "#f43f5e",
  "#0ea5e9",
  "#d946ef",
  "#65a30d",
  "#fb7185",
  "#2dd4bf"
], Mi = (u) => Yv[u % Yv.length];
function Qo(u) {
  const d = (m) => String(m).padStart(2, "0");
  return `${u.getFullYear()}-${d(u.getMonth() + 1)}-${d(u.getDate())}`;
}
function Ko(u, d) {
  const [m, p, _] = u.split("-").map(Number);
  return Qo(new Date(m, p - 1, _ + d));
}
const jl = (u, d) => new Date(u * 1e3).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: d }), zb = (u, d) => new Date(u * 1e3).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short", timeZone: d });
function Ul(u) {
  const d = Math.round(u / 60);
  if (d < 60) return `${d}m`;
  const m = Math.floor(d / 60);
  return m >= 24 ? `${Math.floor(m / 24)}d ${m % 24}h` : `${m}h ${String(d % 60).padStart(2, "0")}m`;
}
const _s = (u) => `${(u / 1609.344).toFixed(1)} mi`;
function j0(u, d) {
  if (!u.length || d < u[0][0]) return null;
  let m = 0, p = u.length - 1;
  for (; m < p; ) {
    const j = m + p + 1 >> 1;
    u[j][0] <= d ? m = j : p = j - 1;
  }
  const _ = u[m], S = u[m + 1];
  if (!S || S[0] - _[0] > 3 * 3600 || _[6] === 0 && (_[3] ?? 0) < 7) return { lat: _[1], lon: _[2], fix: _ };
  const E = (d - _[0]) / (S[0] - _[0]);
  return { lat: _[1] + (S[1] - _[1]) * E, lon: _[2] + (S[2] - _[2]) * E, fix: _ };
}
const Gv = 120;
function Eb({ day: u, members: d, visible: m, t: p, now: _, focus: S, dark: E, wheelzLive: j, followId: k, onLocate: G }) {
  const U = mt.useRef(null), T = mt.useRef(null), Z = mt.useRef(null), tt = mt.useRef(null), xt = mt.useRef(/* @__PURE__ */ new Map()), V = mt.useRef(/* @__PURE__ */ new Map()), P = mt.useRef(/* @__PURE__ */ new Map()), ot = mt.useRef(null), et = (st, zt, vt, Q, K = 3600) => {
    const nt = P.current.get(Q);
    nt && cancelAnimationFrame(nt);
    const Et = st.getLatLng(), Jt = performance.now(), yt = (Dt) => {
      const ge = Math.min(1, (Dt - Jt) / K);
      st.setLatLng([Et.lat + (zt - Et.lat) * ge, Et.lng + (vt - Et.lng) * ge]), ge < 1 ? P.current.set(Q, requestAnimationFrame(yt)) : P.current.delete(Q);
    };
    P.current.set(Q, requestAnimationFrame(yt));
  };
  return mt.useEffect(() => {
    if (!U.current || T.current) return;
    const st = Ln.map(U.current, { zoomControl: !1, attributionControl: !0 }).setView([52.04, -1.32], 10);
    Ln.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      referrerPolicy: "strict-origin-when-cross-origin",
      className: E ? "l3-tiles-dark" : "",
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(st), Ln.control.zoom({ position: "bottomright" }).addTo(st), Z.current = Ln.layerGroup().addTo(st), tt.current = Ln.layerGroup().addTo(st), T.current = st;
    const zt = new ResizeObserver(() => st.invalidateSize());
    return zt.observe(U.current), () => {
      zt.disconnect(), st.remove(), T.current = null, xt.current.clear();
      for (const vt of P.current.values()) cancelAnimationFrame(vt);
      P.current.clear();
    };
  }, [E]), mt.useEffect(() => {
    const st = T.current, zt = Z.current;
    if (!st || !zt) return;
    zt.clearLayers();
    const vt = [];
    d.forEach((Q, K) => {
      const nt = u == null ? void 0 : u.members[Q.entity_id];
      if (!nt || !m.has(Q.entity_id) || j && j[Q.entity_id] && Math.abs(p - _) < Gv) return;
      const Et = Mi(K), Jt = nt.fixes.filter((yt) => yt[0] <= p);
      if (Jt.length > 1) {
        const yt = Jt.map((Dt) => [Dt[1], Dt[2]]);
        Ln.polyline(yt, { color: Et, weight: 5, opacity: 0.9, lineCap: "round", lineJoin: "round" }).addTo(zt);
      }
      nt.fixes.forEach((yt) => vt.push([yt[1], yt[2]])), nt.segments.forEach((yt) => {
        yt.type === "stay" && yt.start <= p && Ln.circleMarker([yt.lat, yt.lon], { radius: 5, color: Et, fillColor: Et, fillOpacity: 0.5, weight: 1 }).bindTooltip(yt.label).addTo(zt);
      });
    }), u && ot.current !== u && vt.length && (st.fitBounds(Ln.latLngBounds(vt).pad(0.15), { maxZoom: 15 }), ot.current = u);
  }, [u, d, m, p, _, j]), mt.useEffect(() => {
    const st = T.current;
    if (!st) return;
    const zt = /* @__PURE__ */ new Set();
    d.forEach((vt, Q) => {
      if (j && j[vt.entity_id] && Math.abs(p - _) < Gv) return;
      const K = u == null ? void 0 : u.members[vt.entity_id], nt = K && m.has(vt.entity_id) ? j0(K.fixes, p) : null;
      if (!nt) return;
      zt.add(vt.entity_id);
      let Et = xt.current.get(vt.entity_id);
      if (Et)
        Et.setLatLng([nt.lat, nt.lon]);
      else {
        const Jt = Ln.divIcon({
          className: "",
          iconSize: [34, 34],
          iconAnchor: [17, 17],
          html: `<div class="l3-pin" style="--c:${Mi(Q)};${vt.picture ? `background-image:url('${vt.picture}')` : ""}">${vt.picture ? "" : vt.name.slice(0, 1)}</div>`
        });
        Et = Ln.marker([nt.lat, nt.lon], { icon: Jt, title: vt.name }).addTo(st), Et.on("click", () => G == null ? void 0 : G(vt.entity_id)), xt.current.set(vt.entity_id, Et);
      }
    });
    for (const [vt, Q] of xt.current) zt.has(vt) || (Q.remove(), xt.current.delete(vt));
  }, [u, d, m, p, _, j, G]), mt.useEffect(() => {
    var Q;
    const st = T.current, zt = tt.current;
    if (!st || !zt) return;
    const vt = /* @__PURE__ */ new Set();
    zt.clearLayers();
    for (const [K, nt] of Object.entries(j ?? {})) {
      if (!m.has(K)) continue;
      vt.add(K);
      const Et = d.findIndex((oe) => oe.entity_id === K), Jt = ((Q = d[Et]) == null ? void 0 : Q.name) ?? "Driving now", yt = Mi(Et), Dt = k === K;
      nt.route && nt.route.length > 1 && Ln.polyline(nt.route.map(([oe, W]) => [oe, W]), {
        color: yt,
        weight: 4,
        opacity: 0.55,
        lineCap: "round",
        lineJoin: "round",
        dashArray: "1 8"
      }).addTo(zt);
      const ge = nt.speed_mph != null ? `${Math.round(nt.speed_mph)} mph` : "";
      let te = V.current.get(K);
      if (te)
        et(te, nt.lat, nt.lon, K);
      else {
        const oe = Ln.divIcon({
          className: "",
          iconSize: [30, 30],
          iconAnchor: [15, 15],
          html: `<div class="l3-pin" style="--c:${yt};border-color:#fff;box-shadow:0 0 0 3px color-mix(in srgb, var(--c) 55%, transparent)"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="${nt.heading != null ? `transform:rotate(${nt.heading}deg)` : ""}"><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11h1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-1H3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zm2.1 0h9.8l-1-3H8.1z"/></svg></div>`
        });
        te = Ln.marker([nt.lat, nt.lon], { icon: oe, title: `${Jt} - driving now (Wheelz)`, zIndexOffset: 500 }).addTo(st), te.on("click", () => G == null ? void 0 : G(K)), te.bindTooltip("", { permanent: !0, direction: "top", offset: [0, -16], className: "l3-live-label" }), V.current.set(K, te);
      }
      te.setTooltipContent(`${Jt}${ge ? ` · ${ge}` : ""}${Dt ? " · tracking" : ""}`), Dt && st.panTo([nt.lat, nt.lon], { animate: !0, duration: 3.4, easeLinearity: 1 });
    }
    for (const [K, nt] of V.current) if (!vt.has(K)) {
      nt.remove(), V.current.delete(K);
      const Et = P.current.get(K);
      Et && (cancelAnimationFrame(Et), P.current.delete(K));
    }
  }, [j, d, m, k, G]), mt.useEffect(() => {
    S && T.current && T.current.setView([S.lat, S.lon], 15);
  }, [S]), /* @__PURE__ */ x.jsx("div", { ref: U, className: "l3-map" });
}
const Ab = [7, 30, 90, 365];
function Ob({ hass: u, groupId: d, members: m, groupEntities: p }) {
  var st, zt, vt;
  const [_, S] = mt.useState(30), [E, j] = mt.useState(null), [k, G] = mt.useState(null), [U, T] = mt.useState(null), Z = Qo(/* @__PURE__ */ new Date());
  mt.useEffect(() => {
    let Q = !0;
    return j(null), G(null), u.callWS({ type: "life360_history/stats", start: Ko(Z, -(_ - 1)), end: Z, group_id: d }).then((K) => Q && j(K)).catch((K) => Q && G((K == null ? void 0 : K.message) ?? String(K))), () => {
      Q = !1;
    };
  }, [u, d, _, Z]);
  const tt = mt.useMemo(() => m.filter((Q) => p.includes(Q.entity_id)).map((Q) => {
    const K = E == null ? void 0 : E.members[Q.entity_id], nt = Object.values((K == null ? void 0 : K.daily) ?? {}), Et = (yt) => nt.reduce((Dt, ge) => Dt + ge[yt], 0), Jt = Et("home_s") + Et("away_s");
    return {
      m: Q,
      s: K,
      distance: Et("distance_m"),
      trips: Et("trips"),
      drive: Et("drive_s"),
      homePct: Jt ? Et("home_s") / Jt * 100 : null,
      top: Math.max(0, ...nt.map((yt) => yt.max_kmh ?? 0))
    };
  }), [E, m, p]), xt = mt.useMemo(() => {
    const Q = [];
    for (let K = _ - 1; K >= 0; K--) {
      const nt = Ko(Z, -K);
      Q.push({ date: nt, total: tt.reduce((Et, Jt) => {
        var yt, Dt;
        return Et + (((Dt = (yt = Jt.s) == null ? void 0 : yt.daily[nt]) == null ? void 0 : Dt.distance_m) ?? 0);
      }, 0) });
    }
    return Q;
  }, [tt, _, Z]), V = Math.max(1, ...xt.map((Q) => Q.total)), P = tt.find((Q) => Q.m.entity_id === U) ?? null, ot = tt.reduce((Q, K) => ({ d: Q.d + K.distance, t: Q.t + K.trips, dr: Q.dr + K.drive }), { d: 0, t: 0, dr: 0 }), et = (Q) => Q.split(" ").map((K) => K[0]).slice(0, 2).join("").toUpperCase();
  return /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 1100, margin: "0 auto" }, children: [
    /* @__PURE__ */ x.jsx("div", { style: { display: "flex", gap: 6 }, children: Ab.map((Q) => /* @__PURE__ */ x.jsx("button", { className: "l3-btn", "data-active": Q === _, onClick: () => S(Q), children: Q === 365 ? "12 months" : `${Q} days` }, Q)) }),
    k && /* @__PURE__ */ x.jsx("div", { className: "l3-card", style: { padding: 16, color: "#f87171" }, children: k }),
    !E && !k && /* @__PURE__ */ x.jsx("div", { className: "l3-muted", style: { padding: 16 }, children: "Crunching the history…" }),
    E && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsxs("div", { style: { display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }, children: [
        /* @__PURE__ */ x.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ x.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Distance" }),
          /* @__PURE__ */ x.jsx("b", { children: _s(ot.d) })
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ x.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Trips" }),
          /* @__PURE__ */ x.jsx("b", { children: ot.t })
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ x.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Time driving" }),
          /* @__PURE__ */ x.jsx("b", { children: Ul(ot.dr) })
        ] })
      ] }),
      /* @__PURE__ */ x.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ x.jsx("div", { className: "l3-muted", style: { fontSize: 12, marginBottom: 10 }, children: "Distance per day. Straight lines between reports, so a lower bound." }),
        /* @__PURE__ */ x.jsxs("svg", { viewBox: `0 0 ${xt.length * 10} 100`, preserveAspectRatio: "none", style: { width: "100%", height: 140 }, children: [
          /* @__PURE__ */ x.jsx("defs", { children: /* @__PURE__ */ x.jsxs("linearGradient", { id: "g", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ x.jsx("stop", { offset: "0", stopColor: "var(--accent)" }),
            /* @__PURE__ */ x.jsx("stop", { offset: "1", stopColor: "var(--accent)", stopOpacity: ".25" })
          ] }) }),
          xt.map((Q, K) => {
            const nt = Q.total / V * 96;
            return /* @__PURE__ */ x.jsx("rect", { x: K * 10 + 1.5, y: 100 - nt, width: 7, height: nt, rx: 2, fill: "url(#g)", children: /* @__PURE__ */ x.jsx("title", { children: `${Q.date}: ${_s(Q.total)}` }) }, Q.date);
          })
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "l3-muted", style: { display: "flex", justifyContent: "space-between", fontSize: 11, marginTop: 6 }, children: [
          /* @__PURE__ */ x.jsx("span", { children: (st = xt[0]) == null ? void 0 : st.date }),
          /* @__PURE__ */ x.jsxs("span", { children: [
            "busiest ",
            _s(V)
          ] }),
          /* @__PURE__ */ x.jsx("span", { children: (zt = xt.at(-1)) == null ? void 0 : zt.date })
        ] })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "l3-card", style: { padding: 6, overflowX: "auto" }, children: /* @__PURE__ */ x.jsxs("table", { style: { width: "100%", fontSize: 14, borderCollapse: "collapse" }, children: [
        /* @__PURE__ */ x.jsx("thead", { className: "l3-muted", style: { textAlign: "left", fontSize: 11, textTransform: "uppercase", letterSpacing: ".07em" }, children: /* @__PURE__ */ x.jsx("tr", { children: ["Member", "Distance", "Trips", "Driving", "At home", "Top speed"].map((Q) => /* @__PURE__ */ x.jsx("th", { style: { padding: "10px 12px", fontWeight: 600 }, children: Q }, Q)) }) }),
        /* @__PURE__ */ x.jsx("tbody", { children: tt.map((Q) => {
          const K = Mi(m.indexOf(Q.m));
          return /* @__PURE__ */ x.jsxs("tr", { className: "l3-row", style: { display: "table-row", borderTop: "1px solid var(--line)" }, onClick: () => T(Q.m.entity_id), children: [
            /* @__PURE__ */ x.jsx("td", { style: { padding: "10px 12px" }, children: /* @__PURE__ */ x.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 10 }, children: [
              /* @__PURE__ */ x.jsx("span", { className: "l3-avatar", style: { "--c": K, backgroundColor: K, backgroundImage: Q.m.picture ? `url(${Q.m.picture})` : void 0, width: 28, height: 28 }, children: Q.m.picture ? "" : et(Q.m.name) }),
              Q.m.name
            ] }) }),
            /* @__PURE__ */ x.jsx("td", { children: _s(Q.distance) }),
            /* @__PURE__ */ x.jsx("td", { children: Q.trips }),
            /* @__PURE__ */ x.jsx("td", { children: Ul(Q.drive) }),
            /* @__PURE__ */ x.jsx("td", { children: Q.homePct == null ? "–" : `${Math.round(Q.homePct)}%` }),
            /* @__PURE__ */ x.jsx("td", { children: Q.top ? `${Math.round(Q.top * 0.621371)} mph` : "–" })
          ] }, Q.m.entity_id);
        }) })
      ] }) }),
      P && /* @__PURE__ */ x.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ x.jsxs("div", { style: { fontWeight: 650, marginBottom: 8 }, children: [
          P.m.name,
          ": where the time went"
        ] }),
        (((vt = P.s) == null ? void 0 : vt.places) ?? []).slice(0, 12).map((Q) => {
          var nt, Et;
          const K = ((Et = (nt = P.s) == null ? void 0 : nt.places[0]) == null ? void 0 : Et.total_s) || 1;
          return /* @__PURE__ */ x.jsxs("div", { style: { padding: "6px 0" }, children: [
            /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13.5 }, children: [
              /* @__PURE__ */ x.jsx("span", { children: Q.label }),
              /* @__PURE__ */ x.jsxs("span", { className: "l3-muted", children: [
                Ul(Q.total_s),
                " · ",
                Q.visits,
                " visit",
                Q.visits === 1 ? "" : "s"
              ] })
            ] }),
            /* @__PURE__ */ x.jsx("div", { style: { height: 5, borderRadius: 5, background: "var(--line)", marginTop: 5 }, children: /* @__PURE__ */ x.jsx("div", { style: { height: 5, borderRadius: 5, width: `${Q.total_s / K * 100}%`, background: "var(--accent)" } }) })
          ] }, Q.label);
        })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "l3-muted", style: { fontSize: 12 }, children: "History only goes back as far as it has been stored, so early weeks may be thin." })
    ] })
  ] });
}
const Vv = ["#22c55e", "#f59e0b", "#a855f7", "#14b8a6", "#ec4899", "#84cc16", "#06b6d4", "#f97316", "#eab308", "#10b981", "#8b5cf6"], Xv = (u) => {
  if (u === "Home") return "#60a5fa";
  let d = 0;
  for (const m of u) d = d * 31 + m.charCodeAt(0) >>> 0;
  return Vv[d % Vv.length];
}, Mb = (u) => u.split(" ").map((d) => d[0]).slice(0, 2).join("").toUpperCase();
function Cb({ day: u, members: d, groupMembers: m, date: p, setDate: _, tz: S }) {
  const [E, j] = mt.useState(null), k = Qo(/* @__PURE__ */ new Date()), G = (V) => {
    var P;
    return ((P = d.find((ot) => ot.entity_id === V)) == null ? void 0 : P.name) ?? V;
  }, U = u ? u.end - u.start : 1, T = Array.from({ length: 9 }, (V, P) => P * 3), Z = mt.useMemo(() => {
    var P;
    if (!u) return [];
    const V = [];
    for (const ot of m)
      for (const et of ((P = u.members[ot.entity_id]) == null ? void 0 : P.segments) ?? [])
        et.type === "trip" && (et.start >= u.start && et.from && V.push({ ts: et.start, id: ot.entity_id, text: `left ${et.from}`, out: !0 }), !et.ongoing && et.end < u.end && et.to && V.push({ ts: et.end, id: ot.entity_id, text: `arrived at ${et.to}`, out: !1 }));
    return V.sort((ot, et) => ot.ts - et.ts);
  }, [u, m]), tt = ((u == null ? void 0 : u.meetups) ?? []).filter((V) => V.members.some((P) => m.some((ot) => ot.entity_id === P))), xt = mt.useMemo(() => {
    var P;
    const V = /* @__PURE__ */ new Set();
    for (const ot of m) for (const et of ((P = u == null ? void 0 : u.members[ot.entity_id]) == null ? void 0 : P.segments) ?? []) et.type === "stay" && V.add(et.label);
    return [...V].sort();
  }, [u, m]);
  return /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 1100, margin: "0 auto" }, children: [
    /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ x.jsx("button", { className: "l3-btn l3-icon", onClick: () => _(Ko(p, -1)), children: /* @__PURE__ */ x.jsx(It, { icon: cc }) }),
      /* @__PURE__ */ x.jsx("input", { type: "date", className: "l3-input", value: p, max: k, onChange: (V) => V.target.value && _(V.target.value) }),
      /* @__PURE__ */ x.jsx("button", { className: "l3-btn l3-icon", disabled: p >= k, onClick: () => _(Ko(p, 1)), children: /* @__PURE__ */ x.jsx(It, { icon: fc }) })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
      /* @__PURE__ */ x.jsx("div", { style: { fontWeight: 650, marginBottom: 12 }, children: "Everyone's day" }),
      !u && /* @__PURE__ */ x.jsx("div", { className: "l3-muted", children: "Loading…" }),
      u && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsxs("div", { style: { display: "grid", gridTemplateColumns: "150px 1fr", rowGap: 8, alignItems: "center" }, children: [
          m.map((V) => {
            var ot;
            const P = ((ot = u.members[V.entity_id]) == null ? void 0 : ot.segments) ?? [];
            return [
              /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 }, children: [
                /* @__PURE__ */ x.jsx("span", { className: "l3-avatar", style: { "--c": Mi(d.indexOf(V)), backgroundColor: Mi(d.indexOf(V)), backgroundImage: V.picture ? `url(${V.picture})` : void 0, width: 26, height: 26 }, children: V.picture ? "" : Mb(V.name) }),
                /* @__PURE__ */ x.jsx("span", { style: { fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: V.name.split(" ")[0] })
              ] }, V.entity_id + "n"),
              /* @__PURE__ */ x.jsx("div", { style: { position: "relative", height: 24, borderRadius: 8, background: "var(--line)", overflow: "hidden" }, children: P.map((et) => {
                const st = Math.max(0, (et.start - u.start) / U) * 100, zt = (Math.min(et.end, u.end) - Math.max(et.start, u.start)) / U * 100, vt = et.type === "stay" ? et.label : `${et.from ?? "?"} → ${et.to ?? "…"}`, Q = et.type === "trip" && et.wheelz, K = `${V.name}: ${vt} (${jl(et.start, S)}–${jl(et.end, S)}, ${Ul(et.end - et.start)})` + (Q ? ` · ${Q.max_mph != null ? Math.round(Q.max_mph) + " mph peak" : ""}${Q.stop_count != null ? `, ${Q.stop_count} stops` : ""}${Q.vehicle ? `, ${Q.vehicle}` : ""} (Wheelz)` : "");
                return /* @__PURE__ */ x.jsx(
                  "div",
                  {
                    onMouseEnter: () => j(K),
                    onMouseLeave: () => j(null),
                    style: {
                      position: "absolute",
                      left: `${st}%`,
                      width: `${Math.max(zt, 0.4)}%`,
                      top: 0,
                      bottom: 0,
                      background: et.type === "stay" ? Xv(et.label) : "repeating-linear-gradient(135deg, var(--accent) 0 5px, color-mix(in srgb, var(--accent) 45%, transparent) 5px 10px)",
                      opacity: et.type === "stay" ? 0.85 : 1
                    }
                  },
                  et.start
                );
              }) }, V.entity_id + "b")
            ];
          }),
          /* @__PURE__ */ x.jsx("div", {}),
          /* @__PURE__ */ x.jsx("div", { style: { position: "relative", height: 16 }, children: T.map((V) => /* @__PURE__ */ x.jsxs("span", { className: "l3-muted", style: { position: "absolute", left: `${V / 24 * 100}%`, transform: "translateX(-50%)", fontSize: 11 }, children: [
            String(V).padStart(2, "0"),
            ":00"
          ] }, V)) })
        ] }),
        /* @__PURE__ */ x.jsx("div", { className: "l3-muted", style: { fontSize: 12, minHeight: 18, marginTop: 6 }, children: E ?? "Hover a block for details" }),
        /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }, children: [
          xt.map((V) => /* @__PURE__ */ x.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }, children: [
            /* @__PURE__ */ x.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: Xv(V) } }),
            V
          ] }, V)),
          /* @__PURE__ */ x.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }, children: [
            /* @__PURE__ */ x.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "repeating-linear-gradient(135deg, var(--accent) 0 3px, transparent 3px 6px)", border: "1px solid var(--accent)" } }),
            "Travelling"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }, children: [
      /* @__PURE__ */ x.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ x.jsxs("div", { style: { fontWeight: 650, marginBottom: 8 }, children: [
          /* @__PURE__ */ x.jsx(It, { icon: hb, style: { marginRight: 8, color: "var(--accent)" } }),
          "Together"
        ] }),
        tt.length === 0 && /* @__PURE__ */ x.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "Nobody crossed paths for 15 minutes or more." }),
        tt.map((V) => /* @__PURE__ */ x.jsxs("div", { style: { padding: "8px 0", borderTop: "1px solid var(--line)" }, children: [
          /* @__PURE__ */ x.jsx("div", { style: { fontSize: 14, fontWeight: 550 }, children: V.members.map((P) => G(P).split(" ")[0]).join(", ") }),
          /* @__PURE__ */ x.jsxs("div", { className: "l3-muted", style: { fontSize: 12.5 }, children: [
            V.label,
            " · ",
            jl(V.start, S),
            "–",
            jl(V.end, S),
            " · ",
            Ul(V.end - V.start)
          ] })
        ] }, V.start + V.label))
      ] }),
      /* @__PURE__ */ x.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ x.jsx("div", { style: { fontWeight: 650, marginBottom: 8 }, children: "Activity" }),
        Z.length === 0 && /* @__PURE__ */ x.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "No arrivals or departures." }),
        Z.map((V, P) => /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderTop: "1px solid var(--line)", fontSize: 13.5 }, children: [
          /* @__PURE__ */ x.jsx("span", { className: "l3-muted", style: { width: 44, fontVariantNumeric: "tabular-nums" }, children: jl(V.ts, S) }),
          /* @__PURE__ */ x.jsx(It, { icon: V.out ? rb : ub, className: "l3-muted" }),
          /* @__PURE__ */ x.jsxs("span", { children: [
            /* @__PURE__ */ x.jsx("b", { style: { fontWeight: 600 }, children: G(V.id).split(" ")[0] }),
            " ",
            V.text
          ] })
        ] }, P))
      ] })
    ] })
  ] });
}
function Nb({ hass: u, groupId: d, members: m }) {
  const [p, _] = mt.useState(null), [S, E] = mt.useState(null), [j, k] = mt.useState(90), [G, U] = mt.useState({}), T = mt.useCallback(() => {
    _(null), u.callWS({ type: "life360_history/places", days: j, group_id: d }).then((P) => _(P.places)).catch((P) => E((P == null ? void 0 : P.message) ?? String(P)));
  }, [u, j, d]);
  mt.useEffect(T, [T]);
  const Z = async (P, ot) => {
    const et = (G[ot] ?? "").trim();
    et && (await u.callWS({ type: "life360_history/save_place", name: et, lat: P.lat, lon: P.lon }), U((st) => ({ ...st, [ot]: "" })), T());
  }, tt = async (P) => {
    await u.callWS({ type: "life360_history/delete_place", lat: P.lat, lon: P.lon }), T();
  }, xt = (P) => {
    var ot;
    return ((ot = m.find((et) => et.entity_id === P)) == null ? void 0 : ot.name.split(" ")[0]) ?? P;
  }, V = Math.max(1, ...(p ?? []).map((P) => P.total_s));
  return /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 900, margin: "0 auto" }, children: [
    /* @__PURE__ */ x.jsx("div", { style: { display: "flex", gap: 6 }, children: [30, 90, 365].map((P) => /* @__PURE__ */ x.jsx("button", { className: "l3-btn", "data-active": P === j, onClick: () => k(P), children: P === 365 ? "12 months" : `${P} days` }, P)) }),
    /* @__PURE__ */ x.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "Places where people spent time, grouped by location. Give one a name and it is used everywhere (map, day view, stats)." }),
    S && /* @__PURE__ */ x.jsx("div", { className: "l3-card", style: { padding: 16, color: "#f87171" }, children: S }),
    !p && !S && /* @__PURE__ */ x.jsx("div", { className: "l3-muted", children: "Finding places…" }),
    (p == null ? void 0 : p.length) === 0 && /* @__PURE__ */ x.jsx("div", { className: "l3-card l3-muted", style: { padding: 16 }, children: "No place has been visited more than once yet. Come back once there is more history." }),
    p == null ? void 0 : p.map((P, ot) => /* @__PURE__ */ x.jsxs("div", { className: "l3-card", style: { padding: 14 }, children: [
      /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
        /* @__PURE__ */ x.jsx(It, { icon: D0, style: { color: P.named ? "var(--accent)" : "var(--muted)" } }),
        /* @__PURE__ */ x.jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ x.jsx("div", { style: { fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: P.label }),
          /* @__PURE__ */ x.jsxs("div", { className: "l3-muted", style: { fontSize: 12 }, children: [
            Ul(P.total_s),
            " · ",
            P.visits,
            " visits · ",
            P.members.slice(0, 4).map(xt).join(", "),
            P.members.length > 4 ? ` +${P.members.length - 4}` : ""
          ] })
        ] }),
        P.named && /* @__PURE__ */ x.jsx("button", { className: "l3-btn l3-icon", title: "Remove name", onClick: () => tt(P), children: /* @__PURE__ */ x.jsx(It, { icon: R0 }) })
      ] }),
      /* @__PURE__ */ x.jsx("div", { style: { height: 4, borderRadius: 4, background: "var(--line)", margin: "10px 0" }, children: /* @__PURE__ */ x.jsx("div", { style: { height: 4, borderRadius: 4, width: `${P.total_s / V * 100}%`, background: "var(--accent)" } }) }),
      /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", gap: 8 }, children: [
        /* @__PURE__ */ x.jsx(
          "input",
          {
            className: "l3-input",
            style: { flex: 1 },
            placeholder: P.named ? "Rename…" : "Name this place…",
            value: G[ot] ?? "",
            onChange: (et) => U((st) => ({ ...st, [ot]: et.target.value })),
            onKeyDown: (et) => et.key === "Enter" && Z(P, ot)
          }
        ),
        /* @__PURE__ */ x.jsx("button", { className: "l3-btn l3-icon", disabled: !(G[ot] ?? "").trim(), onClick: () => Z(P, ot), children: /* @__PURE__ */ x.jsx(It, { icon: xb }) })
      ] })
    ] }, `${P.lat},${P.lon}`))
  ] });
}
function Lb({ hass: u, members: d, links: m, onLinksChanged: p }) {
  const [_, S] = mt.useState(null), [E, j] = mt.useState(null), k = mt.useCallback(() => {
    u.callWS({ type: "life360_history/wheelz_friends" }).then(S).catch((U) => j((U == null ? void 0 : U.message) ?? String(U)));
  }, [u]);
  mt.useEffect(k, [k]);
  const G = async (U, T) => {
    const Z = await u.callWS({ type: "life360_history/save_link", entity_id: U, wheelz_username: T });
    p(Z.links);
  };
  return E ? /* @__PURE__ */ x.jsx("div", { className: "l3-card", style: { padding: 16, color: "#f87171" }, children: E }) : _ ? _.available ? /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 640, margin: "0 auto" }, children: [
    /* @__PURE__ */ x.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "Match each person to their Wheelz account. Once linked, their driving trips pick up real speed, G-force, stop and idle data from Wheelz instead of the Life360-only estimate." }),
    d.map((U) => /* @__PURE__ */ x.jsxs("div", { className: "l3-card", style: { padding: 14, display: "flex", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ x.jsx(It, { icon: gs, style: { color: m[U.entity_id] ? "var(--accent)" : "var(--muted)" } }),
      /* @__PURE__ */ x.jsx("div", { style: { flex: 1, minWidth: 0, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: U.name }),
      /* @__PURE__ */ x.jsxs(
        "select",
        {
          className: "l3-select",
          value: m[U.entity_id] ?? "",
          onChange: (T) => G(U.entity_id, T.target.value || null),
          children: [
            /* @__PURE__ */ x.jsx("option", { value: "", children: "Not linked" }),
            _.friends.map((T) => /* @__PURE__ */ x.jsxs("option", { value: T.username, children: [
              T.display_name,
              T.is_driving ? " · driving now" : ""
            ] }, T.username))
          ]
        }
      )
    ] }, U.entity_id))
  ] }) : /* @__PURE__ */ x.jsx("div", { className: "l3-card l3-muted", style: { padding: 16, maxWidth: 560, margin: "0 auto" }, children: "Wheelz History isn't set up on this Home Assistant yet, so there's nothing to link. Once it's installed and configured, come back here to match each person to their Wheelz account - once linked, their trips show real speed, G-force and stop data pulled from Wheelz instead of an estimate." }) : /* @__PURE__ */ x.jsx("div", { className: "l3-muted", children: "Loading…" });
}
const Qv = [60, 300, 900, 1800];
function Db({ hass: u }) {
  var Wi, Rn;
  const [d, m] = mt.useState(null), [p, _] = mt.useState("map"), [S, E] = mt.useState({}), [j, k] = mt.useState({}), [G, U] = mt.useState("all"), [T, Z] = mt.useState(Qo(/* @__PURE__ */ new Date())), [tt, xt] = mt.useState(null), [V, P] = mt.useState(null), [ot, et] = mt.useState(/* @__PURE__ */ new Set()), [st, zt] = mt.useState(0), [vt, Q] = mt.useState(!1), [K, nt] = mt.useState(Qv[1]), [Et, Jt] = mt.useState(!1), [yt, Dt] = mt.useState(() => window.innerHeight > 720), [ge, te] = mt.useState(() => window.innerHeight > 720), [oe, W] = mt.useState(null), [pt, J] = mt.useState(null), Ft = ((Wi = u.themes) == null ? void 0 : Wi.darkMode) ?? !0;
  mt.useEffect(() => {
    u.callWS({ type: "life360_history/overview" }).then((X) => {
      m(X), E(X.wheelz_links);
      const it = X.preferred_group && X.groups.some((ce) => ce.id === X.preferred_group) ? X.preferred_group : null, dt = X.groups.find((ce) => ce.name.toLowerCase() === "family");
      U(it ?? (dt == null ? void 0 : dt.id) ?? X.default_group);
    }).catch((X) => P((X == null ? void 0 : X.message) ?? String(X)));
  }, [u]);
  const lt = mt.useCallback((X) => {
    u.callWS({ type: "life360_history/set_default_group", group_id: X }).catch(() => {
    }), m((it) => it && { ...it, preferred_group: X });
  }, [u]), Lt = (d == null ? void 0 : d.groups.find((X) => X.id === G)) ?? null, Yt = mt.useMemo(() => (d == null ? void 0 : d.members) ?? [], [d]), re = mt.useMemo(() => Yt.filter((X) => Lt == null ? void 0 : Lt.entity_ids.includes(X.entity_id)), [Yt, Lt]), w = mt.useMemo(() => new Set(re.map((X) => X.entity_id).filter((X) => !ot.has(X))), [re, ot]);
  mt.useEffect(() => {
    if (!d || !Lt) return;
    let X = !0;
    return Q(!1), u.callWS({ type: "life360_history/day", date: T, group_id: G }).then((it) => {
      if (!X) return;
      xt(it);
      const dt = d.now;
      zt(dt >= it.start && dt < it.end ? dt : it.end - 1);
    }).catch((it) => X && P((it == null ? void 0 : it.message) ?? String(it))), () => {
      X = !1;
    };
  }, [u, d, Lt, G, T]);
  const H = mt.useRef(0);
  mt.useEffect(() => {
    if (!vt || !tt) return;
    let X = performance.now();
    const it = (dt) => {
      const ce = (dt - X) / 1e3;
      X = dt, zt((nn) => {
        const Re = nn + ce * K;
        return Re >= tt.end - 1 ? (Q(!1), tt.end - 1) : Re;
      }), H.current = requestAnimationFrame(it);
    };
    return H.current = requestAnimationFrame(it), () => cancelAnimationFrame(H.current);
  }, [vt, K, tt]);
  const $ = mt.useCallback((X) => et((it) => {
    const dt = new Set(it);
    return dt.has(X) ? dt.delete(X) : dt.add(X), dt;
  }), []), ut = mt.useCallback((X) => {
    _("map");
    const it = j[X];
    if (it) {
      W({ lat: it.lat, lon: it.lon }), J((nn) => nn === X ? null : X);
      return;
    }
    J(null);
    const dt = tt == null ? void 0 : tt.members[X], ce = dt ? j0(dt.fixes, st) : null;
    ce && W({ lat: ce.lat, lon: ce.lon });
  }, [j, tt, st]);
  if (mt.useEffect(() => {
    if (!(d != null && d.wheelz_available) || p !== "map" || T !== Qo(/* @__PURE__ */ new Date())) return;
    let X = !0;
    const it = () => u.callWS({ type: "life360_history/wheelz_live" }).then((ce) => X && k(ce.live)).catch(() => {
    });
    it();
    const dt = setInterval(it, 4e3);
    return () => {
      X = !1, clearInterval(dt);
    };
  }, [u, d, p, T]), mt.useEffect(() => {
    pt && !j[pt] && J(null);
  }, [j, pt]), V) return /* @__PURE__ */ x.jsxs("div", { className: "l3-root", style: { padding: 24, color: "#f87171" }, children: [
    "Could not load: ",
    V
  ] });
  if (!d) return /* @__PURE__ */ x.jsx("div", { className: "l3-root l3-muted", style: { padding: 24 }, children: "Loading…" });
  const Ot = d.time_zone, Ut = re.flatMap(
    (X) => {
      var it;
      return (((it = tt == null ? void 0 : tt.members[X.entity_id]) == null ? void 0 : it.segments) ?? []).filter((dt) => dt.type === "trip" && w.has(X.entity_id)).map((dt) => ({ m: X, s: dt }));
    }
  ).sort((X, it) => it.s.start - X.s.start), kt = Qo(/* @__PURE__ */ new Date()), ft = tt ? tt.end - tt.start : 1, St = (/* @__PURE__ */ new Date(T + "T12:00:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }), en = (X) => X.split(" ").map((it) => it[0]).slice(0, 2).join("").toUpperCase();
  return /* @__PURE__ */ x.jsxs("div", { className: "l3-root", children: [
    p === "map" && /* @__PURE__ */ x.jsx(Eb, { day: tt, members: Yt, visible: w, t: st, now: d.now, focus: oe, dark: Ft, wheelzLive: j, followId: pt, onLocate: ut }),
    /* @__PURE__ */ x.jsxs("div", { className: "l3-glass", style: { position: "absolute", top: 16, left: 16, right: 16, zIndex: 1e3, display: "flex", alignItems: "center", gap: 10, padding: "8px 10px 8px 16px", flexWrap: "wrap" }, children: [
      p === "map" && /* @__PURE__ */ x.jsx(
        "button",
        {
          className: "l3-btn l3-icon",
          "data-active": yt || ge,
          onClick: () => {
            const X = !(yt || ge);
            Dt(X), te(X);
          },
          title: "Show/hide the people and trips panels",
          children: /* @__PURE__ */ x.jsx(It, { icon: sb })
        }
      ),
      /* @__PURE__ */ x.jsx("div", { style: { fontWeight: 700, letterSpacing: "-.01em" }, children: "Life360 History" }),
      /* @__PURE__ */ x.jsxs("label", { style: { position: "relative", display: "inline-flex", alignItems: "center", marginLeft: 8 }, children: [
        /* @__PURE__ */ x.jsx(It, { icon: Zv, className: "l3-muted", style: { position: "absolute", left: 12, pointerEvents: "none", fontSize: 12 } }),
        /* @__PURE__ */ x.jsx("select", { className: "l3-select", style: { paddingLeft: 32 }, value: G, onChange: (X) => {
          U(X.target.value), et(/* @__PURE__ */ new Set());
        }, children: d.groups.map((X) => /* @__PURE__ */ x.jsxs("option", { value: X.id, children: [
          X.name,
          " · ",
          X.entity_ids.length
        ] }, X.id)) })
      ] }),
      /* @__PURE__ */ x.jsx(
        "button",
        {
          className: "l3-btn l3-icon",
          "data-active": d.preferred_group === G,
          title: d.preferred_group === G ? "Default group - shown whenever you open this" : "Make this the default group shown on open",
          onClick: () => lt(G),
          children: /* @__PURE__ */ x.jsx(It, { icon: yb })
        }
      ),
      /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", gap: 6, marginLeft: 4 }, children: [
        /* @__PURE__ */ x.jsxs("button", { className: "l3-btn", "data-active": p === "map", onClick: () => _("map"), children: [
          /* @__PURE__ */ x.jsx(It, { icon: fb }),
          "Map"
        ] }),
        /* @__PURE__ */ x.jsxs("button", { className: "l3-btn", "data-active": p === "day", onClick: () => _("day"), children: [
          /* @__PURE__ */ x.jsx(It, { icon: gb }),
          "Day"
        ] }),
        /* @__PURE__ */ x.jsxs("button", { className: "l3-btn", "data-active": p === "stats", onClick: () => _("stats"), children: [
          /* @__PURE__ */ x.jsx(It, { icon: bb }),
          "Stats"
        ] }),
        /* @__PURE__ */ x.jsxs("button", { className: "l3-btn", "data-active": p === "places", onClick: () => _("places"), children: [
          /* @__PURE__ */ x.jsx(It, { icon: D0 }),
          "Places"
        ] }),
        d.wheelz_available && /* @__PURE__ */ x.jsxs("button", { className: "l3-btn", "data-active": p === "links", onClick: () => _("links"), children: [
          /* @__PURE__ */ x.jsx(It, { icon: vb }),
          "Wheelz"
        ] })
      ] }),
      p === "map" && pt && /* @__PURE__ */ x.jsxs("button", { className: "l3-btn", style: { background: "color-mix(in srgb, var(--accent) 22%, transparent)" }, onClick: () => J(null), children: [
        /* @__PURE__ */ x.jsx(It, { icon: Pv }),
        "Tracking ",
        ((Rn = Yt.find((X) => X.entity_id === pt)) == null ? void 0 : Rn.name.split(" ")[0]) ?? "them",
        /* @__PURE__ */ x.jsx(It, { icon: R0, style: { marginLeft: 4 } })
      ] }),
      /* @__PURE__ */ x.jsxs(
        "button",
        {
          className: "l3-btn",
          style: { marginLeft: "auto" },
          title: "Ask Life360 for fresh locations (shown for about a minute)",
          disabled: Et,
          onClick: async () => {
            Jt(!0);
            try {
              await u.callWS({ type: "life360_history/refresh", entity_ids: [...w].slice(0, 25) });
            } finally {
              setTimeout(() => Jt(!1), 15e3);
            }
          },
          children: [
            /* @__PURE__ */ x.jsx(It, { icon: mb, spin: Et }),
            Et ? "Asked" : "Refresh now"
          ]
        }
      ),
      /* @__PURE__ */ x.jsxs("div", { className: "l3-muted", style: { fontSize: 12 }, children: [
        d.fix_count.toLocaleString(),
        " reports",
        d.bounds ? ` since ${zb(d.bounds[0], Ot)}` : ""
      ] })
    ] }),
    p === "stats" ? /* @__PURE__ */ x.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ x.jsx(Ob, { hass: u, groupId: G, members: Yt, groupEntities: (Lt == null ? void 0 : Lt.entity_ids) ?? [] }) }) : p === "day" ? /* @__PURE__ */ x.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ x.jsx(Cb, { day: tt, members: Yt, groupMembers: re, date: T, setDate: Z, tz: Ot }) }) : p === "places" ? /* @__PURE__ */ x.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ x.jsx(Nb, { hass: u, groupId: G, members: Yt }) }) : p === "links" ? /* @__PURE__ */ x.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ x.jsx(Lb, { hass: u, members: Yt, links: S, onLinksChanged: E }) }) : /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      yt ? /* @__PURE__ */ x.jsxs("div", { className: "l3-glass l3-scroll", style: { position: "absolute", top: 78, left: 16, bottom: 112, width: 316, zIndex: 900, display: "flex", flexDirection: "column", overflow: "auto", padding: 10 }, children: [
        /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, padding: 2 }, children: [
          /* @__PURE__ */ x.jsx("button", { className: "l3-btn l3-icon", onClick: () => Z(Ko(T, -1)), children: /* @__PURE__ */ x.jsx(It, { icon: cc }) }),
          /* @__PURE__ */ x.jsxs("label", { style: { flex: 1, textAlign: "center", position: "relative", cursor: "pointer" }, children: [
            /* @__PURE__ */ x.jsx("div", { style: { fontWeight: 650, fontSize: 14 }, children: T === kt ? "Today" : St.split(" ")[0] }),
            /* @__PURE__ */ x.jsx("div", { className: "l3-muted", style: { fontSize: 11 }, children: St.split(" ").slice(1).join(" ") }),
            /* @__PURE__ */ x.jsx(
              "input",
              {
                type: "date",
                value: T,
                max: kt,
                onChange: (X) => X.target.value && Z(X.target.value),
                style: { position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%" }
              }
            )
          ] }),
          /* @__PURE__ */ x.jsx("button", { className: "l3-btn l3-icon", disabled: T >= kt, onClick: () => Z(Ko(T, 1)), children: /* @__PURE__ */ x.jsx(It, { icon: fc }) })
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "l3-section", style: { display: "flex", alignItems: "center", justifyContent: "space-between" }, children: [
          /* @__PURE__ */ x.jsx("span", { children: "People" }),
          /* @__PURE__ */ x.jsx("button", { className: "l3-btn l3-icon", style: { width: 24, height: 24 }, title: "Minimise", onClick: () => Dt(!1), children: /* @__PURE__ */ x.jsx(It, { icon: cc, style: { fontSize: 10 } }) })
        ] }),
        re.map((X) => {
          var Re;
          const it = Yt.indexOf(X), dt = ((Re = tt == null ? void 0 : tt.members[X.entity_id]) == null ? void 0 : Re.fixes.length) ?? 0, ce = !w.has(X.entity_id), nn = !!j[X.entity_id];
          return /* @__PURE__ */ x.jsxs("div", { className: "l3-row", style: { paddingRight: 6 }, children: [
            /* @__PURE__ */ x.jsxs(
              "button",
              {
                style: { all: "unset", display: "flex", alignItems: "center", gap: ".65rem", flex: 1, minWidth: 0, cursor: "pointer" },
                onClick: () => $(X.entity_id),
                children: [
                  /* @__PURE__ */ x.jsx("span", { className: "l3-avatar", "data-off": ce, style: { "--c": Mi(it), backgroundColor: Mi(it), backgroundImage: X.picture ? `url(${X.picture})` : void 0 }, children: X.picture ? "" : en(X.name) }),
                  /* @__PURE__ */ x.jsxs("span", { style: { flex: 1, minWidth: 0, opacity: ce ? 0.45 : 1 }, children: [
                    /* @__PURE__ */ x.jsx("span", { style: { display: "block", fontSize: 14, fontWeight: 550, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: X.name }),
                    nn && /* @__PURE__ */ x.jsxs("span", { style: { fontSize: 11, color: "var(--accent)" }, children: [
                      /* @__PURE__ */ x.jsx(It, { icon: gs, style: { marginRight: 3, fontSize: 9 } }),
                      "Driving now"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ x.jsx("span", { className: "l3-pill", children: dt ? `${dt}` : "none" }),
            /* @__PURE__ */ x.jsx(
              "button",
              {
                className: "l3-btn l3-icon",
                title: nn ? "Jump to them and track live" : "Jump to their location",
                "data-active": pt === X.entity_id,
                style: { width: 30, height: 30, marginLeft: 4 },
                onClick: (Ci) => {
                  Ci.stopPropagation(), ut(X.entity_id);
                },
                children: /* @__PURE__ */ x.jsx(It, { icon: Pv })
              }
            )
          ] }, X.entity_id);
        })
      ] }) : /* @__PURE__ */ x.jsxs("button", { className: "l3-glass l3-btn", style: { position: "absolute", top: 78, left: 16, zIndex: 900 }, onClick: () => Dt(!0), title: "Show people", children: [
        /* @__PURE__ */ x.jsx(It, { icon: fc }),
        /* @__PURE__ */ x.jsx(It, { icon: Zv })
      ] }),
      ge ? /* @__PURE__ */ x.jsxs("div", { className: "l3-glass l3-scroll", style: { position: "absolute", top: 78, right: 16, bottom: 112, width: 316, zIndex: 900, display: "flex", flexDirection: "column", overflow: "auto", padding: 10 }, children: [
        /* @__PURE__ */ x.jsxs("div", { className: "l3-section", style: { display: "flex", alignItems: "center", justifyContent: "space-between" }, children: [
          /* @__PURE__ */ x.jsx("span", { children: "Trips · newest first" }),
          /* @__PURE__ */ x.jsx("button", { className: "l3-btn l3-icon", style: { width: 24, height: 24 }, title: "Minimise", onClick: () => te(!1), children: /* @__PURE__ */ x.jsx(It, { icon: fc, style: { fontSize: 10 } }) })
        ] }),
        Ut.length === 0 && /* @__PURE__ */ x.jsx("div", { className: "l3-muted", style: { padding: "4px 12px 12px", fontSize: 13 }, children: "Nothing on the move this day." }),
        Ut.map(({ m: X, s: it }) => /* @__PURE__ */ x.jsxs(
          "button",
          {
            className: "l3-row",
            style: { alignItems: "flex-start" },
            onClick: () => {
              zt(it.start);
              const dt = it.points[0];
              dt && W({ lat: dt[1], lon: dt[2] });
            },
            children: [
              /* @__PURE__ */ x.jsx("span", { className: "l3-avatar", style: { "--c": Mi(Yt.indexOf(X)), backgroundColor: "color-mix(in srgb, var(--c) 30%, transparent)", width: "2rem", height: "2rem", boxShadow: "none" }, children: /* @__PURE__ */ x.jsx(It, { icon: it.driving ? gs : cb }) }),
              /* @__PURE__ */ x.jsxs("span", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ x.jsxs("span", { style: { display: "flex", justifyContent: "space-between", fontSize: 13.5, fontWeight: 550 }, children: [
                  /* @__PURE__ */ x.jsx("span", { children: X.name.split(" ")[0] }),
                  /* @__PURE__ */ x.jsx("span", { className: "l3-muted", style: { fontWeight: 400 }, children: jl(it.start, Ot) })
                ] }),
                /* @__PURE__ */ x.jsxs("span", { className: "l3-muted", style: { display: "block", fontSize: 12 }, children: [
                  it.from ?? "?",
                  " → ",
                  it.to ?? "on the move"
                ] }),
                /* @__PURE__ */ x.jsxs("span", { className: "l3-muted", style: { display: "block", fontSize: 11.5 }, children: [
                  _s(it.distance_m),
                  " · ",
                  Ul(it.end - it.start),
                  it.sparse ? " · estimated" : ""
                ] }),
                it.wheelz && /* @__PURE__ */ x.jsxs("span", { style: { display: "block", fontSize: 11, color: "var(--accent)" }, children: [
                  /* @__PURE__ */ x.jsx(It, { icon: gs, style: { marginRight: 4, fontSize: 9 } }),
                  it.wheelz.max_mph != null ? `${Math.round(it.wheelz.max_mph)} mph peak` : "",
                  it.wheelz.stop_count != null ? ` · ${it.wheelz.stop_count} stops` : "",
                  it.wheelz.vehicle ? ` · ${it.wheelz.vehicle}` : ""
                ] })
              ] })
            ]
          },
          X.entity_id + it.start
        ))
      ] }) : /* @__PURE__ */ x.jsxs("button", { className: "l3-glass l3-btn", style: { position: "absolute", top: 78, right: 16, zIndex: 900 }, onClick: () => te(!0), title: "Show trips", children: [
        /* @__PURE__ */ x.jsx(It, { icon: gs }),
        /* @__PURE__ */ x.jsx(It, { icon: cc })
      ] }),
      /* @__PURE__ */ x.jsxs("div", { className: "l3-glass", style: { position: "absolute", left: 16, right: 16, bottom: 16, zIndex: 900, display: "flex", alignItems: "center", gap: 12, padding: "10px 16px 10px 12px" }, children: [
        /* @__PURE__ */ x.jsx("button", { className: "l3-btn l3-play", onClick: () => Q((X) => !X), children: /* @__PURE__ */ x.jsx(It, { icon: vt ? db : _b }) }),
        /* @__PURE__ */ x.jsx("button", { className: "l3-btn l3-icon", onClick: () => tt && zt(tt.start), title: "Back to midnight", children: /* @__PURE__ */ x.jsx(It, { icon: pb }) }),
        /* @__PURE__ */ x.jsxs("div", { className: "l3-track", children: [
          /* @__PURE__ */ x.jsx("div", { style: { position: "absolute", left: 0, right: 0, top: "50%", height: 6, transform: "translateY(-50%)", borderRadius: 6, background: "var(--line)" } }),
          tt && Ut.map(({ m: X, s: it }) => /* @__PURE__ */ x.jsx("div", { className: "seg", style: { left: `${(it.start - tt.start) / ft * 100}%`, width: `${Math.max(0.6, (it.end - it.start) / ft * 100)}%`, background: Mi(Yt.indexOf(X)) } }, X.entity_id + it.start)),
          tt && /* @__PURE__ */ x.jsx("div", { className: "seg", style: { left: 0, width: `${Math.min(100, (st - tt.start) / ft * 100)}%`, background: "color-mix(in srgb, var(--accent) 35%, transparent)", height: 6 } }),
          /* @__PURE__ */ x.jsx("input", { type: "range", className: "l3-range", min: (tt == null ? void 0 : tt.start) ?? 0, max: ((tt == null ? void 0 : tt.end) ?? 1) - 1, step: 30, value: st, onChange: (X) => {
            Q(!1), zt(Number(X.target.value));
          } })
        ] }),
        /* @__PURE__ */ x.jsx("div", { style: { width: 52, textAlign: "right", fontWeight: 650, fontVariantNumeric: "tabular-nums", fontSize: 15 }, children: jl(st, Ot) }),
        /* @__PURE__ */ x.jsx("select", { className: "l3-select", value: K, onChange: (X) => nt(Number(X.target.value)), title: "Playback speed", children: Qv.map((X) => /* @__PURE__ */ x.jsxs("option", { value: X, children: [
          X / 60,
          "×min"
        ] }, X)) })
      ] })
    ] })
  ] });
}
const Iv = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.visible{visibility:visible}.absolute{position:absolute}.relative{position:relative}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.table-row{display:table-row}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.border{border-style:var(--tw-border-style);border-width:1px}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}:host{all:initial;height:100%;display:block}.l3-root{--bg:var(--primary-background-color,#0b0f17);--fg:var(--primary-text-color,#eef1f6);--muted:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--muted:color-mix(in srgb, var(--fg) 58%, transparent)}}.l3-root{--accent:var(--primary-color,#4f8cff);--glass:var(--bg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--glass:color-mix(in srgb, var(--bg) 62%, transparent)}}.l3-root{--glass-solid:var(--bg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--glass-solid:color-mix(in srgb, var(--bg) 88%, var(--fg) 4%)}}.l3-root{--line:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--line:color-mix(in srgb, var(--fg) 12%, transparent)}}.l3-root{height:calc(100vh - var(--header-height,56px));background:var(--bg);min-height:420px;color:var(--fg);-webkit-font-smoothing:antialiased;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;position:relative;overflow:hidden}.l3-root *{border-color:var(--line);box-sizing:border-box}.l3-map{position:absolute;top:0;right:0;bottom:0;left:0}.l3-glass{background:var(--glass);-webkit-backdrop-filter:blur(22px)saturate(1.6);border:1px solid var(--line);box-shadow:0 10px 40px -12px #0000008c,inset 0 1px 0 var(--fg);border-radius:1.25rem}@supports (color:color-mix(in lab,red,red)){.l3-glass{box-shadow:0 10px 40px -12px #0000008c,inset 0 1px color-mix(in srgb,var(--fg) 8%,transparent)}}.l3-page{padding:5.25rem 1.25rem 1.25rem;position:absolute;top:0;right:0;bottom:0;left:0;overflow:auto}.l3-card{background:var(--glass-solid);border:1px solid var(--line);border-radius:1.25rem}.l3-muted{color:var(--muted)}.l3-btn{border:1px solid var(--line);background:var(--fg);border-radius:999px;justify-content:center;align-items:center;gap:.45rem;height:2.25rem;padding:0 .85rem;display:inline-flex}@supports (color:color-mix(in lab,red,red)){.l3-btn{background:color-mix(in srgb,var(--fg) 6%,transparent)}}.l3-btn{color:var(--fg);cursor:pointer;font-size:.85rem;font-weight:500;transition:background .15s,transform .1s}.l3-btn:hover{background:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-btn:hover{background:color-mix(in srgb,var(--fg) 12%,transparent)}}.l3-btn:active{transform:scale(.96)}.l3-btn:disabled{opacity:.35;cursor:default}.l3-btn[data-active=true]{background:var(--accent);color:#fff;box-shadow:0 4px 18px -4px var(--accent);border-color:#0000}.l3-icon{width:2.25rem;padding:0}.l3-play{background:var(--accent);color:#fff;width:2.75rem;height:2.75rem;box-shadow:0 6px 20px -4px var(--accent);border-color:#0000;padding:0}.l3-play:hover{background:var(--accent);filter:brightness(1.1)}.l3-select,.l3-input{background:var(--fg);height:2.25rem}@supports (color:color-mix(in lab,red,red)){.l3-select,.l3-input{background:color-mix(in srgb,var(--fg) 6%,transparent)}}.l3-select,.l3-input{color:var(--fg);border:1px solid var(--line);color-scheme:light dark;border-radius:999px;outline:none;padding:0 .9rem;font-size:.85rem;font-weight:500}.l3-select option{background:var(--bg);color:var(--fg)}.l3-select:focus,.l3-input:focus{border-color:var(--accent)}.l3-row{text-align:left;cursor:pointer;border-radius:.9rem;align-items:center;gap:.65rem;width:100%;padding:.55rem .6rem;transition:background .12s;display:flex}.l3-row:hover{background:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-row:hover{background:color-mix(in srgb,var(--fg) 7%,transparent)}}.l3-avatar{color:#fff;width:2rem;height:2rem;box-shadow:0 0 0 2px var(--c);background-position:50%;background-size:cover;border-radius:50%;flex:none;place-items:center;font-size:.72rem;font-weight:700;display:grid;position:relative}.l3-avatar[data-off=true]{filter:grayscale();opacity:.45}.l3-pill{background:var(--fg);border-radius:999px;padding:.1rem .5rem;font-size:.7rem}@supports (color:color-mix(in lab,red,red)){.l3-pill{background:color-mix(in srgb,var(--fg) 10%,transparent)}}.l3-pill{color:var(--muted)}.l3-section{letter-spacing:.09em;text-transform:uppercase;color:var(--muted);padding:.9rem .75rem .3rem;font-size:.68rem;font-weight:600}.l3-scroll::-webkit-scrollbar{width:6px}.l3-scroll::-webkit-scrollbar-thumb{background:var(--line);border-radius:6px}.l3-track{flex:1;align-items:center;height:2.75rem;display:flex;position:relative}.l3-track .seg{border-radius:6px;height:6px;position:absolute;top:50%;transform:translateY(-50%)}.l3-range{-webkit-appearance:none;-moz-appearance:none;appearance:none;cursor:pointer;background:0 0;width:100%;height:2.75rem;margin:0;position:relative}.l3-range::-webkit-slider-runnable-track{background:0 0;height:2.75rem}.l3-range::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;box-shadow:0 0 0 4px var(--accent),0 2px 8px #00000080;background:#fff;border-radius:50%;margin-top:13px}@supports (color:color-mix(in lab,red,red)){.l3-range::-webkit-slider-thumb{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 55%,transparent),0 2px 8px #00000080}}.l3-range::-moz-range-track{background:0 0}.l3-range::-moz-range-thumb{width:18px;height:18px;box-shadow:0 0 0 4px var(--accent);background:#fff;border:0;border-radius:50%}@supports (color:color-mix(in lab,red,red)){.l3-range::-moz-range-thumb{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 55%,transparent)}}.l3-stat{background:var(--glass-solid);border:1px solid var(--line);border-radius:1.1rem;padding:1rem 1.1rem}.l3-stat b{letter-spacing:-.02em;font-size:1.6rem;font-weight:700;line-height:1.1;display:block}.leaflet-container{background:#10151f;font-family:inherit}.leaflet-control-zoom{overflow:hidden;border:1px solid var(--line)!important;box-shadow:none!important;border-radius:999px!important}.leaflet-control-zoom a{background:var(--glass-solid)!important;color:var(--fg)!important;border-color:var(--line)!important}.leaflet-control-attribution{font-size:10px;color:var(--muted)!important;background:0 0!important}.leaflet-control-attribution a{color:var(--muted)!important}.l3-pin{border:3px solid var(--c);background-position:50%;background-size:cover;background-color:var(--c);color:#fff;width:34px;height:34px;box-shadow:0 0 0 6px var(--c),0 4px 14px #0009;border-radius:50%;place-items:center;font:700 12px Inter,system-ui;display:grid}@supports (color:color-mix(in lab,red,red)){.l3-pin{box-shadow:0 0 0 6px color-mix(in srgb,var(--c) 28%,transparent),0 4px 14px #0009}}.leaflet-bottom.leaflet-right .leaflet-control-zoom{margin:0 16px 100px 0}.leaflet-bottom.leaflet-right .leaflet-control-attribution{margin-bottom:84px}.l3-card td{padding:10px 12px}.l3-tiles-dark{filter:invert()hue-rotate(180deg)brightness(.88)contrast(.92)saturate(.55)}.l3-live-label.leaflet-tooltip{background:var(--glass-solid);color:var(--fg);border:1px solid var(--line);white-space:nowrap;border-radius:999px;padding:3px 10px;font:650 11.5px Inter,system-ui;box-shadow:0 4px 14px #00000080}.l3-live-label.leaflet-tooltip:before{display:none}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}', Rb = '.leaflet-pane,.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-tile-container,.leaflet-pane>svg,.leaflet-pane>canvas,.leaflet-zoom-box,.leaflet-image-layer,.leaflet-layer{position:absolute;left:0;top:0}.leaflet-container{overflow:hidden}.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-user-drag:none}.leaflet-tile::selection{background:transparent}.leaflet-safari .leaflet-tile{image-rendering:-webkit-optimize-contrast}.leaflet-safari .leaflet-tile-container{width:1600px;height:1600px;-webkit-transform-origin:0 0}.leaflet-marker-icon,.leaflet-marker-shadow{display:block}.leaflet-container .leaflet-overlay-pane svg{max-width:none!important;max-height:none!important}.leaflet-container .leaflet-marker-pane img,.leaflet-container .leaflet-shadow-pane img,.leaflet-container .leaflet-tile-pane img,.leaflet-container img.leaflet-image-layer,.leaflet-container .leaflet-tile{max-width:none!important;max-height:none!important;width:auto;padding:0}.leaflet-container img.leaflet-tile{mix-blend-mode:plus-lighter}.leaflet-container.leaflet-touch-zoom{-ms-touch-action:pan-x pan-y;touch-action:pan-x pan-y}.leaflet-container.leaflet-touch-drag{-ms-touch-action:pinch-zoom;touch-action:none;touch-action:pinch-zoom}.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom{-ms-touch-action:none;touch-action:none}.leaflet-container{-webkit-tap-highlight-color:transparent}.leaflet-container a{-webkit-tap-highlight-color:rgba(51,181,229,.4)}.leaflet-tile{filter:inherit;visibility:hidden}.leaflet-tile-loaded{visibility:inherit}.leaflet-zoom-box{width:0;height:0;-moz-box-sizing:border-box;box-sizing:border-box;z-index:800}.leaflet-overlay-pane svg{-moz-user-select:none}.leaflet-pane{z-index:400}.leaflet-tile-pane{z-index:200}.leaflet-overlay-pane{z-index:400}.leaflet-shadow-pane{z-index:500}.leaflet-marker-pane{z-index:600}.leaflet-tooltip-pane{z-index:650}.leaflet-popup-pane{z-index:700}.leaflet-map-pane canvas{z-index:100}.leaflet-map-pane svg{z-index:200}.leaflet-vml-shape{width:1px;height:1px}.lvml{behavior:url(#default#VML);display:inline-block;position:absolute}.leaflet-control{position:relative;z-index:800;pointer-events:visiblePainted;pointer-events:auto}.leaflet-top,.leaflet-bottom{position:absolute;z-index:1000;pointer-events:none}.leaflet-top{top:0}.leaflet-right{right:0}.leaflet-bottom{bottom:0}.leaflet-left{left:0}.leaflet-control{float:left;clear:both}.leaflet-right .leaflet-control{float:right}.leaflet-top .leaflet-control{margin-top:10px}.leaflet-bottom .leaflet-control{margin-bottom:10px}.leaflet-left .leaflet-control{margin-left:10px}.leaflet-right .leaflet-control{margin-right:10px}.leaflet-fade-anim .leaflet-popup{opacity:0;-webkit-transition:opacity .2s linear;-moz-transition:opacity .2s linear;transition:opacity .2s linear}.leaflet-fade-anim .leaflet-map-pane .leaflet-popup{opacity:1}.leaflet-zoom-animated{-webkit-transform-origin:0 0;-ms-transform-origin:0 0;transform-origin:0 0}svg.leaflet-zoom-animated{will-change:transform}.leaflet-zoom-anim .leaflet-zoom-animated{-webkit-transition:-webkit-transform .25s cubic-bezier(0,0,.25,1);-moz-transition:-moz-transform .25s cubic-bezier(0,0,.25,1);transition:transform .25s cubic-bezier(0,0,.25,1)}.leaflet-zoom-anim .leaflet-tile,.leaflet-pan-anim .leaflet-tile{-webkit-transition:none;-moz-transition:none;transition:none}.leaflet-zoom-anim .leaflet-zoom-hide{visibility:hidden}.leaflet-interactive{cursor:pointer}.leaflet-grab{cursor:-webkit-grab;cursor:-moz-grab;cursor:grab}.leaflet-crosshair,.leaflet-crosshair .leaflet-interactive{cursor:crosshair}.leaflet-popup-pane,.leaflet-control{cursor:auto}.leaflet-dragging .leaflet-grab,.leaflet-dragging .leaflet-grab .leaflet-interactive,.leaflet-dragging .leaflet-marker-draggable{cursor:move;cursor:-webkit-grabbing;cursor:-moz-grabbing;cursor:grabbing}.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer,.leaflet-pane>svg path,.leaflet-tile-container{pointer-events:none}.leaflet-marker-icon.leaflet-interactive,.leaflet-image-layer.leaflet-interactive,.leaflet-pane>svg path.leaflet-interactive,svg.leaflet-image-layer.leaflet-interactive path{pointer-events:visiblePainted;pointer-events:auto}.leaflet-container{background:#ddd;outline-offset:1px}.leaflet-container a{color:#0078a8}.leaflet-zoom-box{border:2px dotted #38f;background:#ffffff80}.leaflet-container{font-family:Helvetica Neue,Arial,Helvetica,sans-serif;font-size:12px;font-size:.75rem;line-height:1.5}.leaflet-bar{box-shadow:0 1px 5px #000000a6;border-radius:4px}.leaflet-bar a{background-color:#fff;border-bottom:1px solid #ccc;width:26px;height:26px;line-height:26px;display:block;text-align:center;text-decoration:none;color:#000}.leaflet-bar a,.leaflet-control-layers-toggle{background-position:50% 50%;background-repeat:no-repeat;display:block}.leaflet-bar a:hover,.leaflet-bar a:focus{background-color:#f4f4f4}.leaflet-bar a:first-child{border-top-left-radius:4px;border-top-right-radius:4px}.leaflet-bar a:last-child{border-bottom-left-radius:4px;border-bottom-right-radius:4px;border-bottom:none}.leaflet-bar a.leaflet-disabled{cursor:default;background-color:#f4f4f4;color:#bbb}.leaflet-touch .leaflet-bar a{width:30px;height:30px;line-height:30px}.leaflet-touch .leaflet-bar a:first-child{border-top-left-radius:2px;border-top-right-radius:2px}.leaflet-touch .leaflet-bar a:last-child{border-bottom-left-radius:2px;border-bottom-right-radius:2px}.leaflet-control-zoom-in,.leaflet-control-zoom-out{font:700 18px Lucida Console,Monaco,monospace;text-indent:1px}.leaflet-touch .leaflet-control-zoom-in,.leaflet-touch .leaflet-control-zoom-out{font-size:22px}.leaflet-control-layers{box-shadow:0 1px 5px #0006;background:#fff;border-radius:5px}.leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAQAAAADQ4RFAAACf0lEQVR4AY1UM3gkARTePdvdoTxXKc+qTl3aU5U6b2Kbkz3Gtq3Zw6ziLGNPzrYx7946Tr6/ee/XeCQ4D3ykPtL5tHno4n0d/h3+xfuWHGLX81cn7r0iTNzjr7LrlxCqPtkbTQEHeqOrTy4Yyt3VCi/IOB0v7rVC7q45Q3Gr5K6jt+3Gl5nCoDD4MtO+j96Wu8atmhGqcNGHObuf8OM/x3AMx38+4Z2sPqzCxRFK2aF2e5Jol56XTLyggAMTL56XOMoS1W4pOyjUcGGQdZxU6qRh7B9Zp+PfpOFlqt0zyDZckPi1ttmIp03jX8gyJ8a/PG2yutpS/Vol7peZIbZcKBAEEheEIAgFbDkz5H6Zrkm2hVWGiXKiF4Ycw0RWKdtC16Q7qe3X4iOMxruonzegJzWaXFrU9utOSsLUmrc0YjeWYjCW4PDMADElpJSSQ0vQvA1Tm6/JlKnqFs1EGyZiFCqnRZTEJJJiKRYzVYzJck2Rm6P4iH+cmSY0YzimYa8l0EtTODFWhcMIMVqdsI2uiTvKmTisIDHJ3od5GILVhBCarCfVRmo4uTjkhrhzkiBV7SsaqS+TzrzM1qpGGUFt28pIySQHR6h7F6KSwGWm97ay+Z+ZqMcEjEWebE7wxCSQwpkhJqoZA5ivCdZDjJepuJ9IQjGGUmuXJdBFUygxVqVsxFsLMbDe8ZbDYVCGKxs+W080max1hFCarCfV+C1KATwcnvE9gRRuMP2prdbWGowm1KB1y+zwMMENkM755cJ2yPDtqhTI6ED1M/82yIDtC/4j4BijjeObflpO9I9MwXTCsSX8jWAFeHr05WoLTJ5G8IQVS/7vwR6ohirYM7f6HzYpogfS3R2OAAAAAElFTkSuQmCC);width:36px;height:36px}.leaflet-retina .leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAA0CAQAAABvcdNgAAAEsklEQVR4AWL4TydIhpZK1kpWOlg0w3ZXP6D2soBtG42jeI6ZmQTHzAxiTbSJsYLjO9HhP+WOmcuhciVnmHVQcJnp7DFvScowZorad/+V/fVzMdMT2g9Cv9guXGv/7pYOrXh2U+RRR3dSd9JRx6bIFc/ekqHI29JC6pJ5ZEh1yWkhkbcFeSjxgx3L2m1cb1C7bceyxA+CNjT/Ifff+/kDk2u/w/33/IeCMOSaWZ4glosqT3DNnNZQ7Cs58/3Ce5HL78iZH/vKVIaYlqzfdLu8Vi7dnvUbEza5Idt36tquZFldl6N5Z/POLof0XLK61mZCmJSWjVF9tEjUluu74IUXvgttuVIHE7YxSkaYhJZam7yiM9Pv82JYfl9nptxZaxMJE4YSPty+vF0+Y2up9d3wwijfjZbabqm/3bZ9ecKHsiGmRflnn1MW4pjHf9oLufyn2z3y1D6n8g8TZhxyzipLNPnAUpsOiuWimg52psrTZYnOWYNDTMuWBWa0tJb4rgq1UvmutpaYEbZlwU3CLJm/ayYjHW5/h7xWLn9Hh1vepDkyf7dE7MtT5LR4e7yYpHrkhOUpEfssBLq2pPhAqoSWKUkk7EDqkmK6RrCEzqDjhNDWNE+XSMvkJRDWlZTmCW0l0PHQGRZY5t1L83kT0Y3l2SItk5JAWHl2dCOBm+fPu3fo5/3v61RMCO9Jx2EEYYhb0rmNQMX/vm7gqOEJLcXTGw3CAuRNeyaPWwjR8PRqKQ1PDA/dpv+on9Shox52WFnx0KY8onHayrJzm87i5h9xGw/tfkev0jGsQizqezUKjk12hBMKJ4kbCqGPVNXudyyrShovGw5CgxsRICxF6aRmSjlBnHRzg7Gx8fKqEubI2rahQYdR1YgDIRQO7JvQyD52hoIQx0mxa0ODtW2Iozn1le2iIRdzwWewedyZzewidueOGqlsn1MvcnQpuVwLGG3/IR1hIKxCjelIDZ8ldqWz25jWAsnldEnK0Zxro19TGVb2ffIZEsIO89EIEDvKMPrzmBOQcKQ+rroye6NgRRxqR4U8EAkz0CL6uSGOm6KQCdWjvjRiSP1BPalCRS5iQYiEIvxuBMJEWgzSoHADcVMuN7IuqqTeyUPq22qFimFtxDyBBJEwNyt6TM88blFHao/6tWWhuuOM4SAK4EI4QmFHA+SEyWlp4EQoJ13cYGzMu7yszEIBOm2rVmHUNqwAIQabISNMRstmdhNWcFLsSm+0tjJH1MdRxO5Nx0WDMhCtgD6OKgZeljJqJKc9po8juskR9XN0Y1lZ3mWjLR9JCO1jRDMd0fpYC2VnvjBSEFg7wBENc0R9HFlb0xvF1+TBEpF68d+DHR6IOWVv2BECtxo46hOFUBd/APU57WIoEwJhIi2CdpyZX0m93BZicktMj1AS9dClteUFAUNUIEygRZCtik5zSxI9MubTBH1GOiHsiLJ3OCoSZkILa9PxiN0EbvhsAo8tdAf9Seepd36lGWHmtNANTv5Jd0z4QYyeo/UEJqxKRpg5LZx6btLPsOaEmdMyxYdlc8LMaJnikDlhclqmPiQnTEpLUIZEwkRagjYkEibQErwhkTAKCLQEbUgkzJQWc/0PstHHcfEdQ+UAAAAASUVORK5CYII=);background-size:26px 26px}.leaflet-touch .leaflet-control-layers-toggle{width:44px;height:44px}.leaflet-control-layers .leaflet-control-layers-list,.leaflet-control-layers-expanded .leaflet-control-layers-toggle{display:none}.leaflet-control-layers-expanded .leaflet-control-layers-list{display:block;position:relative}.leaflet-control-layers-expanded{padding:6px 10px 6px 6px;color:#333;background:#fff}.leaflet-control-layers-scrollbar{overflow-y:scroll;overflow-x:hidden;padding-right:5px}.leaflet-control-layers-selector{margin-top:2px;position:relative;top:1px}.leaflet-control-layers label{display:block;font-size:13px;font-size:1.08333em}.leaflet-control-layers-separator{height:0;border-top:1px solid #ddd;margin:5px -10px 5px -6px}.leaflet-default-icon-path{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=)}.leaflet-container .leaflet-control-attribution{background:#fff;background:#fffc;margin:0}.leaflet-control-attribution,.leaflet-control-scale-line{padding:0 5px;color:#333;line-height:1.4}.leaflet-control-attribution a{text-decoration:none}.leaflet-control-attribution a:hover,.leaflet-control-attribution a:focus{text-decoration:underline}.leaflet-attribution-flag{display:inline!important;vertical-align:baseline!important;width:1em;height:.6669em}.leaflet-left .leaflet-control-scale{margin-left:5px}.leaflet-bottom .leaflet-control-scale{margin-bottom:5px}.leaflet-control-scale-line{border:2px solid #777;border-top:none;line-height:1.1;padding:2px 5px 1px;white-space:nowrap;-moz-box-sizing:border-box;box-sizing:border-box;background:#fffc;text-shadow:1px 1px #fff}.leaflet-control-scale-line:not(:first-child){border-top:2px solid #777;border-bottom:none;margin-top:-2px}.leaflet-control-scale-line:not(:first-child):not(:last-child){border-bottom:2px solid #777}.leaflet-touch .leaflet-control-attribution,.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{box-shadow:none}.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{border:2px solid rgba(0,0,0,.2);background-clip:padding-box}.leaflet-popup{position:absolute;text-align:center;margin-bottom:20px}.leaflet-popup-content-wrapper{padding:1px;text-align:left;border-radius:12px}.leaflet-popup-content{margin:13px 24px 13px 20px;line-height:1.3;font-size:13px;font-size:1.08333em;min-height:1px}.leaflet-popup-content p{margin:1.3em 0}.leaflet-popup-tip-container{width:40px;height:20px;position:absolute;left:50%;margin-top:-1px;margin-left:-20px;overflow:hidden;pointer-events:none}.leaflet-popup-tip{width:17px;height:17px;padding:1px;margin:-10px auto 0;pointer-events:auto;-webkit-transform:rotate(45deg);-moz-transform:rotate(45deg);-ms-transform:rotate(45deg);transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{background:#fff;color:#333;box-shadow:0 3px 14px #0006}.leaflet-container a.leaflet-popup-close-button{position:absolute;top:0;right:0;border:none;text-align:center;width:24px;height:24px;font:16px/24px Tahoma,Verdana,sans-serif;color:#757575;text-decoration:none;background:transparent}.leaflet-container a.leaflet-popup-close-button:hover,.leaflet-container a.leaflet-popup-close-button:focus{color:#585858}.leaflet-popup-scrolled{overflow:auto}.leaflet-oldie .leaflet-popup-content-wrapper{-ms-zoom:1}.leaflet-oldie .leaflet-popup-tip{width:24px;margin:0 auto;-ms-filter:"progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";filter:progid:DXImageTransform.Microsoft.Matrix(M11=.70710678,M12=.70710678,M21=-.70710678,M22=.70710678)}.leaflet-oldie .leaflet-control-zoom,.leaflet-oldie .leaflet-control-layers,.leaflet-oldie .leaflet-popup-content-wrapper,.leaflet-oldie .leaflet-popup-tip{border:1px solid #999}.leaflet-div-icon{background:#fff;border:1px solid #666}.leaflet-tooltip{position:absolute;padding:6px;background-color:#fff;border:1px solid #fff;border-radius:3px;color:#222;white-space:nowrap;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;pointer-events:none;box-shadow:0 1px 3px #0006}.leaflet-tooltip.leaflet-interactive{cursor:pointer;pointer-events:auto}.leaflet-tooltip-top:before,.leaflet-tooltip-bottom:before,.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{position:absolute;pointer-events:none;border:6px solid transparent;background:transparent;content:""}.leaflet-tooltip-bottom{margin-top:6px}.leaflet-tooltip-top{margin-top:-6px}.leaflet-tooltip-bottom:before,.leaflet-tooltip-top:before{left:50%;margin-left:-6px}.leaflet-tooltip-top:before{bottom:0;margin-bottom:-12px;border-top-color:#fff}.leaflet-tooltip-bottom:before{top:0;margin-top:-12px;margin-left:-6px;border-bottom-color:#fff}.leaflet-tooltip-left{margin-left:-6px}.leaflet-tooltip-right{margin-left:6px}.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{top:50%;margin-top:-6px}.leaflet-tooltip-left:before{right:0;margin-right:-12px;border-left-color:#fff}.leaflet-tooltip-right:before{left:0;margin-left:-12px;border-right-color:#fff}@media print{.leaflet-control{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
R2.autoAddCss = !1;
class jb extends HTMLElement {
  constructor() {
    super(...arguments);
    lc(this, "_hass");
    lc(this, "root");
    lc(this, "mounted", !1);
  }
  set hass(m) {
    this._hass = m, this.mounted || this.mount();
  }
  // Home Assistant also sets these on custom panels; the panel does not use them.
  set narrow(m) {
  }
  set route(m) {
  }
  set panel(m) {
  }
  mount() {
    this.mounted = !0;
    const m = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    m.replaceChildren();
    const p = document.createElement("style");
    p.textContent = Rb + j2.css() + Iv;
    const _ = document.createElement("div");
    _.style.height = "100%", m.append(p, _);
    const S = document.createElement("style");
    S.textContent = (Iv.match(/@property[^{]+\{[^}]*\}/g) ?? []).join(`
`), document.head.appendChild(S), this.style.display = "block", this.style.height = "calc(100vh - var(--header-height, 56px))", this.style.overflow = "auto", this.root = D1.createRoot(_);
    const E = {
      callWS: (k) => this._hass.callWS(k),
      get themes() {
        var k;
        return (k = j._hass) == null ? void 0 : k.themes;
      }
    }, j = this;
    this.root.render(/* @__PURE__ */ x.jsx(Db, { hass: E }));
  }
  disconnectedCallback() {
    var m;
    (m = this.root) == null || m.unmount(), this.mounted = !1;
  }
}
customElements.get("life360-history-panel") || customElements.define("life360-history-panel", jb);
