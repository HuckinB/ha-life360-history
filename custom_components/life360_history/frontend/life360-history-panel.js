var gy = Object.defineProperty;
var vy = (u, m, d) => m in u ? gy(u, m, { enumerable: !0, configurable: !0, writable: !0, value: d }) : u[m] = d;
var ac = (u, m, d) => vy(u, typeof m != "symbol" ? m + "" : m, d);
function _d(u) {
  return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u;
}
var Uh = { exports: {} }, hs = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qg;
function _y() {
  if (Qg) return hs;
  Qg = 1;
  var u = Symbol.for("react.transitional.element"), m = Symbol.for("react.fragment");
  function d(p, _, x) {
    var A = null;
    if (x !== void 0 && (A = "" + x), _.key !== void 0 && (A = "" + _.key), "key" in _) {
      x = {};
      for (var j in _)
        j !== "key" && (x[j] = _[j]);
    } else x = _;
    return _ = x.ref, {
      $$typeof: u,
      type: p,
      key: A,
      ref: _ !== void 0 ? _ : null,
      props: x
    };
  }
  return hs.Fragment = m, hs.jsx = d, hs.jsxs = d, hs;
}
var Ig;
function yy() {
  return Ig || (Ig = 1, Uh.exports = _y()), Uh.exports;
}
var E = yy(), Zh = { exports: {} }, ds = {}, Hh = { exports: {} }, kh = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Kg;
function by() {
  return Kg || (Kg = 1, (function(u) {
    function m(F, mt) {
      var I = F.length;
      F.push(mt);
      t: for (; 0 < I; ) {
        var Pt = I - 1 >>> 1, it = F[Pt];
        if (0 < _(it, mt))
          F[Pt] = mt, F[I] = it, I = Pt;
        else break t;
      }
    }
    function d(F) {
      return F.length === 0 ? null : F[0];
    }
    function p(F) {
      if (F.length === 0) return null;
      var mt = F[0], I = F.pop();
      if (I !== mt) {
        F[0] = I;
        t: for (var Pt = 0, it = F.length, Ct = it >>> 1; Pt < Ct; ) {
          var ne = 2 * (Pt + 1) - 1, se = F[ne], S = ne + 1, z = F[S];
          if (0 > _(se, I))
            S < it && 0 > _(z, se) ? (F[Pt] = z, F[S] = I, Pt = S) : (F[Pt] = se, F[ne] = I, Pt = ne);
          else if (S < it && 0 > _(z, I))
            F[Pt] = z, F[S] = I, Pt = S;
          else break t;
        }
      }
      return mt;
    }
    function _(F, mt) {
      var I = F.sortIndex - mt.sortIndex;
      return I !== 0 ? I : F.id - mt.id;
    }
    if (u.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var x = performance;
      u.unstable_now = function() {
        return x.now();
      };
    } else {
      var A = Date, j = A.now();
      u.unstable_now = function() {
        return A.now() - j;
      };
    }
    var Z = [], k = [], Y = 1, T = null, q = 3, at = !1, ht = !1, V = !1, P = !1, tt = typeof setTimeout == "function" ? setTimeout : null, J = typeof clearTimeout == "function" ? clearTimeout : null, st = typeof setImmediate < "u" ? setImmediate : null;
    function Yt(F) {
      for (var mt = d(k); mt !== null; ) {
        if (mt.callback === null) p(k);
        else if (mt.startTime <= F)
          p(k), mt.sortIndex = mt.expirationTime, m(Z, mt);
        else break;
        mt = d(k);
      }
    }
    function Gt(F) {
      if (V = !1, Yt(F), !ht)
        if (d(Z) !== null)
          ht = !0, $ || ($ = !0, At());
        else {
          var mt = d(k);
          mt !== null && oe(Gt, mt.startTime - F);
        }
    }
    var $ = !1, nt = -1, pt = 5, $t = -1;
    function me() {
      return P ? !0 : !(u.unstable_now() - $t < pt);
    }
    function jt() {
      if (P = !1, $) {
        var F = u.unstable_now();
        $t = F;
        var mt = !0;
        try {
          t: {
            ht = !1, V && (V = !1, J(nt), nt = -1), at = !0;
            var I = q;
            try {
              e: {
                for (Yt(F), T = d(Z); T !== null && !(T.expirationTime > F && me()); ) {
                  var Pt = T.callback;
                  if (typeof Pt == "function") {
                    T.callback = null, q = T.priorityLevel;
                    var it = Pt(
                      T.expirationTime <= F
                    );
                    if (F = u.unstable_now(), typeof it == "function") {
                      T.callback = it, Yt(F), mt = !0;
                      break e;
                    }
                    T === d(Z) && p(Z), Yt(F);
                  } else p(Z);
                  T = d(Z);
                }
                if (T !== null) mt = !0;
                else {
                  var Ct = d(k);
                  Ct !== null && oe(
                    Gt,
                    Ct.startTime - F
                  ), mt = !1;
                }
              }
              break t;
            } finally {
              T = null, q = I, at = !1;
            }
            mt = void 0;
          }
        } finally {
          mt ? At() : $ = !1;
        }
      }
    }
    var At;
    if (typeof st == "function")
      At = function() {
        st(jt);
      };
    else if (typeof MessageChannel < "u") {
      var pe = new MessageChannel(), ce = pe.port2;
      pe.port1.onmessage = jt, At = function() {
        ce.postMessage(null);
      };
    } else
      At = function() {
        tt(jt, 0);
      };
    function oe(F, mt) {
      nt = tt(function() {
        F(u.unstable_now());
      }, mt);
    }
    u.unstable_IdlePriority = 5, u.unstable_ImmediatePriority = 1, u.unstable_LowPriority = 4, u.unstable_NormalPriority = 3, u.unstable_Profiling = null, u.unstable_UserBlockingPriority = 2, u.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, u.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : pt = 0 < F ? Math.floor(1e3 / F) : 5;
    }, u.unstable_getCurrentPriorityLevel = function() {
      return q;
    }, u.unstable_next = function(F) {
      switch (q) {
        case 1:
        case 2:
        case 3:
          var mt = 3;
          break;
        default:
          mt = q;
      }
      var I = q;
      q = mt;
      try {
        return F();
      } finally {
        q = I;
      }
    }, u.unstable_requestPaint = function() {
      P = !0;
    }, u.unstable_runWithPriority = function(F, mt) {
      switch (F) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          F = 3;
      }
      var I = q;
      q = F;
      try {
        return mt();
      } finally {
        q = I;
      }
    }, u.unstable_scheduleCallback = function(F, mt, I) {
      var Pt = u.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? Pt + I : Pt) : I = Pt, F) {
        case 1:
          var it = -1;
          break;
        case 2:
          it = 250;
          break;
        case 5:
          it = 1073741823;
          break;
        case 4:
          it = 1e4;
          break;
        default:
          it = 5e3;
      }
      return it = I + it, F = {
        id: Y++,
        callback: mt,
        priorityLevel: F,
        startTime: I,
        expirationTime: it,
        sortIndex: -1
      }, I > Pt ? (F.sortIndex = I, m(k, F), d(Z) === null && F === d(k) && (V ? (J(nt), nt = -1) : V = !0, oe(Gt, I - Pt))) : (F.sortIndex = it, m(Z, F), ht || at || (ht = !0, $ || ($ = !0, At()))), F;
    }, u.unstable_shouldYield = me, u.unstable_wrapCallback = function(F) {
      var mt = q;
      return function() {
        var I = q;
        q = mt;
        try {
          return F.apply(this, arguments);
        } finally {
          q = I;
        }
      };
    };
  })(kh)), kh;
}
var Jg;
function xy() {
  return Jg || (Jg = 1, Hh.exports = by()), Hh.exports;
}
var Ph = { exports: {} }, wt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fg;
function Sy() {
  if (Fg) return wt;
  Fg = 1;
  var u = Symbol.for("react.transitional.element"), m = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), p = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), A = Symbol.for("react.context"), j = Symbol.for("react.forward_ref"), Z = Symbol.for("react.suspense"), k = Symbol.for("react.memo"), Y = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), q = Symbol.for("react.view_transition"), at = Symbol.iterator;
  function ht(S) {
    return S === null || typeof S != "object" ? null : (S = at && S[at] || S["@@iterator"], typeof S == "function" ? S : null);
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
  }, P = Object.assign, tt = {};
  function J(S, z, H) {
    this.props = S, this.context = z, this.refs = tt, this.updater = H || V;
  }
  J.prototype.isReactComponent = {}, J.prototype.setState = function(S, z) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, z, "setState");
  }, J.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function st() {
  }
  st.prototype = J.prototype;
  function Yt(S, z, H) {
    this.props = S, this.context = z, this.refs = tt, this.updater = H || V;
  }
  var Gt = Yt.prototype = new st();
  Gt.constructor = Yt, P(Gt, J.prototype), Gt.isPureReactComponent = !0;
  var $ = Array.isArray;
  function nt() {
  }
  var pt = { H: null, A: null, T: null, S: null }, $t = Object.prototype.hasOwnProperty;
  function me(S, z, H) {
    var W = H.ref;
    return {
      $$typeof: u,
      type: S,
      key: z,
      ref: W !== void 0 ? W : null,
      props: H
    };
  }
  function jt(S, z) {
    return me(S.type, z, S.props);
  }
  function At(S) {
    return typeof S == "object" && S !== null && S.$$typeof === u;
  }
  function pe(S) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(H) {
      return z[H];
    });
  }
  var ce = /\/+/g;
  function oe(S, z) {
    return typeof S == "object" && S !== null && S.key != null ? pe("" + S.key) : z.toString(36);
  }
  function F(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(nt, nt) : (S.status = "pending", S.then(
          function(z) {
            S.status === "pending" && (S.status = "fulfilled", S.value = z);
          },
          function(z) {
            S.status === "pending" && (S.status = "rejected", S.reason = z);
          }
        )), S.status) {
          case "fulfilled":
            return S.value;
          case "rejected":
            throw S.reason;
        }
    }
    throw S;
  }
  function mt(S, z, H, W, bt) {
    var Mt = typeof S;
    (Mt === "undefined" || Mt === "boolean") && (S = null);
    var Dt = !1;
    if (S === null) Dt = !0;
    else
      switch (Mt) {
        case "bigint":
        case "string":
        case "number":
          Dt = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case u:
            case m:
              Dt = !0;
              break;
            case Y:
              return Dt = S._init, mt(
                Dt(S._payload),
                z,
                H,
                W,
                bt
              );
          }
      }
    if (Dt)
      return bt = bt(S), Dt = W === "" ? "." + oe(S, 0) : W, $(bt) ? (H = "", Dt != null && (H = Dt.replace(ce, "$&/") + "/"), mt(bt, z, H, "", function(bn) {
        return bn;
      })) : bt != null && (At(bt) && (bt = jt(
        bt,
        H + (bt.key == null || S && S.key === bt.key ? "" : ("" + bt.key).replace(
          ce,
          "$&/"
        ) + "/") + Dt
      )), z.push(bt)), 1;
    Dt = 0;
    var ut = W === "" ? "." : W + ":";
    if ($(S))
      for (var _t = 0; _t < S.length; _t++)
        W = S[_t], Mt = ut + oe(W, _t), Dt += mt(
          W,
          z,
          H,
          Mt,
          bt
        );
    else if (_t = ht(S), typeof _t == "function")
      for (S = _t.call(S), _t = 0; !(W = S.next()).done; )
        W = W.value, Mt = ut + oe(W, _t++), Dt += mt(
          W,
          z,
          H,
          Mt,
          bt
        );
    else if (Mt === "object") {
      if (typeof S.then == "function")
        return mt(
          F(S),
          z,
          H,
          W,
          bt
        );
      throw z = String(S), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Dt;
  }
  function I(S, z, H) {
    if (S == null) return S;
    var W = [], bt = 0;
    return mt(S, W, "", "", function(Mt) {
      return z.call(H, Mt, bt++);
    }), W;
  }
  function Pt(S) {
    if (S._status === -1) {
      var z = S._result, H = z();
      H.then(
        function(W) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = W, H.status === void 0 && (H.status = "fulfilled", H.value = W));
        },
        function(W) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = W, H.status === void 0 && (H.status = "rejected", H.reason = W));
        }
      ), S._status === -1 && (S._status = 0, S._result = H);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var it = typeof reportError == "function" ? reportError : function(S) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof S == "object" && S !== null && typeof S.message == "string" ? String(S.message) : String(S),
        error: S
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", S);
      return;
    }
    console.error(S);
  };
  function Ct(S) {
    var z = pt.T, H = {};
    H.types = z !== null ? z.types : null, pt.T = H;
    try {
      var W = S(), bt = pt.S;
      bt !== null && bt(H, W), typeof W == "object" && W !== null && typeof W.then == "function" && W.then(nt, it);
    } catch (Mt) {
      it(Mt);
    } finally {
      z !== null && H.types !== null && (z.types = H.types), pt.T = z;
    }
  }
  function ne(S) {
    var z = pt.T;
    if (z !== null) {
      var H = z.types;
      H === null ? z.types = [S] : H.indexOf(S) === -1 && H.push(S);
    } else Ct(ne.bind(null, S));
  }
  var se = {
    map: I,
    forEach: function(S, z, H) {
      I(
        S,
        function() {
          z.apply(this, arguments);
        },
        H
      );
    },
    count: function(S) {
      var z = 0;
      return I(S, function() {
        z++;
      }), z;
    },
    toArray: function(S) {
      return I(S, function(z) {
        return z;
      }) || [];
    },
    only: function(S) {
      if (!At(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return wt.Activity = T, wt.Children = se, wt.Component = J, wt.Fragment = d, wt.Profiler = _, wt.PureComponent = Yt, wt.StrictMode = p, wt.Suspense = Z, wt.ViewTransition = q, wt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = pt, wt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(S) {
      return pt.H.useMemoCache(S);
    }
  }, wt.addTransitionType = ne, wt.cache = function(S) {
    return function() {
      return S.apply(null, arguments);
    };
  }, wt.cacheSignal = function() {
    return null;
  }, wt.cloneElement = function(S, z, H) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var W = P({}, S.props), bt = S.key;
    if (z != null)
      for (Mt in z.key !== void 0 && (bt = "" + z.key), z)
        !$t.call(z, Mt) || Mt === "key" || Mt === "__self" || Mt === "__source" || Mt === "ref" && z.ref === void 0 || (W[Mt] = z[Mt]);
    var Mt = arguments.length - 2;
    if (Mt === 1) W.children = H;
    else if (1 < Mt) {
      for (var Dt = Array(Mt), ut = 0; ut < Mt; ut++)
        Dt[ut] = arguments[ut + 2];
      W.children = Dt;
    }
    return me(S.type, bt, W);
  }, wt.createContext = function(S) {
    return S = {
      $$typeof: A,
      _currentValue: S,
      _currentValue2: S,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, S.Provider = S, S.Consumer = {
      $$typeof: x,
      _context: S
    }, S;
  }, wt.createElement = function(S, z, H) {
    var W, bt = {}, Mt = null;
    if (z != null)
      for (W in z.key !== void 0 && (Mt = "" + z.key), z)
        $t.call(z, W) && W !== "key" && W !== "__self" && W !== "__source" && (bt[W] = z[W]);
    var Dt = arguments.length - 2;
    if (Dt === 1) bt.children = H;
    else if (1 < Dt) {
      for (var ut = Array(Dt), _t = 0; _t < Dt; _t++)
        ut[_t] = arguments[_t + 2];
      bt.children = ut;
    }
    if (S && S.defaultProps)
      for (W in Dt = S.defaultProps, Dt)
        bt[W] === void 0 && (bt[W] = Dt[W]);
    return me(S, Mt, bt);
  }, wt.createRef = function() {
    return { current: null };
  }, wt.forwardRef = function(S) {
    return { $$typeof: j, render: S };
  }, wt.isValidElement = At, wt.lazy = function(S) {
    return {
      $$typeof: Y,
      _payload: { _status: -1, _result: S },
      _init: Pt
    };
  }, wt.memo = function(S, z) {
    return {
      $$typeof: k,
      type: S,
      compare: z === void 0 ? null : z
    };
  }, wt.startTransition = Ct, wt.unstable_useCacheRefresh = function() {
    return pt.H.useCacheRefresh();
  }, wt.use = function(S) {
    return pt.H.use(S);
  }, wt.useActionState = function(S, z, H) {
    return pt.H.useActionState(S, z, H);
  }, wt.useCallback = function(S, z) {
    return pt.H.useCallback(S, z);
  }, wt.useContext = function(S) {
    return pt.H.useContext(S);
  }, wt.useDebugValue = function() {
  }, wt.useDeferredValue = function(S, z) {
    return pt.H.useDeferredValue(S, z);
  }, wt.useEffect = function(S, z) {
    return pt.H.useEffect(S, z);
  }, wt.useEffectEvent = function(S) {
    return pt.H.useEffectEvent(S);
  }, wt.useId = function() {
    return pt.H.useId();
  }, wt.useImperativeHandle = function(S, z, H) {
    return pt.H.useImperativeHandle(S, z, H);
  }, wt.useInsertionEffect = function(S, z) {
    return pt.H.useInsertionEffect(S, z);
  }, wt.useLayoutEffect = function(S, z) {
    return pt.H.useLayoutEffect(S, z);
  }, wt.useMemo = function(S, z) {
    return pt.H.useMemo(S, z);
  }, wt.useOptimistic = function(S, z) {
    return pt.H.useOptimistic(S, z);
  }, wt.useReducer = function(S, z, H) {
    return pt.H.useReducer(S, z, H);
  }, wt.useRef = function(S) {
    return pt.H.useRef(S);
  }, wt.useState = function(S) {
    return pt.H.useState(S);
  }, wt.useSyncExternalStore = function(S, z, H) {
    return pt.H.useSyncExternalStore(
      S,
      z,
      H
    );
  }, wt.useTransition = function() {
    return pt.H.useTransition();
  }, wt.version = "19.3.1", wt;
}
var Wg;
function yd() {
  return Wg || (Wg = 1, Ph.exports = Sy()), Ph.exports;
}
var qh = { exports: {} }, Xe = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $g;
function Ty() {
  if ($g) return Xe;
  $g = 1;
  var u = yd();
  function m(Y) {
    var T = "https://react.dev/errors/" + Y;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var q = 2; q < arguments.length; q++)
        T += "&args[]=" + encodeURIComponent(arguments[q]);
    }
    return "Minified React error #" + Y + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d() {
  }
  var p = {
    d: {
      f: d,
      r: function() {
        throw Error(m(522));
      },
      D: d,
      C: d,
      L: d,
      m: d,
      X: d,
      S: d,
      M: d
    },
    p: 0,
    findDOMNode: null
  }, _ = Symbol.for("react.portal"), x = Symbol.for("react.recoverable"), A = Symbol.for("react.optimistic_key");
  function j(Y, T, q) {
    var at = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: at == null ? null : at === A ? A : "" + at,
      children: Y,
      containerInfo: T,
      implementation: q
    };
  }
  var Z = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function k(Y, T) {
    if (Y === "font") return "";
    if (typeof T == "string")
      return T === "use-credentials" ? T : "";
  }
  return Xe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = p, Xe.browser = function(Y) {
    return { $$typeof: x, _reason: Y };
  }, Xe.createPortal = function(Y, T) {
    var q = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(m(299));
    return j(Y, T, null, q);
  }, Xe.flushSync = function(Y) {
    var T = Z.T, q = p.p;
    try {
      if (Z.T = null, p.p = 2, Y) return Y();
    } finally {
      Z.T = T, p.p = q, p.d.f();
    }
  }, Xe.preconnect = function(Y, T) {
    typeof Y == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, p.d.C(Y, T));
  }, Xe.prefetchDNS = function(Y) {
    typeof Y == "string" && p.d.D(Y);
  }, Xe.preinit = function(Y, T) {
    if (typeof Y == "string" && T && typeof T.as == "string") {
      var q = T.as, at = k(q, T.crossOrigin), ht = typeof T.integrity == "string" ? T.integrity : void 0, V = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      q === "style" ? p.d.S(
        Y,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: at,
          integrity: ht,
          fetchPriority: V
        }
      ) : q === "script" && p.d.X(Y, {
        crossOrigin: at,
        integrity: ht,
        fetchPriority: V,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, Xe.preinitModule = function(Y, T) {
    if (typeof Y == "string")
      if (typeof T == "object" && T !== null) {
        if (T.as == null || T.as === "script") {
          var q = k(
            T.as,
            T.crossOrigin
          );
          p.d.M(Y, {
            crossOrigin: q,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
          });
        }
      } else T == null && p.d.M(Y);
  }, Xe.preload = function(Y, T) {
    if (typeof Y == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var q = T.as, at = k(q, T.crossOrigin);
      p.d.L(Y, q, {
        crossOrigin: at,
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
  }, Xe.preloadModule = function(Y, T) {
    if (typeof Y == "string")
      if (T) {
        var q = k(T.as, T.crossOrigin);
        p.d.m(Y, {
          as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
          crossOrigin: q,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
        });
      } else p.d.m(Y);
  }, Xe.requestFormReset = function(Y) {
    p.d.r(Y);
  }, Xe.unstable_batchedUpdates = function(Y, T) {
    return Y(T);
  }, Xe.useFormState = function(Y, T, q) {
    return Z.H.useFormState(Y, T, q);
  }, Xe.useFormStatus = function() {
    return Z.H.useHostTransitionStatus();
  }, Xe.version = "19.3.1", Xe;
}
var tv;
function wy() {
  if (tv) return qh.exports;
  tv = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (m) {
        console.error(m);
      }
  }
  return u(), qh.exports = Ty(), qh.exports;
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
var ev;
function zy() {
  if (ev) return ds;
  ev = 1;
  var u = xy(), m = yd(), d = wy();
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
  function x(t) {
    for (var e = t, i = e; i && !i.alternate; )
      e = i, (e.flags & 4098) !== 0 && (t = e.return), i = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function A(t) {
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
  function Z(t) {
    if (x(t) !== t)
      throw Error(p(188));
  }
  function k(t) {
    var e = t.alternate;
    if (!e) {
      if (e = x(t), e === null) throw Error(p(188));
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
          if (r === i) return Z(o), t;
          if (r === a) return Z(o), e;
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
  function Y(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = Y(t), e !== null) return e;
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
  function q(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function at(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function ht(t) {
    var e = [null, null], i = q(t);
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
  var tt = null, J = null;
  function st(t, e, i) {
    return t === i ? !0 : t === e ? (tt = t, !0) : !1;
  }
  function Yt(t, e, i) {
    return t === i ? (J = t, !1) : t === e ? (J !== null && (tt = t), !0) : !1;
  }
  function Gt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function $(t, e, i) {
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
  var nt = Object.assign, pt = Symbol.for("react.element"), $t = Symbol.for("react.transitional.element"), me = Symbol.for("react.portal"), jt = Symbol.for("react.fragment"), At = Symbol.for("react.strict_mode"), pe = Symbol.for("react.profiler"), ce = Symbol.for("react.consumer"), oe = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), mt = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), Pt = Symbol.for("react.memo"), it = Symbol.for("react.lazy"), Ct = Symbol.for("react.activity"), ne = Symbol.for("react.legacy_hidden"), se = Symbol.for("react.memo_cache_sentinel"), S = Symbol.for("react.view_transition"), z = Symbol.for("react.recoverable"), H = Symbol.iterator;
  function W(t) {
    return t === null || typeof t != "object" ? null : (t = H && t[H] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var bt = Symbol.for("react.client.reference");
  function Mt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === bt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case jt:
        return "Fragment";
      case pe:
        return "Profiler";
      case At:
        return "StrictMode";
      case mt:
        return "Suspense";
      case I:
        return "SuspenseList";
      case Ct:
        return "Activity";
      case S:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case me:
          return "Portal";
        case oe:
          return t.displayName || "Context";
        case ce:
          return (t._context.displayName || "Context") + ".Consumer";
        case F:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Pt:
          return e = t.displayName || null, e !== null ? e : Mt(t.type) || "Memo";
        case it:
          e = t._payload, t = t._init;
          try {
            return Mt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Dt = Array.isArray, ut = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _t = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, bn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ko = [], Ei = -1;
  function xn(t) {
    return { current: t };
  }
  function be(t) {
    0 > Ei || (t.current = Ko[Ei], Ko[Ei] = null, Ei--);
  }
  function Vt(t, e) {
    Ei++, Ko[Ei] = t.current, t.current = e;
  }
  var Cn = xn(null), Ji = xn(null), Nn = xn(null), Ka = xn(null);
  function Ja(t, e) {
    switch (Vt(Nn, e), Vt(Ji, t), Vt(Cn, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? ng(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = ng(e), t = ig(e, t);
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
    be(Cn), Vt(Cn, t);
  }
  function Fi() {
    be(Cn), be(Ji), be(Nn);
  }
  function Jo(t) {
    var e = t.memoizedState;
    e !== null && (Po._currentValue = e.memoizedState, Vt(Ka, t)), e = Cn.current;
    var i = ig(e, t.type);
    e !== i && (Vt(Ji, t), Vt(Cn, i));
  }
  function Wi(t) {
    Ji.current === t && (be(Cn), be(Ji)), Ka.current === t && (be(Ka), Po._currentValue = bn);
  }
  var Hl, Fo;
  function ai(t) {
    if (Hl === void 0)
      try {
        throw Error();
      } catch (i) {
        var e = i.stack.trim().match(/\n( *(at )?)/);
        Hl = e && e[1] || "", Fo = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Hl + t + Fo;
  }
  var kl = !1;
  function Pl(t, e) {
    if (!t || kl) return "";
    kl = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var X = function() {
                throw Error();
              };
              if (Object.defineProperty(X.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(X, []);
                } catch (et) {
                  var O = et;
                }
                Reflect.construct(t, [], X);
              } else {
                try {
                  X.call();
                } catch (et) {
                  O = et;
                }
                X = !1;
                try {
                  var R = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), X = !0, new t();
                } finally {
                  X && (R !== void 0 ? Object.defineProperty(t.prototype, "props", R) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (et) {
                O = et;
              }
              (X = t()) && typeof X.catch == "function" && X.catch(function() {
              });
            }
          } catch (et) {
            if (et && O && typeof et.stack == "string")
              return [et.stack, O.stack];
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
`), C = g.split(`
`);
        for (o = a = 0; a < y.length && !y[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; o < C.length && !C[o].includes(
          "DetermineComponentFrameRoot"
        ); )
          o++;
        if (a === y.length || o === C.length)
          for (a = y.length - 1, o = C.length - 1; 1 <= a && 0 <= o && y[a] !== C[o]; )
            o--;
        for (; 1 <= a && 0 <= o; a--, o--)
          if (y[a] !== C[o]) {
            if (a !== 1 || o !== 1)
              do
                if (a--, o--, 0 > o || y[a] !== C[o]) {
                  var B = `
` + y[a].replace(" at new ", " at ");
                  return t.displayName && B.includes("<anonymous>") && (B = B.replace("<anonymous>", t.displayName)), B;
                }
              while (1 <= a && 0 <= o);
            break;
          }
      }
    } finally {
      kl = !1, Error.prepareStackTrace = i;
    }
    return (i = t ? t.displayName || t.name : "") ? ai(i) : "";
  }
  function vc(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return ai(t.type);
      case 16:
        return ai("Lazy");
      case 13:
        return t.child !== e && e !== null ? ai("Suspense Fallback") : ai("Suspense");
      case 19:
        return ai("SuspenseList");
      case 0:
      case 15:
        return Pl(t.type, !1);
      case 11:
        return Pl(t.type.render, !1);
      case 1:
        return Pl(t.type, !0);
      case 31:
        return ai("Activity");
      case 30:
        return ai("ViewTransition");
      default:
        return "";
    }
  }
  function Wo(t) {
    try {
      var e = "", i = null;
      do
        e += vc(t, i), i = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Fa = Object.prototype.hasOwnProperty, ql = u.unstable_scheduleCallback, $o = u.unstable_cancelCallback, Wa = u.unstable_shouldYield, _c = u.unstable_requestPaint, We = u.unstable_now, ws = u.unstable_getCurrentPriorityLevel, tr = u.unstable_ImmediatePriority, er = u.unstable_UserBlockingPriority, Yl = u.unstable_NormalPriority, yc = u.unstable_LowPriority, zs = u.unstable_IdlePriority, bc = u.log, xc = u.unstable_setDisableYieldValue, $a = null, Ze = null;
  function li(t) {
    if (typeof bc == "function" && xc(t), Ze && typeof Ze.setStrictMode == "function")
      try {
        Ze.setStrictMode($a, t);
      } catch {
      }
  }
  var $e = Math.clz32 ? Math.clz32 : Ln, Sc = Math.log, Tc = Math.LN2;
  function Ln(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Sc(t) / Tc | 0) | 0;
  }
  var ct = 256, tl = 262144, el = 4194304;
  function oi(t) {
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
  function nl(t, e, i) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var o = 0, r = t.suspendedLanes, f = t.pingedLanes;
    t = t.warmLanes;
    var g = a & 134217727;
    return g !== 0 ? (a = g & ~r, a !== 0 ? o = oi(a) : (f &= g, f !== 0 ? o = oi(f) : i || (i = g & ~t, i !== 0 && (o = oi(i))))) : (g = a & ~r, g !== 0 ? o = oi(g) : f !== 0 ? o = oi(f) : i || (i = a & ~t, i !== 0 && (o = oi(i)))), o === 0 ? 0 : e !== 0 && e !== o && (e & r) === 0 && (r = o & -o, i = e & -e, r >= i || r === 32 && (i & 4194048) !== 0) ? e : o;
  }
  function Ai(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function nr(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var i = t.entangledLanes;
    if (i !== 0)
      for (t = t.entanglements, i &= e; 0 < i; ) {
        var a = 31 - $e(i), o = 1 << a;
        e |= t[a], i &= ~o;
      }
    return e;
  }
  function $i(t, e) {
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
  function ir() {
    var t = el;
    return el <<= 1, (el & 62914560) === 0 && (el = 4194304), t;
  }
  function ar(t) {
    for (var e = [], i = 0; 31 > i; i++) e.push(t);
    return e;
  }
  function il(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function wc(t, e, i, a, o, r) {
    var f = t.pendingLanes;
    t.pendingLanes = i, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= i, t.entangledLanes &= i, t.errorRecoveryDisabledLanes &= i, t.shellSuspendCounter = 0;
    var g = t.entanglements, y = t.expirationTimes, C = t.hiddenUpdates;
    for (i = f & ~i; 0 < i; ) {
      var B = 31 - $e(i), X = 1 << B;
      g[B] = 0, y[B] = -1;
      var O = C[B];
      if (O !== null)
        for (C[B] = null, B = 0; B < O.length; B++) {
          var R = O[B];
          R !== null && (R.lane &= -536870913);
        }
      i &= ~X;
    }
    a !== 0 && Es(t, a, 0), r !== 0 && o === 0 && t.tag !== 0 && (t.suspendedLanes |= r & ~(f & ~e));
  }
  function Es(t, e, i) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - $e(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | i & 261930;
  }
  function lr(t, e) {
    var i = t.entangledLanes |= e;
    for (t = t.entanglements; i; ) {
      var a = 31 - $e(i), o = 1 << a;
      o & e | t[a] & e && (t[a] |= e), i &= ~o;
    }
  }
  function As(t, e) {
    var i = e & -e;
    return i = (i & 42) !== 0 ? 1 : ta(i), (i & (t.suspendedLanes | e)) !== 0 ? 0 : i;
  }
  function ta(t) {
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
  function or(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Os() {
    var t = _t.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : kg(t.type));
  }
  function Ms(t, e) {
    var i = _t.p;
    try {
      return _t.p = t, e();
    } finally {
      _t.p = i;
    }
  }
  var Xn = Math.random().toString(36).slice(2), Me = "__reactFiber$" + Xn, Le = "__reactProps$" + Xn, Dn = "__reactContainer$" + Xn, rr = "__reactEvents$" + Xn, Cs = "__reactListeners$" + Xn, al = "__reactHandles$" + Xn, kt = "__reactResources$" + Xn, It = "__reactMarker$" + Xn, Oi = "__reactLoad$" + Xn;
  function Qn(t) {
    delete t[Me], delete t[Le], delete t[Cs], delete t[al];
  }
  function sn(t) {
    var e;
    if (e = t[Me]) return e;
    for (var i = t.parentNode; i; ) {
      if (e = i[Dn] || i[Me]) {
        if (i = e.alternate, e.child !== null || i !== null && i.child !== null)
          for (t = bg(t); t !== null; ) {
            if (i = t[Me]) return i;
            t = bg(t);
          }
        return e;
      }
      t = i, i = t.parentNode;
    }
    return null;
  }
  function ri(t) {
    if (t = t[Me] || t[Dn]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function St(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(p(33));
  }
  function te(t) {
    var e = t[kt];
    return e || (e = t[kt] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ge(t) {
    t[It] = !0;
  }
  function ll(t) {
    t[Oi] = void 0;
  }
  var tn = /* @__PURE__ */ new Set(), Ns = {};
  function Rn(t, e) {
    un(t, e), un(t + "Capture", e);
  }
  function un(t, e) {
    for (Ns[t] = e, t = 0; t < e.length; t++)
      tn.add(e[t]);
  }
  var ve = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), si = {}, ea = {};
  function ol(t) {
    return Fa.call(ea, t) ? !0 : Fa.call(si, t) ? !1 : ve.test(t) ? ea[t] = !0 : (si[t] = !0, !1);
  }
  var Ut = !1;
  function na() {
    var t = Ut;
    return Ut = !1, t;
  }
  function ia(t, e, i) {
    if (ol(e))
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
  function aa(t, e, i) {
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
  function cn(t, e, i, a) {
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
  function He(t) {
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
  function Gl(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Vl(t, e, i) {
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
  function Xl(t) {
    if (!t._valueTracker) {
      var e = Gl(t) ? "checked" : "value";
      t._valueTracker = Vl(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Ql(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var i = e.getValue(), a = "";
    return t && (a = Gl(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== i ? (e.setValue(t), !0) : !1;
  }
  var zc = /[\n"\\]/g;
  function gt(t) {
    return t.replace(
      zc,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function fn(t, e, i, a, o, r, f, g) {
    t.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"), e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + He(e)) : t.value !== "" + He(e) && (t.value = "" + He(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"), e != null ? f === "number" && t.value == e ? Il(t, He(t.value)) : Il(t, He(e)) : i != null ? Il(t, He(i)) : a != null && t.removeAttribute("value"), o == null && r != null && (t.defaultChecked = !!r), o != null && (t.checked = o && typeof o != "function" && typeof o != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? t.name = "" + He(g) : t.removeAttribute("name");
  }
  function Kt(t, e, i, a, o, r, f, g) {
    if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (t.type = r), e != null || i != null) {
      if (!(r !== "submit" && r !== "reset" || e != null)) {
        Xl(t);
        return;
      }
      i = i != null ? "" + He(i) : "", e = e != null ? "" + He(e) : i, g || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? o, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = g ? t.checked : !!a, t.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f), Xl(t);
  }
  function Il(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function ui(t, e, i, a) {
    if (t = t.options, e) {
      e = {};
      for (var o = 0; o < i.length; o++)
        e["$" + i[o]] = !0;
      for (i = 0; i < t.length; i++)
        o = e.hasOwnProperty("$" + t[i].value), t[i].selected !== o && (t[i].selected = o), o && a && (t[i].defaultSelected = !0);
    } else {
      for (i = "" + He(i), e = null, o = 0; o < t.length; o++) {
        if (t[o].value === i) {
          t[o].selected = !0, a && (t[o].defaultSelected = !0);
          return;
        }
        e !== null || t[o].disabled || (e = t[o]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Kl(t, e, i) {
    if (e != null && (e = "" + He(e), e !== t.value && (t.value = e), i == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = i != null ? "" + He(i) : "";
  }
  function Jl(t, e, i, a) {
    if (e == null) {
      if (a != null) {
        if (i != null) throw Error(p(92));
        if (Dt(a)) {
          if (1 < a.length) throw Error(p(93));
          a = a[0];
        }
        i = a;
      }
      i == null && (i = ""), e = i;
    }
    i = He(e), t.defaultValue = i, a = t.textContent, a === i && a !== "" && a !== null && (t.value = a), Xl(t);
  }
  function hn(t, e) {
    if (e) {
      var i = t.firstChild;
      if (i && i === t.lastChild && i.nodeType === 3) {
        i.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var sr = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function la(t, e, i) {
    var a = e.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, i) : typeof i != "number" || i === 0 || sr.has(e) ? e === "float" ? t.cssFloat = i : t[e] = ("" + i).trim() : t[e] = i + "px";
  }
  function we(t, e, i) {
    if (e != null && typeof e != "object")
      throw Error(p(62));
    if (t = t.style, i != null) {
      for (var a in i)
        !i.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Ut = !0);
      for (var o in e)
        a = e[o], e.hasOwnProperty(o) && i[o] !== a && (la(t, o, a), Ut = !0);
    } else
      for (var r in e)
        e.hasOwnProperty(r) && la(t, r, e[r]);
  }
  function In(t) {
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
  var Ls = /* @__PURE__ */ new Map([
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
  ]), Ds = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Fl(t) {
    return Ds.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Sn() {
  }
  var rl = null;
  function ur(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Mi = null, Ot = null;
  function Rs(t) {
    var e = ri(t);
    if (e && (t = e.stateNode)) {
      var i = t[Le] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (fn(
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
              'input[name="' + gt(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < i.length; e++) {
              var a = i[e];
              if (a !== t && a.form === t.form) {
                var o = a[Le] || null;
                if (!o) throw Error(p(90));
                fn(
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
              a = i[e], a.form === t.form && Ql(a);
          }
          break t;
        case "textarea":
          Kl(t, i.value, i.defaultValue);
          break t;
        case "select":
          e = i.value, e != null && ui(t, !!i.multiple, e, !1);
      }
    }
  }
  var en = !1;
  function oa(t, e, i) {
    if (en) return t(e, i);
    en = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (en = !1, (Mi !== null || Ot !== null) && (ku(), Mi && (e = Mi, t = Ot, Ot = Mi = null, Rs(e), t)))
        for (e = 0; e < t.length; e++) Rs(t[e]);
    }
  }
  function ra(t, e) {
    var i = t.stateNode;
    if (i === null) return null;
    var a = i[Le] || null;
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
  var Kn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), sl = !1;
  if (Kn)
    try {
      var ul = {};
      Object.defineProperty(ul, "passive", {
        get: function() {
          sl = !0;
        }
      }), window.addEventListener("test", ul, ul), window.removeEventListener("test", ul, ul);
    } catch {
      sl = !1;
    }
  var Jn = null, cr = null, Wl = null;
  function $l() {
    if (Wl) return Wl;
    var t, e = cr, i = e.length, a, o = "value" in Jn ? Jn.value : Jn.textContent, r = o.length;
    for (t = 0; t < i && e[t] === o[t]; t++) ;
    var f = i - t;
    for (a = 1; a <= f && e[i - a] === o[r - a]; a++) ;
    return Wl = o.slice(t, 1 < a ? 1 - a : void 0);
  }
  function to(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function nn() {
    return !0;
  }
  function Bs() {
    return !1;
  }
  function De(t) {
    function e(i, a, o, r, f) {
      this._reactName = i, this._targetInst = o, this.type = a, this.nativeEvent = r, this.target = f, this.currentTarget = null;
      for (var g in t)
        t.hasOwnProperty(g) && (i = t[g], this[g] = i ? i(r) : r[g]);
      return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? nn : Bs, this.isPropagationStopped = Bs, this;
    }
    return nt(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var i = this.nativeEvent;
        i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = nn);
      },
      stopPropagation: function() {
        var i = this.nativeEvent;
        i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = nn);
      },
      persist: function() {
      },
      isPersistent: nn
    }), e;
  }
  var ke = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, cl = De(ke), sa = nt({}, ke, { view: 0, detail: 0 }), fr = De(sa), hr, eo, ua, no = nt({}, sa, {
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
    getModifierState: vr,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== ua && (ua && t.type === "mousemove" ? (hr = t.screenX - ua.screenX, eo = t.screenY - ua.screenY) : eo = hr = 0, ua = t), hr);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : eo;
    }
  }), js = De(no), dr = nt({}, no, { dataTransfer: 0 }), Ec = De(dr), Us = nt({}, sa, { relatedTarget: 0 }), io = De(Us), ao = nt({}, ke, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ci = De(ao), Ac = nt({}, ke, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), fl = De(Ac), dn = nt({}, ke, { data: 0 }), mr = De(dn), Zs = {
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
  }, Oc = {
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
  }, pr = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function gr(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = pr[t]) ? !!e[t] : !1;
  }
  function vr() {
    return gr;
  }
  var Mc = nt({}, sa, {
    key: function(t) {
      if (t.key) {
        var e = Zs[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = to(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Oc[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: vr,
    charCode: function(t) {
      return t.type === "keypress" ? to(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? to(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Hs = De(Mc), Cc = nt({}, no, {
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
  }), mn = De(Cc), ca = nt({}, ke, { submitter: 0 }), Nc = De(ca), Fn = nt({}, sa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: vr
  }), Lc = De(Fn), fa = nt({}, ke, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Dc = De(fa), hl = nt({}, no, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ks = De(hl), lo = nt({}, ke, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Rc = De(lo), ci = [9, 13, 27, 32], ha = Kn && "CompositionEvent" in window, dl = null;
  Kn && "documentMode" in document && (dl = document.documentMode);
  var _r = Kn && "TextEvent" in window && !dl, Ps = Kn && (!ha || dl && 8 < dl && 11 >= dl), Bn = " ", qs = !1;
  function Ni(t, e) {
    switch (t) {
      case "keyup":
        return ci.indexOf(e.keyCode) !== -1;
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
  function Ys(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Qe = !1;
  function oo(t, e) {
    switch (t) {
      case "compositionend":
        return Ys(e);
      case "keypress":
        return e.which !== 32 ? null : (qs = !0, Bn);
      case "textInput":
        return t = e.data, t === Bn && qs ? null : t;
      default:
        return null;
    }
  }
  function Gs(t, e) {
    if (Qe)
      return t === "compositionend" || !ha && Ni(t, e) ? (t = $l(), Wl = cr = Jn = null, Qe = !1, t) : null;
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
        return Ps && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var yr = {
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
  function ml(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!yr[t.type] : e === "textarea";
  }
  function ro(t, e, i, a) {
    Mi ? Ot ? Ot.push(a) : Ot = [a] : Mi = a, e = Xu(e, "onChange"), 0 < e.length && (i = new cl(
      "onChange",
      "change",
      null,
      i,
      a
    ), t.push({ event: i, listeners: e }));
  }
  var fi = null, jn = null;
  function so(t) {
    Jp(t, 0);
  }
  function da(t) {
    var e = St(t);
    if (Ql(e)) return t;
  }
  function br(t, e) {
    if (t === "change") return e;
  }
  var Vs = !1;
  if (Kn) {
    var ma;
    if (Kn) {
      var xr = "oninput" in document;
      if (!xr) {
        var Sr = document.createElement("div");
        Sr.setAttribute("oninput", "return;"), xr = typeof Sr.oninput == "function";
      }
      ma = xr;
    } else ma = !1;
    Vs = ma && (!document.documentMode || 9 < document.documentMode);
  }
  function Xs() {
    fi && (fi.detachEvent("onpropertychange", Tr), jn = fi = null);
  }
  function Tr(t) {
    if (t.propertyName === "value" && da(jn)) {
      var e = [];
      ro(
        e,
        jn,
        t,
        ur(t)
      ), oa(so, e);
    }
  }
  function Bc(t, e, i) {
    t === "focusin" ? (Xs(), fi = e, jn = i, fi.attachEvent("onpropertychange", Tr)) : t === "focusout" && Xs();
  }
  function Un(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return da(jn);
  }
  function uo(t, e) {
    if (t === "click") return da(e);
  }
  function jc(t, e) {
    if (t === "input" || t === "change")
      return da(e);
  }
  function co(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var an = typeof Object.is == "function" ? Object.is : co;
  function pa(t, e) {
    if (an(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var i = Object.keys(t), a = Object.keys(e);
    if (i.length !== a.length) return !1;
    for (a = 0; a < i.length; a++) {
      var o = i[a];
      if (!Fa.call(e, o) || !an(t[o], e[o]))
        return !1;
    }
    return !0;
  }
  function wr(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function ga(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Qs(t, e) {
    var i = ga(t);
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
      i = ga(i);
    }
  }
  function Li(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Li(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function zr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = wr(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var i = typeof e.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) t = e.contentWindow;
      else break;
      e = wr(t.document);
    }
    return e;
  }
  function fo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Uc = Kn && "documentMode" in document && 11 >= document.documentMode, Ie = null, ho = null, va = null, Di = !1;
  function Is(t, e, i) {
    var a = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    Di || Ie == null || Ie !== wr(a) || (a = Ie, "selectionStart" in a && fo(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), va && pa(va, a) || (va = a, a = Xu(ho, "onSelect"), 0 < a.length && (e = new cl(
      "onSelect",
      "select",
      null,
      e,
      i
    ), t.push({ event: e, listeners: a }), e.target = Ie)));
  }
  function Zn(t, e) {
    var i = {};
    return i[t.toLowerCase()] = e.toLowerCase(), i["Webkit" + t] = "webkit" + e, i["Moz" + t] = "moz" + e, i;
  }
  var Hn = {
    animationend: Zn("Animation", "AnimationEnd"),
    animationiteration: Zn("Animation", "AnimationIteration"),
    animationstart: Zn("Animation", "AnimationStart"),
    transitionrun: Zn("Transition", "TransitionRun"),
    transitionstart: Zn("Transition", "TransitionStart"),
    transitioncancel: Zn("Transition", "TransitionCancel"),
    transitionend: Zn("Transition", "TransitionEnd")
  }, mo = {}, Er = {};
  Kn && (Er = document.createElement("div").style, "AnimationEvent" in window || (delete Hn.animationend.animation, delete Hn.animationiteration.animation, delete Hn.animationstart.animation), "TransitionEvent" in window || delete Hn.transitionend.transition);
  function Ri(t) {
    if (mo[t]) return mo[t];
    if (!Hn[t]) return t;
    var e = Hn[t], i;
    for (i in e)
      if (e.hasOwnProperty(i) && i in Er)
        return mo[t] = e[i];
    return t;
  }
  var Ar = Ri("animationend"), Or = Ri("animationiteration"), Mr = Ri("animationstart"), Ks = Ri("transitionrun"), Js = Ri("transitionstart"), Zc = Ri("transitioncancel"), Cr = Ri("transitionend"), Nr = /* @__PURE__ */ new Map(), Lr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Lr.push("scrollEnd");
  function n(t, e) {
    Nr.set(t, e), Rn(e, [t]);
  }
  var l = 0;
  function s(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = ni.identifierPrefix;
    var i = l++;
    return t = "_" + t + "t_" + i.toString(32) + "_", e.autoName = t;
  }
  function c(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, i = No;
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
  }, b = [], N = 0, U = 0;
  function Q() {
    for (var t = N, e = U = N = 0; e < t; ) {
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
      r !== 0 && Re(i, o, r);
    }
  }
  function lt(t, e, i, a) {
    b[N++] = t, b[N++] = e, b[N++] = i, b[N++] = a, U |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function vt(t, e, i, a) {
    return lt(t, e, i, a), fe(t);
  }
  function Tt(t, e) {
    return lt(t, null, null, e), fe(t);
  }
  function Re(t, e, i) {
    t.lanes |= i;
    var a = t.alternate;
    a !== null && (a.lanes |= i);
    for (var o = !1, r = t.return; r !== null; )
      r.childLanes |= i, a = r.alternate, a !== null && (a.childLanes |= i), r.tag === 22 && (t = r.stateNode, t === null || t._visibility & 1 || (o = !0)), t = r, r = r.return;
    return t.tag === 3 ? (r = t.stateNode, o && e !== null && (o = 31 - $e(i), t = r.hiddenUpdates, a = t[o], a === null ? t[o] = [e] : a.push(e), e.lane = i | 536870912), r) : null;
  }
  function fe(t) {
    if (50 < ts)
      throw ts = 0, Hu = null, Error(p(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ce = {};
  function Ke(t, e, i, a) {
    this.tag = t, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xe(t, e, i, a) {
    return new Ke(t, e, i, a);
  }
  function Dr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Wn(t, e) {
    var i = t.alternate;
    return i === null ? (i = xe(
      t.tag,
      e,
      t.key,
      t.mode
    ), i.elementType = t.elementType, i.type = t.type, i.stateNode = t.stateNode, i.alternate = t, t.alternate = i) : (i.pendingProps = e, i.type = t.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = t.flags & 1206910976, i.childLanes = t.childLanes, i.lanes = t.lanes, i.child = t.child, i.memoizedProps = t.memoizedProps, i.memoizedState = t.memoizedState, i.updateQueue = t.updateQueue, e = t.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, i.sibling = t.sibling, i.index = t.index, i.ref = t.ref, i.refCleanup = t.refCleanup, i;
  }
  function Fs(t, e) {
    t.flags &= 1206910978;
    var i = t.alternate;
    return i === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = i.childLanes, t.lanes = i.lanes, t.child = i.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = i.memoizedProps, t.memoizedState = i.memoizedState, t.updateQueue = i.updateQueue, t.type = i.type, e = i.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function pl(t, e, i, a, o, r) {
    var f = 0;
    if (a = t, typeof a == "function") Dr(a) && (f = 1);
    else if (typeof a == "string")
      f = iy(
        t,
        i,
        Cn.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case Ct:
          return t = xe(31, i, e, o), t.elementType = Ct, t.lanes = r, t;
        case jt:
          return Bi(i.children, o, r, e);
        case At:
          f = 8, o |= 24;
          break;
        case pe:
          return t = xe(12, i, e, o | 2), t.elementType = pe, t.lanes = r, t;
        case mt:
          return t = xe(13, i, e, o), t.elementType = mt, t.lanes = r, t;
        case I:
          return t = xe(19, i, e, o), t.elementType = I, t.lanes = r, t;
        case ne:
        case S:
          return t = o | 32, t = xe(30, i, e, t), t.elementType = S, t.lanes = r, t.stateNode = {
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
              case ce:
                f = 9;
                break t;
              case F:
                f = 11;
                break t;
              case Pt:
                f = 14;
                break t;
              case it:
                f = 16, a = null;
                break t;
            }
          f = 29, i = Error(
            p(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = xe(f, i, e, o), e.elementType = t, e.type = a, e.lanes = r, e;
  }
  function Bi(t, e, i, a) {
    return t = xe(7, t, a, e), t.lanes = i, t;
  }
  function po(t, e, i) {
    return t = xe(6, t, null, e), t.lanes = i, t;
  }
  function he(t) {
    var e = xe(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function _a(t, e, i) {
    return e = xe(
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
  var Ws = /* @__PURE__ */ new WeakMap();
  function pn(t, e) {
    if (typeof t == "object" && t !== null) {
      var i = Ws.get(t);
      return i !== void 0 ? i : (e = {
        value: t,
        source: e,
        stack: Wo(e)
      }, Ws.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Wo(e)
    };
  }
  var ya = [], hi = 0, gl = null, vl = 0, kn = [], Pn = 0, ba = null, di = 1, mi = "";
  function ji(t, e) {
    ya[hi++] = vl, ya[hi++] = gl, gl = t, vl = e;
  }
  function Nd(t, e, i) {
    kn[Pn++] = di, kn[Pn++] = mi, kn[Pn++] = ba, ba = t;
    var a = di;
    t = mi;
    var o = 32 - $e(a) - 1;
    a &= ~(1 << o), i += 1;
    var r = 32 - $e(e) + o;
    if (30 < r) {
      var f = o - o % 5;
      r = (a & (1 << f) - 1).toString(32), a >>= f, o -= f, di = 1 << 32 - $e(e) + o | i << o | a, mi = r + t;
    } else
      di = 1 << r | i << o | a, mi = t;
  }
  function $s(t) {
    t.return !== null && (ji(t, 1), Nd(t, 1, 0));
  }
  function Hc(t) {
    for (; t === gl; )
      gl = ya[--hi], ya[hi] = null, vl = ya[--hi], ya[hi] = null;
    for (; t === ba; )
      ba = kn[--Pn], kn[Pn] = null, mi = kn[--Pn], kn[Pn] = null, di = kn[--Pn], kn[Pn] = null;
  }
  function Ld(t, e) {
    kn[Pn++] = di, kn[Pn++] = mi, kn[Pn++] = ba, di = e.id, mi = e.overflow, ba = t;
  }
  var Be = null, ae = null, Nt = !1, xa = null, qn = !1, kc = Error(p(519));
  function Sa(t) {
    var e = Error(
      p(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Rr(pn(e, t)), kc;
  }
  function Dd(t) {
    var e = t.stateNode, i = t.type, a = t.memoizedProps;
    switch (e[Me] = t, e[Le] = a, i) {
      case "dialog":
        Bt("cancel", e), Bt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Bt("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < ns.length; i++)
          Bt(ns[i], e);
        break;
      case "source":
        Bt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Bt("error", e), Bt("load", e);
        break;
      case "details":
        Bt("toggle", e);
        break;
      case "input":
        Bt("invalid", e), Kt(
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
        Bt("invalid", e);
        break;
      case "textarea":
        Bt("invalid", e), Jl(e, a.value, a.defaultValue, a.children);
    }
    i = a.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || e.textContent === "" + i || a.suppressHydrationWarning === !0 || tg(e.textContent, i) ? (a.popover != null && (Bt("beforetoggle", e), Bt("toggle", e)), a.onScroll != null && Bt("scroll", e), a.onScrollEnd != null && Bt("scrollend", e), a.onClick != null && (e.onclick = Sn), e = !0) : e = !1, e || Sa(t, !0);
  }
  function tu(t) {
    for (Be = t.return; Be; )
      switch (Be.tag) {
        case 5:
        case 31:
        case 13:
          qn = !1;
          return;
        case 27:
        case 3:
          qn = !0;
          return;
        default:
          Be = Be.return;
      }
  }
  function go(t) {
    if (t !== Be) return !1;
    if (!Nt) return tu(t), Nt = !0, !1;
    var e = t.tag, i;
    if ((i = e !== 3 && e !== 27) && ((i = e === 5) && (i = t.type, i = !(i !== "form" && i !== "button") || vh(t.type, t.memoizedProps)), i = !i), i && ae && Sa(t), tu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(317));
      ae = yg(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(317));
      ae = yg(t);
    } else
      e === 27 ? (e = ae, Za(t.type) ? (t = Eh, Eh = null, ae = t) : ae = e) : ae = Be ? Gn(t.stateNode.nextSibling) : null;
    return !0;
  }
  function _l() {
    ae = Be = null, Nt = !1;
  }
  function Pc() {
    var t = xa;
    return t !== null && (_n === null ? _n = t : _n.push.apply(
      _n,
      t
    ), xa = null), t;
  }
  function Rr(t) {
    xa === null ? xa = [t] : xa.push(t);
  }
  var qc = xn(null), yl = null, Ui = null;
  function Ta(t, e, i) {
    Vt(qc, e._currentValue), e._currentValue = i;
  }
  function Zi(t) {
    t._currentValue = qc.current, be(qc);
  }
  function eu(t, e, i) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === i) break;
      t = t.return;
    }
  }
  function Yc(t, e, i, a) {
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
              r.lanes |= i, g = r.alternate, g !== null && (g.lanes |= i), eu(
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
        f.lanes |= i, r = f.alternate, r !== null && (r.lanes |= i), eu(f, i, t), f = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= i, f = o.alternate, f !== null && (f.lanes |= i), eu(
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
  function bl(t, e, i, a) {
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
          an(o.pendingProps.value, f.value) || (t !== null ? t.push(g) : t = [g]);
        }
      } else if (o === Ka.current) {
        if (f = o.alternate, f === null) throw Error(p(387));
        f.memoizedState.memoizedState !== o.memoizedState.memoizedState && (t !== null ? t.push(Po) : t = [Po]);
      }
      o = o.return;
    }
    return t !== null && Yc(
      e,
      t,
      i,
      a
    ), e.flags |= 262144, t !== null;
  }
  function nu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!an(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function xl(t) {
    yl = t, Ui = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Pe(t) {
    return Rd(yl, t);
  }
  function iu(t, e) {
    return yl === null && xl(t), Rd(t, e);
  }
  function Rd(t, e) {
    var i = e._currentValue;
    if (e = { context: e, memoizedValue: i, next: null }, Ui === null) {
      if (t === null) throw Error(p(308));
      Ui = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Ui = Ui.next = e;
    return i;
  }
  var C0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, N0 = u.unstable_scheduleCallback, L0 = u.unstable_NormalPriority, ze = {
    $$typeof: oe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Gc() {
    return {
      controller: new C0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Br(t) {
    t.refCount--, t.refCount === 0 && N0(L0, function() {
      t.controller.abort();
    });
  }
  function Bd(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var i = t.transitionTypes;
      for (i === null && (i = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        i.indexOf(a) === -1 && i.push(a);
      }
    }
  }
  var jr = null;
  function D0(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Ur = null, Vc = 0, Sl = 0, vo = null;
  function R0(t, e) {
    if (Ur === null) {
      var i = Ur = [];
      Vc = 0, Sl = sh(), vo = {
        status: "pending",
        value: void 0,
        then: function(a) {
          i.push(a);
        }
      };
    }
    return Vc++, e.then(jd, jd), e;
  }
  function jd() {
    if (--Vc === 0 && (jr = null, Ur !== null)) {
      vo !== null && (vo.status = "fulfilled");
      var t = Ur;
      Ur = null, Sl = 0, vo = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function B0(t, e) {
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
  var Ud = ut.S;
  ut.S = function(t, e) {
    if (Mp = We(), typeof e == "object" && e !== null && typeof e.then == "function" && R0(t, e), jr !== null)
      for (var i = Bo; i !== null; )
        Bd(i, jr), i = i.next;
    if (i = t.types, i !== null) {
      for (var a = Bo; a !== null; )
        Bd(a, i), a = a.next;
      if (Sl !== 0) {
        a = jr, a === null && (a = jr = []);
        for (var o = 0; o < i.length; o++) {
          var r = i[o];
          a.indexOf(r) === -1 && a.push(r);
        }
      }
    }
    Ud !== null && Ud(t, e);
  };
  var Tl = xn(null);
  function Xc() {
    var t = Tl.current;
    return t !== null ? t : ie.pooledCache;
  }
  function au(t, e) {
    e === null ? Vt(Tl, Tl.current) : Vt(Tl, e.pool);
  }
  function Zd() {
    var t = Xc();
    return t === null ? null : { parent: ze._currentValue, pool: t };
  }
  var _o = Error(p(460)), Qc = Error(p(474)), lu = Error(p(542)), ou = { then: function() {
  } };
  function Hd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function kd(t, e, i) {
    switch (i = t[i], i === void 0 ? t.push(e) : i !== e && (e.then(Sn, Sn), e = i), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, qd(t), t === void 0 && !("reason" in e) ? Error(p(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Sn, Sn);
        else {
          if (t = ie, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, qd(t), t;
        }
        throw zl = e, _o;
    }
  }
  function wl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? (zl = i, _o) : i;
    }
  }
  var zl = null;
  function Pd() {
    if (zl === null) throw Error(p(459));
    var t = zl;
    return zl = null, t;
  }
  function qd(t) {
    if (t === _o || t === lu)
      throw Error(p(483));
  }
  var yo = null, Zr = 0;
  function ru(t) {
    var e = Zr;
    return Zr += 1, yo === null && (yo = []), kd(yo, t, e);
  }
  function wa(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function su(t, e) {
    throw e.$$typeof === pt ? Error(p(525)) : (t = Object.prototype.toString.call(e), Error(
      p(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Yd(t) {
    function e(M, w) {
      if (t) {
        var D = M.deletions;
        D === null ? (M.deletions = [w], M.flags |= 16) : D.push(w);
      }
    }
    function i(M, w) {
      if (!t) return null;
      for (; w !== null; )
        e(M, w), w = w.sibling;
      return null;
    }
    function a(M) {
      for (var w = /* @__PURE__ */ new Map(); M !== null; )
        M.key === null ? w.set(M.index, M) : w.set(M.key, M), M = M.sibling;
      return w;
    }
    function o(M, w) {
      return M = Wn(M, w), M.index = 0, M.sibling = null, M;
    }
    function r(M, w, D) {
      return M.index = D, t ? (D = M.alternate, D !== null ? (D = D.index, D < w ? (M.flags |= 2, w) : D) : (M.flags |= 134217730, w)) : (M.flags |= 1048576, w);
    }
    function f(M) {
      return t && M.alternate === null && (M.flags |= 134217730), M;
    }
    function g(M, w, D, G) {
      return w === null || w.tag !== 6 ? (w = po(D, M.mode, G), w.return = M, w) : (w = o(w, D), w.return = M, w);
    }
    function y(M, w, D, G) {
      var ot = D.type;
      return ot === jt ? (M = B(
        M,
        w,
        D.props.children,
        G,
        D.key
      ), wa(M, D), M) : w !== null && (w.elementType === ot || typeof ot == "object" && ot !== null && ot.$$typeof === it && wl(ot) === w.type) ? (w = o(w, D.props), wa(w, D), w.return = M, w) : (w = pl(
        D.type,
        D.key,
        D.props,
        null,
        M.mode,
        G
      ), wa(w, D), w.return = M, w);
    }
    function C(M, w, D, G) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== D.containerInfo || w.stateNode.implementation !== D.implementation ? (w = _a(D, M.mode, G), w.return = M, w) : (w = o(w, D.children || []), w.return = M, w);
    }
    function B(M, w, D, G, ot) {
      return w === null || w.tag !== 7 ? (w = Bi(
        D,
        M.mode,
        G,
        ot
      ), w.return = M, w) : (w = o(w, D), w.return = M, w);
    }
    function X(M, w, D) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return w = po(
          "" + w,
          M.mode,
          D
        ), w.return = M, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case $t:
            return D = pl(
              w.type,
              w.key,
              w.props,
              null,
              M.mode,
              D
            ), wa(D, w), D.return = M, D;
          case me:
            return w = _a(
              w,
              M.mode,
              D
            ), w.return = M, w;
          case it:
            return w = wl(w), X(M, w, D);
        }
        if (Dt(w) || W(w))
          return w = Bi(
            w,
            M.mode,
            D,
            null
          ), w.return = M, w;
        if (typeof w.then == "function")
          return X(M, ru(w), D);
        if (w.$$typeof === oe)
          return X(
            M,
            iu(M, w),
            D
          );
        su(M, w);
      }
      return null;
    }
    function O(M, w, D, G) {
      var ot = w !== null ? w.key : null;
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return ot !== null ? null : g(M, w, "" + D, G);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case $t:
            return D.key === ot ? y(M, w, D, G) : null;
          case me:
            return D.key === ot ? C(M, w, D, G) : null;
          case it:
            return D = wl(D), O(M, w, D, G);
        }
        if (Dt(D) || W(D))
          return ot !== null ? null : B(M, w, D, G, null);
        if (typeof D.then == "function")
          return O(
            M,
            w,
            ru(D),
            G
          );
        if (D.$$typeof === oe)
          return O(
            M,
            w,
            iu(M, D),
            G
          );
        su(M, D);
      }
      return null;
    }
    function R(M, w, D, G, ot) {
      if (typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint")
        return M = M.get(D) || null, g(w, M, "" + G, ot);
      if (typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case $t:
            return M = M.get(
              G.key === null ? D : G.key
            ) || null, y(w, M, G, ot);
          case me:
            return M = M.get(
              G.key === null ? D : G.key
            ) || null, C(w, M, G, ot);
          case it:
            return G = wl(G), R(
              M,
              w,
              D,
              G,
              ot
            );
        }
        if (Dt(G) || W(G))
          return M = M.get(D) || null, B(w, M, G, ot, null);
        if (typeof G.then == "function")
          return R(
            M,
            w,
            D,
            ru(G),
            ot
          );
        if (G.$$typeof === oe)
          return R(
            M,
            w,
            D,
            iu(w, G),
            ot
          );
        su(w, G);
      }
      return null;
    }
    function et(M, w, D, G) {
      for (var ot = null, Ht = null, dt = w, yt = w = 0, Oe = null; dt !== null && yt < D.length; yt++) {
        dt.index > yt ? (Oe = dt, dt = null) : Oe = dt.sibling;
        var qt = O(
          M,
          dt,
          D[yt],
          G
        );
        if (qt === null) {
          dt === null && (dt = Oe);
          break;
        }
        t && dt && qt.alternate === null && e(M, dt), w = r(qt, w, yt), Ht === null ? ot = qt : Ht.sibling = qt, Ht = qt, dt = Oe;
      }
      if (yt === D.length)
        return i(M, dt), Nt && ji(M, yt), ot;
      if (dt === null) {
        for (; yt < D.length; yt++)
          dt = X(M, D[yt], G), dt !== null && (w = r(
            dt,
            w,
            yt
          ), Ht === null ? ot = dt : Ht.sibling = dt, Ht = dt);
        return Nt && ji(M, yt), ot;
      }
      for (dt = a(dt); yt < D.length; yt++)
        Oe = R(
          dt,
          M,
          yt,
          D[yt],
          G
        ), Oe !== null && (t && (qt = Oe.alternate, qt !== null && dt.delete(qt.key === null ? yt : qt.key)), w = r(
          Oe,
          w,
          yt
        ), Ht === null ? ot = Oe : Ht.sibling = Oe, Ht = Oe);
      return t && dt.forEach(function(Ya) {
        return e(M, Ya);
      }), Nt && ji(M, yt), ot;
    }
    function rt(M, w, D, G) {
      if (D == null) throw Error(p(151));
      for (var ot = null, Ht = null, dt = w, yt = w = 0, Oe = null, qt = D.next(); dt !== null && !qt.done; yt++, qt = D.next()) {
        dt.index > yt ? (Oe = dt, dt = null) : Oe = dt.sibling;
        var Ya = O(M, dt, qt.value, G);
        if (Ya === null) {
          dt === null && (dt = Oe);
          break;
        }
        t && dt && Ya.alternate === null && e(M, dt), w = r(Ya, w, yt), Ht === null ? ot = Ya : Ht.sibling = Ya, Ht = Ya, dt = Oe;
      }
      if (qt.done)
        return i(M, dt), Nt && ji(M, yt), ot;
      if (dt === null) {
        for (; !qt.done; yt++, qt = D.next())
          qt = X(M, qt.value, G), qt !== null && (w = r(qt, w, yt), Ht === null ? ot = qt : Ht.sibling = qt, Ht = qt);
        return Nt && ji(M, yt), ot;
      }
      for (dt = a(dt); !qt.done; yt++, qt = D.next())
        qt = R(dt, M, yt, qt.value, G), qt !== null && (t && (Oe = qt.alternate, Oe !== null && dt.delete(
          Oe.key === null ? yt : Oe.key
        )), w = r(qt, w, yt), Ht === null ? ot = qt : Ht.sibling = qt, Ht = qt);
      return t && dt.forEach(function(py) {
        return e(M, py);
      }), Nt && ji(M, yt), ot;
    }
    function Et(M, w, D, G) {
      if (typeof D == "object" && D !== null && D.type === jt && D.key === null && D.props.ref === void 0 && (D = D.props.children), typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case $t:
            t: {
              for (var ot = D.key; w !== null; ) {
                if (w.key === ot) {
                  if (ot = D.type, ot === jt) {
                    if (w.tag === 7) {
                      i(
                        M,
                        w.sibling
                      ), G = o(
                        w,
                        D.props.children
                      ), wa(G, D), G.return = M, M = G;
                      break t;
                    }
                  } else if (w.elementType === ot || typeof ot == "object" && ot !== null && ot.$$typeof === it && wl(ot) === w.type) {
                    i(
                      M,
                      w.sibling
                    ), G = o(w, D.props), wa(G, D), G.return = M, M = G;
                    break t;
                  }
                  i(M, w);
                  break;
                } else e(M, w);
                w = w.sibling;
              }
              D.type === jt ? (G = Bi(
                D.props.children,
                M.mode,
                G,
                D.key
              ), wa(G, D), G.return = M, M = G) : (G = pl(
                D.type,
                D.key,
                D.props,
                null,
                M.mode,
                G
              ), wa(G, D), G.return = M, M = G);
            }
            return f(M);
          case me:
            t: {
              for (ot = D.key; w !== null; ) {
                if (w.key === ot)
                  if (w.tag === 4 && w.stateNode.containerInfo === D.containerInfo && w.stateNode.implementation === D.implementation) {
                    i(
                      M,
                      w.sibling
                    ), G = o(w, D.children || []), G.return = M, M = G;
                    break t;
                  } else {
                    i(M, w);
                    break;
                  }
                else e(M, w);
                w = w.sibling;
              }
              G = _a(D, M.mode, G), G.return = M, M = G;
            }
            return f(M);
          case it:
            return D = wl(D), Et(
              M,
              w,
              D,
              G
            );
        }
        if (Dt(D))
          return et(
            M,
            w,
            D,
            G
          );
        if (W(D)) {
          if (ot = W(D), typeof ot != "function") throw Error(p(150));
          return D = ot.call(D), rt(
            M,
            w,
            D,
            G
          );
        }
        if (typeof D.then == "function")
          return Et(
            M,
            w,
            ru(D),
            G
          );
        if (D.$$typeof === oe)
          return Et(
            M,
            w,
            iu(M, D),
            G
          );
        su(M, D);
      }
      return typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint" ? (D = "" + D, w !== null && w.tag === 6 ? (i(M, w.sibling), G = o(w, D), G.return = M, M = G) : (i(M, w), G = po(D, M.mode, G), G.return = M, M = G), f(M)) : i(M, w);
    }
    return function(M, w, D, G) {
      try {
        Zr = 0;
        var ot = Et(
          M,
          w,
          D,
          G
        );
        return yo = null, ot;
      } catch (dt) {
        if (dt === _o || dt === lu) throw dt;
        var Ht = xe(29, dt, null, M.mode);
        return Ht.lanes = G, Ht.return = M, Ht;
      } finally {
      }
    };
  }
  var El = Yd(!0), Gd = Yd(!1), za = !1;
  function Ic(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Kc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Ea(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Aa(t, e, i) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Xt & 2) !== 0) {
      var o = a.pending;
      return o === null ? e.next = e : (e.next = o.next, o.next = e), a.pending = e, e = fe(t), Re(t, null, i), e;
    }
    return lt(t, a, e, i), fe(t);
  }
  function Hr(t, e, i) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (i & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, i |= a, e.lanes = i, lr(t, i);
    }
  }
  function Jc(t, e) {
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
  var Fc = !1;
  function kr() {
    if (Fc) {
      var t = vo;
      if (t !== null) throw t;
    }
  }
  function Pr(t, e, i, a) {
    Fc = !1;
    var o = t.updateQueue;
    za = !1;
    var r = o.firstBaseUpdate, f = o.lastBaseUpdate, g = o.shared.pending;
    if (g !== null) {
      o.shared.pending = null;
      var y = g, C = y.next;
      y.next = null, f === null ? r = C : f.next = C, f = y;
      var B = t.alternate;
      B !== null && (B = B.updateQueue, g = B.lastBaseUpdate, g !== f && (g === null ? B.firstBaseUpdate = C : g.next = C, B.lastBaseUpdate = y));
    }
    if (r !== null) {
      var X = o.baseState;
      f = 0, B = C = y = null, g = r;
      do {
        var O = g.lane & -536870913, R = O !== g.lane;
        if (R ? (Zt & O) === O : (a & O) === O) {
          O !== 0 && O === Sl && (Fc = !0), B !== null && (B = B.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          t: {
            var et = t, rt = g;
            O = e;
            var Et = i;
            switch (rt.tag) {
              case 1:
                if (et = rt.payload, typeof et == "function") {
                  X = et.call(Et, X, O);
                  break t;
                }
                X = et;
                break t;
              case 3:
                et.flags = et.flags & -65537 | 128;
              case 0:
                if (et = rt.payload, O = typeof et == "function" ? et.call(Et, X, O) : et, O == null) break t;
                X = nt({}, X, O);
                break t;
              case 2:
                za = !0;
            }
          }
          O = g.callback, O !== null && (t.flags |= 64, R && (t.flags |= 8192), R = o.callbacks, R === null ? o.callbacks = [O] : R.push(O));
        } else
          R = {
            lane: O,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          }, B === null ? (C = B = R, y = X) : B = B.next = R, f |= O;
        if (g = g.next, g === null) {
          if (g = o.shared.pending, g === null)
            break;
          R = g, g = R.next, R.next = null, o.lastBaseUpdate = R, o.shared.pending = null;
        }
      } while (!0);
      B === null && (y = X), o.baseState = y, o.firstBaseUpdate = C, o.lastBaseUpdate = B, r === null && (o.shared.lanes = 0), Ra |= f, t.lanes = f, t.memoizedState = X;
    }
  }
  function Vd(t, e) {
    if (typeof t != "function")
      throw Error(p(191, t));
    t.call(e);
  }
  function Xd(t, e) {
    var i = t.callbacks;
    if (i !== null)
      for (t.callbacks = null, t = 0; t < i.length; t++)
        Vd(i[t], e);
  }
  var Oa = xn(null), uu = xn(0);
  function Qd(t, e) {
    t = Yi, Vt(uu, t), Vt(Oa, e), Yi = t | e.baseLanes;
  }
  function Wc() {
    Vt(uu, Yi), Vt(Oa, Oa.current);
  }
  function $c() {
    Yi = uu.current, be(Oa), be(uu);
  }
  var qe = xn(null), Je = null;
  function Ma(t) {
    var e = t.alternate;
    Vt(Ye, Ye.current & 1), Vt(qe, t), Je === null && (e === null || Oa.current !== null || e.memoizedState !== null) && (Je = t);
  }
  function tf(t) {
    Vt(Ye, Ye.current), Vt(qe, t), Je === null && (Je = t);
  }
  function Id(t) {
    t.tag === 22 ? (Vt(Ye, Ye.current), Vt(qe, t), Je === null && (Je = t)) : Ca();
  }
  function Ca() {
    Vt(Ye, Ye.current), Vt(qe, qe.current);
  }
  function Tn(t) {
    be(qe), Je === t && (Je = null), be(Ye);
  }
  var Ye = xn(0);
  function qr(t, e) {
    Vt(qe, qe.current), Vt(Ye, e);
  }
  function ef(t) {
    be(Ye), be(qe), Je === t && (Je = null);
  }
  function cu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var i = e.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || wh(i) || zh(i)))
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
  var Hi = 0, zt = null, ee = null, Ee = null, fu = !1, bo = !1, Al = !1, hu = 0, Yr = 0, xo = null, j0 = 0;
  function _e() {
    throw Error(p(321));
  }
  function nf(t, e) {
    if (e === null) return !1;
    for (var i = 0; i < e.length && i < t.length; i++)
      if (!an(t[i], e[i])) return !1;
    return !0;
  }
  function af(t, e, i, a, o, r) {
    return Hi = r, zt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, ut.H = t === null || t.memoizedState === null ? Nm : Lm, Al = !1, r = i(a, o), Al = !1, bo && (r = Jd(
      e,
      i,
      a,
      o
    )), Kd(t), r;
  }
  function Kd(t) {
    ut.H = yu;
    var e = ee !== null && ee.next !== null;
    if (Hi = 0, Ee = ee = zt = null, fu = !1, Yr = 0, xo = null, e) throw Error(p(300));
    t === null || Ae || (t = t.dependencies, t !== null && nu(t) && (Ae = !0));
  }
  function Jd(t, e, i, a) {
    zt = t;
    var o = 0;
    do {
      if (bo && (xo = null), Yr = 0, bo = !1, 25 <= o) throw Error(p(301));
      if (o += 1, Ee = ee = null, t.updateQueue != null) {
        var r = t.updateQueue;
        r.lastEffect = null, r.events = null, r.stores = null, r.memoCache != null && (r.memoCache.index = 0);
      }
      ut.H = G0, r = e(i, a);
    } while (bo);
    return r;
  }
  function U0() {
    var t = ut.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Gr(e) : e, t = t.useState()[0], (ee !== null ? ee.memoizedState : null) !== t && (zt.flags |= 1024), e;
  }
  function lf() {
    var t = hu !== 0;
    return hu = 0, t;
  }
  function of(t, e, i) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~i;
  }
  function rf(t) {
    if (fu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      fu = !1;
    }
    Hi = 0, Ee = ee = zt = null, bo = !1, Yr = hu = 0, xo = null;
  }
  function ln() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ee === null ? zt.memoizedState = Ee = t : Ee = Ee.next = t, Ee;
  }
  function Se() {
    if (ee === null) {
      var t = zt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ee.next;
    var e = Ee === null ? zt.memoizedState : Ee.next;
    if (e !== null)
      Ee = e, ee = t;
    else {
      if (t === null)
        throw zt.alternate === null ? Error(p(467)) : Error(p(310));
      ee = t, t = {
        memoizedState: ee.memoizedState,
        baseState: ee.baseState,
        baseQueue: ee.baseQueue,
        queue: ee.queue,
        next: null
      }, Ee === null ? zt.memoizedState = Ee = t : Ee = Ee.next = t;
    }
    return Ee;
  }
  function du() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Gr(t) {
    var e = Yr;
    return Yr += 1, xo === null && (xo = []), t = kd(xo, t, e), e = zt, (Ee === null ? e.memoizedState : Ee.next) === null && (e = e.alternate, ut.H = e === null || e.memoizedState === null ? Nm : Lm), t;
  }
  function mu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Gr(t);
      if (t.$$typeof === z) return;
      if (t.$$typeof === oe) return Pe(t);
    }
    throw Error(p(438, String(t)));
  }
  function sf(t) {
    var e = null, i = zt.updateQueue;
    if (i !== null && (e = i.memoCache), e == null) {
      var a = zt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(o) {
          return o.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), i === null && (i = du(), zt.updateQueue = i), i.memoCache = e, i = e.data[e.index], i === void 0)
      for (i = e.data[e.index] = Array(t), a = 0; a < t; a++)
        i[a] = se;
    return e.index++, i;
  }
  function ki(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function pu(t) {
    var e = Se();
    return uf(e, ee, t);
  }
  function uf(t, e, i) {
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
      var g = f = null, y = null, C = e, B = !1;
      do {
        var X = C.lane & -536870913;
        if (X !== C.lane ? (Zt & X) === X : (Hi & X) === X) {
          var O = C.revertLane;
          if (O === 0)
            y !== null && (y = y.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: C.action,
              hasEagerState: C.hasEagerState,
              eagerState: C.eagerState,
              next: null
            }), X === Sl && (B = !0);
          else if ((Hi & O) === O) {
            C = C.next, O === Sl && (B = !0);
            continue;
          } else
            X = {
              lane: 0,
              revertLane: C.revertLane,
              gesture: null,
              action: C.action,
              hasEagerState: C.hasEagerState,
              eagerState: C.eagerState,
              next: null
            }, y === null ? (g = y = X, f = r) : y = y.next = X, zt.lanes |= O, Ra |= O;
          X = C.action, Al && i(r, X), r = C.hasEagerState ? C.eagerState : i(r, X);
        } else
          O = {
            lane: X,
            revertLane: C.revertLane,
            gesture: C.gesture,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null
          }, y === null ? (g = y = O, f = r) : y = y.next = O, zt.lanes |= X, Ra |= X;
        C = C.next;
      } while (C !== null && C !== e);
      if (y === null ? f = r : y.next = g, !an(r, t.memoizedState) && (Ae = !0, B && (i = vo, i !== null)))
        throw i;
      t.memoizedState = r, t.baseState = f, t.baseQueue = y, a.lastRenderedState = r;
    }
    return o === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function cf(t) {
    var e = Se(), i = e.queue;
    if (i === null) throw Error(p(311));
    i.lastRenderedReducer = t;
    var a = i.dispatch, o = i.pending, r = e.memoizedState;
    if (o !== null) {
      i.pending = null;
      var f = o = o.next;
      do
        r = t(r, f.action), f = f.next;
      while (f !== o);
      an(r, e.memoizedState) || (Ae = !0), e.memoizedState = r, e.baseQueue === null && (e.baseState = r), i.lastRenderedState = r;
    }
    return [r, a];
  }
  function Fd(t, e, i) {
    var a = zt, o = Se(), r = Nt;
    if (r) {
      if (i === void 0) throw Error(p(407));
      i = i();
    } else i = e();
    var f = !an(
      (ee || o).memoizedState,
      i
    );
    if (f && (o.memoizedState = i, Ae = !0), o = o.queue, df(tm.bind(null, a, o, t), [
      t
    ]), t = o.getSnapshot !== e || f || Ee !== null && (Ee.memoizedState.tag & 1) !== 0, So(
      t ? 9 : 8,
      { destroy: void 0 },
      $d.bind(null, a, o, i, e),
      null
    ), t) {
      if (a.flags |= 2048, ie === null) throw Error(p(349));
      r || (Hi & 127) !== 0 || Wd(a, e, i);
    }
    return i;
  }
  function Wd(t, e, i) {
    t.flags |= 16384, t = { getSnapshot: e, value: i }, e = zt.updateQueue, e === null ? (e = du(), zt.updateQueue = e, e.stores = [t]) : (i = e.stores, i === null ? e.stores = [t] : i.push(t));
  }
  function $d(t, e, i, a) {
    e.value = i, e.getSnapshot = a, em(e) && nm(t);
  }
  function tm(t, e, i) {
    return i(function() {
      em(e) && nm(t);
    });
  }
  function em(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var i = e();
      return !an(t, i);
    } catch {
      return !0;
    }
  }
  function nm(t) {
    var e = Tt(t, 2);
    e !== null && yn(e, t, 2);
  }
  function ff(t) {
    var e = ln();
    if (typeof t == "function") {
      var i = t;
      if (t = i(), Al) {
        li(!0);
        try {
          i();
        } finally {
          li(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ki,
      lastRenderedState: t
    }, e;
  }
  function im(t, e, i, a) {
    return t.baseState = i, uf(
      t,
      ee,
      typeof a == "function" ? a : ki
    );
  }
  function Z0(t, e, i, a, o) {
    if (_u(t)) throw Error(p(485));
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
      ut.T !== null ? i(!0) : r.isTransition = !1, a(r), i = e.pending, i === null ? (r.next = e.pending = r, am(e, r)) : (r.next = i.next, e.pending = i.next = r);
    }
  }
  function am(t, e) {
    var i = e.action, a = e.payload, o = t.state;
    if (e.isTransition) {
      var r = ut.T, f = {};
      f.types = r !== null ? r.types : null, ut.T = f;
      try {
        var g = i(o, a), y = ut.S;
        y !== null && y(f, g), lm(t, e, g);
      } catch (C) {
        hf(t, e, C);
      } finally {
        r !== null && f.types !== null && (r.types = f.types), ut.T = r;
      }
    } else
      try {
        r = i(o, a), lm(t, e, r);
      } catch (C) {
        hf(t, e, C);
      }
  }
  function lm(t, e, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(a) {
        om(t, e, a);
      },
      function(a) {
        return hf(t, e, a);
      }
    ) : om(t, e, i);
  }
  function om(t, e, i) {
    e.status = "fulfilled", e.value = i, rm(e), t.state = i, e = t.pending, e !== null && (i = e.next, i === e ? t.pending = null : (i = i.next, e.next = i, am(t, i)));
  }
  function hf(t, e, i) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = i, rm(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function rm(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function sm(t, e) {
    return e;
  }
  function um(t, e) {
    if (Nt) {
      var i = ie.formState;
      if (i !== null) {
        t: {
          var a = zt;
          if (Nt) {
            if (ae) {
              e: {
                for (var o = ae, r = qn; o.nodeType !== 8; ) {
                  if (!r) {
                    o = null;
                    break e;
                  }
                  if (o = Gn(
                    o.nextSibling
                  ), o === null) {
                    o = null;
                    break e;
                  }
                }
                r = o.data, o = r === "F!" || r === "F" ? o : null;
              }
              if (o) {
                ae = Gn(
                  o.nextSibling
                ), a = o.data === "F!";
                break t;
              }
            }
            Sa(a);
          }
          a = !1;
        }
        a && (e = i[0]);
      }
    }
    return i = ln(), i.memoizedState = i.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: sm,
      lastRenderedState: e
    }, i.queue = a, i = Om.bind(
      null,
      zt,
      a
    ), a.dispatch = i, a = ff(!1), r = _f.bind(
      null,
      zt,
      !1,
      a.queue
    ), a = ln(), o = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = o, i = Z0.bind(
      null,
      zt,
      o,
      r,
      i
    ), o.dispatch = i, a.memoizedState = t, [e, i, !1];
  }
  function cm(t) {
    var e = Se();
    return fm(e, ee, t);
  }
  function fm(t, e, i) {
    if (e = uf(
      t,
      e,
      sm
    )[0], t = pu(ki)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Gr(e);
      } catch (f) {
        throw f === _o ? lu : f;
      }
    else a = e;
    e = Se();
    var o = e.queue, r = o.dispatch;
    return i !== e.memoizedState && (zt.flags |= 2048, So(
      9,
      { destroy: void 0 },
      H0.bind(null, o, i),
      null
    )), [a, r, t];
  }
  function H0(t, e) {
    t.action = e;
  }
  function hm(t) {
    var e = Se(), i = ee;
    if (i !== null)
      return fm(e, i, t);
    Se(), e = e.memoizedState, i = Se();
    var a = i.queue.dispatch;
    return i.memoizedState = t, [e, a, !1];
  }
  function So(t, e, i, a) {
    return t = { tag: t, create: i, deps: a, inst: e, next: null }, e = zt.updateQueue, e === null && (e = du(), zt.updateQueue = e), i = e.lastEffect, i === null ? e.lastEffect = t.next = t : (a = i.next, i.next = t, t.next = a, e.lastEffect = t), t;
  }
  function dm() {
    return Se().memoizedState;
  }
  function gu(t, e, i, a) {
    var o = ln();
    zt.flags |= t, o.memoizedState = So(
      1 | e,
      { destroy: void 0 },
      i,
      a === void 0 ? null : a
    );
  }
  function vu(t, e, i, a) {
    var o = Se();
    a = a === void 0 ? null : a;
    var r = o.memoizedState.inst;
    ee !== null && a !== null && nf(a, ee.memoizedState.deps) ? o.memoizedState = So(e, r, i, a) : (zt.flags |= t, o.memoizedState = So(
      1 | e,
      r,
      i,
      a
    ));
  }
  function mm(t, e) {
    gu(8390656, 8, t, e);
  }
  function df(t, e) {
    vu(2048, 8, t, e);
  }
  function k0(t) {
    zt.flags |= 4;
    var e = zt.updateQueue;
    if (e === null)
      e = du(), zt.updateQueue = e, e.events = [t];
    else {
      var i = e.events;
      i === null ? e.events = [t] : i.push(t);
    }
  }
  function pm(t) {
    var e = Se().memoizedState;
    return k0({ ref: e, nextImpl: t }), function() {
      if ((Xt & 2) !== 0) throw Error(p(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function gm(t, e) {
    return vu(4, 2, t, e);
  }
  function vm(t, e) {
    return vu(4, 4, t, e);
  }
  function _m(t, e) {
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
  function ym(t, e, i) {
    i = i != null ? i.concat([t]) : null, vu(4, 4, _m.bind(null, e, t), i);
  }
  function mf() {
  }
  function bm(t, e) {
    var i = Se();
    e = e === void 0 ? null : e;
    var a = i.memoizedState;
    return e !== null && nf(e, a[1]) ? a[0] : (i.memoizedState = [t, e], t);
  }
  function xm(t, e) {
    var i = Se();
    e = e === void 0 ? null : e;
    var a = i.memoizedState;
    if (e !== null && nf(e, a[1]))
      return a[0];
    if (a = t(), Al) {
      li(!0);
      try {
        t();
      } finally {
        li(!1);
      }
    }
    return i.memoizedState = [a, e], a;
  }
  function pf(t, e, i) {
    return i === void 0 || (Hi & 1073741824) !== 0 && (Zt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = i, t = Np(), zt.lanes |= t, Ra |= t, i);
  }
  function Sm(t, e, i, a) {
    return an(i, e) ? i : Oa.current !== null ? (t = pf(t, i, a), an(t, e) || (Ae = !0), t) : (Hi & 106) === 0 || (Hi & 1073741824) !== 0 && (Zt & 261930) === 0 ? (Ae = !0, t.memoizedState = i) : (t = Np(), zt.lanes |= t, Ra |= t, e);
  }
  function Tm(t, e, i, a, o) {
    var r = _t.p;
    _t.p = r !== 0 && 8 > r ? r : 8;
    var f = ut.T, g = {};
    g.types = f !== null ? f.types : null, ut.T = g, _f(t, !1, e, i);
    try {
      var y = o(), C = ut.S;
      if (C !== null && C(g, y), y !== null && typeof y == "object" && typeof y.then == "function") {
        var B = B0(
          y,
          a
        );
        Vr(
          t,
          e,
          B,
          An(t)
        );
      } else
        Vr(
          t,
          e,
          a,
          An(t)
        );
    } catch (X) {
      Vr(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: X },
        An()
      );
    } finally {
      _t.p = r, f !== null && g.types !== null && (f.types = g.types), ut.T = f;
    }
  }
  function P0() {
  }
  function gf(t, e, i, a) {
    if (t.tag !== 5) throw Error(p(476));
    var o = wm(t).queue;
    Tm(
      t,
      o,
      e,
      bn,
      i === null ? P0 : function() {
        return zm(t), i(a);
      }
    );
  }
  function wm(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: bn,
      baseState: bn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ki,
        lastRenderedState: bn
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
        lastRenderedReducer: ki,
        lastRenderedState: i
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function zm(t) {
    var e = wm(t);
    e.next === null && (e = t.alternate.memoizedState), Vr(
      t,
      e.next.queue,
      {},
      An()
    );
  }
  function vf() {
    return Pe(Po);
  }
  function Em() {
    return Se().memoizedState;
  }
  function Am() {
    return Se().memoizedState;
  }
  function q0(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var i = An();
          t = Ea(i);
          var a = Aa(e, t, i);
          a !== null && (yn(a, e, i), Hr(a, e, i)), e = { cache: Gc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Y0(t, e, i) {
    var a = An();
    i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, _u(t) ? Mm(e, i) : (i = vt(t, e, i, a), i !== null && (yn(i, t, a), Cm(i, e, a)));
  }
  function Om(t, e, i) {
    var a = An();
    Vr(t, e, i, a);
  }
  function Vr(t, e, i, a) {
    var o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (_u(t)) Mm(e, o);
    else {
      var r = t.alternate;
      if (t.lanes === 0 && (r === null || r.lanes === 0) && (r = e.lastRenderedReducer, r !== null))
        try {
          var f = e.lastRenderedState, g = r(f, i);
          if (o.hasEagerState = !0, o.eagerState = g, an(g, f))
            return lt(t, e, o, 0), ie === null && Q(), !1;
        } catch {
        } finally {
        }
      if (i = vt(t, e, o, a), i !== null)
        return yn(i, t, a), Cm(i, e, a), !0;
    }
    return !1;
  }
  function _f(t, e, i, a) {
    if (a = {
      lane: 2,
      revertLane: sh(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, _u(t)) {
      if (e) throw Error(p(479));
    } else
      e = vt(
        t,
        i,
        a,
        2
      ), e !== null && yn(e, t, 2);
  }
  function _u(t) {
    var e = t.alternate;
    return t === zt || e !== null && e === zt;
  }
  function Mm(t, e) {
    bo = fu = !0;
    var i = t.pending;
    i === null ? e.next = e : (e.next = i.next, i.next = e), t.pending = e;
  }
  function Cm(t, e, i) {
    if ((i & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, i |= a, e.lanes = i, lr(t, i);
    }
  }
  var yu = {
    readContext: Pe,
    use: mu,
    useCallback: _e,
    useContext: _e,
    useEffect: _e,
    useImperativeHandle: _e,
    useLayoutEffect: _e,
    useInsertionEffect: _e,
    useMemo: _e,
    useReducer: _e,
    useRef: _e,
    useState: _e,
    useDebugValue: _e,
    useDeferredValue: _e,
    useTransition: _e,
    useSyncExternalStore: _e,
    useId: _e,
    useHostTransitionStatus: _e,
    useFormState: _e,
    useActionState: _e,
    useOptimistic: _e,
    useMemoCache: _e,
    useCacheRefresh: _e,
    useEffectEvent: _e
  }, Nm = {
    readContext: Pe,
    use: mu,
    useCallback: function(t, e) {
      return ln().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Pe,
    useEffect: mm,
    useImperativeHandle: function(t, e, i) {
      i = i != null ? i.concat([t]) : null, gu(
        4194308,
        4,
        _m.bind(null, e, t),
        i
      );
    },
    useLayoutEffect: function(t, e) {
      return gu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      gu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var i = ln();
      e = e === void 0 ? null : e;
      var a = t();
      if (Al) {
        li(!0);
        try {
          t();
        } finally {
          li(!1);
        }
      }
      return i.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, i) {
      var a = ln();
      if (i !== void 0) {
        var o = i(e);
        if (Al) {
          li(!0);
          try {
            i(e);
          } finally {
            li(!1);
          }
        }
      } else o = e;
      return a.memoizedState = a.baseState = o, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: o
      }, a.queue = t, t = t.dispatch = Y0.bind(
        null,
        zt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ln();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = ff(t);
      var e = t.queue, i = Om.bind(null, zt, e);
      return e.dispatch = i, [t.memoizedState, i];
    },
    useDebugValue: mf,
    useDeferredValue: function(t, e) {
      var i = ln();
      return pf(i, t, e);
    },
    useTransition: function() {
      var t = ff(!1);
      return t = Tm.bind(
        null,
        zt,
        t.queue,
        !0,
        !1
      ), ln().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, i) {
      var a = zt, o = ln();
      if (Nt) {
        if (i === void 0)
          throw Error(p(407));
        i = i();
      } else {
        if (i = e(), ie === null)
          throw Error(p(349));
        (Zt & 127) !== 0 || Wd(a, e, i);
      }
      o.memoizedState = i;
      var r = { value: i, getSnapshot: e };
      return o.queue = r, mm(tm.bind(null, a, r, t), [
        t
      ]), a.flags |= 2048, So(
        9,
        { destroy: void 0 },
        $d.bind(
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
      var t = ln(), e = ie.identifierPrefix;
      if (Nt) {
        var i = mi, a = di;
        i = (a & ~(1 << 32 - $e(a) - 1)).toString(32) + i, e = "_" + e + "R_" + i, i = hu++, 0 < i && (e += "H" + i.toString(32)), e += "_";
      } else
        i = j0++, e = "_" + e + "r_" + i.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: vf,
    useFormState: um,
    useActionState: um,
    useOptimistic: function(t) {
      var e = ln();
      e.memoizedState = e.baseState = t;
      var i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = i, e = _f.bind(
        null,
        zt,
        !0,
        i
      ), i.dispatch = e, [t, e];
    },
    useMemoCache: sf,
    useCacheRefresh: function() {
      return ln().memoizedState = q0.bind(
        null,
        zt
      );
    },
    useEffectEvent: function(t) {
      var e = ln(), i = { impl: t };
      return e.memoizedState = i, function() {
        if ((Xt & 2) !== 0)
          throw Error(p(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, Lm = {
    readContext: Pe,
    use: mu,
    useCallback: bm,
    useContext: Pe,
    useEffect: df,
    useImperativeHandle: ym,
    useInsertionEffect: gm,
    useLayoutEffect: vm,
    useMemo: xm,
    useReducer: pu,
    useRef: dm,
    useState: function() {
      return pu(ki);
    },
    useDebugValue: mf,
    useDeferredValue: function(t, e) {
      var i = Se();
      return Sm(
        i,
        ee.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = pu(ki)[0], e = Se().memoizedState;
      return [
        typeof t == "boolean" ? t : Gr(t),
        e
      ];
    },
    useSyncExternalStore: Fd,
    useId: Em,
    useHostTransitionStatus: vf,
    useFormState: cm,
    useActionState: cm,
    useOptimistic: function(t, e) {
      var i = Se();
      return im(i, ee, t, e);
    },
    useMemoCache: sf,
    useCacheRefresh: Am,
    useEffectEvent: pm
  }, G0 = {
    readContext: Pe,
    use: mu,
    useCallback: bm,
    useContext: Pe,
    useEffect: df,
    useImperativeHandle: ym,
    useInsertionEffect: gm,
    useLayoutEffect: vm,
    useMemo: xm,
    useReducer: cf,
    useRef: dm,
    useState: function() {
      return cf(ki);
    },
    useDebugValue: mf,
    useDeferredValue: function(t, e) {
      var i = Se();
      return ee === null ? pf(i, t, e) : Sm(
        i,
        ee.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = cf(ki)[0], e = Se().memoizedState;
      return [
        typeof t == "boolean" ? t : Gr(t),
        e
      ];
    },
    useSyncExternalStore: Fd,
    useId: Em,
    useHostTransitionStatus: vf,
    useFormState: hm,
    useActionState: hm,
    useOptimistic: function(t, e) {
      var i = Se();
      return ee !== null ? im(i, ee, t, e) : (i.baseState = t, [t, i.queue.dispatch]);
    },
    useMemoCache: sf,
    useCacheRefresh: Am,
    useEffectEvent: pm
  };
  function yf(t, e, i, a) {
    e = t.memoizedState, i = i(a, e), i = i == null ? e : nt({}, e, i), t.memoizedState = i, t.lanes === 0 && (t.updateQueue.baseState = i);
  }
  var bf = {
    enqueueSetState: function(t, e, i) {
      t = t._reactInternals;
      var a = An(), o = Ea(a);
      o.payload = e, i != null && (o.callback = i), e = Aa(t, o, a), e !== null && (yn(e, t, a), Hr(e, t, a));
    },
    enqueueReplaceState: function(t, e, i) {
      t = t._reactInternals;
      var a = An(), o = Ea(a);
      o.tag = 1, o.payload = e, i != null && (o.callback = i), e = Aa(t, o, a), e !== null && (yn(e, t, a), Hr(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var i = An(), a = Ea(i);
      a.tag = 2, e != null && (a.callback = e), e = Aa(t, a, i), e !== null && (yn(e, t, i), Hr(e, t, i));
    }
  };
  function Dm(t, e, i, a, o, r, f) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, r, f) : e.prototype && e.prototype.isPureReactComponent ? !pa(i, a) || !pa(o, r) : !0;
  }
  function Rm(t, e, i, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(i, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(i, a), e.state !== t && bf.enqueueReplaceState(e, e.state, null);
  }
  function Ol(t, e) {
    var i = e;
    if ("ref" in e) {
      i = {};
      for (var a in e)
        a !== "ref" && (i[a] = e[a]);
    }
    if (t = t.defaultProps) {
      i === e && (i = nt({}, i));
      for (var o in t)
        i[o] === void 0 && (i[o] = t[o]);
    }
    return i;
  }
  function Bm(t) {
    v(t);
  }
  function jm(t) {
    console.error(t);
  }
  function Um(t) {
    v(t);
  }
  function bu(t, e) {
    try {
      var i = t.onUncaughtError;
      i(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Zm(t, e, i) {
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
  function xf(t, e, i) {
    return i = Ea(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      bu(t, e);
    }, i;
  }
  function Hm(t) {
    return t = Ea(t), t.tag = 3, t;
  }
  function km(t, e, i, a) {
    var o = i.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var r = a.value;
      t.payload = function() {
        return o(r);
      }, t.callback = function() {
        Zm(e, i, a);
      };
    }
    var f = i.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
      Zm(e, i, a), typeof o != "function" && (Ba === null ? Ba = /* @__PURE__ */ new Set([this]) : Ba.add(this));
      var g = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function V0(t, e, i, a, o) {
    if (i.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = i.alternate, e !== null && bl(
        e,
        i,
        o,
        !0
      ), i = qe.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return Je === null ? Pu() : i.alternate === null && ye === 0 && (ye = 3), i.flags &= -257, i.flags |= 65536, i.lanes = o, a === ou ? i.flags |= 16384 : (e = i.updateQueue, e === null ? i.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), lh(t, a, o)), !1;
          case 22:
            return i.flags |= 65536, a === ou ? i.flags |= 16384 : (e = i.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, i.updateQueue = e) : (i = e.retryQueue, i === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : i.add(a)), lh(t, a, o)), !1;
        }
        throw Error(p(435, i.tag));
      }
      return lh(t, a, o), Pu(), !1;
    }
    if (Nt)
      return e = qe.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = o, a !== kc && (t = Error(p(422), { cause: a }), Rr(pn(t, i)))) : (a !== kc && (e = Error(p(423), {
        cause: a
      }), Rr(
        pn(e, i)
      )), t = t.current.alternate, t.flags |= 65536, o &= -o, t.lanes |= o, a = pn(a, i), o = xf(
        t.stateNode,
        a,
        o
      ), Jc(t, o), ye !== 4 && (ye = 2)), !1;
    var r = Error(p(520), { cause: a });
    if (r = pn(r, i), $r === null ? $r = [r] : $r.push(r), ye !== 4 && (ye = 2), e === null) return !0;
    a = pn(a, i), i = e;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, t = o & -o, i.lanes |= t, t = xf(i.stateNode, a, t), Jc(i, t), !1;
        case 1:
          if (e = i.type, r = i.stateNode, (i.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (Ba === null || !Ba.has(r))))
            return i.flags |= 65536, o &= -o, i.lanes |= o, o = Hm(o), km(
              o,
              t,
              i,
              a
            ), Jc(i, o), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var Sf = Error(p(461)), Ae = !1;
  function Ne(t, e, i, a) {
    e.child = t === null ? Gd(e, null, i, a) : El(
      e,
      t.child,
      i,
      a
    );
  }
  function Pm(t, e, i, a, o) {
    i = i.render;
    var r = e.ref;
    if ("ref" in a) {
      var f = {};
      for (var g in a)
        g !== "ref" && (f[g] = a[g]);
    } else f = a;
    return xl(e), a = af(
      t,
      e,
      i,
      f,
      r,
      o
    ), g = lf(), t !== null && !Ae ? (of(t, e, o), Pi(t, e, o)) : (Nt && g && $s(e), e.flags |= 1, Ne(t, e, a, o), e.child);
  }
  function qm(t, e, i, a, o) {
    if (t === null) {
      var r = i.type;
      return typeof r == "function" && !Dr(r) && r.defaultProps === void 0 && i.compare === null ? (e.tag = 15, e.type = r, Ym(
        t,
        e,
        r,
        a,
        o
      )) : (t = pl(
        i.type,
        null,
        a,
        e,
        e.mode,
        o
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (r = t.child, !Cf(t, o)) {
      var f = r.memoizedProps;
      if (i = i.compare, i = i !== null ? i : pa, i(f, a) && t.ref === e.ref)
        return Pi(t, e, o);
    }
    return e.flags |= 1, t = Wn(r, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Ym(t, e, i, a, o) {
    if (t !== null) {
      var r = t.memoizedProps;
      if (pa(r, a) && t.ref === e.ref)
        if (Ae = !1, e.pendingProps = a = r, Cf(t, o))
          (t.flags & 131072) !== 0 && (Ae = !0);
        else
          return e.lanes = t.lanes, Pi(t, e, o);
    }
    return Tf(
      t,
      e,
      i,
      a,
      o
    );
  }
  function Gm(t, e, i, a) {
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
        return Vm(
          t,
          e,
          r,
          i,
          a
        );
      }
      if ((i & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && au(
          e,
          r !== null ? r.cachePool : null
        ), r !== null ? Qd(e, r) : Wc(), Id(e);
      else
        return a = e.lanes = 536870912, Vm(
          t,
          e,
          r !== null ? r.baseLanes | i : i,
          i,
          a
        );
    } else
      r !== null ? (au(e, r.cachePool), Qd(e, r), Ca(), e.memoizedState = null) : (t !== null && au(e, null), Wc(), Ca());
    return Ne(t, e, o, i), e.child;
  }
  function Xr(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Vm(t, e, i, a, o) {
    var r = Xc();
    return r = r === null ? null : { parent: ze._currentValue, pool: r }, e.memoizedState = {
      baseLanes: i,
      cachePool: r
    }, t !== null && au(e, null), Wc(), Id(e), t !== null && bl(t, e, a, !0), e.childLanes = o, null;
  }
  function xu(t, e) {
    return e = Su(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Xm(t, e, i) {
    return El(e, t.child, null, i), t = xu(e, e.pendingProps), t.flags |= 2, Tn(e), e.memoizedState = null, t;
  }
  function X0(t, e, i) {
    var a = e.pendingProps, o = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (Nt) {
        if (a.mode === "hidden")
          return t = xu(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Xr(null, t);
        if (tf(e), (t = ae) ? (t = _g(
          t,
          qn
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: ba !== null ? { id: di, overflow: mi } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = he(t), i.return = e, e.child = i, Be = e, ae = null)) : t = null, t === null) throw Sa(e);
        return e.lanes = 536870912, null;
      }
      return xu(e, a);
    }
    var r = t.memoizedState;
    if (r !== null) {
      var f = r.dehydrated;
      if (tf(e), o)
        if (e.flags & 256)
          e.flags &= -257, e = Xm(
            t,
            e,
            i
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(p(558));
      else if (Ae || bl(t, e, i, !1), o = (i & t.childLanes) !== 0, Ae || o) {
        if (Oa.current === null) {
          if (a = ie, a !== null && (f = As(a, i), f !== 0 && f !== r.retryLane))
            throw r.retryLane = f, Tt(t, f), yn(a, t, f), Sf;
          Pu();
        }
        e = Xm(
          t,
          e,
          i
        );
      } else
        t = r.treeContext, ae = Gn(f.nextSibling), Be = e, Nt = !0, xa = null, qn = !1, t !== null && Ld(e, t), e = xu(e, a), e.flags |= 134221824;
      return e;
    }
    return t = Wn(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function To(t, e) {
    var i = e.ref;
    if (i === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof i != "function" && typeof i != "object")
        throw Error(p(284));
      (t === null || t.ref !== i) && (e.flags |= 4194816);
    }
  }
  function Tf(t, e, i, a, o) {
    return xl(e), i = af(
      t,
      e,
      i,
      a,
      void 0,
      o
    ), a = lf(), t !== null && !Ae ? (of(t, e, o), Pi(t, e, o)) : (Nt && a && $s(e), e.flags |= 1, Ne(t, e, i, o), e.child);
  }
  function Qm(t, e, i, a, o, r) {
    return xl(e), e.updateQueue = null, i = Jd(
      e,
      a,
      i,
      o
    ), Kd(t), a = lf(), t !== null && !Ae ? (of(t, e, r), Pi(t, e, r)) : (Nt && a && $s(e), e.flags |= 1, Ne(t, e, i, r), e.child);
  }
  function Im(t, e, i, a, o) {
    if (xl(e), e.stateNode === null) {
      var r = Ce, f = i.contextType;
      typeof f == "object" && f !== null && (r = Pe(f)), r = new i(a, r), e.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = bf, e.stateNode = r, r._reactInternals = e, r = e.stateNode, r.props = a, r.state = e.memoizedState, r.refs = {}, Ic(e), f = i.contextType, r.context = typeof f == "object" && f !== null ? Pe(f) : Ce, r.state = e.memoizedState, f = i.getDerivedStateFromProps, typeof f == "function" && (yf(
        e,
        i,
        f,
        a
      ), r.state = e.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (f = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), f !== r.state && bf.enqueueReplaceState(r, r.state, null), Pr(e, a, r, o), kr(), r.state = e.memoizedState), typeof r.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      r = e.stateNode;
      var g = e.memoizedProps, y = Ol(i, g);
      r.props = y;
      var C = r.context, B = i.contextType;
      f = Ce, typeof B == "object" && B !== null && (f = Pe(B));
      var X = i.getDerivedStateFromProps;
      B = typeof X == "function" || typeof r.getSnapshotBeforeUpdate == "function", g = e.pendingProps !== g, B || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (g || C !== f) && Rm(
        e,
        r,
        a,
        f
      ), za = !1;
      var O = e.memoizedState;
      r.state = O, Pr(e, a, r, o), kr(), C = e.memoizedState, g || O !== C || za ? (typeof X == "function" && (yf(
        e,
        i,
        X,
        a
      ), C = e.memoizedState), (y = za || Dm(
        e,
        i,
        y,
        a,
        O,
        C,
        f
      )) ? (B || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()), typeof r.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = C), r.props = a, r.state = C, r.context = f, a = y) : (typeof r.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      r = e.stateNode, Kc(t, e), f = e.memoizedProps, B = Ol(i, f), r.props = B, X = e.pendingProps, O = r.context, C = i.contextType, y = Ce, typeof C == "object" && C !== null && (y = Pe(C)), g = i.getDerivedStateFromProps, (C = typeof g == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (f !== X || O !== y) && Rm(
        e,
        r,
        a,
        y
      ), za = !1, O = e.memoizedState, r.state = O, Pr(e, a, r, o), kr();
      var R = e.memoizedState;
      f !== X || O !== R || za || t !== null && t.dependencies !== null && nu(t.dependencies) ? (typeof g == "function" && (yf(
        e,
        i,
        g,
        a
      ), R = e.memoizedState), (B = za || Dm(
        e,
        i,
        B,
        a,
        O,
        R,
        y
      ) || t !== null && t.dependencies !== null && nu(t.dependencies)) ? (C || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(a, R, y), typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(
        a,
        R,
        y
      )), typeof r.componentDidUpdate == "function" && (e.flags |= 4), typeof r.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof r.componentDidUpdate != "function" || f === t.memoizedProps && O === t.memoizedState || (e.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && O === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = R), r.props = a, r.state = R, r.context = y, a = B) : (typeof r.componentDidUpdate != "function" || f === t.memoizedProps && O === t.memoizedState || (e.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && O === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return r = a, To(t, e), a = (e.flags & 128) !== 0, r || a ? (r = e.stateNode, i = a && typeof i.getDerivedStateFromError != "function" ? null : r.render(), e.flags |= 1, t !== null && a ? (e.child = El(
      e,
      t.child,
      null,
      o
    ), e.child = El(
      e,
      null,
      i,
      o
    )) : Ne(t, e, i, o), e.memoizedState = r.state, t = e.child) : t = Pi(
      t,
      e,
      o
    ), t;
  }
  function Km(t, e, i, a) {
    return _l(), e.flags |= 256, Ne(t, e, i, a), e.child;
  }
  var wf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function zf(t) {
    return { baseLanes: t, cachePool: Zd() };
  }
  function Ef(t, e, i) {
    return t = t !== null ? t.childLanes & ~i : 0, e && (t |= En), t;
  }
  function Jm(t, e, i) {
    var a = e.pendingProps, o = !1, r = (e.flags & 128) !== 0, f;
    if ((f = r) || (f = t !== null && t.memoizedState === null ? !1 : (Ye.current & 2) !== 0), f && (o = !0, e.flags &= -129), f = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (Nt) {
        if (o ? Ma(e) : Ca(), (t = ae) ? (t = _g(
          t,
          qn
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: ba !== null ? { id: di, overflow: mi } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = he(t), i.return = e, e.child = i, Be = e, ae = null)) : t = null, t === null) throw Sa(e);
        return zh(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return r = a.children, a = a.fallback, o ? (Ca(), o = e.mode, r = Su(
        { mode: "hidden", children: r },
        o
      ), a = Bi(
        a,
        o,
        i,
        null
      ), r.return = e, a.return = e, r.sibling = a, e.child = r, a = e.child, a.memoizedState = zf(i), a.childLanes = Ef(
        t,
        f,
        i
      ), e.memoizedState = wf, Xr(null, a)) : (Ma(e), Af(e, r));
    }
    var g = t.memoizedState;
    if (g !== null) {
      var y = g.dehydrated;
      if (y !== null)
        return Q0(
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
    return o ? (Ca(), o = a.fallback, r = e.mode, g = t.child, y = g.sibling, a = Wn(g, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = g.subtreeFlags & 1206910976, y !== null ? o = Wn(y, o) : (o = Bi(
      o,
      r,
      i,
      null
    ), o.flags |= 2), o.return = e, a.return = e, a.sibling = o, e.child = a, Xr(null, a), a = e.child, o = t.child.memoizedState, o === null ? o = zf(i) : (r = o.cachePool, r !== null ? (g = ze._currentValue, r = r.parent !== g ? { parent: g, pool: g } : r) : r = Zd(), o = {
      baseLanes: o.baseLanes | i,
      cachePool: r
    }), a.memoizedState = o, a.childLanes = Ef(
      t,
      f,
      i
    ), e.memoizedState = wf, Xr(t.child, a)) : (Ma(e), i = t.child, t = i.sibling, i = Wn(i, {
      mode: "visible",
      children: a.children
    }), i.return = e, i.sibling = null, t !== null && (f = e.deletions, f === null ? (e.deletions = [t], e.flags |= 16) : f.push(t)), e.child = i, e.memoizedState = null, i);
  }
  function Af(t, e) {
    return e = Su(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Su(t, e) {
    return t = xe(22, t, null, e), t.lanes = 0, t;
  }
  function Tu(t, e, i) {
    return El(e, t.child, null, i), t = Af(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Q0(t, e, i, a, o, r, f, g) {
    if (i)
      return e.flags & 256 ? (Ma(e), e.flags &= -257, Tu(
        t,
        e,
        g
      )) : e.memoizedState !== null ? (Ca(), e.child = t.child, e.flags |= 128, null) : (Ca(), r = o.fallback, f = e.mode, o = Su(
        { mode: "visible", children: o.children },
        f
      ), r = Bi(
        r,
        f,
        g,
        null
      ), r.flags |= 2, o.return = e, r.return = e, o.sibling = r, e.child = o, El(e, t.child, null, g), o = e.child, o.memoizedState = zf(g), o.childLanes = Ef(
        t,
        a,
        g
      ), e.memoizedState = wf, Xr(null, o));
    if (Ma(e), zh(r)) {
      if (a = r.nextSibling && r.nextSibling.dataset, a) var y = a.dgst;
      return a = y, a !== "" && (o = Error(p(419)), o.stack = "", o.digest = a, Rr({ value: o, source: null, stack: null })), Tu(
        t,
        e,
        g
      );
    }
    if (Ae || bl(t, e, g, !1), a = (g & t.childLanes) !== 0, Ae || a) {
      if (Oa.current !== null)
        return Tu(
          t,
          e,
          g
        );
      if (a = ie, a !== null && (o = As(
        a,
        g
      ), o !== 0 && o !== f.retryLane))
        throw f.retryLane = o, Tt(t, o), yn(a, t, o), Sf;
      return wh(r) || Pu(), Tu(
        t,
        e,
        g
      );
    }
    return wh(r) ? (e.flags |= 192, e.child = t.child, null) : (t = f.treeContext, ae = Gn(r.nextSibling), Be = e, Nt = !0, xa = null, qn = !1, t !== null && Ld(e, t), e = Af(
      e,
      o.children
    ), e.flags |= 134221824, e);
  }
  function Fm(t, e, i) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), eu(t.return, e, i);
  }
  function Wm(t) {
    for (var e = null; t !== null; ) {
      var i = t.alternate;
      i !== null && cu(i) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function wu(t, e, i, a, o, r) {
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
  function Of(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var i = e.sibling;
      e.sibling = t.child, t.child = e, e = i;
    }
  }
  function Mf(t, e, i) {
    var a = e.pendingProps, o = a.revealOrder, r = a.tail;
    a = a.children;
    var f = Ye.current;
    if (e.flags & 128)
      return qr(e, f), null;
    var g = (f & 2) !== 0;
    if (g ? (f = f & 1 | 2, e.flags |= 128) : f &= 1, qr(e, f), o === "backwards" && t !== null ? (Of(t), Ne(t, e, a, i), Of(t)) : Ne(t, e, a, i), a = Nt ? vl : 0, !g && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Fm(t, i, e);
        else if (t.tag === 19)
          Fm(t, i, e);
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
        i = Wm(e.child), i === null ? (o = e.child, e.child = null) : (o = i.sibling, i.sibling = null, Of(e)), wu(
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
          if (t = o.alternate, t !== null && cu(t) === null) {
            e.child = o;
            break;
          }
          t = o.sibling, o.sibling = i, i = o, o = t;
        }
        wu(
          e,
          !0,
          i,
          null,
          r,
          a
        );
        break;
      case "together":
        wu(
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
        i = Wm(e.child), i === null ? (o = e.child, e.child = null) : (o = i.sibling, i.sibling = null), wu(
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
  function $m(t, e, i) {
    var a = e.pendingProps;
    return Ta(e, e.type, a.value), Ne(t, e, a.children, i), e.child;
  }
  function Pi(t, e, i) {
    if (t !== null && (e.dependencies = t.dependencies), Ra |= e.lanes, (i & e.childLanes) === 0)
      if (t !== null) {
        if (bl(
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
      for (t = e.child, i = Wn(t, t.pendingProps), e.child = i, i.return = e; t.sibling !== null; )
        t = t.sibling, i = i.sibling = Wn(t, t.pendingProps), i.return = e;
      i.sibling = null;
    }
    return e.child;
  }
  function Cf(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && nu(t)));
  }
  function I0(t, e, i) {
    switch (e.tag) {
      case 3:
        Ja(e, e.stateNode.containerInfo), Ta(e, ze, t.memoizedState.cache), _l();
        break;
      case 27:
      case 5:
        Jo(e);
        break;
      case 4:
        Ja(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ta(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, tf(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ma(e), e.flags |= 128, null;
          a = bl(
            t,
            e,
            i,
            !1
          );
          var o = e.child.childLanes;
          return a || (i & o) !== 0 ? Jm(t, e, i) : (Ma(e), t = Pi(
            t,
            e,
            i
          ), t !== null ? t.sibling : null);
        }
        Ma(e);
        break;
      case 19:
        if (e.flags & 128)
          return Mf(
            t,
            e,
            i
          );
        if (o = (t.flags & 128) !== 0, a = (i & e.childLanes) !== 0, a || (bl(
          t,
          e,
          i,
          !1
        ), a = (i & e.childLanes) !== 0), o) {
          if (a)
            return Mf(
              t,
              e,
              i
            );
          e.flags |= 128;
        }
        if (o = e.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), qr(e, Ye.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Gm(
          t,
          e,
          i,
          e.pendingProps
        );
      case 24:
        Ta(e, ze, t.memoizedState.cache);
    }
    return Pi(t, e, i);
  }
  function tp(t, e, i) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Ae = !0;
      else {
        if (!Cf(t, i) && (e.flags & 128) === 0)
          return Ae = !1, I0(
            t,
            e,
            i
          );
        Ae = (t.flags & 131072) !== 0;
      }
    else
      Ae = !1, Nt && (e.flags & 1048576) !== 0 && Nd(e, vl, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = wl(e.elementType), e.type = t, typeof t == "function")
            Dr(t) ? (a = Ol(t, a), e.tag = 1, e = Im(
              null,
              e,
              t,
              a,
              i
            )) : (e.tag = 0, e = Tf(
              null,
              e,
              t,
              a,
              i
            ));
          else {
            if (t != null) {
              var o = t.$$typeof;
              if (o === F) {
                e.tag = 11, e = Pm(
                  null,
                  e,
                  t,
                  a,
                  i
                );
                break t;
              } else if (o === Pt) {
                e.tag = 14, e = qm(
                  null,
                  e,
                  t,
                  a,
                  i
                );
                break t;
              } else if (o === oe) {
                e.tag = 10, e.type = t, e = $m(
                  null,
                  e,
                  i
                );
                break t;
              }
            }
            throw e = Mt(t) || t, Error(p(306, e, ""));
          }
        }
        return e;
      case 0:
        return Tf(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 1:
        return a = e.type, o = Ol(
          a,
          e.pendingProps
        ), Im(
          t,
          e,
          a,
          o,
          i
        );
      case 3:
        t: {
          if (Ja(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(p(387));
          a = e.pendingProps;
          var r = e.memoizedState;
          o = r.element, Kc(t, e), Pr(e, a, null, i);
          var f = e.memoizedState;
          if (a = f.cache, Ta(e, ze, a), a !== r.cache && Yc(
            e,
            [ze],
            i,
            !0
          ), kr(), a = f.element, r.isDehydrated)
            if (r = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, e.updateQueue.baseState = r, e.memoizedState = r, e.flags & 256) {
              e = Km(
                t,
                e,
                a,
                i
              );
              break t;
            } else if (a !== o) {
              o = pn(
                Error(p(424)),
                e
              ), Rr(o), e = Km(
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
              for (ae = Gn(t.firstChild), Be = e, Nt = !0, xa = null, qn = !0, i = Gd(
                e,
                null,
                a,
                i
              ), e.child = i; i; )
                i.flags = i.flags & -3 | 134221824, i = i.sibling;
            }
          else {
            if (_l(), a === o) {
              e = Pi(
                t,
                e,
                i
              );
              break t;
            }
            Ne(t, e, a, i);
          }
          e = e.child;
        }
        return e;
      case 26:
        return To(t, e), t === null ? (i = zg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = i : Nt || (e.stateNode = ag(
          e.type,
          e.pendingProps,
          Nn.current,
          e
        )) : e.memoizedState = zg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Jo(e), t === null && Nt && (a = e.stateNode = xg(
          e.type,
          e.pendingProps,
          Nn.current
        ), Be = e, qn = !0, o = ae, Za(e.type) ? (Eh = o, ae = Gn(a.firstChild)) : ae = o), Ne(
          t,
          e,
          e.pendingProps.children,
          i
        ), To(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && Nt && ((o = a = ae) && (a = q_(
          a,
          e.type,
          e.pendingProps,
          qn
        ), a !== null ? (e.stateNode = a, Be = e, ae = Gn(a.firstChild), qn = !1, o = !0) : o = !1), o || Sa(e)), Jo(e), o = e.type, r = e.pendingProps, f = t !== null ? t.memoizedProps : null, a = r.children, vh(o, r) ? a = null : f !== null && vh(o, f) && (e.flags |= 32), e.memoizedState !== null && (o = af(
          t,
          e,
          U0,
          null,
          null,
          i
        ), Po._currentValue = o), To(t, e), Ne(t, e, a, i), e.child;
      case 6:
        return t === null && Nt && ((t = i = ae) && (i = Y_(
          i,
          e.pendingProps,
          qn
        ), i !== null ? (e.stateNode = i, Be = e, ae = null, t = !0) : t = !1), t || Sa(e)), null;
      case 13:
        return Jm(t, e, i);
      case 4:
        return Ja(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = El(
          e,
          null,
          a,
          i
        ) : Ne(t, e, a, i), e.child;
      case 11:
        return Pm(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 7:
        return a = e.pendingProps, To(t, e), Ne(t, e, a, i), e.child;
      case 8:
        return Ne(
          t,
          e,
          e.pendingProps.children,
          i
        ), e.child;
      case 12:
        return Ne(
          t,
          e,
          e.pendingProps.children,
          i
        ), e.child;
      case 10:
        return $m(t, e, i);
      case 9:
        return o = e.type._context, a = e.pendingProps.children, xl(e), o = Pe(o), a = a(o), e.flags |= 1, Ne(t, e, a, i), e.child;
      case 14:
        return qm(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 15:
        return Ym(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 19:
        return Mf(t, e, i);
      case 31:
        return X0(t, e, i);
      case 22:
        return Gm(
          t,
          e,
          i,
          e.pendingProps
        );
      case 24:
        return xl(e), a = Pe(ze), t === null ? (o = Xc(), o === null && (o = ie, r = Gc(), o.pooledCache = r, r.refCount++, r !== null && (o.pooledCacheLanes |= i), o = r), e.memoizedState = { parent: a, cache: o }, Ic(e), Ta(e, ze, o)) : ((t.lanes & i) !== 0 && (Kc(t, e), Pr(e, null, null, i), kr()), o = t.memoizedState, r = e.memoizedState, o.parent !== a ? (o = { parent: a, cache: a }, e.memoizedState = o, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = o), Ta(e, ze, a)) : (a = r.cache, Ta(e, ze, a), a !== o.cache && Yc(
          e,
          [ze],
          i,
          !0
        ))), Ne(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : Nt && $s(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : To(t, e), Ne(t, e, a.children, i), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(p(156, e.tag));
  }
  function qi(t) {
    t.flags |= 4;
  }
  function Nf(t, e, i, a, o) {
    var r;
    if ((r = (t.mode & 32) !== 0) && (r = i === null ? Mg(e, a) : Mg(e, a) && (a.src !== i.src || a.srcSet !== i.srcSet)), r) {
      if (t.flags |= 16777216, (o & 335544128) === o)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Bp()) t.flags |= 8192;
        else
          throw zl = ou, Qc;
    } else t.flags &= -16777217;
  }
  function ep(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Cg(e))
      if (Bp()) t.flags |= 8192;
      else
        throw zl = ou, Qc;
  }
  function zu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? ir() : 536870912, t.lanes |= e, Oo |= e);
  }
  function Qr(t, e) {
    if (!Nt)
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
  function le(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, i = 0, a = 0;
    if (e)
      for (var o = t.child; o !== null; )
        i |= o.lanes | o.childLanes, a |= o.subtreeFlags & 1206910976, a |= o.flags & 1206910976, o.return = t, o = o.sibling;
    else
      for (o = t.child; o !== null; )
        i |= o.lanes | o.childLanes, a |= o.subtreeFlags, a |= o.flags, o.return = t, o = o.sibling;
    return t.subtreeFlags |= a, t.childLanes = i, e;
  }
  function K0(t, e, i) {
    var a = e.pendingProps;
    switch (Hc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return le(e), null;
      case 1:
        return le(e), null;
      case 3:
        return i = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Zi(ze), Fi(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (t === null || t.child === null) && (go(e) ? qi(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Pc())), le(e), null;
      case 26:
        var o = e.type, r = e.memoizedState;
        return t === null ? (qi(e), r !== null ? (le(e), ep(e, r)) : (le(e), Nf(
          e,
          o,
          null,
          a,
          i
        ))) : r ? r !== t.memoizedState ? (qi(e), le(e), ep(e, r)) : (le(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && qi(e), le(e), Nf(
          e,
          o,
          t,
          a,
          i
        )), null;
      case 27:
        if (Wi(e), i = Nn.current, o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && qi(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(p(166));
            return le(e), e.subtreeFlags &= -33554433, null;
          }
          t = Cn.current, go(e) ? Dd(e) : (t = xg(o, a, i), e.stateNode = t, qi(e));
        }
        return le(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Wi(e), o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && qi(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(p(166));
            return le(e), e.subtreeFlags &= -33554433, null;
          }
          if (r = Cn.current, go(e))
            Dd(e);
          else {
            var f = as(
              Nn.current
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
            r[Me] = e, r[Le] = a;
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
            t: switch (Ve(r, o, a), o) {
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
            a && qi(e);
          }
        }
        return le(e), e.subtreeFlags &= -33554433, Nf(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          i
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && qi(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(p(166));
          if (t = Nn.current, go(e)) {
            if (t = e.stateNode, i = e.memoizedProps, a = null, o = Be, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  a = o.memoizedProps;
              }
            t[Me] = e, t = !!(t.nodeValue === i || a !== null && a.suppressHydrationWarning === !0 || tg(t.nodeValue, i)), t || Sa(e, !0);
          } else
            t = as(t).createTextNode(
              a
            ), t[Me] = e, e.stateNode = t;
        }
        return le(e), null;
      case 31:
        if (i = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = go(e), i !== null) {
            if (t === null) {
              if (!a) throw Error(p(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(557));
              t[Me] = e;
            } else
              _l(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            le(e), t = !1;
          } else
            i = Pc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), t = !0;
          if (!t)
            return e.flags & 256 ? (Tn(e), e) : (Tn(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(p(558));
        }
        return le(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (o = go(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!o) throw Error(p(318));
              if (o = e.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(p(317));
              o[Me] = e;
            } else
              _l(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            le(e), o = !1;
          } else
            o = Pc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return e.flags & 256 ? (Tn(e), e) : (Tn(e), null);
        }
        return Tn(e), (e.flags & 128) !== 0 ? (e.lanes = i, e) : (i = a !== null, t = t !== null && t.memoizedState !== null, i && (a = e.child, o = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (o = a.alternate.memoizedState.cachePool.pool), r = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (r = a.memoizedState.cachePool.pool), r !== o && (a.flags |= 2048)), i !== t && i && (e.child.flags |= 8192), zu(e, e.updateQueue), le(e), null);
      case 4:
        return Fi(), t === null && hh(e.stateNode.containerInfo), e.flags |= 67108864, le(e), null;
      case 10:
        return Zi(e.type), le(e), null;
      case 19:
        if (ef(e), a = e.memoizedState, a === null) return le(e), null;
        if (o = (e.flags & 128) !== 0, r = a.rendering, r === null)
          if (o) Qr(a, !1);
          else {
            if (ye !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (r = cu(t), r !== null) {
                  for (e.flags |= 128, Qr(a, !1), t = r.updateQueue, e.updateQueue = t, zu(e, t), e.subtreeFlags = 0, t = i, i = e.child; i !== null; )
                    Fs(i, t), i = i.sibling;
                  return qr(
                    e,
                    Ye.current & 1 | 2
                  ), Nt && ji(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && We() > Uu && (e.flags |= 128, o = !0, Qr(a, !1), e.lanes = 4194304);
          }
        else {
          if (!o)
            if (t = cu(r), t !== null) {
              if (e.flags |= 128, o = !0, t = t.updateQueue, e.updateQueue = t, zu(e, t), Qr(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !r.alternate && !Nt)
                return le(e), null;
            } else
              2 * We() - a.renderingStartTime > Uu && i !== 536870912 && (e.flags |= 128, o = !0, Qr(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = We(), t.sibling = null, r = Ye.current, r = o ? r & 1 | 2 : r & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !i || Nt ? qr(e, r) : (i = r, Vt(qe, e), Vt(Ye, i), Je === null && (Je = e)), Nt && ji(e, a.treeForkCount), t;
        }
        return le(e), null;
      case 22:
      case 23:
        return Tn(e), $c(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (i & 536870912) !== 0 && (e.flags & 128) === 0 && (le(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : le(e), i = e.updateQueue, i !== null && zu(e, i.retryQueue), i = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== i && (e.flags |= 2048), t !== null && be(Tl), null;
      case 24:
        return i = null, t !== null && (i = t.memoizedState.cache), e.memoizedState.cache !== i && (e.flags |= 2048), Zi(ze), le(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, le(e), null;
    }
    throw Error(p(156, e.tag));
  }
  function J0(t, e) {
    switch (Hc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Zi(ze), Fi(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Wi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Tn(e), e.alternate === null)
            throw Error(p(340));
          _l();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Tn(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(p(340));
          _l();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return ef(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Fi(), null;
      case 10:
        return Zi(e.type), null;
      case 22:
      case 23:
        return Tn(e), $c(), t !== null && be(Tl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Zi(ze), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function np(t, e) {
    switch (Hc(e), e.tag) {
      case 3:
        Zi(ze), Fi();
        break;
      case 26:
      case 27:
      case 5:
        Wi(e);
        break;
      case 4:
        Fi();
        break;
      case 31:
        e.memoizedState !== null && Tn(e);
        break;
      case 13:
        Tn(e);
        break;
      case 19:
        ef(e);
        break;
      case 10:
        Zi(e.type);
        break;
      case 22:
      case 23:
        Tn(e), $c(), t !== null && be(Tl);
        break;
      case 24:
        Zi(ze);
    }
  }
  function Ir(t, e) {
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
      Ft(e, e.return, g);
    }
  }
  function Na(t, e, i) {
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
              var y = i, C = g;
              try {
                C();
              } catch (B) {
                Ft(
                  o,
                  y,
                  B
                );
              }
            }
          }
          a = a.next;
        } while (a !== r);
      }
    } catch (B) {
      Ft(e, e.return, B);
    }
  }
  function ip(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var i = t.stateNode;
      try {
        Xd(e, i);
      } catch (a) {
        Ft(t, t.return, a);
      }
    }
  }
  function ap(t, e, i) {
    i.props = Ol(
      t.type,
      t.memoizedProps
    ), i.state = t.memoizedState;
    try {
      i.componentWillUnmount();
    } catch (a) {
      Ft(t, e, a);
    }
  }
  function pi(t, e) {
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
            (o.ref === null || o.ref.name !== r) && (o.ref = fg(r)), a = o.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var f = new On(t);
              T(
                t.child,
                !1,
                k_,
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
      Ft(t, e, g);
    }
  }
  function Ge(t, e) {
    var i = t.ref, a = t.refCleanup;
    if (i !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (o) {
          Ft(t, e, o);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof i == "function")
        try {
          i(null);
        } catch (o) {
          Ft(t, e, o);
        }
      else i.current = null;
  }
  function Eu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var i = 0; i < e.length; i++)
        vg(
          t.stateNode,
          e[i]
        );
  }
  function lp(t) {
    for (var e = t.return; e !== null && (Df(e) && vg(t.stateNode, e.stateNode), !Lf(e)); )
      e = e.return;
  }
  function Kr(t) {
    for (var e = t.return; e !== null && (Df(e) && P_(t.stateNode, e.stateNode), !Lf(e)); )
      e = e.return;
  }
  function Lf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Df(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Rf(t) {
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
      Ft(t, t.return, o);
    }
  }
  function Bf(t, e, i) {
    try {
      var a = t.stateNode;
      S_(a, t.type, i, e), a[Le] = e;
    } catch (o) {
      Ft(t, t.return, o);
    }
  }
  function op(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Za(t.type) || t.tag === 4;
  }
  function jf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || op(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Za(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Uf(t, e, i, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(o, e) : (e = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, e.appendChild(o), i = i._reactRootContainer, i != null || e.onclick !== null || (e.onclick = Sn)), Eu(t, a), Ut = !0;
    else if (o !== 4 && (o === 27 && (Eu(t, a), a = null, Za(t.type) && (i = t.stateNode, e = null)), t = t.child, t !== null))
      for (Uf(
        t,
        e,
        i,
        a
      ), t = t.sibling; t !== null; )
        Uf(
          t,
          e,
          i,
          a
        ), t = t.sibling;
  }
  function Au(t, e, i, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? i.insertBefore(o, e) : i.appendChild(o), Eu(t, a), Ut = !0;
    else if (o !== 4 && (o === 27 && (Eu(t, a), a = null, Za(t.type) && (i = t.stateNode)), t = t.child, t !== null))
      for (Au(
        t,
        e,
        i,
        a
      ), t = t.sibling; t !== null; )
        Au(
          t,
          e,
          i,
          a
        ), t = t.sibling;
  }
  function rp(t) {
    var e = t.stateNode, i = t.memoizedProps;
    try {
      for (var a = t.type, o = e.attributes; o.length; )
        e.removeAttributeNode(o[0]);
      Ve(e, a, i), e[Me] = t, e[Le] = i;
    } catch (r) {
      Ft(t, t.return, r);
    }
  }
  var Ou = !1, wn = null;
  function sp(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Ou = !0);
  }
  var gi = null;
  function up() {
    var t = gi;
    return gi = null, t;
  }
  var gn = 0;
  function wo(t, e, i, a, o) {
    return gn = 0, cp(
      t.child,
      e,
      i,
      a,
      o
    );
  }
  function cp(t, e, i, a, o) {
    for (var r = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (a !== null) {
          var g = bh(f);
          a.push(g), g.view && (r = !0);
        } else
          r || bh(f).view && (r = !0);
        Ou = !0, ug(
          f,
          gn === 0 ? e : e + "_" + gn,
          i
        ), gn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o || cp(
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
  function vi(t, e) {
    for (; t !== null; )
      t.tag === 5 ? cg(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || vi(
        t.child,
        e
      )), t = t.sibling;
  }
  function Mu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Mu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(p(544));
          var i = e.name;
          e = h(e.default, e.share), e !== "none" && (wo(
            t,
            i,
            e,
            null,
            !1
          ) || vi(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Zf(t, e) {
    if (t.tag === 30) {
      var i = t.stateNode, a = t.memoizedProps, o = s(a, i), r = h(
        a.default,
        i.paired ? a.share : a.enter
      );
      r !== "none" ? wo(t, o, r, null, !1) ? (Mu(t), i.paired || e || Lo(t, a.onEnter)) : vi(t.child, !1) : Mu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Zf(t, e), t = t.sibling;
    else Mu(t);
  }
  function Hf(t) {
    if (wn !== null && wn.size !== 0) {
      var e = wn;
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
                  if (r !== "none" && (wo(
                    t,
                    a,
                    r,
                    null,
                    !1
                  ) ? (r = t.stateNode, o.paired = r, r.paired = o, Lo(t, i.onShare)) : vi(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Hf(t);
          }
          t = t.sibling;
        }
    }
  }
  function kf(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, i = s(e, t.stateNode), a = wn !== null ? wn.get(i) : void 0, o = h(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      o !== "none" && (wo(t, i, o, null, !1) ? a !== void 0 ? (o = t.stateNode, a.paired = o, o.paired = a, wn.delete(i), Lo(t, e.onShare)) : Lo(t, e.onExit) : vi(t.child, !1)), wn !== null && Hf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        kf(t), t = t.sibling;
    else
      wn !== null && Hf(t);
  }
  function fp(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, i = s(e, t.stateNode);
        e = h(e.default, e.update), t.flags &= -5, e !== "none" && wo(
          t,
          i,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && fp(t);
      t = t.sibling;
    }
  }
  function Pf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, vi(t.child, !1));
          }
          Pf(t);
        }
        t = t.sibling;
      }
  }
  function Cu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, vi(t.child, !1), Pf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Cu(t), t = t.sibling;
    else Pf(t);
  }
  function hp(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? vi(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && hp(t), t = t.sibling;
  }
  function qf(t, e, i, a, o, r, f) {
    for (var g = !1; e !== null; ) {
      if (e.tag === 5) {
        var y = e.stateNode;
        if (r !== null && gn < r.length) {
          var C = r[gn], B = bh(y);
          (C.view || B.view) && (g = !0);
          var X;
          if (X = (t.flags & 4) === 0)
            if (B.clip) X = !0;
            else {
              X = C.rect;
              var O = B.rect;
              X = X.y !== O.y || X.x !== O.x || X.height !== O.height || X.width !== O.width;
            }
          X && (t.flags |= 4), B.abs ? B = !C.abs : (C = C.rect, B = B.rect, B = C.height !== B.height || C.width !== B.width), B && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && ug(
          y,
          gn === 0 ? i : i + "_" + gn,
          o
        ), g && (t.flags & 4) !== 0 || (gi === null && (gi = []), gi.push(
          y,
          gn === 0 ? a : a + "_" + gn,
          e.memoizedProps
        )), gn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && f ? t.flags |= e.flags & 32 : qf(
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
  function dp(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var i = t.memoizedProps, a = t.stateNode, o = s(i, a), r = h(i.default, i.update), f;
        f = t.memoizedState, t.memoizedState = null, a = t;
        var g = t.child;
        gn = 0, o = qf(
          a,
          g,
          o,
          o,
          r,
          f,
          !1
        ), (t.flags & 4) !== 0 && o && Lo(t, i.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && dp(t);
      t = t.sibling;
    }
  }
  var je = !1, Qt = !1, _i = !1, Yf = !1, mp = typeof WeakSet == "function" ? WeakSet : Set, Ue = null, yi = !1, Jr = !1, Nu = !1, Gf = !1;
  function F0(t, e, i) {
    if (t = t.containerInfo, ph = qo, t = zr(t), fo(t)) {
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
            var g = 0, y = -1, C = -1, B = 0, X = 0, O = t, R = null;
            e: for (; ; ) {
              for (var et; O !== a || r !== 0 && O.nodeType !== 3 || (y = g + r), O !== f || o !== 0 && O.nodeType !== 3 || (C = g + o), O.nodeType === 3 && (g += O.nodeValue.length), (et = O.firstChild) !== null; )
                R = O, O = et;
              for (; ; ) {
                if (O === t) break e;
                if (R === a && ++B === r && (y = g), R === f && ++X === o && (C = g), (et = O.nextSibling) !== null) break;
                O = R, R = O.parentNode;
              }
              O = et;
            }
            a = y === -1 || C === -1 ? null : { start: y, end: C };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (gh = { focusedElem: t, selectionRange: a }, qo = !1, i = (i & 335544064) === i, Ue = e, e = i ? 9270 : 1024; Ue !== null; ) {
      if (t = Ue, i && (a = t.deletions, a !== null))
        for (r = 0; r < a.length; r++)
          i && kf(a[r]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        i && sp(t), Lu(i);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && i && kf(a), Lu(i);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            i && sp(t), Lu(i);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Ue = a) : (i && fp(t), Lu(i));
      }
    }
    wn = null;
  }
  function Lu(t) {
    for (; Ue !== null; ) {
      var e = Ue, i = t, a = e.alternate, o = e.flags;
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
              var f = Ol(
                e.type,
                o
              );
              i = r.getSnapshotBeforeUpdate(
                f,
                a
              ), r.__reactInternalSnapshotBeforeUpdate = i;
            } catch (g) {
              Ft(e, e.return, g);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, i = a.nodeType, i === 9)
              Th(a);
            else if (i === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Th(a);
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
          ), o = e.memoizedProps, o = h(o.default, o.update), o !== "none" && wo(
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
        a.return = e.return, Ue = a;
        break;
      }
      Ue = e.return;
    }
  }
  function pp(t, e, i) {
    var a = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        bi(t, i), a & 4 && Ir(5, i);
        break;
      case 1:
        if (bi(t, i), a & 4)
          if (t = i.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (f) {
              Ft(i, i.return, f);
            }
          else {
            var o = Ol(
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
              Ft(
                i,
                i.return,
                f
              );
            }
          }
        a & 64 && ip(i), a & 512 && pi(i, i.return);
        break;
      case 3:
        if (bi(t, i), a & 64 && (t = i.updateQueue, t !== null)) {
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
            Xd(t, e);
          } catch (f) {
            Ft(i, i.return, f);
          }
        }
        break;
      case 27:
        e === null && a & 4 && rp(i);
      case 26:
      case 5:
        bi(t, i), e === null && a & 4 && Rf(i), a & 512 && pi(i, i.return);
        break;
      case 12:
        bi(t, i);
        break;
      case 31:
        bi(t, i), a & 4 && yp(t, i);
        break;
      case 13:
        bi(t, i), a & 4 && bp(t, i), a & 64 && (t = i.memoizedState, t !== null && (t = t.dehydrated, t !== null && (i = u_.bind(
          null,
          i
        ), G_(t, i))));
        break;
      case 22:
        if (a = i.memoizedState !== null || je, !a) {
          var r = e !== null && e.memoizedState !== null || Qt;
          e = je, o = Qt, je = a, (Qt = r) && !o ? (a = 2, (i.subtreeFlags & 8772) !== 0 && (a |= 1), ei(
            t,
            i,
            a
          )) : bi(t, i), je = e, Qt = o;
        }
        break;
      case 30:
        bi(t, i), a & 512 && pi(i, i.return);
        break;
      case 7:
        a & 512 && pi(i, i.return);
      default:
        bi(t, i);
    }
  }
  function Vf(t, e) {
    for (t = t.child; t !== null; )
      gp(t, e), t = t.sibling;
  }
  function gp(t, e) {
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
          Ft(t, t.return, y);
        }
        Xf(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Ut = !0;
        } catch (y) {
          Ft(t, t.return, y);
        }
        break;
      case 18:
        try {
          var g = t.stateNode;
          e ? sg(g, !0) : sg(t.stateNode, !1);
        } catch (y) {
          Ft(t, t.return, y);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Vf(t, e);
        break;
      default:
        Vf(t, e);
    }
  }
  function Xf(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var i = t, a = e;
          switch (i.tag) {
            case 4:
              gp(i, a);
              break t;
            case 22:
              i.memoizedState === null && Xf(i, a);
              break t;
            default:
              Xf(i, a);
          }
        }
        t = t.sibling;
      }
  }
  function vp(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, vp(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Qn(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var ue = null, vn = !1;
  function $n(t, e, i) {
    for (i = i.child; i !== null; )
      _p(t, e, i), i = i.sibling;
  }
  function _p(t, e, i) {
    if (Ze && typeof Ze.onCommitFiberUnmount == "function")
      try {
        Ze.onCommitFiberUnmount($a, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        Qt || Ge(i, e), $n(
          t,
          e,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !Qt && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        Qt || Ge(i, e), Kr(i);
        var a = ue, o = vn;
        Za(i.type) && (ue = i.stateNode, vn = !1), $n(
          t,
          e,
          i
        ), Sg(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), ue = a, vn = o;
        break;
      case 5:
        Qt || Ge(i, e), Kr(i);
      case 6:
        if (i.tag === 6 && Kr(i), a = ue, o = vn, ue = null, $n(
          t,
          e,
          i
        ), ue = a, vn = o, ue !== null)
          if (vn)
            try {
              (ue.nodeType === 9 ? ue.body : ue.nodeName === "HTML" ? ue.ownerDocument.body : ue).removeChild(i.stateNode), Ut = !0;
            } catch (r) {
              Ft(
                i,
                e,
                r
              );
            }
          else
            try {
              ue.removeChild(i.stateNode), Ut = !0;
            } catch (r) {
              Ft(
                i,
                e,
                r
              );
            }
        break;
      case 18:
        ue !== null && (vn ? (t = ue, rg(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          i.stateNode
        ), Yo(t)) : rg(ue, i.stateNode));
        break;
      case 4:
        a = ue, o = vn, ue = i.stateNode.containerInfo, vn = !0, $n(
          t,
          e,
          i
        ), ue = a, vn = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Na(2, i, e), Qt || Na(4, i, e), $n(
          t,
          e,
          i
        );
        break;
      case 1:
        Qt || (Ge(i, e), a = i.stateNode, typeof a.componentWillUnmount == "function" && ap(
          i,
          e,
          a
        )), $n(
          t,
          e,
          i
        );
        break;
      case 21:
        $n(
          t,
          e,
          i
        );
        break;
      case 22:
        Qt = (a = Qt) || i.memoizedState !== null, $n(
          t,
          e,
          i
        ), Qt = a;
        break;
      case 30:
        Ge(i, e), $n(
          t,
          e,
          i
        );
        break;
      case 7:
        Qt || Ge(i, e), $n(
          t,
          e,
          i
        );
        break;
      default:
        $n(
          t,
          e,
          i
        );
    }
  }
  function yp(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Yo(t);
      } catch (i) {
        Ft(e, e.return, i);
      }
    }
  }
  function bp(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Yo(t);
      } catch (i) {
        Ft(e, e.return, i);
      }
  }
  function W0(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new mp()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new mp()), e;
      default:
        throw Error(p(435, t.tag));
    }
  }
  function Du(t, e) {
    var i = W0(t);
    e.forEach(function(a) {
      if (!i.has(a)) {
        i.add(a);
        var o = c_.bind(null, t, a);
        a.then(o, o);
      }
    });
  }
  function on(t, e, i) {
    var a = e.deletions;
    if (a !== null)
      for (var o = 0; o < a.length; o++) {
        var r = a[o], f = t, g = e, y = g;
        t: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (Za(y.type)) {
                ue = y.stateNode, vn = !1;
                break t;
              }
              break;
            case 5:
              ue = y.stateNode, vn = !1;
              break t;
            case 3:
            case 4:
              ue = y.stateNode.containerInfo, vn = !0;
              break t;
          }
          y = y.return;
        }
        if (ue === null) throw Error(p(160));
        _p(f, g, r), ue = null, vn = !1, f = r.alternate, f !== null && (f.return = null), r.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        xp(e, t, i), e = e.sibling;
  }
  var ti = null;
  function xp(t, e, i) {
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
        on(e, t, i), rn(t), o & 4 && (Na(3, t, t.return), Ir(3, t), Na(5, t, t.return));
        break;
      case 1:
        on(e, t, i), rn(t), o & 512 && (Qt || a === null || Ge(a, a.return)), o & 64 && je && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (i = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = i === null ? e : i.concat(e))));
        break;
      case 26:
        if (r = ti, on(e, t, i), rn(t), o & 512 && (Qt || a === null || Ge(a, a.return)), o & 4)
          if (o = a !== null ? a.memoizedState : null, i = t.memoizedState, a === null)
            if (i === null)
              if (t.stateNode === null)
                if (je)
                  t.stateNode = ag(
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
                        a = o.getElementsByTagName("title")[0], (!a || a[It] || a[Me] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = o.createElement(e), o.head.insertBefore(
                          a,
                          o.querySelector("head > title")
                        )), Ve(a, e, i), a[Me] = t, ge(a), e = a;
                        break t;
                      case "link":
                        if (r = Og(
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
                        a = o.createElement(e), Ve(a, e, i), o.head.appendChild(a);
                        break;
                      case "meta":
                        if (r = Og(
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
                        a = o.createElement(e), Ve(a, e, i), o.head.appendChild(a);
                        break;
                      default:
                        throw Error(p(468, e));
                    }
                    a[Me] = t, ge(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                je || Ch(r, t.type, t.stateNode);
            else
              t.stateNode = Ag(
                r,
                i,
                t.memoizedProps
              );
          else
            o !== i ? (o === null ? (e = a.stateNode, e === null || Qt || e.parentNode.removeChild(e)) : o.count--, i === null ? je || Ch(r, t.type, t.stateNode) : Ag(r, i, t.memoizedProps)) : i === null && t.stateNode !== null && Bf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        on(e, t, i), rn(t), o & 512 && (Qt || a === null || Ge(a, a.return)), a !== null && o & 4 && Bf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (r = _i, _i = !1, on(e, t, i), _i = r, rn(t), o & 512 && (Qt || a === null || Ge(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            hn(e, ""), Ut = !0;
          } catch (B) {
            Ft(t, t.return, B);
          }
        }
        o & 4 && t.stateNode != null && (e = t.memoizedProps, Bf(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), o & 1024 && (Yf = !0);
        break;
      case 6:
        if (on(e, t, i), rn(t), o & 4) {
          if (t.stateNode === null)
            throw Error(p(162));
          e = t.memoizedProps, i = t.stateNode;
          try {
            i.nodeValue = e, Ut = !0;
          } catch (B) {
            Ft(t, t.return, B);
          }
        }
        break;
      case 3:
        if (Ut = !1, Iu = null, r = ti, ti = ls(e.containerInfo), on(e, t, i), ti = r, rn(t), o & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Yo(e.containerInfo);
          } catch (B) {
            Ft(t, t.return, B);
          }
        Yf && (Yf = !1, Sp(t)), Ut = !1;
        break;
      case 4:
        o = _i, _i = je, a = na(), r = ti, ti = ls(
          t.stateNode.containerInfo
        ), on(e, t, i), rn(t), ti = r, Ut && Jr && (Nu = !0), Ut = a, _i = o;
        break;
      case 12:
        on(e, t, i), rn(t);
        break;
      case 31:
        on(e, t, i), rn(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Du(t, e)));
        break;
      case 13:
        on(e, t, i), rn(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ju = We()), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Du(t, e)));
        break;
      case 22:
        r = t.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var g = je, y = Qt, C = _i;
        je = g || r, _i = C || r, Qt = y || f, on(e, t, i), Qt = y, _i = C, je = g, rn(t), o & 8192 && (e = t.stateNode, e._visibility = r ? e._visibility & -2 : e._visibility | 1, !r || a === null || f || je || Qt || (e = f || Qt, i = je, a = Qt, je = r || je, Qt = e, La(t, 2), je = i, Qt = a), !r && _i || Vf(t, r)), o & 4 && (e = t.updateQueue, e !== null && (i = e.retryQueue, i !== null && (e.retryQueue = null, Du(t, i))));
        break;
      case 19:
        on(e, t, i), rn(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Du(t, e)));
        break;
      case 30:
        o & 512 && (Qt || a === null || Ge(a, a.return)), o = na(), r = Jr, f = (i & 335544064) === i, g = t.memoizedProps, Jr = f && h(
          g.default,
          g.update
        ) !== "none", on(e, t, i), rn(t), f && a !== null && Ut && (t.flags |= 4), Jr = r, Ut = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && (Qt || a === null || Ge(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        on(e, t, i), rn(t);
    }
  }
  function rn(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var i, a = t.return; a !== null; ) {
          if (op(a)) {
            i = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var o = t.return; o !== null; ) {
          if (Df(o)) {
            var r = o.stateNode;
            a === null ? a = [r] : a.push(r);
          }
          if (Lf(o)) break;
          o = o.return;
        }
        var f = a;
        if (i == null) throw Error(p(160));
        switch (i.tag) {
          case 27:
            var g = i.stateNode, y = jf(t);
            Au(
              t,
              y,
              g,
              f
            );
            break;
          case 5:
            var C = i.stateNode;
            i.flags & 32 && (hn(C, ""), i.flags &= -33);
            var B = jf(t);
            Au(
              t,
              B,
              C,
              f
            );
            break;
          case 3:
          case 4:
            var X = i.stateNode.containerInfo, O = jf(t);
            Uf(
              t,
              O,
              X,
              f
            );
            break;
          default:
            throw Error(p(161));
        }
      } catch (R) {
        Ft(t, t.return, R);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Sp(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Sp(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, qo = !0, e.reset(), qo = !1), t = t.sibling;
      }
  }
  function zo(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Tp(e, t), e = e.sibling;
    else dp(e);
  }
  function Tp(t, e) {
    var i = t.alternate;
    if (i === null) Zf(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Gf = yi = !1, up(), zo(e, t), !yi && !Nu) {
            if (t = gi, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                i = t[a];
                var o = t[a + 1];
                cg(i, t[a + 2]), i = i.ownerDocument.documentElement, i !== null && i.animate(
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
            )), Gf = !0;
          }
          gi = null;
          break;
        case 5:
          zo(e, t);
          break;
        case 4:
          a = yi, yi = !1, zo(e, t), yi && (Nu = !0), yi = a;
          break;
        case 22:
          t.memoizedState === null && (i.memoizedState !== null ? Zf(t, !1) : zo(e, t));
          break;
        case 30:
          a = yi, o = up(), yi = !1, zo(e, t), yi && (t.flags |= 4);
          var r = t.memoizedProps, f = t.stateNode;
          e = s(r, f), f = s(i.memoizedProps, f);
          var g = h(r.default, r.update);
          g === "none" ? e = !1 : (r = i.memoizedState, i.memoizedState = null, i = t.child, gn = 0, e = qf(
            t,
            i,
            e,
            f,
            g,
            r,
            !0
          ), gn !== (r === null ? 0 : r.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Lo(
            t,
            t.memoizedProps.onUpdate
          ), gi = o) : o !== null && (o.push.apply(o, gi), gi = o), yi = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          zo(e, t);
      }
  }
  function bi(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        pp(t, e.alternate, e), e = e.sibling;
  }
  function La(t, e) {
    for (t = t.child; t !== null; ) {
      var i = t, a = e;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Na(4, i, i.return), La(
            i,
            a
          );
          break;
        case 1:
          Ge(i, i.return);
          var o = i.stateNode;
          typeof o.componentWillUnmount == "function" && ap(
            i,
            i.return,
            o
          ), La(
            i,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Sg(
            i.stateNode,
            i.type,
            i.memoizedProps
          );
        case 5:
          Ge(i, i.return), i.tag !== 5 && i.tag !== 27 || Kr(i), La(
            i,
            a
          );
          break;
        case 6:
          Kr(i);
          break;
        case 26:
          Ge(i, i.return), o = i.stateNode, i.memoizedState !== null || o === null || Qt || o.parentNode.removeChild(o), La(
            i,
            a
          );
          break;
        case 22:
          i.memoizedState === null && La(
            i,
            a
          );
          break;
        case 30:
          Ge(i, i.return), La(
            i,
            a
          );
          break;
        case 7:
          Ge(i, i.return);
        default:
          La(
            i,
            a
          );
      }
      t = t.sibling;
    }
  }
  function ei(t, e, i) {
    for (i = (e.subtreeFlags & 8772) !== 0 ? i : i & -2, e = e.child; e !== null; ) {
      var a = e.alternate, o = t, r = e, f = r.flags, g = (i & 1) !== 0;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          ei(
            o,
            r,
            i
          ), Ir(4, r);
          break;
        case 1:
          if (ei(
            o,
            r,
            i
          ), a = r, o = a.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (B) {
              Ft(a, a.return, B);
            }
          if (a = r, o = a.updateQueue, o !== null) {
            var y = a.stateNode;
            try {
              var C = o.shared.hiddenCallbacks;
              if (C !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < C.length; o++)
                  Vd(C[o], y);
            } catch (B) {
              Ft(a, a.return, B);
            }
          }
          g && f & 64 && ip(r), pi(r, r.return);
          break;
        case 27:
          (i & 2) !== 0 && rp(r);
        case 5:
          r.tag !== 5 && r.tag !== 27 || lp(r), ei(
            o,
            r,
            i
          ), g && a === null && f & 4 && Rf(r), pi(r, r.return);
          break;
        case 6:
          lp(r);
          break;
        case 26:
          y = r.stateNode, r.memoizedState !== null || y === null || je || Ch(
            ls(y.ownerDocument),
            r.type,
            y
          ), ei(
            o,
            r,
            i
          ), g && a === null && f & 4 && Rf(r), pi(r, r.return);
          break;
        case 12:
          ei(
            o,
            r,
            i
          );
          break;
        case 31:
          ei(
            o,
            r,
            i
          ), g && f & 4 && yp(o, r);
          break;
        case 13:
          ei(
            o,
            r,
            i
          ), g && f & 4 && bp(o, r);
          break;
        case 22:
          r.memoizedState === null && ei(
            o,
            r,
            i
          ), pi(r, r.return);
          break;
        case 30:
          ei(
            o,
            r,
            i
          ), pi(r, r.return);
          break;
        case 7:
          pi(r, r.return);
        default:
          ei(
            o,
            r,
            i
          );
      }
      e = e.sibling;
    }
  }
  function Qf(t, e) {
    var i = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== i && (t != null && t.refCount++, i != null && Br(i));
  }
  function If(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Br(t));
  }
  function Yn(t, e, i, a) {
    var o = (i & 335544064) === i;
    if (e.subtreeFlags & (o ? 10262 : 10256))
      for (e = e.child; e !== null; )
        wp(
          t,
          e,
          i,
          a
        ), e = e.sibling;
    else o && hp(e);
  }
  function wp(t, e, i, a) {
    var o = (i & 335544064) === i;
    o && e.alternate === null && e.return !== null && e.return.alternate !== null && Cu(e);
    var r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Yn(
          t,
          e,
          i,
          a
        ), r & 2048 && Ir(9, e);
        break;
      case 1:
        Yn(
          t,
          e,
          i,
          a
        );
        break;
      case 3:
        Yn(
          t,
          e,
          i,
          a
        ), o && Gf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), r & 2048 && (r = null, e.alternate !== null && (r = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== r && (e.refCount++, r != null && Br(r)));
        break;
      case 12:
        if (r & 2048) {
          Yn(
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
          } catch (C) {
            Ft(e, e.return, C);
          }
        } else
          Yn(
            t,
            e,
            i,
            a
          );
        break;
      case 31:
        Yn(
          t,
          e,
          i,
          a
        );
        break;
      case 13:
        Yn(
          t,
          e,
          i,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = e.stateNode, g = e.alternate, e.memoizedState !== null ? (o && g !== null && g.memoizedState === null && Cu(g), f._visibility & 2 ? Yn(
          t,
          e,
          i,
          a
        ) : Fr(
          t,
          e
        )) : (o && g !== null && g.memoizedState !== null && Cu(e), f._visibility & 2 ? Yn(
          t,
          e,
          i,
          a
        ) : (f._visibility |= 2, Eo(
          t,
          e,
          i,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), r & 2048 && Qf(g, e);
        break;
      case 24:
        Yn(
          t,
          e,
          i,
          a
        ), r & 2048 && If(e.alternate, e);
        break;
      case 30:
        o && (r = e.alternate, r !== null && (vi(r.child, !0), vi(e.child, !0))), Yn(
          t,
          e,
          i,
          a
        );
        break;
      default:
        Yn(
          t,
          e,
          i,
          a
        );
    }
  }
  function Eo(t, e, i, a, o) {
    for (o = o && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var r = t, f = e, g = i, y = a, C = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Eo(
            r,
            f,
            g,
            y,
            o
          ), Ir(8, f);
          break;
        case 23:
          break;
        case 22:
          var B = f.stateNode;
          f.memoizedState !== null ? B._visibility & 2 ? Eo(
            r,
            f,
            g,
            y,
            o
          ) : Fr(
            r,
            f
          ) : (B._visibility |= 2, Eo(
            r,
            f,
            g,
            y,
            o
          )), o && C & 2048 && Qf(
            f.alternate,
            f
          );
          break;
        case 24:
          Eo(
            r,
            f,
            g,
            y,
            o
          ), o && C & 2048 && If(f.alternate, f);
          break;
        default:
          Eo(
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
  function Fr(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var i = t, a = e, o = a.flags;
        switch (a.tag) {
          case 22:
            Fr(i, a), o & 2048 && Qf(
              a.alternate,
              a
            );
            break;
          case 24:
            Fr(i, a), o & 2048 && If(a.alternate, a);
            break;
          default:
            Fr(i, a);
        }
        e = e.sibling;
      }
  }
  var Ml = 8192;
  function Cl(t, e, i) {
    if (t.subtreeFlags & Ml)
      for (t = t.child; t !== null; )
        zp(
          t,
          e,
          i
        ), t = t.sibling;
  }
  function zp(t, e, i) {
    switch (t.tag) {
      case 26:
        Cl(
          t,
          e,
          i
        ), t.flags & Ml && (t.memoizedState !== null ? ay(
          i,
          ti,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Lg(i, t)));
        break;
      case 5:
        Cl(
          t,
          e,
          i
        ), t.flags & Ml && (t = t.stateNode, (e & 335544128) === e && Lg(i, t));
        break;
      case 3:
      case 4:
        var a = ti;
        ti = ls(t.stateNode.containerInfo), Cl(
          t,
          e,
          i
        ), ti = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ml, Ml = 16777216, Cl(
          t,
          e,
          i
        ), Ml = a) : Cl(
          t,
          e,
          i
        ));
        break;
      case 30:
        if ((t.flags & Ml) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var o = t.stateNode;
          o.paired = null, wn === null && (wn = /* @__PURE__ */ new Map()), wn.set(a, o);
        }
        Cl(
          t,
          e,
          i
        );
        break;
      default:
        Cl(
          t,
          e,
          i
        );
    }
  }
  function Ep(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Wr(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var i = 0; i < e.length; i++) {
          var a = e[i];
          Ue = a, Op(
            a,
            t
          );
        }
      Ep(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Ap(t), t = t.sibling;
  }
  function Ap(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Wr(t), t.flags & 2048 && Na(9, t, t.return);
        break;
      case 3:
        Wr(t);
        break;
      case 12:
        Wr(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ru(t)) : Wr(t);
        break;
      default:
        Wr(t);
    }
  }
  function Ru(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var i = 0; i < e.length; i++) {
          var a = e[i];
          Ue = a, Op(
            a,
            t
          );
        }
      Ep(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Na(8, e, e.return), Ru(e);
          break;
        case 22:
          i = e.stateNode, i._visibility & 2 && (i._visibility &= -3, Ru(e));
          break;
        default:
          Ru(e);
      }
      t = t.sibling;
    }
  }
  function Op(t, e) {
    for (; Ue !== null; ) {
      var i = Ue;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Na(8, i, e);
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
      if (a = i.child, a !== null) a.return = i, Ue = a;
      else
        t: for (i = t; Ue !== null; ) {
          a = Ue;
          var o = a.sibling, r = a.return;
          if (vp(a), a === i) {
            Ue = null;
            break t;
          }
          if (o !== null) {
            o.return = r, Ue = o;
            break t;
          }
          Ue = r;
        }
    }
  }
  var $0 = {
    getCacheForType: function(t) {
      var e = Pe(ze), i = e.data.get(t);
      return i === void 0 && (i = t(), e.data.set(t, i)), i;
    },
    cacheSignal: function() {
      return Pe(ze).controller.signal;
    }
  }, t_ = typeof WeakMap == "function" ? WeakMap : Map, Xt = 0, ie = null, Rt = null, Zt = 0, Jt = 0, zn = null, Da = !1, Ao = !1, Kf = !1, Yi = 0, ye = 0, Ra = 0, Nl = 0, Bu = 0, En = 0, Oo = 0, $r = null, _n = null, Jf = !1, ju = 0, Mp = 0, Uu = 1 / 0, Zu = null, Ba = null, de = 0, ni = null, Ll = null, xi = 0, Ff = 0, Wf = null, Cp = null, Mo = null, Co = null, No = null, ts = 0, Hu = null;
  function An() {
    return (Xt & 2) !== 0 && Zt !== 0 ? Zt & -Zt : ut.T !== null ? sh() : Os();
  }
  function Np() {
    if (En === 0)
      if ((Zt & 536870912) === 0 || Nt) {
        var t = tl;
        tl <<= 1, (tl & 3932160) === 0 && (tl = 262144), En = t;
      } else En = 536870912;
    return t = qe.current, t !== null && (t.flags |= 32), En;
  }
  function Lo(t, e) {
    if (e != null) {
      var i = t.stateNode, a = i.ref;
      a === null && (a = i.ref = fg(
        s(t.memoizedProps, i)
      )), Co === null && (Co = []), Co.push(e.bind(null, a));
    }
  }
  function yn(t, e, i) {
    (t === ie && (Jt === 2 || Jt === 9) || t.cancelPendingCommit !== null) && (Do(t, 0), ja(
      t,
      Zt,
      En,
      !1
    )), il(t, i), ((Xt & 2) === 0 || t !== ie) && (t === ie && ((Xt & 2) === 0 && (Nl |= i), ye === 4 && ja(
      t,
      Zt,
      En,
      !1
    )), Si(t));
  }
  function Lp(t, e, i) {
    if ((Xt & 6) !== 0) throw Error(p(327));
    var a = !i && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ai(t, e), o = a ? i_(t, e) : th(t, e, !0), r = a;
    do {
      if (o === 0) {
        Ao && !a && ja(t, e, 0, !1);
        break;
      } else {
        if (i = t.current.alternate, r && !e_(i)) {
          o = th(t, e, !1), r = !1;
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
              o = $r;
              var y = g.current.memoizedState.isDehydrated;
              if (y && (Do(g, f).flags |= 256), f = th(
                g,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Kf && !y) {
                  g.errorRecoveryDisabledLanes |= r, Nl |= r, o = 4;
                  break t;
                }
                r = _n, _n = o, r !== null && (_n === null ? _n = r : _n.push.apply(
                  _n,
                  r
                ));
              }
              o = f;
            }
            if (r = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          Do(t, 0), ja(t, e, 0, !0);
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
              ja(
                a,
                e,
                En,
                !Da
              );
              break t;
            case 2:
              _n = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(p(329));
          }
          if ((e & 62914560) === e && (o = ju + 300 - We(), 10 < o)) {
            if (ja(
              a,
              e,
              En,
              !Da
            ), nl(a, 0, !0) !== 0) break t;
            xi = e, a.timeoutHandle = yh(
              Dp.bind(
                null,
                a,
                i,
                _n,
                Zu,
                Jf,
                e,
                En,
                Nl,
                Oo,
                Da,
                r,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break t;
          }
          Dp(
            a,
            i,
            _n,
            Zu,
            Jf,
            e,
            En,
            Nl,
            Oo,
            Da,
            r,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Si(t);
  }
  function Dp(t, e, i, a, o, r, f, g, y, C, B, X, O, R) {
    t.timeoutHandle = -1;
    var et = e.subtreeFlags, rt = (r & 335544064) === r;
    if (X = null, (rt || et & 8192 || (et & 16785408) === 16785408) && (X = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Sn
    }, wn = null, zp(
      e,
      r,
      X
    ), rt && (et = X, rt = t.containerInfo, rt = (rt.nodeType === 9 ? rt : rt.ownerDocument).__reactViewTransition, rt != null && (et.count++, et.waitingForViewTransition = !0, et = ss.bind(et), rt.finished.then(et, et))), et = (r & 62914560) === r ? ju - We() : (r & 4194048) === r ? Mp - We() : 0, et = ly(
      X,
      et
    ), et !== null)) {
      xi = r, t.cancelPendingCommit = et(
        Pp.bind(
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
          C,
          B,
          X,
          null,
          O,
          R
        )
      ), ja(t, r, f, !C);
      return;
    }
    Pp(
      t,
      e,
      r,
      i,
      a,
      o,
      f,
      g,
      y,
      C,
      B,
      X
    );
  }
  function e_(t) {
    for (var e = t; ; ) {
      var i = e.tag;
      if ((i === 0 || i === 11 || i === 15) && e.flags & 16384 && (i = e.updateQueue, i !== null && (i = i.stores, i !== null)))
        for (var a = 0; a < i.length; a++) {
          var o = i[a], r = o.getSnapshot;
          o = o.value;
          try {
            if (!an(r(), o)) return !1;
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
  function ja(t, e, i, a) {
    e = nr(t, e), e &= ~Bu, e &= ~Nl, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var o = e; 0 < o; ) {
      var r = 31 - $e(o), f = 1 << r;
      a[r] = -1, o &= ~f;
    }
    i !== 0 && Es(t, i, e);
  }
  function ku() {
    return (Xt & 6) === 0 ? (es(0), !1) : !0;
  }
  function $f() {
    if (Rt !== null) {
      if (Jt === 0)
        var t = Rt.return;
      else
        t = Rt, Ui = yl = null, rf(t), yo = null, Zr = 0, t = Rt;
      for (; t !== null; )
        np(t.alternate, t), t = t.return;
      Rt = null;
    }
  }
  function Do(t, e) {
    var i = t.timeoutHandle;
    return i !== -1 && (t.timeoutHandle = -1, z_(i)), i = t.cancelPendingCommit, i !== null && (t.cancelPendingCommit = null, i()), xi = 0, $f(), ie = t, Rt = i = Wn(t.current, null), Zt = e, Jt = 0, zn = null, Da = !1, Ao = Ai(t, e), Kf = !1, Oo = En = Bu = Nl = Ra = ye = 0, _n = $r = null, Jf = !1, Yi = nr(t, e), Q(), i;
  }
  function Rp(t, e) {
    zt = null, ut.H = yu, e === _o || e === lu ? (e = Pd(), Jt = 3) : e === Qc ? (e = Pd(), Jt = 4) : Jt = e === Sf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, zn = e, Rt === null && (ye = 1, bu(
      t,
      pn(e, t.current)
    ));
  }
  function Bp() {
    var t = qe.current;
    return t === null ? !0 : (Zt & 4194048) === Zt ? Je === null : (Zt & 62914560) === Zt || (Zt & 536870912) !== 0 ? t === Je : !1;
  }
  function jp() {
    var t = ut.H;
    return ut.H = yu, t === null ? yu : t;
  }
  function Up() {
    var t = ut.A;
    return ut.A = $0, t;
  }
  function Pu() {
    ye = 4, Da || (Zt & 4194048) !== Zt && qe.current !== null || (Ao = !0), (Ra & 134217727) === 0 && (Nl & 134217727) === 0 || ie === null || ja(
      ie,
      Zt,
      En,
      !1
    );
  }
  function th(t, e, i) {
    var a = Xt;
    Xt |= 2;
    var o = jp(), r = Up();
    (ie !== t || Zt !== e) && (Zu = null, Do(t, e)), e = !1;
    var f = ye;
    t: do
      try {
        if (Jt !== 0 && Rt !== null) {
          var g = Rt, y = zn;
          switch (Jt) {
            case 8:
              $f(), f = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              qe.current === null && (e = !0);
              var C = Jt;
              if (Jt = 0, zn = null, Ro(t, g, y, C), i && Ao) {
                f = 0;
                break t;
              }
              break;
            default:
              C = Jt, Jt = 0, zn = null, Ro(t, g, y, C);
          }
        }
        n_(), f = ye;
        break;
      } catch (B) {
        Rp(t, B);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Ui = yl = null, Xt = a, ut.H = o, ut.A = r, Rt === null && (ie = null, Zt = 0, Q()), f;
  }
  function n_() {
    for (; Rt !== null; ) Zp(Rt);
  }
  function i_(t, e) {
    var i = Xt;
    Xt |= 2;
    var a = jp(), o = Up();
    ie !== t || Zt !== e ? (Zu = null, Uu = We() + 500, Do(t, e)) : Ao = Ai(
      t,
      e
    );
    t: do
      try {
        if (Jt !== 0 && Rt !== null) {
          e = Rt;
          var r = zn;
          e: switch (Jt) {
            case 1:
              Jt = 0, zn = null, Ro(t, e, r, 1);
              break;
            case 2:
            case 9:
              if (Hd(r)) {
                Jt = 0, zn = null, Hp(e);
                break;
              }
              e = function() {
                Jt !== 2 && Jt !== 9 || ie !== t || (Jt = 7), Si(t);
              }, r.then(e, e);
              break t;
            case 3:
              Jt = 7;
              break t;
            case 4:
              Jt = 5;
              break t;
            case 7:
              Hd(r) ? (Jt = 0, zn = null, Hp(e)) : (Jt = 0, zn = null, Ro(t, e, r, 7));
              break;
            case 5:
              var f = null;
              switch (Rt.tag) {
                case 26:
                  f = Rt.memoizedState;
                case 5:
                case 27:
                  var g = Rt;
                  if (f ? Cg(f) : g.stateNode.complete) {
                    Jt = 0, zn = null;
                    var y = g.sibling;
                    if (y !== null) Rt = y;
                    else {
                      var C = g.return;
                      C !== null ? (Rt = C, qu(C)) : Rt = null;
                    }
                    break e;
                  }
              }
              Jt = 0, zn = null, Ro(t, e, r, 5);
              break;
            case 6:
              Jt = 0, zn = null, Ro(t, e, r, 6);
              break;
            case 8:
              $f(), ye = 6;
              break t;
            default:
              throw Error(p(462));
          }
        }
        a_();
        break;
      } catch (B) {
        Rp(t, B);
      }
    while (!0);
    return Ui = yl = null, ut.H = a, ut.A = o, Xt = i, Rt !== null ? 0 : (ie = null, Zt = 0, Q(), ye);
  }
  function a_() {
    for (; Rt !== null && !Wa(); )
      Zp(Rt);
  }
  function Zp(t) {
    var e = tp(t.alternate, t, Yi);
    t.memoizedProps = t.pendingProps, e === null ? qu(t) : Rt = e;
  }
  function Hp(t) {
    var e = t, i = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Qm(
          i,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Zt
        );
        break;
      case 11:
        e = Qm(
          i,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Zt
        );
        break;
      case 5:
        rf(e);
        var a = e;
        a === Be && (Nt ? (tu(a), a.tag === 5 && a.stateNode != null && (ae = a.stateNode)) : (tu(a), Nt = !0));
      default:
        np(i, e), e = Rt = Fs(e, Yi), e = tp(i, e, Yi);
    }
    t.memoizedProps = t.pendingProps, e === null ? qu(t) : Rt = e;
  }
  function Ro(t, e, i, a) {
    Ui = yl = null, rf(e), yo = null, Zr = 0;
    var o = e.return;
    try {
      if (V0(
        t,
        o,
        e,
        i,
        Zt
      )) {
        ye = 1, bu(
          t,
          pn(i, t.current)
        ), Rt = null;
        return;
      }
    } catch (r) {
      if (o !== null) throw Rt = o, r;
      ye = 1, bu(
        t,
        pn(i, t.current)
      ), Rt = null;
      return;
    }
    e.flags & 32768 ? (Nt || a === 1 ? t = !0 : Ao || (Zt & 536870912) !== 0 ? t = !1 : (Da = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = qe.current, a !== null && a.tag === 13 && (a.flags |= 16384))), kp(e, t)) : qu(e);
  }
  function qu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        kp(
          e,
          Da
        );
        return;
      }
      t = e.return;
      var i = K0(
        e.alternate,
        e,
        Yi
      );
      if (i !== null) {
        Rt = i;
        return;
      }
      if (e = e.sibling, e !== null) {
        Rt = e;
        return;
      }
      Rt = e = t;
    } while (e !== null);
    ye === 0 && (ye = 5);
  }
  function kp(t, e) {
    do {
      var i = J0(t.alternate, t);
      if (i !== null) {
        i.flags &= 32767, Rt = i;
        return;
      }
      if (i = t.return, i !== null && (i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null), !e && (t = t.sibling, t !== null)) {
        Rt = t;
        return;
      }
      Rt = t = i;
    } while (t !== null);
    ye = 6, Rt = null;
  }
  function Pp(t, e, i, a, o, r, f, g, y, C, B, X) {
    t.cancelPendingCommit = null;
    do
      Yu();
    while (de !== 0);
    if ((Xt & 6) !== 0) throw Error(p(327));
    if (e !== null) {
      if (e === t.current) throw Error(p(177));
      t === ie && (Rt = ie = null, Zt = 0), Ll = e, ni = t, xi = i, Wf = o, Cp = a, l_(
        t,
        e,
        i,
        f,
        g,
        y,
        X
      );
    }
  }
  function l_(t, e, i, a, o, r, f) {
    var g = e.lanes | e.childLanes;
    if (Ff = g, g |= U, wc(
      t,
      i,
      g,
      a,
      o,
      r
    ), Co = null, (i & 335544064) === i ? (No = D0(t), a = 10262) : (No = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, f_(Yl, function() {
      return ah(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Ou = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = ut.T, ut.T = null, o = _t.p, _t.p = 2, r = Xt, Xt |= 4;
      try {
        F0(t, e, i);
      } finally {
        Xt = r, _t.p = o, ut.T = a;
      }
    }
    de = 1, Ou ? Mo = N_(
      f,
      t.containerInfo,
      No,
      eh,
      nh,
      r_,
      ih,
      ah,
      o_
    ) : (eh(), nh(), ih());
  }
  function o_(t) {
    if (de !== 0) {
      var e = ni.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function r_() {
    de === 3 && (de = 0, Tp(Ll, ni), de = 4);
  }
  function eh() {
    if (de === 1) {
      de = 0;
      var t = ni, e = Ll, i = xi, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = ut.T, ut.T = null;
        var o = _t.p;
        _t.p = 2;
        var r = Xt;
        Xt |= 4;
        try {
          Jr = Nu = !1, xp(e, t, i), i = gh;
          var f = zr(t.containerInfo), g = i.focusedElem, y = i.selectionRange;
          if (f !== g && g && g.ownerDocument && Li(
            g.ownerDocument.documentElement,
            g
          )) {
            if (y !== null && fo(g)) {
              var C = y.start, B = y.end;
              if (B === void 0 && (B = C), "selectionStart" in g)
                g.selectionStart = C, g.selectionEnd = Math.min(
                  B,
                  g.value.length
                );
              else {
                var X = g.ownerDocument || document, O = X && X.defaultView || window;
                if (O.getSelection) {
                  var R = O.getSelection(), et = g.textContent.length, rt = Math.min(y.start, et), Et = y.end === void 0 ? rt : Math.min(y.end, et);
                  !R.extend && rt > Et && (f = Et, Et = rt, rt = f);
                  var M = Qs(
                    g,
                    rt
                  ), w = Qs(
                    g,
                    Et
                  );
                  if (M && w && (R.rangeCount !== 1 || R.anchorNode !== M.node || R.anchorOffset !== M.offset || R.focusNode !== w.node || R.focusOffset !== w.offset)) {
                    var D = X.createRange();
                    D.setStart(M.node, M.offset), R.removeAllRanges(), rt > Et ? (R.addRange(D), R.extend(w.node, w.offset)) : (D.setEnd(w.node, w.offset), R.addRange(D));
                  }
                }
              }
            }
            for (X = [], R = g; R = R.parentNode; )
              R.nodeType === 1 && X.push({
                element: R,
                left: R.scrollLeft,
                top: R.scrollTop
              });
            for (typeof g.focus == "function" && g.focus(), g = 0; g < X.length; g++) {
              var G = X[g];
              G.element.scrollLeft = G.left, G.element.scrollTop = G.top;
            }
          }
          qo = !!ph, gh = ph = null;
        } finally {
          Xt = r, _t.p = o, ut.T = a;
        }
      }
      t.current = e, de = 2;
    }
  }
  function nh() {
    if (de === 2) {
      de = 0;
      var t = ni, e = Ll, i = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || i) {
        i = ut.T, ut.T = null;
        var a = _t.p;
        _t.p = 2;
        var o = Xt;
        Xt |= 4;
        try {
          pp(t, e.alternate, e);
        } finally {
          Xt = o, _t.p = a, ut.T = i;
        }
      }
      de = 3;
    }
  }
  function ih() {
    if (de === 4 || de === 3) {
      de = 0;
      var t = Mo;
      Mo = null, _c();
      var e = ni, i = Ll, a = xi, o = Cp, r = (a & 335544064) === a ? 10262 : 10256;
      if ((i.subtreeFlags & r) !== 0 || (i.flags & r) !== 0 ? de = 5 : (de = 0, Ll = ni = null, qp(e, e.pendingLanes)), r = e.pendingLanes, r === 0 && (Ba = null), or(a), i = i.stateNode, Ze && typeof Ze.onCommitFiberRoot == "function")
        try {
          Ze.onCommitFiberRoot(
            $a,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        i = ut.T, r = _t.p, _t.p = 2, ut.T = null;
        try {
          for (var f = e.onRecoverableError, g = 0; g < o.length; g++) {
            var y = o[g];
            f(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          ut.T = i, _t.p = r;
        }
      }
      if (o = Co, f = No, No = null, o !== null && (Co = null, f === null && (f = []), t !== null))
        for (y = 0; y < o.length; y++)
          i = (0, o[y])(
            f
          ), i !== void 0 && t.finished.finally(i);
      (xi & 3) !== 0 && Yu(), Si(e), r = e.pendingLanes, (a & 261930) !== 0 && (r & 42) !== 0 ? e === Hu ? ts++ : (ts = 0, Hu = e) : (ts = 0, Hu = null), es(0);
    }
  }
  function qp(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Br(e)));
  }
  function Yu() {
    return Mo !== null && (Mo.skipTransition(), Mo = null), eh(), nh(), ih(), ah();
  }
  function ah() {
    if (de !== 5) return !1;
    var t = ni, e = Ff;
    Ff = 0;
    var i = or(xi), a = ut.T, o = _t.p;
    try {
      _t.p = 32 > i ? 32 : i, ut.T = null, i = Wf, Wf = null;
      var r = ni, f = xi;
      if (de = 0, Ll = ni = null, xi = 0, (Xt & 6) !== 0) throw Error(p(331));
      var g = Xt;
      if (Xt |= 4, Ap(r.current), wp(
        r,
        r.current,
        f,
        i
      ), Xt = g, es(0, !1), Ze && typeof Ze.onPostCommitFiberRoot == "function")
        try {
          Ze.onPostCommitFiberRoot($a, r);
        } catch {
        }
      return !0;
    } finally {
      _t.p = o, ut.T = a, qp(t, e);
    }
  }
  function Yp(t, e, i) {
    e = pn(i, e), e = xf(t.stateNode, e, 2), t = Aa(t, e, 2), t !== null && (il(t, 2), Si(t));
  }
  function Ft(t, e, i) {
    if (t.tag === 3)
      Yp(t, t, i);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Yp(
            e,
            t,
            i
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ba === null || !Ba.has(a))) {
            t = pn(i, t), i = Hm(2), a = Aa(e, i, 2), a !== null && (km(
              i,
              a,
              e,
              t
            ), il(a, 2), Si(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function lh(t, e, i) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new t_();
      var o = /* @__PURE__ */ new Set();
      a.set(e, o);
    } else
      o = a.get(e), o === void 0 && (o = /* @__PURE__ */ new Set(), a.set(e, o));
    o.has(i) || (Kf = !0, o.add(i), t = s_.bind(null, t, e, i), e.then(t, t));
  }
  function s_(t, e, i) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & i, t.warmLanes &= ~i, ie === t && (Zt & i) === i && ((ye === 4 || ye === 3 && (Zt & 62914560) === Zt && 300 > We() - ju) && (Xt & 2) === 0 ? Do(t, 0) : Bu |= i, Oo === Zt && (Oo = 0)), Si(t);
  }
  function Gp(t, e) {
    e === 0 && (e = ir()), t = Tt(t, e), t !== null && (il(t, e), Si(t));
  }
  function u_(t) {
    var e = t.memoizedState, i = 0;
    e !== null && (i = e.retryLane), Gp(t, i);
  }
  function c_(t, e) {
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
    a !== null && a.delete(e), Gp(t, i);
  }
  function f_(t, e) {
    return ql(t, e);
  }
  var Bo = null, jo = null, oh = !1, Gu = !1, rh = !1, Ua = 0;
  function Si(t) {
    t !== jo && t.next === null && (jo === null ? Bo = jo = t : jo = jo.next = t), Gu = !0, oh || (oh = !0, d_());
  }
  function es(t, e) {
    if (!rh && Gu) {
      rh = !0;
      do
        for (var i = !1, a = Bo; a !== null; ) {
          if (t !== 0) {
            var o = a.pendingLanes;
            if (o === 0) var r = 0;
            else {
              var f = a.suspendedLanes, g = a.pingedLanes;
              r = (1 << 31 - $e(42 | t) + 1) - 1, r &= o & ~(f & ~g), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (i = !0, Ip(a, r));
          } else
            r = Zt, r = nl(
              a,
              a === ie ? r : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (r & 3) === 0 || Ai(a, r) || (i = !0, Ip(a, r));
          a = a.next;
        }
      while (i);
      rh = !1;
    }
  }
  function h_() {
    Vp();
  }
  function Vp() {
    Gu = oh = !1;
    var t = 0;
    Ua !== 0 && w_() && (t = Ua);
    for (var e = We(), i = null, a = Bo; a !== null; ) {
      var o = a.next, r = Xp(a, e);
      r === 0 ? (a.next = null, i === null ? Bo = o : i.next = o, o === null && (jo = i)) : (i = a, (t !== 0 || (r & 3) !== 0) && (Gu = !0)), a = o;
    }
    de !== 0 && de !== 5 || es(t), Ua !== 0 && (Ua = 0);
  }
  function Xp(t, e) {
    for (var i = t.suspendedLanes, a = t.pingedLanes, o = t.expirationTimes, r = t.pendingLanes & -62914561; 0 < r; ) {
      var f = 31 - $e(r), g = 1 << f, y = o[f];
      y === -1 ? ((g & i) === 0 || (g & a) !== 0) && (o[f] = $i(g, e)) : y <= e && (t.expiredLanes |= g), r &= ~g;
    }
    if (e = ie, i = Zt, i = nl(
      t,
      t === e ? i : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, i === 0 || t === e && (Jt === 2 || Jt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && $o(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((i & 3) === 0 || Ai(t, i)) {
      if (e = i & -i, e === t.callbackPriority) return e;
      switch (a !== null && $o(a), or(i)) {
        case 2:
        case 8:
          i = er;
          break;
        case 32:
          i = Yl;
          break;
        case 268435456:
          i = zs;
          break;
        default:
          i = Yl;
      }
      return a = Qp.bind(null, t), i = ql(i, a), t.callbackPriority = e, t.callbackNode = i, e;
    }
    return a !== null && a !== null && $o(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Qp(t, e) {
    if (de !== 0 && de !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var i = t.callbackNode;
    if (Yu() && t.callbackNode !== i)
      return null;
    var a = Zt;
    return a = nl(
      t,
      t === ie ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Lp(t, a, e), Xp(t, We()), t.callbackNode != null && t.callbackNode === i ? Qp.bind(null, t) : null);
  }
  function Ip(t, e) {
    if (Yu()) return null;
    Lp(t, e, !0);
  }
  function d_() {
    E_(function() {
      (Xt & 6) !== 0 ? ql(
        tr,
        h_
      ) : Vp();
    });
  }
  function sh() {
    if (Ua === 0) {
      var t = Sl;
      t === 0 && (t = ct, ct <<= 1, (ct & 261888) === 0 && (ct = 256)), Ua = t;
    }
    return Ua;
  }
  function Kp(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Fl(t);
  }
  function m_(t, e, i, a, o) {
    if (e === "submit" && i && i.stateNode === o) {
      var r = Kp(
        (o[Le] || null).action
      ), f = a.submitter;
      f && (e = (e = f[Le] || null) ? Kp(e.formAction) : f.getAttribute("formAction"), e !== null && (r = e, f = null));
      var g = new cl(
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
                if (Ua !== 0) {
                  var y = new FormData(o, f);
                  gf(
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
                typeof r == "function" && (g.preventDefault(), y = new FormData(o, f), gf(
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
  for (var uh = 0; uh < Lr.length; uh++) {
    var ch = Lr[uh], p_ = ch.toLowerCase(), g_ = ch[0].toUpperCase() + ch.slice(1);
    n(
      p_,
      "on" + g_
    );
  }
  n(Ar, "onAnimationEnd"), n(Or, "onAnimationIteration"), n(Mr, "onAnimationStart"), n("dblclick", "onDoubleClick"), n("focusin", "onFocus"), n("focusout", "onBlur"), n(Ks, "onTransitionRun"), n(Js, "onTransitionStart"), n(Zc, "onTransitionCancel"), n(Cr, "onTransitionEnd"), un("onMouseEnter", ["mouseout", "mouseover"]), un("onMouseLeave", ["mouseout", "mouseover"]), un("onPointerEnter", ["pointerout", "pointerover"]), un("onPointerLeave", ["pointerout", "pointerover"]), Rn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Rn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Rn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Rn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Rn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Rn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ns = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), v_ = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ns)
  );
  function Jp(t, e) {
    e = (e & 4) !== 0;
    for (var i = 0; i < t.length; i++) {
      var a = t[i], o = a.event;
      a = a.listeners;
      t: {
        var r = void 0;
        if (e)
          for (var f = a.length - 1; 0 <= f; f--) {
            var g = a[f], y = g.instance, C = g.currentTarget;
            if (g = g.listener, y !== r && o.isPropagationStopped())
              break t;
            r = g, o.currentTarget = C;
            try {
              r(o);
            } catch (B) {
              v(B);
            }
            o.currentTarget = null, r = y;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (g = a[f], y = g.instance, C = g.currentTarget, g = g.listener, y !== r && o.isPropagationStopped())
              break t;
            r = g, o.currentTarget = C;
            try {
              r(o);
            } catch (B) {
              v(B);
            }
            o.currentTarget = null, r = y;
          }
      }
    }
  }
  function Bt(t, e) {
    var i = e[rr];
    i === void 0 && (i = e[rr] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    i.has(a) || (Fp(e, t, 2, !1), i.add(a));
  }
  function fh(t, e, i) {
    var a = 0;
    e && (a |= 4), Fp(
      i,
      t,
      a,
      e
    );
  }
  var Vu = "_reactListening" + Math.random().toString(36).slice(2);
  function hh(t) {
    if (!t[Vu]) {
      t[Vu] = !0, tn.forEach(function(i) {
        i !== "selectionchange" && (v_.has(i) || fh(i, !1, t), fh(i, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Vu] || (e[Vu] = !0, fh("selectionchange", !1, e));
    }
  }
  function Fp(t, e, i, a) {
    switch (kg(e)) {
      case 2:
        var o = uy;
        break;
      case 8:
        o = cy;
        break;
      default:
        o = Lh;
    }
    i = o.bind(
      null,
      e,
      i,
      t
    ), o = void 0, !sl || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (o = !0), a ? o !== void 0 ? t.addEventListener(e, i, {
      capture: !0,
      passive: o
    }) : t.addEventListener(e, i, !0) : o !== void 0 ? t.addEventListener(e, i, {
      passive: o
    }) : t.addEventListener(e, i, !1);
  }
  function dh(t, e, i, a, o) {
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
            if (f = sn(g), f === null) return;
            if (y = f.tag, y === 5 || y === 6 || y === 26 || y === 27) {
              a = r = f;
              continue t;
            }
            g = g.parentNode;
          }
        }
        a = a.return;
      }
    oa(function() {
      var C = r, B = ur(i), X = [];
      t: {
        var O = Nr.get(t);
        if (O !== void 0) {
          var R = cl, et = t;
          switch (t) {
            case "keypress":
              if (to(i) === 0) break t;
            case "keydown":
            case "keyup":
              R = Hs;
              break;
            case "focusin":
              et = "focus", R = io;
              break;
            case "focusout":
              et = "blur", R = io;
              break;
            case "beforeblur":
            case "afterblur":
              R = io;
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
              R = js;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              R = Ec;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              R = Lc;
              break;
            case Ar:
            case Or:
            case Mr:
              R = Ci;
              break;
            case Cr:
              R = Dc;
              break;
            case "scroll":
            case "scrollend":
              R = fr;
              break;
            case "wheel":
              R = ks;
              break;
            case "copy":
            case "cut":
            case "paste":
              R = fl;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              R = mn;
              break;
            case "submit":
              R = Nc;
              break;
            case "toggle":
            case "beforetoggle":
              R = Rc;
          }
          var rt = (e & 4) !== 0, Et = !rt && (t === "scroll" || t === "scrollend"), M = rt ? O !== null ? O + "Capture" : null : O;
          rt = [];
          for (var w = C, D; w !== null; ) {
            var G = w;
            if (D = G.stateNode, G = G.tag, G !== 5 && G !== 26 && G !== 27 || D === null || M === null || (G = ra(w, M), G != null && rt.push(
              is(w, G, D)
            )), Et) break;
            w = w.return;
          }
          0 < rt.length && (O = new R(
            O,
            et,
            null,
            i,
            B
          ), X.push({ event: O, listeners: rt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (R = t === "mouseover" || t === "pointerover", O = t === "mouseout" || t === "pointerout", R && i !== rl && (et = i.relatedTarget || i.fromElement) && (sn(et) || et[Dn]))
            break t;
          (O || R) && (et = B.window === B ? B : (R = B.ownerDocument) ? R.defaultView || R.parentWindow : window, O ? (R = i.relatedTarget || i.toElement, O = C, R = R ? sn(R) : null, R !== null && (Et = x(R), rt = R.tag, R !== Et || rt !== 5 && rt !== 27 && rt !== 6) && (R = null)) : (O = null, R = C), O !== R && (rt = js, G = "onMouseLeave", M = "onMouseEnter", w = "mouse", (t === "pointerout" || t === "pointerover") && (rt = mn, G = "onPointerLeave", M = "onPointerEnter", w = "pointer"), Et = O == null ? et : St(O), D = R == null ? et : St(R), et = new rt(
            G,
            w + "leave",
            O,
            i,
            B
          ), et.target = Et, et.relatedTarget = D, G = null, sn(B) === C && (rt = new rt(
            M,
            w + "enter",
            R,
            i,
            B
          ), rt.target = D, rt.relatedTarget = Et, G = rt), Et = G, rt = O && R ? $(
            O,
            R,
            __
          ) : null, O !== null && Wp(
            X,
            et,
            O,
            rt,
            !1
          ), R !== null && Et !== null && Wp(
            X,
            Et,
            R,
            rt,
            !0
          )));
        }
        t: {
          if (O = C ? St(C) : window, R = O.nodeName && O.nodeName.toLowerCase(), R === "select" || R === "input" && O.type === "file")
            var ot = br;
          else if (ml(O))
            if (Vs)
              ot = jc;
            else {
              ot = Un;
              var Ht = Bc;
            }
          else
            R = O.nodeName, !R || R.toLowerCase() !== "input" || O.type !== "checkbox" && O.type !== "radio" ? C && In(C.elementType) && (ot = br) : ot = uo;
          if (ot && (ot = ot(t, C))) {
            ro(
              X,
              ot,
              i,
              B
            );
            break t;
          }
          Ht && Ht(t, O, C);
        }
        switch (Ht = C ? St(C) : window, t) {
          case "focusin":
            (ml(Ht) || Ht.contentEditable === "true") && (Ie = Ht, ho = C, va = null);
            break;
          case "focusout":
            va = ho = Ie = null;
            break;
          case "mousedown":
            Di = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Di = !1, Is(X, i, B);
            break;
          case "selectionchange":
            if (Uc) break;
          case "keydown":
          case "keyup":
            Is(X, i, B);
        }
        var dt;
        if (ha)
          t: {
            switch (t) {
              case "compositionstart":
                var yt = "onCompositionStart";
                break t;
              case "compositionend":
                yt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                yt = "onCompositionUpdate";
                break t;
            }
            yt = void 0;
          }
        else
          Qe ? Ni(t, i) && (yt = "onCompositionEnd") : t === "keydown" && i.keyCode === 229 && (yt = "onCompositionStart");
        yt && (Ps && i.locale !== "ko" && (Qe || yt !== "onCompositionStart" ? yt === "onCompositionEnd" && Qe && (dt = $l()) : (Jn = B, cr = "value" in Jn ? Jn.value : Jn.textContent, Qe = !0)), Ht = Xu(C, yt), 0 < Ht.length && (yt = new mr(
          yt,
          t,
          null,
          i,
          B
        ), X.push({ event: yt, listeners: Ht }), dt ? yt.data = dt : (dt = Ys(i), dt !== null && (yt.data = dt)))), (dt = _r ? oo(t, i) : Gs(t, i)) && (yt = Xu(C, "onBeforeInput"), 0 < yt.length && (Ht = new mr(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          B
        ), X.push({
          event: Ht,
          listeners: yt
        }), Ht.data = dt)), m_(
          X,
          t,
          C,
          i,
          B
        );
      }
      Jp(X, e);
    });
  }
  function is(t, e, i) {
    return {
      instance: t,
      listener: e,
      currentTarget: i
    };
  }
  function Xu(t, e) {
    for (var i = e + "Capture", a = []; t !== null; ) {
      var o = t, r = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || r === null || (o = ra(t, i), o != null && a.unshift(
        is(t, o, r)
      ), o = ra(t, e), o != null && a.push(
        is(t, o, r)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function __(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Wp(t, e, i, a, o) {
    for (var r = e._reactName, f = []; i !== null && i !== a; ) {
      var g = i, y = g.alternate, C = g.stateNode;
      if (g = g.tag, y !== null && y === a) break;
      g !== 5 && g !== 26 && g !== 27 || C === null || (y = C, o ? (C = ra(i, r), C != null && f.unshift(
        is(i, C, y)
      )) : o || (C = ra(i, r), C != null && f.push(
        is(i, C, y)
      ))), i = i.return;
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var y_ = /\r\n?/g, b_ = /\u0000|\uFFFD/g;
  function $p(t) {
    return (typeof t == "string" ? t : "" + t).replace(y_, `
`).replace(b_, "");
  }
  function tg(t, e) {
    return e = $p(e), $p(t) === e;
  }
  function Wt(t, e, i, a, o, r) {
    switch (i) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || hn(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && hn(t, "" + a);
        else return;
        break;
      case "className":
        aa(t, "class", a);
        break;
      case "tabIndex":
        aa(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        aa(t, i, a);
        break;
      case "style":
        we(t, a, r);
        return;
      case "data":
        if (e !== "object") {
          aa(t, "data", a);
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
        a = Fl(a), t.setAttribute(i, a);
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
          typeof r == "function" && (i === "formAction" ? (e !== "input" && Wt(t, e, "name", o.name, o, null), Wt(
            t,
            e,
            "formEncType",
            o.formEncType,
            o,
            null
          ), Wt(
            t,
            e,
            "formMethod",
            o.formMethod,
            o,
            null
          ), Wt(
            t,
            e,
            "formTarget",
            o.formTarget,
            o,
            null
          )) : (Wt(t, e, "encType", o.encType, o, null), Wt(t, e, "method", o.method, o, null), Wt(t, e, "target", o.target, o, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(i);
          break;
        }
        a = Fl(a), t.setAttribute(i, a);
        break;
      case "onClick":
        a != null && (t.onclick = Sn);
        return;
      case "onScroll":
        a != null && Bt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Bt("scrollend", t);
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
        i = Fl(a), t.setAttributeNS(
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
        Bt("beforetoggle", t), Bt("toggle", t), ia(t, "popover", a);
        break;
      case "xlinkActuate":
        cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        cn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        cn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        cn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        ia(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = Ls.get(i) || i, ia(t, i, a);
        else return;
    }
    Ut = !0;
  }
  function mh(t, e, i, a, o, r) {
    switch (i) {
      case "style":
        we(t, a, r);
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
        if (typeof a == "string") hn(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          hn(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Bt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Bt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = Sn);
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
        if (!Ns.hasOwnProperty(i))
          t: {
            if (i[0] === "o" && i[1] === "n" && (o = i.endsWith("Capture"), r = i.slice(2, o ? i.length - 7 : void 0), e = t[Le] || null, e = e != null ? e[i] : null, typeof e == "function" && t.removeEventListener(r, e, o), typeof a == "function")) {
              typeof e != "function" && e !== null && (i in t ? t[i] = null : t.hasAttribute(i) && t.removeAttribute(i)), t.addEventListener(r, a, o);
              break t;
            }
            Ut = !0, i in t ? t[i] = a : a === !0 ? t.setAttribute(i, "") : ia(t, i, a);
          }
        return;
    }
    Ut = !0;
  }
  function Ve(t, e, i) {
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
        Bt("error", t), Bt("load", t);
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
                  Wt(t, e, r, f, i, null);
              }
          }
        o && Wt(t, e, "srcSet", i.srcSet, i, null), a && Wt(t, e, "src", i.src, i, null);
        return;
      case "input":
        Bt("invalid", t);
        var g = r = f = o = null, y = null, C = null;
        for (a in i)
          if (i.hasOwnProperty(a)) {
            var B = i[a];
            if (B != null)
              switch (a) {
                case "name":
                  o = B;
                  break;
                case "type":
                  f = B;
                  break;
                case "checked":
                  y = B;
                  break;
                case "defaultChecked":
                  C = B;
                  break;
                case "value":
                  r = B;
                  break;
                case "defaultValue":
                  g = B;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null)
                    throw Error(p(137, e));
                  break;
                default:
                  Wt(t, e, a, B, i, null);
              }
          }
        Kt(
          t,
          r,
          g,
          y,
          C,
          f,
          o,
          !1
        );
        return;
      case "select":
        Bt("invalid", t), a = f = r = null;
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
                Wt(t, e, o, g, i, null);
            }
        e = r, i = f, t.multiple = !!a, e != null ? ui(t, !!a, e, !1) : i != null && ui(t, !!a, i, !0);
        return;
      case "textarea":
        Bt("invalid", t), r = o = a = null;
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
                Wt(t, e, f, g, i, null);
            }
        Jl(t, a, o, r);
        return;
      case "option":
        for (y in i)
          if (i.hasOwnProperty(y) && (a = i[y], a != null))
            switch (y) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Wt(t, e, y, a, i, null);
            }
        return;
      case "dialog":
        Bt("beforetoggle", t), Bt("toggle", t), Bt("cancel", t), Bt("close", t);
        break;
      case "iframe":
      case "object":
        Bt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ns.length; a++)
          Bt(ns[a], t);
        break;
      case "image":
        Bt("error", t), Bt("load", t);
        break;
      case "details":
        Bt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Bt("error", t), Bt("load", t);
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
        for (C in i)
          if (i.hasOwnProperty(C) && (a = i[C], a != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(p(137, e));
              default:
                Wt(t, e, C, a, i, null);
            }
        return;
      default:
        if (In(e)) {
          for (B in i)
            i.hasOwnProperty(B) && (a = i[B], a !== void 0 && mh(
              t,
              e,
              B,
              a,
              i,
              void 0
            ));
          return;
        }
    }
    for (g in i)
      i.hasOwnProperty(g) && (a = i[g], a != null && Wt(t, e, g, a, i, null));
  }
  var x_ = {};
  function S_(t, e, i, a) {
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
        var o = null, r = null, f = null, g = null, y = null, C = null, B = null;
        for (R in i) {
          var X = i[R];
          if (i.hasOwnProperty(R) && X != null)
            switch (R) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                y = X;
              default:
                a.hasOwnProperty(R) || Wt(t, e, R, null, a, X);
            }
        }
        for (var O in a) {
          var R = a[O];
          if (X = i[O], a.hasOwnProperty(O) && (R != null || X != null))
            switch (O) {
              case "type":
                R !== X && (Ut = !0), r = R;
                break;
              case "name":
                R !== X && (Ut = !0), o = R;
                break;
              case "checked":
                R !== X && (Ut = !0), C = R;
                break;
              case "defaultChecked":
                R !== X && (Ut = !0), B = R;
                break;
              case "value":
                R !== X && (Ut = !0), f = R;
                break;
              case "defaultValue":
                R !== X && (Ut = !0), g = R;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(p(137, e));
                break;
              default:
                R !== X && Wt(
                  t,
                  e,
                  O,
                  R,
                  a,
                  X
                );
            }
        }
        fn(
          t,
          f,
          g,
          y,
          C,
          B,
          r,
          o
        );
        return;
      case "select":
        R = f = g = O = null;
        for (r in i)
          if (y = i[r], i.hasOwnProperty(r) && y != null)
            switch (r) {
              case "value":
                break;
              case "multiple":
                R = y;
              default:
                a.hasOwnProperty(r) || Wt(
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
                r !== y && (Ut = !0), O = r;
                break;
              case "defaultValue":
                r !== y && (Ut = !0), g = r;
                break;
              case "multiple":
                r !== y && (Ut = !0), f = r;
              default:
                r !== y && Wt(
                  t,
                  e,
                  o,
                  r,
                  a,
                  y
                );
            }
        e = g, i = f, a = R, O != null ? ui(t, !!i, O, !1) : !!a != !!i && (e != null ? ui(t, !!i, e, !0) : ui(t, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        R = O = null;
        for (g in i)
          if (o = i[g], i.hasOwnProperty(g) && o != null && !a.hasOwnProperty(g))
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                Wt(t, e, g, null, a, o);
            }
        for (f in a)
          if (o = a[f], r = i[f], a.hasOwnProperty(f) && (o != null || r != null))
            switch (f) {
              case "value":
                o !== r && (Ut = !0), O = o;
                break;
              case "defaultValue":
                o !== r && (Ut = !0), R = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(p(91));
                break;
              default:
                o !== r && Wt(t, e, f, o, a, r);
            }
        Kl(t, O, R);
        return;
      case "option":
        for (var et in i)
          if (O = i[et], i.hasOwnProperty(et) && O != null && !a.hasOwnProperty(et))
            switch (et) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Wt(
                  t,
                  e,
                  et,
                  null,
                  a,
                  O
                );
            }
        for (y in a)
          if (O = a[y], R = i[y], a.hasOwnProperty(y) && O !== R && (O != null || R != null))
            switch (y) {
              case "selected":
                O !== R && (Ut = !0), t.selected = O && typeof O != "function" && typeof O != "symbol";
                break;
              default:
                Wt(
                  t,
                  e,
                  y,
                  O,
                  a,
                  R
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
        for (var rt in i)
          O = i[rt], i.hasOwnProperty(rt) && O != null && !a.hasOwnProperty(rt) && Wt(t, e, rt, null, a, O);
        for (C in a)
          if (O = a[C], R = i[C], a.hasOwnProperty(C) && O !== R && (O != null || R != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(p(137, e));
                break;
              default:
                Wt(
                  t,
                  e,
                  C,
                  O,
                  a,
                  R
                );
            }
        return;
      default:
        if (In(e)) {
          for (var Et in i)
            O = i[Et], i.hasOwnProperty(Et) && O !== void 0 && !a.hasOwnProperty(Et) && mh(
              t,
              e,
              Et,
              void 0,
              a,
              O
            );
          for (B in a)
            O = a[B], R = i[B], !a.hasOwnProperty(B) || O === R || O === void 0 && R === void 0 || mh(
              t,
              e,
              B,
              O,
              a,
              R
            );
          return;
        }
    }
    for (var M in i)
      O = i[M], i.hasOwnProperty(M) && O != null && !a.hasOwnProperty(M) && Wt(t, e, M, null, a, O);
    for (X in a)
      O = a[X], R = i[X], !a.hasOwnProperty(X) || O === R || O == null && R == null || Wt(t, e, X, O, a, R);
  }
  function eg(t) {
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
  function T_() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, i = performance.getEntriesByType("resource"), a = 0; a < i.length; a++) {
        var o = i[a], r = o.transferSize, f = o.initiatorType, g = o.duration;
        if (r && g && eg(f)) {
          for (f = 0, g = o.responseEnd, a += 1; a < i.length; a++) {
            var y = i[a], C = y.startTime;
            if (C > g) break;
            var B = y.transferSize, X = y.initiatorType;
            B && eg(X) && (y = y.responseEnd, f += B * (y < g ? 1 : (g - C) / (y - C)));
          }
          if (--a, e += 8 * (r + f) / (o.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var ph = null, gh = null;
  function as(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function ng(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ig(t, e) {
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
  function ag(t, e, i, a) {
    return i = as(
      i
    ).createElement(t), i[Me] = a, i[Le] = e, Ve(i, t, e), ge(i), i;
  }
  function vh(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var _h = null;
  function w_() {
    var t = window.event;
    return t && t.type === "popstate" ? t === _h ? !1 : (_h = t, !0) : (_h = null, !1);
  }
  var yh = typeof setTimeout == "function" ? setTimeout : void 0, z_ = typeof clearTimeout == "function" ? clearTimeout : void 0, lg = typeof Promise == "function" ? Promise : void 0, og = typeof requestAnimationFrame == "function" ? requestAnimationFrame : yh, E_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof lg < "u" ? function(t) {
    return lg.resolve(null).then(t).catch(A_);
  } : yh;
  function A_(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Za(t) {
    return t === "head";
  }
  function rg(t, e) {
    var i = e, a = 0;
    do {
      var o = i.nextSibling;
      if (t.removeChild(i), o && o.nodeType === 8)
        if (i = o.data, i === "/$" || i === "/&") {
          if (a === 0) {
            t.removeChild(o), Yo(e);
            return;
          }
          a--;
        } else if (i === "$" || i === "$?" || i === "$~" || i === "$!" || i === "&")
          a++;
        else if (i === "html")
          Ah(
            t.ownerDocument.documentElement
          );
        else if (i === "head") {
          i = t.ownerDocument.head, Ah(i);
          for (var r = i.firstChild; r; ) {
            var f = r.nextSibling, g = r.nodeName;
            r[It] || g === "SCRIPT" || g === "STYLE" || g === "LINK" && r.rel.toLowerCase() === "stylesheet" || i.removeChild(r), r = f;
          }
        } else
          i === "body" && Ah(t.ownerDocument.body);
      i = o;
    } while (i);
    Yo(e);
  }
  function sg(t, e) {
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
  function ug(t, e, i) {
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
  function cg(t, e) {
    t = t.style, e = e.style;
    var i = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), i = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (i = e.display, t.display = i == null || typeof i == "boolean" ? "" : i, i = e.margin, i != null ? t.margin = i : (i = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = i == null || typeof i == "boolean" ? "" : i, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function O_(t, e, i) {
    return i = i.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= i.innerHeight && t.left <= i.innerWidth
    };
  }
  function bh(t) {
    var e = t.getBoundingClientRect(), i = getComputedStyle(t);
    return O_(e, i, t);
  }
  function M_(t) {
    return t.documentElement.clientHeight;
  }
  function C_(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function N_(t, e, i, a, o, r, f, g, y) {
    var C = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var B = C.startViewTransition({
        update: function() {
          var O = C.defaultView, R = O.navigation && O.navigation.transition, et = C.fonts.status;
          a();
          var rt = [];
          if (et === "loaded" && (M_(C), C.fonts.status === "loading" && rt.push(C.fonts.ready)), et = rt.length, t !== null)
            for (var Et = t.suspenseyImages, M = 0, w = 0; w < Et.length; w++) {
              var D = Et[w];
              if (!D.complete) {
                var G = D.getBoundingClientRect();
                if (0 < G.bottom && 0 < G.right && G.top < O.innerHeight && G.left < O.innerWidth) {
                  if (M += Ng(D), M > Ku) {
                    rt.length = et;
                    break;
                  }
                  D = new Promise(
                    C_.bind(D)
                  ), rt.push(D);
                }
              }
            }
          if (0 < rt.length)
            return O = Promise.race([
              Promise.all(rt),
              new Promise(function(ot) {
                return setTimeout(ot, 500);
              })
            ]).then(o, o), (R ? Promise.allSettled([R.finished, O]) : O).then(r, r);
          if (o(), R)
            return R.finished.then(
              r,
              r
            );
          r();
        },
        types: i
      });
      C.__reactViewTransition = B;
      var X = [];
      return B.ready.then(
        function() {
          for (var O = C.documentElement.getAnimations({
            subtree: !0
          }), R = 0; R < O.length; R++) {
            var et = O[R], rt = et.effect, Et = rt.pseudoElement;
            if (Et != null && Et.startsWith("::view-transition")) {
              X.push(et), et = rt.getKeyframes();
              for (var M = Et = void 0, w = !0, D = 0; D < et.length; D++) {
                var G = et[D], ot = G.width;
                if (Et === void 0) Et = ot;
                else if (Et !== ot) {
                  w = !1;
                  break;
                }
                if (ot = G.height, M === void 0) M = ot;
                else if (M !== ot) {
                  w = !1;
                  break;
                }
                delete G.width, delete G.height, G.transform === "none" && delete G.transform;
              }
              w && Et !== void 0 && M !== void 0 && (rt.setKeyframes(et), w = getComputedStyle(
                rt.target,
                rt.pseudoElement
              ), w.width !== Et || w.height !== M) && (w = et[0], w.width = Et, w.height = M, w = et[et.length - 1], w.width = Et, w.height = M, rt.setKeyframes(et));
            }
          }
          f();
        },
        function(O) {
          C.__reactViewTransition === B && (C.__reactViewTransition = null);
          try {
            if (typeof O == "object" && O !== null)
              switch (O.name) {
                case "InvalidStateError":
                  (O.message === "View transition was skipped because document visibility state is hidden." || O.message === "Skipping view transition because document visibility state has become hidden." || O.message === "Skipping view transition because viewport size changed." || O.message === "Transition was aborted because of invalid state") && (O = null);
              }
            O !== null && y(O);
          } finally {
            a(), o(), f();
          }
        }
      ), B.finished.finally(function() {
        for (var O = 0; O < X.length; O++)
          X[O].cancel();
        C.__reactViewTransition === B && (C.__reactViewTransition = null), g();
      }), B;
    } catch {
      return a(), o(), f(), null;
    }
  }
  function Dl(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Dl.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : nt({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Dl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, i = t.getAnimations({ subtree: !0 }), a = [], o = 0; o < i.length; o++) {
      var r = i[o].effect;
      r !== null && r.target === t && r.pseudoElement === e && a.push(i[o]);
    }
    return a;
  }, Dl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function fg(t) {
    return {
      name: t,
      group: new Dl("group", t),
      imagePair: new Dl("image-pair", t),
      old: new Dl("old", t),
      new: new Dl("new", t)
    };
  }
  function On(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  On.prototype.addEventListener = function(t, e, i) {
    var a = null, o = null;
    if (!(i != null && typeof i != "boolean" && (a = i.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var r = this._eventListeners;
      if (dg(r, t, e, i) === -1) {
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
        ), a.addEventListener("abort", o, { once: !0 }), o = a.removeEventListener.bind(a, "abort", o)), a = Uo(i), r.push({
          type: t,
          listener: e,
          optionsOrUseCapture: i,
          attachedListener: g,
          cleanup: o
        }), T(
          this._fragmentFiber.child,
          !1,
          L_,
          t,
          g,
          a
        );
      }
      this._eventListeners = r;
    }
  };
  function L_(t, e, i, a) {
    return P(t).addEventListener(
      e,
      i,
      a
    ), !1;
  }
  On.prototype.removeEventListener = function(t, e, i) {
    var a = this._eventListeners;
    if (a !== null && (e = dg(
      a,
      t,
      e,
      i
    ), e !== -1)) {
      var o = a[e];
      i = o.attachedListener;
      var r = o.cleanup;
      o = Uo(o.optionsOrUseCapture), T(
        this._fragmentFiber.child,
        !1,
        D_,
        t,
        i,
        o
      ), a.splice(e, 1), r !== null && r();
    }
  };
  function D_(t, e, i, a) {
    return P(t).removeEventListener(
      e,
      i,
      a
    ), !1;
  }
  function Uo(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function hg(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function dg(t, e, i, a) {
    if (t.length === 0) return -1;
    a = hg(a);
    for (var o = 0; o < t.length; o++) {
      var r = t[o];
      if (r.type === e && r.listener === i && hg(r.optionsOrUseCapture) === a)
        return o;
    }
    return -1;
  }
  On.prototype.dispatchEvent = function(t) {
    var e = q(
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
            Uo(r.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), i)
        for (o = 0; o < i.length; o++)
          r = i[o], a.removeEventListener(
            r.type,
            r.attachedListener,
            Uo(r.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, On.prototype.focus = function(t) {
    T(
      this._fragmentFiber.child,
      !0,
      mg,
      t,
      void 0,
      void 0
    );
  };
  function mg(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), V_(t, e));
  }
  On.prototype.focusLast = function(t) {
    var e = [];
    T(
      this._fragmentFiber.child,
      !0,
      xh,
      e,
      void 0,
      void 0
    );
    for (var i = e.length - 1; 0 <= i && !mg(e[i], t); i--) ;
  };
  function xh(t, e) {
    return e.push(t), !1;
  }
  On.prototype.blur = function() {
    var t = q(
      this._fragmentFiber
    );
    t !== null && (t = P(t), t = as(t).activeElement, t !== null && T(
      this._fragmentFiber.child,
      !1,
      R_,
      t,
      void 0,
      void 0
    ));
  };
  function R_(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  On.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), T(
      this._fragmentFiber.child,
      !1,
      B_,
      t,
      void 0,
      void 0
    );
  };
  function B_(t, e) {
    return t.tag === 6 || (t = P(t), e.observe(t)), !1;
  }
  On.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), T(
        this._fragmentFiber.child,
        !1,
        j_,
        t,
        void 0,
        void 0
      );
      for (var i = e = 0; i < ii.length; i++) {
        var a = ii[i];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : ii[e++] = a;
      }
      ii.length = e;
    }
  };
  function j_(t, e) {
    return t.tag === 6 || (t = P(t), e.unobserve(t)), !1;
  }
  var ii = [], Sh = !1;
  function U_(t, e, i) {
    ii.push({
      fragmentInstance: t,
      observer: e,
      instance: i
    }), Sh || (Sh = !0, X_(function() {
      Sh = !1;
      var a = ii;
      ii = [];
      for (var o = 0; o < a.length; o++) {
        var r = a[o];
        r.observer.unobserve(r.instance);
      }
    }));
  }
  On.prototype.getClientRects = function() {
    var t = [];
    return T(
      this._fragmentFiber.child,
      !1,
      Z_,
      t,
      void 0,
      void 0
    ), t;
  };
  function Z_(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var i = t.ownerDocument.createRange();
      i.selectNodeContents(t), e.push.apply(e, i.getClientRects());
    } else
      t = P(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  On.prototype.getRootNode = function(t) {
    var e = q(
      this._fragmentFiber
    );
    return e === null ? this : P(e).getRootNode(t);
  }, On.prototype.compareDocumentPosition = function(t) {
    var e = q(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    T(
      this._fragmentFiber.child,
      !1,
      xh,
      i,
      void 0,
      void 0
    );
    var a = P(e);
    if (i.length === 0) {
      if (i = a, at(this._fragmentFiber)) {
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
      return i === t ? o = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = ht(e)[1], i === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (t = P(i).compareDocumentPosition(
        t
      ), o = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = P(i[0]), o = P(i[i.length - 1]);
    var r = at(this._fragmentFiber) ? e.parentElement : a;
    if (r == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = r.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, r = r.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = e.compareDocumentPosition(t), g = o.compareDocumentPosition(t), y = f & Node.DOCUMENT_POSITION_CONTAINED_BY || g & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return g = a && r && f & Node.DOCUMENT_POSITION_FOLLOWING && g & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || r && o === t || y || g ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !r && o === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || H_(
      e,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function H_(t, e, i, a, o) {
    var r = sn(o);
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
        for (r = e, e = q(e); r !== null; ) {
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!r) && !(e = r === i) && (e = $(
      i,
      r,
      Gt
    ), e === null ? e = !1 : (T(
      e,
      !0,
      st,
      r,
      i
    ), r = tt, tt = null, e = r !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!r) && !(e = r === a) && (e = $(
      a,
      r,
      Gt
    ), e === null ? e = !1 : (T(
      e,
      !0,
      Yt,
      r,
      a
    ), r = tt, J = tt = null, e = r !== null)), e) : !1;
  }
  function pg(t, e) {
    var i = t.ownerDocument.createRange();
    i.selectNodeContents(t), t = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  On.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(p(566));
    var e = [];
    T(
      this._fragmentFiber.child,
      !1,
      xh,
      e,
      void 0,
      void 0
    );
    var i = t !== !1;
    if (e.length === 0) {
      var a = ht(
        this._fragmentFiber
      );
      if (a = i ? a[1] || a[0] || q(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = P(a), pg(t, i);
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
      o.tag === 6 ? (o = P(o), pg(o, i)) : P(o).scrollIntoView(t), a += i ? -1 : 1;
    }
  };
  function k_(t, e) {
    return t = P(t), gg(t, e), !1;
  }
  function gg(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function vg(t, e) {
    var i = e._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var o = i[a];
        t.addEventListener(
          o.type,
          o.attachedListener,
          Uo(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (i = e._observers, i !== null && i.forEach(function(r) {
      for (var f = 0, g = 0; g < ii.length; g++) {
        var y = ii[g];
        (y.fragmentInstance !== e || y.observer !== r || y.instance !== t) && (ii[f++] = y);
      }
      ii.length = f, r.observe(t);
    }), gg(t, e));
  }
  function P_(t, e) {
    var i = e._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var o = i[a];
        t.removeEventListener(
          o.type,
          o.attachedListener,
          Uo(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (i = e._observers, i !== null && i.forEach(function(r) {
      typeof r.rootMargin == "string" ? U_(
        e,
        r,
        t
      ) : r.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Th(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var i = e;
      switch (e = e.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Th(i), Qn(i);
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
  function q_(t, e, i, a) {
    for (; t.nodeType === 1; ) {
      var o = i;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[It])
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
      if (t = Gn(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Y_(t, e, i) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !i || (t = Gn(t.nextSibling), t === null)) return null;
    return t;
  }
  function _g(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Gn(t.nextSibling), t === null)) return null;
    return t;
  }
  function wh(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function zh(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function G_(t, e) {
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
  function Gn(t) {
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
  var Eh = null;
  function yg(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var i = t.data;
        if (i === "/$" || i === "/&") {
          if (e === 0)
            return Gn(t.nextSibling);
          e--;
        } else
          i !== "$" && i !== "$!" && i !== "$?" && i !== "$~" && i !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function bg(t) {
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
  function V_(t, e) {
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
  function X_(t) {
    og(function() {
      og(function(e) {
        return t(e);
      });
    });
  }
  function xg(t, e, i) {
    switch (e = as(i), t) {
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
  function Sg(t, e, i) {
    for (var a in i) {
      var o = i[a];
      i.hasOwnProperty(a) && o != null && Wt(t, e, a, null, x_, o);
    }
    i.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Sn && (t.onclick = null), Qn(t);
  }
  function Ah(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Qn(t);
  }
  var Vn = /* @__PURE__ */ new Map(), Tg = /* @__PURE__ */ new Set();
  function ls(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Gi = _t.d;
  _t.d = {
    f: Q_,
    r: I_,
    D: K_,
    C: J_,
    L: F_,
    m: W_,
    X: ty,
    S: $_,
    M: ey
  };
  function Q_() {
    var t = Gi.f(), e = ku();
    return t || e;
  }
  function I_(t) {
    var e = ri(t);
    e !== null && e.tag === 5 && e.type === "form" ? zm(e) : Gi.r(t);
  }
  var Zo = typeof document > "u" ? null : document;
  function wg(t, e, i) {
    var a = Zo;
    if (a && typeof e == "string" && e) {
      var o = gt(e);
      o = 'link[rel="' + t + '"][href="' + o + '"]', typeof i == "string" && (o += '[crossorigin="' + i + '"]'), Tg.has(o) || (Tg.add(o), t = { rel: t, crossOrigin: i, href: e }, a.querySelector(o) === null && (e = a.createElement("link"), Ve(e, "link", t), ge(e), a.head.appendChild(e)));
    }
  }
  function K_(t) {
    Gi.D(t), wg("dns-prefetch", t, null);
  }
  function J_(t, e) {
    Gi.C(t, e), wg("preconnect", t, e);
  }
  function F_(t, e, i) {
    Gi.L(t, e, i);
    var a = Zo;
    if (a && t && e) {
      var o = 'link[rel="preload"][as="' + gt(e) + '"]';
      e === "image" && i && i.imageSrcSet ? (o += '[imagesrcset="' + gt(
        i.imageSrcSet
      ) + '"]', typeof i.imageSizes == "string" && (o += '[imagesizes="' + gt(
        i.imageSizes
      ) + '"]')) : o += '[href="' + gt(t) + '"]';
      var r = o;
      switch (e) {
        case "style":
          r = Ho(t);
          break;
        case "script":
          r = ko(t);
      }
      if (!(Vn.has(r) || (t = nt(
        {
          rel: "preload",
          href: e === "image" && i && i.imageSrcSet ? void 0 : t,
          as: e
        },
        i
      ), Vn.set(r, t), a.querySelector(o) !== null || e === "style" && a.querySelector(os(r)) || e === "script" && a.querySelector(rs(r))))) {
        var f = a.createElement("link");
        Ve(f, "link", t), e === "style" && (f[Oi] = !0, f.onload = f.onerror = function() {
          ll(f);
        }), ge(f), a.head.appendChild(f);
      }
    }
  }
  function W_(t, e) {
    Gi.m(t, e);
    var i = Zo;
    if (i && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", o = 'link[rel="modulepreload"][as="' + gt(a) + '"][href="' + gt(t) + '"]', r = o;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = ko(t);
      }
      if (!Vn.has(r) && (t = nt({ rel: "modulepreload", href: t }, e), Vn.set(r, t), i.querySelector(o) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (i.querySelector(rs(r)))
              return;
        }
        a = i.createElement("link"), Ve(a, "link", t), ge(a), i.head.appendChild(a);
      }
    }
  }
  function $_(t, e, i) {
    Gi.S(t, e, i);
    var a = Zo;
    if (a && t) {
      var o = te(a).hoistableStyles, r = Ho(t);
      e = e || "default";
      var f = o.get(r);
      if (!f) {
        var g = { loading: 0, preload: null };
        if (f = a.querySelector(
          os(r)
        ))
          g.loading = 5;
        else {
          t = nt(
            { rel: "stylesheet", href: t, "data-precedence": e },
            i
          ), (i = Vn.get(r)) && Oh(t, i);
          var y = f = a.createElement("link");
          ge(y), Ve(y, "link", t), y._p = new Promise(function(C, B) {
            y.onload = C, y.onerror = B;
          }), y.addEventListener("load", function() {
            g.loading |= 1;
          }), y.addEventListener("error", function() {
            g.loading |= 2;
          }), g.loading |= 4, Qu(f, e, a);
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
  function ty(t, e) {
    Gi.X(t, e);
    var i = Zo;
    if (i && t) {
      var a = te(i).hoistableScripts, o = ko(t), r = a.get(o);
      r || (r = i.querySelector(rs(o)), r || (t = nt({ src: t, async: !0 }, e), (e = Vn.get(o)) && Mh(t, e), r = i.createElement("script"), ge(r), Ve(r, "link", t), i.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function ey(t, e) {
    Gi.M(t, e);
    var i = Zo;
    if (i && t) {
      var a = te(i).hoistableScripts, o = ko(t), r = a.get(o);
      r || (r = i.querySelector(rs(o)), r || (t = nt({ src: t, async: !0, type: "module" }, e), (e = Vn.get(o)) && Mh(t, e), r = i.createElement("script"), ge(r), Ve(r, "link", t), i.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function zg(t, e, i, a) {
    var o = (o = Nn.current) ? ls(o) : null;
    if (!o) throw Error(p(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof i.precedence == "string" && typeof i.href == "string" ? (i = Ho(i.href), e = te(
          o
        ).hoistableStyles, a = e.get(i), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(i, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (i.rel === "stylesheet" && typeof i.href == "string" && typeof i.precedence == "string") {
          t = Ho(i.href);
          var r = te(
            o
          ).hoistableStyles, f = r.get(t);
          if (f || (o = o.ownerDocument || o, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, r.set(t, f), (r = o.querySelector(
            os(t)
          )) ? r._p || (f.instance = r, f.state.loading = 5) : (r = Vn.get(t), r || (r = {
            rel: "preload",
            as: "style",
            href: i.href,
            crossOrigin: i.crossOrigin,
            integrity: i.integrity,
            media: i.media,
            hrefLang: i.hrefLang,
            referrerPolicy: i.referrerPolicy
          }, Vn.set(t, r)), ny(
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
        return e = i.async, i = i.src, typeof i == "string" && e && typeof e != "function" && typeof e != "symbol" ? (i = ko(i), e = te(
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
  function Ho(t) {
    return 'href="' + gt(t) + '"';
  }
  function os(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Eg(t) {
    return nt({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function ny(t, e, i, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Oi] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Oi] = !0, e.onload = e.onerror = ll.bind(null, e), Ve(e, "link", i), ge(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function ko(t) {
    return '[src="' + gt(t) + '"]';
  }
  function rs(t) {
    return "script[async]" + t;
  }
  function Ag(t, e, i) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + gt(i.href) + '"]'
          );
          if (a)
            return e.instance = a, ge(a), a;
          var o = nt({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), ge(a), Ve(a, "style", o), Qu(a, i.precedence, t), e.instance = a;
        case "stylesheet":
          o = Ho(i.href);
          var r = t.querySelector(
            os(o)
          );
          if (r)
            return e.state.loading |= 4, e.instance = r, ge(r), r;
          a = Eg(i), (o = Vn.get(o)) && Oh(a, o), r = (t.ownerDocument || t).createElement("link"), ge(r);
          var f = r;
          return f._p = new Promise(function(g, y) {
            f.onload = g, f.onerror = y;
          }), Ve(r, "link", a), e.state.loading |= 4, Qu(r, i.precedence, t), e.instance = r;
        case "script":
          return r = ko(i.src), (o = t.querySelector(
            rs(r)
          )) ? (e.instance = o, ge(o), o) : (a = i, (o = Vn.get(r)) && (a = nt({}, i), Mh(a, o)), t = t.ownerDocument || t, o = t.createElement("script"), ge(o), Ve(o, "link", a), t.head.appendChild(o), e.instance = o);
        case "void":
          return null;
        default:
          throw Error(p(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Qu(a, i.precedence, t));
    return e.instance;
  }
  function Qu(t, e, i) {
    for (var a = i.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = a.length ? a[a.length - 1] : null, r = o, f = 0; f < a.length; f++) {
      var g = a[f];
      if (g.dataset.precedence === e) r = g;
      else if (r !== o) break;
    }
    r ? r.parentNode.insertBefore(t, r.nextSibling) : (e = i.nodeType === 9 ? i.head : i, e.insertBefore(t, e.firstChild));
  }
  function Oh(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Mh(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Iu = null;
  function Og(t, e, i) {
    if (Iu === null) {
      var a = /* @__PURE__ */ new Map(), o = Iu = /* @__PURE__ */ new Map();
      o.set(i, a);
    } else
      o = Iu, a = o.get(i), a || (a = /* @__PURE__ */ new Map(), o.set(i, a));
    if (a.has(t)) return a;
    for (a.set(t, null), i = i.getElementsByTagName(t), o = 0; o < i.length; o++) {
      var r = i[o];
      if (!(r[It] || r[Me] || t === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = r.getAttribute(e) || "";
        f = t + f;
        var g = a.get(f);
        g ? g.push(r) : a.set(f, [r]);
      }
    }
    return a;
  }
  function Ch(t, e, i) {
    t = t.ownerDocument || t, t.head.insertBefore(
      i,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function iy(t, e, i) {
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
  function Mg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Cg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Ng(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Lg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Ng(e), t.suspenseyImages.push(e)), t = oy.bind(t), e.decode().then(t, t));
  }
  function ay(t, e, i, a) {
    if (i.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var o = Ho(a.href), r = e.querySelector(
          os(o)
        );
        if (r) {
          e = r._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ss.bind(t), e.then(t, t)), i.state.loading |= 4, i.instance = r, ge(r);
          return;
        }
        r = e.ownerDocument || e, a = Eg(a), (o = Vn.get(o)) && Oh(a, o), r = r.createElement("link"), ge(r);
        var f = r;
        f._p = new Promise(function(g, y) {
          f.onload = g, f.onerror = y;
        }), Ve(r, "link", a), i.instance = r;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(i, e), (e = i.state.preload) && (i.state.loading & 3) === 0 && (t.count++, i = ss.bind(t), e.addEventListener("load", i), e.addEventListener("error", i));
    }
  }
  var Ku = 0;
  function ly(t, e) {
    return t.stylesheets && t.count === 0 && Fu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(i) {
      var a = setTimeout(function() {
        if (t.stylesheets && Fu(t, t.stylesheets), t.unsuspend) {
          var r = t.unsuspend;
          t.unsuspend = null, r();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Ku === 0 && (Ku = 62500 * T_());
      var o = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Fu(t, t.stylesheets), t.unsuspend)) {
            var r = t.unsuspend;
            t.unsuspend = null, r();
          }
        },
        (t.imgBytes > Ku ? 50 : 800) + e
      );
      return t.unsuspend = i, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(o);
      };
    } : null;
  }
  function Dg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Fu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function ss() {
    this.count--, Dg(this);
  }
  function oy() {
    this.imgCount--, Dg(this);
  }
  var Ju = null;
  function Fu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ju = /* @__PURE__ */ new Map(), e.forEach(ry, t), Ju = null, ss.call(t));
  }
  function ry(t, e) {
    if (!(e.state.loading & 4)) {
      var i = Ju.get(t);
      if (i) var a = i.get(null);
      else {
        i = /* @__PURE__ */ new Map(), Ju.set(t, i);
        for (var o = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), r = 0; r < o.length; r++) {
          var f = o[r];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (i.set(f.dataset.precedence, f), a = f);
        }
        a && i.set(null, a);
      }
      o = e.instance, f = o.getAttribute("data-precedence"), r = i.get(f) || a, r === a && i.set(null, o), i.set(f, o), this.count++, a = ss.bind(this), o.addEventListener("load", a), o.addEventListener("error", a), r ? r.parentNode.insertBefore(o, r.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(o, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Po = {
    $$typeof: oe,
    Provider: null,
    Consumer: null,
    _currentValue: bn,
    _currentValue2: bn,
    _threadCount: 0
  };
  function sy(t, e, i, a, o, r, f, g, y) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ar(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ar(0), this.hiddenUpdates = ar(null), this.identifierPrefix = a, this.onUncaughtError = o, this.onCaughtError = r, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = y, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Rg(t, e, i, a, o, r, f, g, y, C, B, X) {
    return t = new sy(
      t,
      e,
      i,
      f,
      y,
      C,
      B,
      X,
      g
    ), e = 1, r === !0 && (e |= 24), r = xe(3, null, null, e), t.current = r, r.stateNode = t, e = Gc(), e.refCount++, t.pooledCache = e, e.refCount++, r.memoizedState = {
      element: a,
      isDehydrated: i,
      cache: e
    }, Ic(r), t;
  }
  function Bg(t) {
    return t ? (t = Ce, t) : Ce;
  }
  function jg(t, e, i, a, o, r) {
    o = Bg(o), a.context === null ? a.context = o : a.pendingContext = o, a = Ea(e), a.payload = { element: i }, r = r === void 0 ? null : r, r !== null && (a.callback = r), i = Aa(t, a, e), i !== null && (yn(i, t, e), Hr(i, t, e));
  }
  function Ug(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var i = t.retryLane;
      t.retryLane = i !== 0 && i < e ? i : e;
    }
  }
  function Nh(t, e) {
    Ug(t, e), (t = t.alternate) && Ug(t, e);
  }
  function Zg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Tt(t, 67108864);
      e !== null && yn(e, t, 67108864), Nh(t, 67108864);
    }
  }
  function Hg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = An();
      e = ta(e);
      var i = Tt(t, e);
      i !== null && yn(i, t, e), Nh(t, e);
    }
  }
  var qo = !0;
  function uy(t, e, i, a) {
    var o = ut.T;
    ut.T = null;
    var r = _t.p;
    try {
      _t.p = 2, Lh(t, e, i, a);
    } finally {
      _t.p = r, ut.T = o;
    }
  }
  function cy(t, e, i, a) {
    var o = ut.T;
    ut.T = null;
    var r = _t.p;
    try {
      _t.p = 8, Lh(t, e, i, a);
    } finally {
      _t.p = r, ut.T = o;
    }
  }
  function Lh(t, e, i, a) {
    if (qo) {
      var o = Dh(a);
      if (o === null)
        dh(
          t,
          e,
          a,
          Wu,
          i
        ), Pg(t, a);
      else if (hy(
        o,
        t,
        e,
        i,
        a
      ))
        a.stopPropagation();
      else if (Pg(t, a), e & 4 && -1 < fy.indexOf(t)) {
        for (; o !== null; ) {
          var r = ri(o);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
                  var f = oi(r.pendingLanes);
                  if (f !== 0) {
                    var g = r;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; f; ) {
                      var y = 1 << 31 - $e(f);
                      g.entanglements[1] |= y, f &= ~y;
                    }
                    Si(r), (Xt & 6) === 0 && (Uu = We() + 500, es(0));
                  }
                }
                break;
              case 31:
              case 13:
                g = Tt(r, 2), g !== null && yn(g, r, 2), ku(), Nh(r, 2);
            }
          if (r = Dh(a), r === null && dh(
            t,
            e,
            a,
            Wu,
            i
          ), r === o) break;
          o = r;
        }
        o !== null && a.stopPropagation();
      } else
        dh(
          t,
          e,
          a,
          null,
          i
        );
    }
  }
  function Dh(t) {
    return t = ur(t), Rh(t);
  }
  var Wu = null;
  function Rh(t) {
    if (Wu = null, t = sn(t), t !== null) {
      var e = x(t);
      if (e === null) t = null;
      else {
        var i = e.tag;
        if (i === 13) {
          if (t = A(e), t !== null) return t;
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
    return Wu = t, null;
  }
  function kg(t) {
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
        switch (ws()) {
          case tr:
            return 2;
          case er:
            return 8;
          case Yl:
          case yc:
            return 32;
          case zs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Bh = !1, Ha = null, ka = null, Pa = null, us = /* @__PURE__ */ new Map(), cs = /* @__PURE__ */ new Map(), qa = [], fy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Pg(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Ha = null;
        break;
      case "dragenter":
      case "dragleave":
        ka = null;
        break;
      case "mouseover":
      case "mouseout":
        Pa = null;
        break;
      case "pointerover":
      case "pointerout":
        us.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cs.delete(e.pointerId);
    }
  }
  function fs(t, e, i, a, o, r) {
    return t === null || t.nativeEvent !== r ? (t = {
      blockedOn: e,
      domEventName: i,
      eventSystemFlags: a,
      nativeEvent: r,
      targetContainers: [o]
    }, e !== null && (e = ri(e), e !== null && Zg(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, o !== null && e.indexOf(o) === -1 && e.push(o), t);
  }
  function hy(t, e, i, a, o) {
    switch (e) {
      case "focusin":
        return Ha = fs(
          Ha,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "dragenter":
        return ka = fs(
          ka,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "mouseover":
        return Pa = fs(
          Pa,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "pointerover":
        var r = o.pointerId;
        return us.set(
          r,
          fs(
            us.get(r) || null,
            t,
            e,
            i,
            a,
            o
          )
        ), !0;
      case "gotpointercapture":
        return r = o.pointerId, cs.set(
          r,
          fs(
            cs.get(r) || null,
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
  function qg(t) {
    var e = sn(t.target);
    if (e !== null) {
      var i = x(e);
      if (i !== null) {
        if (e = i.tag, e === 13) {
          if (e = A(i), e !== null) {
            t.blockedOn = e, Ms(t.priority, function() {
              Hg(i);
            });
            return;
          }
        } else if (e === 31) {
          if (e = j(i), e !== null) {
            t.blockedOn = e, Ms(t.priority, function() {
              Hg(i);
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
  function $u(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var i = Dh(t.nativeEvent);
      if (i === null) {
        i = t.nativeEvent;
        var a = new i.constructor(
          i.type,
          i
        );
        rl = a, i.target.dispatchEvent(a), rl = null;
      } else
        return e = ri(i), e !== null && Zg(e), t.blockedOn = i, !1;
      e.shift();
    }
    return !0;
  }
  function Yg(t, e, i) {
    $u(t) && i.delete(e);
  }
  function dy() {
    Bh = !1, Ha !== null && $u(Ha) && (Ha = null), ka !== null && $u(ka) && (ka = null), Pa !== null && $u(Pa) && (Pa = null), us.forEach(Yg), cs.forEach(Yg);
  }
  function tc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Bh || (Bh = !0, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      dy
    )));
  }
  var ec = null;
  function Gg(t) {
    ec !== t && (ec = t, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      function() {
        ec === t && (ec = null);
        for (var e = 0; e < t.length; e += 3) {
          var i = t[e], a = t[e + 1], o = t[e + 2];
          if (typeof a != "function") {
            if (Rh(a || i) === null)
              continue;
            break;
          }
          var r = ri(i);
          r !== null && (t.splice(e, 3), e -= 3, gf(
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
  function Yo(t) {
    function e(y) {
      return tc(y, t);
    }
    Ha !== null && tc(Ha, t), ka !== null && tc(ka, t), Pa !== null && tc(Pa, t), us.forEach(e), cs.forEach(e);
    for (var i = 0; i < qa.length; i++) {
      var a = qa[i];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < qa.length && (i = qa[0], i.blockedOn === null); )
      qg(i), i.blockedOn === null && qa.shift();
    if (i = (t.ownerDocument || t).$$reactFormReplay, i != null)
      for (a = 0; a < i.length; a += 3) {
        var o = i[a], r = i[a + 1], f = o[Le] || null;
        if (typeof r == "function")
          f || Gg(i);
        else if (f) {
          var g = null;
          if (r && r.hasAttribute("formAction")) {
            if (o = r, f = r[Le] || null)
              g = f.formAction;
            else if (Rh(o) !== null) continue;
          } else g = f.action;
          typeof g == "function" ? i[a + 1] = g : (i.splice(a, 3), a -= 3), Gg(i);
        }
      }
  }
  function Vg() {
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
  function jh(t) {
    this._internalRoot = t;
  }
  nc.prototype.render = jh.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(p(409));
    var i = e.current, a = An();
    jg(i, a, t, e, null, null);
  }, nc.prototype.unmount = jh.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      jg(t.current, 2, null, t, null, null), ku(), e[Dn] = null;
    }
  };
  function nc(t) {
    this._internalRoot = t;
  }
  nc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Os();
      t = { blockedOn: null, target: t, priority: e };
      for (var i = 0; i < qa.length && e !== 0 && e < qa[i].priority; i++) ;
      qa.splice(i, 0, t), i === 0 && qg(t);
    }
  };
  var Xg = m.version;
  if (Xg !== "19.3.1")
    throw Error(
      p(
        527,
        Xg,
        "19.3.1"
      )
    );
  _t.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(p(188)) : (t = Object.keys(t).join(","), Error(p(268, t)));
    return t = k(e), t = t !== null ? Y(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var my = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ut,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ic = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ic.isDisabled && ic.supportsFiber)
      try {
        $a = ic.inject(
          my
        ), Ze = ic;
      } catch {
      }
  }
  return ds.createRoot = function(t, e) {
    if (!_(t)) throw Error(p(299));
    var i = !1, a = "", o = Bm, r = jm, f = Um;
    return e != null && (e.unstable_strictMode === !0 && (i = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (o = e.onUncaughtError), e.onCaughtError !== void 0 && (r = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError)), e = Rg(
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
      Vg
    ), t[Dn] = e.current, hh(t), new jh(e);
  }, ds.hydrateRoot = function(t, e, i) {
    if (!_(t)) throw Error(p(299));
    var a = !1, o = "", r = Bm, f = jm, g = Um, y = null;
    return i != null && (i.unstable_strictMode === !0 && (a = !0), i.identifierPrefix !== void 0 && (o = i.identifierPrefix), i.onUncaughtError !== void 0 && (r = i.onUncaughtError), i.onCaughtError !== void 0 && (f = i.onCaughtError), i.onRecoverableError !== void 0 && (g = i.onRecoverableError), i.formState !== void 0 && (y = i.formState)), e = Rg(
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
      Vg
    ), e.context = Bg(null), i = e.current, a = An(), a = ta(a), o = Ea(a), o.callback = null, Aa(i, o, a), i = a, e.current.lanes = i, il(e, i), Si(e), t[Dn] = e.current, hh(t), new nc(e);
  }, ds.version = "19.3.1", ds;
}
var nv;
function Ey() {
  if (nv) return Zh.exports;
  nv = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (m) {
        console.error(m);
      }
  }
  return u(), Zh.exports = zy(), Zh.exports;
}
var Ay = Ey();
/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */
function Oy(u, m, d) {
  return (m = Cy(m)) in u ? Object.defineProperty(u, m, {
    value: d,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : u[m] = d, u;
}
function iv(u, m) {
  var d = Object.keys(u);
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(u);
    m && (p = p.filter(function(_) {
      return Object.getOwnPropertyDescriptor(u, _).enumerable;
    })), d.push.apply(d, p);
  }
  return d;
}
function K(u) {
  for (var m = 1; m < arguments.length; m++) {
    var d = arguments[m] != null ? arguments[m] : {};
    m % 2 ? iv(Object(d), !0).forEach(function(p) {
      Oy(u, p, d[p]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(u, Object.getOwnPropertyDescriptors(d)) : iv(Object(d)).forEach(function(p) {
      Object.defineProperty(u, p, Object.getOwnPropertyDescriptor(d, p));
    });
  }
  return u;
}
function My(u, m) {
  if (typeof u != "object" || !u) return u;
  var d = u[Symbol.toPrimitive];
  if (d !== void 0) {
    var p = d.call(u, m);
    if (typeof p != "object") return p;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (m === "string" ? String : Number)(u);
}
function Cy(u) {
  var m = My(u, "string");
  return typeof m == "symbol" ? m : m + "";
}
const av = () => {
};
let bd = {}, Yv = {}, Gv = null, Vv = {
  mark: av,
  measure: av
};
try {
  typeof window < "u" && (bd = window), typeof document < "u" && (Yv = document), typeof MutationObserver < "u" && (Gv = MutationObserver), typeof performance < "u" && (Vv = performance);
} catch {
}
const {
  userAgent: lv = ""
} = bd.navigator || {}, Xa = bd, re = Yv, ov = Gv, lc = Vv;
Xa.document;
const Ki = !!re.documentElement && !!re.head && typeof re.addEventListener == "function" && typeof re.createElement == "function", Xv = ~lv.indexOf("MSIE") || ~lv.indexOf("Trident/");
var Ny = /fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/, Ly = /Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i, Qv = {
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
}, Dy = {
  GROUP: "duotone-group",
  PRIMARY: "primary",
  SECONDARY: "secondary"
}, Iv = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone"], Fe = "classic", hc = "duotone", Ry = "sharp", By = "sharp-duotone", Kv = [Fe, hc, Ry, By], jy = {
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
}, Uy = {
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
}, Zy = /* @__PURE__ */ new Map([["classic", {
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
}]]), Hy = {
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
}, ky = ["fak", "fa-kit", "fakd", "fa-kit-duotone"], rv = {
  kit: {
    fak: "kit",
    "fa-kit": "kit"
  },
  "kit-duotone": {
    fakd: "kit-duotone",
    "fa-kit-duotone": "kit-duotone"
  }
}, Py = ["kit"], qy = {
  kit: {
    "fa-kit": "fak"
  }
}, Yy = ["fak", "fakd"], Gy = {
  kit: {
    fak: "fa-kit"
  }
}, sv = {
  kit: {
    kit: "fak"
  },
  "kit-duotone": {
    "kit-duotone": "fakd"
  }
}, oc = {
  GROUP: "duotone-group",
  SWAP_OPACITY: "swap-opacity",
  PRIMARY: "primary",
  SECONDARY: "secondary"
}, Vy = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone"], Xy = ["fak", "fa-kit", "fakd", "fa-kit-duotone"], Qy = {
  "Font Awesome Kit": {
    400: "fak",
    normal: "fak"
  },
  "Font Awesome Kit Duotone": {
    400: "fakd",
    normal: "fakd"
  }
}, Iy = {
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
}, Ky = {
  classic: ["fas", "far", "fal", "fat", "fad"],
  duotone: ["fadr", "fadl", "fadt"],
  sharp: ["fass", "fasr", "fasl", "fast"],
  "sharp-duotone": ["fasds", "fasdr", "fasdl", "fasdt"]
}, Wh = {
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
}, Jy = ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands"], $h = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", ...Vy, ...Jy], Fy = ["solid", "regular", "light", "thin", "duotone", "brands"], Jv = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], Wy = Jv.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]), $y = [...Object.keys(Ky), ...Fy, "2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "fw", "inverse", "layers-counter", "layers-text", "layers", "li", "pull-left", "pull-right", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", oc.GROUP, oc.SWAP_OPACITY, oc.PRIMARY, oc.SECONDARY].concat(Jv.map((u) => "".concat(u, "x"))).concat(Wy.map((u) => "w-".concat(u))), t1 = {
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
const Qi = "___FONT_AWESOME___", td = 16, Fv = "fa", Wv = "svg-inline--fa", Ul = "data-fa-i2svg", ed = "data-fa-pseudo-element", e1 = "data-fa-pseudo-element-pending", xd = "data-prefix", Sd = "data-icon", uv = "fontawesome-i2svg", n1 = "async", i1 = ["HTML", "HEAD", "STYLE", "SCRIPT"], $v = (() => {
  try {
    return !0;
  } catch {
    return !1;
  }
})();
function Ss(u) {
  return new Proxy(u, {
    get(m, d) {
      return d in m ? m[d] : m[Fe];
    }
  });
}
const t0 = K({}, Qv);
t0[Fe] = K(K(K(K({}, {
  "fa-duotone": "duotone"
}), Qv[Fe]), rv.kit), rv["kit-duotone"]);
const a1 = Ss(t0), nd = K({}, Hy);
nd[Fe] = K(K(K(K({}, {
  duotone: "fad"
}), nd[Fe]), sv.kit), sv["kit-duotone"]);
const cv = Ss(nd), id = K({}, Wh);
id[Fe] = K(K({}, id[Fe]), Gy.kit);
const Td = Ss(id), ad = K({}, Iy);
ad[Fe] = K(K({}, ad[Fe]), qy.kit);
Ss(ad);
const l1 = Ny, e0 = "fa-layers-text", o1 = Ly, r1 = K({}, jy);
Ss(r1);
const s1 = ["class", "data-prefix", "data-icon", "data-fa-transform", "data-fa-mask"], Yh = Dy, u1 = [...Py, ...$y], vs = Xa.FontAwesomeConfig || {};
function c1(u) {
  var m = re.querySelector("script[" + u + "]");
  if (m)
    return m.getAttribute(u);
}
function f1(u) {
  return u === "" ? !0 : u === "false" ? !1 : u === "true" ? !0 : u;
}
re && typeof re.querySelector == "function" && [["data-family-prefix", "familyPrefix"], ["data-css-prefix", "cssPrefix"], ["data-family-default", "familyDefault"], ["data-style-default", "styleDefault"], ["data-replacement-class", "replacementClass"], ["data-auto-replace-svg", "autoReplaceSvg"], ["data-auto-add-css", "autoAddCss"], ["data-auto-a11y", "autoA11y"], ["data-search-pseudo-elements", "searchPseudoElements"], ["data-observe-mutations", "observeMutations"], ["data-mutate-approach", "mutateApproach"], ["data-keep-original-source", "keepOriginalSource"], ["data-measure-performance", "measurePerformance"], ["data-show-missing-icons", "showMissingIcons"]].forEach((m) => {
  let [d, p] = m;
  const _ = f1(c1(d));
  _ != null && (vs[p] = _);
});
const n0 = {
  styleDefault: "solid",
  familyDefault: Fe,
  cssPrefix: Fv,
  replacementClass: Wv,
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
vs.familyPrefix && (vs.cssPrefix = vs.familyPrefix);
const Xo = K(K({}, n0), vs);
Xo.autoReplaceSvg || (Xo.observeMutations = !1);
const ft = {};
Object.keys(n0).forEach((u) => {
  Object.defineProperty(ft, u, {
    enumerable: !0,
    set: function(m) {
      Xo[u] = m, _s.forEach((d) => d(ft));
    },
    get: function() {
      return Xo[u];
    }
  });
});
Object.defineProperty(ft, "familyPrefix", {
  enumerable: !0,
  set: function(u) {
    Xo.cssPrefix = u, _s.forEach((m) => m(ft));
  },
  get: function() {
    return Xo.cssPrefix;
  }
});
Xa.FontAwesomeConfig = ft;
const _s = [];
function h1(u) {
  return _s.push(u), () => {
    _s.splice(_s.indexOf(u), 1);
  };
}
const Ga = td, wi = {
  size: 16,
  x: 0,
  y: 0,
  rotate: 0,
  flipX: !1,
  flipY: !1
};
function d1(u) {
  if (!u || !Ki)
    return;
  const m = re.createElement("style");
  m.setAttribute("type", "text/css"), m.innerHTML = u;
  const d = re.head.childNodes;
  let p = null;
  for (let _ = d.length - 1; _ > -1; _--) {
    const x = d[_], A = (x.tagName || "").toUpperCase();
    ["STYLE", "LINK"].indexOf(A) > -1 && (p = x);
  }
  return re.head.insertBefore(m, p), u;
}
const m1 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function ys() {
  let u = 12, m = "";
  for (; u-- > 0; )
    m += m1[Math.random() * 62 | 0];
  return m;
}
function Io(u) {
  const m = [];
  for (let d = (u || []).length >>> 0; d--; )
    m[d] = u[d];
  return m;
}
function wd(u) {
  return u.classList ? Io(u.classList) : (u.getAttribute("class") || "").split(" ").filter((m) => m);
}
function i0(u) {
  return "".concat(u).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function p1(u) {
  return Object.keys(u || {}).reduce((m, d) => m + "".concat(d, '="').concat(i0(u[d]), '" '), "").trim();
}
function dc(u) {
  return Object.keys(u || {}).reduce((m, d) => m + "".concat(d, ": ").concat(u[d].trim(), ";"), "");
}
function zd(u) {
  return u.size !== wi.size || u.x !== wi.x || u.y !== wi.y || u.rotate !== wi.rotate || u.flipX || u.flipY;
}
function g1(u) {
  let {
    transform: m,
    containerWidth: d,
    iconWidth: p
  } = u;
  const _ = {
    transform: "translate(".concat(d / 2, " 256)")
  }, x = "translate(".concat(m.x * 32, ", ").concat(m.y * 32, ") "), A = "scale(".concat(m.size / 16 * (m.flipX ? -1 : 1), ", ").concat(m.size / 16 * (m.flipY ? -1 : 1), ") "), j = "rotate(".concat(m.rotate, " 0 0)"), Z = {
    transform: "".concat(x, " ").concat(A, " ").concat(j)
  }, k = {
    transform: "translate(".concat(p / 2 * -1, " -256)")
  };
  return {
    outer: _,
    inner: Z,
    path: k
  };
}
function v1(u) {
  let {
    transform: m,
    width: d = td,
    height: p = td,
    startCentered: _ = !1
  } = u, x = "";
  return _ && Xv ? x += "translate(".concat(m.x / Ga - d / 2, "em, ").concat(m.y / Ga - p / 2, "em) ") : _ ? x += "translate(calc(-50% + ".concat(m.x / Ga, "em), calc(-50% + ").concat(m.y / Ga, "em)) ") : x += "translate(".concat(m.x / Ga, "em, ").concat(m.y / Ga, "em) "), x += "scale(".concat(m.size / Ga * (m.flipX ? -1 : 1), ", ").concat(m.size / Ga * (m.flipY ? -1 : 1), ") "), x += "rotate(".concat(m.rotate, "deg) "), x;
}
var _1 = `:root, :host {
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
function a0() {
  const u = Fv, m = Wv, d = ft.cssPrefix, p = ft.replacementClass;
  let _ = _1;
  if (d !== u || p !== m) {
    const x = new RegExp("\\.".concat(u, "\\-"), "g"), A = new RegExp("\\--".concat(u, "\\-"), "g"), j = new RegExp("\\.".concat(m), "g");
    _ = _.replace(x, ".".concat(d, "-")).replace(A, "--".concat(d, "-")).replace(j, ".".concat(p));
  }
  return _;
}
let fv = !1;
function Gh() {
  ft.autoAddCss && !fv && (d1(a0()), fv = !0);
}
var y1 = {
  mixout() {
    return {
      dom: {
        css: a0,
        insertCss: Gh
      }
    };
  },
  hooks() {
    return {
      beforeDOMElementCreation() {
        Gh();
      },
      beforeI2svg() {
        Gh();
      }
    };
  }
};
const Ii = Xa || {};
Ii[Qi] || (Ii[Qi] = {});
Ii[Qi].styles || (Ii[Qi].styles = {});
Ii[Qi].hooks || (Ii[Qi].hooks = {});
Ii[Qi].shims || (Ii[Qi].shims = []);
var zi = Ii[Qi];
const l0 = [], o0 = function() {
  re.removeEventListener("DOMContentLoaded", o0), uc = 1, l0.map((u) => u());
};
let uc = !1;
Ki && (uc = (re.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(re.readyState), uc || re.addEventListener("DOMContentLoaded", o0));
function b1(u) {
  Ki && (uc ? setTimeout(u, 0) : l0.push(u));
}
function Ts(u) {
  const {
    tag: m,
    attributes: d = {},
    children: p = []
  } = u;
  return typeof u == "string" ? i0(u) : "<".concat(m, " ").concat(p1(d), ">").concat(p.map(Ts).join(""), "</").concat(m, ">");
}
function hv(u, m, d) {
  if (u && u[m] && u[m][d])
    return {
      prefix: m,
      iconName: d,
      icon: u[m][d]
    };
}
var Vh = function(m, d, p, _) {
  var x = Object.keys(m), A = x.length, j = d, Z, k, Y;
  for (p === void 0 ? (Z = 1, Y = m[x[0]]) : (Z = 0, Y = p); Z < A; Z++)
    k = x[Z], Y = j(Y, m[k], k, m);
  return Y;
};
function x1(u) {
  const m = [];
  let d = 0;
  const p = u.length;
  for (; d < p; ) {
    const _ = u.charCodeAt(d++);
    if (_ >= 55296 && _ <= 56319 && d < p) {
      const x = u.charCodeAt(d++);
      (x & 64512) == 56320 ? m.push(((_ & 1023) << 10) + (x & 1023) + 65536) : (m.push(_), d--);
    } else
      m.push(_);
  }
  return m;
}
function ld(u) {
  const m = x1(u);
  return m.length === 1 ? m[0].toString(16) : null;
}
function S1(u, m) {
  const d = u.length;
  let p = u.charCodeAt(m), _;
  return p >= 55296 && p <= 56319 && d > m + 1 && (_ = u.charCodeAt(m + 1), _ >= 56320 && _ <= 57343) ? (p - 55296) * 1024 + _ - 56320 + 65536 : p;
}
function dv(u) {
  return Object.keys(u).reduce((m, d) => {
    const p = u[d];
    return !!p.icon ? m[p.iconName] = p.icon : m[d] = p, m;
  }, {});
}
function od(u, m) {
  let d = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  const {
    skipHooks: p = !1
  } = d, _ = dv(m);
  typeof zi.hooks.addPack == "function" && !p ? zi.hooks.addPack(u, dv(m)) : zi.styles[u] = K(K({}, zi.styles[u] || {}), _), u === "fas" && od("fa", m);
}
const {
  styles: bs,
  shims: T1
} = zi, r0 = Object.keys(Td), w1 = r0.reduce((u, m) => (u[m] = Object.keys(Td[m]), u), {});
let Ed = null, s0 = {}, u0 = {}, c0 = {}, f0 = {}, h0 = {};
function z1(u) {
  return ~u1.indexOf(u);
}
function E1(u, m) {
  const d = m.split("-"), p = d[0], _ = d.slice(1).join("-");
  return p === u && _ !== "" && !z1(_) ? _ : null;
}
const d0 = () => {
  const u = (p) => Vh(bs, (_, x, A) => (_[A] = Vh(x, p, {}), _), {});
  s0 = u((p, _, x) => (_[3] && (p[_[3]] = x), _[2] && _[2].filter((j) => typeof j == "number").forEach((j) => {
    p[j.toString(16)] = x;
  }), p)), u0 = u((p, _, x) => (p[x] = x, _[2] && _[2].filter((j) => typeof j == "string").forEach((j) => {
    p[j] = x;
  }), p)), h0 = u((p, _, x) => {
    const A = _[2];
    return p[x] = x, A.forEach((j) => {
      p[j] = x;
    }), p;
  });
  const m = "far" in bs || ft.autoFetchSvg, d = Vh(T1, (p, _) => {
    const x = _[0];
    let A = _[1];
    const j = _[2];
    return A === "far" && !m && (A = "fas"), typeof x == "string" && (p.names[x] = {
      prefix: A,
      iconName: j
    }), typeof x == "number" && (p.unicodes[x.toString(16)] = {
      prefix: A,
      iconName: j
    }), p;
  }, {
    names: {},
    unicodes: {}
  });
  c0 = d.names, f0 = d.unicodes, Ed = mc(ft.styleDefault, {
    family: ft.familyDefault
  });
};
h1((u) => {
  Ed = mc(u.styleDefault, {
    family: ft.familyDefault
  });
});
d0();
function Ad(u, m) {
  return (s0[u] || {})[m];
}
function A1(u, m) {
  return (u0[u] || {})[m];
}
function Bl(u, m) {
  return (h0[u] || {})[m];
}
function m0(u) {
  return c0[u] || {
    prefix: null,
    iconName: null
  };
}
function O1(u) {
  const m = f0[u], d = Ad("fas", u);
  return m || (d ? {
    prefix: "fas",
    iconName: d
  } : null) || {
    prefix: null,
    iconName: null
  };
}
function Qa() {
  return Ed;
}
const p0 = () => ({
  prefix: null,
  iconName: null,
  rest: []
});
function M1(u) {
  let m = Fe;
  const d = r0.reduce((p, _) => (p[_] = "".concat(ft.cssPrefix, "-").concat(_), p), {});
  return Kv.forEach((p) => {
    (u.includes(d[p]) || u.some((_) => w1[p].includes(_))) && (m = p);
  }), m;
}
function mc(u) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    family: d = Fe
  } = m, p = a1[d][u];
  if (d === hc && !u)
    return "fad";
  const _ = cv[d][u] || cv[d][p], x = u in zi.styles ? u : null;
  return _ || x || null;
}
function C1(u) {
  let m = [], d = null;
  return u.forEach((p) => {
    const _ = E1(ft.cssPrefix, p);
    _ ? d = _ : p && m.push(p);
  }), {
    iconName: d,
    rest: m
  };
}
function mv(u) {
  return u.sort().filter((m, d, p) => p.indexOf(m) === d);
}
function pc(u) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    skipLookups: d = !1
  } = m;
  let p = null;
  const _ = $h.concat(Xy), x = mv(u.filter((T) => _.includes(T))), A = mv(u.filter((T) => !$h.includes(T))), j = x.filter((T) => (p = T, !Iv.includes(T))), [Z = null] = j, k = M1(x), Y = K(K({}, C1(A)), {}, {
    prefix: mc(Z, {
      family: k
    })
  });
  return K(K(K({}, Y), R1({
    values: u,
    family: k,
    styles: bs,
    config: ft,
    canonical: Y,
    givenPrefix: p
  })), N1(d, p, Y));
}
function N1(u, m, d) {
  let {
    prefix: p,
    iconName: _
  } = d;
  if (u || !p || !_)
    return {
      prefix: p,
      iconName: _
    };
  const x = m === "fa" ? m0(_) : {}, A = Bl(p, _);
  return _ = x.iconName || A || _, p = x.prefix || p, p === "far" && !bs.far && bs.fas && !ft.autoFetchSvg && (p = "fas"), {
    prefix: p,
    iconName: _
  };
}
const L1 = Kv.filter((u) => u !== Fe || u !== hc), D1 = Object.keys(Wh).filter((u) => u !== Fe).map((u) => Object.keys(Wh[u])).flat();
function R1(u) {
  const {
    values: m,
    family: d,
    canonical: p,
    givenPrefix: _ = "",
    styles: x = {},
    config: A = {}
  } = u, j = d === hc, Z = m.includes("fa-duotone") || m.includes("fad"), k = A.familyDefault === "duotone", Y = p.prefix === "fad" || p.prefix === "fa-duotone";
  if (!j && (Z || k || Y) && (p.prefix = "fad"), (m.includes("fa-brands") || m.includes("fab")) && (p.prefix = "fab"), !p.prefix && L1.includes(d) && (Object.keys(x).find((q) => D1.includes(q)) || A.autoFetchSvg)) {
    const q = Zy.get(d).defaultShortPrefixId;
    p.prefix = q, p.iconName = Bl(p.prefix, p.iconName) || p.iconName;
  }
  return (p.prefix === "fa" || _ === "fa") && (p.prefix = Qa() || "fas"), p;
}
class B1 {
  constructor() {
    this.definitions = {};
  }
  add() {
    for (var m = arguments.length, d = new Array(m), p = 0; p < m; p++)
      d[p] = arguments[p];
    const _ = d.reduce(this._pullDefinitions, {});
    Object.keys(_).forEach((x) => {
      this.definitions[x] = K(K({}, this.definitions[x] || {}), _[x]), od(x, _[x]);
      const A = Td[Fe][x];
      A && od(A, _[x]), d0();
    });
  }
  reset() {
    this.definitions = {};
  }
  _pullDefinitions(m, d) {
    const p = d.prefix && d.iconName && d.icon ? {
      0: d
    } : d;
    return Object.keys(p).map((_) => {
      const {
        prefix: x,
        iconName: A,
        icon: j
      } = p[_], Z = j[2];
      m[x] || (m[x] = {}), Z.length > 0 && Z.forEach((k) => {
        typeof k == "string" && (m[x][k] = j);
      }), m[x][A] = j;
    }), m;
  }
}
let pv = [], Go = {};
const Vo = {}, j1 = Object.keys(Vo);
function U1(u, m) {
  let {
    mixoutsTo: d
  } = m;
  return pv = u, Go = {}, Object.keys(Vo).forEach((p) => {
    j1.indexOf(p) === -1 && delete Vo[p];
  }), pv.forEach((p) => {
    const _ = p.mixout ? p.mixout() : {};
    if (Object.keys(_).forEach((x) => {
      typeof _[x] == "function" && (d[x] = _[x]), typeof _[x] == "object" && Object.keys(_[x]).forEach((A) => {
        d[x] || (d[x] = {}), d[x][A] = _[x][A];
      });
    }), p.hooks) {
      const x = p.hooks();
      Object.keys(x).forEach((A) => {
        Go[A] || (Go[A] = []), Go[A].push(x[A]);
      });
    }
    p.provides && p.provides(Vo);
  }), d;
}
function rd(u, m) {
  for (var d = arguments.length, p = new Array(d > 2 ? d - 2 : 0), _ = 2; _ < d; _++)
    p[_ - 2] = arguments[_];
  return (Go[u] || []).forEach((A) => {
    m = A.apply(null, [m, ...p]);
  }), m;
}
function Zl(u) {
  for (var m = arguments.length, d = new Array(m > 1 ? m - 1 : 0), p = 1; p < m; p++)
    d[p - 1] = arguments[p];
  (Go[u] || []).forEach((x) => {
    x.apply(null, d);
  });
}
function Ia() {
  const u = arguments[0], m = Array.prototype.slice.call(arguments, 1);
  return Vo[u] ? Vo[u].apply(null, m) : void 0;
}
function sd(u) {
  u.prefix === "fa" && (u.prefix = "fas");
  let {
    iconName: m
  } = u;
  const d = u.prefix || Qa();
  if (m)
    return m = Bl(d, m) || m, hv(g0.definitions, d, m) || hv(zi.styles, d, m);
}
const g0 = new B1(), Z1 = () => {
  ft.autoReplaceSvg = !1, ft.observeMutations = !1, Zl("noAuto");
}, H1 = {
  i2svg: function() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    return Ki ? (Zl("beforeI2svg", u), Ia("pseudoElements2svg", u), Ia("i2svg", u)) : Promise.reject(new Error("Operation requires a DOM of some kind."));
  },
  watch: function() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    const {
      autoReplaceSvgRoot: m
    } = u;
    ft.autoReplaceSvg === !1 && (ft.autoReplaceSvg = !0), ft.observeMutations = !0, b1(() => {
      P1({
        autoReplaceSvgRoot: m
      }), Zl("watch", u);
    });
  }
}, k1 = {
  icon: (u) => {
    if (u === null)
      return null;
    if (typeof u == "object" && u.prefix && u.iconName)
      return {
        prefix: u.prefix,
        iconName: Bl(u.prefix, u.iconName) || u.iconName
      };
    if (Array.isArray(u) && u.length === 2) {
      const m = u[1].indexOf("fa-") === 0 ? u[1].slice(3) : u[1], d = mc(u[0]);
      return {
        prefix: d,
        iconName: Bl(d, m) || m
      };
    }
    if (typeof u == "string" && (u.indexOf("".concat(ft.cssPrefix, "-")) > -1 || u.match(l1))) {
      const m = pc(u.split(" "), {
        skipLookups: !0
      });
      return {
        prefix: m.prefix || Qa(),
        iconName: Bl(m.prefix, m.iconName) || m.iconName
      };
    }
    if (typeof u == "string") {
      const m = Qa();
      return {
        prefix: m,
        iconName: Bl(m, u) || u
      };
    }
  }
}, Mn = {
  noAuto: Z1,
  config: ft,
  dom: H1,
  parse: k1,
  library: g0,
  findIconDefinition: sd,
  toHtml: Ts
}, P1 = function() {
  let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const {
    autoReplaceSvgRoot: m = re
  } = u;
  (Object.keys(zi.styles).length > 0 || ft.autoFetchSvg) && Ki && ft.autoReplaceSvg && Mn.dom.i2svg({
    node: m
  });
};
function gc(u, m) {
  return Object.defineProperty(u, "abstract", {
    get: m
  }), Object.defineProperty(u, "html", {
    get: function() {
      return u.abstract.map((d) => Ts(d));
    }
  }), Object.defineProperty(u, "node", {
    get: function() {
      if (!Ki) return;
      const d = re.createElement("div");
      return d.innerHTML = u.html, d.children;
    }
  }), u;
}
function q1(u) {
  let {
    children: m,
    main: d,
    mask: p,
    attributes: _,
    styles: x,
    transform: A
  } = u;
  if (zd(A) && d.found && !p.found) {
    const {
      width: j,
      height: Z
    } = d, k = {
      x: j / Z / 2,
      y: 0.5
    };
    _.style = dc(K(K({}, x), {}, {
      "transform-origin": "".concat(k.x + A.x / 16, "em ").concat(k.y + A.y / 16, "em")
    }));
  }
  return [{
    tag: "svg",
    attributes: _,
    children: m
  }];
}
function Y1(u) {
  let {
    prefix: m,
    iconName: d,
    children: p,
    attributes: _,
    symbol: x
  } = u;
  const A = x === !0 ? "".concat(m, "-").concat(ft.cssPrefix, "-").concat(d) : x;
  return [{
    tag: "svg",
    attributes: {
      style: "display: none;"
    },
    children: [{
      tag: "symbol",
      attributes: K(K({}, _), {}, {
        id: A
      }),
      children: p
    }]
  }];
}
function Od(u) {
  const {
    icons: {
      main: m,
      mask: d
    },
    prefix: p,
    iconName: _,
    transform: x,
    symbol: A,
    title: j,
    maskId: Z,
    titleId: k,
    extra: Y,
    watchable: T = !1
  } = u, {
    width: q,
    height: at
  } = d.found ? d : m, ht = Yy.includes(p), V = [ft.replacementClass, _ ? "".concat(ft.cssPrefix, "-").concat(_) : ""].filter((Gt) => Y.classes.indexOf(Gt) === -1).filter((Gt) => Gt !== "" || !!Gt).concat(Y.classes).join(" ");
  let P = {
    children: [],
    attributes: K(K({}, Y.attributes), {}, {
      "data-prefix": p,
      "data-icon": _,
      class: V,
      role: Y.attributes.role || "img",
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 ".concat(q, " ").concat(at)
    })
  };
  const tt = ht && !~Y.classes.indexOf("fa-fw") ? {
    width: "".concat(q / at * 16 * 0.0625, "em")
  } : {};
  T && (P.attributes[Ul] = ""), j && (P.children.push({
    tag: "title",
    attributes: {
      id: P.attributes["aria-labelledby"] || "title-".concat(k || ys())
    },
    children: [j]
  }), delete P.attributes.title);
  const J = K(K({}, P), {}, {
    prefix: p,
    iconName: _,
    main: m,
    mask: d,
    maskId: Z,
    transform: x,
    symbol: A,
    styles: K(K({}, tt), Y.styles)
  }), {
    children: st,
    attributes: Yt
  } = d.found && m.found ? Ia("generateAbstractMask", J) || {
    children: [],
    attributes: {}
  } : Ia("generateAbstractIcon", J) || {
    children: [],
    attributes: {}
  };
  return J.children = st, J.attributes = Yt, A ? Y1(J) : q1(J);
}
function gv(u) {
  const {
    content: m,
    width: d,
    height: p,
    transform: _,
    title: x,
    extra: A,
    watchable: j = !1
  } = u, Z = K(K(K({}, A.attributes), x ? {
    title: x
  } : {}), {}, {
    class: A.classes.join(" ")
  });
  j && (Z[Ul] = "");
  const k = K({}, A.styles);
  zd(_) && (k.transform = v1({
    transform: _,
    startCentered: !0,
    width: d,
    height: p
  }), k["-webkit-transform"] = k.transform);
  const Y = dc(k);
  Y.length > 0 && (Z.style = Y);
  const T = [];
  return T.push({
    tag: "span",
    attributes: Z,
    children: [m]
  }), x && T.push({
    tag: "span",
    attributes: {
      class: "sr-only"
    },
    children: [x]
  }), T;
}
function G1(u) {
  const {
    content: m,
    title: d,
    extra: p
  } = u, _ = K(K(K({}, p.attributes), d ? {
    title: d
  } : {}), {}, {
    class: p.classes.join(" ")
  }), x = dc(p.styles);
  x.length > 0 && (_.style = x);
  const A = [];
  return A.push({
    tag: "span",
    attributes: _,
    children: [m]
  }), d && A.push({
    tag: "span",
    attributes: {
      class: "sr-only"
    },
    children: [d]
  }), A;
}
const {
  styles: Xh
} = zi;
function ud(u) {
  const m = u[0], d = u[1], [p] = u.slice(4);
  let _ = null;
  return Array.isArray(p) ? _ = {
    tag: "g",
    attributes: {
      class: "".concat(ft.cssPrefix, "-").concat(Yh.GROUP)
    },
    children: [{
      tag: "path",
      attributes: {
        class: "".concat(ft.cssPrefix, "-").concat(Yh.SECONDARY),
        fill: "currentColor",
        d: p[0]
      }
    }, {
      tag: "path",
      attributes: {
        class: "".concat(ft.cssPrefix, "-").concat(Yh.PRIMARY),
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
    width: m,
    height: d,
    icon: _
  };
}
const V1 = {
  found: !1,
  width: 512,
  height: 512
};
function X1(u, m) {
  !$v && !ft.showMissingIcons && u && console.error('Icon with name "'.concat(u, '" and prefix "').concat(m, '" is missing.'));
}
function cd(u, m) {
  let d = m;
  return m === "fa" && ft.styleDefault !== null && (m = Qa()), new Promise((p, _) => {
    if (d === "fa") {
      const x = m0(u) || {};
      u = x.iconName || u, m = x.prefix || m;
    }
    if (u && m && Xh[m] && Xh[m][u]) {
      const x = Xh[m][u];
      return p(ud(x));
    }
    X1(u, m), p(K(K({}, V1), {}, {
      icon: ft.showMissingIcons && u ? Ia("missingIconAbstract") || {} : {}
    }));
  });
}
const vv = () => {
}, fd = ft.measurePerformance && lc && lc.mark && lc.measure ? lc : {
  mark: vv,
  measure: vv
}, ms = 'FA "6.7.2"', Q1 = (u) => (fd.mark("".concat(ms, " ").concat(u, " begins")), () => v0(u)), v0 = (u) => {
  fd.mark("".concat(ms, " ").concat(u, " ends")), fd.measure("".concat(ms, " ").concat(u), "".concat(ms, " ").concat(u, " begins"), "".concat(ms, " ").concat(u, " ends"));
};
var Md = {
  begin: Q1,
  end: v0
};
const rc = () => {
};
function _v(u) {
  return typeof (u.getAttribute ? u.getAttribute(Ul) : null) == "string";
}
function I1(u) {
  const m = u.getAttribute ? u.getAttribute(xd) : null, d = u.getAttribute ? u.getAttribute(Sd) : null;
  return m && d;
}
function K1(u) {
  return u && u.classList && u.classList.contains && u.classList.contains(ft.replacementClass);
}
function J1() {
  return ft.autoReplaceSvg === !0 ? sc.replace : sc[ft.autoReplaceSvg] || sc.replace;
}
function F1(u) {
  return re.createElementNS("http://www.w3.org/2000/svg", u);
}
function W1(u) {
  return re.createElement(u);
}
function _0(u) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    ceFn: d = u.tag === "svg" ? F1 : W1
  } = m;
  if (typeof u == "string")
    return re.createTextNode(u);
  const p = d(u.tag);
  return Object.keys(u.attributes || []).forEach(function(x) {
    p.setAttribute(x, u.attributes[x]);
  }), (u.children || []).forEach(function(x) {
    p.appendChild(_0(x, {
      ceFn: d
    }));
  }), p;
}
function $1(u) {
  let m = " ".concat(u.outerHTML, " ");
  return m = "".concat(m, "Font Awesome fontawesome.com "), m;
}
const sc = {
  replace: function(u) {
    const m = u[0];
    if (m.parentNode)
      if (u[1].forEach((d) => {
        m.parentNode.insertBefore(_0(d), m);
      }), m.getAttribute(Ul) === null && ft.keepOriginalSource) {
        let d = re.createComment($1(m));
        m.parentNode.replaceChild(d, m);
      } else
        m.remove();
  },
  nest: function(u) {
    const m = u[0], d = u[1];
    if (~wd(m).indexOf(ft.replacementClass))
      return sc.replace(u);
    const p = new RegExp("".concat(ft.cssPrefix, "-.*"));
    if (delete d[0].attributes.id, d[0].attributes.class) {
      const x = d[0].attributes.class.split(" ").reduce((A, j) => (j === ft.replacementClass || j.match(p) ? A.toSvg.push(j) : A.toNode.push(j), A), {
        toNode: [],
        toSvg: []
      });
      d[0].attributes.class = x.toSvg.join(" "), x.toNode.length === 0 ? m.removeAttribute("class") : m.setAttribute("class", x.toNode.join(" "));
    }
    const _ = d.map((x) => Ts(x)).join(`
`);
    m.setAttribute(Ul, ""), m.innerHTML = _;
  }
};
function yv(u) {
  u();
}
function y0(u, m) {
  const d = typeof m == "function" ? m : rc;
  if (u.length === 0)
    d();
  else {
    let p = yv;
    ft.mutateApproach === n1 && (p = Xa.requestAnimationFrame || yv), p(() => {
      const _ = J1(), x = Md.begin("mutate");
      u.map(_), x(), d();
    });
  }
}
let Cd = !1;
function b0() {
  Cd = !0;
}
function hd() {
  Cd = !1;
}
let cc = null;
function bv(u) {
  if (!ov || !ft.observeMutations)
    return;
  const {
    treeCallback: m = rc,
    nodeCallback: d = rc,
    pseudoElementsCallback: p = rc,
    observeMutationsRoot: _ = re
  } = u;
  cc = new ov((x) => {
    if (Cd) return;
    const A = Qa();
    Io(x).forEach((j) => {
      if (j.type === "childList" && j.addedNodes.length > 0 && !_v(j.addedNodes[0]) && (ft.searchPseudoElements && p(j.target), m(j.target)), j.type === "attributes" && j.target.parentNode && ft.searchPseudoElements && p(j.target.parentNode), j.type === "attributes" && _v(j.target) && ~s1.indexOf(j.attributeName))
        if (j.attributeName === "class" && I1(j.target)) {
          const {
            prefix: Z,
            iconName: k
          } = pc(wd(j.target));
          j.target.setAttribute(xd, Z || A), k && j.target.setAttribute(Sd, k);
        } else K1(j.target) && d(j.target);
    });
  }), Ki && cc.observe(_, {
    childList: !0,
    attributes: !0,
    characterData: !0,
    subtree: !0
  });
}
function t2() {
  cc && cc.disconnect();
}
function e2(u) {
  const m = u.getAttribute("style");
  let d = [];
  return m && (d = m.split(";").reduce((p, _) => {
    const x = _.split(":"), A = x[0], j = x.slice(1);
    return A && j.length > 0 && (p[A] = j.join(":").trim()), p;
  }, {})), d;
}
function n2(u) {
  const m = u.getAttribute("data-prefix"), d = u.getAttribute("data-icon"), p = u.innerText !== void 0 ? u.innerText.trim() : "";
  let _ = pc(wd(u));
  return _.prefix || (_.prefix = Qa()), m && d && (_.prefix = m, _.iconName = d), _.iconName && _.prefix || (_.prefix && p.length > 0 && (_.iconName = A1(_.prefix, u.innerText) || Ad(_.prefix, ld(u.innerText))), !_.iconName && ft.autoFetchSvg && u.firstChild && u.firstChild.nodeType === Node.TEXT_NODE && (_.iconName = u.firstChild.data)), _;
}
function i2(u) {
  const m = Io(u.attributes).reduce((_, x) => (_.name !== "class" && _.name !== "style" && (_[x.name] = x.value), _), {}), d = u.getAttribute("title"), p = u.getAttribute("data-fa-title-id");
  return ft.autoA11y && (d ? m["aria-labelledby"] = "".concat(ft.replacementClass, "-title-").concat(p || ys()) : (m["aria-hidden"] = "true", m.focusable = "false")), m;
}
function a2() {
  return {
    iconName: null,
    title: null,
    titleId: null,
    prefix: null,
    transform: wi,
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
function xv(u) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
    styleParser: !0
  };
  const {
    iconName: d,
    prefix: p,
    rest: _
  } = n2(u), x = i2(u), A = rd("parseNodeAttributes", {}, u);
  let j = m.styleParser ? e2(u) : [];
  return K({
    iconName: d,
    title: u.getAttribute("title"),
    titleId: u.getAttribute("data-fa-title-id"),
    prefix: p,
    transform: wi,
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
      attributes: x
    }
  }, A);
}
const {
  styles: l2
} = zi;
function x0(u) {
  const m = ft.autoReplaceSvg === "nest" ? xv(u, {
    styleParser: !1
  }) : xv(u);
  return ~m.extra.classes.indexOf(e0) ? Ia("generateLayersText", u, m) : Ia("generateSvgReplacementMutation", u, m);
}
function o2() {
  return [...ky, ...$h];
}
function Sv(u) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
  if (!Ki) return Promise.resolve();
  const d = re.documentElement.classList, p = (Y) => d.add("".concat(uv, "-").concat(Y)), _ = (Y) => d.remove("".concat(uv, "-").concat(Y)), x = ft.autoFetchSvg ? o2() : Iv.concat(Object.keys(l2));
  x.includes("fa") || x.push("fa");
  const A = [".".concat(e0, ":not([").concat(Ul, "])")].concat(x.map((Y) => ".".concat(Y, ":not([").concat(Ul, "])"))).join(", ");
  if (A.length === 0)
    return Promise.resolve();
  let j = [];
  try {
    j = Io(u.querySelectorAll(A));
  } catch {
  }
  if (j.length > 0)
    p("pending"), _("complete");
  else
    return Promise.resolve();
  const Z = Md.begin("onTree"), k = j.reduce((Y, T) => {
    try {
      const q = x0(T);
      q && Y.push(q);
    } catch (q) {
      $v || q.name === "MissingIcon" && console.error(q);
    }
    return Y;
  }, []);
  return new Promise((Y, T) => {
    Promise.all(k).then((q) => {
      y0(q, () => {
        p("active"), p("complete"), _("pending"), typeof m == "function" && m(), Z(), Y();
      });
    }).catch((q) => {
      Z(), T(q);
    });
  });
}
function r2(u) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
  x0(u).then((d) => {
    d && y0([d], m);
  });
}
function s2(u) {
  return function(m) {
    let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const p = (m || {}).icon ? m : sd(m || {});
    let {
      mask: _
    } = d;
    return _ && (_ = (_ || {}).icon ? _ : sd(_ || {})), u(p, K(K({}, d), {}, {
      mask: _
    }));
  };
}
const u2 = function(u) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    transform: d = wi,
    symbol: p = !1,
    mask: _ = null,
    maskId: x = null,
    title: A = null,
    titleId: j = null,
    classes: Z = [],
    attributes: k = {},
    styles: Y = {}
  } = m;
  if (!u) return;
  const {
    prefix: T,
    iconName: q,
    icon: at
  } = u;
  return gc(K({
    type: "icon"
  }, u), () => (Zl("beforeDOMElementCreation", {
    iconDefinition: u,
    params: m
  }), ft.autoA11y && (A ? k["aria-labelledby"] = "".concat(ft.replacementClass, "-title-").concat(j || ys()) : (k["aria-hidden"] = "true", k.focusable = "false")), Od({
    icons: {
      main: ud(at),
      mask: _ ? ud(_.icon) : {
        found: !1,
        width: null,
        height: null,
        icon: {}
      }
    },
    prefix: T,
    iconName: q,
    transform: K(K({}, wi), d),
    symbol: p,
    title: A,
    maskId: x,
    titleId: j,
    extra: {
      attributes: k,
      styles: Y,
      classes: Z
    }
  })));
};
var c2 = {
  mixout() {
    return {
      icon: s2(u2)
    };
  },
  hooks() {
    return {
      mutationObserverCallbacks(u) {
        return u.treeCallback = Sv, u.nodeCallback = r2, u;
      }
    };
  },
  provides(u) {
    u.i2svg = function(m) {
      const {
        node: d = re,
        callback: p = () => {
        }
      } = m;
      return Sv(d, p);
    }, u.generateSvgReplacementMutation = function(m, d) {
      const {
        iconName: p,
        title: _,
        titleId: x,
        prefix: A,
        transform: j,
        symbol: Z,
        mask: k,
        maskId: Y,
        extra: T
      } = d;
      return new Promise((q, at) => {
        Promise.all([cd(p, A), k.iconName ? cd(k.iconName, k.prefix) : Promise.resolve({
          found: !1,
          width: 512,
          height: 512,
          icon: {}
        })]).then((ht) => {
          let [V, P] = ht;
          q([m, Od({
            icons: {
              main: V,
              mask: P
            },
            prefix: A,
            iconName: p,
            transform: j,
            symbol: Z,
            maskId: Y,
            title: _,
            titleId: x,
            extra: T,
            watchable: !0
          })]);
        }).catch(at);
      });
    }, u.generateAbstractIcon = function(m) {
      let {
        children: d,
        attributes: p,
        main: _,
        transform: x,
        styles: A
      } = m;
      const j = dc(A);
      j.length > 0 && (p.style = j);
      let Z;
      return zd(x) && (Z = Ia("generateAbstractTransformGrouping", {
        main: _,
        transform: x,
        containerWidth: _.width,
        iconWidth: _.width
      })), d.push(Z || _.icon), {
        children: d,
        attributes: p
      };
    };
  }
}, f2 = {
  mixout() {
    return {
      layer(u) {
        let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          classes: d = []
        } = m;
        return gc({
          type: "layer"
        }, () => {
          Zl("beforeDOMElementCreation", {
            assembler: u,
            params: m
          });
          let p = [];
          return u((_) => {
            Array.isArray(_) ? _.map((x) => {
              p = p.concat(x.abstract);
            }) : p = p.concat(_.abstract);
          }), [{
            tag: "span",
            attributes: {
              class: ["".concat(ft.cssPrefix, "-layers"), ...d].join(" ")
            },
            children: p
          }];
        });
      }
    };
  }
}, h2 = {
  mixout() {
    return {
      counter(u) {
        let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          title: d = null,
          classes: p = [],
          attributes: _ = {},
          styles: x = {}
        } = m;
        return gc({
          type: "counter",
          content: u
        }, () => (Zl("beforeDOMElementCreation", {
          content: u,
          params: m
        }), G1({
          content: u.toString(),
          title: d,
          extra: {
            attributes: _,
            styles: x,
            classes: ["".concat(ft.cssPrefix, "-layers-counter"), ...p]
          }
        })));
      }
    };
  }
}, d2 = {
  mixout() {
    return {
      text(u) {
        let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          transform: d = wi,
          title: p = null,
          classes: _ = [],
          attributes: x = {},
          styles: A = {}
        } = m;
        return gc({
          type: "text",
          content: u
        }, () => (Zl("beforeDOMElementCreation", {
          content: u,
          params: m
        }), gv({
          content: u,
          transform: K(K({}, wi), d),
          title: p,
          extra: {
            attributes: x,
            styles: A,
            classes: ["".concat(ft.cssPrefix, "-layers-text"), ..._]
          }
        })));
      }
    };
  },
  provides(u) {
    u.generateLayersText = function(m, d) {
      const {
        title: p,
        transform: _,
        extra: x
      } = d;
      let A = null, j = null;
      if (Xv) {
        const Z = parseInt(getComputedStyle(m).fontSize, 10), k = m.getBoundingClientRect();
        A = k.width / Z, j = k.height / Z;
      }
      return ft.autoA11y && !p && (x.attributes["aria-hidden"] = "true"), Promise.resolve([m, gv({
        content: m.innerHTML,
        width: A,
        height: j,
        transform: _,
        title: p,
        extra: x,
        watchable: !0
      })]);
    };
  }
};
const m2 = new RegExp('"', "ug"), Tv = [1105920, 1112319], wv = K(K(K(K({}, {
  FontAwesome: {
    normal: "fas",
    400: "fas"
  }
}), Uy), t1), Qy), dd = Object.keys(wv).reduce((u, m) => (u[m.toLowerCase()] = wv[m], u), {}), p2 = Object.keys(dd).reduce((u, m) => {
  const d = dd[m];
  return u[m] = d[900] || [...Object.entries(d)][0][1], u;
}, {});
function g2(u) {
  const m = u.replace(m2, ""), d = S1(m, 0), p = d >= Tv[0] && d <= Tv[1], _ = m.length === 2 ? m[0] === m[1] : !1;
  return {
    value: ld(_ ? m[0] : m),
    isSecondary: p || _
  };
}
function v2(u, m) {
  const d = u.replace(/^['"]|['"]$/g, "").toLowerCase(), p = parseInt(m), _ = isNaN(p) ? "normal" : p;
  return (dd[d] || {})[_] || p2[d];
}
function zv(u, m) {
  const d = "".concat(e1).concat(m.replace(":", "-"));
  return new Promise((p, _) => {
    if (u.getAttribute(d) !== null)
      return p();
    const A = Io(u.children).filter((q) => q.getAttribute(ed) === m)[0], j = Xa.getComputedStyle(u, m), Z = j.getPropertyValue("font-family"), k = Z.match(o1), Y = j.getPropertyValue("font-weight"), T = j.getPropertyValue("content");
    if (A && !k)
      return u.removeChild(A), p();
    if (k && T !== "none" && T !== "") {
      const q = j.getPropertyValue("content");
      let at = v2(Z, Y);
      const {
        value: ht,
        isSecondary: V
      } = g2(q), P = k[0].startsWith("FontAwesome");
      let tt = Ad(at, ht), J = tt;
      if (P) {
        const st = O1(ht);
        st.iconName && st.prefix && (tt = st.iconName, at = st.prefix);
      }
      if (tt && !V && (!A || A.getAttribute(xd) !== at || A.getAttribute(Sd) !== J)) {
        u.setAttribute(d, J), A && u.removeChild(A);
        const st = a2(), {
          extra: Yt
        } = st;
        Yt.attributes[ed] = m, cd(tt, at).then((Gt) => {
          const $ = Od(K(K({}, st), {}, {
            icons: {
              main: Gt,
              mask: p0()
            },
            prefix: at,
            iconName: J,
            extra: Yt,
            watchable: !0
          })), nt = re.createElementNS("http://www.w3.org/2000/svg", "svg");
          m === "::before" ? u.insertBefore(nt, u.firstChild) : u.appendChild(nt), nt.outerHTML = $.map((pt) => Ts(pt)).join(`
`), u.removeAttribute(d), p();
        }).catch(_);
      } else
        p();
    } else
      p();
  });
}
function _2(u) {
  return Promise.all([zv(u, "::before"), zv(u, "::after")]);
}
function y2(u) {
  return u.parentNode !== document.head && !~i1.indexOf(u.tagName.toUpperCase()) && !u.getAttribute(ed) && (!u.parentNode || u.parentNode.tagName !== "svg");
}
function Ev(u) {
  if (Ki)
    return new Promise((m, d) => {
      const p = Io(u.querySelectorAll("*")).filter(y2).map(_2), _ = Md.begin("searchPseudoElements");
      b0(), Promise.all(p).then(() => {
        _(), hd(), m();
      }).catch(() => {
        _(), hd(), d();
      });
    });
}
var b2 = {
  hooks() {
    return {
      mutationObserverCallbacks(u) {
        return u.pseudoElementsCallback = Ev, u;
      }
    };
  },
  provides(u) {
    u.pseudoElements2svg = function(m) {
      const {
        node: d = re
      } = m;
      ft.searchPseudoElements && Ev(d);
    };
  }
};
let Av = !1;
var x2 = {
  mixout() {
    return {
      dom: {
        unwatch() {
          b0(), Av = !0;
        }
      }
    };
  },
  hooks() {
    return {
      bootstrap() {
        bv(rd("mutationObserverCallbacks", {}));
      },
      noAuto() {
        t2();
      },
      watch(u) {
        const {
          observeMutationsRoot: m
        } = u;
        Av ? hd() : bv(rd("mutationObserverCallbacks", {
          observeMutationsRoot: m
        }));
      }
    };
  }
};
const Ov = (u) => {
  let m = {
    size: 16,
    x: 0,
    y: 0,
    flipX: !1,
    flipY: !1,
    rotate: 0
  };
  return u.toLowerCase().split(" ").reduce((d, p) => {
    const _ = p.toLowerCase().split("-"), x = _[0];
    let A = _.slice(1).join("-");
    if (x && A === "h")
      return d.flipX = !0, d;
    if (x && A === "v")
      return d.flipY = !0, d;
    if (A = parseFloat(A), isNaN(A))
      return d;
    switch (x) {
      case "grow":
        d.size = d.size + A;
        break;
      case "shrink":
        d.size = d.size - A;
        break;
      case "left":
        d.x = d.x - A;
        break;
      case "right":
        d.x = d.x + A;
        break;
      case "up":
        d.y = d.y - A;
        break;
      case "down":
        d.y = d.y + A;
        break;
      case "rotate":
        d.rotate = d.rotate + A;
        break;
    }
    return d;
  }, m);
};
var S2 = {
  mixout() {
    return {
      parse: {
        transform: (u) => Ov(u)
      }
    };
  },
  hooks() {
    return {
      parseNodeAttributes(u, m) {
        const d = m.getAttribute("data-fa-transform");
        return d && (u.transform = Ov(d)), u;
      }
    };
  },
  provides(u) {
    u.generateAbstractTransformGrouping = function(m) {
      let {
        main: d,
        transform: p,
        containerWidth: _,
        iconWidth: x
      } = m;
      const A = {
        transform: "translate(".concat(_ / 2, " 256)")
      }, j = "translate(".concat(p.x * 32, ", ").concat(p.y * 32, ") "), Z = "scale(".concat(p.size / 16 * (p.flipX ? -1 : 1), ", ").concat(p.size / 16 * (p.flipY ? -1 : 1), ") "), k = "rotate(".concat(p.rotate, " 0 0)"), Y = {
        transform: "".concat(j, " ").concat(Z, " ").concat(k)
      }, T = {
        transform: "translate(".concat(x / 2 * -1, " -256)")
      }, q = {
        outer: A,
        inner: Y,
        path: T
      };
      return {
        tag: "g",
        attributes: K({}, q.outer),
        children: [{
          tag: "g",
          attributes: K({}, q.inner),
          children: [{
            tag: d.icon.tag,
            children: d.icon.children,
            attributes: K(K({}, d.icon.attributes), q.path)
          }]
        }]
      };
    };
  }
};
const Qh = {
  x: 0,
  y: 0,
  width: "100%",
  height: "100%"
};
function Mv(u) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  return u.attributes && (u.attributes.fill || m) && (u.attributes.fill = "black"), u;
}
function T2(u) {
  return u.tag === "g" ? u.children : [u];
}
var w2 = {
  hooks() {
    return {
      parseNodeAttributes(u, m) {
        const d = m.getAttribute("data-fa-mask"), p = d ? pc(d.split(" ").map((_) => _.trim())) : p0();
        return p.prefix || (p.prefix = Qa()), u.mask = p, u.maskId = m.getAttribute("data-fa-mask-id"), u;
      }
    };
  },
  provides(u) {
    u.generateAbstractMask = function(m) {
      let {
        children: d,
        attributes: p,
        main: _,
        mask: x,
        maskId: A,
        transform: j
      } = m;
      const {
        width: Z,
        icon: k
      } = _, {
        width: Y,
        icon: T
      } = x, q = g1({
        transform: j,
        containerWidth: Y,
        iconWidth: Z
      }), at = {
        tag: "rect",
        attributes: K(K({}, Qh), {}, {
          fill: "white"
        })
      }, ht = k.children ? {
        children: k.children.map(Mv)
      } : {}, V = {
        tag: "g",
        attributes: K({}, q.inner),
        children: [Mv(K({
          tag: k.tag,
          attributes: K(K({}, k.attributes), q.path)
        }, ht))]
      }, P = {
        tag: "g",
        attributes: K({}, q.outer),
        children: [V]
      }, tt = "mask-".concat(A || ys()), J = "clip-".concat(A || ys()), st = {
        tag: "mask",
        attributes: K(K({}, Qh), {}, {
          id: tt,
          maskUnits: "userSpaceOnUse",
          maskContentUnits: "userSpaceOnUse"
        }),
        children: [at, P]
      }, Yt = {
        tag: "defs",
        children: [{
          tag: "clipPath",
          attributes: {
            id: J
          },
          children: T2(T)
        }, st]
      };
      return d.push(Yt, {
        tag: "rect",
        attributes: K({
          fill: "currentColor",
          "clip-path": "url(#".concat(J, ")"),
          mask: "url(#".concat(tt, ")")
        }, Qh)
      }), {
        children: d,
        attributes: p
      };
    };
  }
}, z2 = {
  provides(u) {
    let m = !1;
    Xa.matchMedia && (m = Xa.matchMedia("(prefers-reduced-motion: reduce)").matches), u.missingIconAbstract = function() {
      const d = [], p = {
        fill: "currentColor"
      }, _ = {
        attributeType: "XML",
        repeatCount: "indefinite",
        dur: "2s"
      };
      d.push({
        tag: "path",
        attributes: K(K({}, p), {}, {
          d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
        })
      });
      const x = K(K({}, _), {}, {
        attributeName: "opacity"
      }), A = {
        tag: "circle",
        attributes: K(K({}, p), {}, {
          cx: "256",
          cy: "364",
          r: "28"
        }),
        children: []
      };
      return m || A.children.push({
        tag: "animate",
        attributes: K(K({}, _), {}, {
          attributeName: "r",
          values: "28;14;28;28;14;28;"
        })
      }, {
        tag: "animate",
        attributes: K(K({}, x), {}, {
          values: "1;0;1;1;0;1;"
        })
      }), d.push(A), d.push({
        tag: "path",
        attributes: K(K({}, p), {}, {
          opacity: "1",
          d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
        }),
        children: m ? [] : [{
          tag: "animate",
          attributes: K(K({}, x), {}, {
            values: "1;0;0;0;0;1;"
          })
        }]
      }), m || d.push({
        tag: "path",
        attributes: K(K({}, p), {}, {
          opacity: "0",
          d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
        }),
        children: [{
          tag: "animate",
          attributes: K(K({}, x), {}, {
            values: "0;0;1;1;0;0;"
          })
        }]
      }), {
        tag: "g",
        attributes: {
          class: "missing"
        },
        children: d
      };
    };
  }
}, E2 = {
  hooks() {
    return {
      parseNodeAttributes(u, m) {
        const d = m.getAttribute("data-fa-symbol"), p = d === null ? !1 : d === "" ? !0 : d;
        return u.symbol = p, u;
      }
    };
  }
}, A2 = [y1, c2, f2, h2, d2, b2, x2, S2, w2, z2, E2];
U1(A2, {
  mixoutsTo: Mn
});
Mn.noAuto;
const O2 = Mn.config;
Mn.library;
const M2 = Mn.dom, md = Mn.parse;
Mn.findIconDefinition;
Mn.toHtml;
const C2 = Mn.icon;
Mn.layer;
Mn.text;
Mn.counter;
var xt = yd();
const S0 = /* @__PURE__ */ _d(xt);
var Ih = { exports: {} }, Kh, Cv;
function N2() {
  if (Cv) return Kh;
  Cv = 1;
  var u = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Kh = u, Kh;
}
var Jh, Nv;
function L2() {
  if (Nv) return Jh;
  Nv = 1;
  var u = /* @__PURE__ */ N2();
  function m() {
  }
  function d() {
  }
  return d.resetWarningCache = m, Jh = function() {
    function p(A, j, Z, k, Y, T) {
      if (T !== u) {
        var q = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw q.name = "Invariant Violation", q;
      }
    }
    p.isRequired = p;
    function _() {
      return p;
    }
    var x = {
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
      checkPropTypes: d,
      resetWarningCache: m
    };
    return x.PropTypes = x, x;
  }, Jh;
}
var Lv;
function D2() {
  return Lv || (Lv = 1, Ih.exports = /* @__PURE__ */ L2()()), Ih.exports;
}
var R2 = /* @__PURE__ */ D2();
const Lt = /* @__PURE__ */ _d(R2);
function pd(u, m) {
  (m == null || m > u.length) && (m = u.length);
  for (var d = 0, p = Array(m); d < m; d++) p[d] = u[d];
  return p;
}
function B2(u) {
  if (Array.isArray(u)) return u;
}
function j2(u) {
  if (Array.isArray(u)) return pd(u);
}
function Va(u, m, d) {
  return (m = G2(m)) in u ? Object.defineProperty(u, m, {
    value: d,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : u[m] = d, u;
}
function U2(u) {
  if (typeof Symbol < "u" && u[Symbol.iterator] != null || u["@@iterator"] != null) return Array.from(u);
}
function Z2(u, m) {
  var d = u == null ? null : typeof Symbol < "u" && u[Symbol.iterator] || u["@@iterator"];
  if (d != null) {
    var p, _, x, A, j = [], Z = !0, k = !1;
    try {
      if (x = (d = d.call(u)).next, m !== 0) for (; !(Z = (p = x.call(d)).done) && (j.push(p.value), j.length !== m); Z = !0) ;
    } catch (Y) {
      k = !0, _ = Y;
    } finally {
      try {
        if (!Z && d.return != null && (A = d.return(), Object(A) !== A)) return;
      } finally {
        if (k) throw _;
      }
    }
    return j;
  }
}
function H2() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function k2() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Dv(u, m) {
  var d = Object.keys(u);
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(u);
    m && (p = p.filter(function(_) {
      return Object.getOwnPropertyDescriptor(u, _).enumerable;
    })), d.push.apply(d, p);
  }
  return d;
}
function Ti(u) {
  for (var m = 1; m < arguments.length; m++) {
    var d = arguments[m] != null ? arguments[m] : {};
    m % 2 ? Dv(Object(d), !0).forEach(function(p) {
      Va(u, p, d[p]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(u, Object.getOwnPropertyDescriptors(d)) : Dv(Object(d)).forEach(function(p) {
      Object.defineProperty(u, p, Object.getOwnPropertyDescriptor(d, p));
    });
  }
  return u;
}
function P2(u, m) {
  if (u == null) return {};
  var d, p, _ = q2(u, m);
  if (Object.getOwnPropertySymbols) {
    var x = Object.getOwnPropertySymbols(u);
    for (p = 0; p < x.length; p++) d = x[p], m.indexOf(d) === -1 && {}.propertyIsEnumerable.call(u, d) && (_[d] = u[d]);
  }
  return _;
}
function q2(u, m) {
  if (u == null) return {};
  var d = {};
  for (var p in u) if ({}.hasOwnProperty.call(u, p)) {
    if (m.indexOf(p) !== -1) continue;
    d[p] = u[p];
  }
  return d;
}
function Rv(u, m) {
  return B2(u) || Z2(u, m) || T0(u, m) || H2();
}
function gd(u) {
  return j2(u) || U2(u) || T0(u) || k2();
}
function Y2(u, m) {
  if (typeof u != "object" || !u) return u;
  var d = u[Symbol.toPrimitive];
  if (d !== void 0) {
    var p = d.call(u, m);
    if (typeof p != "object") return p;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (m === "string" ? String : Number)(u);
}
function G2(u) {
  var m = Y2(u, "string");
  return typeof m == "symbol" ? m : m + "";
}
function fc(u) {
  "@babel/helpers - typeof";
  return fc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(m) {
    return typeof m;
  } : function(m) {
    return m && typeof Symbol == "function" && m.constructor === Symbol && m !== Symbol.prototype ? "symbol" : typeof m;
  }, fc(u);
}
function T0(u, m) {
  if (u) {
    if (typeof u == "string") return pd(u, m);
    var d = {}.toString.call(u).slice(8, -1);
    return d === "Object" && u.constructor && (d = u.constructor.name), d === "Map" || d === "Set" ? Array.from(u) : d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d) ? pd(u, m) : void 0;
  }
}
var V2 = "7.0.0", vd;
try {
  var X2 = require("@fortawesome/fontawesome-svg-core/package.json");
  vd = X2.version;
} catch {
  vd = typeof process < "u" && process.env.FA_VERSION || "7.0.0";
}
function Q2(u) {
  var m = u.beat, d = u.fade, p = u.beatFade, _ = u.bounce, x = u.shake, A = u.flash, j = u.spin, Z = u.spinPulse, k = u.spinReverse, Y = u.pulse, T = u.fixedWidth, q = u.inverse, at = u.border, ht = u.listItem, V = u.flip, P = u.size, tt = u.rotation, J = u.pull, st = u.swapOpacity, Yt = u.rotateBy, Gt = u.widthAuto, $ = I2(vd, V2), nt = Va(Va(Va(Va(Va(Va({
    "fa-beat": m,
    "fa-fade": d,
    "fa-beat-fade": p,
    "fa-bounce": _,
    "fa-shake": x,
    "fa-flash": A,
    "fa-spin": j,
    "fa-spin-reverse": k,
    "fa-spin-pulse": Z,
    "fa-pulse": Y,
    "fa-fw": T,
    "fa-inverse": q,
    "fa-border": at,
    "fa-li": ht,
    "fa-flip": V === !0,
    "fa-flip-horizontal": V === "horizontal" || V === "both",
    "fa-flip-vertical": V === "vertical" || V === "both"
  }, "fa-".concat(P), typeof P < "u" && P !== null), "fa-rotate-".concat(tt), typeof tt < "u" && tt !== null && tt !== 0), "fa-pull-".concat(J), typeof J < "u" && J !== null), "fa-swap-opacity", st), "fa-rotate-by", $ && Yt), "fa-width-auto", $ && Gt);
  return Object.keys(nt).map(function(pt) {
    return nt[pt] ? pt : null;
  }).filter(function(pt) {
    return pt;
  });
}
function I2(u, m) {
  for (var d = u.split("-"), p = Rv(d, 2), _ = p[0], x = p[1], A = m.split("-"), j = Rv(A, 2), Z = j[0], k = j[1], Y = _.split("."), T = Z.split("."), q = 0; q < Math.max(Y.length, T.length); q++) {
    var at = Y[q] || "0", ht = T[q] || "0", V = parseInt(at, 10), P = parseInt(ht, 10);
    if (V !== P)
      return V > P;
  }
  for (var tt = 0; tt < Math.max(Y.length, T.length); tt++) {
    var J = Y[tt] || "0", st = T[tt] || "0";
    if (J !== st && J.length !== st.length)
      return J.length < st.length;
  }
  return !(x && !k);
}
function K2(u) {
  return u = u - 0, u === u;
}
function w0(u) {
  return K2(u) ? u : (u = u.replace(/[\-_\s]+(.)?/g, function(m, d) {
    return d ? d.toUpperCase() : "";
  }), u.substr(0, 1).toLowerCase() + u.substr(1));
}
var J2 = ["style"];
function F2(u) {
  return u.charAt(0).toUpperCase() + u.slice(1);
}
function W2(u) {
  return u.split(";").map(function(m) {
    return m.trim();
  }).filter(function(m) {
    return m;
  }).reduce(function(m, d) {
    var p = d.indexOf(":"), _ = w0(d.slice(0, p)), x = d.slice(p + 1).trim();
    return _.startsWith("webkit") ? m[F2(_)] = x : m[_] = x, m;
  }, {});
}
function z0(u, m) {
  var d = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  if (typeof m == "string")
    return m;
  var p = (m.children || []).map(function(Z) {
    return z0(u, Z);
  }), _ = Object.keys(m.attributes || {}).reduce(function(Z, k) {
    var Y = m.attributes[k];
    switch (k) {
      case "class":
        Z.attrs.className = Y, delete m.attributes.class;
        break;
      case "style":
        Z.attrs.style = W2(Y);
        break;
      default:
        k.indexOf("aria-") === 0 || k.indexOf("data-") === 0 ? Z.attrs[k.toLowerCase()] = Y : Z.attrs[w0(k)] = Y;
    }
    return Z;
  }, {
    attrs: {}
  }), x = d.style, A = x === void 0 ? {} : x, j = P2(d, J2);
  return _.attrs.style = Ti(Ti({}, _.attrs.style), A), u.apply(void 0, [m.tag, Ti(Ti({}, _.attrs), j)].concat(gd(p)));
}
var E0 = !1;
try {
  E0 = !0;
} catch {
}
function $2() {
  if (!E0 && console && typeof console.error == "function") {
    var u;
    (u = console).error.apply(u, arguments);
  }
}
function Bv(u) {
  if (u && fc(u) === "object" && u.prefix && u.iconName && u.icon)
    return u;
  if (md.icon)
    return md.icon(u);
  if (u === null)
    return null;
  if (u && fc(u) === "object" && u.prefix && u.iconName)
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
function Fh(u, m) {
  return Array.isArray(m) && m.length > 0 || !Array.isArray(m) && m ? Va({}, u, m) : {};
}
var jv = {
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
}, Te = /* @__PURE__ */ S0.forwardRef(function(u, m) {
  var d = Ti(Ti({}, jv), u), p = d.icon, _ = d.mask, x = d.symbol, A = d.className, j = d.title, Z = d.titleId, k = d.maskId, Y = Bv(p), T = Fh("classes", [].concat(gd(Q2(d)), gd((A || "").split(" ")))), q = Fh("transform", typeof d.transform == "string" ? md.transform(d.transform) : d.transform), at = Fh("mask", Bv(_)), ht = C2(Y, Ti(Ti(Ti(Ti({}, T), q), at), {}, {
    symbol: x,
    title: j,
    titleId: Z,
    maskId: k
  }));
  if (!ht)
    return $2("Could not find icon", Y), null;
  var V = ht.abstract, P = {
    ref: m
  };
  return Object.keys(d).forEach(function(tt) {
    jv.hasOwnProperty(tt) || (P[tt] = d[tt]);
  }), tb(V[0], P);
});
Te.displayName = "FontAwesomeIcon";
Te.propTypes = {
  beat: Lt.bool,
  border: Lt.bool,
  beatFade: Lt.bool,
  bounce: Lt.bool,
  className: Lt.string,
  fade: Lt.bool,
  flash: Lt.bool,
  mask: Lt.oneOfType([Lt.object, Lt.array, Lt.string]),
  maskId: Lt.string,
  // the fixedWidth property has been deprecated as of version 7
  fixedWidth: Lt.bool,
  inverse: Lt.bool,
  flip: Lt.oneOf([!0, !1, "horizontal", "vertical", "both"]),
  icon: Lt.oneOfType([Lt.object, Lt.array, Lt.string]),
  listItem: Lt.bool,
  pull: Lt.oneOf(["right", "left"]),
  pulse: Lt.bool,
  rotation: Lt.oneOf([0, 90, 180, 270]),
  rotateBy: Lt.bool,
  shake: Lt.bool,
  size: Lt.oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
  spin: Lt.bool,
  spinPulse: Lt.bool,
  spinReverse: Lt.bool,
  symbol: Lt.oneOfType([Lt.bool, Lt.string]),
  title: Lt.string,
  titleId: Lt.string,
  transform: Lt.oneOfType([Lt.string, Lt.object]),
  swapOpacity: Lt.bool,
  widthAuto: Lt.bool
};
var tb = z0.bind(null, S0.createElement);
/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */
const eb = {
  prefix: "fas",
  iconName: "right-from-bracket",
  icon: [512, 512, ["sign-out-alt"], "f2f5", "M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"]
}, nb = {
  prefix: "fas",
  iconName: "bars",
  icon: [448, 512, ["navicon"], "f0c9", "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"]
}, ib = {
  prefix: "fas",
  iconName: "users",
  icon: [640, 512, [], "f0c0", "M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192l42.7 0c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0L21.3 320C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7l42.7 0C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3l-213.3 0zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352l117.3 0C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7l-330.7 0c-14.7 0-26.7-11.9-26.7-26.7z"]
}, ab = {
  prefix: "fas",
  iconName: "right-to-bracket",
  icon: [512, 512, ["sign-in-alt"], "f2f6", "M217.9 105.9L340.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L217.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1L32 320c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM352 416l64 0c17.7 0 32-14.3 32-32l0-256c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0c53 0 96 43 96 96l0 256c0 53-43 96-96 96l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"]
}, lb = {
  prefix: "fas",
  iconName: "person-walking",
  icon: [320, 512, [128694, "walking"], "f554", "M160 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM126.5 199.3c-1 .4-1.9 .8-2.9 1.2l-8 3.5c-16.4 7.3-29 21.2-34.7 38.2l-2.6 7.8c-5.6 16.8-23.7 25.8-40.5 20.2s-25.8-23.7-20.2-40.5l2.6-7.8c11.4-34.1 36.6-61.9 69.4-76.5l8-3.5c20.8-9.2 43.3-14 66.1-14c44.6 0 84.8 26.8 101.9 67.9L281 232.7l21.4 10.7c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3L247 287.3c-10.3-5.2-18.4-13.8-22.8-24.5l-9.6-23-19.3 65.5 49.5 54c5.4 5.9 9.2 13 11.2 20.8l23 92.1c4.3 17.1-6.1 34.5-23.3 38.8s-34.5-6.1-38.8-23.3l-22-88.1-70.7-77.1c-14.8-16.1-20.3-38.6-14.7-59.7l16.9-63.5zM68.7 398l25-62.4c2.1 3 4.5 5.8 7 8.6l40.7 44.4-14.5 36.2c-2.4 6-6 11.5-10.6 16.1L54.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L68.7 398z"]
}, ob = {
  prefix: "fas",
  iconName: "map-location-dot",
  icon: [576, 512, ["map-marked-alt"], "f5a0", "M408 120c0 54.6-73.1 151.9-105.2 192c-7.7 9.6-22 9.6-29.6 0C241.1 271.9 168 174.6 168 120C168 53.7 221.7 0 288 0s120 53.7 120 120zm8 80.4c3.5-6.9 6.7-13.8 9.6-20.6c.5-1.2 1-2.5 1.5-3.7l116-46.4C558.9 123.4 576 135 576 152l0 270.8c0 9.8-6 18.6-15.1 22.3L416 503l0-302.6zM137.6 138.3c2.4 14.1 7.2 28.3 12.8 41.5c2.9 6.8 6.1 13.7 9.6 20.6l0 251.4L32.9 502.7C17.1 509 0 497.4 0 480.4L0 209.6c0-9.8 6-18.6 15.1-22.3l122.6-49zM327.8 332c13.9-17.4 35.7-45.7 56.2-77l0 249.3L192 449.4 192 255c20.5 31.3 42.3 59.6 56.2 77c20.5 25.6 59.1 25.6 79.6 0zM288 152a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"]
}, rb = {
  prefix: "fas",
  iconName: "handshake",
  icon: [640, 512, [], "f2b5", "M323.4 85.2l-96.8 78.4c-16.1 13-19.2 36.4-7 53.1c12.9 17.8 38 21.3 55.3 7.8l99.3-77.2c7-5.4 17-4.2 22.5 2.8s4.2 17-2.8 22.5l-20.9 16.2L512 316.8 512 128l-.7 0-3.9-2.5L434.8 79c-15.3-9.8-33.2-15-51.4-15c-21.8 0-43 7.5-60 21.2zm22.8 124.4l-51.7 40.2C263 274.4 217.3 268 193.7 235.6c-22.2-30.5-16.6-73.1 12.7-96.8l83.2-67.3c-11.6-4.9-24.1-7.4-36.8-7.4C234 64 215.7 69.6 200 80l-72 48 0 224 28.2 0 91.4 83.4c19.6 17.9 49.9 16.5 67.8-3.1c5.5-6.1 9.2-13.2 11.1-20.6l17 15.6c19.5 17.9 49.9 16.6 67.8-2.9c4.5-4.9 7.8-10.6 9.9-16.5c19.4 13 45.8 10.3 62.1-7.5c17.9-19.5 16.6-49.9-2.9-67.8l-134.2-123zM16 128c-8.8 0-16 7.2-16 16L0 352c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32l0-224-80 0zM48 320a16 16 0 1 1 0 32 16 16 0 1 1 0-32zM544 128l0 224c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32l0-208c0-8.8-7.2-16-16-16l-80 0zm32 208a16 16 0 1 1 32 0 16 16 0 1 1 -32 0z"]
}, sb = {
  prefix: "fas",
  iconName: "pause",
  icon: [320, 512, [9208], "f04c", "M48 64C21.5 64 0 85.5 0 112L0 400c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48L48 64zm192 0c-26.5 0-48 21.5-48 48l0 288c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48l-32 0z"]
}, ub = {
  prefix: "fas",
  iconName: "arrows-rotate",
  icon: [512, 512, [128472, "refresh", "sync"], "f021", "M105.1 202.6c7.7-21.8 20.2-42.3 37.8-59.8c62.5-62.5 163.8-62.5 226.3 0L386.3 160 352 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l111.5 0c0 0 0 0 0 0l.4 0c17.7 0 32-14.3 32-32l0-112c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 35.2L414.4 97.6c-87.5-87.5-229.3-87.5-316.8 0C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5zM39 289.3c-5 1.5-9.8 4.2-13.7 8.2c-4 4-6.7 8.8-8.1 14c-.3 1.2-.6 2.5-.8 3.8c-.3 1.7-.4 3.4-.4 5.1L16 432c0 17.7 14.3 32 32 32s32-14.3 32-32l0-35.1 17.6 17.5c0 0 0 0 0 0c87.5 87.4 229.3 87.4 316.7 0c24.4-24.4 42.1-53.1 52.9-83.8c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.5 62.5-163.8 62.5-226.3 0l-.1-.1L125.6 352l34.4 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L48.4 288c-1.6 0-3.2 .1-4.8 .3s-3.1 .5-4.6 1z"]
}, cb = {
  prefix: "fas",
  iconName: "backward-step",
  icon: [320, 512, ["step-backward"], "f048", "M267.5 440.6c9.5 7.9 22.8 9.7 34.1 4.4s18.4-16.6 18.4-29l0-320c0-12.4-7.2-23.7-18.4-29s-24.5-3.6-34.1 4.4l-192 160L64 241 64 96c0-17.7-14.3-32-32-32S0 78.3 0 96L0 416c0 17.7 14.3 32 32 32s32-14.3 32-32l0-145 11.5 9.6 192 160z"]
}, fb = {
  prefix: "fas",
  iconName: "timeline",
  icon: [640, 512, [], "e29c", "M128 72a24 24 0 1 1 0 48 24 24 0 1 1 0-48zm32 97.3c28.3-12.3 48-40.5 48-73.3c0-44.2-35.8-80-80-80S48 51.8 48 96c0 32.8 19.7 61 48 73.3L96 224l-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l256 0 0 54.7c-28.3 12.3-48 40.5-48 73.3c0 44.2 35.8 80 80 80s80-35.8 80-80c0-32.8-19.7-61-48-73.3l0-54.7 256 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-54.7c28.3-12.3 48-40.5 48-73.3c0-44.2-35.8-80-80-80s-80 35.8-80 80c0 32.8 19.7 61 48 73.3l0 54.7-320 0 0-54.7zM488 96a24 24 0 1 1 48 0 24 24 0 1 1 -48 0zM320 392a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"]
}, hb = {
  prefix: "fas",
  iconName: "car",
  icon: [512, 512, [128664, "automobile"], "f1b9", "M135.2 117.4L109.1 192l293.8 0-26.1-74.6C372.3 104.6 360.2 96 346.6 96L165.4 96c-13.6 0-25.7 8.6-30.2 21.4zM39.6 196.8L74.8 96.3C88.3 57.8 124.6 32 165.4 32l181.2 0c40.8 0 77.1 25.8 90.6 64.3l35.2 100.5c23.2 9.6 39.6 32.5 39.6 59.2l0 144 0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L96 400l0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L0 256c0-26.7 16.4-49.6 39.6-59.2zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"]
}, A0 = {
  prefix: "fas",
  iconName: "location-dot",
  icon: [384, 512, ["map-marker-alt"], "f3c5", "M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"]
}, db = {
  prefix: "fas",
  iconName: "play",
  icon: [384, 512, [9654], "f04b", "M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"]
}, mb = {
  prefix: "fas",
  iconName: "xmark",
  icon: [384, 512, [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"], "f00d", "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"]
}, O0 = {
  prefix: "fas",
  iconName: "chevron-left",
  icon: [320, 512, [9001], "f053", "M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"]
}, M0 = {
  prefix: "fas",
  iconName: "chevron-right",
  icon: [320, 512, [9002], "f054", "M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"]
}, pb = {
  prefix: "fas",
  iconName: "chart-column",
  icon: [512, 512, [], "e0e3", "M32 32c17.7 0 32 14.3 32 32l0 336c0 8.8 7.2 16 16 16l400 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L80 480c-44.2 0-80-35.8-80-80L0 64C0 46.3 14.3 32 32 32zM160 224c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32zm128-64l0 160c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160c0-17.7 14.3-32 32-32s32 14.3 32 32zm64 32c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96c0-17.7 14.3-32 32-32zM480 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-224c0-17.7 14.3-32 32-32s32 14.3 32 32z"]
}, gb = {
  prefix: "fas",
  iconName: "check",
  icon: [448, 512, [10003, 10004], "f00c", "M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"]
};
var ps = { exports: {} };
/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
var vb = ps.exports, Uv;
function _b() {
  return Uv || (Uv = 1, (function(u, m) {
    (function(d, p) {
      p(m);
    })(vb, (function(d) {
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
      var x = Object.create || /* @__PURE__ */ (function() {
        function n() {
        }
        return function(l) {
          return n.prototype = l, new n();
        };
      })();
      function A(n, l) {
        var s = Array.prototype.slice;
        if (n.bind)
          return n.bind.apply(n, s.call(arguments, 1));
        var c = s.call(arguments, 2);
        return function() {
          return n.apply(l, c.length ? c.concat(s.call(arguments)) : arguments);
        };
      }
      var j = 0;
      function Z(n) {
        return "_leaflet_id" in n || (n._leaflet_id = ++j), n._leaflet_id;
      }
      function k(n, l, s) {
        var c, h, v, b;
        return b = function() {
          c = !1, h && (v.apply(s, h), h = !1);
        }, v = function() {
          c ? h = arguments : (n.apply(s, arguments), setTimeout(b, l), c = !0);
        }, v;
      }
      function Y(n, l, s) {
        var c = l[1], h = l[0], v = c - h;
        return n === c && s ? n : ((n - h) % v + v) % v + h;
      }
      function T() {
        return !1;
      }
      function q(n, l) {
        if (l === !1)
          return n;
        var s = Math.pow(10, l === void 0 ? 6 : l);
        return Math.round(n * s) / s;
      }
      function at(n) {
        return n.trim ? n.trim() : n.replace(/^\s+|\s+$/g, "");
      }
      function ht(n) {
        return at(n).split(/\s+/);
      }
      function V(n, l) {
        Object.prototype.hasOwnProperty.call(n, "options") || (n.options = n.options ? x(n.options) : {});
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
      var tt = /\{ *([\w_ -]+) *\}/g;
      function J(n, l) {
        return n.replace(tt, function(s, c) {
          var h = l[c];
          if (h === void 0)
            throw new Error("No value provided for variable " + s);
          return typeof h == "function" && (h = h(l)), h;
        });
      }
      var st = Array.isArray || function(n) {
        return Object.prototype.toString.call(n) === "[object Array]";
      };
      function Yt(n, l) {
        for (var s = 0; s < n.length; s++)
          if (n[s] === l)
            return s;
        return -1;
      }
      var Gt = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
      function $(n) {
        return window["webkit" + n] || window["moz" + n] || window["ms" + n];
      }
      var nt = 0;
      function pt(n) {
        var l = +/* @__PURE__ */ new Date(), s = Math.max(0, 16 - (l - nt));
        return nt = l + s, window.setTimeout(n, s);
      }
      var $t = window.requestAnimationFrame || $("RequestAnimationFrame") || pt, me = window.cancelAnimationFrame || $("CancelAnimationFrame") || $("CancelRequestAnimationFrame") || function(n) {
        window.clearTimeout(n);
      };
      function jt(n, l, s) {
        if (s && $t === pt)
          n.call(l);
        else
          return $t.call(window, A(n, l));
      }
      function At(n) {
        n && me.call(window, n);
      }
      var pe = {
        __proto__: null,
        extend: _,
        create: x,
        bind: A,
        get lastId() {
          return j;
        },
        stamp: Z,
        throttle: k,
        wrapNum: Y,
        falseFn: T,
        formatNum: q,
        trim: at,
        splitWords: ht,
        setOptions: V,
        getParamString: P,
        template: J,
        isArray: st,
        indexOf: Yt,
        emptyImageUrl: Gt,
        requestFn: $t,
        cancelFn: me,
        requestAnimFrame: jt,
        cancelAnimFrame: At
      };
      function ce() {
      }
      ce.extend = function(n) {
        var l = function() {
          V(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
        }, s = l.__super__ = this.prototype, c = x(s);
        c.constructor = l, l.prototype = c;
        for (var h in this)
          Object.prototype.hasOwnProperty.call(this, h) && h !== "prototype" && h !== "__super__" && (l[h] = this[h]);
        return n.statics && _(l, n.statics), n.includes && (oe(n.includes), _.apply(null, [c].concat(n.includes))), _(c, n), delete c.statics, delete c.includes, c.options && (c.options = s.options ? x(s.options) : {}, _(c.options, n.options)), c._initHooks = [], c.callInitHooks = function() {
          if (!this._initHooksCalled) {
            s.callInitHooks && s.callInitHooks.call(this), this._initHooksCalled = !0;
            for (var v = 0, b = c._initHooks.length; v < b; v++)
              c._initHooks[v].call(this);
          }
        }, l;
      }, ce.include = function(n) {
        var l = this.prototype.options;
        return _(this.prototype, n), n.options && (this.prototype.options = l, this.mergeOptions(n.options)), this;
      }, ce.mergeOptions = function(n) {
        return _(this.prototype.options, n), this;
      }, ce.addInitHook = function(n) {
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
      var F = {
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
            n = ht(n);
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
            n = ht(n);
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
              var N = c[b];
              this._firingCount && (N.fn = T, this._events[n] = c = c.slice()), c.splice(b, 1);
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
                var N = h[v], U = N.fn;
                N.once && this.off(n, U, N.ctx), U.call(N.ctx || this, c);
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
            n = ht(n);
            for (var h = 0, v = n.length; h < v; h++)
              this._on(n[h], l, s, !0);
          }
          return this;
        },
        // @method addEventParent(obj: Evented): this
        // Adds an event parent - an `Evented` that will receive propagated events
        addEventParent: function(n) {
          return this._eventParents = this._eventParents || {}, this._eventParents[Z(n)] = n, this;
        },
        // @method removeEventParent(obj: Evented): this
        // Removes an event parent, so it will stop receiving propagated events
        removeEventParent: function(n) {
          return this._eventParents && delete this._eventParents[Z(n)], this;
        },
        _propagateEvent: function(n) {
          for (var l in this._eventParents)
            this._eventParents[l].fire(n.type, _({
              layer: n.target,
              propagatedFrom: n.target
            }, n), !0);
        }
      };
      F.addEventListener = F.on, F.removeEventListener = F.clearAllEventListeners = F.off, F.addOneTimeEventListener = F.once, F.fireEvent = F.fire, F.hasEventListeners = F.listens;
      var mt = ce.extend(F);
      function I(n, l, s) {
        this.x = s ? Math.round(n) : n, this.y = s ? Math.round(l) : l;
      }
      var Pt = Math.trunc || function(n) {
        return n > 0 ? Math.floor(n) : Math.ceil(n);
      };
      I.prototype = {
        // @method clone(): Point
        // Returns a copy of the current point.
        clone: function() {
          return new I(this.x, this.y);
        },
        // @method add(otherPoint: Point): Point
        // Returns the result of addition of the current and the given points.
        add: function(n) {
          return this.clone()._add(it(n));
        },
        _add: function(n) {
          return this.x += n.x, this.y += n.y, this;
        },
        // @method subtract(otherPoint: Point): Point
        // Returns the result of subtraction of the given point from the current.
        subtract: function(n) {
          return this.clone()._subtract(it(n));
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
          return new I(this.x * n.x, this.y * n.y);
        },
        // @method unscaleBy(scale: Point): Point
        // Inverse of `scaleBy`. Divide each coordinate of the current point by
        // each coordinate of `scale`.
        unscaleBy: function(n) {
          return new I(this.x / n.x, this.y / n.y);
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
          return this.x = Pt(this.x), this.y = Pt(this.y), this;
        },
        // @method distanceTo(otherPoint: Point): Number
        // Returns the cartesian distance between the current and the given points.
        distanceTo: function(n) {
          n = it(n);
          var l = n.x - this.x, s = n.y - this.y;
          return Math.sqrt(l * l + s * s);
        },
        // @method equals(otherPoint: Point): Boolean
        // Returns `true` if the given point has the same coordinates.
        equals: function(n) {
          return n = it(n), n.x === this.x && n.y === this.y;
        },
        // @method contains(otherPoint: Point): Boolean
        // Returns `true` if both coordinates of the given point are less than the corresponding current point coordinates (in absolute values).
        contains: function(n) {
          return n = it(n), Math.abs(n.x) <= Math.abs(this.x) && Math.abs(n.y) <= Math.abs(this.y);
        },
        // @method toString(): String
        // Returns a string representation of the point for debugging purposes.
        toString: function() {
          return "Point(" + q(this.x) + ", " + q(this.y) + ")";
        }
      };
      function it(n, l, s) {
        return n instanceof I ? n : st(n) ? new I(n[0], n[1]) : n == null ? n : typeof n == "object" && "x" in n && "y" in n ? new I(n.x, n.y) : new I(n, l, s);
      }
      function Ct(n, l) {
        if (n)
          for (var s = l ? [n, l] : n, c = 0, h = s.length; c < h; c++)
            this.extend(s[c]);
      }
      Ct.prototype = {
        // @method extend(point: Point): this
        // Extends the bounds to contain the given point.
        // @alternative
        // @method extend(otherBounds: Bounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var l, s;
          if (!n)
            return this;
          if (n instanceof I || typeof n[0] == "number" || "x" in n)
            l = s = it(n);
          else if (n = ne(n), l = n.min, s = n.max, !l || !s)
            return this;
          return !this.min && !this.max ? (this.min = l.clone(), this.max = s.clone()) : (this.min.x = Math.min(l.x, this.min.x), this.max.x = Math.max(s.x, this.max.x), this.min.y = Math.min(l.y, this.min.y), this.max.y = Math.max(s.y, this.max.y)), this;
        },
        // @method getCenter(round?: Boolean): Point
        // Returns the center point of the bounds.
        getCenter: function(n) {
          return it(
            (this.min.x + this.max.x) / 2,
            (this.min.y + this.max.y) / 2,
            n
          );
        },
        // @method getBottomLeft(): Point
        // Returns the bottom-left point of the bounds.
        getBottomLeft: function() {
          return it(this.min.x, this.max.y);
        },
        // @method getTopRight(): Point
        // Returns the top-right point of the bounds.
        getTopRight: function() {
          return it(this.max.x, this.min.y);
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
          return typeof n[0] == "number" || n instanceof I ? n = it(n) : n = ne(n), n instanceof Ct ? (l = n.min, s = n.max) : l = s = n, l.x >= this.min.x && s.x <= this.max.x && l.y >= this.min.y && s.y <= this.max.y;
        },
        // @method intersects(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds
        // intersect if they have at least one point in common.
        intersects: function(n) {
          n = ne(n);
          var l = this.min, s = this.max, c = n.min, h = n.max, v = h.x >= l.x && c.x <= s.x, b = h.y >= l.y && c.y <= s.y;
          return v && b;
        },
        // @method overlaps(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds
        // overlap if their intersection is an area.
        overlaps: function(n) {
          n = ne(n);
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
          return ne(
            it(l.x - c, l.y - h),
            it(s.x + c, s.y + h)
          );
        },
        // @method equals(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle is equivalent to the given bounds.
        equals: function(n) {
          return n ? (n = ne(n), this.min.equals(n.getTopLeft()) && this.max.equals(n.getBottomRight())) : !1;
        }
      };
      function ne(n, l) {
        return !n || n instanceof Ct ? n : new Ct(n, l);
      }
      function se(n, l) {
        if (n)
          for (var s = l ? [n, l] : n, c = 0, h = s.length; c < h; c++)
            this.extend(s[c]);
      }
      se.prototype = {
        // @method extend(latlng: LatLng): this
        // Extend the bounds to contain the given point
        // @alternative
        // @method extend(otherBounds: LatLngBounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var l = this._southWest, s = this._northEast, c, h;
          if (n instanceof z)
            c = n, h = n;
          else if (n instanceof se) {
            if (c = n._southWest, h = n._northEast, !c || !h)
              return this;
          } else
            return n ? this.extend(H(n) || S(n)) : this;
          return !l && !s ? (this._southWest = new z(c.lat, c.lng), this._northEast = new z(h.lat, h.lng)) : (l.lat = Math.min(c.lat, l.lat), l.lng = Math.min(c.lng, l.lng), s.lat = Math.max(h.lat, s.lat), s.lng = Math.max(h.lng, s.lng)), this;
        },
        // @method pad(bufferRatio: Number): LatLngBounds
        // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
        // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
        // Negative values will retract the bounds.
        pad: function(n) {
          var l = this._southWest, s = this._northEast, c = Math.abs(l.lat - s.lat) * n, h = Math.abs(l.lng - s.lng) * n;
          return new se(
            new z(l.lat - c, l.lng - h),
            new z(s.lat + c, s.lng + h)
          );
        },
        // @method getCenter(): LatLng
        // Returns the center point of the bounds.
        getCenter: function() {
          return new z(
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
          return new z(this.getNorth(), this.getWest());
        },
        // @method getSouthEast(): LatLng
        // Returns the south-east point of the bounds.
        getSouthEast: function() {
          return new z(this.getSouth(), this.getEast());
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
          typeof n[0] == "number" || n instanceof z || "lat" in n ? n = H(n) : n = S(n);
          var l = this._southWest, s = this._northEast, c, h;
          return n instanceof se ? (c = n.getSouthWest(), h = n.getNorthEast()) : c = h = n, c.lat >= l.lat && h.lat <= s.lat && c.lng >= l.lng && h.lng <= s.lng;
        },
        // @method intersects(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds intersect if they have at least one point in common.
        intersects: function(n) {
          n = S(n);
          var l = this._southWest, s = this._northEast, c = n.getSouthWest(), h = n.getNorthEast(), v = h.lat >= l.lat && c.lat <= s.lat, b = h.lng >= l.lng && c.lng <= s.lng;
          return v && b;
        },
        // @method overlaps(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds overlap if their intersection is an area.
        overlaps: function(n) {
          n = S(n);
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
          return n ? (n = S(n), this._southWest.equals(n.getSouthWest(), l) && this._northEast.equals(n.getNorthEast(), l)) : !1;
        },
        // @method isValid(): Boolean
        // Returns `true` if the bounds are properly initialized.
        isValid: function() {
          return !!(this._southWest && this._northEast);
        }
      };
      function S(n, l) {
        return n instanceof se ? n : new se(n, l);
      }
      function z(n, l, s) {
        if (isNaN(n) || isNaN(l))
          throw new Error("Invalid LatLng object: (" + n + ", " + l + ")");
        this.lat = +n, this.lng = +l, s !== void 0 && (this.alt = +s);
      }
      z.prototype = {
        // @method equals(otherLatLng: LatLng, maxMargin?: Number): Boolean
        // Returns `true` if the given `LatLng` point is at the same position (within a small margin of error). The margin of error can be overridden by setting `maxMargin` to a small number.
        equals: function(n, l) {
          if (!n)
            return !1;
          n = H(n);
          var s = Math.max(
            Math.abs(this.lat - n.lat),
            Math.abs(this.lng - n.lng)
          );
          return s <= (l === void 0 ? 1e-9 : l);
        },
        // @method toString(): String
        // Returns a string representation of the point (for debugging purposes).
        toString: function(n) {
          return "LatLng(" + q(this.lat, n) + ", " + q(this.lng, n) + ")";
        },
        // @method distanceTo(otherLatLng: LatLng): Number
        // Returns the distance (in meters) to the given `LatLng` calculated using the [Spherical Law of Cosines](https://en.wikipedia.org/wiki/Spherical_law_of_cosines).
        distanceTo: function(n) {
          return bt.distance(this, H(n));
        },
        // @method wrap(): LatLng
        // Returns a new `LatLng` object with the longitude wrapped so it's always between -180 and +180 degrees.
        wrap: function() {
          return bt.wrapLatLng(this);
        },
        // @method toBounds(sizeInMeters: Number): LatLngBounds
        // Returns a new `LatLngBounds` object in which each boundary is `sizeInMeters/2` meters apart from the `LatLng`.
        toBounds: function(n) {
          var l = 180 * n / 40075017, s = l / Math.cos(Math.PI / 180 * this.lat);
          return S(
            [this.lat - l, this.lng - s],
            [this.lat + l, this.lng + s]
          );
        },
        clone: function() {
          return new z(this.lat, this.lng, this.alt);
        }
      };
      function H(n, l, s) {
        return n instanceof z ? n : st(n) && typeof n[0] != "object" ? n.length === 3 ? new z(n[0], n[1], n[2]) : n.length === 2 ? new z(n[0], n[1]) : null : n == null ? n : typeof n == "object" && "lat" in n ? new z(n.lat, "lng" in n ? n.lng : n.lon, n.alt) : l === void 0 ? null : new z(n, l, s);
      }
      var W = {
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
          return new Ct(c, h);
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
          var l = this.wrapLng ? Y(n.lng, this.wrapLng, !0) : n.lng, s = this.wrapLat ? Y(n.lat, this.wrapLat, !0) : n.lat, c = n.alt;
          return new z(s, l, c);
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring
        // that its center is within the CRS's bounds.
        // Only accepts actual `L.LatLngBounds` instances, not arrays.
        wrapLatLngBounds: function(n) {
          var l = n.getCenter(), s = this.wrapLatLng(l), c = l.lat - s.lat, h = l.lng - s.lng;
          if (c === 0 && h === 0)
            return n;
          var v = n.getSouthWest(), b = n.getNorthEast(), N = new z(v.lat - c, v.lng - h), U = new z(b.lat - c, b.lng - h);
          return new se(N, U);
        }
      }, bt = _({}, W, {
        wrapLng: [-180, 180],
        // Mean Earth Radius, as recommended for use by
        // the International Union of Geodesy and Geophysics,
        // see https://rosettacode.org/wiki/Haversine_formula
        R: 6371e3,
        // distance between two geographical points using spherical law of cosines approximation
        distance: function(n, l) {
          var s = Math.PI / 180, c = n.lat * s, h = l.lat * s, v = Math.sin((l.lat - n.lat) * s / 2), b = Math.sin((l.lng - n.lng) * s / 2), N = v * v + Math.cos(c) * Math.cos(h) * b * b, U = 2 * Math.atan2(Math.sqrt(N), Math.sqrt(1 - N));
          return this.R * U;
        }
      }), Mt = 6378137, Dt = {
        R: Mt,
        MAX_LATITUDE: 85.0511287798,
        project: function(n) {
          var l = Math.PI / 180, s = this.MAX_LATITUDE, c = Math.max(Math.min(s, n.lat), -s), h = Math.sin(c * l);
          return new I(
            this.R * n.lng * l,
            this.R * Math.log((1 + h) / (1 - h)) / 2
          );
        },
        unproject: function(n) {
          var l = 180 / Math.PI;
          return new z(
            (2 * Math.atan(Math.exp(n.y / this.R)) - Math.PI / 2) * l,
            n.x * l / this.R
          );
        },
        bounds: (function() {
          var n = Mt * Math.PI;
          return new Ct([-n, -n], [n, n]);
        })()
      };
      function ut(n, l, s, c) {
        if (st(n)) {
          this._a = n[0], this._b = n[1], this._c = n[2], this._d = n[3];
          return;
        }
        this._a = n, this._b = l, this._c = s, this._d = c;
      }
      ut.prototype = {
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
          return l = l || 1, new I(
            (n.x / l - this._b) / this._a,
            (n.y / l - this._d) / this._c
          );
        }
      };
      function _t(n, l, s, c) {
        return new ut(n, l, s, c);
      }
      var bn = _({}, bt, {
        code: "EPSG:3857",
        projection: Dt,
        transformation: (function() {
          var n = 0.5 / (Math.PI * Dt.R);
          return _t(n, 0.5, -n, 0.5);
        })()
      }), Ko = _({}, bn, {
        code: "EPSG:900913"
      });
      function Ei(n) {
        return document.createElementNS("http://www.w3.org/2000/svg", n);
      }
      function xn(n, l) {
        var s = "", c, h, v, b, N, U;
        for (c = 0, v = n.length; c < v; c++) {
          for (N = n[c], h = 0, b = N.length; h < b; h++)
            U = N[h], s += (h ? "L" : "M") + U.x + " " + U.y;
          s += l ? ct.svg ? "z" : "x" : "";
        }
        return s || "M0 0";
      }
      var be = document.documentElement.style, Vt = "ActiveXObject" in window, Cn = Vt && !document.addEventListener, Ji = "msLaunchUri" in navigator && !("documentMode" in document), Nn = Ln("webkit"), Ka = Ln("android"), Ja = Ln("android 2") || Ln("android 3"), Fi = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), Jo = Ka && Ln("Google") && Fi < 537 && !("AudioNode" in window), Wi = !!window.opera, Hl = !Ji && Ln("chrome"), Fo = Ln("gecko") && !Nn && !Wi && !Vt, ai = !Hl && Ln("safari"), kl = Ln("phantom"), Pl = "OTransition" in be, vc = navigator.platform.indexOf("Win") === 0, Wo = Vt && "transition" in be, Fa = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !Ja, ql = "MozPerspective" in be, $o = !window.L_DISABLE_3D && (Wo || Fa || ql) && !Pl && !kl, Wa = typeof orientation < "u" || Ln("mobile"), _c = Wa && Nn, We = Wa && Fa, ws = !window.PointerEvent && window.MSPointerEvent, tr = !!(window.PointerEvent || ws), er = "ontouchstart" in window || !!window.TouchEvent, Yl = !window.L_NO_TOUCH && (er || tr), yc = Wa && Wi, zs = Wa && Fo, bc = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1, xc = (function() {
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
      })(), $a = (function() {
        return !!document.createElement("canvas").getContext;
      })(), Ze = !!(document.createElementNS && Ei("svg").createSVGRect), li = !!Ze && (function() {
        var n = document.createElement("div");
        return n.innerHTML = "<svg/>", (n.firstChild && n.firstChild.namespaceURI) === "http://www.w3.org/2000/svg";
      })(), $e = !Ze && (function() {
        try {
          var n = document.createElement("div");
          n.innerHTML = '<v:shape adj="1"/>';
          var l = n.firstChild;
          return l.style.behavior = "url(#default#VML)", l && typeof l.adj == "object";
        } catch {
          return !1;
        }
      })(), Sc = navigator.platform.indexOf("Mac") === 0, Tc = navigator.platform.indexOf("Linux") === 0;
      function Ln(n) {
        return navigator.userAgent.toLowerCase().indexOf(n) >= 0;
      }
      var ct = {
        ie: Vt,
        ielt9: Cn,
        edge: Ji,
        webkit: Nn,
        android: Ka,
        android23: Ja,
        androidStock: Jo,
        opera: Wi,
        chrome: Hl,
        gecko: Fo,
        safari: ai,
        phantom: kl,
        opera12: Pl,
        win: vc,
        ie3d: Wo,
        webkit3d: Fa,
        gecko3d: ql,
        any3d: $o,
        mobile: Wa,
        mobileWebkit: _c,
        mobileWebkit3d: We,
        msPointer: ws,
        pointer: tr,
        touch: Yl,
        touchNative: er,
        mobileOpera: yc,
        mobileGecko: zs,
        retina: bc,
        passiveEvents: xc,
        canvas: $a,
        svg: Ze,
        vml: $e,
        inlineSvg: li,
        mac: Sc,
        linux: Tc
      }, tl = ct.msPointer ? "MSPointerDown" : "pointerdown", el = ct.msPointer ? "MSPointerMove" : "pointermove", oi = ct.msPointer ? "MSPointerUp" : "pointerup", nl = ct.msPointer ? "MSPointerCancel" : "pointercancel", Ai = {
        touchstart: tl,
        touchmove: el,
        touchend: oi,
        touchcancel: nl
      }, nr = {
        touchstart: or,
        touchmove: ta,
        touchend: ta,
        touchcancel: ta
      }, $i = {}, ir = !1;
      function ar(n, l, s) {
        return l === "touchstart" && As(), nr[l] ? (s = nr[l].bind(this, s), n.addEventListener(Ai[l], s, !1), s) : (console.warn("wrong event specified:", l), T);
      }
      function il(n, l, s) {
        if (!Ai[l]) {
          console.warn("wrong event specified:", l);
          return;
        }
        n.removeEventListener(Ai[l], s, !1);
      }
      function wc(n) {
        $i[n.pointerId] = n;
      }
      function Es(n) {
        $i[n.pointerId] && ($i[n.pointerId] = n);
      }
      function lr(n) {
        delete $i[n.pointerId];
      }
      function As() {
        ir || (document.addEventListener(tl, wc, !0), document.addEventListener(el, Es, !0), document.addEventListener(oi, lr, !0), document.addEventListener(nl, lr, !0), ir = !0);
      }
      function ta(n, l) {
        if (l.pointerType !== (l.MSPOINTER_TYPE_MOUSE || "mouse")) {
          l.touches = [];
          for (var s in $i)
            l.touches.push($i[s]);
          l.changedTouches = [l], n(l);
        }
      }
      function or(n, l) {
        l.MSPOINTER_TYPE_TOUCH && l.pointerType === l.MSPOINTER_TYPE_TOUCH && we(l), ta(n, l);
      }
      function Os(n) {
        var l = {}, s, c;
        for (c in n)
          s = n[c], l[c] = s && s.bind ? s.bind(n) : s;
        return n = l, l.type = "dblclick", l.detail = 2, l.isTrusted = !1, l._simulated = !0, l;
      }
      var Ms = 200;
      function Xn(n, l) {
        n.addEventListener("dblclick", l);
        var s = 0, c;
        function h(v) {
          if (v.detail !== 1) {
            c = v.detail;
            return;
          }
          if (!(v.pointerType === "mouse" || v.sourceCapabilities && !v.sourceCapabilities.firesTouchEvents)) {
            var b = Ls(v);
            if (!(b.some(function(U) {
              return U instanceof HTMLLabelElement && U.attributes.for;
            }) && !b.some(function(U) {
              return U instanceof HTMLInputElement || U instanceof HTMLSelectElement;
            }))) {
              var N = Date.now();
              N - s <= Ms ? (c++, c === 2 && l(Os(v))) : c = 1, s = N;
            }
          }
        }
        return n.addEventListener("click", h), {
          dblclick: l,
          simDblclick: h
        };
      }
      function Me(n, l) {
        n.removeEventListener("dblclick", l.dblclick), n.removeEventListener("click", l.simDblclick);
      }
      var Le = Rn(
        ["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]
      ), Dn = Rn(
        ["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]
      ), rr = Dn === "webkitTransition" || Dn === "OTransition" ? Dn + "End" : "transitionend";
      function Cs(n) {
        return typeof n == "string" ? document.getElementById(n) : n;
      }
      function al(n, l) {
        var s = n.style[l] || n.currentStyle && n.currentStyle[l];
        if ((!s || s === "auto") && document.defaultView) {
          var c = document.defaultView.getComputedStyle(n, null);
          s = c ? c[l] : null;
        }
        return s === "auto" ? null : s;
      }
      function kt(n, l, s) {
        var c = document.createElement(n);
        return c.className = l || "", s && s.appendChild(c), c;
      }
      function It(n) {
        var l = n.parentNode;
        l && l.removeChild(n);
      }
      function Oi(n) {
        for (; n.firstChild; )
          n.removeChild(n.firstChild);
      }
      function Qn(n) {
        var l = n.parentNode;
        l && l.lastChild !== n && l.appendChild(n);
      }
      function sn(n) {
        var l = n.parentNode;
        l && l.firstChild !== n && l.insertBefore(n, l.firstChild);
      }
      function ri(n, l) {
        if (n.classList !== void 0)
          return n.classList.contains(l);
        var s = ll(n);
        return s.length > 0 && new RegExp("(^|\\s)" + l + "(\\s|$)").test(s);
      }
      function St(n, l) {
        if (n.classList !== void 0)
          for (var s = ht(l), c = 0, h = s.length; c < h; c++)
            n.classList.add(s[c]);
        else if (!ri(n, l)) {
          var v = ll(n);
          ge(n, (v ? v + " " : "") + l);
        }
      }
      function te(n, l) {
        n.classList !== void 0 ? n.classList.remove(l) : ge(n, at((" " + ll(n) + " ").replace(" " + l + " ", " ")));
      }
      function ge(n, l) {
        n.className.baseVal === void 0 ? n.className = l : n.className.baseVal = l;
      }
      function ll(n) {
        return n.correspondingElement && (n = n.correspondingElement), n.className.baseVal === void 0 ? n.className : n.className.baseVal;
      }
      function tn(n, l) {
        "opacity" in n.style ? n.style.opacity = l : "filter" in n.style && Ns(n, l);
      }
      function Ns(n, l) {
        var s = !1, c = "DXImageTransform.Microsoft.Alpha";
        try {
          s = n.filters.item(c);
        } catch {
          if (l === 1)
            return;
        }
        l = Math.round(l * 100), s ? (s.Enabled = l !== 100, s.Opacity = l) : n.style.filter += " progid:" + c + "(opacity=" + l + ")";
      }
      function Rn(n) {
        for (var l = document.documentElement.style, s = 0; s < n.length; s++)
          if (n[s] in l)
            return n[s];
        return !1;
      }
      function un(n, l, s) {
        var c = l || new I(0, 0);
        n.style[Le] = (ct.ie3d ? "translate(" + c.x + "px," + c.y + "px)" : "translate3d(" + c.x + "px," + c.y + "px,0)") + (s ? " scale(" + s + ")" : "");
      }
      function ve(n, l) {
        n._leaflet_pos = l, ct.any3d ? un(n, l) : (n.style.left = l.x + "px", n.style.top = l.y + "px");
      }
      function si(n) {
        return n._leaflet_pos || new I(0, 0);
      }
      var ea, ol, Ut;
      if ("onselectstart" in document)
        ea = function() {
          gt(window, "selectstart", we);
        }, ol = function() {
          Kt(window, "selectstart", we);
        };
      else {
        var na = Rn(
          ["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]
        );
        ea = function() {
          if (na) {
            var n = document.documentElement.style;
            Ut = n[na], n[na] = "none";
          }
        }, ol = function() {
          na && (document.documentElement.style[na] = Ut, Ut = void 0);
        };
      }
      function ia() {
        gt(window, "dragstart", we);
      }
      function aa() {
        Kt(window, "dragstart", we);
      }
      var cn, He;
      function Gl(n) {
        for (; n.tabIndex === -1; )
          n = n.parentNode;
        n.style && (Vl(), cn = n, He = n.style.outlineStyle, n.style.outlineStyle = "none", gt(window, "keydown", Vl));
      }
      function Vl() {
        cn && (cn.style.outlineStyle = He, cn = void 0, He = void 0, Kt(window, "keydown", Vl));
      }
      function Xl(n) {
        do
          n = n.parentNode;
        while ((!n.offsetWidth || !n.offsetHeight) && n !== document.body);
        return n;
      }
      function Ql(n) {
        var l = n.getBoundingClientRect();
        return {
          x: l.width / n.offsetWidth || 1,
          y: l.height / n.offsetHeight || 1,
          boundingClientRect: l
        };
      }
      var zc = {
        __proto__: null,
        TRANSFORM: Le,
        TRANSITION: Dn,
        TRANSITION_END: rr,
        get: Cs,
        getStyle: al,
        create: kt,
        remove: It,
        empty: Oi,
        toFront: Qn,
        toBack: sn,
        hasClass: ri,
        addClass: St,
        removeClass: te,
        setClass: ge,
        getClass: ll,
        setOpacity: tn,
        testProp: Rn,
        setTransform: un,
        setPosition: ve,
        getPosition: si,
        get disableTextSelection() {
          return ea;
        },
        get enableTextSelection() {
          return ol;
        },
        disableImageDrag: ia,
        enableImageDrag: aa,
        preventOutline: Gl,
        restoreOutline: Vl,
        getSizedParentNode: Xl,
        getScale: Ql
      };
      function gt(n, l, s, c) {
        if (l && typeof l == "object")
          for (var h in l)
            Kl(n, h, l[h], s);
        else {
          l = ht(l);
          for (var v = 0, b = l.length; v < b; v++)
            Kl(n, l[v], s, c);
        }
        return this;
      }
      var fn = "_leaflet_events";
      function Kt(n, l, s, c) {
        if (arguments.length === 1)
          Il(n), delete n[fn];
        else if (l && typeof l == "object")
          for (var h in l)
            Jl(n, h, l[h], s);
        else if (l = ht(l), arguments.length === 2)
          Il(n, function(N) {
            return Yt(l, N) !== -1;
          });
        else
          for (var v = 0, b = l.length; v < b; v++)
            Jl(n, l[v], s, c);
        return this;
      }
      function Il(n, l) {
        for (var s in n[fn]) {
          var c = s.split(/\d/)[0];
          (!l || l(c)) && Jl(n, c, null, null, s);
        }
      }
      var ui = {
        mouseenter: "mouseover",
        mouseleave: "mouseout",
        wheel: !("onwheel" in window) && "mousewheel"
      };
      function Kl(n, l, s, c) {
        var h = l + Z(s) + (c ? "_" + Z(c) : "");
        if (n[fn] && n[fn][h])
          return this;
        var v = function(N) {
          return s.call(c || n, N || window.event);
        }, b = v;
        !ct.touchNative && ct.pointer && l.indexOf("touch") === 0 ? v = ar(n, l, v) : ct.touch && l === "dblclick" ? v = Xn(n, v) : "addEventListener" in n ? l === "touchstart" || l === "touchmove" || l === "wheel" || l === "mousewheel" ? n.addEventListener(ui[l] || l, v, ct.passiveEvents ? { passive: !1 } : !1) : l === "mouseenter" || l === "mouseleave" ? (v = function(N) {
          N = N || window.event, rl(n, N) && b(N);
        }, n.addEventListener(ui[l], v, !1)) : n.addEventListener(l, b, !1) : n.attachEvent("on" + l, v), n[fn] = n[fn] || {}, n[fn][h] = v;
      }
      function Jl(n, l, s, c, h) {
        h = h || l + Z(s) + (c ? "_" + Z(c) : "");
        var v = n[fn] && n[fn][h];
        if (!v)
          return this;
        !ct.touchNative && ct.pointer && l.indexOf("touch") === 0 ? il(n, l, v) : ct.touch && l === "dblclick" ? Me(n, v) : "removeEventListener" in n ? n.removeEventListener(ui[l] || l, v, !1) : n.detachEvent("on" + l, v), n[fn][h] = null;
      }
      function hn(n) {
        return n.stopPropagation ? n.stopPropagation() : n.originalEvent ? n.originalEvent._stopped = !0 : n.cancelBubble = !0, this;
      }
      function sr(n) {
        return Kl(n, "wheel", hn), this;
      }
      function la(n) {
        return gt(n, "mousedown touchstart dblclick contextmenu", hn), n._leaflet_disable_click = !0, this;
      }
      function we(n) {
        return n.preventDefault ? n.preventDefault() : n.returnValue = !1, this;
      }
      function In(n) {
        return we(n), hn(n), this;
      }
      function Ls(n) {
        if (n.composedPath)
          return n.composedPath();
        for (var l = [], s = n.target; s; )
          l.push(s), s = s.parentNode;
        return l;
      }
      function Ds(n, l) {
        if (!l)
          return new I(n.clientX, n.clientY);
        var s = Ql(l), c = s.boundingClientRect;
        return new I(
          // offset.left/top values are in page scale (like clientX/Y),
          // whereas clientLeft/Top (border width) values are the original values (before CSS scale applies).
          (n.clientX - c.left) / s.x - l.clientLeft,
          (n.clientY - c.top) / s.y - l.clientTop
        );
      }
      var Fl = ct.linux && ct.chrome ? window.devicePixelRatio : ct.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
      function Sn(n) {
        return ct.edge ? n.wheelDeltaY / 2 : (
          // Don't trust window-geometry-based delta
          n.deltaY && n.deltaMode === 0 ? -n.deltaY / Fl : (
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
      function rl(n, l) {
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
      var ur = {
        __proto__: null,
        on: gt,
        off: Kt,
        stopPropagation: hn,
        disableScrollPropagation: sr,
        disableClickPropagation: la,
        preventDefault: we,
        stop: In,
        getPropagationPath: Ls,
        getMousePosition: Ds,
        getWheelDelta: Sn,
        isExternalTarget: rl,
        addListener: gt,
        removeListener: Kt
      }, Mi = mt.extend({
        // @method run(el: HTMLElement, newPos: Point, duration?: Number, easeLinearity?: Number)
        // Run an animation of a given element to a new position, optionally setting
        // duration in seconds (`0.25` by default) and easing linearity factor (3rd
        // argument of the [cubic bezier curve](https://cubic-bezier.com/#0,0,.5,1),
        // `0.5` by default).
        run: function(n, l, s, c) {
          this.stop(), this._el = n, this._inProgress = !0, this._duration = s || 0.25, this._easeOutPower = 1 / Math.max(c || 0.5, 0.2), this._startPos = si(n), this._offset = l.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
        },
        // @method stop()
        // Stops the animation (if currently running).
        stop: function() {
          this._inProgress && (this._step(!0), this._complete());
        },
        _animate: function() {
          this._animId = jt(this._animate, this), this._step();
        },
        _step: function(n) {
          var l = +/* @__PURE__ */ new Date() - this._startTime, s = this._duration * 1e3;
          l < s ? this._runFrame(this._easeOut(l / s), n) : (this._runFrame(1), this._complete());
        },
        _runFrame: function(n, l) {
          var s = this._startPos.add(this._offset.multiplyBy(n));
          l && s._round(), ve(this._el, s), this.fire("step");
        },
        _complete: function() {
          At(this._animId), this._inProgress = !1, this.fire("end");
        },
        _easeOut: function(n) {
          return 1 - Math.pow(1 - n, this._easeOutPower);
        }
      }), Ot = mt.extend({
        options: {
          // @section Map State Options
          // @option crs: CRS = L.CRS.EPSG3857
          // The [Coordinate Reference System](#crs) to use. Don't change this if you're not
          // sure what it means.
          crs: bn,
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
          l = V(this, l), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(n), this._initLayout(), this._onResize = A(this._onResize, this), this._initEvents(), l.maxBounds && this.setMaxBounds(l.maxBounds), l.zoom !== void 0 && (this._zoom = this._limitZoom(l.zoom)), l.center && l.zoom !== void 0 && this.setView(H(l.center), l.zoom, { reset: !0 }), this.callInitHooks(), this._zoomAnimated = Dn && ct.any3d && !ct.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), gt(this._proxy, rr, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
        },
        // @section Methods for modifying map state
        // @method setView(center: LatLng, zoom: Number, options?: Zoom/pan options): this
        // Sets the view of the map (geographical center and zoom) with the given
        // animation options.
        setView: function(n, l, s) {
          if (l = l === void 0 ? this._zoom : this._limitZoom(l), n = this._limitCenter(H(n), l, this.options.maxBounds), s = s || {}, this._stop(), this._loaded && !s.reset && s !== !0) {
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
          return n = n || (ct.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom + n, l);
        },
        // @method zoomOut(delta?: Number, options?: Zoom options): this
        // Decreases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
        zoomOut: function(n, l) {
          return n = n || (ct.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom - n, l);
        },
        // @method setZoomAround(latlng: LatLng, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified geographical point on the map
        // stationary (e.g. used internally for scroll zoom and double-click zoom).
        // @alternative
        // @method setZoomAround(offset: Point, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified pixel on the map (relative to the top-left corner) stationary.
        setZoomAround: function(n, l, s) {
          var c = this.getZoomScale(l), h = this.getSize().divideBy(2), v = n instanceof I ? n : this.latLngToContainerPoint(n), b = v.subtract(h).multiplyBy(1 - 1 / c), N = this.containerPointToLatLng(h.add(b));
          return this.setView(N, l, { zoom: s });
        },
        _getBoundsCenterZoom: function(n, l) {
          l = l || {}, n = n.getBounds ? n.getBounds() : S(n);
          var s = it(l.paddingTopLeft || l.padding || [0, 0]), c = it(l.paddingBottomRight || l.padding || [0, 0]), h = this.getBoundsZoom(n, !1, s.add(c));
          if (h = typeof l.maxZoom == "number" ? Math.min(l.maxZoom, h) : h, h === 1 / 0)
            return {
              center: n.getCenter(),
              zoom: h
            };
          var v = c.subtract(s).divideBy(2), b = this.project(n.getSouthWest(), h), N = this.project(n.getNorthEast(), h), U = this.unproject(b.add(N).divideBy(2).add(v), h);
          return {
            center: U,
            zoom: h
          };
        },
        // @method fitBounds(bounds: LatLngBounds, options?: fitBounds options): this
        // Sets a map view that contains the given geographical bounds with the
        // maximum zoom level possible.
        fitBounds: function(n, l) {
          if (n = S(n), !n.isValid())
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
          if (n = it(n).round(), l = l || {}, !n.x && !n.y)
            return this.fire("moveend");
          if (l.animate !== !0 && !this.getSize().contains(n))
            return this._resetView(this.unproject(this.project(this.getCenter()).add(n)), this.getZoom()), this;
          if (this._panAnim || (this._panAnim = new Mi(), this._panAnim.on({
            step: this._onPanTransitionStep,
            end: this._onPanTransitionEnd
          }, this)), l.noMoveStart || this.fire("movestart"), l.animate !== !1) {
            St(this._mapPane, "leaflet-pan-anim");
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
          if (s = s || {}, s.animate === !1 || !ct.any3d)
            return this.setView(n, l, s);
          this._stop();
          var c = this.project(this.getCenter()), h = this.project(n), v = this.getSize(), b = this._zoom;
          n = H(n), l = l === void 0 ? b : l;
          var N = Math.max(v.x, v.y), U = N * this.getZoomScale(b, l), Q = h.distanceTo(c) || 1, lt = 1.42, vt = lt * lt;
          function Tt(he) {
            var _a = he ? -1 : 1, Ws = he ? U : N, pn = U * U - N * N + _a * vt * vt * Q * Q, ya = 2 * Ws * vt * Q, hi = pn / ya, gl = Math.sqrt(hi * hi + 1) - hi, vl = gl < 1e-9 ? -18 : Math.log(gl);
            return vl;
          }
          function Re(he) {
            return (Math.exp(he) - Math.exp(-he)) / 2;
          }
          function fe(he) {
            return (Math.exp(he) + Math.exp(-he)) / 2;
          }
          function Ce(he) {
            return Re(he) / fe(he);
          }
          var Ke = Tt(0);
          function xe(he) {
            return N * (fe(Ke) / fe(Ke + lt * he));
          }
          function Dr(he) {
            return N * (fe(Ke) * Ce(Ke + lt * he) - Re(Ke)) / vt;
          }
          function Wn(he) {
            return 1 - Math.pow(1 - he, 1.5);
          }
          var Fs = Date.now(), pl = (Tt(1) - Ke) / lt, Bi = s.duration ? 1e3 * s.duration : 1e3 * pl * 0.8;
          function po() {
            var he = (Date.now() - Fs) / Bi, _a = Wn(he) * pl;
            he <= 1 ? (this._flyToFrame = jt(po, this), this._move(
              this.unproject(c.add(h.subtract(c).multiplyBy(Dr(_a) / Q)), b),
              this.getScaleZoom(N / xe(_a), b),
              { flyTo: !0 }
            )) : this._move(n, l)._moveEnd(!0);
          }
          return this._moveStart(!0, s.noMoveStart), po.call(this), this;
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
          return n = S(n), this.listens("moveend", this._panInsideMaxBounds) && this.off("moveend", this._panInsideMaxBounds), n.isValid() ? (this.options.maxBounds = n, this._loaded && this._panInsideMaxBounds(), this.on("moveend", this._panInsideMaxBounds)) : (this.options.maxBounds = null, this);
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
          var s = this.getCenter(), c = this._limitCenter(s, this._zoom, S(n));
          return s.equals(c) || this.panTo(c, l), this._enforcingBounds = !1, this;
        },
        // @method panInside(latlng: LatLng, options?: padding options): this
        // Pans the map the minimum amount to make the `latlng` visible. Use
        // padding options to fit the display to more restricted bounds.
        // If `latlng` is already within the (optionally padded) display bounds,
        // the map will not be panned.
        panInside: function(n, l) {
          l = l || {};
          var s = it(l.paddingTopLeft || l.padding || [0, 0]), c = it(l.paddingBottomRight || l.padding || [0, 0]), h = this.project(this.getCenter()), v = this.project(n), b = this.getPixelBounds(), N = ne([b.min.add(s), b.max.subtract(c)]), U = N.getSize();
          if (!N.contains(v)) {
            this._enforcingBounds = !0;
            var Q = v.subtract(N.getCenter()), lt = N.extend(v).getSize().subtract(U);
            h.x += Q.x < 0 ? -lt.x : lt.x, h.y += Q.y < 0 ? -lt.y : lt.y, this.panTo(this.unproject(h), l), this._enforcingBounds = !1;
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
          return !v.x && !v.y ? this : (n.animate && n.pan ? this.panBy(v) : (n.pan && this._rawPanBy(v), this.fire("move"), n.debounceMoveend ? (clearTimeout(this._sizeTimer), this._sizeTimer = setTimeout(A(this.fire, this, "moveend"), 200)) : this.fire("moveend")), this.fire("resize", {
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
          var l = A(this._handleGeolocationResponse, this), s = A(this._handleGeolocationError, this);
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
            var l = n.coords.latitude, s = n.coords.longitude, c = new z(l, s), h = c.toBounds(n.coords.accuracy * 2), v = this._locateOptions;
            if (v.setView) {
              var b = this.getBoundsZoom(h);
              this.setView(c, v.maxZoom ? Math.min(b, v.maxZoom) : b);
            }
            var N = {
              latlng: c,
              bounds: h,
              timestamp: n.timestamp
            };
            for (var U in n.coords)
              typeof n.coords[U] == "number" && (N[U] = n.coords[U]);
            this.fire("locationfound", N);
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
          this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), It(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest && (At(this._resizeRequest), this._resizeRequest = null), this._clearHandlers(), this._loaded && this.fire("unload");
          var n;
          for (n in this._layers)
            this._layers[n].remove();
          for (n in this._panes)
            It(this._panes[n]);
          return this._layers = [], this._panes = [], delete this._mapPane, delete this._renderer, this;
        },
        // @section Other Methods
        // @method createPane(name: String, container?: HTMLElement): HTMLElement
        // Creates a new [map pane](#map-pane) with the given name if it doesn't exist already,
        // then returns it. The pane is created as a child of `container`, or
        // as a child of the main map pane if not set.
        createPane: function(n, l) {
          var s = "leaflet-pane" + (n ? " leaflet-" + n.replace("Pane", "") + "-pane" : ""), c = kt("div", s, l || this._mapPane);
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
          return new se(l, s);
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
          n = S(n), s = it(s || [0, 0]);
          var c = this.getZoom() || 0, h = this.getMinZoom(), v = this.getMaxZoom(), b = n.getNorthWest(), N = n.getSouthEast(), U = this.getSize().subtract(s), Q = ne(this.project(N, c), this.project(b, c)).getSize(), lt = ct.any3d ? this.options.zoomSnap : 1, vt = U.x / Q.x, Tt = U.y / Q.y, Re = l ? Math.max(vt, Tt) : Math.min(vt, Tt);
          return c = this.getScaleZoom(Re, c), lt && (c = Math.round(c / (lt / 100)) * (lt / 100), c = l ? Math.ceil(c / lt) * lt : Math.floor(c / lt) * lt), Math.max(h, Math.min(v, c));
        },
        // @method getSize(): Point
        // Returns the current size of the map container (in pixels).
        getSize: function() {
          return (!this._size || this._sizeChanged) && (this._size = new I(
            this._container.clientWidth || 0,
            this._container.clientHeight || 0
          ), this._sizeChanged = !1), this._size.clone();
        },
        // @method getPixelBounds(): Bounds
        // Returns the bounds of the current map view in projected pixel
        // coordinates (sometimes useful in layer and overlay implementations).
        getPixelBounds: function(n, l) {
          var s = this._getTopLeftPoint(n, l);
          return new Ct(s, s.add(this.getSize()));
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
          return l = l === void 0 ? this._zoom : l, this.options.crs.latLngToPoint(H(n), l);
        },
        // @method unproject(point: Point, zoom: Number): LatLng
        // Inverse of [`project`](#map-project).
        unproject: function(n, l) {
          return l = l === void 0 ? this._zoom : l, this.options.crs.pointToLatLng(it(n), l);
        },
        // @method layerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding geographical coordinate (for the current zoom level).
        layerPointToLatLng: function(n) {
          var l = it(n).add(this.getPixelOrigin());
          return this.unproject(l);
        },
        // @method latLngToLayerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the [origin pixel](#map-getpixelorigin).
        latLngToLayerPoint: function(n) {
          var l = this.project(H(n))._round();
          return l._subtract(this.getPixelOrigin());
        },
        // @method wrapLatLng(latlng: LatLng): LatLng
        // Returns a `LatLng` where `lat` and `lng` has been wrapped according to the
        // map's CRS's `wrapLat` and `wrapLng` properties, if they are outside the
        // CRS's bounds.
        // By default this means longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees.
        wrapLatLng: function(n) {
          return this.options.crs.wrapLatLng(H(n));
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring that
        // its center is within the CRS's bounds.
        // By default this means the center longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees, and the majority of the bounds
        // overlaps the CRS's bounds.
        wrapLatLngBounds: function(n) {
          return this.options.crs.wrapLatLngBounds(S(n));
        },
        // @method distance(latlng1: LatLng, latlng2: LatLng): Number
        // Returns the distance between two geographical coordinates according to
        // the map's CRS. By default this measures distance in meters.
        distance: function(n, l) {
          return this.options.crs.distance(H(n), H(l));
        },
        // @method containerPointToLayerPoint(point: Point): Point
        // Given a pixel coordinate relative to the map container, returns the corresponding
        // pixel coordinate relative to the [origin pixel](#map-getpixelorigin).
        containerPointToLayerPoint: function(n) {
          return it(n).subtract(this._getMapPanePos());
        },
        // @method layerPointToContainerPoint(point: Point): Point
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding pixel coordinate relative to the map container.
        layerPointToContainerPoint: function(n) {
          return it(n).add(this._getMapPanePos());
        },
        // @method containerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the map container, returns
        // the corresponding geographical coordinate (for the current zoom level).
        containerPointToLatLng: function(n) {
          var l = this.containerPointToLayerPoint(it(n));
          return this.layerPointToLatLng(l);
        },
        // @method latLngToContainerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the map container.
        latLngToContainerPoint: function(n) {
          return this.layerPointToContainerPoint(this.latLngToLayerPoint(H(n)));
        },
        // @method mouseEventToContainerPoint(ev: MouseEvent): Point
        // Given a MouseEvent object, returns the pixel coordinate relative to the
        // map container where the event took place.
        mouseEventToContainerPoint: function(n) {
          return Ds(n, this._container);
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
          var l = this._container = Cs(n);
          if (l) {
            if (l._leaflet_id)
              throw new Error("Map container is already initialized.");
          } else throw new Error("Map container not found.");
          gt(l, "scroll", this._onScroll, this), this._containerId = Z(l);
        },
        _initLayout: function() {
          var n = this._container;
          this._fadeAnimated = this.options.fadeAnimation && ct.any3d, St(n, "leaflet-container" + (ct.touch ? " leaflet-touch" : "") + (ct.retina ? " leaflet-retina" : "") + (ct.ielt9 ? " leaflet-oldie" : "") + (ct.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
          var l = al(n, "position");
          l !== "absolute" && l !== "relative" && l !== "fixed" && l !== "sticky" && (n.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
        },
        _initPanes: function() {
          var n = this._panes = {};
          this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), ve(this._mapPane, new I(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (St(n.markerPane, "leaflet-zoom-hide"), St(n.shadowPane, "leaflet-zoom-hide"));
        },
        // private methods that modify map state
        // @section Map state change events
        _resetView: function(n, l, s) {
          ve(this._mapPane, new I(0, 0));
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
          return At(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
        },
        _rawPanBy: function(n) {
          ve(this._mapPane, this._getMapPanePos().subtract(n));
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
          this._targets = {}, this._targets[Z(this._container)] = this;
          var l = n ? Kt : gt;
          l(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && l(window, "resize", this._onResize, this), ct.any3d && this.options.transform3DLimit && (n ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
        },
        _onResize: function() {
          At(this._resizeRequest), this._resizeRequest = jt(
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
            if (c = this._targets[Z(v)], c && (l === "click" || l === "preclick") && this._draggableMoved(c)) {
              b = !0;
              break;
            }
            if (c && c.listens(l, !0) && (h && !rl(v, n) || (s.push(c), h)) || v === this._container)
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
            s === "mousedown" && Gl(l), this._fireDOMEvent(n, s);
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
            l === "contextmenu" && we(n);
            var N = h[0], U = {
              originalEvent: n
            };
            if (n.type !== "keypress" && n.type !== "keydown" && n.type !== "keyup") {
              var Q = N.getLatLng && (!N._radius || N._radius <= 10);
              U.containerPoint = Q ? this.latLngToContainerPoint(N.getLatLng()) : this.mouseEventToContainerPoint(n), U.layerPoint = this.containerPointToLayerPoint(U.containerPoint), U.latlng = Q ? N.getLatLng() : this.layerPointToLatLng(U.layerPoint);
            }
            for (b = 0; b < h.length; b++)
              if (h[b].fire(l, U, !0), U.originalEvent._stopped || h[b].options.bubblingMouseEvents === !1 && Yt(this._mouseEvents, l) !== -1)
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
          return si(this._mapPane) || new I(0, 0);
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
          return ne([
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
          var c = this.project(n, l), h = this.getSize().divideBy(2), v = new Ct(c.subtract(h), c.add(h)), b = this._getBoundsOffset(v, s, l);
          return Math.abs(b.x) <= 1 && Math.abs(b.y) <= 1 ? n : this.unproject(c.add(b), l);
        },
        // adjust offset for view to get inside bounds
        _limitOffset: function(n, l) {
          if (!l)
            return n;
          var s = this.getPixelBounds(), c = new Ct(s.min.add(n), s.max.add(n));
          return n.add(this._getBoundsOffset(c, l));
        },
        // returns offset needed for pxBounds to get inside maxBounds at a specified zoom
        _getBoundsOffset: function(n, l, s) {
          var c = ne(
            this.project(l.getNorthEast(), s),
            this.project(l.getSouthWest(), s)
          ), h = c.min.subtract(n.min), v = c.max.subtract(n.max), b = this._rebound(h.x, -v.x), N = this._rebound(h.y, -v.y);
          return new I(b, N);
        },
        _rebound: function(n, l) {
          return n + l > 0 ? Math.round(n - l) / 2 : Math.max(0, Math.ceil(n)) - Math.max(0, Math.floor(l));
        },
        _limitZoom: function(n) {
          var l = this.getMinZoom(), s = this.getMaxZoom(), c = ct.any3d ? this.options.zoomSnap : 1;
          return c && (n = Math.round(n / c) * c), Math.max(l, Math.min(s, n));
        },
        _onPanTransitionStep: function() {
          this.fire("move");
        },
        _onPanTransitionEnd: function() {
          te(this._mapPane, "leaflet-pan-anim"), this.fire("moveend");
        },
        _tryAnimatedPan: function(n, l) {
          var s = this._getCenterOffset(n)._trunc();
          return (l && l.animate) !== !0 && !this.getSize().contains(s) ? !1 : (this.panBy(s, l), !0);
        },
        _createAnimProxy: function() {
          var n = this._proxy = kt("div", "leaflet-proxy leaflet-zoom-animated");
          this._panes.mapPane.appendChild(n), this.on("zoomanim", function(l) {
            var s = Le, c = this._proxy.style[s];
            un(this._proxy, this.project(l.center, l.zoom), this.getZoomScale(l.zoom, 1)), c === this._proxy.style[s] && this._animatingZoom && this._onZoomTransitionEnd();
          }, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
        },
        _destroyAnimProxy: function() {
          It(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
        },
        _animMoveEnd: function() {
          var n = this.getCenter(), l = this.getZoom();
          un(this._proxy, this.project(n, l), this.getZoomScale(l, 1));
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
          return s.animate !== !0 && !this.getSize().contains(h) ? !1 : (jt(function() {
            this._moveStart(!0, s.noMoveStart || !1)._animateZoom(n, l, !0);
          }, this), !0);
        },
        _animateZoom: function(n, l, s, c) {
          this._mapPane && (s && (this._animatingZoom = !0, this._animateToCenter = n, this._animateToZoom = l, St(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", {
            center: n,
            zoom: l,
            noUpdate: c
          }), this._tempFireZoomEvent || (this._tempFireZoomEvent = this._zoom !== this._animateToZoom), this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(A(this._onZoomTransitionEnd, this), 250));
        },
        _onZoomTransitionEnd: function() {
          this._animatingZoom && (this._mapPane && te(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0));
        }
      });
      function Rs(n, l) {
        return new Ot(n, l);
      }
      var en = ce.extend({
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
          return St(l, "leaflet-control"), s.indexOf("bottom") !== -1 ? c.insertBefore(l, c.firstChild) : c.appendChild(l), this._map.on("unload", this.remove, this), this;
        },
        // @method remove: this
        // Removes the control from the map it is currently active on.
        remove: function() {
          return this._map ? (It(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), this._map = null, this) : this;
        },
        _refocusOnMap: function(n) {
          this._map && n && n.screenX > 0 && n.screenY > 0 && this._map.getContainer().focus();
        }
      }), oa = function(n) {
        return new en(n);
      };
      Ot.include({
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
          var n = this._controlCorners = {}, l = "leaflet-", s = this._controlContainer = kt("div", l + "control-container", this._container);
          function c(h, v) {
            var b = l + h + " " + l + v;
            n[h + v] = kt("div", b, s);
          }
          c("top", "left"), c("top", "right"), c("bottom", "left"), c("bottom", "right");
        },
        _clearControlPos: function() {
          for (var n in this._controlCorners)
            It(this._controlCorners[n]);
          It(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
        }
      });
      var ra = en.extend({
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
          return en.prototype.addTo.call(this, n), this._expandIfNotCollapsed();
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
          var l = this._getLayer(Z(n));
          return l && this._layers.splice(this._layers.indexOf(l), 1), this._map ? this._update() : this;
        },
        // @method expand(): this
        // Expand the control container if collapsed.
        expand: function() {
          St(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
          var n = this._map.getSize().y - (this._container.offsetTop + 50);
          return n < this._section.clientHeight ? (St(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = n + "px") : te(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
        },
        // @method collapse(): this
        // Collapse the control container if expanded.
        collapse: function() {
          return te(this._container, "leaflet-control-layers-expanded"), this;
        },
        _initLayout: function() {
          var n = "leaflet-control-layers", l = this._container = kt("div", n), s = this.options.collapsed;
          l.setAttribute("aria-haspopup", !0), la(l), sr(l);
          var c = this._section = kt("section", n + "-list");
          s && (this._map.on("click", this.collapse, this), gt(l, {
            mouseenter: this._expandSafely,
            mouseleave: this.collapse
          }, this));
          var h = this._layersLink = kt("a", n + "-toggle", l);
          h.href = "#", h.title = "Layers", h.setAttribute("role", "button"), gt(h, {
            keydown: function(v) {
              v.keyCode === 13 && this._expandSafely();
            },
            // Certain screen readers intercept the key event and instead send a click event
            click: function(v) {
              we(v), this._expandSafely();
            }
          }, this), s || this.expand(), this._baseLayersList = kt("div", n + "-base", c), this._separator = kt("div", n + "-separator", c), this._overlaysList = kt("div", n + "-overlays", c), l.appendChild(c);
        },
        _getLayer: function(n) {
          for (var l = 0; l < this._layers.length; l++)
            if (this._layers[l] && Z(this._layers[l].layer) === n)
              return this._layers[l];
        },
        _addLayer: function(n, l, s) {
          this._map && n.on("add remove", this._onLayerChange, this), this._layers.push({
            layer: n,
            name: l,
            overlay: s
          }), this.options.sortLayers && this._layers.sort(A(function(c, h) {
            return this.options.sortFunction(c.layer, h.layer, c.name, h.name);
          }, this)), this.options.autoZIndex && n.setZIndex && (this._lastZIndex++, n.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed();
        },
        _update: function() {
          if (!this._container)
            return this;
          Oi(this._baseLayersList), Oi(this._overlaysList), this._layerControlInputs = [];
          var n, l, s, c, h = 0;
          for (s = 0; s < this._layers.length; s++)
            c = this._layers[s], this._addItem(c), l = l || c.overlay, n = n || !c.overlay, h += c.overlay ? 0 : 1;
          return this.options.hideSingleBase && (n = n && h > 1, this._baseLayersList.style.display = n ? "" : "none"), this._separator.style.display = l && n ? "" : "none", this;
        },
        _onLayerChange: function(n) {
          this._handlingClick || this._update();
          var l = this._getLayer(Z(n.target)), s = l.overlay ? n.type === "add" ? "overlayadd" : "overlayremove" : n.type === "add" ? "baselayerchange" : null;
          s && this._map.fire(s, l);
        },
        // IE7 bugs out if you create a radio dynamically, so you have to do it this hacky way (see https://stackoverflow.com/a/119079)
        _createRadioElement: function(n, l) {
          var s = '<input type="radio" class="leaflet-control-layers-selector" name="' + n + '"' + (l ? ' checked="checked"' : "") + "/>", c = document.createElement("div");
          return c.innerHTML = s, c.firstChild;
        },
        _addItem: function(n) {
          var l = document.createElement("label"), s = this._map.hasLayer(n.layer), c;
          n.overlay ? (c = document.createElement("input"), c.type = "checkbox", c.className = "leaflet-control-layers-selector", c.defaultChecked = s) : c = this._createRadioElement("leaflet-base-layers_" + Z(this), s), this._layerControlInputs.push(c), c.layerId = Z(n.layer), gt(c, "click", this._onInputClick, this);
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
          this._preventClick = !0, gt(n, "click", we), this.expand();
          var l = this;
          setTimeout(function() {
            Kt(n, "click", we), l._preventClick = !1;
          });
        }
      }), Kn = function(n, l, s) {
        return new ra(n, l, s);
      }, sl = en.extend({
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
          var l = "leaflet-control-zoom", s = kt("div", l + " leaflet-bar"), c = this.options;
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
          var v = kt("a", s, c);
          return v.innerHTML = n, v.href = "#", v.title = l, v.setAttribute("role", "button"), v.setAttribute("aria-label", l), la(v), gt(v, "click", In), gt(v, "click", h, this), gt(v, "click", this._refocusOnMap, this), v;
        },
        _updateDisabled: function() {
          var n = this._map, l = "leaflet-disabled";
          te(this._zoomInButton, l), te(this._zoomOutButton, l), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), (this._disabled || n._zoom === n.getMinZoom()) && (St(this._zoomOutButton, l), this._zoomOutButton.setAttribute("aria-disabled", "true")), (this._disabled || n._zoom === n.getMaxZoom()) && (St(this._zoomInButton, l), this._zoomInButton.setAttribute("aria-disabled", "true"));
        }
      });
      Ot.mergeOptions({
        zoomControl: !0
      }), Ot.addInitHook(function() {
        this.options.zoomControl && (this.zoomControl = new sl(), this.addControl(this.zoomControl));
      });
      var ul = function(n) {
        return new sl(n);
      }, Jn = en.extend({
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
          var l = "leaflet-control-scale", s = kt("div", l), c = this.options;
          return this._addScales(c, l + "-line", s), n.on(c.updateWhenIdle ? "moveend" : "move", this._update, this), n.whenReady(this._update, this), s;
        },
        onRemove: function(n) {
          n.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
        },
        _addScales: function(n, l, s) {
          n.metric && (this._mScale = kt("div", l, s)), n.imperial && (this._iScale = kt("div", l, s));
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
      }), cr = function(n) {
        return new Jn(n);
      }, Wl = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>', $l = en.extend({
        // @section
        // @aka Control.Attribution options
        options: {
          position: "bottomright",
          // @option prefix: String|false = 'Leaflet'
          // The HTML text shown before the attributions. Pass `false` to disable.
          prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + (ct.inlineSvg ? Wl + " " : "") + "Leaflet</a>"
        },
        initialize: function(n) {
          V(this, n), this._attributions = {};
        },
        onAdd: function(n) {
          n.attributionControl = this, this._container = kt("div", "leaflet-control-attribution"), la(this._container);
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
      Ot.mergeOptions({
        attributionControl: !0
      }), Ot.addInitHook(function() {
        this.options.attributionControl && new $l().addTo(this);
      });
      var to = function(n) {
        return new $l(n);
      };
      en.Layers = ra, en.Zoom = sl, en.Scale = Jn, en.Attribution = $l, oa.layers = Kn, oa.zoom = ul, oa.scale = cr, oa.attribution = to;
      var nn = ce.extend({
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
      nn.addTo = function(n, l) {
        return n.addHandler(l, this), this;
      };
      var Bs = { Events: F }, De = ct.touch ? "touchstart mousedown" : "mousedown", ke = mt.extend({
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
          this._enabled || (gt(this._dragStartTarget, De, this._onDown, this), this._enabled = !0);
        },
        // @method disable()
        // Disables the dragging ability
        disable: function() {
          this._enabled && (ke._dragging === this && this.finishDrag(!0), Kt(this._dragStartTarget, De, this._onDown, this), this._enabled = !1, this._moved = !1);
        },
        _onDown: function(n) {
          if (this._enabled && (this._moved = !1, !ri(this._element, "leaflet-zoom-anim"))) {
            if (n.touches && n.touches.length !== 1) {
              ke._dragging === this && this.finishDrag();
              return;
            }
            if (!(ke._dragging || n.shiftKey || n.which !== 1 && n.button !== 1 && !n.touches) && (ke._dragging = this, this._preventOutline && Gl(this._element), ia(), ea(), !this._moving)) {
              this.fire("down");
              var l = n.touches ? n.touches[0] : n, s = Xl(this._element);
              this._startPoint = new I(l.clientX, l.clientY), this._startPos = si(this._element), this._parentScale = Ql(s);
              var c = n.type === "mousedown";
              gt(document, c ? "mousemove" : "touchmove", this._onMove, this), gt(document, c ? "mouseup" : "touchend touchcancel", this._onUp, this);
            }
          }
        },
        _onMove: function(n) {
          if (this._enabled) {
            if (n.touches && n.touches.length > 1) {
              this._moved = !0;
              return;
            }
            var l = n.touches && n.touches.length === 1 ? n.touches[0] : n, s = new I(l.clientX, l.clientY)._subtract(this._startPoint);
            !s.x && !s.y || Math.abs(s.x) + Math.abs(s.y) < this.options.clickTolerance || (s.x /= this._parentScale.x, s.y /= this._parentScale.y, we(n), this._moved || (this.fire("dragstart"), this._moved = !0, St(document.body, "leaflet-dragging"), this._lastTarget = n.target || n.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), St(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(s), this._moving = !0, this._lastEvent = n, this._updatePosition());
          }
        },
        _updatePosition: function() {
          var n = { originalEvent: this._lastEvent };
          this.fire("predrag", n), ve(this._element, this._newPos), this.fire("drag", n);
        },
        _onUp: function() {
          this._enabled && this.finishDrag();
        },
        finishDrag: function(n) {
          te(document.body, "leaflet-dragging"), this._lastTarget && (te(this._lastTarget, "leaflet-drag-target"), this._lastTarget = null), Kt(document, "mousemove touchmove", this._onMove, this), Kt(document, "mouseup touchend touchcancel", this._onUp, this), aa(), ol();
          var l = this._moved && this._moving;
          this._moving = !1, ke._dragging = !1, l && this.fire("dragend", {
            noInertia: n,
            distance: this._newPos.distanceTo(this._startPos)
          });
        }
      });
      function cl(n, l, s) {
        var c, h = [1, 4, 2, 8], v, b, N, U, Q, lt, vt, Tt;
        for (v = 0, lt = n.length; v < lt; v++)
          n[v]._code = Ci(n[v], l);
        for (N = 0; N < 4; N++) {
          for (vt = h[N], c = [], v = 0, lt = n.length, b = lt - 1; v < lt; b = v++)
            U = n[v], Q = n[b], U._code & vt ? Q._code & vt || (Tt = ao(Q, U, vt, l, s), Tt._code = Ci(Tt, l), c.push(Tt)) : (Q._code & vt && (Tt = ao(Q, U, vt, l, s), Tt._code = Ci(Tt, l), c.push(Tt)), c.push(U));
          n = c;
        }
        return n;
      }
      function sa(n, l) {
        var s, c, h, v, b, N, U, Q, lt;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        dn(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var vt = H([0, 0]), Tt = S(n), Re = Tt.getNorthWest().distanceTo(Tt.getSouthWest()) * Tt.getNorthEast().distanceTo(Tt.getNorthWest());
        Re < 1700 && (vt = fr(n));
        var fe = n.length, Ce = [];
        for (s = 0; s < fe; s++) {
          var Ke = H(n[s]);
          Ce.push(l.project(H([Ke.lat - vt.lat, Ke.lng - vt.lng])));
        }
        for (N = U = Q = 0, s = 0, c = fe - 1; s < fe; c = s++)
          h = Ce[s], v = Ce[c], b = h.y * v.x - v.y * h.x, U += (h.x + v.x) * b, Q += (h.y + v.y) * b, N += b * 3;
        N === 0 ? lt = Ce[0] : lt = [U / N, Q / N];
        var xe = l.unproject(it(lt));
        return H([xe.lat + vt.lat, xe.lng + vt.lng]);
      }
      function fr(n) {
        for (var l = 0, s = 0, c = 0, h = 0; h < n.length; h++) {
          var v = H(n[h]);
          l += v.lat, s += v.lng, c++;
        }
        return H([l / c, s / c]);
      }
      var hr = {
        __proto__: null,
        clipPolygon: cl,
        polygonCenter: sa,
        centroid: fr
      };
      function eo(n, l) {
        if (!l || !n.length)
          return n.slice();
        var s = l * l;
        return n = Ec(n, s), n = js(n, s), n;
      }
      function ua(n, l, s) {
        return Math.sqrt(fl(n, l, s, !0));
      }
      function no(n, l, s) {
        return fl(n, l, s);
      }
      function js(n, l) {
        var s = n.length, c = typeof Uint8Array < "u" ? Uint8Array : Array, h = new c(s);
        h[0] = h[s - 1] = 1, dr(n, h, l, 0, s - 1);
        var v, b = [];
        for (v = 0; v < s; v++)
          h[v] && b.push(n[v]);
        return b;
      }
      function dr(n, l, s, c, h) {
        var v = 0, b, N, U;
        for (N = c + 1; N <= h - 1; N++)
          U = fl(n[N], n[c], n[h], !0), U > v && (b = N, v = U);
        v > s && (l[b] = 1, dr(n, l, s, c, b), dr(n, l, s, b, h));
      }
      function Ec(n, l) {
        for (var s = [n[0]], c = 1, h = 0, v = n.length; c < v; c++)
          Ac(n[c], n[h]) > l && (s.push(n[c]), h = c);
        return h < v - 1 && s.push(n[v - 1]), s;
      }
      var Us;
      function io(n, l, s, c, h) {
        var v = c ? Us : Ci(n, s), b = Ci(l, s), N, U, Q;
        for (Us = b; ; ) {
          if (!(v | b))
            return [n, l];
          if (v & b)
            return !1;
          N = v || b, U = ao(n, l, N, s, h), Q = Ci(U, s), N === v ? (n = U, v = Q) : (l = U, b = Q);
        }
      }
      function ao(n, l, s, c, h) {
        var v = l.x - n.x, b = l.y - n.y, N = c.min, U = c.max, Q, lt;
        return s & 8 ? (Q = n.x + v * (U.y - n.y) / b, lt = U.y) : s & 4 ? (Q = n.x + v * (N.y - n.y) / b, lt = N.y) : s & 2 ? (Q = U.x, lt = n.y + b * (U.x - n.x) / v) : s & 1 && (Q = N.x, lt = n.y + b * (N.x - n.x) / v), new I(Q, lt, h);
      }
      function Ci(n, l) {
        var s = 0;
        return n.x < l.min.x ? s |= 1 : n.x > l.max.x && (s |= 2), n.y < l.min.y ? s |= 4 : n.y > l.max.y && (s |= 8), s;
      }
      function Ac(n, l) {
        var s = l.x - n.x, c = l.y - n.y;
        return s * s + c * c;
      }
      function fl(n, l, s, c) {
        var h = l.x, v = l.y, b = s.x - h, N = s.y - v, U = b * b + N * N, Q;
        return U > 0 && (Q = ((n.x - h) * b + (n.y - v) * N) / U, Q > 1 ? (h = s.x, v = s.y) : Q > 0 && (h += b * Q, v += N * Q)), b = n.x - h, N = n.y - v, c ? b * b + N * N : new I(h, v);
      }
      function dn(n) {
        return !st(n[0]) || typeof n[0][0] != "object" && typeof n[0][0] < "u";
      }
      function mr(n) {
        return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), dn(n);
      }
      function Zs(n, l) {
        var s, c, h, v, b, N, U, Q;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        dn(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var lt = H([0, 0]), vt = S(n), Tt = vt.getNorthWest().distanceTo(vt.getSouthWest()) * vt.getNorthEast().distanceTo(vt.getNorthWest());
        Tt < 1700 && (lt = fr(n));
        var Re = n.length, fe = [];
        for (s = 0; s < Re; s++) {
          var Ce = H(n[s]);
          fe.push(l.project(H([Ce.lat - lt.lat, Ce.lng - lt.lng])));
        }
        for (s = 0, c = 0; s < Re - 1; s++)
          c += fe[s].distanceTo(fe[s + 1]) / 2;
        if (c === 0)
          Q = fe[0];
        else
          for (s = 0, v = 0; s < Re - 1; s++)
            if (b = fe[s], N = fe[s + 1], h = b.distanceTo(N), v += h, v > c) {
              U = (v - c) / h, Q = [
                N.x - U * (N.x - b.x),
                N.y - U * (N.y - b.y)
              ];
              break;
            }
        var Ke = l.unproject(it(Q));
        return H([Ke.lat + lt.lat, Ke.lng + lt.lng]);
      }
      var Oc = {
        __proto__: null,
        simplify: eo,
        pointToSegmentDistance: ua,
        closestPointOnSegment: no,
        clipSegment: io,
        _getEdgeIntersection: ao,
        _getBitCode: Ci,
        _sqClosestPointOnSegment: fl,
        isFlat: dn,
        _flat: mr,
        polylineCenter: Zs
      }, pr = {
        project: function(n) {
          return new I(n.lng, n.lat);
        },
        unproject: function(n) {
          return new z(n.y, n.x);
        },
        bounds: new Ct([-180, -90], [180, 90])
      }, gr = {
        R: 6378137,
        R_MINOR: 6356752314245179e-9,
        bounds: new Ct([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]),
        project: function(n) {
          var l = Math.PI / 180, s = this.R, c = n.lat * l, h = this.R_MINOR / s, v = Math.sqrt(1 - h * h), b = v * Math.sin(c), N = Math.tan(Math.PI / 4 - c / 2) / Math.pow((1 - b) / (1 + b), v / 2);
          return c = -s * Math.log(Math.max(N, 1e-10)), new I(n.lng * l * s, c);
        },
        unproject: function(n) {
          for (var l = 180 / Math.PI, s = this.R, c = this.R_MINOR / s, h = Math.sqrt(1 - c * c), v = Math.exp(-n.y / s), b = Math.PI / 2 - 2 * Math.atan(v), N = 0, U = 0.1, Q; N < 15 && Math.abs(U) > 1e-7; N++)
            Q = h * Math.sin(b), Q = Math.pow((1 - Q) / (1 + Q), h / 2), U = Math.PI / 2 - 2 * Math.atan(v * Q) - b, b += U;
          return new z(b * l, n.x * l / s);
        }
      }, vr = {
        __proto__: null,
        LonLat: pr,
        Mercator: gr,
        SphericalMercator: Dt
      }, Mc = _({}, bt, {
        code: "EPSG:3395",
        projection: gr,
        transformation: (function() {
          var n = 0.5 / (Math.PI * gr.R);
          return _t(n, 0.5, -n, 0.5);
        })()
      }), Hs = _({}, bt, {
        code: "EPSG:4326",
        projection: pr,
        transformation: _t(1 / 180, 1, -1 / 180, 0.5)
      }), Cc = _({}, W, {
        projection: pr,
        transformation: _t(1, 0, -1, 0),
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
      W.Earth = bt, W.EPSG3395 = Mc, W.EPSG3857 = bn, W.EPSG900913 = Ko, W.EPSG4326 = Hs, W.Simple = Cc;
      var mn = mt.extend({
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
          return this._map._targets[Z(n)] = this, this;
        },
        removeInteractiveTarget: function(n) {
          return delete this._map._targets[Z(n)], this;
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
      Ot.include({
        // @method addLayer(layer: Layer): this
        // Adds the given layer to the map
        addLayer: function(n) {
          if (!n._layerAdd)
            throw new Error("The provided object is not a Layer.");
          var l = Z(n);
          return this._layers[l] ? this : (this._layers[l] = n, n._mapToAdd = this, n.beforeAdd && n.beforeAdd(this), this.whenReady(n._layerAdd, n), this);
        },
        // @method removeLayer(layer: Layer): this
        // Removes the given layer from the map.
        removeLayer: function(n) {
          var l = Z(n);
          return this._layers[l] ? (this._loaded && n.onRemove(this), delete this._layers[l], this._loaded && (this.fire("layerremove", { layer: n }), n.fire("remove")), n._map = n._mapToAdd = null, this) : this;
        },
        // @method hasLayer(layer: Layer): Boolean
        // Returns `true` if the given layer is currently added to the map
        hasLayer: function(n) {
          return Z(n) in this._layers;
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
          (!isNaN(n.options.maxZoom) || !isNaN(n.options.minZoom)) && (this._zoomBoundLayers[Z(n)] = n, this._updateZoomLevels());
        },
        _removeZoomLimit: function(n) {
          var l = Z(n);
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
      var ca = mn.extend({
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
          return Z(n);
        }
      }), Nc = function(n, l) {
        return new ca(n, l);
      }, Fn = ca.extend({
        addLayer: function(n) {
          return this.hasLayer(n) ? this : (n.addEventParent(this), ca.prototype.addLayer.call(this, n), this.fire("layeradd", { layer: n }));
        },
        removeLayer: function(n) {
          return this.hasLayer(n) ? (n in this._layers && (n = this._layers[n]), n.removeEventParent(this), ca.prototype.removeLayer.call(this, n), this.fire("layerremove", { layer: n })) : this;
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
          var n = new se();
          for (var l in this._layers) {
            var s = this._layers[l];
            n.extend(s.getBounds ? s.getBounds() : s.getLatLng());
          }
          return n;
        }
      }), Lc = function(n, l) {
        return new Fn(n, l);
      }, fa = ce.extend({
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
          var h = it(c), v = it(l === "shadow" && s.shadowAnchor || s.iconAnchor || h && h.divideBy(2, !0));
          n.className = "leaflet-marker-" + l + " " + (s.className || ""), v && (n.style.marginLeft = -v.x + "px", n.style.marginTop = -v.y + "px"), h && (n.style.width = h.x + "px", n.style.height = h.y + "px");
        },
        _createImg: function(n, l) {
          return l = l || document.createElement("img"), l.src = n, l;
        },
        _getIconUrl: function(n) {
          return ct.retina && this.options[n + "RetinaUrl"] || this.options[n + "Url"];
        }
      });
      function Dc(n) {
        return new fa(n);
      }
      var hl = fa.extend({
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
          return typeof hl.imagePath != "string" && (hl.imagePath = this._detectIconPath()), (this.options.imagePath || hl.imagePath) + fa.prototype._getIconUrl.call(this, n);
        },
        _stripUrl: function(n) {
          var l = function(s, c, h) {
            var v = c.exec(s);
            return v && v[h];
          };
          return n = l(n, /^url\((['"])?(.+)\1\)$/, 2), n && l(n, /^(.*)marker-icon\.png$/, 1);
        },
        _detectIconPath: function() {
          var n = kt("div", "leaflet-default-icon-path", document.body), l = al(n, "background-image") || al(n, "backgroundImage");
          if (document.body.removeChild(n), l = this._stripUrl(l), l)
            return l;
          var s = document.querySelector('link[href$="leaflet.css"]');
          return s ? s.href.substring(0, s.href.length - 11 - 1) : "";
        }
      }), ks = nn.extend({
        initialize: function(n) {
          this._marker = n;
        },
        addHooks: function() {
          var n = this._marker._icon;
          this._draggable || (this._draggable = new ke(n, n, !0)), this._draggable.on({
            dragstart: this._onDragStart,
            predrag: this._onPreDrag,
            drag: this._onDrag,
            dragend: this._onDragEnd
          }, this).enable(), St(n, "leaflet-marker-draggable");
        },
        removeHooks: function() {
          this._draggable.off({
            dragstart: this._onDragStart,
            predrag: this._onPreDrag,
            drag: this._onDrag,
            dragend: this._onDragEnd
          }, this).disable(), this._marker._icon && te(this._marker._icon, "leaflet-marker-draggable");
        },
        moved: function() {
          return this._draggable && this._draggable._moved;
        },
        _adjustPan: function(n) {
          var l = this._marker, s = l._map, c = this._marker.options.autoPanSpeed, h = this._marker.options.autoPanPadding, v = si(l._icon), b = s.getPixelBounds(), N = s.getPixelOrigin(), U = ne(
            b.min._subtract(N).add(h),
            b.max._subtract(N).subtract(h)
          );
          if (!U.contains(v)) {
            var Q = it(
              (Math.max(U.max.x, v.x) - U.max.x) / (b.max.x - U.max.x) - (Math.min(U.min.x, v.x) - U.min.x) / (b.min.x - U.min.x),
              (Math.max(U.max.y, v.y) - U.max.y) / (b.max.y - U.max.y) - (Math.min(U.min.y, v.y) - U.min.y) / (b.min.y - U.min.y)
            ).multiplyBy(c);
            s.panBy(Q, { animate: !1 }), this._draggable._newPos._add(Q), this._draggable._startPos._add(Q), ve(l._icon, this._draggable._newPos), this._onDrag(n), this._panRequest = jt(this._adjustPan.bind(this, n));
          }
        },
        _onDragStart: function() {
          this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
        },
        _onPreDrag: function(n) {
          this._marker.options.autoPan && (At(this._panRequest), this._panRequest = jt(this._adjustPan.bind(this, n)));
        },
        _onDrag: function(n) {
          var l = this._marker, s = l._shadow, c = si(l._icon), h = l._map.layerPointToLatLng(c);
          s && ve(s, c), l._latlng = h, n.latlng = h, n.oldLatLng = this._oldLatLng, l.fire("move", n).fire("drag", n);
        },
        _onDragEnd: function(n) {
          At(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", n);
        }
      }), lo = mn.extend({
        // @section
        // @aka Marker options
        options: {
          // @option icon: Icon = *
          // Icon instance to use for rendering the marker.
          // See [Icon documentation](#L.Icon) for details on how to customize the marker icon.
          // If not specified, a common instance of `L.Icon.Default` is used.
          icon: new hl(),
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
          V(this, l), this._latlng = H(n);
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
          return this._latlng = H(n), this.update(), this.fire("move", { oldLatLng: l, latlng: this._latlng });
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
          s !== this._icon && (this._icon && this._removeIcon(), c = !0, n.title && (s.title = n.title), s.tagName === "IMG" && (s.alt = n.alt || "")), St(s, l), n.keyboard && (s.tabIndex = "0", s.setAttribute("role", "button")), this._icon = s, n.riseOnHover && this.on({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && gt(s, "focus", this._panOnFocus, this);
          var h = n.icon.createShadow(this._shadow), v = !1;
          h !== this._shadow && (this._removeShadow(), v = !0), h && (St(h, l), h.alt = ""), this._shadow = h, n.opacity < 1 && this._updateOpacity(), c && this.getPane().appendChild(this._icon), this._initInteraction(), h && v && this.getPane(n.shadowPane).appendChild(this._shadow);
        },
        _removeIcon: function() {
          this.options.riseOnHover && this.off({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && Kt(this._icon, "focus", this._panOnFocus, this), It(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null;
        },
        _removeShadow: function() {
          this._shadow && It(this._shadow), this._shadow = null;
        },
        _setPos: function(n) {
          this._icon && ve(this._icon, n), this._shadow && ve(this._shadow, n), this._zIndex = n.y + this.options.zIndexOffset, this._resetZIndex();
        },
        _updateZIndex: function(n) {
          this._icon && (this._icon.style.zIndex = this._zIndex + n);
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center).round();
          this._setPos(l);
        },
        _initInteraction: function() {
          if (this.options.interactive && (St(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), ks)) {
            var n = this.options.draggable;
            this.dragging && (n = this.dragging.enabled(), this.dragging.disable()), this.dragging = new ks(this), n && this.dragging.enable();
          }
        },
        // @method setOpacity(opacity: Number): this
        // Changes the opacity of the marker.
        setOpacity: function(n) {
          return this.options.opacity = n, this._map && this._updateOpacity(), this;
        },
        _updateOpacity: function() {
          var n = this.options.opacity;
          this._icon && tn(this._icon, n), this._shadow && tn(this._shadow, n);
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
            var l = this.options.icon.options, s = l.iconSize ? it(l.iconSize) : it(0, 0), c = l.iconAnchor ? it(l.iconAnchor) : it(0, 0);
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
      function Rc(n, l) {
        return new lo(n, l);
      }
      var ci = mn.extend({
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
      }), ha = ci.extend({
        // @section
        // @aka CircleMarker options
        options: {
          fill: !0,
          // @option radius: Number = 10
          // Radius of the circle marker, in pixels
          radius: 10
        },
        initialize: function(n, l) {
          V(this, l), this._latlng = H(n), this._radius = this.options.radius;
        },
        // @method setLatLng(latLng: LatLng): this
        // Sets the position of a circle marker to a new location.
        setLatLng: function(n) {
          var l = this._latlng;
          return this._latlng = H(n), this.redraw(), this.fire("move", { oldLatLng: l, latlng: this._latlng });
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
          return ci.prototype.setStyle.call(this, n), this.setRadius(l), this;
        },
        _project: function() {
          this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds();
        },
        _updateBounds: function() {
          var n = this._radius, l = this._radiusY || n, s = this._clickTolerance(), c = [n + s, l + s];
          this._pxBounds = new Ct(this._point.subtract(c), this._point.add(c));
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
      function dl(n, l) {
        return new ha(n, l);
      }
      var _r = ha.extend({
        initialize: function(n, l, s) {
          if (typeof l == "number" && (l = _({}, s, { radius: l })), V(this, l), this._latlng = H(n), isNaN(this.options.radius))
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
          return new se(
            this._map.layerPointToLatLng(this._point.subtract(n)),
            this._map.layerPointToLatLng(this._point.add(n))
          );
        },
        setStyle: ci.prototype.setStyle,
        _project: function() {
          var n = this._latlng.lng, l = this._latlng.lat, s = this._map, c = s.options.crs;
          if (c.distance === bt.distance) {
            var h = Math.PI / 180, v = this._mRadius / bt.R / h, b = s.project([l + v, n]), N = s.project([l - v, n]), U = b.add(N).divideBy(2), Q = s.unproject(U).lat, lt = Math.acos((Math.cos(v * h) - Math.sin(l * h) * Math.sin(Q * h)) / (Math.cos(l * h) * Math.cos(Q * h))) / h;
            (isNaN(lt) || lt === 0) && (lt = v / Math.cos(Math.PI / 180 * l)), this._point = U.subtract(s.getPixelOrigin()), this._radius = isNaN(lt) ? 0 : U.x - s.project([Q, n - lt]).x, this._radiusY = U.y - b.y;
          } else {
            var vt = c.unproject(c.project(this._latlng).subtract([this._mRadius, 0]));
            this._point = s.latLngToLayerPoint(this._latlng), this._radius = this._point.x - s.latLngToLayerPoint(vt).x;
          }
          this._updateBounds();
        }
      });
      function Ps(n, l, s) {
        return new _r(n, l, s);
      }
      var Bn = ci.extend({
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
          for (var l = 1 / 0, s = null, c = fl, h, v, b = 0, N = this._parts.length; b < N; b++)
            for (var U = this._parts[b], Q = 1, lt = U.length; Q < lt; Q++) {
              h = U[Q - 1], v = U[Q];
              var vt = c(n, h, v, !0);
              vt < l && (l = vt, s = c(n, h, v));
            }
          return s && (s.distance = Math.sqrt(l)), s;
        },
        // @method getCenter(): LatLng
        // Returns the center ([centroid](https://en.wikipedia.org/wiki/Centroid)) of the polyline.
        getCenter: function() {
          if (!this._map)
            throw new Error("Must add layer to map before using getCenter()");
          return Zs(this._defaultShape(), this._map.options.crs);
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
          return l = l || this._defaultShape(), n = H(n), l.push(n), this._bounds.extend(n), this.redraw();
        },
        _setLatLngs: function(n) {
          this._bounds = new se(), this._latlngs = this._convertLatLngs(n);
        },
        _defaultShape: function() {
          return dn(this._latlngs) ? this._latlngs : this._latlngs[0];
        },
        // recursively convert latlngs input into actual LatLng instances; calculate bounds along the way
        _convertLatLngs: function(n) {
          for (var l = [], s = dn(n), c = 0, h = n.length; c < h; c++)
            s ? (l[c] = H(n[c]), this._bounds.extend(l[c])) : l[c] = this._convertLatLngs(n[c]);
          return l;
        },
        _project: function() {
          var n = new Ct();
          this._rings = [], this._projectLatlngs(this._latlngs, this._rings, n), this._bounds.isValid() && n.isValid() && (this._rawPxBounds = n, this._updateBounds());
        },
        _updateBounds: function() {
          var n = this._clickTolerance(), l = new I(n, n);
          this._rawPxBounds && (this._pxBounds = new Ct([
            this._rawPxBounds.min.subtract(l),
            this._rawPxBounds.max.add(l)
          ]));
        },
        // recursively turns latlngs into a set of rings with projected coordinates
        _projectLatlngs: function(n, l, s) {
          var c = n[0] instanceof z, h = n.length, v, b;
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
            var l = this._parts, s, c, h, v, b, N, U;
            for (s = 0, h = 0, v = this._rings.length; s < v; s++)
              for (U = this._rings[s], c = 0, b = U.length; c < b - 1; c++)
                N = io(U[c], U[c + 1], n, c, !0), N && (l[h] = l[h] || [], l[h].push(N[0]), (N[1] !== U[c + 1] || c === b - 2) && (l[h].push(N[1]), h++));
          }
        },
        // simplify each clipped part of the polyline for performance
        _simplifyPoints: function() {
          for (var n = this._parts, l = this.options.smoothFactor, s = 0, c = n.length; s < c; s++)
            n[s] = eo(n[s], l);
        },
        _update: function() {
          this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath());
        },
        _updatePath: function() {
          this._renderer._updatePoly(this);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n, l) {
          var s, c, h, v, b, N, U = this._clickTolerance();
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (s = 0, v = this._parts.length; s < v; s++)
            for (N = this._parts[s], c = 0, b = N.length, h = b - 1; c < b; h = c++)
              if (!(!l && c === 0) && ua(n, N[h], N[c]) <= U)
                return !0;
          return !1;
        }
      });
      function qs(n, l) {
        return new Bn(n, l);
      }
      Bn._flat = mr;
      var Ni = Bn.extend({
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
          return sa(this._defaultShape(), this._map.options.crs);
        },
        _convertLatLngs: function(n) {
          var l = Bn.prototype._convertLatLngs.call(this, n), s = l.length;
          return s >= 2 && l[0] instanceof z && l[0].equals(l[s - 1]) && l.pop(), l;
        },
        _setLatLngs: function(n) {
          Bn.prototype._setLatLngs.call(this, n), dn(this._latlngs) && (this._latlngs = [this._latlngs]);
        },
        _defaultShape: function() {
          return dn(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0];
        },
        _clipPoints: function() {
          var n = this._renderer._bounds, l = this.options.weight, s = new I(l, l);
          if (n = new Ct(n.min.subtract(s), n.max.add(s)), this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(n))) {
            if (this.options.noClip) {
              this._parts = this._rings;
              return;
            }
            for (var c = 0, h = this._rings.length, v; c < h; c++)
              v = cl(this._rings[c], n, !0), v.length && this._parts.push(v);
          }
        },
        _updatePath: function() {
          this._renderer._updatePoly(this, !0);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n) {
          var l = !1, s, c, h, v, b, N, U, Q;
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (v = 0, U = this._parts.length; v < U; v++)
            for (s = this._parts[v], b = 0, Q = s.length, N = Q - 1; b < Q; N = b++)
              c = s[b], h = s[N], c.y > n.y != h.y > n.y && n.x < (h.x - c.x) * (n.y - c.y) / (h.y - c.y) + c.x && (l = !l);
          return l || Bn.prototype._containsPoint.call(this, n, !0);
        }
      });
      function Ys(n, l) {
        return new Ni(n, l);
      }
      var Qe = Fn.extend({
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
          var b = oo(n, v);
          return b ? (b.feature = so(n), b.defaultOptions = b.options, this.resetStyle(b), v.onEachFeature && v.onEachFeature(n, b), this.addLayer(b)) : this;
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
      function oo(n, l) {
        var s = n.type === "Feature" ? n.geometry : n, c = s ? s.coordinates : null, h = [], v = l && l.pointToLayer, b = l && l.coordsToLatLng || yr, N, U, Q, lt;
        if (!c && !s)
          return null;
        switch (s.type) {
          case "Point":
            return N = b(c), Gs(v, n, N, l);
          case "MultiPoint":
            for (Q = 0, lt = c.length; Q < lt; Q++)
              N = b(c[Q]), h.push(Gs(v, n, N, l));
            return new Fn(h);
          case "LineString":
          case "MultiLineString":
            return U = ml(c, s.type === "LineString" ? 0 : 1, b), new Bn(U, l);
          case "Polygon":
          case "MultiPolygon":
            return U = ml(c, s.type === "Polygon" ? 1 : 2, b), new Ni(U, l);
          case "GeometryCollection":
            for (Q = 0, lt = s.geometries.length; Q < lt; Q++) {
              var vt = oo({
                geometry: s.geometries[Q],
                type: "Feature",
                properties: n.properties
              }, l);
              vt && h.push(vt);
            }
            return new Fn(h);
          case "FeatureCollection":
            for (Q = 0, lt = s.features.length; Q < lt; Q++) {
              var Tt = oo(s.features[Q], l);
              Tt && h.push(Tt);
            }
            return new Fn(h);
          default:
            throw new Error("Invalid GeoJSON object.");
        }
      }
      function Gs(n, l, s, c) {
        return n ? n(l, s) : new lo(s, c && c.markersInheritOptions && c);
      }
      function yr(n) {
        return new z(n[1], n[0], n[2]);
      }
      function ml(n, l, s) {
        for (var c = [], h = 0, v = n.length, b; h < v; h++)
          b = l ? ml(n[h], l - 1, s) : (s || yr)(n[h]), c.push(b);
        return c;
      }
      function ro(n, l) {
        return n = H(n), n.alt !== void 0 ? [q(n.lng, l), q(n.lat, l), q(n.alt, l)] : [q(n.lng, l), q(n.lat, l)];
      }
      function fi(n, l, s, c) {
        for (var h = [], v = 0, b = n.length; v < b; v++)
          h.push(l ? fi(n[v], dn(n[v]) ? 0 : l - 1, s, c) : ro(n[v], c));
        return !l && s && h.length > 0 && h.push(h[0].slice()), h;
      }
      function jn(n, l) {
        return n.feature ? _({}, n.feature, { geometry: l }) : so(l);
      }
      function so(n) {
        return n.type === "Feature" || n.type === "FeatureCollection" ? n : {
          type: "Feature",
          properties: {},
          geometry: n
        };
      }
      var da = {
        toGeoJSON: function(n) {
          return jn(this, {
            type: "Point",
            coordinates: ro(this.getLatLng(), n)
          });
        }
      };
      lo.include(da), _r.include(da), ha.include(da), Bn.include({
        toGeoJSON: function(n) {
          var l = !dn(this._latlngs), s = fi(this._latlngs, l ? 1 : 0, !1, n);
          return jn(this, {
            type: (l ? "Multi" : "") + "LineString",
            coordinates: s
          });
        }
      }), Ni.include({
        toGeoJSON: function(n) {
          var l = !dn(this._latlngs), s = l && !dn(this._latlngs[0]), c = fi(this._latlngs, s ? 2 : l ? 1 : 0, !0, n);
          return l || (c = [c]), jn(this, {
            type: (s ? "Multi" : "") + "Polygon",
            coordinates: c
          });
        }
      }), ca.include({
        toMultiPoint: function(n) {
          var l = [];
          return this.eachLayer(function(s) {
            l.push(s.toGeoJSON(n).geometry.coordinates);
          }), jn(this, {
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
                var b = so(v);
                b.type === "FeatureCollection" ? c.push.apply(c, b.features) : c.push(b);
              }
            }
          }), s ? jn(this, {
            geometries: c,
            type: "GeometryCollection"
          }) : {
            type: "FeatureCollection",
            features: c
          };
        }
      });
      function br(n, l) {
        return new Qe(n, l);
      }
      var Vs = br, ma = mn.extend({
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
          this._url = n, this._bounds = S(l), V(this, s);
        },
        onAdd: function() {
          this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (St(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset();
        },
        onRemove: function() {
          It(this._image), this.options.interactive && this.removeInteractiveTarget(this._image);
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
          return this._map && Qn(this._image), this;
        },
        // @method bringToBack(): this
        // Brings the layer to the bottom of all overlays.
        bringToBack: function() {
          return this._map && sn(this._image), this;
        },
        // @method setUrl(url: String): this
        // Changes the URL of the image.
        setUrl: function(n) {
          return this._url = n, this._image && (this._image.src = n), this;
        },
        // @method setBounds(bounds: LatLngBounds): this
        // Update the bounds that this ImageOverlay covers
        setBounds: function(n) {
          return this._bounds = S(n), this._map && this._reset(), this;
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
          var n = this._url.tagName === "IMG", l = this._image = n ? this._url : kt("img");
          if (St(l, "leaflet-image-layer"), this._zoomAnimated && St(l, "leaflet-zoom-animated"), this.options.className && St(l, this.options.className), l.onselectstart = T, l.onmousemove = T, l.onload = A(this.fire, this, "load"), l.onerror = A(this._overlayOnError, this, "error"), (this.options.crossOrigin || this.options.crossOrigin === "") && (l.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), n) {
            this._url = l.src;
            return;
          }
          l.src = this._url, l.alt = this.options.alt;
        },
        _animateZoom: function(n) {
          var l = this._map.getZoomScale(n.zoom), s = this._map._latLngBoundsToNewLayerBounds(this._bounds, n.zoom, n.center).min;
          un(this._image, s, l);
        },
        _reset: function() {
          var n = this._image, l = new Ct(
            this._map.latLngToLayerPoint(this._bounds.getNorthWest()),
            this._map.latLngToLayerPoint(this._bounds.getSouthEast())
          ), s = l.getSize();
          ve(n, l.min), n.style.width = s.x + "px", n.style.height = s.y + "px";
        },
        _updateOpacity: function() {
          tn(this._image, this.options.opacity);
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
      }), xr = function(n, l, s) {
        return new ma(n, l, s);
      }, Sr = ma.extend({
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
          var n = this._url.tagName === "VIDEO", l = this._image = n ? this._url : kt("video");
          if (St(l, "leaflet-image-layer"), this._zoomAnimated && St(l, "leaflet-zoom-animated"), this.options.className && St(l, this.options.className), l.onselectstart = T, l.onmousemove = T, l.onloadeddata = A(this.fire, this, "load"), n) {
            for (var s = l.getElementsByTagName("source"), c = [], h = 0; h < s.length; h++)
              c.push(s[h].src);
            this._url = s.length > 0 ? c : [l.src];
            return;
          }
          st(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(l.style, "objectFit") && (l.style.objectFit = "fill"), l.autoplay = !!this.options.autoplay, l.loop = !!this.options.loop, l.muted = !!this.options.muted, l.playsInline = !!this.options.playsInline;
          for (var v = 0; v < this._url.length; v++) {
            var b = kt("source");
            b.src = this._url[v], l.appendChild(b);
          }
        }
        // @method getElement(): HTMLVideoElement
        // Returns the instance of [`HTMLVideoElement`](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement)
        // used by this overlay.
      });
      function Xs(n, l, s) {
        return new Sr(n, l, s);
      }
      var Tr = ma.extend({
        _initImage: function() {
          var n = this._image = this._url;
          St(n, "leaflet-image-layer"), this._zoomAnimated && St(n, "leaflet-zoom-animated"), this.options.className && St(n, this.options.className), n.onselectstart = T, n.onmousemove = T;
        }
        // @method getElement(): SVGElement
        // Returns the instance of [`SVGElement`](https://developer.mozilla.org/docs/Web/API/SVGElement)
        // used by this overlay.
      });
      function Bc(n, l, s) {
        return new Tr(n, l, s);
      }
      var Un = mn.extend({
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
          n && (n instanceof z || st(n)) ? (this._latlng = H(n), V(this, l)) : (V(this, n), this._source = l), this.options.content && (this._content = this.options.content);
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
          this._zoomAnimated = n._zoomAnimated, this._container || this._initLayout(), n._fadeAnimated && tn(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), n._fadeAnimated && tn(this._container, 1), this.bringToFront(), this.options.interactive && (St(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
        },
        onRemove: function(n) {
          n._fadeAnimated ? (tn(this._container, 0), this._removeTimeout = setTimeout(A(It, void 0, this._container), 200)) : It(this._container), this.options.interactive && (te(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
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
          return this._latlng = H(n), this._map && (this._updatePosition(), this._adjustPan()), this;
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
          return this._map && Qn(this._container), this;
        },
        // @method bringToBack: this
        // Brings this overlay to the back of other overlays (in the same map pane).
        bringToBack: function() {
          return this._map && sn(this._container), this;
        },
        // prepare bound overlay to open: update latlng pos / content source (for FeatureGroup)
        _prepareOpen: function(n) {
          var l = this._source;
          if (!l._map)
            return !1;
          if (l instanceof Fn) {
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
            var n = this._map.latLngToLayerPoint(this._latlng), l = it(this.options.offset), s = this._getAnchor();
            this._zoomAnimated ? ve(this._container, n.add(s)) : l = l.add(n).add(s);
            var c = this._containerBottom = -l.y, h = this._containerLeft = -Math.round(this._containerWidth / 2) + l.x;
            this._container.style.bottom = c + "px", this._container.style.left = h + "px";
          }
        },
        _getAnchor: function() {
          return [0, 0];
        }
      });
      Ot.include({
        _initOverlay: function(n, l, s, c) {
          var h = l;
          return h instanceof n || (h = new n(c).setContent(l)), s && h.setLatLng(s), h;
        }
      }), mn.include({
        _initOverlay: function(n, l, s, c) {
          var h = s;
          return h instanceof n ? (V(h, c), h._source = this) : (h = l && !c ? l : new n(c, this), h.setContent(s)), h;
        }
      });
      var uo = Un.extend({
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
          return n = arguments.length ? n : this._source._map, !n.hasLayer(this) && n._popup && n._popup.options.autoClose && n.removeLayer(n._popup), n._popup = this, Un.prototype.openOn.call(this, n);
        },
        onAdd: function(n) {
          Un.prototype.onAdd.call(this, n), n.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, !0), this._source instanceof ci || this._source.on("preclick", hn));
        },
        onRemove: function(n) {
          Un.prototype.onRemove.call(this, n), n.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, !0), this._source instanceof ci || this._source.off("preclick", hn));
        },
        getEvents: function() {
          var n = Un.prototype.getEvents.call(this);
          return (this.options.closeOnClick !== void 0 ? this.options.closeOnClick : this._map.options.closePopupOnClick) && (n.preclick = this.close), this.options.keepInView && (n.moveend = this._adjustPan), n;
        },
        _initLayout: function() {
          var n = "leaflet-popup", l = this._container = kt(
            "div",
            n + " " + (this.options.className || "") + " leaflet-zoom-animated"
          ), s = this._wrapper = kt("div", n + "-content-wrapper", l);
          if (this._contentNode = kt("div", n + "-content", s), la(l), sr(this._contentNode), gt(l, "contextmenu", hn), this._tipContainer = kt("div", n + "-tip-container", l), this._tip = kt("div", n + "-tip", this._tipContainer), this.options.closeButton) {
            var c = this._closeButton = kt("a", n + "-close-button", l);
            c.setAttribute("role", "button"), c.setAttribute("aria-label", "Close popup"), c.href = "#close", c.innerHTML = '<span aria-hidden="true">&#215;</span>', gt(c, "click", function(h) {
              we(h), this.close();
            }, this);
          }
        },
        _updateLayout: function() {
          var n = this._contentNode, l = n.style;
          l.width = "", l.whiteSpace = "nowrap";
          var s = n.offsetWidth;
          s = Math.min(s, this.options.maxWidth), s = Math.max(s, this.options.minWidth), l.width = s + 1 + "px", l.whiteSpace = "", l.height = "";
          var c = n.offsetHeight, h = this.options.maxHeight, v = "leaflet-popup-scrolled";
          h && c > h ? (l.height = h + "px", St(n, v)) : te(n, v), this._containerWidth = this._container.offsetWidth;
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center), s = this._getAnchor();
          ve(this._container, l.add(s));
        },
        _adjustPan: function() {
          if (this.options.autoPan) {
            if (this._map._panAnim && this._map._panAnim.stop(), this._autopanning) {
              this._autopanning = !1;
              return;
            }
            var n = this._map, l = parseInt(al(this._container, "marginBottom"), 10) || 0, s = this._container.offsetHeight + l, c = this._containerWidth, h = new I(this._containerLeft, -s - this._containerBottom);
            h._add(si(this._container));
            var v = n.layerPointToContainerPoint(h), b = it(this.options.autoPanPadding), N = it(this.options.autoPanPaddingTopLeft || b), U = it(this.options.autoPanPaddingBottomRight || b), Q = n.getSize(), lt = 0, vt = 0;
            v.x + c + U.x > Q.x && (lt = v.x + c - Q.x + U.x), v.x - lt - N.x < 0 && (lt = v.x - N.x), v.y + s + U.y > Q.y && (vt = v.y + s - Q.y + U.y), v.y - vt - N.y < 0 && (vt = v.y - N.y), (lt || vt) && (this.options.keepInView && (this._autopanning = !0), n.fire("autopanstart").panBy([lt, vt]));
          }
        },
        _getAnchor: function() {
          return it(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
        }
      }), jc = function(n, l) {
        return new uo(n, l);
      };
      Ot.mergeOptions({
        closePopupOnClick: !0
      }), Ot.include({
        // @method openPopup(popup: Popup): this
        // Opens the specified popup while closing the previously opened (to make sure only one is opened at one time for usability).
        // @alternative
        // @method openPopup(content: String|HTMLElement, latlng: LatLng, options?: Popup options): this
        // Creates a popup with the specified content and options and opens it in the given point on a map.
        openPopup: function(n, l, s) {
          return this._initOverlay(uo, n, l, s).openOn(this), this;
        },
        // @method closePopup(popup?: Popup): this
        // Closes the popup previously opened with [openPopup](#map-openpopup) (or the given one).
        closePopup: function(n) {
          return n = arguments.length ? n : this._popup, n && n.close(), this;
        }
      }), mn.include({
        // @method bindPopup(content: String|HTMLElement|Function|Popup, options?: Popup options): this
        // Binds a popup to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindPopup: function(n, l) {
          return this._popup = this._initOverlay(uo, this._popup, n, l), this._popupHandlersAdded || (this.on({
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
          return this._popup && (this instanceof Fn || (this._popup._source = this), this._popup._prepareOpen(n || this._latlng) && this._popup.openOn(this._map)), this;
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
            In(n);
            var l = n.layer || n.target;
            if (this._popup._source === l && !(l instanceof ci)) {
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
      var co = Un.extend({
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
          Un.prototype.onAdd.call(this, n), this.setOpacity(this.options.opacity), n.fire("tooltipopen", { tooltip: this }), this._source && (this.addEventParent(this._source), this._source.fire("tooltipopen", { tooltip: this }, !0));
        },
        onRemove: function(n) {
          Un.prototype.onRemove.call(this, n), n.fire("tooltipclose", { tooltip: this }), this._source && (this.removeEventParent(this._source), this._source.fire("tooltipclose", { tooltip: this }, !0));
        },
        getEvents: function() {
          var n = Un.prototype.getEvents.call(this);
          return this.options.permanent || (n.preclick = this.close), n;
        },
        _initLayout: function() {
          var n = "leaflet-tooltip", l = n + " " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
          this._contentNode = this._container = kt("div", l), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + Z(this));
        },
        _updateLayout: function() {
        },
        _adjustPan: function() {
        },
        _setPosition: function(n) {
          var l, s, c = this._map, h = this._container, v = c.latLngToContainerPoint(c.getCenter()), b = c.layerPointToContainerPoint(n), N = this.options.direction, U = h.offsetWidth, Q = h.offsetHeight, lt = it(this.options.offset), vt = this._getAnchor();
          N === "top" ? (l = U / 2, s = Q) : N === "bottom" ? (l = U / 2, s = 0) : N === "center" ? (l = U / 2, s = Q / 2) : N === "right" ? (l = 0, s = Q / 2) : N === "left" ? (l = U, s = Q / 2) : b.x < v.x ? (N = "right", l = 0, s = Q / 2) : (N = "left", l = U + (lt.x + vt.x) * 2, s = Q / 2), n = n.subtract(it(l, s, !0)).add(lt).add(vt), te(h, "leaflet-tooltip-right"), te(h, "leaflet-tooltip-left"), te(h, "leaflet-tooltip-top"), te(h, "leaflet-tooltip-bottom"), St(h, "leaflet-tooltip-" + N), ve(h, n);
        },
        _updatePosition: function() {
          var n = this._map.latLngToLayerPoint(this._latlng);
          this._setPosition(n);
        },
        setOpacity: function(n) {
          this.options.opacity = n, this._container && tn(this._container, n);
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center);
          this._setPosition(l);
        },
        _getAnchor: function() {
          return it(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
        }
      }), an = function(n, l) {
        return new co(n, l);
      };
      Ot.include({
        // @method openTooltip(tooltip: Tooltip): this
        // Opens the specified tooltip.
        // @alternative
        // @method openTooltip(content: String|HTMLElement, latlng: LatLng, options?: Tooltip options): this
        // Creates a tooltip with the specified content and options and open it.
        openTooltip: function(n, l, s) {
          return this._initOverlay(co, n, l, s).openOn(this), this;
        },
        // @method closeTooltip(tooltip: Tooltip): this
        // Closes the tooltip given as parameter.
        closeTooltip: function(n) {
          return n.close(), this;
        }
      }), mn.include({
        // @method bindTooltip(content: String|HTMLElement|Function|Tooltip, options?: Tooltip options): this
        // Binds a tooltip to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindTooltip: function(n, l) {
          return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(co, this._tooltip, n, l), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this;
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
          return this._tooltip && (this instanceof Fn || (this._tooltip._source = this), this._tooltip._prepareOpen(n) && (this._tooltip.openOn(this._map), this.getElement ? this._setAriaDescribedByOnLayer(this) : this.eachLayer && this.eachLayer(this._setAriaDescribedByOnLayer, this))), this;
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
          l && (gt(l, "focus", function() {
            this._tooltip._source = n, this.openTooltip();
          }, this), gt(l, "blur", this.closeTooltip, this));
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
      var pa = fa.extend({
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
          if (s.html instanceof Element ? (Oi(l), l.appendChild(s.html)) : l.innerHTML = s.html !== !1 ? s.html : "", s.bgPos) {
            var c = it(s.bgPos);
            l.style.backgroundPosition = -c.x + "px " + -c.y + "px";
          }
          return this._setIconStyles(l, "icon"), l;
        },
        createShadow: function() {
          return null;
        }
      });
      function wr(n) {
        return new pa(n);
      }
      fa.Default = hl;
      var ga = mn.extend({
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
          updateWhenIdle: ct.mobile,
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
          this._removeAllTiles(), It(this._container), n._removeZoomLimit(this), this._container = null, this._tileZoom = void 0;
        },
        // @method bringToFront: this
        // Brings the tile layer to the top of all tile layers.
        bringToFront: function() {
          return this._map && (Qn(this._container), this._setAutoZIndex(Math.max)), this;
        },
        // @method bringToBack: this
        // Brings the tile layer to the bottom of all tile layers.
        bringToBack: function() {
          return this._map && (sn(this._container), this._setAutoZIndex(Math.min)), this;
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
          return this.options.updateWhenIdle || (this._onMove || (this._onMove = k(this._onMoveEnd, this.options.updateInterval, this)), n.move = this._onMove), this._zoomAnimated && (n.zoomanim = this._animateZoom), n;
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
          return n instanceof I ? n : new I(n, n);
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
          if (this._map && !ct.ielt9) {
            tn(this._container, this.options.opacity);
            var n = +/* @__PURE__ */ new Date(), l = !1, s = !1;
            for (var c in this._tiles) {
              var h = this._tiles[c];
              if (!(!h.current || !h.loaded)) {
                var v = Math.min(1, (n - h.loaded) / 200);
                tn(h.el, v), v < 1 ? l = !0 : (h.active ? s = !0 : this._onOpaqueTile(h), h.active = !0);
              }
            }
            s && !this._noPrune && this._pruneTiles(), l && (At(this._fadeFrame), this._fadeFrame = jt(this._updateOpacity, this));
          }
        },
        _onOpaqueTile: T,
        _initContainer: function() {
          this._container || (this._container = kt("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container));
        },
        _updateLevels: function() {
          var n = this._tileZoom, l = this.options.maxZoom;
          if (n !== void 0) {
            for (var s in this._levels)
              s = Number(s), this._levels[s].el.children.length || s === n ? (this._levels[s].el.style.zIndex = l - Math.abs(n - s), this._onUpdateLevel(s)) : (It(this._levels[s].el), this._removeTilesAtZoom(s), this._onRemoveLevel(s), delete this._levels[s]);
            var c = this._levels[n], h = this._map;
            return c || (c = this._levels[n] = {}, c.el = kt("div", "leaflet-tile-container leaflet-zoom-animated", this._container), c.el.style.zIndex = l, c.origin = h.project(h.unproject(h.getPixelOrigin()), n).round(), c.zoom = n, this._setZoomTransform(c, h.getCenter(), h.getZoom()), T(c.el.offsetWidth), this._onCreateLevel(c)), this._level = c, c;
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
            It(this._levels[n].el), this._onRemoveLevel(Number(n)), delete this._levels[n];
          this._removeAllTiles(), this._tileZoom = void 0;
        },
        _retainParent: function(n, l, s, c) {
          var h = Math.floor(n / 2), v = Math.floor(l / 2), b = s - 1, N = new I(+h, +v);
          N.z = +b;
          var U = this._tileCoordsToKey(N), Q = this._tiles[U];
          return Q && Q.active ? (Q.retain = !0, !0) : (Q && Q.loaded && (Q.retain = !0), b > c ? this._retainParent(h, v, b, c) : !1);
        },
        _retainChildren: function(n, l, s, c) {
          for (var h = 2 * n; h < 2 * n + 2; h++)
            for (var v = 2 * l; v < 2 * l + 2; v++) {
              var b = new I(h, v);
              b.z = s + 1;
              var N = this._tileCoordsToKey(b), U = this._tiles[N];
              if (U && U.active) {
                U.retain = !0;
                continue;
              } else U && U.loaded && (U.retain = !0);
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
          ct.any3d ? un(n.el, h, c) : ve(n.el, h);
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
          return new Ct(h.subtract(v), h.add(v));
        },
        // Private method to load tiles in the grid's active zoom level according to map bounds
        _update: function(n) {
          var l = this._map;
          if (l) {
            var s = this._clampZoom(l.getZoom());
            if (n === void 0 && (n = l.getCenter()), this._tileZoom !== void 0) {
              var c = this._getTiledPixelBounds(n), h = this._pxBoundsToTileRange(c), v = h.getCenter(), b = [], N = this.options.keepBuffer, U = new Ct(
                h.getBottomLeft().subtract([N, -N]),
                h.getTopRight().add([N, -N])
              );
              if (!(isFinite(h.min.x) && isFinite(h.min.y) && isFinite(h.max.x) && isFinite(h.max.y)))
                throw new Error("Attempted to load an infinite number of tiles");
              for (var Q in this._tiles) {
                var lt = this._tiles[Q].coords;
                (lt.z !== this._tileZoom || !U.contains(new I(lt.x, lt.y))) && (this._tiles[Q].current = !1);
              }
              if (Math.abs(s - this._tileZoom) > 1) {
                this._setView(n, s);
                return;
              }
              for (var vt = h.min.y; vt <= h.max.y; vt++)
                for (var Tt = h.min.x; Tt <= h.max.x; Tt++) {
                  var Re = new I(Tt, vt);
                  if (Re.z = this._tileZoom, !!this._isValidTile(Re)) {
                    var fe = this._tiles[this._tileCoordsToKey(Re)];
                    fe ? fe.current = !0 : b.push(Re);
                  }
                }
              if (b.sort(function(Ke, xe) {
                return Ke.distanceTo(v) - xe.distanceTo(v);
              }), b.length !== 0) {
                this._loading || (this._loading = !0, this.fire("loading"));
                var Ce = document.createDocumentFragment();
                for (Tt = 0; Tt < b.length; Tt++)
                  this._addTile(b[Tt], Ce);
                this._level.el.appendChild(Ce);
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
          return S(this.options.bounds).overlaps(c);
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
          var l = this._tileCoordsToNwSe(n), s = new se(l[0], l[1]);
          return this.options.noWrap || (s = this._map.wrapLatLngBounds(s)), s;
        },
        // converts tile coordinates to key for the tile cache
        _tileCoordsToKey: function(n) {
          return n.x + ":" + n.y + ":" + n.z;
        },
        // converts tile cache key to coordinates
        _keyToTileCoords: function(n) {
          var l = n.split(":"), s = new I(+l[0], +l[1]);
          return s.z = +l[2], s;
        },
        _removeTile: function(n) {
          var l = this._tiles[n];
          l && (It(l.el), delete this._tiles[n], this.fire("tileunload", {
            tile: l.el,
            coords: this._keyToTileCoords(n)
          }));
        },
        _initTile: function(n) {
          St(n, "leaflet-tile");
          var l = this.getTileSize();
          n.style.width = l.x + "px", n.style.height = l.y + "px", n.onselectstart = T, n.onmousemove = T, ct.ielt9 && this.options.opacity < 1 && tn(n, this.options.opacity);
        },
        _addTile: function(n, l) {
          var s = this._getTilePos(n), c = this._tileCoordsToKey(n), h = this.createTile(this._wrapCoords(n), A(this._tileReady, this, n));
          this._initTile(h), this.createTile.length < 2 && jt(A(this._tileReady, this, n, null, h)), ve(h, s), this._tiles[c] = {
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
          s = this._tiles[c], s && (s.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? (tn(s.el, 0), At(this._fadeFrame), this._fadeFrame = jt(this._updateOpacity, this)) : (s.active = !0, this._pruneTiles()), l || (St(s.el, "leaflet-tile-loaded"), this.fire("tileload", {
            tile: s.el,
            coords: n
          })), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), ct.ielt9 || !this._map._fadeAnimated ? jt(this._pruneTiles, this) : setTimeout(A(this._pruneTiles, this), 250)));
        },
        _getTilePos: function(n) {
          return n.scaleBy(this.getTileSize()).subtract(this._level.origin);
        },
        _wrapCoords: function(n) {
          var l = new I(
            this._wrapX ? Y(n.x, this._wrapX) : n.x,
            this._wrapY ? Y(n.y, this._wrapY) : n.y
          );
          return l.z = n.z, l;
        },
        _pxBoundsToTileRange: function(n) {
          var l = this.getTileSize();
          return new Ct(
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
      function Qs(n) {
        return new ga(n);
      }
      var Li = ga.extend({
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
          this._url = n, l = V(this, l), l.detectRetina && ct.retina && l.maxZoom > 0 ? (l.tileSize = Math.floor(l.tileSize / 2), l.zoomReverse ? (l.zoomOffset--, l.minZoom = Math.min(l.maxZoom, l.minZoom + 1)) : (l.zoomOffset++, l.maxZoom = Math.max(l.minZoom, l.maxZoom - 1)), l.minZoom = Math.max(0, l.minZoom)) : l.zoomReverse ? l.minZoom = Math.min(l.maxZoom, l.minZoom) : l.maxZoom = Math.max(l.minZoom, l.maxZoom), typeof l.subdomains == "string" && (l.subdomains = l.subdomains.split("")), this.on("tileunload", this._onTileRemove);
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
          return gt(s, "load", A(this._tileOnLoad, this, l, s)), gt(s, "error", A(this._tileOnError, this, l, s)), (this.options.crossOrigin || this.options.crossOrigin === "") && (s.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (s.referrerPolicy = this.options.referrerPolicy), s.alt = "", s.src = this.getTileUrl(n), s;
        },
        // @section Extension methods
        // @uninheritable
        // Layers extending `TileLayer` might reimplement the following method.
        // @method getTileUrl(coords: Object): String
        // Called only internally, returns the URL for a tile given its coordinates.
        // Classes extending `TileLayer` can override this function to provide custom tile URL naming schemes.
        getTileUrl: function(n) {
          var l = {
            r: ct.retina ? "@2x" : "",
            s: this._getSubdomain(n),
            x: n.x,
            y: n.y,
            z: this._getZoomForUrl()
          };
          if (this._map && !this._map.options.crs.infinite) {
            var s = this._globalTileRange.max.y - n.y;
            this.options.tms && (l.y = s), l["-y"] = s;
          }
          return J(this._url, _(l, this.options));
        },
        _tileOnLoad: function(n, l) {
          ct.ielt9 ? setTimeout(A(n, this, null, l), 0) : n(null, l);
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
              l.src = Gt;
              var s = this._tiles[n].coords;
              It(l), delete this._tiles[n], this.fire("tileabort", {
                tile: l,
                coords: s
              });
            }
        },
        _removeTile: function(n) {
          var l = this._tiles[n];
          if (l)
            return l.el.setAttribute("src", Gt), ga.prototype._removeTile.call(this, n);
        },
        _tileReady: function(n, l, s) {
          if (!(!this._map || s && s.getAttribute("src") === Gt))
            return ga.prototype._tileReady.call(this, n, l, s);
        }
      });
      function zr(n, l) {
        return new Li(n, l);
      }
      var fo = Li.extend({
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
          var h = l.detectRetina && ct.retina ? 2 : 1, v = this.getTileSize();
          s.width = v.x * h, s.height = v.y * h, this.wmsParams = s;
        },
        onAdd: function(n) {
          this._crs = this.options.crs || n.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
          var l = this._wmsVersion >= 1.3 ? "crs" : "srs";
          this.wmsParams[l] = this._crs.code, Li.prototype.onAdd.call(this, n);
        },
        getTileUrl: function(n) {
          var l = this._tileCoordsToNwSe(n), s = this._crs, c = ne(s.project(l[0]), s.project(l[1])), h = c.min, v = c.max, b = (this._wmsVersion >= 1.3 && this._crs === Hs ? [h.y, h.x, v.y, v.x] : [h.x, h.y, v.x, v.y]).join(","), N = Li.prototype.getTileUrl.call(this, n);
          return N + P(this.wmsParams, N, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + b;
        },
        // @method setParams(params: Object, noRedraw?: Boolean): this
        // Merges an object with the new parameters and re-requests tiles on the current screen (unless `noRedraw` was set to true).
        setParams: function(n, l) {
          return _(this.wmsParams, n), l || this.redraw(), this;
        }
      });
      function Uc(n, l) {
        return new fo(n, l);
      }
      Li.WMS = fo, zr.wms = Uc;
      var Ie = mn.extend({
        // @section
        // @aka Renderer options
        options: {
          // @option padding: Number = 0.1
          // How much to extend the clip area around the map view (relative to its size)
          // e.g. 0.1 would be 10% of map view in each direction
          padding: 0.1
        },
        initialize: function(n) {
          V(this, n), Z(this), this._layers = this._layers || {};
        },
        onAdd: function() {
          this._container || (this._initContainer(), St(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this);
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
          ct.any3d ? un(this._container, v, s) : ve(this._container, v);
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
          this._bounds = new Ct(s, s.add(l.multiplyBy(1 + n * 2)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom();
        }
      }), ho = Ie.extend({
        // @section
        // @aka Canvas options
        options: {
          // @option tolerance: Number = 0
          // How much to extend the click tolerance around a path/object on the map.
          tolerance: 0
        },
        getEvents: function() {
          var n = Ie.prototype.getEvents.call(this);
          return n.viewprereset = this._onViewPreReset, n;
        },
        _onViewPreReset: function() {
          this._postponeUpdatePaths = !0;
        },
        onAdd: function() {
          Ie.prototype.onAdd.call(this), this._draw();
        },
        _initContainer: function() {
          var n = this._container = document.createElement("canvas");
          gt(n, "mousemove", this._onMouseMove, this), gt(n, "click dblclick mousedown mouseup contextmenu", this._onClick, this), gt(n, "mouseout", this._handleMouseOut, this), n._leaflet_disable_events = !0, this._ctx = n.getContext("2d");
        },
        _destroyContainer: function() {
          At(this._redrawRequest), delete this._ctx, It(this._container), Kt(this._container), delete this._container;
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
            Ie.prototype._update.call(this);
            var n = this._bounds, l = this._container, s = n.getSize(), c = ct.retina ? 2 : 1;
            ve(l, n.min), l.width = c * s.x, l.height = c * s.y, l.style.width = s.x + "px", l.style.height = s.y + "px", ct.retina && this._ctx.scale(2, 2), this._ctx.translate(-n.min.x, -n.min.y), this.fire("update");
          }
        },
        _reset: function() {
          Ie.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths());
        },
        _initPath: function(n) {
          this._updateDashArray(n), this._layers[Z(n)] = n;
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
          s ? s.prev = c : this._drawLast = c, c ? c.next = s : this._drawFirst = s, delete n._order, delete this._layers[Z(n)], this._requestRedraw(n);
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
          this._map && (this._extendRedrawBounds(n), this._redrawRequest = this._redrawRequest || jt(this._redraw, this));
        },
        _extendRedrawBounds: function(n) {
          if (n._pxBounds) {
            var l = (n.options.weight || 0) + 1;
            this._redrawBounds = this._redrawBounds || new Ct(), this._redrawBounds.extend(n._pxBounds.min.subtract([l, l])), this._redrawBounds.extend(n._pxBounds.max.add([l, l]));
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
            var s, c, h, v, b = n._parts, N = b.length, U = this._ctx;
            if (N) {
              for (U.beginPath(), s = 0; s < N; s++) {
                for (c = 0, h = b[s].length; c < h; c++)
                  v = b[s][c], U[c ? "lineTo" : "moveTo"](v.x, v.y);
                l && U.closePath();
              }
              this._fillStroke(U, n);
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
          l && (te(this._container, "leaflet-interactive"), this._fireEvent([l], n, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = !1);
        },
        _handleMouseHover: function(n, l) {
          if (!this._mouseHoverThrottled) {
            for (var s, c, h = this._drawFirst; h; h = h.next)
              s = h.layer, s.options.interactive && s._containsPoint(l) && (c = s);
            c !== this._hoveredLayer && (this._handleMouseOut(n), c && (St(this._container, "leaflet-interactive"), this._fireEvent([c], n, "mouseover"), this._hoveredLayer = c)), this._fireEvent(this._hoveredLayer ? [this._hoveredLayer] : !1, n), this._mouseHoverThrottled = !0, setTimeout(A(function() {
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
      function va(n) {
        return ct.canvas ? new ho(n) : null;
      }
      var Di = (function() {
        try {
          return document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml"), function(n) {
            return document.createElement("<lvml:" + n + ' class="lvml">');
          };
        } catch {
        }
        return function(n) {
          return document.createElement("<" + n + ' xmlns="urn:schemas-microsoft.com:vml" class="lvml">');
        };
      })(), Is = {
        _initContainer: function() {
          this._container = kt("div", "leaflet-vml-container");
        },
        _update: function() {
          this._map._animatingZoom || (Ie.prototype._update.call(this), this.fire("update"));
        },
        _initPath: function(n) {
          var l = n._container = Di("shape");
          St(l, "leaflet-vml-shape " + (this.options.className || "")), l.coordsize = "1 1", n._path = Di("path"), l.appendChild(n._path), this._updateStyle(n), this._layers[Z(n)] = n;
        },
        _addPath: function(n) {
          var l = n._container;
          this._container.appendChild(l), n.options.interactive && n.addInteractiveTarget(l);
        },
        _removePath: function(n) {
          var l = n._container;
          It(l), n.removeInteractiveTarget(l), delete this._layers[Z(n)];
        },
        _updateStyle: function(n) {
          var l = n._stroke, s = n._fill, c = n.options, h = n._container;
          h.stroked = !!c.stroke, h.filled = !!c.fill, c.stroke ? (l || (l = n._stroke = Di("stroke")), h.appendChild(l), l.weight = c.weight + "px", l.color = c.color, l.opacity = c.opacity, c.dashArray ? l.dashStyle = st(c.dashArray) ? c.dashArray.join(" ") : c.dashArray.replace(/( *, *)/g, " ") : l.dashStyle = "", l.endcap = c.lineCap.replace("butt", "flat"), l.joinstyle = c.lineJoin) : l && (h.removeChild(l), n._stroke = null), c.fill ? (s || (s = n._fill = Di("fill")), h.appendChild(s), s.color = c.fillColor || c.color, s.opacity = c.fillOpacity) : s && (h.removeChild(s), n._fill = null);
        },
        _updateCircle: function(n) {
          var l = n._point.round(), s = Math.round(n._radius), c = Math.round(n._radiusY || s);
          this._setPath(n, n._empty() ? "M0 0" : "AL " + l.x + "," + l.y + " " + s + "," + c + " 0," + 65535 * 360);
        },
        _setPath: function(n, l) {
          n._path.v = l;
        },
        _bringToFront: function(n) {
          Qn(n._container);
        },
        _bringToBack: function(n) {
          sn(n._container);
        }
      }, Zn = ct.vml ? Di : Ei, Hn = Ie.extend({
        _initContainer: function() {
          this._container = Zn("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = Zn("g"), this._container.appendChild(this._rootGroup);
        },
        _destroyContainer: function() {
          It(this._container), Kt(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
        },
        _update: function() {
          if (!(this._map._animatingZoom && this._bounds)) {
            Ie.prototype._update.call(this);
            var n = this._bounds, l = n.getSize(), s = this._container;
            (!this._svgSize || !this._svgSize.equals(l)) && (this._svgSize = l, s.setAttribute("width", l.x), s.setAttribute("height", l.y)), ve(s, n.min), s.setAttribute("viewBox", [n.min.x, n.min.y, l.x, l.y].join(" ")), this.fire("update");
          }
        },
        // methods below are called by vector layers implementations
        _initPath: function(n) {
          var l = n._path = Zn("path");
          n.options.className && St(l, n.options.className), n.options.interactive && St(l, "leaflet-interactive"), this._updateStyle(n), this._layers[Z(n)] = n;
        },
        _addPath: function(n) {
          this._rootGroup || this._initContainer(), this._rootGroup.appendChild(n._path), n.addInteractiveTarget(n._path);
        },
        _removePath: function(n) {
          It(n._path), n.removeInteractiveTarget(n._path), delete this._layers[Z(n)];
        },
        _updatePath: function(n) {
          n._project(), n._update();
        },
        _updateStyle: function(n) {
          var l = n._path, s = n.options;
          l && (s.stroke ? (l.setAttribute("stroke", s.color), l.setAttribute("stroke-opacity", s.opacity), l.setAttribute("stroke-width", s.weight), l.setAttribute("stroke-linecap", s.lineCap), l.setAttribute("stroke-linejoin", s.lineJoin), s.dashArray ? l.setAttribute("stroke-dasharray", s.dashArray) : l.removeAttribute("stroke-dasharray"), s.dashOffset ? l.setAttribute("stroke-dashoffset", s.dashOffset) : l.removeAttribute("stroke-dashoffset")) : l.setAttribute("stroke", "none"), s.fill ? (l.setAttribute("fill", s.fillColor || s.color), l.setAttribute("fill-opacity", s.fillOpacity), l.setAttribute("fill-rule", s.fillRule || "evenodd")) : l.setAttribute("fill", "none"));
        },
        _updatePoly: function(n, l) {
          this._setPath(n, xn(n._parts, l));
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
          Qn(n._path);
        },
        _bringToBack: function(n) {
          sn(n._path);
        }
      });
      ct.vml && Hn.include(Is);
      function mo(n) {
        return ct.svg || ct.vml ? new Hn(n) : null;
      }
      Ot.include({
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
          return this.options.preferCanvas && va(n) || mo(n);
        }
      });
      var Er = Ni.extend({
        initialize: function(n, l) {
          Ni.prototype.initialize.call(this, this._boundsToLatLngs(n), l);
        },
        // @method setBounds(latLngBounds: LatLngBounds): this
        // Redraws the rectangle with the passed bounds.
        setBounds: function(n) {
          return this.setLatLngs(this._boundsToLatLngs(n));
        },
        _boundsToLatLngs: function(n) {
          return n = S(n), [
            n.getSouthWest(),
            n.getNorthWest(),
            n.getNorthEast(),
            n.getSouthEast()
          ];
        }
      });
      function Ri(n, l) {
        return new Er(n, l);
      }
      Hn.create = Zn, Hn.pointsToPath = xn, Qe.geometryToLayer = oo, Qe.coordsToLatLng = yr, Qe.coordsToLatLngs = ml, Qe.latLngToCoords = ro, Qe.latLngsToCoords = fi, Qe.getFeature = jn, Qe.asFeature = so, Ot.mergeOptions({
        // @option boxZoom: Boolean = true
        // Whether the map can be zoomed to a rectangular area specified by
        // dragging the mouse while pressing the shift key.
        boxZoom: !0
      });
      var Ar = nn.extend({
        initialize: function(n) {
          this._map = n, this._container = n._container, this._pane = n._panes.overlayPane, this._resetStateTimeout = 0, n.on("unload", this._destroy, this);
        },
        addHooks: function() {
          gt(this._container, "mousedown", this._onMouseDown, this);
        },
        removeHooks: function() {
          Kt(this._container, "mousedown", this._onMouseDown, this);
        },
        moved: function() {
          return this._moved;
        },
        _destroy: function() {
          It(this._pane), delete this._pane;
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
          this._clearDeferredResetState(), this._resetState(), ea(), ia(), this._startPoint = this._map.mouseEventToContainerPoint(n), gt(document, {
            contextmenu: In,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseMove: function(n) {
          this._moved || (this._moved = !0, this._box = kt("div", "leaflet-zoom-box", this._container), St(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(n);
          var l = new Ct(this._point, this._startPoint), s = l.getSize();
          ve(this._box, l.min), this._box.style.width = s.x + "px", this._box.style.height = s.y + "px";
        },
        _finish: function() {
          this._moved && (It(this._box), te(this._container, "leaflet-crosshair")), ol(), aa(), Kt(document, {
            contextmenu: In,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseUp: function(n) {
          if (!(n.which !== 1 && n.button !== 1) && (this._finish(), !!this._moved)) {
            this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(A(this._resetState, this), 0);
            var l = new se(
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
      Ot.addInitHook("addHandler", "boxZoom", Ar), Ot.mergeOptions({
        // @option doubleClickZoom: Boolean|String = true
        // Whether the map can be zoomed in by double clicking on it and
        // zoomed out by double clicking while holding shift. If passed
        // `'center'`, double-click zoom will zoom to the center of the
        //  view regardless of where the mouse was.
        doubleClickZoom: !0
      });
      var Or = nn.extend({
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
      Ot.addInitHook("addHandler", "doubleClickZoom", Or), Ot.mergeOptions({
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
      var Mr = nn.extend({
        addHooks: function() {
          if (!this._draggable) {
            var n = this._map;
            this._draggable = new ke(n._mapPane, n._container), this._draggable.on({
              dragstart: this._onDragStart,
              drag: this._onDrag,
              dragend: this._onDragEnd
            }, this), this._draggable.on("predrag", this._onPreDragLimit, this), n.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), n.on("zoomend", this._onZoomEnd, this), n.whenReady(this._onZoomEnd, this));
          }
          St(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
        },
        removeHooks: function() {
          te(this._map._container, "leaflet-grab"), te(this._map._container, "leaflet-touch-drag"), this._draggable.disable();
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
            var l = S(this._map.options.maxBounds);
            this._offsetLimit = ne(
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
            var h = this._lastPos.subtract(this._positions[0]), v = (this._lastTime - this._times[0]) / 1e3, b = s.easeLinearity, N = h.multiplyBy(b / v), U = N.distanceTo([0, 0]), Q = Math.min(s.inertiaMaxSpeed, U), lt = N.multiplyBy(Q / U), vt = Q / (s.inertiaDeceleration * b), Tt = lt.multiplyBy(-vt / 2).round();
            !Tt.x && !Tt.y ? l.fire("moveend") : (Tt = l._limitOffset(Tt, l.options.maxBounds), jt(function() {
              l.panBy(Tt, {
                duration: vt,
                easeLinearity: b,
                noMoveStart: !0,
                animate: !0
              });
            }));
          }
        }
      });
      Ot.addInitHook("addHandler", "dragging", Mr), Ot.mergeOptions({
        // @option keyboard: Boolean = true
        // Makes the map focusable and allows users to navigate the map with keyboard
        // arrows and `+`/`-` keys.
        keyboard: !0,
        // @option keyboardPanDelta: Number = 80
        // Amount of pixels to pan when pressing an arrow key.
        keyboardPanDelta: 80
      });
      var Ks = nn.extend({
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
          n.tabIndex <= 0 && (n.tabIndex = "0"), gt(n, {
            focus: this._onFocus,
            blur: this._onBlur,
            mousedown: this._onMouseDown
          }, this), this._map.on({
            focus: this._addHooks,
            blur: this._removeHooks
          }, this);
        },
        removeHooks: function() {
          this._removeHooks(), Kt(this._map._container, {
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
          gt(document, "keydown", this._onKeyDown, this);
        },
        _removeHooks: function() {
          Kt(document, "keydown", this._onKeyDown, this);
        },
        _onKeyDown: function(n) {
          if (!(n.altKey || n.ctrlKey || n.metaKey)) {
            var l = n.keyCode, s = this._map, c;
            if (l in this._panKeys) {
              if (!s._panAnim || !s._panAnim._inProgress)
                if (c = this._panKeys[l], n.shiftKey && (c = it(c).multiplyBy(3)), s.options.maxBounds && (c = s._limitOffset(it(c), s.options.maxBounds)), s.options.worldCopyJump) {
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
            In(n);
          }
        }
      });
      Ot.addInitHook("addHandler", "keyboard", Ks), Ot.mergeOptions({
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
      var Js = nn.extend({
        addHooks: function() {
          gt(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
        },
        removeHooks: function() {
          Kt(this._map._container, "wheel", this._onWheelScroll, this);
        },
        _onWheelScroll: function(n) {
          var l = Sn(n), s = this._map.options.wheelDebounceTime;
          this._delta += l, this._lastMousePos = this._map.mouseEventToContainerPoint(n), this._startTime || (this._startTime = +/* @__PURE__ */ new Date());
          var c = Math.max(s - (+/* @__PURE__ */ new Date() - this._startTime), 0);
          clearTimeout(this._timer), this._timer = setTimeout(A(this._performZoom, this), c), In(n);
        },
        _performZoom: function() {
          var n = this._map, l = n.getZoom(), s = this._map.options.zoomSnap || 0;
          n._stop();
          var c = this._delta / (this._map.options.wheelPxPerZoomLevel * 4), h = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(c)))) / Math.LN2, v = s ? Math.ceil(h / s) * s : h, b = n._limitZoom(l + (this._delta > 0 ? v : -v)) - l;
          this._delta = 0, this._startTime = null, b && (n.options.scrollWheelZoom === "center" ? n.setZoom(l + b) : n.setZoomAround(this._lastMousePos, l + b));
        }
      });
      Ot.addInitHook("addHandler", "scrollWheelZoom", Js);
      var Zc = 600;
      Ot.mergeOptions({
        // @section Touch interaction options
        // @option tapHold: Boolean
        // Enables simulation of `contextmenu` event, default is `true` for mobile Safari.
        tapHold: ct.touchNative && ct.safari && ct.mobile,
        // @option tapTolerance: Number = 15
        // The max number of pixels a user can shift his finger during touch
        // for it to be considered a valid tap.
        tapTolerance: 15
      });
      var Cr = nn.extend({
        addHooks: function() {
          gt(this._map._container, "touchstart", this._onDown, this);
        },
        removeHooks: function() {
          Kt(this._map._container, "touchstart", this._onDown, this);
        },
        _onDown: function(n) {
          if (clearTimeout(this._holdTimeout), n.touches.length === 1) {
            var l = n.touches[0];
            this._startPos = this._newPos = new I(l.clientX, l.clientY), this._holdTimeout = setTimeout(A(function() {
              this._cancel(), this._isTapValid() && (gt(document, "touchend", we), gt(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", l));
            }, this), Zc), gt(document, "touchend touchcancel contextmenu", this._cancel, this), gt(document, "touchmove", this._onMove, this);
          }
        },
        _cancelClickPrevent: function n() {
          Kt(document, "touchend", we), Kt(document, "touchend touchcancel", n);
        },
        _cancel: function() {
          clearTimeout(this._holdTimeout), Kt(document, "touchend touchcancel contextmenu", this._cancel, this), Kt(document, "touchmove", this._onMove, this);
        },
        _onMove: function(n) {
          var l = n.touches[0];
          this._newPos = new I(l.clientX, l.clientY);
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
      Ot.addInitHook("addHandler", "tapHold", Cr), Ot.mergeOptions({
        // @section Touch interaction options
        // @option touchZoom: Boolean|String = *
        // Whether the map can be zoomed by touch-dragging with two fingers. If
        // passed `'center'`, it will zoom to the center of the view regardless of
        // where the touch events (fingers) were. Enabled for touch-capable web
        // browsers.
        touchZoom: ct.touch,
        // @option bounceAtZoomLimits: Boolean = true
        // Set it to false if you don't want the map to zoom beyond min/max zoom
        // and then bounce back when pinch-zooming.
        bounceAtZoomLimits: !0
      });
      var Nr = nn.extend({
        addHooks: function() {
          St(this._map._container, "leaflet-touch-zoom"), gt(this._map._container, "touchstart", this._onTouchStart, this);
        },
        removeHooks: function() {
          te(this._map._container, "leaflet-touch-zoom"), Kt(this._map._container, "touchstart", this._onTouchStart, this);
        },
        _onTouchStart: function(n) {
          var l = this._map;
          if (!(!n.touches || n.touches.length !== 2 || l._animatingZoom || this._zooming)) {
            var s = l.mouseEventToContainerPoint(n.touches[0]), c = l.mouseEventToContainerPoint(n.touches[1]);
            this._centerPoint = l.getSize()._divideBy(2), this._startLatLng = l.containerPointToLatLng(this._centerPoint), l.options.touchZoom !== "center" && (this._pinchStartLatLng = l.containerPointToLatLng(s.add(c)._divideBy(2))), this._startDist = s.distanceTo(c), this._startZoom = l.getZoom(), this._moved = !1, this._zooming = !0, l._stop(), gt(document, "touchmove", this._onTouchMove, this), gt(document, "touchend touchcancel", this._onTouchEnd, this), we(n);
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
            this._moved || (l._moveStart(!0, !1), this._moved = !0), At(this._animRequest);
            var b = A(l._move, l, this._center, this._zoom, { pinch: !0, round: !1 }, void 0);
            this._animRequest = jt(b, this, !0), we(n);
          }
        },
        _onTouchEnd: function() {
          if (!this._moved || !this._zooming) {
            this._zooming = !1;
            return;
          }
          this._zooming = !1, At(this._animRequest), Kt(document, "touchmove", this._onTouchMove, this), Kt(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom));
        }
      });
      Ot.addInitHook("addHandler", "touchZoom", Nr), Ot.BoxZoom = Ar, Ot.DoubleClickZoom = Or, Ot.Drag = Mr, Ot.Keyboard = Ks, Ot.ScrollWheelZoom = Js, Ot.TapHold = Cr, Ot.TouchZoom = Nr, d.Bounds = Ct, d.Browser = ct, d.CRS = W, d.Canvas = ho, d.Circle = _r, d.CircleMarker = ha, d.Class = ce, d.Control = en, d.DivIcon = pa, d.DivOverlay = Un, d.DomEvent = ur, d.DomUtil = zc, d.Draggable = ke, d.Evented = mt, d.FeatureGroup = Fn, d.GeoJSON = Qe, d.GridLayer = ga, d.Handler = nn, d.Icon = fa, d.ImageOverlay = ma, d.LatLng = z, d.LatLngBounds = se, d.Layer = mn, d.LayerGroup = ca, d.LineUtil = Oc, d.Map = Ot, d.Marker = lo, d.Mixin = Bs, d.Path = ci, d.Point = I, d.PolyUtil = hr, d.Polygon = Ni, d.Polyline = Bn, d.Popup = uo, d.PosAnimation = Mi, d.Projection = vr, d.Rectangle = Er, d.Renderer = Ie, d.SVG = Hn, d.SVGOverlay = Tr, d.TileLayer = Li, d.Tooltip = co, d.Transformation = ut, d.Util = pe, d.VideoOverlay = Sr, d.bind = A, d.bounds = ne, d.canvas = va, d.circle = Ps, d.circleMarker = dl, d.control = oa, d.divIcon = wr, d.extend = _, d.featureGroup = Lc, d.geoJSON = br, d.geoJson = Vs, d.gridLayer = Qs, d.icon = Dc, d.imageOverlay = xr, d.latLng = H, d.latLngBounds = S, d.layerGroup = Nc, d.map = Rs, d.marker = Rc, d.point = it, d.polygon = Ys, d.polyline = qs, d.popup = jc, d.rectangle = Ri, d.setOptions = V, d.stamp = Z, d.svg = mo, d.svgOverlay = Bc, d.tileLayer = zr, d.tooltip = an, d.transformation = _t, d.version = p, d.videoOverlay = Xs;
      var Lr = window.L;
      d.noConflict = function() {
        return window.L = Lr, this;
      }, window.L = d;
    }));
  })(ps, ps.exports)), ps.exports;
}
var yb = _b();
const Vi = /* @__PURE__ */ _d(yb), Zv = [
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
], Xi = (u) => Zv[u % Zv.length];
function xs(u) {
  const m = (d) => String(d).padStart(2, "0");
  return `${u.getFullYear()}-${m(u.getMonth() + 1)}-${m(u.getDate())}`;
}
function Qo(u, m) {
  const [d, p, _] = u.split("-").map(Number);
  return xs(new Date(d, p - 1, _ + m));
}
const Rl = (u, m) => new Date(u * 1e3).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: m }), bb = (u, m) => new Date(u * 1e3).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short", timeZone: m });
function jl(u) {
  const m = Math.round(u / 60);
  if (m < 60) return `${m}m`;
  const d = Math.floor(m / 60);
  return d >= 24 ? `${Math.floor(d / 24)}d ${d % 24}h` : `${d}h ${String(m % 60).padStart(2, "0")}m`;
}
const gs = (u) => `${(u / 1609.344).toFixed(1)} mi`;
function xb(u, m) {
  if (!u.length || m < u[0][0]) return null;
  let d = 0, p = u.length - 1;
  for (; d < p; ) {
    const j = d + p + 1 >> 1;
    u[j][0] <= m ? d = j : p = j - 1;
  }
  const _ = u[d], x = u[d + 1];
  if (!x || x[0] - _[0] > 3 * 3600 || _[6] === 0 && (_[3] ?? 0) < 7) return { lat: _[1], lon: _[2], fix: _ };
  const A = (m - _[0]) / (x[0] - _[0]);
  return { lat: _[1] + (x[1] - _[1]) * A, lon: _[2] + (x[2] - _[2]) * A, fix: _ };
}
function Sb({ day: u, members: m, visible: d, t: p, focus: _, dark: x }) {
  const A = xt.useRef(null), j = xt.useRef(null), Z = xt.useRef(null), k = xt.useRef(/* @__PURE__ */ new Map()), Y = xt.useRef(null);
  return xt.useEffect(() => {
    if (!A.current || j.current) return;
    const T = Vi.map(A.current, { zoomControl: !1, attributionControl: !0 }).setView([52.04, -1.32], 10);
    Vi.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      referrerPolicy: "strict-origin-when-cross-origin",
      className: x ? "l3-tiles-dark" : "",
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(T), Vi.control.zoom({ position: "bottomright" }).addTo(T), Z.current = Vi.layerGroup().addTo(T), j.current = T;
    const q = new ResizeObserver(() => T.invalidateSize());
    return q.observe(A.current), () => {
      q.disconnect(), T.remove(), j.current = null, k.current.clear();
    };
  }, [x]), xt.useEffect(() => {
    const T = j.current, q = Z.current;
    if (!T || !q) return;
    q.clearLayers();
    const at = [];
    m.forEach((ht, V) => {
      const P = u == null ? void 0 : u.members[ht.entity_id];
      if (!P || !d.has(ht.entity_id)) return;
      const tt = Xi(V), J = P.fixes.filter((st) => st[0] <= p);
      if (J.length > 1) {
        const st = J.map((Yt) => [Yt[1], Yt[2]]);
        Vi.polyline(st, { color: tt, weight: 5, opacity: 0.9, lineCap: "round", lineJoin: "round" }).addTo(q);
      }
      P.fixes.forEach((st) => at.push([st[1], st[2]])), P.segments.forEach((st) => {
        st.type === "stay" && st.start <= p && Vi.circleMarker([st.lat, st.lon], { radius: 5, color: tt, fillColor: tt, fillOpacity: 0.5, weight: 1 }).bindTooltip(st.label).addTo(q);
      });
    }), u && Y.current !== u && at.length && (T.fitBounds(Vi.latLngBounds(at).pad(0.15), { maxZoom: 15 }), Y.current = u);
  }, [u, m, d, p]), xt.useEffect(() => {
    const T = j.current;
    if (!T) return;
    const q = /* @__PURE__ */ new Set();
    m.forEach((at, ht) => {
      const V = u == null ? void 0 : u.members[at.entity_id], P = V && d.has(at.entity_id) ? xb(V.fixes, p) : null;
      if (!P) return;
      q.add(at.entity_id);
      let tt = k.current.get(at.entity_id);
      if (tt)
        tt.setLatLng([P.lat, P.lon]);
      else {
        const J = Vi.divIcon({
          className: "",
          iconSize: [34, 34],
          iconAnchor: [17, 17],
          html: `<div class="l3-pin" style="--c:${Xi(ht)};${at.picture ? `background-image:url('${at.picture}')` : ""}">${at.picture ? "" : at.name.slice(0, 1)}</div>`
        });
        tt = Vi.marker([P.lat, P.lon], { icon: J, title: at.name }).addTo(T), k.current.set(at.entity_id, tt);
      }
    });
    for (const [at, ht] of k.current) q.has(at) || (ht.remove(), k.current.delete(at));
  }, [u, m, d, p]), xt.useEffect(() => {
    _ && j.current && j.current.setView([_.lat, _.lon], 15);
  }, [_]), /* @__PURE__ */ E.jsx("div", { ref: A, className: "l3-map" });
}
const Tb = [7, 30, 90, 365];
function wb({ hass: u, groupId: m, members: d, groupEntities: p }) {
  var st, Yt, Gt;
  const [_, x] = xt.useState(30), [A, j] = xt.useState(null), [Z, k] = xt.useState(null), [Y, T] = xt.useState(null), q = xs(/* @__PURE__ */ new Date());
  xt.useEffect(() => {
    let $ = !0;
    return j(null), k(null), u.callWS({ type: "life360_history/stats", start: Qo(q, -(_ - 1)), end: q, group_id: m }).then((nt) => $ && j(nt)).catch((nt) => $ && k((nt == null ? void 0 : nt.message) ?? String(nt))), () => {
      $ = !1;
    };
  }, [u, m, _, q]);
  const at = xt.useMemo(() => d.filter(($) => p.includes($.entity_id)).map(($) => {
    const nt = A == null ? void 0 : A.members[$.entity_id], pt = Object.values((nt == null ? void 0 : nt.daily) ?? {}), $t = (jt) => pt.reduce((At, pe) => At + pe[jt], 0), me = $t("home_s") + $t("away_s");
    return {
      m: $,
      s: nt,
      distance: $t("distance_m"),
      trips: $t("trips"),
      drive: $t("drive_s"),
      homePct: me ? $t("home_s") / me * 100 : null,
      top: Math.max(0, ...pt.map((jt) => jt.max_kmh ?? 0))
    };
  }), [A, d, p]), ht = xt.useMemo(() => {
    const $ = [];
    for (let nt = _ - 1; nt >= 0; nt--) {
      const pt = Qo(q, -nt);
      $.push({ date: pt, total: at.reduce(($t, me) => {
        var jt, At;
        return $t + (((At = (jt = me.s) == null ? void 0 : jt.daily[pt]) == null ? void 0 : At.distance_m) ?? 0);
      }, 0) });
    }
    return $;
  }, [at, _, q]), V = Math.max(1, ...ht.map(($) => $.total)), P = at.find(($) => $.m.entity_id === Y) ?? null, tt = at.reduce(($, nt) => ({ d: $.d + nt.distance, t: $.t + nt.trips, dr: $.dr + nt.drive }), { d: 0, t: 0, dr: 0 }), J = ($) => $.split(" ").map((nt) => nt[0]).slice(0, 2).join("").toUpperCase();
  return /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 1100, margin: "0 auto" }, children: [
    /* @__PURE__ */ E.jsx("div", { style: { display: "flex", gap: 6 }, children: Tb.map(($) => /* @__PURE__ */ E.jsx("button", { className: "l3-btn", "data-active": $ === _, onClick: () => x($), children: $ === 365 ? "12 months" : `${$} days` }, $)) }),
    Z && /* @__PURE__ */ E.jsx("div", { className: "l3-card", style: { padding: 16, color: "#f87171" }, children: Z }),
    !A && !Z && /* @__PURE__ */ E.jsx("div", { className: "l3-muted", style: { padding: 16 }, children: "Crunching the history…" }),
    A && /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
      /* @__PURE__ */ E.jsxs("div", { style: { display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }, children: [
        /* @__PURE__ */ E.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ E.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Distance" }),
          /* @__PURE__ */ E.jsx("b", { children: gs(tt.d) })
        ] }),
        /* @__PURE__ */ E.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ E.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Trips" }),
          /* @__PURE__ */ E.jsx("b", { children: tt.t })
        ] }),
        /* @__PURE__ */ E.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ E.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Time driving" }),
          /* @__PURE__ */ E.jsx("b", { children: jl(tt.dr) })
        ] })
      ] }),
      /* @__PURE__ */ E.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ E.jsx("div", { className: "l3-muted", style: { fontSize: 12, marginBottom: 10 }, children: "Distance per day. Straight lines between reports, so a lower bound." }),
        /* @__PURE__ */ E.jsxs("svg", { viewBox: `0 0 ${ht.length * 10} 100`, preserveAspectRatio: "none", style: { width: "100%", height: 140 }, children: [
          /* @__PURE__ */ E.jsx("defs", { children: /* @__PURE__ */ E.jsxs("linearGradient", { id: "g", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ E.jsx("stop", { offset: "0", stopColor: "var(--accent)" }),
            /* @__PURE__ */ E.jsx("stop", { offset: "1", stopColor: "var(--accent)", stopOpacity: ".25" })
          ] }) }),
          ht.map(($, nt) => {
            const pt = $.total / V * 96;
            return /* @__PURE__ */ E.jsx("rect", { x: nt * 10 + 1.5, y: 100 - pt, width: 7, height: pt, rx: 2, fill: "url(#g)", children: /* @__PURE__ */ E.jsx("title", { children: `${$.date}: ${gs($.total)}` }) }, $.date);
          })
        ] }),
        /* @__PURE__ */ E.jsxs("div", { className: "l3-muted", style: { display: "flex", justifyContent: "space-between", fontSize: 11, marginTop: 6 }, children: [
          /* @__PURE__ */ E.jsx("span", { children: (st = ht[0]) == null ? void 0 : st.date }),
          /* @__PURE__ */ E.jsxs("span", { children: [
            "busiest ",
            gs(V)
          ] }),
          /* @__PURE__ */ E.jsx("span", { children: (Yt = ht.at(-1)) == null ? void 0 : Yt.date })
        ] })
      ] }),
      /* @__PURE__ */ E.jsx("div", { className: "l3-card", style: { padding: 6, overflowX: "auto" }, children: /* @__PURE__ */ E.jsxs("table", { style: { width: "100%", fontSize: 14, borderCollapse: "collapse" }, children: [
        /* @__PURE__ */ E.jsx("thead", { className: "l3-muted", style: { textAlign: "left", fontSize: 11, textTransform: "uppercase", letterSpacing: ".07em" }, children: /* @__PURE__ */ E.jsx("tr", { children: ["Member", "Distance", "Trips", "Driving", "At home", "Top speed"].map(($) => /* @__PURE__ */ E.jsx("th", { style: { padding: "10px 12px", fontWeight: 600 }, children: $ }, $)) }) }),
        /* @__PURE__ */ E.jsx("tbody", { children: at.map(($) => {
          const nt = Xi(d.indexOf($.m));
          return /* @__PURE__ */ E.jsxs("tr", { className: "l3-row", style: { display: "table-row", borderTop: "1px solid var(--line)" }, onClick: () => T($.m.entity_id), children: [
            /* @__PURE__ */ E.jsx("td", { style: { padding: "10px 12px" }, children: /* @__PURE__ */ E.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 10 }, children: [
              /* @__PURE__ */ E.jsx("span", { className: "l3-avatar", style: { "--c": nt, backgroundColor: nt, backgroundImage: $.m.picture ? `url(${$.m.picture})` : void 0, width: 28, height: 28 }, children: $.m.picture ? "" : J($.m.name) }),
              $.m.name
            ] }) }),
            /* @__PURE__ */ E.jsx("td", { children: gs($.distance) }),
            /* @__PURE__ */ E.jsx("td", { children: $.trips }),
            /* @__PURE__ */ E.jsx("td", { children: jl($.drive) }),
            /* @__PURE__ */ E.jsx("td", { children: $.homePct == null ? "–" : `${Math.round($.homePct)}%` }),
            /* @__PURE__ */ E.jsx("td", { children: $.top ? `${Math.round($.top * 0.621371)} mph` : "–" })
          ] }, $.m.entity_id);
        }) })
      ] }) }),
      P && /* @__PURE__ */ E.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ E.jsxs("div", { style: { fontWeight: 650, marginBottom: 8 }, children: [
          P.m.name,
          ": where the time went"
        ] }),
        (((Gt = P.s) == null ? void 0 : Gt.places) ?? []).slice(0, 12).map(($) => {
          var pt, $t;
          const nt = (($t = (pt = P.s) == null ? void 0 : pt.places[0]) == null ? void 0 : $t.total_s) || 1;
          return /* @__PURE__ */ E.jsxs("div", { style: { padding: "6px 0" }, children: [
            /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13.5 }, children: [
              /* @__PURE__ */ E.jsx("span", { children: $.label }),
              /* @__PURE__ */ E.jsxs("span", { className: "l3-muted", children: [
                jl($.total_s),
                " · ",
                $.visits,
                " visit",
                $.visits === 1 ? "" : "s"
              ] })
            ] }),
            /* @__PURE__ */ E.jsx("div", { style: { height: 5, borderRadius: 5, background: "var(--line)", marginTop: 5 }, children: /* @__PURE__ */ E.jsx("div", { style: { height: 5, borderRadius: 5, width: `${$.total_s / nt * 100}%`, background: "var(--accent)" } }) })
          ] }, $.label);
        })
      ] }),
      /* @__PURE__ */ E.jsx("div", { className: "l3-muted", style: { fontSize: 12 }, children: "History only goes back as far as it has been stored, so early weeks may be thin." })
    ] })
  ] });
}
const Hv = ["#22c55e", "#f59e0b", "#a855f7", "#14b8a6", "#ec4899", "#84cc16", "#06b6d4", "#f97316", "#eab308", "#10b981", "#8b5cf6"], kv = (u) => {
  if (u === "Home") return "#60a5fa";
  let m = 0;
  for (const d of u) m = m * 31 + d.charCodeAt(0) >>> 0;
  return Hv[m % Hv.length];
}, zb = (u) => u.split(" ").map((m) => m[0]).slice(0, 2).join("").toUpperCase();
function Eb({ day: u, members: m, groupMembers: d, date: p, setDate: _, tz: x }) {
  const [A, j] = xt.useState(null), Z = xs(/* @__PURE__ */ new Date()), k = (V) => {
    var P;
    return ((P = m.find((tt) => tt.entity_id === V)) == null ? void 0 : P.name) ?? V;
  }, Y = u ? u.end - u.start : 1, T = Array.from({ length: 9 }, (V, P) => P * 3), q = xt.useMemo(() => {
    var P;
    if (!u) return [];
    const V = [];
    for (const tt of d)
      for (const J of ((P = u.members[tt.entity_id]) == null ? void 0 : P.segments) ?? [])
        J.type === "trip" && (J.start >= u.start && J.from && V.push({ ts: J.start, id: tt.entity_id, text: `left ${J.from}`, out: !0 }), !J.ongoing && J.end < u.end && J.to && V.push({ ts: J.end, id: tt.entity_id, text: `arrived at ${J.to}`, out: !1 }));
    return V.sort((tt, J) => tt.ts - J.ts);
  }, [u, d]), at = ((u == null ? void 0 : u.meetups) ?? []).filter((V) => V.members.some((P) => d.some((tt) => tt.entity_id === P))), ht = xt.useMemo(() => {
    var P;
    const V = /* @__PURE__ */ new Set();
    for (const tt of d) for (const J of ((P = u == null ? void 0 : u.members[tt.entity_id]) == null ? void 0 : P.segments) ?? []) J.type === "stay" && V.add(J.label);
    return [...V].sort();
  }, [u, d]);
  return /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 1100, margin: "0 auto" }, children: [
    /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ E.jsx("button", { className: "l3-btn l3-icon", onClick: () => _(Qo(p, -1)), children: /* @__PURE__ */ E.jsx(Te, { icon: O0 }) }),
      /* @__PURE__ */ E.jsx("input", { type: "date", className: "l3-input", value: p, max: Z, onChange: (V) => V.target.value && _(V.target.value) }),
      /* @__PURE__ */ E.jsx("button", { className: "l3-btn l3-icon", disabled: p >= Z, onClick: () => _(Qo(p, 1)), children: /* @__PURE__ */ E.jsx(Te, { icon: M0 }) })
    ] }),
    /* @__PURE__ */ E.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
      /* @__PURE__ */ E.jsx("div", { style: { fontWeight: 650, marginBottom: 12 }, children: "Everyone's day" }),
      !u && /* @__PURE__ */ E.jsx("div", { className: "l3-muted", children: "Loading…" }),
      u && /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
        /* @__PURE__ */ E.jsxs("div", { style: { display: "grid", gridTemplateColumns: "150px 1fr", rowGap: 8, alignItems: "center" }, children: [
          d.map((V) => {
            var tt;
            const P = ((tt = u.members[V.entity_id]) == null ? void 0 : tt.segments) ?? [];
            return [
              /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 }, children: [
                /* @__PURE__ */ E.jsx("span", { className: "l3-avatar", style: { "--c": Xi(m.indexOf(V)), backgroundColor: Xi(m.indexOf(V)), backgroundImage: V.picture ? `url(${V.picture})` : void 0, width: 26, height: 26 }, children: V.picture ? "" : zb(V.name) }),
                /* @__PURE__ */ E.jsx("span", { style: { fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: V.name.split(" ")[0] })
              ] }, V.entity_id + "n"),
              /* @__PURE__ */ E.jsx("div", { style: { position: "relative", height: 24, borderRadius: 8, background: "var(--line)", overflow: "hidden" }, children: P.map((J) => {
                const st = Math.max(0, (J.start - u.start) / Y) * 100, Yt = (Math.min(J.end, u.end) - Math.max(J.start, u.start)) / Y * 100, Gt = J.type === "stay" ? J.label : `${J.from ?? "?"} → ${J.to ?? "…"}`, $ = `${V.name}: ${Gt} (${Rl(J.start, x)}–${Rl(J.end, x)}, ${jl(J.end - J.start)})`;
                return /* @__PURE__ */ E.jsx(
                  "div",
                  {
                    onMouseEnter: () => j($),
                    onMouseLeave: () => j(null),
                    style: {
                      position: "absolute",
                      left: `${st}%`,
                      width: `${Math.max(Yt, 0.4)}%`,
                      top: 0,
                      bottom: 0,
                      background: J.type === "stay" ? kv(J.label) : "repeating-linear-gradient(135deg, var(--accent) 0 5px, color-mix(in srgb, var(--accent) 45%, transparent) 5px 10px)",
                      opacity: J.type === "stay" ? 0.85 : 1
                    }
                  },
                  J.start
                );
              }) }, V.entity_id + "b")
            ];
          }),
          /* @__PURE__ */ E.jsx("div", {}),
          /* @__PURE__ */ E.jsx("div", { style: { position: "relative", height: 16 }, children: T.map((V) => /* @__PURE__ */ E.jsxs("span", { className: "l3-muted", style: { position: "absolute", left: `${V / 24 * 100}%`, transform: "translateX(-50%)", fontSize: 11 }, children: [
            String(V).padStart(2, "0"),
            ":00"
          ] }, V)) })
        ] }),
        /* @__PURE__ */ E.jsx("div", { className: "l3-muted", style: { fontSize: 12, minHeight: 18, marginTop: 6 }, children: A ?? "Hover a block for details" }),
        /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }, children: [
          ht.map((V) => /* @__PURE__ */ E.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }, children: [
            /* @__PURE__ */ E.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: kv(V) } }),
            V
          ] }, V)),
          /* @__PURE__ */ E.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }, children: [
            /* @__PURE__ */ E.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "repeating-linear-gradient(135deg, var(--accent) 0 3px, transparent 3px 6px)", border: "1px solid var(--accent)" } }),
            "Travelling"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ E.jsxs("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }, children: [
      /* @__PURE__ */ E.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ E.jsxs("div", { style: { fontWeight: 650, marginBottom: 8 }, children: [
          /* @__PURE__ */ E.jsx(Te, { icon: rb, style: { marginRight: 8, color: "var(--accent)" } }),
          "Together"
        ] }),
        at.length === 0 && /* @__PURE__ */ E.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "Nobody crossed paths for 15 minutes or more." }),
        at.map((V) => /* @__PURE__ */ E.jsxs("div", { style: { padding: "8px 0", borderTop: "1px solid var(--line)" }, children: [
          /* @__PURE__ */ E.jsx("div", { style: { fontSize: 14, fontWeight: 550 }, children: V.members.map((P) => k(P).split(" ")[0]).join(", ") }),
          /* @__PURE__ */ E.jsxs("div", { className: "l3-muted", style: { fontSize: 12.5 }, children: [
            V.label,
            " · ",
            Rl(V.start, x),
            "–",
            Rl(V.end, x),
            " · ",
            jl(V.end - V.start)
          ] })
        ] }, V.start + V.label))
      ] }),
      /* @__PURE__ */ E.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ E.jsx("div", { style: { fontWeight: 650, marginBottom: 8 }, children: "Activity" }),
        q.length === 0 && /* @__PURE__ */ E.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "No arrivals or departures." }),
        q.map((V, P) => /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderTop: "1px solid var(--line)", fontSize: 13.5 }, children: [
          /* @__PURE__ */ E.jsx("span", { className: "l3-muted", style: { width: 44, fontVariantNumeric: "tabular-nums" }, children: Rl(V.ts, x) }),
          /* @__PURE__ */ E.jsx(Te, { icon: V.out ? eb : ab, className: "l3-muted" }),
          /* @__PURE__ */ E.jsxs("span", { children: [
            /* @__PURE__ */ E.jsx("b", { style: { fontWeight: 600 }, children: k(V.id).split(" ")[0] }),
            " ",
            V.text
          ] })
        ] }, P))
      ] })
    ] })
  ] });
}
function Ab({ hass: u, groupId: m, members: d }) {
  const [p, _] = xt.useState(null), [x, A] = xt.useState(null), [j, Z] = xt.useState(90), [k, Y] = xt.useState({}), T = xt.useCallback(() => {
    _(null), u.callWS({ type: "life360_history/places", days: j, group_id: m }).then((P) => _(P.places)).catch((P) => A((P == null ? void 0 : P.message) ?? String(P)));
  }, [u, j, m]);
  xt.useEffect(T, [T]);
  const q = async (P, tt) => {
    const J = (k[tt] ?? "").trim();
    J && (await u.callWS({ type: "life360_history/save_place", name: J, lat: P.lat, lon: P.lon }), Y((st) => ({ ...st, [tt]: "" })), T());
  }, at = async (P) => {
    await u.callWS({ type: "life360_history/delete_place", lat: P.lat, lon: P.lon }), T();
  }, ht = (P) => {
    var tt;
    return ((tt = d.find((J) => J.entity_id === P)) == null ? void 0 : tt.name.split(" ")[0]) ?? P;
  }, V = Math.max(1, ...(p ?? []).map((P) => P.total_s));
  return /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 900, margin: "0 auto" }, children: [
    /* @__PURE__ */ E.jsx("div", { style: { display: "flex", gap: 6 }, children: [30, 90, 365].map((P) => /* @__PURE__ */ E.jsx("button", { className: "l3-btn", "data-active": P === j, onClick: () => Z(P), children: P === 365 ? "12 months" : `${P} days` }, P)) }),
    /* @__PURE__ */ E.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "Places where people spent time, grouped by location. Give one a name and it is used everywhere (map, day view, stats)." }),
    x && /* @__PURE__ */ E.jsx("div", { className: "l3-card", style: { padding: 16, color: "#f87171" }, children: x }),
    !p && !x && /* @__PURE__ */ E.jsx("div", { className: "l3-muted", children: "Finding places…" }),
    (p == null ? void 0 : p.length) === 0 && /* @__PURE__ */ E.jsx("div", { className: "l3-card l3-muted", style: { padding: 16 }, children: "No place has been visited more than once yet. Come back once there is more history." }),
    p == null ? void 0 : p.map((P, tt) => /* @__PURE__ */ E.jsxs("div", { className: "l3-card", style: { padding: 14 }, children: [
      /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
        /* @__PURE__ */ E.jsx(Te, { icon: A0, style: { color: P.named ? "var(--accent)" : "var(--muted)" } }),
        /* @__PURE__ */ E.jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ E.jsx("div", { style: { fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: P.label }),
          /* @__PURE__ */ E.jsxs("div", { className: "l3-muted", style: { fontSize: 12 }, children: [
            jl(P.total_s),
            " · ",
            P.visits,
            " visits · ",
            P.members.slice(0, 4).map(ht).join(", "),
            P.members.length > 4 ? ` +${P.members.length - 4}` : ""
          ] })
        ] }),
        P.named && /* @__PURE__ */ E.jsx("button", { className: "l3-btn l3-icon", title: "Remove name", onClick: () => at(P), children: /* @__PURE__ */ E.jsx(Te, { icon: mb }) })
      ] }),
      /* @__PURE__ */ E.jsx("div", { style: { height: 4, borderRadius: 4, background: "var(--line)", margin: "10px 0" }, children: /* @__PURE__ */ E.jsx("div", { style: { height: 4, borderRadius: 4, width: `${P.total_s / V * 100}%`, background: "var(--accent)" } }) }),
      /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", gap: 8 }, children: [
        /* @__PURE__ */ E.jsx(
          "input",
          {
            className: "l3-input",
            style: { flex: 1 },
            placeholder: P.named ? "Rename…" : "Name this place…",
            value: k[tt] ?? "",
            onChange: (J) => Y((st) => ({ ...st, [tt]: J.target.value })),
            onKeyDown: (J) => J.key === "Enter" && q(P, tt)
          }
        ),
        /* @__PURE__ */ E.jsx("button", { className: "l3-btn l3-icon", disabled: !(k[tt] ?? "").trim(), onClick: () => q(P, tt), children: /* @__PURE__ */ E.jsx(Te, { icon: gb }) })
      ] })
    ] }, `${P.lat},${P.lon}`))
  ] });
}
const Pv = [60, 300, 900, 1800];
function Ob({ hass: u }) {
  var S;
  const [m, d] = xt.useState(null), [p, _] = xt.useState("map"), [x, A] = xt.useState("all"), [j, Z] = xt.useState(xs(/* @__PURE__ */ new Date())), [k, Y] = xt.useState(null), [T, q] = xt.useState(null), [at, ht] = xt.useState(/* @__PURE__ */ new Set()), [V, P] = xt.useState(0), [tt, J] = xt.useState(!1), [st, Yt] = xt.useState(Pv[1]), [Gt, $] = xt.useState(!1), [nt, pt] = xt.useState(() => window.innerHeight > 720), [$t, me] = xt.useState(null), jt = ((S = u.themes) == null ? void 0 : S.darkMode) ?? !0;
  xt.useEffect(() => {
    u.callWS({ type: "life360_history/overview" }).then((z) => {
      d(z);
      const H = z.groups.find((W) => W.name.toLowerCase() === "family");
      A((H == null ? void 0 : H.id) ?? z.default_group);
    }).catch((z) => q((z == null ? void 0 : z.message) ?? String(z)));
  }, [u]);
  const At = (m == null ? void 0 : m.groups.find((z) => z.id === x)) ?? null, pe = xt.useMemo(() => (m == null ? void 0 : m.members) ?? [], [m]), ce = xt.useMemo(() => pe.filter((z) => At == null ? void 0 : At.entity_ids.includes(z.entity_id)), [pe, At]), oe = xt.useMemo(() => new Set(ce.map((z) => z.entity_id).filter((z) => !at.has(z))), [ce, at]);
  xt.useEffect(() => {
    if (!m || !At) return;
    let z = !0;
    return J(!1), u.callWS({ type: "life360_history/day", date: j, group_id: x }).then((H) => {
      if (!z) return;
      Y(H);
      const W = m.now;
      P(W >= H.start && W < H.end ? W : H.end - 1);
    }).catch((H) => z && q((H == null ? void 0 : H.message) ?? String(H))), () => {
      z = !1;
    };
  }, [u, m, At, x, j]);
  const F = xt.useRef(0);
  xt.useEffect(() => {
    if (!tt || !k) return;
    let z = performance.now();
    const H = (W) => {
      const bt = (W - z) / 1e3;
      z = W, P((Mt) => {
        const Dt = Mt + bt * st;
        return Dt >= k.end - 1 ? (J(!1), k.end - 1) : Dt;
      }), F.current = requestAnimationFrame(H);
    };
    return F.current = requestAnimationFrame(H), () => cancelAnimationFrame(F.current);
  }, [tt, st, k]);
  const mt = xt.useCallback((z) => ht((H) => {
    const W = new Set(H);
    return W.has(z) ? W.delete(z) : W.add(z), W;
  }), []);
  if (T) return /* @__PURE__ */ E.jsxs("div", { className: "l3-root", style: { padding: 24, color: "#f87171" }, children: [
    "Could not load: ",
    T
  ] });
  if (!m) return /* @__PURE__ */ E.jsx("div", { className: "l3-root l3-muted", style: { padding: 24 }, children: "Loading…" });
  const I = m.time_zone, Pt = ce.flatMap(
    (z) => {
      var H;
      return (((H = k == null ? void 0 : k.members[z.entity_id]) == null ? void 0 : H.segments) ?? []).filter((W) => W.type === "trip" && oe.has(z.entity_id)).map((W) => ({ m: z, s: W }));
    }
  ).sort((z, H) => z.s.start - H.s.start), it = xs(/* @__PURE__ */ new Date()), Ct = k ? k.end - k.start : 1, ne = (/* @__PURE__ */ new Date(j + "T12:00:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }), se = (z) => z.split(" ").map((H) => H[0]).slice(0, 2).join("").toUpperCase();
  return /* @__PURE__ */ E.jsxs("div", { className: "l3-root", children: [
    p === "map" && /* @__PURE__ */ E.jsx(Sb, { day: k, members: pe, visible: oe, t: V, focus: $t, dark: jt }),
    /* @__PURE__ */ E.jsxs("div", { className: "l3-glass", style: { position: "absolute", top: 16, left: 16, right: 16, zIndex: 1e3, display: "flex", alignItems: "center", gap: 10, padding: "8px 10px 8px 16px", flexWrap: "wrap" }, children: [
      p === "map" && /* @__PURE__ */ E.jsx("button", { className: "l3-btn l3-icon", "data-active": nt, onClick: () => pt((z) => !z), title: "People and trips", children: /* @__PURE__ */ E.jsx(Te, { icon: nb }) }),
      /* @__PURE__ */ E.jsx("div", { style: { fontWeight: 700, letterSpacing: "-.01em" }, children: "Life360 History" }),
      /* @__PURE__ */ E.jsxs("label", { style: { position: "relative", display: "inline-flex", alignItems: "center", marginLeft: 8 }, children: [
        /* @__PURE__ */ E.jsx(Te, { icon: ib, className: "l3-muted", style: { position: "absolute", left: 12, pointerEvents: "none", fontSize: 12 } }),
        /* @__PURE__ */ E.jsx("select", { className: "l3-select", style: { paddingLeft: 32 }, value: x, onChange: (z) => {
          A(z.target.value), ht(/* @__PURE__ */ new Set());
        }, children: m.groups.map((z) => /* @__PURE__ */ E.jsxs("option", { value: z.id, children: [
          z.name,
          " · ",
          z.entity_ids.length
        ] }, z.id)) })
      ] }),
      /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", gap: 6, marginLeft: 4 }, children: [
        /* @__PURE__ */ E.jsxs("button", { className: "l3-btn", "data-active": p === "map", onClick: () => _("map"), children: [
          /* @__PURE__ */ E.jsx(Te, { icon: ob }),
          "Map"
        ] }),
        /* @__PURE__ */ E.jsxs("button", { className: "l3-btn", "data-active": p === "day", onClick: () => _("day"), children: [
          /* @__PURE__ */ E.jsx(Te, { icon: fb }),
          "Day"
        ] }),
        /* @__PURE__ */ E.jsxs("button", { className: "l3-btn", "data-active": p === "stats", onClick: () => _("stats"), children: [
          /* @__PURE__ */ E.jsx(Te, { icon: pb }),
          "Stats"
        ] }),
        /* @__PURE__ */ E.jsxs("button", { className: "l3-btn", "data-active": p === "places", onClick: () => _("places"), children: [
          /* @__PURE__ */ E.jsx(Te, { icon: A0 }),
          "Places"
        ] })
      ] }),
      /* @__PURE__ */ E.jsxs(
        "button",
        {
          className: "l3-btn",
          style: { marginLeft: "auto" },
          title: "Ask Life360 for fresh locations (shown for about a minute)",
          disabled: Gt,
          onClick: async () => {
            $(!0);
            try {
              await u.callWS({ type: "life360_history/refresh", entity_ids: [...oe].slice(0, 25) });
            } finally {
              setTimeout(() => $(!1), 15e3);
            }
          },
          children: [
            /* @__PURE__ */ E.jsx(Te, { icon: ub, spin: Gt }),
            Gt ? "Asked" : "Refresh now"
          ]
        }
      ),
      /* @__PURE__ */ E.jsxs("div", { className: "l3-muted", style: { fontSize: 12 }, children: [
        m.fix_count.toLocaleString(),
        " reports",
        m.bounds ? ` since ${bb(m.bounds[0], I)}` : ""
      ] })
    ] }),
    p === "stats" ? /* @__PURE__ */ E.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ E.jsx(wb, { hass: u, groupId: x, members: pe, groupEntities: (At == null ? void 0 : At.entity_ids) ?? [] }) }) : p === "day" ? /* @__PURE__ */ E.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ E.jsx(Eb, { day: k, members: pe, groupMembers: ce, date: j, setDate: Z, tz: I }) }) : p === "places" ? /* @__PURE__ */ E.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ E.jsx(Ab, { hass: u, groupId: x, members: pe }) }) : /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
      nt && /* @__PURE__ */ E.jsxs("div", { className: "l3-glass l3-scroll", style: { position: "absolute", top: 78, left: 16, bottom: 112, width: 316, zIndex: 900, display: "flex", flexDirection: "column", overflow: "auto", padding: 10 }, children: [
        /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, padding: 2 }, children: [
          /* @__PURE__ */ E.jsx("button", { className: "l3-btn l3-icon", onClick: () => Z(Qo(j, -1)), children: /* @__PURE__ */ E.jsx(Te, { icon: O0 }) }),
          /* @__PURE__ */ E.jsxs("label", { style: { flex: 1, textAlign: "center", position: "relative", cursor: "pointer" }, children: [
            /* @__PURE__ */ E.jsx("div", { style: { fontWeight: 650, fontSize: 14 }, children: j === it ? "Today" : ne.split(" ")[0] }),
            /* @__PURE__ */ E.jsx("div", { className: "l3-muted", style: { fontSize: 11 }, children: ne.split(" ").slice(1).join(" ") }),
            /* @__PURE__ */ E.jsx(
              "input",
              {
                type: "date",
                value: j,
                max: it,
                onChange: (z) => z.target.value && Z(z.target.value),
                style: { position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%" }
              }
            )
          ] }),
          /* @__PURE__ */ E.jsx("button", { className: "l3-btn l3-icon", disabled: j >= it, onClick: () => Z(Qo(j, 1)), children: /* @__PURE__ */ E.jsx(Te, { icon: M0 }) })
        ] }),
        /* @__PURE__ */ E.jsx("div", { className: "l3-section", children: "People" }),
        ce.map((z) => {
          var Mt;
          const H = pe.indexOf(z), W = ((Mt = k == null ? void 0 : k.members[z.entity_id]) == null ? void 0 : Mt.fixes.length) ?? 0, bt = !oe.has(z.entity_id);
          return /* @__PURE__ */ E.jsxs("button", { className: "l3-row", onClick: () => mt(z.entity_id), children: [
            /* @__PURE__ */ E.jsx("span", { className: "l3-avatar", "data-off": bt, style: { "--c": Xi(H), backgroundColor: Xi(H), backgroundImage: z.picture ? `url(${z.picture})` : void 0 }, children: z.picture ? "" : se(z.name) }),
            /* @__PURE__ */ E.jsx("span", { style: { flex: 1, minWidth: 0, opacity: bt ? 0.45 : 1 }, children: /* @__PURE__ */ E.jsx("span", { style: { display: "block", fontSize: 14, fontWeight: 550, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: z.name }) }),
            /* @__PURE__ */ E.jsx("span", { className: "l3-pill", children: W ? `${W}` : "none" })
          ] }, z.entity_id);
        }),
        /* @__PURE__ */ E.jsx("div", { className: "l3-section", children: "Trips" }),
        Pt.length === 0 && /* @__PURE__ */ E.jsx("div", { className: "l3-muted", style: { padding: "4px 12px 12px", fontSize: 13 }, children: "Nothing on the move this day." }),
        Pt.map(({ m: z, s: H }) => /* @__PURE__ */ E.jsxs(
          "button",
          {
            className: "l3-row",
            style: { alignItems: "flex-start" },
            onClick: () => {
              P(H.start);
              const W = H.points[0];
              W && me({ lat: W[1], lon: W[2] });
            },
            children: [
              /* @__PURE__ */ E.jsx("span", { className: "l3-avatar", style: { "--c": Xi(pe.indexOf(z)), backgroundColor: "color-mix(in srgb, var(--c) 30%, transparent)", width: "2rem", height: "2rem", boxShadow: "none" }, children: /* @__PURE__ */ E.jsx(Te, { icon: H.driving ? hb : lb }) }),
              /* @__PURE__ */ E.jsxs("span", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ E.jsxs("span", { style: { display: "flex", justifyContent: "space-between", fontSize: 13.5, fontWeight: 550 }, children: [
                  /* @__PURE__ */ E.jsx("span", { children: z.name.split(" ")[0] }),
                  /* @__PURE__ */ E.jsx("span", { className: "l3-muted", style: { fontWeight: 400 }, children: Rl(H.start, I) })
                ] }),
                /* @__PURE__ */ E.jsxs("span", { className: "l3-muted", style: { display: "block", fontSize: 12 }, children: [
                  H.from ?? "?",
                  " → ",
                  H.to ?? "on the move"
                ] }),
                /* @__PURE__ */ E.jsxs("span", { className: "l3-muted", style: { display: "block", fontSize: 11.5 }, children: [
                  gs(H.distance_m),
                  " · ",
                  jl(H.end - H.start),
                  H.sparse ? " · estimated" : ""
                ] })
              ] })
            ]
          },
          z.entity_id + H.start
        ))
      ] }),
      /* @__PURE__ */ E.jsxs("div", { className: "l3-glass", style: { position: "absolute", left: 16, right: 16, bottom: 16, zIndex: 900, display: "flex", alignItems: "center", gap: 12, padding: "10px 16px 10px 12px" }, children: [
        /* @__PURE__ */ E.jsx("button", { className: "l3-btn l3-play", onClick: () => J((z) => !z), children: /* @__PURE__ */ E.jsx(Te, { icon: tt ? sb : db }) }),
        /* @__PURE__ */ E.jsx("button", { className: "l3-btn l3-icon", onClick: () => k && P(k.start), title: "Back to midnight", children: /* @__PURE__ */ E.jsx(Te, { icon: cb }) }),
        /* @__PURE__ */ E.jsxs("div", { className: "l3-track", children: [
          /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", left: 0, right: 0, top: "50%", height: 6, transform: "translateY(-50%)", borderRadius: 6, background: "var(--line)" } }),
          k && Pt.map(({ m: z, s: H }) => /* @__PURE__ */ E.jsx("div", { className: "seg", style: { left: `${(H.start - k.start) / Ct * 100}%`, width: `${Math.max(0.6, (H.end - H.start) / Ct * 100)}%`, background: Xi(pe.indexOf(z)) } }, z.entity_id + H.start)),
          k && /* @__PURE__ */ E.jsx("div", { className: "seg", style: { left: 0, width: `${Math.min(100, (V - k.start) / Ct * 100)}%`, background: "color-mix(in srgb, var(--accent) 35%, transparent)", height: 6 } }),
          /* @__PURE__ */ E.jsx("input", { type: "range", className: "l3-range", min: (k == null ? void 0 : k.start) ?? 0, max: ((k == null ? void 0 : k.end) ?? 1) - 1, step: 30, value: V, onChange: (z) => {
            J(!1), P(Number(z.target.value));
          } })
        ] }),
        /* @__PURE__ */ E.jsx("div", { style: { width: 52, textAlign: "right", fontWeight: 650, fontVariantNumeric: "tabular-nums", fontSize: 15 }, children: Rl(V, I) }),
        /* @__PURE__ */ E.jsx("select", { className: "l3-select", value: st, onChange: (z) => Yt(Number(z.target.value)), title: "Playback speed", children: Pv.map((z) => /* @__PURE__ */ E.jsxs("option", { value: z, children: [
          z / 60,
          "×min"
        ] }, z)) })
      ] })
    ] })
  ] });
}
const qv = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.visible{visibility:visible}.absolute{position:absolute}.relative{position:relative}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.table-row{display:table-row}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.border{border-style:var(--tw-border-style);border-width:1px}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}:host{all:initial;height:100%;display:block}.l3-root{--bg:var(--primary-background-color,#0b0f17);--fg:var(--primary-text-color,#eef1f6);--muted:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--muted:color-mix(in srgb, var(--fg) 58%, transparent)}}.l3-root{--accent:var(--primary-color,#4f8cff);--glass:var(--bg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--glass:color-mix(in srgb, var(--bg) 62%, transparent)}}.l3-root{--glass-solid:var(--bg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--glass-solid:color-mix(in srgb, var(--bg) 88%, var(--fg) 4%)}}.l3-root{--line:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--line:color-mix(in srgb, var(--fg) 12%, transparent)}}.l3-root{height:calc(100vh - var(--header-height,56px));background:var(--bg);min-height:420px;color:var(--fg);-webkit-font-smoothing:antialiased;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;position:relative;overflow:hidden}.l3-root *{border-color:var(--line);box-sizing:border-box}.l3-map{position:absolute;top:0;right:0;bottom:0;left:0}.l3-glass{background:var(--glass);-webkit-backdrop-filter:blur(22px)saturate(1.6);border:1px solid var(--line);box-shadow:0 10px 40px -12px #0000008c,inset 0 1px 0 var(--fg);border-radius:1.25rem}@supports (color:color-mix(in lab,red,red)){.l3-glass{box-shadow:0 10px 40px -12px #0000008c,inset 0 1px color-mix(in srgb,var(--fg) 8%,transparent)}}.l3-page{padding:5.25rem 1.25rem 1.25rem;position:absolute;top:0;right:0;bottom:0;left:0;overflow:auto}.l3-card{background:var(--glass-solid);border:1px solid var(--line);border-radius:1.25rem}.l3-muted{color:var(--muted)}.l3-btn{border:1px solid var(--line);background:var(--fg);border-radius:999px;justify-content:center;align-items:center;gap:.45rem;height:2.25rem;padding:0 .85rem;display:inline-flex}@supports (color:color-mix(in lab,red,red)){.l3-btn{background:color-mix(in srgb,var(--fg) 6%,transparent)}}.l3-btn{color:var(--fg);cursor:pointer;font-size:.85rem;font-weight:500;transition:background .15s,transform .1s}.l3-btn:hover{background:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-btn:hover{background:color-mix(in srgb,var(--fg) 12%,transparent)}}.l3-btn:active{transform:scale(.96)}.l3-btn:disabled{opacity:.35;cursor:default}.l3-btn[data-active=true]{background:var(--accent);color:#fff;box-shadow:0 4px 18px -4px var(--accent);border-color:#0000}.l3-icon{width:2.25rem;padding:0}.l3-play{background:var(--accent);color:#fff;width:2.75rem;height:2.75rem;box-shadow:0 6px 20px -4px var(--accent);border-color:#0000;padding:0}.l3-play:hover{background:var(--accent);filter:brightness(1.1)}.l3-select,.l3-input{background:var(--fg);height:2.25rem}@supports (color:color-mix(in lab,red,red)){.l3-select,.l3-input{background:color-mix(in srgb,var(--fg) 6%,transparent)}}.l3-select,.l3-input{color:var(--fg);border:1px solid var(--line);color-scheme:light dark;border-radius:999px;outline:none;padding:0 .9rem;font-size:.85rem;font-weight:500}.l3-select option{background:var(--bg);color:var(--fg)}.l3-select:focus,.l3-input:focus{border-color:var(--accent)}.l3-row{text-align:left;cursor:pointer;border-radius:.9rem;align-items:center;gap:.65rem;width:100%;padding:.55rem .6rem;transition:background .12s;display:flex}.l3-row:hover{background:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-row:hover{background:color-mix(in srgb,var(--fg) 7%,transparent)}}.l3-avatar{color:#fff;width:2rem;height:2rem;box-shadow:0 0 0 2px var(--c);background-position:50%;background-size:cover;border-radius:50%;flex:none;place-items:center;font-size:.72rem;font-weight:700;display:grid;position:relative}.l3-avatar[data-off=true]{filter:grayscale();opacity:.45}.l3-pill{background:var(--fg);border-radius:999px;padding:.1rem .5rem;font-size:.7rem}@supports (color:color-mix(in lab,red,red)){.l3-pill{background:color-mix(in srgb,var(--fg) 10%,transparent)}}.l3-pill{color:var(--muted)}.l3-section{letter-spacing:.09em;text-transform:uppercase;color:var(--muted);padding:.9rem .75rem .3rem;font-size:.68rem;font-weight:600}.l3-scroll::-webkit-scrollbar{width:6px}.l3-scroll::-webkit-scrollbar-thumb{background:var(--line);border-radius:6px}.l3-track{flex:1;align-items:center;height:2.75rem;display:flex;position:relative}.l3-track .seg{border-radius:6px;height:6px;position:absolute;top:50%;transform:translateY(-50%)}.l3-range{-webkit-appearance:none;-moz-appearance:none;appearance:none;cursor:pointer;background:0 0;width:100%;height:2.75rem;margin:0;position:relative}.l3-range::-webkit-slider-runnable-track{background:0 0;height:2.75rem}.l3-range::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;box-shadow:0 0 0 4px var(--accent),0 2px 8px #00000080;background:#fff;border-radius:50%;margin-top:13px}@supports (color:color-mix(in lab,red,red)){.l3-range::-webkit-slider-thumb{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 55%,transparent),0 2px 8px #00000080}}.l3-range::-moz-range-track{background:0 0}.l3-range::-moz-range-thumb{width:18px;height:18px;box-shadow:0 0 0 4px var(--accent);background:#fff;border:0;border-radius:50%}@supports (color:color-mix(in lab,red,red)){.l3-range::-moz-range-thumb{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 55%,transparent)}}.l3-stat{background:var(--glass-solid);border:1px solid var(--line);border-radius:1.1rem;padding:1rem 1.1rem}.l3-stat b{letter-spacing:-.02em;font-size:1.6rem;font-weight:700;line-height:1.1;display:block}.leaflet-container{background:#10151f;font-family:inherit}.leaflet-control-zoom{overflow:hidden;border:1px solid var(--line)!important;box-shadow:none!important;border-radius:999px!important}.leaflet-control-zoom a{background:var(--glass-solid)!important;color:var(--fg)!important;border-color:var(--line)!important}.leaflet-control-attribution{font-size:10px;color:var(--muted)!important;background:0 0!important}.leaflet-control-attribution a{color:var(--muted)!important}.l3-pin{border:3px solid var(--c);background-position:50%;background-size:cover;background-color:var(--c);color:#fff;width:34px;height:34px;box-shadow:0 0 0 6px var(--c),0 4px 14px #0009;border-radius:50%;place-items:center;font:700 12px Inter,system-ui;display:grid}@supports (color:color-mix(in lab,red,red)){.l3-pin{box-shadow:0 0 0 6px color-mix(in srgb,var(--c) 28%,transparent),0 4px 14px #0009}}.leaflet-bottom.leaflet-right .leaflet-control-zoom{margin:0 16px 100px 0}.leaflet-bottom.leaflet-right .leaflet-control-attribution{margin-bottom:84px}.l3-card td{padding:10px 12px}.l3-tiles-dark{filter:invert()hue-rotate(180deg)brightness(.88)contrast(.92)saturate(.55)}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}', Mb = '.leaflet-pane,.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-tile-container,.leaflet-pane>svg,.leaflet-pane>canvas,.leaflet-zoom-box,.leaflet-image-layer,.leaflet-layer{position:absolute;left:0;top:0}.leaflet-container{overflow:hidden}.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-user-drag:none}.leaflet-tile::selection{background:transparent}.leaflet-safari .leaflet-tile{image-rendering:-webkit-optimize-contrast}.leaflet-safari .leaflet-tile-container{width:1600px;height:1600px;-webkit-transform-origin:0 0}.leaflet-marker-icon,.leaflet-marker-shadow{display:block}.leaflet-container .leaflet-overlay-pane svg{max-width:none!important;max-height:none!important}.leaflet-container .leaflet-marker-pane img,.leaflet-container .leaflet-shadow-pane img,.leaflet-container .leaflet-tile-pane img,.leaflet-container img.leaflet-image-layer,.leaflet-container .leaflet-tile{max-width:none!important;max-height:none!important;width:auto;padding:0}.leaflet-container img.leaflet-tile{mix-blend-mode:plus-lighter}.leaflet-container.leaflet-touch-zoom{-ms-touch-action:pan-x pan-y;touch-action:pan-x pan-y}.leaflet-container.leaflet-touch-drag{-ms-touch-action:pinch-zoom;touch-action:none;touch-action:pinch-zoom}.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom{-ms-touch-action:none;touch-action:none}.leaflet-container{-webkit-tap-highlight-color:transparent}.leaflet-container a{-webkit-tap-highlight-color:rgba(51,181,229,.4)}.leaflet-tile{filter:inherit;visibility:hidden}.leaflet-tile-loaded{visibility:inherit}.leaflet-zoom-box{width:0;height:0;-moz-box-sizing:border-box;box-sizing:border-box;z-index:800}.leaflet-overlay-pane svg{-moz-user-select:none}.leaflet-pane{z-index:400}.leaflet-tile-pane{z-index:200}.leaflet-overlay-pane{z-index:400}.leaflet-shadow-pane{z-index:500}.leaflet-marker-pane{z-index:600}.leaflet-tooltip-pane{z-index:650}.leaflet-popup-pane{z-index:700}.leaflet-map-pane canvas{z-index:100}.leaflet-map-pane svg{z-index:200}.leaflet-vml-shape{width:1px;height:1px}.lvml{behavior:url(#default#VML);display:inline-block;position:absolute}.leaflet-control{position:relative;z-index:800;pointer-events:visiblePainted;pointer-events:auto}.leaflet-top,.leaflet-bottom{position:absolute;z-index:1000;pointer-events:none}.leaflet-top{top:0}.leaflet-right{right:0}.leaflet-bottom{bottom:0}.leaflet-left{left:0}.leaflet-control{float:left;clear:both}.leaflet-right .leaflet-control{float:right}.leaflet-top .leaflet-control{margin-top:10px}.leaflet-bottom .leaflet-control{margin-bottom:10px}.leaflet-left .leaflet-control{margin-left:10px}.leaflet-right .leaflet-control{margin-right:10px}.leaflet-fade-anim .leaflet-popup{opacity:0;-webkit-transition:opacity .2s linear;-moz-transition:opacity .2s linear;transition:opacity .2s linear}.leaflet-fade-anim .leaflet-map-pane .leaflet-popup{opacity:1}.leaflet-zoom-animated{-webkit-transform-origin:0 0;-ms-transform-origin:0 0;transform-origin:0 0}svg.leaflet-zoom-animated{will-change:transform}.leaflet-zoom-anim .leaflet-zoom-animated{-webkit-transition:-webkit-transform .25s cubic-bezier(0,0,.25,1);-moz-transition:-moz-transform .25s cubic-bezier(0,0,.25,1);transition:transform .25s cubic-bezier(0,0,.25,1)}.leaflet-zoom-anim .leaflet-tile,.leaflet-pan-anim .leaflet-tile{-webkit-transition:none;-moz-transition:none;transition:none}.leaflet-zoom-anim .leaflet-zoom-hide{visibility:hidden}.leaflet-interactive{cursor:pointer}.leaflet-grab{cursor:-webkit-grab;cursor:-moz-grab;cursor:grab}.leaflet-crosshair,.leaflet-crosshair .leaflet-interactive{cursor:crosshair}.leaflet-popup-pane,.leaflet-control{cursor:auto}.leaflet-dragging .leaflet-grab,.leaflet-dragging .leaflet-grab .leaflet-interactive,.leaflet-dragging .leaflet-marker-draggable{cursor:move;cursor:-webkit-grabbing;cursor:-moz-grabbing;cursor:grabbing}.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer,.leaflet-pane>svg path,.leaflet-tile-container{pointer-events:none}.leaflet-marker-icon.leaflet-interactive,.leaflet-image-layer.leaflet-interactive,.leaflet-pane>svg path.leaflet-interactive,svg.leaflet-image-layer.leaflet-interactive path{pointer-events:visiblePainted;pointer-events:auto}.leaflet-container{background:#ddd;outline-offset:1px}.leaflet-container a{color:#0078a8}.leaflet-zoom-box{border:2px dotted #38f;background:#ffffff80}.leaflet-container{font-family:Helvetica Neue,Arial,Helvetica,sans-serif;font-size:12px;font-size:.75rem;line-height:1.5}.leaflet-bar{box-shadow:0 1px 5px #000000a6;border-radius:4px}.leaflet-bar a{background-color:#fff;border-bottom:1px solid #ccc;width:26px;height:26px;line-height:26px;display:block;text-align:center;text-decoration:none;color:#000}.leaflet-bar a,.leaflet-control-layers-toggle{background-position:50% 50%;background-repeat:no-repeat;display:block}.leaflet-bar a:hover,.leaflet-bar a:focus{background-color:#f4f4f4}.leaflet-bar a:first-child{border-top-left-radius:4px;border-top-right-radius:4px}.leaflet-bar a:last-child{border-bottom-left-radius:4px;border-bottom-right-radius:4px;border-bottom:none}.leaflet-bar a.leaflet-disabled{cursor:default;background-color:#f4f4f4;color:#bbb}.leaflet-touch .leaflet-bar a{width:30px;height:30px;line-height:30px}.leaflet-touch .leaflet-bar a:first-child{border-top-left-radius:2px;border-top-right-radius:2px}.leaflet-touch .leaflet-bar a:last-child{border-bottom-left-radius:2px;border-bottom-right-radius:2px}.leaflet-control-zoom-in,.leaflet-control-zoom-out{font:700 18px Lucida Console,Monaco,monospace;text-indent:1px}.leaflet-touch .leaflet-control-zoom-in,.leaflet-touch .leaflet-control-zoom-out{font-size:22px}.leaflet-control-layers{box-shadow:0 1px 5px #0006;background:#fff;border-radius:5px}.leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAQAAAADQ4RFAAACf0lEQVR4AY1UM3gkARTePdvdoTxXKc+qTl3aU5U6b2Kbkz3Gtq3Zw6ziLGNPzrYx7946Tr6/ee/XeCQ4D3ykPtL5tHno4n0d/h3+xfuWHGLX81cn7r0iTNzjr7LrlxCqPtkbTQEHeqOrTy4Yyt3VCi/IOB0v7rVC7q45Q3Gr5K6jt+3Gl5nCoDD4MtO+j96Wu8atmhGqcNGHObuf8OM/x3AMx38+4Z2sPqzCxRFK2aF2e5Jol56XTLyggAMTL56XOMoS1W4pOyjUcGGQdZxU6qRh7B9Zp+PfpOFlqt0zyDZckPi1ttmIp03jX8gyJ8a/PG2yutpS/Vol7peZIbZcKBAEEheEIAgFbDkz5H6Zrkm2hVWGiXKiF4Ycw0RWKdtC16Q7qe3X4iOMxruonzegJzWaXFrU9utOSsLUmrc0YjeWYjCW4PDMADElpJSSQ0vQvA1Tm6/JlKnqFs1EGyZiFCqnRZTEJJJiKRYzVYzJck2Rm6P4iH+cmSY0YzimYa8l0EtTODFWhcMIMVqdsI2uiTvKmTisIDHJ3od5GILVhBCarCfVRmo4uTjkhrhzkiBV7SsaqS+TzrzM1qpGGUFt28pIySQHR6h7F6KSwGWm97ay+Z+ZqMcEjEWebE7wxCSQwpkhJqoZA5ivCdZDjJepuJ9IQjGGUmuXJdBFUygxVqVsxFsLMbDe8ZbDYVCGKxs+W080max1hFCarCfV+C1KATwcnvE9gRRuMP2prdbWGowm1KB1y+zwMMENkM755cJ2yPDtqhTI6ED1M/82yIDtC/4j4BijjeObflpO9I9MwXTCsSX8jWAFeHr05WoLTJ5G8IQVS/7vwR6ohirYM7f6HzYpogfS3R2OAAAAAElFTkSuQmCC);width:36px;height:36px}.leaflet-retina .leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAA0CAQAAABvcdNgAAAEsklEQVR4AWL4TydIhpZK1kpWOlg0w3ZXP6D2soBtG42jeI6ZmQTHzAxiTbSJsYLjO9HhP+WOmcuhciVnmHVQcJnp7DFvScowZorad/+V/fVzMdMT2g9Cv9guXGv/7pYOrXh2U+RRR3dSd9JRx6bIFc/ekqHI29JC6pJ5ZEh1yWkhkbcFeSjxgx3L2m1cb1C7bceyxA+CNjT/Ifff+/kDk2u/w/33/IeCMOSaWZ4glosqT3DNnNZQ7Cs58/3Ce5HL78iZH/vKVIaYlqzfdLu8Vi7dnvUbEza5Idt36tquZFldl6N5Z/POLof0XLK61mZCmJSWjVF9tEjUluu74IUXvgttuVIHE7YxSkaYhJZam7yiM9Pv82JYfl9nptxZaxMJE4YSPty+vF0+Y2up9d3wwijfjZbabqm/3bZ9ecKHsiGmRflnn1MW4pjHf9oLufyn2z3y1D6n8g8TZhxyzipLNPnAUpsOiuWimg52psrTZYnOWYNDTMuWBWa0tJb4rgq1UvmutpaYEbZlwU3CLJm/ayYjHW5/h7xWLn9Hh1vepDkyf7dE7MtT5LR4e7yYpHrkhOUpEfssBLq2pPhAqoSWKUkk7EDqkmK6RrCEzqDjhNDWNE+XSMvkJRDWlZTmCW0l0PHQGRZY5t1L83kT0Y3l2SItk5JAWHl2dCOBm+fPu3fo5/3v61RMCO9Jx2EEYYhb0rmNQMX/vm7gqOEJLcXTGw3CAuRNeyaPWwjR8PRqKQ1PDA/dpv+on9Shox52WFnx0KY8onHayrJzm87i5h9xGw/tfkev0jGsQizqezUKjk12hBMKJ4kbCqGPVNXudyyrShovGw5CgxsRICxF6aRmSjlBnHRzg7Gx8fKqEubI2rahQYdR1YgDIRQO7JvQyD52hoIQx0mxa0ODtW2Iozn1le2iIRdzwWewedyZzewidueOGqlsn1MvcnQpuVwLGG3/IR1hIKxCjelIDZ8ldqWz25jWAsnldEnK0Zxro19TGVb2ffIZEsIO89EIEDvKMPrzmBOQcKQ+rroye6NgRRxqR4U8EAkz0CL6uSGOm6KQCdWjvjRiSP1BPalCRS5iQYiEIvxuBMJEWgzSoHADcVMuN7IuqqTeyUPq22qFimFtxDyBBJEwNyt6TM88blFHao/6tWWhuuOM4SAK4EI4QmFHA+SEyWlp4EQoJ13cYGzMu7yszEIBOm2rVmHUNqwAIQabISNMRstmdhNWcFLsSm+0tjJH1MdRxO5Nx0WDMhCtgD6OKgZeljJqJKc9po8juskR9XN0Y1lZ3mWjLR9JCO1jRDMd0fpYC2VnvjBSEFg7wBENc0R9HFlb0xvF1+TBEpF68d+DHR6IOWVv2BECtxo46hOFUBd/APU57WIoEwJhIi2CdpyZX0m93BZicktMj1AS9dClteUFAUNUIEygRZCtik5zSxI9MubTBH1GOiHsiLJ3OCoSZkILa9PxiN0EbvhsAo8tdAf9Seepd36lGWHmtNANTv5Jd0z4QYyeo/UEJqxKRpg5LZx6btLPsOaEmdMyxYdlc8LMaJnikDlhclqmPiQnTEpLUIZEwkRagjYkEibQErwhkTAKCLQEbUgkzJQWc/0PstHHcfEdQ+UAAAAASUVORK5CYII=);background-size:26px 26px}.leaflet-touch .leaflet-control-layers-toggle{width:44px;height:44px}.leaflet-control-layers .leaflet-control-layers-list,.leaflet-control-layers-expanded .leaflet-control-layers-toggle{display:none}.leaflet-control-layers-expanded .leaflet-control-layers-list{display:block;position:relative}.leaflet-control-layers-expanded{padding:6px 10px 6px 6px;color:#333;background:#fff}.leaflet-control-layers-scrollbar{overflow-y:scroll;overflow-x:hidden;padding-right:5px}.leaflet-control-layers-selector{margin-top:2px;position:relative;top:1px}.leaflet-control-layers label{display:block;font-size:13px;font-size:1.08333em}.leaflet-control-layers-separator{height:0;border-top:1px solid #ddd;margin:5px -10px 5px -6px}.leaflet-default-icon-path{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=)}.leaflet-container .leaflet-control-attribution{background:#fff;background:#fffc;margin:0}.leaflet-control-attribution,.leaflet-control-scale-line{padding:0 5px;color:#333;line-height:1.4}.leaflet-control-attribution a{text-decoration:none}.leaflet-control-attribution a:hover,.leaflet-control-attribution a:focus{text-decoration:underline}.leaflet-attribution-flag{display:inline!important;vertical-align:baseline!important;width:1em;height:.6669em}.leaflet-left .leaflet-control-scale{margin-left:5px}.leaflet-bottom .leaflet-control-scale{margin-bottom:5px}.leaflet-control-scale-line{border:2px solid #777;border-top:none;line-height:1.1;padding:2px 5px 1px;white-space:nowrap;-moz-box-sizing:border-box;box-sizing:border-box;background:#fffc;text-shadow:1px 1px #fff}.leaflet-control-scale-line:not(:first-child){border-top:2px solid #777;border-bottom:none;margin-top:-2px}.leaflet-control-scale-line:not(:first-child):not(:last-child){border-bottom:2px solid #777}.leaflet-touch .leaflet-control-attribution,.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{box-shadow:none}.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{border:2px solid rgba(0,0,0,.2);background-clip:padding-box}.leaflet-popup{position:absolute;text-align:center;margin-bottom:20px}.leaflet-popup-content-wrapper{padding:1px;text-align:left;border-radius:12px}.leaflet-popup-content{margin:13px 24px 13px 20px;line-height:1.3;font-size:13px;font-size:1.08333em;min-height:1px}.leaflet-popup-content p{margin:1.3em 0}.leaflet-popup-tip-container{width:40px;height:20px;position:absolute;left:50%;margin-top:-1px;margin-left:-20px;overflow:hidden;pointer-events:none}.leaflet-popup-tip{width:17px;height:17px;padding:1px;margin:-10px auto 0;pointer-events:auto;-webkit-transform:rotate(45deg);-moz-transform:rotate(45deg);-ms-transform:rotate(45deg);transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{background:#fff;color:#333;box-shadow:0 3px 14px #0006}.leaflet-container a.leaflet-popup-close-button{position:absolute;top:0;right:0;border:none;text-align:center;width:24px;height:24px;font:16px/24px Tahoma,Verdana,sans-serif;color:#757575;text-decoration:none;background:transparent}.leaflet-container a.leaflet-popup-close-button:hover,.leaflet-container a.leaflet-popup-close-button:focus{color:#585858}.leaflet-popup-scrolled{overflow:auto}.leaflet-oldie .leaflet-popup-content-wrapper{-ms-zoom:1}.leaflet-oldie .leaflet-popup-tip{width:24px;margin:0 auto;-ms-filter:"progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";filter:progid:DXImageTransform.Microsoft.Matrix(M11=.70710678,M12=.70710678,M21=-.70710678,M22=.70710678)}.leaflet-oldie .leaflet-control-zoom,.leaflet-oldie .leaflet-control-layers,.leaflet-oldie .leaflet-popup-content-wrapper,.leaflet-oldie .leaflet-popup-tip{border:1px solid #999}.leaflet-div-icon{background:#fff;border:1px solid #666}.leaflet-tooltip{position:absolute;padding:6px;background-color:#fff;border:1px solid #fff;border-radius:3px;color:#222;white-space:nowrap;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;pointer-events:none;box-shadow:0 1px 3px #0006}.leaflet-tooltip.leaflet-interactive{cursor:pointer;pointer-events:auto}.leaflet-tooltip-top:before,.leaflet-tooltip-bottom:before,.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{position:absolute;pointer-events:none;border:6px solid transparent;background:transparent;content:""}.leaflet-tooltip-bottom{margin-top:6px}.leaflet-tooltip-top{margin-top:-6px}.leaflet-tooltip-bottom:before,.leaflet-tooltip-top:before{left:50%;margin-left:-6px}.leaflet-tooltip-top:before{bottom:0;margin-bottom:-12px;border-top-color:#fff}.leaflet-tooltip-bottom:before{top:0;margin-top:-12px;margin-left:-6px;border-bottom-color:#fff}.leaflet-tooltip-left{margin-left:-6px}.leaflet-tooltip-right{margin-left:6px}.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{top:50%;margin-top:-6px}.leaflet-tooltip-left:before{right:0;margin-right:-12px;border-left-color:#fff}.leaflet-tooltip-right:before{left:0;margin-left:-12px;border-right-color:#fff}@media print{.leaflet-control{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
O2.autoAddCss = !1;
class Cb extends HTMLElement {
  constructor() {
    super(...arguments);
    ac(this, "_hass");
    ac(this, "root");
    ac(this, "mounted", !1);
  }
  set hass(d) {
    this._hass = d, this.mounted || this.mount();
  }
  // Home Assistant also sets these on custom panels; the panel does not use them.
  set narrow(d) {
  }
  set route(d) {
  }
  set panel(d) {
  }
  mount() {
    this.mounted = !0;
    const d = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    d.replaceChildren();
    const p = document.createElement("style");
    p.textContent = Mb + M2.css() + qv;
    const _ = document.createElement("div");
    _.style.height = "100%", d.append(p, _);
    const x = document.createElement("style");
    x.textContent = (qv.match(/@property[^{]+\{[^}]*\}/g) ?? []).join(`
`), document.head.appendChild(x), this.style.display = "block", this.style.height = "calc(100vh - var(--header-height, 56px))", this.style.overflow = "auto", this.root = Ay.createRoot(_);
    const A = {
      callWS: (Z) => this._hass.callWS(Z),
      get themes() {
        var Z;
        return (Z = j._hass) == null ? void 0 : Z.themes;
      }
    }, j = this;
    this.root.render(/* @__PURE__ */ E.jsx(Ob, { hass: A }));
  }
  disconnectedCallback() {
    var d;
    (d = this.root) == null || d.unmount(), this.mounted = !1;
  }
}
customElements.get("life360-history-panel") || customElements.define("life360-history-panel", Cb);
