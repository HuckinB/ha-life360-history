var cy = Object.defineProperty;
var hy = (f, m, d) => m in f ? cy(f, m, { enumerable: !0, configurable: !0, writable: !0, value: d }) : f[m] = d;
var $u = (f, m, d) => hy(f, typeof m != "symbol" ? m + "" : m, d);
function vd(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var Bh = { exports: {} }, ss = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xg;
function dy() {
  if (Xg) return ss;
  Xg = 1;
  var f = Symbol.for("react.transitional.element"), m = Symbol.for("react.fragment");
  function d(p, _, x) {
    var z = null;
    if (x !== void 0 && (z = "" + x), _.key !== void 0 && (z = "" + _.key), "key" in _) {
      x = {};
      for (var Z in _)
        Z !== "key" && (x[Z] = _[Z]);
    } else x = _;
    return _ = x.ref, {
      $$typeof: f,
      type: p,
      key: z,
      ref: _ !== void 0 ? _ : null,
      props: x
    };
  }
  return ss.Fragment = m, ss.jsx = d, ss.jsxs = d, ss;
}
var Qg;
function my() {
  return Qg || (Qg = 1, Bh.exports = dy()), Bh.exports;
}
var X = my(), Zh = { exports: {} }, us = {}, Uh = { exports: {} }, Hh = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ig;
function py() {
  return Ig || (Ig = 1, (function(f) {
    function m(K, ct) {
      var D = K.length;
      K.push(ct);
      t: for (; 0 < D; ) {
        var et = D - 1 >>> 1, V = K[et];
        if (0 < _(V, ct))
          K[et] = ct, K[D] = V, D = et;
        else break t;
      }
    }
    function d(K) {
      return K.length === 0 ? null : K[0];
    }
    function p(K) {
      if (K.length === 0) return null;
      var ct = K[0], D = K.pop();
      if (D !== ct) {
        K[0] = D;
        t: for (var et = 0, V = K.length, Mt = V >>> 1; et < Mt; ) {
          var ie = 2 * (et + 1) - 1, re = K[ie], S = ie + 1, H = K[S];
          if (0 > _(re, D))
            S < V && 0 > _(H, re) ? (K[et] = H, K[S] = D, et = S) : (K[et] = re, K[ie] = D, et = ie);
          else if (S < V && 0 > _(H, D))
            K[et] = H, K[S] = D, et = S;
          else break t;
        }
      }
      return ct;
    }
    function _(K, ct) {
      var D = K.sortIndex - ct.sortIndex;
      return D !== 0 ? D : K.id - ct.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var x = performance;
      f.unstable_now = function() {
        return x.now();
      };
    } else {
      var z = Date, Z = z.now();
      f.unstable_now = function() {
        return z.now() - Z;
      };
    }
    var U = [], Y = [], k = 1, w = null, j = 3, it = !1, gt = !1, tt = !1, $ = !1, mt = typeof setTimeout == "function" ? setTimeout : null, yt = typeof clearTimeout == "function" ? clearTimeout : null, ft = typeof setImmediate < "u" ? setImmediate : null;
    function W(K) {
      for (var ct = d(Y); ct !== null; ) {
        if (ct.callback === null) p(Y);
        else if (ct.startTime <= K)
          p(Y), ct.sortIndex = ct.expirationTime, m(U, ct);
        else break;
        ct = d(Y);
      }
    }
    function xt(K) {
      if (tt = !1, W(K), !gt)
        if (d(U) !== null)
          gt = !0, qt || (qt = !0, Xt());
        else {
          var ct = d(Y);
          ct !== null && fe(xt, ct.startTime - K);
        }
    }
    var qt = !1, st = -1, dt = 5, ee = -1;
    function oe() {
      return $ ? !0 : !(f.unstable_now() - ee < dt);
    }
    function Yt() {
      if ($ = !1, qt) {
        var K = f.unstable_now();
        ee = K;
        var ct = !0;
        try {
          t: {
            gt = !1, tt && (tt = !1, yt(st), st = -1), it = !0;
            var D = j;
            try {
              e: {
                for (W(K), w = d(U); w !== null && !(w.expirationTime > K && oe()); ) {
                  var et = w.callback;
                  if (typeof et == "function") {
                    w.callback = null, j = w.priorityLevel;
                    var V = et(
                      w.expirationTime <= K
                    );
                    if (K = f.unstable_now(), typeof V == "function") {
                      w.callback = V, W(K), ct = !0;
                      break e;
                    }
                    w === d(U) && p(U), W(K);
                  } else p(U);
                  w = d(U);
                }
                if (w !== null) ct = !0;
                else {
                  var Mt = d(Y);
                  Mt !== null && fe(
                    xt,
                    Mt.startTime - K
                  ), ct = !1;
                }
              }
              break t;
            } finally {
              w = null, j = D, it = !1;
            }
            ct = void 0;
          }
        } finally {
          ct ? Xt() : qt = !1;
        }
      }
    }
    var Xt;
    if (typeof ft == "function")
      Xt = function() {
        ft(Yt);
      };
    else if (typeof MessageChannel < "u") {
      var On = new MessageChannel(), _e = On.port2;
      On.port1.onmessage = Yt, Xt = function() {
        _e.postMessage(null);
      };
    } else
      Xt = function() {
        mt(Yt, 0);
      };
    function fe(K, ct) {
      st = mt(function() {
        K(f.unstable_now());
      }, ct);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(K) {
      K.callback = null;
    }, f.unstable_forceFrameRate = function(K) {
      0 > K || 125 < K ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : dt = 0 < K ? Math.floor(1e3 / K) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, f.unstable_next = function(K) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var ct = 3;
          break;
        default:
          ct = j;
      }
      var D = j;
      j = ct;
      try {
        return K();
      } finally {
        j = D;
      }
    }, f.unstable_requestPaint = function() {
      $ = !0;
    }, f.unstable_runWithPriority = function(K, ct) {
      switch (K) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          K = 3;
      }
      var D = j;
      j = K;
      try {
        return ct();
      } finally {
        j = D;
      }
    }, f.unstable_scheduleCallback = function(K, ct, D) {
      var et = f.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? et + D : et) : D = et, K) {
        case 1:
          var V = -1;
          break;
        case 2:
          V = 250;
          break;
        case 5:
          V = 1073741823;
          break;
        case 4:
          V = 1e4;
          break;
        default:
          V = 5e3;
      }
      return V = D + V, K = {
        id: k++,
        callback: ct,
        priorityLevel: K,
        startTime: D,
        expirationTime: V,
        sortIndex: -1
      }, D > et ? (K.sortIndex = D, m(Y, K), d(U) === null && K === d(Y) && (tt ? (yt(st), st = -1) : tt = !0, fe(xt, D - et))) : (K.sortIndex = V, m(U, K), gt || it || (gt = !0, qt || (qt = !0, Xt()))), K;
    }, f.unstable_shouldYield = oe, f.unstable_wrapCallback = function(K) {
      var ct = j;
      return function() {
        var D = j;
        j = ct;
        try {
          return K.apply(this, arguments);
        } finally {
          j = D;
        }
      };
    };
  })(Hh)), Hh;
}
var Kg;
function gy() {
  return Kg || (Kg = 1, Uh.exports = py()), Uh.exports;
}
var jh = { exports: {} }, wt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jg;
function vy() {
  if (Jg) return wt;
  Jg = 1;
  var f = Symbol.for("react.transitional.element"), m = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), p = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), z = Symbol.for("react.context"), Z = Symbol.for("react.forward_ref"), U = Symbol.for("react.suspense"), Y = Symbol.for("react.memo"), k = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), j = Symbol.for("react.view_transition"), it = Symbol.iterator;
  function gt(S) {
    return S === null || typeof S != "object" ? null : (S = it && S[it] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var tt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, $ = Object.assign, mt = {};
  function yt(S, H, I) {
    this.props = S, this.context = H, this.refs = mt, this.updater = I || tt;
  }
  yt.prototype.isReactComponent = {}, yt.prototype.setState = function(S, H) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, H, "setState");
  }, yt.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function ft() {
  }
  ft.prototype = yt.prototype;
  function W(S, H, I) {
    this.props = S, this.context = H, this.refs = mt, this.updater = I || tt;
  }
  var xt = W.prototype = new ft();
  xt.constructor = W, $(xt, yt.prototype), xt.isPureReactComponent = !0;
  var qt = Array.isArray;
  function st() {
  }
  var dt = { H: null, A: null, T: null, S: null }, ee = Object.prototype.hasOwnProperty;
  function oe(S, H, I) {
    var at = I.ref;
    return {
      $$typeof: f,
      type: S,
      key: H,
      ref: at !== void 0 ? at : null,
      props: I
    };
  }
  function Yt(S, H) {
    return oe(S.type, H, S.props);
  }
  function Xt(S) {
    return typeof S == "object" && S !== null && S.$$typeof === f;
  }
  function On(S) {
    var H = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(I) {
      return H[I];
    });
  }
  var _e = /\/+/g;
  function fe(S, H) {
    return typeof S == "object" && S !== null && S.key != null ? On("" + S.key) : H.toString(36);
  }
  function K(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(st, st) : (S.status = "pending", S.then(
          function(H) {
            S.status === "pending" && (S.status = "fulfilled", S.value = H);
          },
          function(H) {
            S.status === "pending" && (S.status = "rejected", S.reason = H);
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
  function ct(S, H, I, at, Et) {
    var Ht = typeof S;
    (Ht === "undefined" || Ht === "boolean") && (S = null);
    var jt = !1;
    if (S === null) jt = !0;
    else
      switch (Ht) {
        case "bigint":
        case "string":
        case "number":
          jt = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case f:
            case m:
              jt = !0;
              break;
            case k:
              return jt = S._init, ct(
                jt(S._payload),
                H,
                I,
                at,
                Et
              );
          }
      }
    if (jt)
      return Et = Et(S), jt = at === "" ? "." + fe(S, 0) : at, qt(Et) ? (I = "", jt != null && (I = jt.replace(_e, "$&/") + "/"), ct(Et, H, I, "", function(_n) {
        return _n;
      })) : Et != null && (Xt(Et) && (Et = Yt(
        Et,
        I + (Et.key == null || S && S.key === Et.key ? "" : ("" + Et.key).replace(
          _e,
          "$&/"
        ) + "/") + jt
      )), H.push(Et)), 1;
    jt = 0;
    var ot = at === "" ? "." : at + ":";
    if (qt(S))
      for (var _t = 0; _t < S.length; _t++)
        at = S[_t], Ht = ot + fe(at, _t), jt += ct(
          at,
          H,
          I,
          Ht,
          Et
        );
    else if (_t = gt(S), typeof _t == "function")
      for (S = _t.call(S), _t = 0; !(at = S.next()).done; )
        at = at.value, Ht = ot + fe(at, _t++), jt += ct(
          at,
          H,
          I,
          Ht,
          Et
        );
    else if (Ht === "object") {
      if (typeof S.then == "function")
        return ct(
          K(S),
          H,
          I,
          at,
          Et
        );
      throw H = String(S), Error(
        "Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return jt;
  }
  function D(S, H, I) {
    if (S == null) return S;
    var at = [], Et = 0;
    return ct(S, at, "", "", function(Ht) {
      return H.call(I, Ht, Et++);
    }), at;
  }
  function et(S) {
    if (S._status === -1) {
      var H = S._result, I = H();
      I.then(
        function(at) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = at, I.status === void 0 && (I.status = "fulfilled", I.value = at));
        },
        function(at) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = at, I.status === void 0 && (I.status = "rejected", I.reason = at));
        }
      ), S._status === -1 && (S._status = 0, S._result = I);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var V = typeof reportError == "function" ? reportError : function(S) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var H = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof S == "object" && S !== null && typeof S.message == "string" ? String(S.message) : String(S),
        error: S
      });
      if (!window.dispatchEvent(H)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", S);
      return;
    }
    console.error(S);
  };
  function Mt(S) {
    var H = dt.T, I = {};
    I.types = H !== null ? H.types : null, dt.T = I;
    try {
      var at = S(), Et = dt.S;
      Et !== null && Et(I, at), typeof at == "object" && at !== null && typeof at.then == "function" && at.then(st, V);
    } catch (Ht) {
      V(Ht);
    } finally {
      H !== null && I.types !== null && (H.types = I.types), dt.T = H;
    }
  }
  function ie(S) {
    var H = dt.T;
    if (H !== null) {
      var I = H.types;
      I === null ? H.types = [S] : I.indexOf(S) === -1 && I.push(S);
    } else Mt(ie.bind(null, S));
  }
  var re = {
    map: D,
    forEach: function(S, H, I) {
      D(
        S,
        function() {
          H.apply(this, arguments);
        },
        I
      );
    },
    count: function(S) {
      var H = 0;
      return D(S, function() {
        H++;
      }), H;
    },
    toArray: function(S) {
      return D(S, function(H) {
        return H;
      }) || [];
    },
    only: function(S) {
      if (!Xt(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return wt.Activity = w, wt.Children = re, wt.Component = yt, wt.Fragment = d, wt.Profiler = _, wt.PureComponent = W, wt.StrictMode = p, wt.Suspense = U, wt.ViewTransition = j, wt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = dt, wt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(S) {
      return dt.H.useMemoCache(S);
    }
  }, wt.addTransitionType = ie, wt.cache = function(S) {
    return function() {
      return S.apply(null, arguments);
    };
  }, wt.cacheSignal = function() {
    return null;
  }, wt.cloneElement = function(S, H, I) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var at = $({}, S.props), Et = S.key;
    if (H != null)
      for (Ht in H.key !== void 0 && (Et = "" + H.key), H)
        !ee.call(H, Ht) || Ht === "key" || Ht === "__self" || Ht === "__source" || Ht === "ref" && H.ref === void 0 || (at[Ht] = H[Ht]);
    var Ht = arguments.length - 2;
    if (Ht === 1) at.children = I;
    else if (1 < Ht) {
      for (var jt = Array(Ht), ot = 0; ot < Ht; ot++)
        jt[ot] = arguments[ot + 2];
      at.children = jt;
    }
    return oe(S.type, Et, at);
  }, wt.createContext = function(S) {
    return S = {
      $$typeof: z,
      _currentValue: S,
      _currentValue2: S,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, S.Provider = S, S.Consumer = {
      $$typeof: x,
      _context: S
    }, S;
  }, wt.createElement = function(S, H, I) {
    var at, Et = {}, Ht = null;
    if (H != null)
      for (at in H.key !== void 0 && (Ht = "" + H.key), H)
        ee.call(H, at) && at !== "key" && at !== "__self" && at !== "__source" && (Et[at] = H[at]);
    var jt = arguments.length - 2;
    if (jt === 1) Et.children = I;
    else if (1 < jt) {
      for (var ot = Array(jt), _t = 0; _t < jt; _t++)
        ot[_t] = arguments[_t + 2];
      Et.children = ot;
    }
    if (S && S.defaultProps)
      for (at in jt = S.defaultProps, jt)
        Et[at] === void 0 && (Et[at] = jt[at]);
    return oe(S, Ht, Et);
  }, wt.createRef = function() {
    return { current: null };
  }, wt.forwardRef = function(S) {
    return { $$typeof: Z, render: S };
  }, wt.isValidElement = Xt, wt.lazy = function(S) {
    return {
      $$typeof: k,
      _payload: { _status: -1, _result: S },
      _init: et
    };
  }, wt.memo = function(S, H) {
    return {
      $$typeof: Y,
      type: S,
      compare: H === void 0 ? null : H
    };
  }, wt.startTransition = Mt, wt.unstable_useCacheRefresh = function() {
    return dt.H.useCacheRefresh();
  }, wt.use = function(S) {
    return dt.H.use(S);
  }, wt.useActionState = function(S, H, I) {
    return dt.H.useActionState(S, H, I);
  }, wt.useCallback = function(S, H) {
    return dt.H.useCallback(S, H);
  }, wt.useContext = function(S) {
    return dt.H.useContext(S);
  }, wt.useDebugValue = function() {
  }, wt.useDeferredValue = function(S, H) {
    return dt.H.useDeferredValue(S, H);
  }, wt.useEffect = function(S, H) {
    return dt.H.useEffect(S, H);
  }, wt.useEffectEvent = function(S) {
    return dt.H.useEffectEvent(S);
  }, wt.useId = function() {
    return dt.H.useId();
  }, wt.useImperativeHandle = function(S, H, I) {
    return dt.H.useImperativeHandle(S, H, I);
  }, wt.useInsertionEffect = function(S, H) {
    return dt.H.useInsertionEffect(S, H);
  }, wt.useLayoutEffect = function(S, H) {
    return dt.H.useLayoutEffect(S, H);
  }, wt.useMemo = function(S, H) {
    return dt.H.useMemo(S, H);
  }, wt.useOptimistic = function(S, H) {
    return dt.H.useOptimistic(S, H);
  }, wt.useReducer = function(S, H, I) {
    return dt.H.useReducer(S, H, I);
  }, wt.useRef = function(S) {
    return dt.H.useRef(S);
  }, wt.useState = function(S) {
    return dt.H.useState(S);
  }, wt.useSyncExternalStore = function(S, H, I) {
    return dt.H.useSyncExternalStore(
      S,
      H,
      I
    );
  }, wt.useTransition = function() {
    return dt.H.useTransition();
  }, wt.version = "19.3.1", wt;
}
var Fg;
function _d() {
  return Fg || (Fg = 1, jh.exports = vy()), jh.exports;
}
var Ph = { exports: {} }, Ge = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wg;
function _y() {
  if (Wg) return Ge;
  Wg = 1;
  var f = _d();
  function m(k) {
    var w = "https://react.dev/errors/" + k;
    if (1 < arguments.length) {
      w += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        w += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + k + "; visit " + w + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, _ = Symbol.for("react.portal"), x = Symbol.for("react.recoverable"), z = Symbol.for("react.optimistic_key");
  function Z(k, w, j) {
    var it = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: it == null ? null : it === z ? z : "" + it,
      children: k,
      containerInfo: w,
      implementation: j
    };
  }
  var U = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Y(k, w) {
    if (k === "font") return "";
    if (typeof w == "string")
      return w === "use-credentials" ? w : "";
  }
  return Ge.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = p, Ge.browser = function(k) {
    return { $$typeof: x, _reason: k };
  }, Ge.createPortal = function(k, w) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!w || w.nodeType !== 1 && w.nodeType !== 9 && w.nodeType !== 11)
      throw Error(m(299));
    return Z(k, w, null, j);
  }, Ge.flushSync = function(k) {
    var w = U.T, j = p.p;
    try {
      if (U.T = null, p.p = 2, k) return k();
    } finally {
      U.T = w, p.p = j, p.d.f();
    }
  }, Ge.preconnect = function(k, w) {
    typeof k == "string" && (w ? (w = w.crossOrigin, w = typeof w == "string" ? w === "use-credentials" ? w : "" : void 0) : w = null, p.d.C(k, w));
  }, Ge.prefetchDNS = function(k) {
    typeof k == "string" && p.d.D(k);
  }, Ge.preinit = function(k, w) {
    if (typeof k == "string" && w && typeof w.as == "string") {
      var j = w.as, it = Y(j, w.crossOrigin), gt = typeof w.integrity == "string" ? w.integrity : void 0, tt = typeof w.fetchPriority == "string" ? w.fetchPriority : void 0;
      j === "style" ? p.d.S(
        k,
        typeof w.precedence == "string" ? w.precedence : void 0,
        {
          crossOrigin: it,
          integrity: gt,
          fetchPriority: tt
        }
      ) : j === "script" && p.d.X(k, {
        crossOrigin: it,
        integrity: gt,
        fetchPriority: tt,
        nonce: typeof w.nonce == "string" ? w.nonce : void 0
      });
    }
  }, Ge.preinitModule = function(k, w) {
    if (typeof k == "string")
      if (typeof w == "object" && w !== null) {
        if (w.as == null || w.as === "script") {
          var j = Y(
            w.as,
            w.crossOrigin
          );
          p.d.M(k, {
            crossOrigin: j,
            integrity: typeof w.integrity == "string" ? w.integrity : void 0,
            nonce: typeof w.nonce == "string" ? w.nonce : void 0,
            fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0
          });
        }
      } else w == null && p.d.M(k);
  }, Ge.preload = function(k, w) {
    if (typeof k == "string" && typeof w == "object" && w !== null && typeof w.as == "string") {
      var j = w.as, it = Y(j, w.crossOrigin);
      p.d.L(k, j, {
        crossOrigin: it,
        integrity: typeof w.integrity == "string" ? w.integrity : void 0,
        nonce: typeof w.nonce == "string" ? w.nonce : void 0,
        type: typeof w.type == "string" ? w.type : void 0,
        fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0,
        referrerPolicy: typeof w.referrerPolicy == "string" ? w.referrerPolicy : void 0,
        imageSrcSet: typeof w.imageSrcSet == "string" ? w.imageSrcSet : void 0,
        imageSizes: typeof w.imageSizes == "string" ? w.imageSizes : void 0,
        media: typeof w.media == "string" ? w.media : void 0
      });
    }
  }, Ge.preloadModule = function(k, w) {
    if (typeof k == "string")
      if (w) {
        var j = Y(w.as, w.crossOrigin);
        p.d.m(k, {
          as: typeof w.as == "string" && w.as !== "script" ? w.as : void 0,
          crossOrigin: j,
          integrity: typeof w.integrity == "string" ? w.integrity : void 0,
          nonce: typeof w.nonce == "string" ? w.nonce : void 0,
          fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0
        });
      } else p.d.m(k);
  }, Ge.requestFormReset = function(k) {
    p.d.r(k);
  }, Ge.unstable_batchedUpdates = function(k, w) {
    return k(w);
  }, Ge.useFormState = function(k, w, j) {
    return U.H.useFormState(k, w, j);
  }, Ge.useFormStatus = function() {
    return U.H.useHostTransitionStatus();
  }, Ge.version = "19.3.1", Ge;
}
var $g;
function yy() {
  if ($g) return Ph.exports;
  $g = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (m) {
        console.error(m);
      }
  }
  return f(), Ph.exports = _y(), Ph.exports;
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
var tv;
function by() {
  if (tv) return us;
  tv = 1;
  var f = gy(), m = _d(), d = yy();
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
  function z(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function Z(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function U(t) {
    if (x(t) !== t)
      throw Error(p(188));
  }
  function Y(t) {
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
          if (r === i) return U(o), t;
          if (r === a) return U(o), e;
          r = r.sibling;
        }
        throw Error(p(188));
      }
      if (i.return !== a.return) i = o, a = r;
      else {
        for (var c = !1, g = o.child; g; ) {
          if (g === i) {
            c = !0, i = o, a = r;
            break;
          }
          if (g === a) {
            c = !0, a = o, i = r;
            break;
          }
          g = g.sibling;
        }
        if (!c) {
          for (g = r.child; g; ) {
            if (g === i) {
              c = !0, i = r, a = o;
              break;
            }
            if (g === a) {
              c = !0, a = r, i = o;
              break;
            }
            g = g.sibling;
          }
          if (!c) throw Error(p(189));
        }
      }
      if (i.alternate !== a) throw Error(p(190));
    }
    if (i.tag !== 3) throw Error(p(188));
    return i.stateNode.current === i ? t : e;
  }
  function k(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = k(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function w(t, e, i, a, o, r) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && i(t, a, o, r) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && w(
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
  function j(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function it(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function gt(t) {
    var e = [null, null], i = j(t);
    return i === null || tt(
      e,
      t,
      i.child,
      { foundSelf: !1 }
    ), e;
  }
  function tt(t, e, i, a) {
    for (; i !== null; ) {
      if (i === e) a.foundSelf = !0;
      else if (i.tag === 5 || i.tag === 27 || i.tag === 6) {
        if (a.foundSelf) return t[1] = i, !0;
        t[0] = i;
      } else if ((i.tag !== 22 || i.memoizedState === null) && tt(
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
  function $(t) {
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
  var mt = null, yt = null;
  function ft(t, e, i) {
    return t === i ? !0 : t === e ? (mt = t, !0) : !1;
  }
  function W(t, e, i) {
    return t === i ? (yt = t, !1) : t === e ? (yt !== null && (mt = t), !0) : !1;
  }
  function xt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function qt(t, e, i) {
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
  var st = Object.assign, dt = Symbol.for("react.element"), ee = Symbol.for("react.transitional.element"), oe = Symbol.for("react.portal"), Yt = Symbol.for("react.fragment"), Xt = Symbol.for("react.strict_mode"), On = Symbol.for("react.profiler"), _e = Symbol.for("react.consumer"), fe = Symbol.for("react.context"), K = Symbol.for("react.forward_ref"), ct = Symbol.for("react.suspense"), D = Symbol.for("react.suspense_list"), et = Symbol.for("react.memo"), V = Symbol.for("react.lazy"), Mt = Symbol.for("react.activity"), ie = Symbol.for("react.legacy_hidden"), re = Symbol.for("react.memo_cache_sentinel"), S = Symbol.for("react.view_transition"), H = Symbol.for("react.recoverable"), I = Symbol.iterator;
  function at(t) {
    return t === null || typeof t != "object" ? null : (t = I && t[I] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Et = Symbol.for("react.client.reference");
  function Ht(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Et ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Yt:
        return "Fragment";
      case On:
        return "Profiler";
      case Xt:
        return "StrictMode";
      case ct:
        return "Suspense";
      case D:
        return "SuspenseList";
      case Mt:
        return "Activity";
      case S:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case oe:
          return "Portal";
        case fe:
          return t.displayName || "Context";
        case _e:
          return (t._context.displayName || "Context") + ".Consumer";
        case K:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case et:
          return e = t.displayName || null, e !== null ? e : Ht(t.type) || "Memo";
        case V:
          e = t._payload, t = t._init;
          try {
            return Ht(t(e));
          } catch {
          }
      }
    return null;
  }
  var jt = Array.isArray, ot = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _t = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _n = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Vo = [], Ei = -1;
  function yn(t) {
    return { current: t };
  }
  function ye(t) {
    0 > Ei || (t.current = Vo[Ei], Vo[Ei] = null, Ei--);
  }
  function Gt(t, e) {
    Ei++, Vo[Ei] = t.current, t.current = e;
  }
  var Mn = yn(null), Ii = yn(null), Cn = yn(null), Ia = yn(null);
  function Ka(t, e) {
    switch (Gt(Cn, e), Gt(Ii, t), Gt(Mn, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? eg(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = eg(e), t = ng(e, t);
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
    ye(Mn), Gt(Mn, t);
  }
  function Ki() {
    ye(Mn), ye(Ii), ye(Cn);
  }
  function Xo(t) {
    var e = t.memoizedState;
    e !== null && (Ho._currentValue = e.memoizedState, Gt(Ia, t)), e = Mn.current;
    var i = ng(e, t.type);
    e !== i && (Gt(Ii, t), Gt(Mn, i));
  }
  function Ji(t) {
    Ii.current === t && (ye(Mn), ye(Ii)), Ia.current === t && (ye(Ia), Ho._currentValue = _n);
  }
  var Zl, Qo;
  function ii(t) {
    if (Zl === void 0)
      try {
        throw Error();
      } catch (i) {
        var e = i.stack.trim().match(/\n( *(at )?)/);
        Zl = e && e[1] || "", Qo = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zl + t + Qo;
  }
  var Ul = !1;
  function Hl(t, e) {
    if (!t || Ul) return "";
    Ul = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var q = function() {
                throw Error();
              };
              if (Object.defineProperty(q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(q, []);
                } catch (J) {
                  var E = J;
                }
                Reflect.construct(t, [], q);
              } else {
                try {
                  q.call();
                } catch (J) {
                  E = J;
                }
                q = !1;
                try {
                  var N = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), q = !0, new t();
                } finally {
                  q && (N !== void 0 ? Object.defineProperty(t.prototype, "props", N) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (J) {
                E = J;
              }
              (q = t()) && typeof q.catch == "function" && q.catch(function() {
              });
            }
          } catch (J) {
            if (J && E && typeof J.stack == "string")
              return [J.stack, E.stack];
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
      var r = a.DetermineComponentFrameRoot(), c = r[0], g = r[1];
      if (c && g) {
        var y = c.split(`
`), O = g.split(`
`);
        for (o = a = 0; a < y.length && !y[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; o < O.length && !O[o].includes(
          "DetermineComponentFrameRoot"
        ); )
          o++;
        if (a === y.length || o === O.length)
          for (a = y.length - 1, o = O.length - 1; 1 <= a && 0 <= o && y[a] !== O[o]; )
            o--;
        for (; 1 <= a && 0 <= o; a--, o--)
          if (y[a] !== O[o]) {
            if (a !== 1 || o !== 1)
              do
                if (a--, o--, 0 > o || y[a] !== O[o]) {
                  var R = `
` + y[a].replace(" at new ", " at ");
                  return t.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", t.displayName)), R;
                }
              while (1 <= a && 0 <= o);
            break;
          }
      }
    } finally {
      Ul = !1, Error.prepareStackTrace = i;
    }
    return (i = t ? t.displayName || t.name : "") ? ii(i) : "";
  }
  function gf(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return ii(t.type);
      case 16:
        return ii("Lazy");
      case 13:
        return t.child !== e && e !== null ? ii("Suspense Fallback") : ii("Suspense");
      case 19:
        return ii("SuspenseList");
      case 0:
      case 15:
        return Hl(t.type, !1);
      case 11:
        return Hl(t.type.render, !1);
      case 1:
        return Hl(t.type, !0);
      case 31:
        return ii("Activity");
      case 30:
        return ii("ViewTransition");
      default:
        return "";
    }
  }
  function Io(t) {
    try {
      var e = "", i = null;
      do
        e += gf(t, i), i = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Ja = Object.prototype.hasOwnProperty, jl = f.unstable_scheduleCallback, Ko = f.unstable_cancelCallback, Fa = f.unstable_shouldYield, vf = f.unstable_requestPaint, Je = f.unstable_now, ys = f.unstable_getCurrentPriorityLevel, Jo = f.unstable_ImmediatePriority, Fo = f.unstable_UserBlockingPriority, Pl = f.unstable_NormalPriority, _f = f.unstable_LowPriority, bs = f.unstable_IdlePriority, yf = f.log, bf = f.unstable_setDisableYieldValue, Wa = null, Ze = null;
  function ai(t) {
    if (typeof yf == "function" && bf(t), Ze && typeof Ze.setStrictMode == "function")
      try {
        Ze.setStrictMode(Wa, t);
      } catch {
      }
  }
  var Fe = Math.clz32 ? Math.clz32 : Ln, xf = Math.log, Sf = Math.LN2;
  function Ln(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (xf(t) / Sf | 0) | 0;
  }
  var rt = 256, $a = 262144, tl = 4194304;
  function li(t) {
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
  function el(t, e, i) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var o = 0, r = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var g = a & 134217727;
    return g !== 0 ? (a = g & ~r, a !== 0 ? o = li(a) : (c &= g, c !== 0 ? o = li(c) : i || (i = g & ~t, i !== 0 && (o = li(i))))) : (g = a & ~r, g !== 0 ? o = li(g) : c !== 0 ? o = li(c) : i || (i = a & ~t, i !== 0 && (o = li(i)))), o === 0 ? 0 : e !== 0 && e !== o && (e & r) === 0 && (r = o & -o, i = e & -e, r >= i || r === 32 && (i & 4194048) !== 0) ? e : o;
  }
  function zi(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Wo(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var i = t.entangledLanes;
    if (i !== 0)
      for (t = t.entanglements, i &= e; 0 < i; ) {
        var a = 31 - Fe(i), o = 1 << a;
        e |= t[a], i &= ~o;
      }
    return e;
  }
  function Fi(t, e) {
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
  function $o() {
    var t = tl;
    return tl <<= 1, (tl & 62914560) === 0 && (tl = 4194304), t;
  }
  function tr(t) {
    for (var e = [], i = 0; 31 > i; i++) e.push(t);
    return e;
  }
  function nl(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Tf(t, e, i, a, o, r) {
    var c = t.pendingLanes;
    t.pendingLanes = i, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= i, t.entangledLanes &= i, t.errorRecoveryDisabledLanes &= i, t.shellSuspendCounter = 0;
    var g = t.entanglements, y = t.expirationTimes, O = t.hiddenUpdates;
    for (i = c & ~i; 0 < i; ) {
      var R = 31 - Fe(i), q = 1 << R;
      g[R] = 0, y[R] = -1;
      var E = O[R];
      if (E !== null)
        for (O[R] = null, R = 0; R < E.length; R++) {
          var N = E[R];
          N !== null && (N.lane &= -536870913);
        }
      i &= ~q;
    }
    a !== 0 && xs(t, a, 0), r !== 0 && o === 0 && t.tag !== 0 && (t.suspendedLanes |= r & ~(c & ~e));
  }
  function xs(t, e, i) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Fe(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | i & 261930;
  }
  function er(t, e) {
    var i = t.entangledLanes |= e;
    for (t = t.entanglements; i; ) {
      var a = 31 - Fe(i), o = 1 << a;
      o & e | t[a] & e && (t[a] |= e), i &= ~o;
    }
  }
  function Ss(t, e) {
    var i = e & -e;
    return i = (i & 42) !== 0 ? 1 : Wi(i), (i & (t.suspendedLanes | e)) !== 0 ? 0 : i;
  }
  function Wi(t) {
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
  function nr(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ts() {
    var t = _t.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : jg(t.type));
  }
  function ws(t, e) {
    var i = _t.p;
    try {
      return _t.p = t, e();
    } finally {
      _t.p = i;
    }
  }
  var Vn = Math.random().toString(36).slice(2), Ae = "__reactFiber$" + Vn, Ce = "__reactProps$" + Vn, Nn = "__reactContainer$" + Vn, ir = "__reactEvents$" + Vn, Es = "__reactListeners$" + Vn, il = "__reactHandles$" + Vn, Pt = "__reactResources$" + Vn, It = "__reactMarker$" + Vn, Ai = "__reactLoad$" + Vn;
  function Xn(t) {
    delete t[Ae], delete t[Ce], delete t[Es], delete t[il];
  }
  function on(t) {
    var e;
    if (e = t[Ae]) return e;
    for (var i = t.parentNode; i; ) {
      if (e = i[Nn] || i[Ae]) {
        if (i = e.alternate, e.child !== null || i !== null && i.child !== null)
          for (t = yg(t); t !== null; ) {
            if (i = t[Ae]) return i;
            t = yg(t);
          }
        return e;
      }
      t = i, i = t.parentNode;
    }
    return null;
  }
  function oi(t) {
    if (t = t[Ae] || t[Nn]) {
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
  function $t(t) {
    var e = t[Pt];
    return e || (e = t[Pt] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function me(t) {
    t[It] = !0;
  }
  function al(t) {
    t[Ai] = void 0;
  }
  var We = /* @__PURE__ */ new Set(), zs = {};
  function Dn(t, e) {
    rn(t, e), rn(t + "Capture", e);
  }
  function rn(t, e) {
    for (zs[t] = e, t = 0; t < e.length; t++)
      We.add(e[t]);
  }
  var pe = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ri = {}, $i = {};
  function ll(t) {
    return Ja.call($i, t) ? !0 : Ja.call(ri, t) ? !1 : pe.test(t) ? $i[t] = !0 : (ri[t] = !0, !1);
  }
  var Rt = !1;
  function ta() {
    var t = Rt;
    return Rt = !1, t;
  }
  function ea(t, e, i) {
    if (ll(e))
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
  function na(t, e, i) {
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
  function sn(t, e, i, a) {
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
  function Ue(t) {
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
  function kl(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function ql(t, e, i) {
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
        set: function(c) {
          i = "" + c, r.call(this, c);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return i;
        },
        setValue: function(c) {
          i = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Yl(t) {
    if (!t._valueTracker) {
      var e = kl(t) ? "checked" : "value";
      t._valueTracker = ql(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Gl(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var i = e.getValue(), a = "";
    return t && (a = kl(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== i ? (e.setValue(t), !0) : !1;
  }
  var wf = /[\n"\\]/g;
  function pt(t) {
    return t.replace(
      wf,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function un(t, e, i, a, o, r, c, g) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ue(e)) : t.value !== "" + Ue(e) && (t.value = "" + Ue(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? c === "number" && t.value == e ? Vl(t, Ue(t.value)) : Vl(t, Ue(e)) : i != null ? Vl(t, Ue(i)) : a != null && t.removeAttribute("value"), o == null && r != null && (t.defaultChecked = !!r), o != null && (t.checked = o && typeof o != "function" && typeof o != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? t.name = "" + Ue(g) : t.removeAttribute("name");
  }
  function Kt(t, e, i, a, o, r, c, g) {
    if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (t.type = r), e != null || i != null) {
      if (!(r !== "submit" && r !== "reset" || e != null)) {
        Yl(t);
        return;
      }
      i = i != null ? "" + Ue(i) : "", e = e != null ? "" + Ue(e) : i, g || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? o, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = g ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), Yl(t);
  }
  function Vl(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function si(t, e, i, a) {
    if (t = t.options, e) {
      e = {};
      for (var o = 0; o < i.length; o++)
        e["$" + i[o]] = !0;
      for (i = 0; i < t.length; i++)
        o = e.hasOwnProperty("$" + t[i].value), t[i].selected !== o && (t[i].selected = o), o && a && (t[i].defaultSelected = !0);
    } else {
      for (i = "" + Ue(i), e = null, o = 0; o < t.length; o++) {
        if (t[o].value === i) {
          t[o].selected = !0, a && (t[o].defaultSelected = !0);
          return;
        }
        e !== null || t[o].disabled || (e = t[o]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Xl(t, e, i) {
    if (e != null && (e = "" + Ue(e), e !== t.value && (t.value = e), i == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = i != null ? "" + Ue(i) : "";
  }
  function Ql(t, e, i, a) {
    if (e == null) {
      if (a != null) {
        if (i != null) throw Error(p(92));
        if (jt(a)) {
          if (1 < a.length) throw Error(p(93));
          a = a[0];
        }
        i = a;
      }
      i == null && (i = ""), e = i;
    }
    i = Ue(e), t.defaultValue = i, a = t.textContent, a === i && a !== "" && a !== null && (t.value = a), Yl(t);
  }
  function fn(t, e) {
    if (e) {
      var i = t.firstChild;
      if (i && i === t.lastChild && i.nodeType === 3) {
        i.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var ar = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ia(t, e, i) {
    var a = e.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, i) : typeof i != "number" || i === 0 || ar.has(e) ? e === "float" ? t.cssFloat = i : t[e] = ("" + i).trim() : t[e] = i + "px";
  }
  function Se(t, e, i) {
    if (e != null && typeof e != "object")
      throw Error(p(62));
    if (t = t.style, i != null) {
      for (var a in i)
        !i.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Rt = !0);
      for (var o in e)
        a = e[o], e.hasOwnProperty(o) && i[o] !== a && (ia(t, o, a), Rt = !0);
    } else
      for (var r in e)
        e.hasOwnProperty(r) && ia(t, r, e[r]);
  }
  function Qn(t) {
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
  var As = /* @__PURE__ */ new Map([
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
  ]), Os = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Il(t) {
    return Os.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function bn() {
  }
  var ol = null;
  function lr(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Oi = null, Ot = null;
  function Ms(t) {
    var e = oi(t);
    if (e && (t = e.stateNode)) {
      var i = t[Ce] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (un(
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
              'input[name="' + pt(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < i.length; e++) {
              var a = i[e];
              if (a !== t && a.form === t.form) {
                var o = a[Ce] || null;
                if (!o) throw Error(p(90));
                un(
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
              a = i[e], a.form === t.form && Gl(a);
          }
          break t;
        case "textarea":
          Xl(t, i.value, i.defaultValue);
          break t;
        case "select":
          e = i.value, e != null && si(t, !!i.multiple, e, !1);
      }
    }
  }
  var $e = !1;
  function aa(t, e, i) {
    if ($e) return t(e, i);
    $e = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if ($e = !1, (Oi !== null || Ot !== null) && (Bu(), Oi && (e = Oi, t = Ot, Ot = Oi = null, Ms(e), t)))
        for (e = 0; e < t.length; e++) Ms(t[e]);
    }
  }
  function la(t, e) {
    var i = t.stateNode;
    if (i === null) return null;
    var a = i[Ce] || null;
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
  var In = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), rl = !1;
  if (In)
    try {
      var sl = {};
      Object.defineProperty(sl, "passive", {
        get: function() {
          rl = !0;
        }
      }), window.addEventListener("test", sl, sl), window.removeEventListener("test", sl, sl);
    } catch {
      rl = !1;
    }
  var Kn = null, or = null, Kl = null;
  function Jl() {
    if (Kl) return Kl;
    var t, e = or, i = e.length, a, o = "value" in Kn ? Kn.value : Kn.textContent, r = o.length;
    for (t = 0; t < i && e[t] === o[t]; t++) ;
    var c = i - t;
    for (a = 1; a <= c && e[i - a] === o[r - a]; a++) ;
    return Kl = o.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Fl(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function tn() {
    return !0;
  }
  function Cs() {
    return !1;
  }
  function Le(t) {
    function e(i, a, o, r, c) {
      this._reactName = i, this._targetInst = o, this.type = a, this.nativeEvent = r, this.target = c, this.currentTarget = null;
      for (var g in t)
        t.hasOwnProperty(g) && (i = t[g], this[g] = i ? i(r) : r[g]);
      return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? tn : Cs, this.isPropagationStopped = Cs, this;
    }
    return st(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var i = this.nativeEvent;
        i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = tn);
      },
      stopPropagation: function() {
        var i = this.nativeEvent;
        i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = tn);
      },
      persist: function() {
      },
      isPersistent: tn
    }), e;
  }
  var He = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, ul = Le(He), oa = st({}, He, { view: 0, detail: 0 }), rr = Le(oa), sr, Wl, ra, $l = st({}, oa, {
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
    getModifierState: dr,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== ra && (ra && t.type === "mousemove" ? (sr = t.screenX - ra.screenX, Wl = t.screenY - ra.screenY) : Wl = sr = 0, ra = t), sr);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Wl;
    }
  }), Ls = Le($l), ur = st({}, $l, { dataTransfer: 0 }), Ef = Le(ur), Ns = st({}, oa, { relatedTarget: 0 }), to = Le(Ns), eo = st({}, He, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Mi = Le(eo), zf = st({}, He, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), fl = Le(zf), cn = st({}, He, { data: 0 }), fr = Le(cn), Ds = {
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
  }, Af = {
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
  }, cr = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function hr(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = cr[t]) ? !!e[t] : !1;
  }
  function dr() {
    return hr;
  }
  var Of = st({}, oa, {
    key: function(t) {
      if (t.key) {
        var e = Ds[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Fl(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Af[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: dr,
    charCode: function(t) {
      return t.type === "keypress" ? Fl(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Fl(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Rs = Le(Of), Mf = st({}, $l, {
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
  }), hn = Le(Mf), sa = st({}, He, { submitter: 0 }), Cf = Le(sa), Jn = st({}, oa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: dr
  }), Lf = Le(Jn), ua = st({}, He, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Nf = Le(ua), cl = st({}, $l, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Bs = Le(cl), no = st({}, He, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Df = Le(no), ui = [9, 13, 27, 32], fa = In && "CompositionEvent" in window, hl = null;
  In && "documentMode" in document && (hl = document.documentMode);
  var mr = In && "TextEvent" in window && !hl, Zs = In && (!fa || hl && 8 < hl && 11 >= hl), Rn = " ", Us = !1;
  function Ci(t, e) {
    switch (t) {
      case "keyup":
        return ui.indexOf(e.keyCode) !== -1;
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
  function Hs(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ve = !1;
  function io(t, e) {
    switch (t) {
      case "compositionend":
        return Hs(e);
      case "keypress":
        return e.which !== 32 ? null : (Us = !0, Rn);
      case "textInput":
        return t = e.data, t === Rn && Us ? null : t;
      default:
        return null;
    }
  }
  function js(t, e) {
    if (Ve)
      return t === "compositionend" || !fa && Ci(t, e) ? (t = Jl(), Kl = or = Kn = null, Ve = !1, t) : null;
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
        return Zs && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var pr = {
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
  function dl(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!pr[t.type] : e === "textarea";
  }
  function ao(t, e, i, a) {
    Oi ? Ot ? Ot.push(a) : Ot = [a] : Oi = a, e = ku(e, "onChange"), 0 < e.length && (i = new ul(
      "onChange",
      "change",
      null,
      i,
      a
    ), t.push({ event: i, listeners: e }));
  }
  var fi = null, Bn = null;
  function lo(t) {
    Kp(t, 0);
  }
  function ca(t) {
    var e = St(t);
    if (Gl(e)) return t;
  }
  function gr(t, e) {
    if (t === "change") return e;
  }
  var Ps = !1;
  if (In) {
    var ha;
    if (In) {
      var vr = "oninput" in document;
      if (!vr) {
        var _r = document.createElement("div");
        _r.setAttribute("oninput", "return;"), vr = typeof _r.oninput == "function";
      }
      ha = vr;
    } else ha = !1;
    Ps = ha && (!document.documentMode || 9 < document.documentMode);
  }
  function ks() {
    fi && (fi.detachEvent("onpropertychange", yr), Bn = fi = null);
  }
  function yr(t) {
    if (t.propertyName === "value" && ca(Bn)) {
      var e = [];
      ao(
        e,
        Bn,
        t,
        lr(t)
      ), aa(lo, e);
    }
  }
  function Rf(t, e, i) {
    t === "focusin" ? (ks(), fi = e, Bn = i, fi.attachEvent("onpropertychange", yr)) : t === "focusout" && ks();
  }
  function Zn(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ca(Bn);
  }
  function oo(t, e) {
    if (t === "click") return ca(e);
  }
  function Bf(t, e) {
    if (t === "input" || t === "change")
      return ca(e);
  }
  function ro(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var en = typeof Object.is == "function" ? Object.is : ro;
  function da(t, e) {
    if (en(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var i = Object.keys(t), a = Object.keys(e);
    if (i.length !== a.length) return !1;
    for (a = 0; a < i.length; a++) {
      var o = i[a];
      if (!Ja.call(e, o) || !en(t[o], e[o]))
        return !1;
    }
    return !0;
  }
  function br(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function ma(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function qs(t, e) {
    var i = ma(t);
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
      i = ma(i);
    }
  }
  function Li(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Li(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function xr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = br(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var i = typeof e.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) t = e.contentWindow;
      else break;
      e = br(t.document);
    }
    return e;
  }
  function so(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Zf = In && "documentMode" in document && 11 >= document.documentMode, Xe = null, uo = null, pa = null, Ni = !1;
  function Ys(t, e, i) {
    var a = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    Ni || Xe == null || Xe !== br(a) || (a = Xe, "selectionStart" in a && so(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), pa && da(pa, a) || (pa = a, a = ku(uo, "onSelect"), 0 < a.length && (e = new ul(
      "onSelect",
      "select",
      null,
      e,
      i
    ), t.push({ event: e, listeners: a }), e.target = Xe)));
  }
  function Un(t, e) {
    var i = {};
    return i[t.toLowerCase()] = e.toLowerCase(), i["Webkit" + t] = "webkit" + e, i["Moz" + t] = "moz" + e, i;
  }
  var Hn = {
    animationend: Un("Animation", "AnimationEnd"),
    animationiteration: Un("Animation", "AnimationIteration"),
    animationstart: Un("Animation", "AnimationStart"),
    transitionrun: Un("Transition", "TransitionRun"),
    transitionstart: Un("Transition", "TransitionStart"),
    transitioncancel: Un("Transition", "TransitionCancel"),
    transitionend: Un("Transition", "TransitionEnd")
  }, fo = {}, Sr = {};
  In && (Sr = document.createElement("div").style, "AnimationEvent" in window || (delete Hn.animationend.animation, delete Hn.animationiteration.animation, delete Hn.animationstart.animation), "TransitionEvent" in window || delete Hn.transitionend.transition);
  function Di(t) {
    if (fo[t]) return fo[t];
    if (!Hn[t]) return t;
    var e = Hn[t], i;
    for (i in e)
      if (e.hasOwnProperty(i) && i in Sr)
        return fo[t] = e[i];
    return t;
  }
  var Tr = Di("animationend"), wr = Di("animationiteration"), Er = Di("animationstart"), Gs = Di("transitionrun"), Vs = Di("transitionstart"), Uf = Di("transitioncancel"), zr = Di("transitionend"), Ar = /* @__PURE__ */ new Map(), Or = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Or.push("scrollEnd");
  function n(t, e) {
    Ar.set(t, e), Dn(e, [t]);
  }
  var l = 0;
  function s(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = ei.identifierPrefix;
    var i = l++;
    return t = "_" + t + "t_" + i.toString(32) + "_", e.autoName = t;
  }
  function u(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, i = Oo;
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
    return t = u(t), e = u(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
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
  }, b = [], M = 0, B = 0;
  function G() {
    for (var t = M, e = B = M = 0; e < t; ) {
      var i = b[e];
      b[e++] = null;
      var a = b[e];
      b[e++] = null;
      var o = b[e];
      b[e++] = null;
      var r = b[e];
      if (b[e++] = null, a !== null && o !== null) {
        var c = a.pending;
        c === null ? o.next = o : (o.next = c.next, c.next = o), a.pending = o;
      }
      r !== 0 && Ne(i, o, r);
    }
  }
  function F(t, e, i, a) {
    b[M++] = t, b[M++] = e, b[M++] = i, b[M++] = a, B |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function vt(t, e, i, a) {
    return F(t, e, i, a), ce(t);
  }
  function Tt(t, e) {
    return F(t, null, null, e), ce(t);
  }
  function Ne(t, e, i) {
    t.lanes |= i;
    var a = t.alternate;
    a !== null && (a.lanes |= i);
    for (var o = !1, r = t.return; r !== null; )
      r.childLanes |= i, a = r.alternate, a !== null && (a.childLanes |= i), r.tag === 22 && (t = r.stateNode, t === null || t._visibility & 1 || (o = !0)), t = r, r = r.return;
    return t.tag === 3 ? (r = t.stateNode, o && e !== null && (o = 31 - Fe(i), t = r.hiddenUpdates, a = t[o], a === null ? t[o] = [e] : a.push(e), e.lane = i | 536870912), r) : null;
  }
  function ce(t) {
    if (50 < Jr)
      throw Jr = 0, Ru = null, Error(p(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Oe = {};
  function Qe(t, e, i, a) {
    this.tag = t, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function be(t, e, i, a) {
    return new Qe(t, e, i, a);
  }
  function Mr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Fn(t, e) {
    var i = t.alternate;
    return i === null ? (i = be(
      t.tag,
      e,
      t.key,
      t.mode
    ), i.elementType = t.elementType, i.type = t.type, i.stateNode = t.stateNode, i.alternate = t, t.alternate = i) : (i.pendingProps = e, i.type = t.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = t.flags & 1206910976, i.childLanes = t.childLanes, i.lanes = t.lanes, i.child = t.child, i.memoizedProps = t.memoizedProps, i.memoizedState = t.memoizedState, i.updateQueue = t.updateQueue, e = t.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, i.sibling = t.sibling, i.index = t.index, i.ref = t.ref, i.refCleanup = t.refCleanup, i;
  }
  function Xs(t, e) {
    t.flags &= 1206910978;
    var i = t.alternate;
    return i === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = i.childLanes, t.lanes = i.lanes, t.child = i.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = i.memoizedProps, t.memoizedState = i.memoizedState, t.updateQueue = i.updateQueue, t.type = i.type, e = i.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function ml(t, e, i, a, o, r) {
    var c = 0;
    if (a = t, typeof a == "function") Mr(a) && (c = 1);
    else if (typeof a == "string")
      c = W0(
        t,
        i,
        Mn.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case Mt:
          return t = be(31, i, e, o), t.elementType = Mt, t.lanes = r, t;
        case Yt:
          return Ri(i.children, o, r, e);
        case Xt:
          c = 8, o |= 24;
          break;
        case On:
          return t = be(12, i, e, o | 2), t.elementType = On, t.lanes = r, t;
        case ct:
          return t = be(13, i, e, o), t.elementType = ct, t.lanes = r, t;
        case D:
          return t = be(19, i, e, o), t.elementType = D, t.lanes = r, t;
        case ie:
        case S:
          return t = o | 32, t = be(30, i, e, t), t.elementType = S, t.lanes = r, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case fe:
                c = 10;
                break t;
              case _e:
                c = 9;
                break t;
              case K:
                c = 11;
                break t;
              case et:
                c = 14;
                break t;
              case V:
                c = 16, a = null;
                break t;
            }
          c = 29, i = Error(
            p(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = be(c, i, e, o), e.elementType = t, e.type = a, e.lanes = r, e;
  }
  function Ri(t, e, i, a) {
    return t = be(7, t, a, e), t.lanes = i, t;
  }
  function co(t, e, i) {
    return t = be(6, t, null, e), t.lanes = i, t;
  }
  function he(t) {
    var e = be(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function ga(t, e, i) {
    return e = be(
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
  var Qs = /* @__PURE__ */ new WeakMap();
  function dn(t, e) {
    if (typeof t == "object" && t !== null) {
      var i = Qs.get(t);
      return i !== void 0 ? i : (e = {
        value: t,
        source: e,
        stack: Io(e)
      }, Qs.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Io(e)
    };
  }
  var va = [], ci = 0, pl = null, gl = 0, jn = [], Pn = 0, _a = null, hi = 1, di = "";
  function Bi(t, e) {
    va[ci++] = gl, va[ci++] = pl, pl = t, gl = e;
  }
  function Cd(t, e, i) {
    jn[Pn++] = hi, jn[Pn++] = di, jn[Pn++] = _a, _a = t;
    var a = hi;
    t = di;
    var o = 32 - Fe(a) - 1;
    a &= ~(1 << o), i += 1;
    var r = 32 - Fe(e) + o;
    if (30 < r) {
      var c = o - o % 5;
      r = (a & (1 << c) - 1).toString(32), a >>= c, o -= c, hi = 1 << 32 - Fe(e) + o | i << o | a, di = r + t;
    } else
      hi = 1 << r | i << o | a, di = t;
  }
  function Is(t) {
    t.return !== null && (Bi(t, 1), Cd(t, 1, 0));
  }
  function Hf(t) {
    for (; t === pl; )
      pl = va[--ci], va[ci] = null, gl = va[--ci], va[ci] = null;
    for (; t === _a; )
      _a = jn[--Pn], jn[Pn] = null, di = jn[--Pn], jn[Pn] = null, hi = jn[--Pn], jn[Pn] = null;
  }
  function Ld(t, e) {
    jn[Pn++] = hi, jn[Pn++] = di, jn[Pn++] = _a, hi = e.id, di = e.overflow, _a = t;
  }
  var De = null, ae = null, Ct = !1, ya = null, kn = !1, jf = Error(p(519));
  function ba(t) {
    var e = Error(
      p(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Cr(dn(e, t)), jf;
  }
  function Nd(t) {
    var e = t.stateNode, i = t.type, a = t.memoizedProps;
    switch (e[Ae] = t, e[Ce] = a, i) {
      case "dialog":
        Dt("cancel", e), Dt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Dt("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < Wr.length; i++)
          Dt(Wr[i], e);
        break;
      case "source":
        Dt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Dt("error", e), Dt("load", e);
        break;
      case "details":
        Dt("toggle", e);
        break;
      case "input":
        Dt("invalid", e), Kt(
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
        Dt("invalid", e);
        break;
      case "textarea":
        Dt("invalid", e), Ql(e, a.value, a.defaultValue, a.children);
    }
    i = a.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || e.textContent === "" + i || a.suppressHydrationWarning === !0 || $p(e.textContent, i) ? (a.popover != null && (Dt("beforetoggle", e), Dt("toggle", e)), a.onScroll != null && Dt("scroll", e), a.onScrollEnd != null && Dt("scrollend", e), a.onClick != null && (e.onclick = bn), e = !0) : e = !1, e || ba(t, !0);
  }
  function Ks(t) {
    for (De = t.return; De; )
      switch (De.tag) {
        case 5:
        case 31:
        case 13:
          kn = !1;
          return;
        case 27:
        case 3:
          kn = !0;
          return;
        default:
          De = De.return;
      }
  }
  function ho(t) {
    if (t !== De) return !1;
    if (!Ct) return Ks(t), Ct = !0, !1;
    var e = t.tag, i;
    if ((i = e !== 3 && e !== 27) && ((i = e === 5) && (i = t.type, i = !(i !== "form" && i !== "button") || ph(t.type, t.memoizedProps)), i = !i), i && ae && ba(t), Ks(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(317));
      ae = _g(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(317));
      ae = _g(t);
    } else
      e === 27 ? (e = ae, Za(t.type) ? (t = wh, wh = null, ae = t) : ae = e) : ae = De ? Yn(t.stateNode.nextSibling) : null;
    return !0;
  }
  function vl() {
    ae = De = null, Ct = !1;
  }
  function Pf() {
    var t = ya;
    return t !== null && (gn === null ? gn = t : gn.push.apply(
      gn,
      t
    ), ya = null), t;
  }
  function Cr(t) {
    ya === null ? ya = [t] : ya.push(t);
  }
  var kf = yn(null), _l = null, Zi = null;
  function xa(t, e, i) {
    Gt(kf, e._currentValue), e._currentValue = i;
  }
  function Ui(t) {
    t._currentValue = kf.current, ye(kf);
  }
  function Js(t, e, i) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === i) break;
      t = t.return;
    }
  }
  function qf(t, e, i, a) {
    var o = t.child;
    for (o !== null && (o.return = t); o !== null; ) {
      var r = o.dependencies;
      if (r !== null) {
        var c = o.child;
        r = r.firstContext;
        t: for (; r !== null; ) {
          var g = r;
          r = o;
          for (var y = 0; y < e.length; y++)
            if (g.context === e[y]) {
              r.lanes |= i, g = r.alternate, g !== null && (g.lanes |= i), Js(
                r.return,
                i,
                t
              ), a || (c = null);
              break t;
            }
          r = g.next;
        }
      } else if (o.tag === 18) {
        if (c = o.return, c === null) throw Error(p(341));
        c.lanes |= i, r = c.alternate, r !== null && (r.lanes |= i), Js(c, i, t), c = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= i, c = o.alternate, c !== null && (c.lanes |= i), Js(
          o.return,
          i,
          t
        ), c = o.child, c = c !== null ? c.sibling : null) : c = o.child;
      if (c !== null) c.return = o;
      else
        for (c = o; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (o = c.sibling, o !== null) {
            o.return = c.return, c = o;
            break;
          }
          c = c.return;
        }
      o = c;
    }
  }
  function yl(t, e, i, a) {
    t = null;
    for (var o = e, r = !1; o !== null; ) {
      if (!r) {
        if ((o.flags & 524288) !== 0) r = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var c = o.alternate;
        if (c === null) throw Error(p(387));
        if (c = c.memoizedProps, c !== null) {
          var g = o.type;
          en(o.pendingProps.value, c.value) || (t !== null ? t.push(g) : t = [g]);
        }
      } else if (o === Ia.current) {
        if (c = o.alternate, c === null) throw Error(p(387));
        c.memoizedState.memoizedState !== o.memoizedState.memoizedState && (t !== null ? t.push(Ho) : t = [Ho]);
      }
      o = o.return;
    }
    return t !== null && qf(
      e,
      t,
      i,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Fs(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!en(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function bl(t) {
    _l = t, Zi = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function je(t) {
    return Dd(_l, t);
  }
  function Ws(t, e) {
    return _l === null && bl(t), Dd(t, e);
  }
  function Dd(t, e) {
    var i = e._currentValue;
    if (e = { context: e, memoizedValue: i, next: null }, Zi === null) {
      if (t === null) throw Error(p(308));
      Zi = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Zi = Zi.next = e;
    return i;
  }
  var E_ = typeof AbortController < "u" ? AbortController : function() {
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
  }, z_ = f.unstable_scheduleCallback, A_ = f.unstable_NormalPriority, Te = {
    $$typeof: fe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Yf() {
    return {
      controller: new E_(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Lr(t) {
    t.refCount--, t.refCount === 0 && z_(A_, function() {
      t.controller.abort();
    });
  }
  function Rd(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var i = t.transitionTypes;
      for (i === null && (i = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        i.indexOf(a) === -1 && i.push(a);
      }
    }
  }
  var Nr = null;
  function O_(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Dr = null, Gf = 0, xl = 0, mo = null;
  function M_(t, e) {
    if (Dr === null) {
      var i = Dr = [];
      Gf = 0, xl = oh(), mo = {
        status: "pending",
        value: void 0,
        then: function(a) {
          i.push(a);
        }
      };
    }
    return Gf++, e.then(Bd, Bd), e;
  }
  function Bd() {
    if (--Gf === 0 && (Nr = null, Dr !== null)) {
      mo !== null && (mo.status = "fulfilled");
      var t = Dr;
      Dr = null, xl = 0, mo = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function C_(t, e) {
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
  var Zd = ot.S;
  ot.S = function(t, e) {
    if (Op = Je(), typeof e == "object" && e !== null && typeof e.then == "function" && M_(t, e), Nr !== null)
      for (var i = No; i !== null; )
        Rd(i, Nr), i = i.next;
    if (i = t.types, i !== null) {
      for (var a = No; a !== null; )
        Rd(a, i), a = a.next;
      if (xl !== 0) {
        a = Nr, a === null && (a = Nr = []);
        for (var o = 0; o < i.length; o++) {
          var r = i[o];
          a.indexOf(r) === -1 && a.push(r);
        }
      }
    }
    Zd !== null && Zd(t, e);
  };
  var Sl = yn(null);
  function Vf() {
    var t = Sl.current;
    return t !== null ? t : ne.pooledCache;
  }
  function $s(t, e) {
    e === null ? Gt(Sl, Sl.current) : Gt(Sl, e.pool);
  }
  function Ud() {
    var t = Vf();
    return t === null ? null : { parent: Te._currentValue, pool: t };
  }
  var po = Error(p(460)), Xf = Error(p(474)), tu = Error(p(542)), eu = { then: function() {
  } };
  function Hd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function jd(t, e, i) {
    switch (i = t[i], i === void 0 ? t.push(e) : i !== e && (e.then(bn, bn), e = i), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, kd(t), t === void 0 && !("reason" in e) ? Error(p(600)) : t;
      default:
        if (typeof e.status == "string") e.then(bn, bn);
        else {
          if (t = ne, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, kd(t), t;
        }
        throw wl = e, po;
    }
  }
  function Tl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? (wl = i, po) : i;
    }
  }
  var wl = null;
  function Pd() {
    if (wl === null) throw Error(p(459));
    var t = wl;
    return wl = null, t;
  }
  function kd(t) {
    if (t === po || t === tu)
      throw Error(p(483));
  }
  var go = null, Rr = 0;
  function nu(t) {
    var e = Rr;
    return Rr += 1, go === null && (go = []), jd(go, t, e);
  }
  function Sa(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function iu(t, e) {
    throw e.$$typeof === dt ? Error(p(525)) : (t = Object.prototype.toString.call(e), Error(
      p(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function qd(t) {
    function e(A, T) {
      if (t) {
        var C = A.deletions;
        C === null ? (A.deletions = [T], A.flags |= 16) : C.push(T);
      }
    }
    function i(A, T) {
      if (!t) return null;
      for (; T !== null; )
        e(A, T), T = T.sibling;
      return null;
    }
    function a(A) {
      for (var T = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? T.set(A.index, A) : T.set(A.key, A), A = A.sibling;
      return T;
    }
    function o(A, T) {
      return A = Fn(A, T), A.index = 0, A.sibling = null, A;
    }
    function r(A, T, C) {
      return A.index = C, t ? (C = A.alternate, C !== null ? (C = C.index, C < T ? (A.flags |= 2, T) : C) : (A.flags |= 134217730, T)) : (A.flags |= 1048576, T);
    }
    function c(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function g(A, T, C, P) {
      return T === null || T.tag !== 6 ? (T = co(C, A.mode, P), T.return = A, T) : (T = o(T, C), T.return = A, T);
    }
    function y(A, T, C, P) {
      var nt = C.type;
      return nt === Yt ? (A = R(
        A,
        T,
        C.props.children,
        P,
        C.key
      ), Sa(A, C), A) : T !== null && (T.elementType === nt || typeof nt == "object" && nt !== null && nt.$$typeof === V && Tl(nt) === T.type) ? (T = o(T, C.props), Sa(T, C), T.return = A, T) : (T = ml(
        C.type,
        C.key,
        C.props,
        null,
        A.mode,
        P
      ), Sa(T, C), T.return = A, T);
    }
    function O(A, T, C, P) {
      return T === null || T.tag !== 4 || T.stateNode.containerInfo !== C.containerInfo || T.stateNode.implementation !== C.implementation ? (T = ga(C, A.mode, P), T.return = A, T) : (T = o(T, C.children || []), T.return = A, T);
    }
    function R(A, T, C, P, nt) {
      return T === null || T.tag !== 7 ? (T = Ri(
        C,
        A.mode,
        P,
        nt
      ), T.return = A, T) : (T = o(T, C), T.return = A, T);
    }
    function q(A, T, C) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return T = co(
          "" + T,
          A.mode,
          C
        ), T.return = A, T;
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case ee:
            return C = ml(
              T.type,
              T.key,
              T.props,
              null,
              A.mode,
              C
            ), Sa(C, T), C.return = A, C;
          case oe:
            return T = ga(
              T,
              A.mode,
              C
            ), T.return = A, T;
          case V:
            return T = Tl(T), q(A, T, C);
        }
        if (jt(T) || at(T))
          return T = Ri(
            T,
            A.mode,
            C,
            null
          ), T.return = A, T;
        if (typeof T.then == "function")
          return q(A, nu(T), C);
        if (T.$$typeof === fe)
          return q(
            A,
            Ws(A, T),
            C
          );
        iu(A, T);
      }
      return null;
    }
    function E(A, T, C, P) {
      var nt = T !== null ? T.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return nt !== null ? null : g(A, T, "" + C, P);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case ee:
            return C.key === nt ? y(A, T, C, P) : null;
          case oe:
            return C.key === nt ? O(A, T, C, P) : null;
          case V:
            return C = Tl(C), E(A, T, C, P);
        }
        if (jt(C) || at(C))
          return nt !== null ? null : R(A, T, C, P, null);
        if (typeof C.then == "function")
          return E(
            A,
            T,
            nu(C),
            P
          );
        if (C.$$typeof === fe)
          return E(
            A,
            T,
            Ws(A, C),
            P
          );
        iu(A, C);
      }
      return null;
    }
    function N(A, T, C, P, nt) {
      if (typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint")
        return A = A.get(C) || null, g(T, A, "" + P, nt);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case ee:
            return A = A.get(
              P.key === null ? C : P.key
            ) || null, y(T, A, P, nt);
          case oe:
            return A = A.get(
              P.key === null ? C : P.key
            ) || null, O(T, A, P, nt);
          case V:
            return P = Tl(P), N(
              A,
              T,
              C,
              P,
              nt
            );
        }
        if (jt(P) || at(P))
          return A = A.get(C) || null, R(T, A, P, nt, null);
        if (typeof P.then == "function")
          return N(
            A,
            T,
            C,
            nu(P),
            nt
          );
        if (P.$$typeof === fe)
          return N(
            A,
            T,
            C,
            Ws(T, P),
            nt
          );
        iu(T, P);
      }
      return null;
    }
    function J(A, T, C, P) {
      for (var nt = null, Zt = null, ht = T, bt = T = 0, ze = null; ht !== null && bt < C.length; bt++) {
        ht.index > bt ? (ze = ht, ht = null) : ze = ht.sibling;
        var kt = E(
          A,
          ht,
          C[bt],
          P
        );
        if (kt === null) {
          ht === null && (ht = ze);
          break;
        }
        t && ht && kt.alternate === null && e(A, ht), T = r(kt, T, bt), Zt === null ? nt = kt : Zt.sibling = kt, Zt = kt, ht = ze;
      }
      if (bt === C.length)
        return i(A, ht), Ct && Bi(A, bt), nt;
      if (ht === null) {
        for (; bt < C.length; bt++)
          ht = q(A, C[bt], P), ht !== null && (T = r(
            ht,
            T,
            bt
          ), Zt === null ? nt = ht : Zt.sibling = ht, Zt = ht);
        return Ct && Bi(A, bt), nt;
      }
      for (ht = a(ht); bt < C.length; bt++)
        ze = N(
          ht,
          A,
          bt,
          C[bt],
          P
        ), ze !== null && (t && (kt = ze.alternate, kt !== null && ht.delete(kt.key === null ? bt : kt.key)), T = r(
          ze,
          T,
          bt
        ), Zt === null ? nt = ze : Zt.sibling = ze, Zt = ze);
      return t && ht.forEach(function(ka) {
        return e(A, ka);
      }), Ct && Bi(A, bt), nt;
    }
    function lt(A, T, C, P) {
      if (C == null) throw Error(p(151));
      for (var nt = null, Zt = null, ht = T, bt = T = 0, ze = null, kt = C.next(); ht !== null && !kt.done; bt++, kt = C.next()) {
        ht.index > bt ? (ze = ht, ht = null) : ze = ht.sibling;
        var ka = E(A, ht, kt.value, P);
        if (ka === null) {
          ht === null && (ht = ze);
          break;
        }
        t && ht && ka.alternate === null && e(A, ht), T = r(ka, T, bt), Zt === null ? nt = ka : Zt.sibling = ka, Zt = ka, ht = ze;
      }
      if (kt.done)
        return i(A, ht), Ct && Bi(A, bt), nt;
      if (ht === null) {
        for (; !kt.done; bt++, kt = C.next())
          kt = q(A, kt.value, P), kt !== null && (T = r(kt, T, bt), Zt === null ? nt = kt : Zt.sibling = kt, Zt = kt);
        return Ct && Bi(A, bt), nt;
      }
      for (ht = a(ht); !kt.done; bt++, kt = C.next())
        kt = N(ht, A, bt, kt.value, P), kt !== null && (t && (ze = kt.alternate, ze !== null && ht.delete(
          ze.key === null ? bt : ze.key
        )), T = r(kt, T, bt), Zt === null ? nt = kt : Zt.sibling = kt, Zt = kt);
      return t && ht.forEach(function(fy) {
        return e(A, fy);
      }), Ct && Bi(A, bt), nt;
    }
    function At(A, T, C, P) {
      if (typeof C == "object" && C !== null && C.type === Yt && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case ee:
            t: {
              for (var nt = C.key; T !== null; ) {
                if (T.key === nt) {
                  if (nt = C.type, nt === Yt) {
                    if (T.tag === 7) {
                      i(
                        A,
                        T.sibling
                      ), P = o(
                        T,
                        C.props.children
                      ), Sa(P, C), P.return = A, A = P;
                      break t;
                    }
                  } else if (T.elementType === nt || typeof nt == "object" && nt !== null && nt.$$typeof === V && Tl(nt) === T.type) {
                    i(
                      A,
                      T.sibling
                    ), P = o(T, C.props), Sa(P, C), P.return = A, A = P;
                    break t;
                  }
                  i(A, T);
                  break;
                } else e(A, T);
                T = T.sibling;
              }
              C.type === Yt ? (P = Ri(
                C.props.children,
                A.mode,
                P,
                C.key
              ), Sa(P, C), P.return = A, A = P) : (P = ml(
                C.type,
                C.key,
                C.props,
                null,
                A.mode,
                P
              ), Sa(P, C), P.return = A, A = P);
            }
            return c(A);
          case oe:
            t: {
              for (nt = C.key; T !== null; ) {
                if (T.key === nt)
                  if (T.tag === 4 && T.stateNode.containerInfo === C.containerInfo && T.stateNode.implementation === C.implementation) {
                    i(
                      A,
                      T.sibling
                    ), P = o(T, C.children || []), P.return = A, A = P;
                    break t;
                  } else {
                    i(A, T);
                    break;
                  }
                else e(A, T);
                T = T.sibling;
              }
              P = ga(C, A.mode, P), P.return = A, A = P;
            }
            return c(A);
          case V:
            return C = Tl(C), At(
              A,
              T,
              C,
              P
            );
        }
        if (jt(C))
          return J(
            A,
            T,
            C,
            P
          );
        if (at(C)) {
          if (nt = at(C), typeof nt != "function") throw Error(p(150));
          return C = nt.call(C), lt(
            A,
            T,
            C,
            P
          );
        }
        if (typeof C.then == "function")
          return At(
            A,
            T,
            nu(C),
            P
          );
        if (C.$$typeof === fe)
          return At(
            A,
            T,
            Ws(A, C),
            P
          );
        iu(A, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, T !== null && T.tag === 6 ? (i(A, T.sibling), P = o(T, C), P.return = A, A = P) : (i(A, T), P = co(C, A.mode, P), P.return = A, A = P), c(A)) : i(A, T);
    }
    return function(A, T, C, P) {
      try {
        Rr = 0;
        var nt = At(
          A,
          T,
          C,
          P
        );
        return go = null, nt;
      } catch (ht) {
        if (ht === po || ht === tu) throw ht;
        var Zt = be(29, ht, null, A.mode);
        return Zt.lanes = P, Zt.return = A, Zt;
      } finally {
      }
    };
  }
  var El = qd(!0), Yd = qd(!1), Ta = !1;
  function Qf(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function If(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function wa(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ea(t, e, i) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Vt & 2) !== 0) {
      var o = a.pending;
      return o === null ? e.next = e : (e.next = o.next, o.next = e), a.pending = e, e = ce(t), Ne(t, null, i), e;
    }
    return F(t, a, e, i), ce(t);
  }
  function Br(t, e, i) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (i & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, i |= a, e.lanes = i, er(t, i);
    }
  }
  function Kf(t, e) {
    var i = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, i === a)) {
      var o = null, r = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var c = {
            lane: i.lane,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          };
          r === null ? o = r = c : r = r.next = c, i = i.next;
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
  var Jf = !1;
  function Zr() {
    if (Jf) {
      var t = mo;
      if (t !== null) throw t;
    }
  }
  function Ur(t, e, i, a) {
    Jf = !1;
    var o = t.updateQueue;
    Ta = !1;
    var r = o.firstBaseUpdate, c = o.lastBaseUpdate, g = o.shared.pending;
    if (g !== null) {
      o.shared.pending = null;
      var y = g, O = y.next;
      y.next = null, c === null ? r = O : c.next = O, c = y;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, g = R.lastBaseUpdate, g !== c && (g === null ? R.firstBaseUpdate = O : g.next = O, R.lastBaseUpdate = y));
    }
    if (r !== null) {
      var q = o.baseState;
      c = 0, R = O = y = null, g = r;
      do {
        var E = g.lane & -536870913, N = E !== g.lane;
        if (N ? (Bt & E) === E : (a & E) === E) {
          E !== 0 && E === xl && (Jf = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          t: {
            var J = t, lt = g;
            E = e;
            var At = i;
            switch (lt.tag) {
              case 1:
                if (J = lt.payload, typeof J == "function") {
                  q = J.call(At, q, E);
                  break t;
                }
                q = J;
                break t;
              case 3:
                J.flags = J.flags & -65537 | 128;
              case 0:
                if (J = lt.payload, E = typeof J == "function" ? J.call(At, q, E) : J, E == null) break t;
                q = st({}, q, E);
                break t;
              case 2:
                Ta = !0;
            }
          }
          E = g.callback, E !== null && (t.flags |= 64, N && (t.flags |= 8192), N = o.callbacks, N === null ? o.callbacks = [E] : N.push(E));
        } else
          N = {
            lane: E,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          }, R === null ? (O = R = N, y = q) : R = R.next = N, c |= E;
        if (g = g.next, g === null) {
          if (g = o.shared.pending, g === null)
            break;
          N = g, g = N.next, N.next = null, o.lastBaseUpdate = N, o.shared.pending = null;
        }
      } while (!0);
      R === null && (y = q), o.baseState = y, o.firstBaseUpdate = O, o.lastBaseUpdate = R, r === null && (o.shared.lanes = 0), Na |= c, t.lanes = c, t.memoizedState = q;
    }
  }
  function Gd(t, e) {
    if (typeof t != "function")
      throw Error(p(191, t));
    t.call(e);
  }
  function Vd(t, e) {
    var i = t.callbacks;
    if (i !== null)
      for (t.callbacks = null, t = 0; t < i.length; t++)
        Gd(i[t], e);
  }
  var za = yn(null), au = yn(0);
  function Xd(t, e) {
    t = qi, Gt(au, t), Gt(za, e), qi = t | e.baseLanes;
  }
  function Ff() {
    Gt(au, qi), Gt(za, za.current);
  }
  function Wf() {
    qi = au.current, ye(za), ye(au);
  }
  var Pe = yn(null), Ie = null;
  function Aa(t) {
    var e = t.alternate;
    Gt(ke, ke.current & 1), Gt(Pe, t), Ie === null && (e === null || za.current !== null || e.memoizedState !== null) && (Ie = t);
  }
  function $f(t) {
    Gt(ke, ke.current), Gt(Pe, t), Ie === null && (Ie = t);
  }
  function Qd(t) {
    t.tag === 22 ? (Gt(ke, ke.current), Gt(Pe, t), Ie === null && (Ie = t)) : Oa();
  }
  function Oa() {
    Gt(ke, ke.current), Gt(Pe, Pe.current);
  }
  function xn(t) {
    ye(Pe), Ie === t && (Ie = null), ye(ke);
  }
  var ke = yn(0);
  function Hr(t, e) {
    Gt(Pe, Pe.current), Gt(ke, e);
  }
  function tc(t) {
    ye(ke), ye(Pe), Ie === t && (Ie = null);
  }
  function lu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var i = e.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || Sh(i) || Th(i)))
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
  var Hi = 0, zt = null, te = null, we = null, ou = !1, vo = !1, zl = !1, ru = 0, jr = 0, _o = null, L_ = 0;
  function ge() {
    throw Error(p(321));
  }
  function ec(t, e) {
    if (e === null) return !1;
    for (var i = 0; i < e.length && i < t.length; i++)
      if (!en(t[i], e[i])) return !1;
    return !0;
  }
  function nc(t, e, i, a, o, r) {
    return Hi = r, zt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, ot.H = t === null || t.memoizedState === null ? Cm : Lm, zl = !1, r = i(a, o), zl = !1, vo && (r = Kd(
      e,
      i,
      a,
      o
    )), Id(t), r;
  }
  function Id(t) {
    ot.H = mu;
    var e = te !== null && te.next !== null;
    if (Hi = 0, we = te = zt = null, ou = !1, jr = 0, _o = null, e) throw Error(p(300));
    t === null || Ee || (t = t.dependencies, t !== null && Fs(t) && (Ee = !0));
  }
  function Kd(t, e, i, a) {
    zt = t;
    var o = 0;
    do {
      if (vo && (_o = null), jr = 0, vo = !1, 25 <= o) throw Error(p(301));
      if (o += 1, we = te = null, t.updateQueue != null) {
        var r = t.updateQueue;
        r.lastEffect = null, r.events = null, r.stores = null, r.memoCache != null && (r.memoCache.index = 0);
      }
      ot.H = j_, r = e(i, a);
    } while (vo);
    return r;
  }
  function N_() {
    var t = ot.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Pr(e) : e, t = t.useState()[0], (te !== null ? te.memoizedState : null) !== t && (zt.flags |= 1024), e;
  }
  function ic() {
    var t = ru !== 0;
    return ru = 0, t;
  }
  function ac(t, e, i) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~i;
  }
  function lc(t) {
    if (ou) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ou = !1;
    }
    Hi = 0, we = te = zt = null, vo = !1, jr = ru = 0, _o = null;
  }
  function nn() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return we === null ? zt.memoizedState = we = t : we = we.next = t, we;
  }
  function xe() {
    if (te === null) {
      var t = zt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = te.next;
    var e = we === null ? zt.memoizedState : we.next;
    if (e !== null)
      we = e, te = t;
    else {
      if (t === null)
        throw zt.alternate === null ? Error(p(467)) : Error(p(310));
      te = t, t = {
        memoizedState: te.memoizedState,
        baseState: te.baseState,
        baseQueue: te.baseQueue,
        queue: te.queue,
        next: null
      }, we === null ? zt.memoizedState = we = t : we = we.next = t;
    }
    return we;
  }
  function su() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Pr(t) {
    var e = jr;
    return jr += 1, _o === null && (_o = []), t = jd(_o, t, e), e = zt, (we === null ? e.memoizedState : we.next) === null && (e = e.alternate, ot.H = e === null || e.memoizedState === null ? Cm : Lm), t;
  }
  function uu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Pr(t);
      if (t.$$typeof === H) return;
      if (t.$$typeof === fe) return je(t);
    }
    throw Error(p(438, String(t)));
  }
  function oc(t) {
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
    if (e == null && (e = { data: [], index: 0 }), i === null && (i = su(), zt.updateQueue = i), i.memoCache = e, i = e.data[e.index], i === void 0)
      for (i = e.data[e.index] = Array(t), a = 0; a < t; a++)
        i[a] = re;
    return e.index++, i;
  }
  function ji(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function fu(t) {
    var e = xe();
    return rc(e, te, t);
  }
  function rc(t, e, i) {
    var a = t.queue;
    if (a === null) throw Error(p(311));
    a.lastRenderedReducer = i;
    var o = t.baseQueue, r = a.pending;
    if (r !== null) {
      if (o !== null) {
        var c = o.next;
        o.next = r.next, r.next = c;
      }
      e.baseQueue = o = r, a.pending = null;
    }
    if (r = t.baseState, o === null) t.memoizedState = r;
    else {
      e = o.next;
      var g = c = null, y = null, O = e, R = !1;
      do {
        var q = O.lane & -536870913;
        if (q !== O.lane ? (Bt & q) === q : (Hi & q) === q) {
          var E = O.revertLane;
          if (E === 0)
            y !== null && (y = y.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }), q === xl && (R = !0);
          else if ((Hi & E) === E) {
            O = O.next, E === xl && (R = !0);
            continue;
          } else
            q = {
              lane: 0,
              revertLane: O.revertLane,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }, y === null ? (g = y = q, c = r) : y = y.next = q, zt.lanes |= E, Na |= E;
          q = O.action, zl && i(r, q), r = O.hasEagerState ? O.eagerState : i(r, q);
        } else
          E = {
            lane: q,
            revertLane: O.revertLane,
            gesture: O.gesture,
            action: O.action,
            hasEagerState: O.hasEagerState,
            eagerState: O.eagerState,
            next: null
          }, y === null ? (g = y = E, c = r) : y = y.next = E, zt.lanes |= q, Na |= q;
        O = O.next;
      } while (O !== null && O !== e);
      if (y === null ? c = r : y.next = g, !en(r, t.memoizedState) && (Ee = !0, R && (i = mo, i !== null)))
        throw i;
      t.memoizedState = r, t.baseState = c, t.baseQueue = y, a.lastRenderedState = r;
    }
    return o === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function sc(t) {
    var e = xe(), i = e.queue;
    if (i === null) throw Error(p(311));
    i.lastRenderedReducer = t;
    var a = i.dispatch, o = i.pending, r = e.memoizedState;
    if (o !== null) {
      i.pending = null;
      var c = o = o.next;
      do
        r = t(r, c.action), c = c.next;
      while (c !== o);
      en(r, e.memoizedState) || (Ee = !0), e.memoizedState = r, e.baseQueue === null && (e.baseState = r), i.lastRenderedState = r;
    }
    return [r, a];
  }
  function Jd(t, e, i) {
    var a = zt, o = xe(), r = Ct;
    if (r) {
      if (i === void 0) throw Error(p(407));
      i = i();
    } else i = e();
    var c = !en(
      (te || o).memoizedState,
      i
    );
    if (c && (o.memoizedState = i, Ee = !0), o = o.queue, cc($d.bind(null, a, o, t), [
      t
    ]), t = o.getSnapshot !== e || c || we !== null && (we.memoizedState.tag & 1) !== 0, yo(
      t ? 9 : 8,
      { destroy: void 0 },
      Wd.bind(null, a, o, i, e),
      null
    ), t) {
      if (a.flags |= 2048, ne === null) throw Error(p(349));
      r || (Hi & 127) !== 0 || Fd(a, e, i);
    }
    return i;
  }
  function Fd(t, e, i) {
    t.flags |= 16384, t = { getSnapshot: e, value: i }, e = zt.updateQueue, e === null ? (e = su(), zt.updateQueue = e, e.stores = [t]) : (i = e.stores, i === null ? e.stores = [t] : i.push(t));
  }
  function Wd(t, e, i, a) {
    e.value = i, e.getSnapshot = a, tm(e) && em(t);
  }
  function $d(t, e, i) {
    return i(function() {
      tm(e) && em(t);
    });
  }
  function tm(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var i = e();
      return !en(t, i);
    } catch {
      return !0;
    }
  }
  function em(t) {
    var e = Tt(t, 2);
    e !== null && vn(e, t, 2);
  }
  function uc(t) {
    var e = nn();
    if (typeof t == "function") {
      var i = t;
      if (t = i(), zl) {
        ai(!0);
        try {
          i();
        } finally {
          ai(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ji,
      lastRenderedState: t
    }, e;
  }
  function nm(t, e, i, a) {
    return t.baseState = i, rc(
      t,
      te,
      typeof a == "function" ? a : ji
    );
  }
  function D_(t, e, i, a, o) {
    if (du(t)) throw Error(p(485));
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
        then: function(c) {
          r.listeners.push(c);
        }
      };
      ot.T !== null ? i(!0) : r.isTransition = !1, a(r), i = e.pending, i === null ? (r.next = e.pending = r, im(e, r)) : (r.next = i.next, e.pending = i.next = r);
    }
  }
  function im(t, e) {
    var i = e.action, a = e.payload, o = t.state;
    if (e.isTransition) {
      var r = ot.T, c = {};
      c.types = r !== null ? r.types : null, ot.T = c;
      try {
        var g = i(o, a), y = ot.S;
        y !== null && y(c, g), am(t, e, g);
      } catch (O) {
        fc(t, e, O);
      } finally {
        r !== null && c.types !== null && (r.types = c.types), ot.T = r;
      }
    } else
      try {
        r = i(o, a), am(t, e, r);
      } catch (O) {
        fc(t, e, O);
      }
  }
  function am(t, e, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(a) {
        lm(t, e, a);
      },
      function(a) {
        return fc(t, e, a);
      }
    ) : lm(t, e, i);
  }
  function lm(t, e, i) {
    e.status = "fulfilled", e.value = i, om(e), t.state = i, e = t.pending, e !== null && (i = e.next, i === e ? t.pending = null : (i = i.next, e.next = i, im(t, i)));
  }
  function fc(t, e, i) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = i, om(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function om(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function rm(t, e) {
    return e;
  }
  function sm(t, e) {
    if (Ct) {
      var i = ne.formState;
      if (i !== null) {
        t: {
          var a = zt;
          if (Ct) {
            if (ae) {
              e: {
                for (var o = ae, r = kn; o.nodeType !== 8; ) {
                  if (!r) {
                    o = null;
                    break e;
                  }
                  if (o = Yn(
                    o.nextSibling
                  ), o === null) {
                    o = null;
                    break e;
                  }
                }
                r = o.data, o = r === "F!" || r === "F" ? o : null;
              }
              if (o) {
                ae = Yn(
                  o.nextSibling
                ), a = o.data === "F!";
                break t;
              }
            }
            ba(a);
          }
          a = !1;
        }
        a && (e = i[0]);
      }
    }
    return i = nn(), i.memoizedState = i.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: rm,
      lastRenderedState: e
    }, i.queue = a, i = Am.bind(
      null,
      zt,
      a
    ), a.dispatch = i, a = uc(!1), r = gc.bind(
      null,
      zt,
      !1,
      a.queue
    ), a = nn(), o = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = o, i = D_.bind(
      null,
      zt,
      o,
      r,
      i
    ), o.dispatch = i, a.memoizedState = t, [e, i, !1];
  }
  function um(t) {
    var e = xe();
    return fm(e, te, t);
  }
  function fm(t, e, i) {
    if (e = rc(
      t,
      e,
      rm
    )[0], t = fu(ji)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Pr(e);
      } catch (c) {
        throw c === po ? tu : c;
      }
    else a = e;
    e = xe();
    var o = e.queue, r = o.dispatch;
    return i !== e.memoizedState && (zt.flags |= 2048, yo(
      9,
      { destroy: void 0 },
      R_.bind(null, o, i),
      null
    )), [a, r, t];
  }
  function R_(t, e) {
    t.action = e;
  }
  function cm(t) {
    var e = xe(), i = te;
    if (i !== null)
      return fm(e, i, t);
    xe(), e = e.memoizedState, i = xe();
    var a = i.queue.dispatch;
    return i.memoizedState = t, [e, a, !1];
  }
  function yo(t, e, i, a) {
    return t = { tag: t, create: i, deps: a, inst: e, next: null }, e = zt.updateQueue, e === null && (e = su(), zt.updateQueue = e), i = e.lastEffect, i === null ? e.lastEffect = t.next = t : (a = i.next, i.next = t, t.next = a, e.lastEffect = t), t;
  }
  function hm() {
    return xe().memoizedState;
  }
  function cu(t, e, i, a) {
    var o = nn();
    zt.flags |= t, o.memoizedState = yo(
      1 | e,
      { destroy: void 0 },
      i,
      a === void 0 ? null : a
    );
  }
  function hu(t, e, i, a) {
    var o = xe();
    a = a === void 0 ? null : a;
    var r = o.memoizedState.inst;
    te !== null && a !== null && ec(a, te.memoizedState.deps) ? o.memoizedState = yo(e, r, i, a) : (zt.flags |= t, o.memoizedState = yo(
      1 | e,
      r,
      i,
      a
    ));
  }
  function dm(t, e) {
    cu(8390656, 8, t, e);
  }
  function cc(t, e) {
    hu(2048, 8, t, e);
  }
  function B_(t) {
    zt.flags |= 4;
    var e = zt.updateQueue;
    if (e === null)
      e = su(), zt.updateQueue = e, e.events = [t];
    else {
      var i = e.events;
      i === null ? e.events = [t] : i.push(t);
    }
  }
  function mm(t) {
    var e = xe().memoizedState;
    return B_({ ref: e, nextImpl: t }), function() {
      if ((Vt & 2) !== 0) throw Error(p(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function pm(t, e) {
    return hu(4, 2, t, e);
  }
  function gm(t, e) {
    return hu(4, 4, t, e);
  }
  function vm(t, e) {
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
  function _m(t, e, i) {
    i = i != null ? i.concat([t]) : null, hu(4, 4, vm.bind(null, e, t), i);
  }
  function hc() {
  }
  function ym(t, e) {
    var i = xe();
    e = e === void 0 ? null : e;
    var a = i.memoizedState;
    return e !== null && ec(e, a[1]) ? a[0] : (i.memoizedState = [t, e], t);
  }
  function bm(t, e) {
    var i = xe();
    e = e === void 0 ? null : e;
    var a = i.memoizedState;
    if (e !== null && ec(e, a[1]))
      return a[0];
    if (a = t(), zl) {
      ai(!0);
      try {
        t();
      } finally {
        ai(!1);
      }
    }
    return i.memoizedState = [a, e], a;
  }
  function dc(t, e, i) {
    return i === void 0 || (Hi & 1073741824) !== 0 && (Bt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = i, t = Cp(), zt.lanes |= t, Na |= t, i);
  }
  function xm(t, e, i, a) {
    return en(i, e) ? i : za.current !== null ? (t = dc(t, i, a), en(t, e) || (Ee = !0), t) : (Hi & 106) === 0 || (Hi & 1073741824) !== 0 && (Bt & 261930) === 0 ? (Ee = !0, t.memoizedState = i) : (t = Cp(), zt.lanes |= t, Na |= t, e);
  }
  function Sm(t, e, i, a, o) {
    var r = _t.p;
    _t.p = r !== 0 && 8 > r ? r : 8;
    var c = ot.T, g = {};
    g.types = c !== null ? c.types : null, ot.T = g, gc(t, !1, e, i);
    try {
      var y = o(), O = ot.S;
      if (O !== null && O(g, y), y !== null && typeof y == "object" && typeof y.then == "function") {
        var R = C_(
          y,
          a
        );
        kr(
          t,
          e,
          R,
          En(t)
        );
      } else
        kr(
          t,
          e,
          a,
          En(t)
        );
    } catch (q) {
      kr(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: q },
        En()
      );
    } finally {
      _t.p = r, c !== null && g.types !== null && (c.types = g.types), ot.T = c;
    }
  }
  function Z_() {
  }
  function mc(t, e, i, a) {
    if (t.tag !== 5) throw Error(p(476));
    var o = Tm(t).queue;
    Sm(
      t,
      o,
      e,
      _n,
      i === null ? Z_ : function() {
        return wm(t), i(a);
      }
    );
  }
  function Tm(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: _n,
      baseState: _n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ji,
        lastRenderedState: _n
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
        lastRenderedReducer: ji,
        lastRenderedState: i
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function wm(t) {
    var e = Tm(t);
    e.next === null && (e = t.alternate.memoizedState), kr(
      t,
      e.next.queue,
      {},
      En()
    );
  }
  function pc() {
    return je(Ho);
  }
  function Em() {
    return xe().memoizedState;
  }
  function zm() {
    return xe().memoizedState;
  }
  function U_(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var i = En();
          t = wa(i);
          var a = Ea(e, t, i);
          a !== null && (vn(a, e, i), Br(a, e, i)), e = { cache: Yf() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function H_(t, e, i) {
    var a = En();
    i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, du(t) ? Om(e, i) : (i = vt(t, e, i, a), i !== null && (vn(i, t, a), Mm(i, e, a)));
  }
  function Am(t, e, i) {
    var a = En();
    kr(t, e, i, a);
  }
  function kr(t, e, i, a) {
    var o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (du(t)) Om(e, o);
    else {
      var r = t.alternate;
      if (t.lanes === 0 && (r === null || r.lanes === 0) && (r = e.lastRenderedReducer, r !== null))
        try {
          var c = e.lastRenderedState, g = r(c, i);
          if (o.hasEagerState = !0, o.eagerState = g, en(g, c))
            return F(t, e, o, 0), ne === null && G(), !1;
        } catch {
        } finally {
        }
      if (i = vt(t, e, o, a), i !== null)
        return vn(i, t, a), Mm(i, e, a), !0;
    }
    return !1;
  }
  function gc(t, e, i, a) {
    if (a = {
      lane: 2,
      revertLane: oh(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, du(t)) {
      if (e) throw Error(p(479));
    } else
      e = vt(
        t,
        i,
        a,
        2
      ), e !== null && vn(e, t, 2);
  }
  function du(t) {
    var e = t.alternate;
    return t === zt || e !== null && e === zt;
  }
  function Om(t, e) {
    vo = ou = !0;
    var i = t.pending;
    i === null ? e.next = e : (e.next = i.next, i.next = e), t.pending = e;
  }
  function Mm(t, e, i) {
    if ((i & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, i |= a, e.lanes = i, er(t, i);
    }
  }
  var mu = {
    readContext: je,
    use: uu,
    useCallback: ge,
    useContext: ge,
    useEffect: ge,
    useImperativeHandle: ge,
    useLayoutEffect: ge,
    useInsertionEffect: ge,
    useMemo: ge,
    useReducer: ge,
    useRef: ge,
    useState: ge,
    useDebugValue: ge,
    useDeferredValue: ge,
    useTransition: ge,
    useSyncExternalStore: ge,
    useId: ge,
    useHostTransitionStatus: ge,
    useFormState: ge,
    useActionState: ge,
    useOptimistic: ge,
    useMemoCache: ge,
    useCacheRefresh: ge,
    useEffectEvent: ge
  }, Cm = {
    readContext: je,
    use: uu,
    useCallback: function(t, e) {
      return nn().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: je,
    useEffect: dm,
    useImperativeHandle: function(t, e, i) {
      i = i != null ? i.concat([t]) : null, cu(
        4194308,
        4,
        vm.bind(null, e, t),
        i
      );
    },
    useLayoutEffect: function(t, e) {
      return cu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      cu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var i = nn();
      e = e === void 0 ? null : e;
      var a = t();
      if (zl) {
        ai(!0);
        try {
          t();
        } finally {
          ai(!1);
        }
      }
      return i.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, i) {
      var a = nn();
      if (i !== void 0) {
        var o = i(e);
        if (zl) {
          ai(!0);
          try {
            i(e);
          } finally {
            ai(!1);
          }
        }
      } else o = e;
      return a.memoizedState = a.baseState = o, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: o
      }, a.queue = t, t = t.dispatch = H_.bind(
        null,
        zt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = nn();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = uc(t);
      var e = t.queue, i = Am.bind(null, zt, e);
      return e.dispatch = i, [t.memoizedState, i];
    },
    useDebugValue: hc,
    useDeferredValue: function(t, e) {
      var i = nn();
      return dc(i, t, e);
    },
    useTransition: function() {
      var t = uc(!1);
      return t = Sm.bind(
        null,
        zt,
        t.queue,
        !0,
        !1
      ), nn().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, i) {
      var a = zt, o = nn();
      if (Ct) {
        if (i === void 0)
          throw Error(p(407));
        i = i();
      } else {
        if (i = e(), ne === null)
          throw Error(p(349));
        (Bt & 127) !== 0 || Fd(a, e, i);
      }
      o.memoizedState = i;
      var r = { value: i, getSnapshot: e };
      return o.queue = r, dm($d.bind(null, a, r, t), [
        t
      ]), a.flags |= 2048, yo(
        9,
        { destroy: void 0 },
        Wd.bind(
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
      var t = nn(), e = ne.identifierPrefix;
      if (Ct) {
        var i = di, a = hi;
        i = (a & ~(1 << 32 - Fe(a) - 1)).toString(32) + i, e = "_" + e + "R_" + i, i = ru++, 0 < i && (e += "H" + i.toString(32)), e += "_";
      } else
        i = L_++, e = "_" + e + "r_" + i.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: pc,
    useFormState: sm,
    useActionState: sm,
    useOptimistic: function(t) {
      var e = nn();
      e.memoizedState = e.baseState = t;
      var i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = i, e = gc.bind(
        null,
        zt,
        !0,
        i
      ), i.dispatch = e, [t, e];
    },
    useMemoCache: oc,
    useCacheRefresh: function() {
      return nn().memoizedState = U_.bind(
        null,
        zt
      );
    },
    useEffectEvent: function(t) {
      var e = nn(), i = { impl: t };
      return e.memoizedState = i, function() {
        if ((Vt & 2) !== 0)
          throw Error(p(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, Lm = {
    readContext: je,
    use: uu,
    useCallback: ym,
    useContext: je,
    useEffect: cc,
    useImperativeHandle: _m,
    useInsertionEffect: pm,
    useLayoutEffect: gm,
    useMemo: bm,
    useReducer: fu,
    useRef: hm,
    useState: function() {
      return fu(ji);
    },
    useDebugValue: hc,
    useDeferredValue: function(t, e) {
      var i = xe();
      return xm(
        i,
        te.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = fu(ji)[0], e = xe().memoizedState;
      return [
        typeof t == "boolean" ? t : Pr(t),
        e
      ];
    },
    useSyncExternalStore: Jd,
    useId: Em,
    useHostTransitionStatus: pc,
    useFormState: um,
    useActionState: um,
    useOptimistic: function(t, e) {
      var i = xe();
      return nm(i, te, t, e);
    },
    useMemoCache: oc,
    useCacheRefresh: zm,
    useEffectEvent: mm
  }, j_ = {
    readContext: je,
    use: uu,
    useCallback: ym,
    useContext: je,
    useEffect: cc,
    useImperativeHandle: _m,
    useInsertionEffect: pm,
    useLayoutEffect: gm,
    useMemo: bm,
    useReducer: sc,
    useRef: hm,
    useState: function() {
      return sc(ji);
    },
    useDebugValue: hc,
    useDeferredValue: function(t, e) {
      var i = xe();
      return te === null ? dc(i, t, e) : xm(
        i,
        te.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = sc(ji)[0], e = xe().memoizedState;
      return [
        typeof t == "boolean" ? t : Pr(t),
        e
      ];
    },
    useSyncExternalStore: Jd,
    useId: Em,
    useHostTransitionStatus: pc,
    useFormState: cm,
    useActionState: cm,
    useOptimistic: function(t, e) {
      var i = xe();
      return te !== null ? nm(i, te, t, e) : (i.baseState = t, [t, i.queue.dispatch]);
    },
    useMemoCache: oc,
    useCacheRefresh: zm,
    useEffectEvent: mm
  };
  function vc(t, e, i, a) {
    e = t.memoizedState, i = i(a, e), i = i == null ? e : st({}, e, i), t.memoizedState = i, t.lanes === 0 && (t.updateQueue.baseState = i);
  }
  var _c = {
    enqueueSetState: function(t, e, i) {
      t = t._reactInternals;
      var a = En(), o = wa(a);
      o.payload = e, i != null && (o.callback = i), e = Ea(t, o, a), e !== null && (vn(e, t, a), Br(e, t, a));
    },
    enqueueReplaceState: function(t, e, i) {
      t = t._reactInternals;
      var a = En(), o = wa(a);
      o.tag = 1, o.payload = e, i != null && (o.callback = i), e = Ea(t, o, a), e !== null && (vn(e, t, a), Br(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var i = En(), a = wa(i);
      a.tag = 2, e != null && (a.callback = e), e = Ea(t, a, i), e !== null && (vn(e, t, i), Br(e, t, i));
    }
  };
  function Nm(t, e, i, a, o, r, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, r, c) : e.prototype && e.prototype.isPureReactComponent ? !da(i, a) || !da(o, r) : !0;
  }
  function Dm(t, e, i, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(i, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(i, a), e.state !== t && _c.enqueueReplaceState(e, e.state, null);
  }
  function Al(t, e) {
    var i = e;
    if ("ref" in e) {
      i = {};
      for (var a in e)
        a !== "ref" && (i[a] = e[a]);
    }
    if (t = t.defaultProps) {
      i === e && (i = st({}, i));
      for (var o in t)
        i[o] === void 0 && (i[o] = t[o]);
    }
    return i;
  }
  function Rm(t) {
    v(t);
  }
  function Bm(t) {
    console.error(t);
  }
  function Zm(t) {
    v(t);
  }
  function pu(t, e) {
    try {
      var i = t.onUncaughtError;
      i(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Um(t, e, i) {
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
  function yc(t, e, i) {
    return i = wa(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      pu(t, e);
    }, i;
  }
  function Hm(t) {
    return t = wa(t), t.tag = 3, t;
  }
  function jm(t, e, i, a) {
    var o = i.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var r = a.value;
      t.payload = function() {
        return o(r);
      }, t.callback = function() {
        Um(e, i, a);
      };
    }
    var c = i.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      Um(e, i, a), typeof o != "function" && (Da === null ? Da = /* @__PURE__ */ new Set([this]) : Da.add(this));
      var g = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function P_(t, e, i, a, o) {
    if (i.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = i.alternate, e !== null && yl(
        e,
        i,
        o,
        !0
      ), i = Pe.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return Ie === null ? Zu() : i.alternate === null && ve === 0 && (ve = 3), i.flags &= -257, i.flags |= 65536, i.lanes = o, a === eu ? i.flags |= 16384 : (e = i.updateQueue, e === null ? i.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), ih(t, a, o)), !1;
          case 22:
            return i.flags |= 65536, a === eu ? i.flags |= 16384 : (e = i.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, i.updateQueue = e) : (i = e.retryQueue, i === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : i.add(a)), ih(t, a, o)), !1;
        }
        throw Error(p(435, i.tag));
      }
      return ih(t, a, o), Zu(), !1;
    }
    if (Ct)
      return e = Pe.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = o, a !== jf && (t = Error(p(422), { cause: a }), Cr(dn(t, i)))) : (a !== jf && (e = Error(p(423), {
        cause: a
      }), Cr(
        dn(e, i)
      )), t = t.current.alternate, t.flags |= 65536, o &= -o, t.lanes |= o, a = dn(a, i), o = yc(
        t.stateNode,
        a,
        o
      ), Kf(t, o), ve !== 4 && (ve = 2)), !1;
    var r = Error(p(520), { cause: a });
    if (r = dn(r, i), Kr === null ? Kr = [r] : Kr.push(r), ve !== 4 && (ve = 2), e === null) return !0;
    a = dn(a, i), i = e;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, t = o & -o, i.lanes |= t, t = yc(i.stateNode, a, t), Kf(i, t), !1;
        case 1:
          if (e = i.type, r = i.stateNode, (i.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (Da === null || !Da.has(r))))
            return i.flags |= 65536, o &= -o, i.lanes |= o, o = Hm(o), jm(
              o,
              t,
              i,
              a
            ), Kf(i, o), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var bc = Error(p(461)), Ee = !1;
  function Me(t, e, i, a) {
    e.child = t === null ? Yd(e, null, i, a) : El(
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
      var c = {};
      for (var g in a)
        g !== "ref" && (c[g] = a[g]);
    } else c = a;
    return bl(e), a = nc(
      t,
      e,
      i,
      c,
      r,
      o
    ), g = ic(), t !== null && !Ee ? (ac(t, e, o), Pi(t, e, o)) : (Ct && g && Is(e), e.flags |= 1, Me(t, e, a, o), e.child);
  }
  function km(t, e, i, a, o) {
    if (t === null) {
      var r = i.type;
      return typeof r == "function" && !Mr(r) && r.defaultProps === void 0 && i.compare === null ? (e.tag = 15, e.type = r, qm(
        t,
        e,
        r,
        a,
        o
      )) : (t = ml(
        i.type,
        null,
        a,
        e,
        e.mode,
        o
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (r = t.child, !Oc(t, o)) {
      var c = r.memoizedProps;
      if (i = i.compare, i = i !== null ? i : da, i(c, a) && t.ref === e.ref)
        return Pi(t, e, o);
    }
    return e.flags |= 1, t = Fn(r, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function qm(t, e, i, a, o) {
    if (t !== null) {
      var r = t.memoizedProps;
      if (da(r, a) && t.ref === e.ref)
        if (Ee = !1, e.pendingProps = a = r, Oc(t, o))
          (t.flags & 131072) !== 0 && (Ee = !0);
        else
          return e.lanes = t.lanes, Pi(t, e, o);
    }
    return xc(
      t,
      e,
      i,
      a,
      o
    );
  }
  function Ym(t, e, i, a) {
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
        return Gm(
          t,
          e,
          r,
          i,
          a
        );
      }
      if ((i & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && $s(
          e,
          r !== null ? r.cachePool : null
        ), r !== null ? Xd(e, r) : Ff(), Qd(e);
      else
        return a = e.lanes = 536870912, Gm(
          t,
          e,
          r !== null ? r.baseLanes | i : i,
          i,
          a
        );
    } else
      r !== null ? ($s(e, r.cachePool), Xd(e, r), Oa(), e.memoizedState = null) : (t !== null && $s(e, null), Ff(), Oa());
    return Me(t, e, o, i), e.child;
  }
  function qr(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Gm(t, e, i, a, o) {
    var r = Vf();
    return r = r === null ? null : { parent: Te._currentValue, pool: r }, e.memoizedState = {
      baseLanes: i,
      cachePool: r
    }, t !== null && $s(e, null), Ff(), Qd(e), t !== null && yl(t, e, a, !0), e.childLanes = o, null;
  }
  function gu(t, e) {
    return e = vu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Vm(t, e, i) {
    return El(e, t.child, null, i), t = gu(e, e.pendingProps), t.flags |= 2, xn(e), e.memoizedState = null, t;
  }
  function k_(t, e, i) {
    var a = e.pendingProps, o = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (Ct) {
        if (a.mode === "hidden")
          return t = gu(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, qr(null, t);
        if ($f(e), (t = ae) ? (t = vg(
          t,
          kn
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: _a !== null ? { id: hi, overflow: di } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = he(t), i.return = e, e.child = i, De = e, ae = null)) : t = null, t === null) throw ba(e);
        return e.lanes = 536870912, null;
      }
      return gu(e, a);
    }
    var r = t.memoizedState;
    if (r !== null) {
      var c = r.dehydrated;
      if ($f(e), o)
        if (e.flags & 256)
          e.flags &= -257, e = Vm(
            t,
            e,
            i
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(p(558));
      else if (Ee || yl(t, e, i, !1), o = (i & t.childLanes) !== 0, Ee || o) {
        if (za.current === null) {
          if (a = ne, a !== null && (c = Ss(a, i), c !== 0 && c !== r.retryLane))
            throw r.retryLane = c, Tt(t, c), vn(a, t, c), bc;
          Zu();
        }
        e = Vm(
          t,
          e,
          i
        );
      } else
        t = r.treeContext, ae = Yn(c.nextSibling), De = e, Ct = !0, ya = null, kn = !1, t !== null && Ld(e, t), e = gu(e, a), e.flags |= 134221824;
      return e;
    }
    return t = Fn(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function bo(t, e) {
    var i = e.ref;
    if (i === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof i != "function" && typeof i != "object")
        throw Error(p(284));
      (t === null || t.ref !== i) && (e.flags |= 4194816);
    }
  }
  function xc(t, e, i, a, o) {
    return bl(e), i = nc(
      t,
      e,
      i,
      a,
      void 0,
      o
    ), a = ic(), t !== null && !Ee ? (ac(t, e, o), Pi(t, e, o)) : (Ct && a && Is(e), e.flags |= 1, Me(t, e, i, o), e.child);
  }
  function Xm(t, e, i, a, o, r) {
    return bl(e), e.updateQueue = null, i = Kd(
      e,
      a,
      i,
      o
    ), Id(t), a = ic(), t !== null && !Ee ? (ac(t, e, r), Pi(t, e, r)) : (Ct && a && Is(e), e.flags |= 1, Me(t, e, i, r), e.child);
  }
  function Qm(t, e, i, a, o) {
    if (bl(e), e.stateNode === null) {
      var r = Oe, c = i.contextType;
      typeof c == "object" && c !== null && (r = je(c)), r = new i(a, r), e.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = _c, e.stateNode = r, r._reactInternals = e, r = e.stateNode, r.props = a, r.state = e.memoizedState, r.refs = {}, Qf(e), c = i.contextType, r.context = typeof c == "object" && c !== null ? je(c) : Oe, r.state = e.memoizedState, c = i.getDerivedStateFromProps, typeof c == "function" && (vc(
        e,
        i,
        c,
        a
      ), r.state = e.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (c = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), c !== r.state && _c.enqueueReplaceState(r, r.state, null), Ur(e, a, r, o), Zr(), r.state = e.memoizedState), typeof r.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      r = e.stateNode;
      var g = e.memoizedProps, y = Al(i, g);
      r.props = y;
      var O = r.context, R = i.contextType;
      c = Oe, typeof R == "object" && R !== null && (c = je(R));
      var q = i.getDerivedStateFromProps;
      R = typeof q == "function" || typeof r.getSnapshotBeforeUpdate == "function", g = e.pendingProps !== g, R || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (g || O !== c) && Dm(
        e,
        r,
        a,
        c
      ), Ta = !1;
      var E = e.memoizedState;
      r.state = E, Ur(e, a, r, o), Zr(), O = e.memoizedState, g || E !== O || Ta ? (typeof q == "function" && (vc(
        e,
        i,
        q,
        a
      ), O = e.memoizedState), (y = Ta || Nm(
        e,
        i,
        y,
        a,
        E,
        O,
        c
      )) ? (R || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()), typeof r.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = O), r.props = a, r.state = O, r.context = c, a = y) : (typeof r.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      r = e.stateNode, If(t, e), c = e.memoizedProps, R = Al(i, c), r.props = R, q = e.pendingProps, E = r.context, O = i.contextType, y = Oe, typeof O == "object" && O !== null && (y = je(O)), g = i.getDerivedStateFromProps, (O = typeof g == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (c !== q || E !== y) && Dm(
        e,
        r,
        a,
        y
      ), Ta = !1, E = e.memoizedState, r.state = E, Ur(e, a, r, o), Zr();
      var N = e.memoizedState;
      c !== q || E !== N || Ta || t !== null && t.dependencies !== null && Fs(t.dependencies) ? (typeof g == "function" && (vc(
        e,
        i,
        g,
        a
      ), N = e.memoizedState), (R = Ta || Nm(
        e,
        i,
        R,
        a,
        E,
        N,
        y
      ) || t !== null && t.dependencies !== null && Fs(t.dependencies)) ? (O || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(a, N, y), typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(
        a,
        N,
        y
      )), typeof r.componentDidUpdate == "function" && (e.flags |= 4), typeof r.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof r.componentDidUpdate != "function" || c === t.memoizedProps && E === t.memoizedState || (e.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && E === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = N), r.props = a, r.state = N, r.context = y, a = R) : (typeof r.componentDidUpdate != "function" || c === t.memoizedProps && E === t.memoizedState || (e.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && E === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return r = a, bo(t, e), a = (e.flags & 128) !== 0, r || a ? (r = e.stateNode, i = a && typeof i.getDerivedStateFromError != "function" ? null : r.render(), e.flags |= 1, t !== null && a ? (e.child = El(
      e,
      t.child,
      null,
      o
    ), e.child = El(
      e,
      null,
      i,
      o
    )) : Me(t, e, i, o), e.memoizedState = r.state, t = e.child) : t = Pi(
      t,
      e,
      o
    ), t;
  }
  function Im(t, e, i, a) {
    return vl(), e.flags |= 256, Me(t, e, i, a), e.child;
  }
  var Sc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Tc(t) {
    return { baseLanes: t, cachePool: Ud() };
  }
  function wc(t, e, i) {
    return t = t !== null ? t.childLanes & ~i : 0, e && (t |= wn), t;
  }
  function Km(t, e, i) {
    var a = e.pendingProps, o = !1, r = (e.flags & 128) !== 0, c;
    if ((c = r) || (c = t !== null && t.memoizedState === null ? !1 : (ke.current & 2) !== 0), c && (o = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (Ct) {
        if (o ? Aa(e) : Oa(), (t = ae) ? (t = vg(
          t,
          kn
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: _a !== null ? { id: hi, overflow: di } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = he(t), i.return = e, e.child = i, De = e, ae = null)) : t = null, t === null) throw ba(e);
        return Th(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return r = a.children, a = a.fallback, o ? (Oa(), o = e.mode, r = vu(
        { mode: "hidden", children: r },
        o
      ), a = Ri(
        a,
        o,
        i,
        null
      ), r.return = e, a.return = e, r.sibling = a, e.child = r, a = e.child, a.memoizedState = Tc(i), a.childLanes = wc(
        t,
        c,
        i
      ), e.memoizedState = Sc, qr(null, a)) : (Aa(e), Ec(e, r));
    }
    var g = t.memoizedState;
    if (g !== null) {
      var y = g.dehydrated;
      if (y !== null)
        return q_(
          t,
          e,
          r,
          c,
          a,
          y,
          g,
          i
        );
    }
    return o ? (Oa(), o = a.fallback, r = e.mode, g = t.child, y = g.sibling, a = Fn(g, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = g.subtreeFlags & 1206910976, y !== null ? o = Fn(y, o) : (o = Ri(
      o,
      r,
      i,
      null
    ), o.flags |= 2), o.return = e, a.return = e, a.sibling = o, e.child = a, qr(null, a), a = e.child, o = t.child.memoizedState, o === null ? o = Tc(i) : (r = o.cachePool, r !== null ? (g = Te._currentValue, r = r.parent !== g ? { parent: g, pool: g } : r) : r = Ud(), o = {
      baseLanes: o.baseLanes | i,
      cachePool: r
    }), a.memoizedState = o, a.childLanes = wc(
      t,
      c,
      i
    ), e.memoizedState = Sc, qr(t.child, a)) : (Aa(e), i = t.child, t = i.sibling, i = Fn(i, {
      mode: "visible",
      children: a.children
    }), i.return = e, i.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = i, e.memoizedState = null, i);
  }
  function Ec(t, e) {
    return e = vu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function vu(t, e) {
    return t = be(22, t, null, e), t.lanes = 0, t;
  }
  function _u(t, e, i) {
    return El(e, t.child, null, i), t = Ec(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function q_(t, e, i, a, o, r, c, g) {
    if (i)
      return e.flags & 256 ? (Aa(e), e.flags &= -257, _u(
        t,
        e,
        g
      )) : e.memoizedState !== null ? (Oa(), e.child = t.child, e.flags |= 128, null) : (Oa(), r = o.fallback, c = e.mode, o = vu(
        { mode: "visible", children: o.children },
        c
      ), r = Ri(
        r,
        c,
        g,
        null
      ), r.flags |= 2, o.return = e, r.return = e, o.sibling = r, e.child = o, El(e, t.child, null, g), o = e.child, o.memoizedState = Tc(g), o.childLanes = wc(
        t,
        a,
        g
      ), e.memoizedState = Sc, qr(null, o));
    if (Aa(e), Th(r)) {
      if (a = r.nextSibling && r.nextSibling.dataset, a) var y = a.dgst;
      return a = y, a !== "" && (o = Error(p(419)), o.stack = "", o.digest = a, Cr({ value: o, source: null, stack: null })), _u(
        t,
        e,
        g
      );
    }
    if (Ee || yl(t, e, g, !1), a = (g & t.childLanes) !== 0, Ee || a) {
      if (za.current !== null)
        return _u(
          t,
          e,
          g
        );
      if (a = ne, a !== null && (o = Ss(
        a,
        g
      ), o !== 0 && o !== c.retryLane))
        throw c.retryLane = o, Tt(t, o), vn(a, t, o), bc;
      return Sh(r) || Zu(), _u(
        t,
        e,
        g
      );
    }
    return Sh(r) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, ae = Yn(r.nextSibling), De = e, Ct = !0, ya = null, kn = !1, t !== null && Ld(e, t), e = Ec(
      e,
      o.children
    ), e.flags |= 134221824, e);
  }
  function Jm(t, e, i) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Js(t.return, e, i);
  }
  function Fm(t) {
    for (var e = null; t !== null; ) {
      var i = t.alternate;
      i !== null && lu(i) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function yu(t, e, i, a, o, r) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: i,
      tailMode: o,
      treeForkCount: r
    } : (c.isBackwards = e, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = i, c.tailMode = o, c.treeForkCount = r);
  }
  function zc(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var i = e.sibling;
      e.sibling = t.child, t.child = e, e = i;
    }
  }
  function Ac(t, e, i) {
    var a = e.pendingProps, o = a.revealOrder, r = a.tail;
    a = a.children;
    var c = ke.current;
    if (e.flags & 128)
      return Hr(e, c), null;
    var g = (c & 2) !== 0;
    if (g ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, Hr(e, c), o === "backwards" && t !== null ? (zc(t), Me(t, e, a, i), zc(t)) : Me(t, e, a, i), a = Ct ? gl : 0, !g && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Jm(t, i, e);
        else if (t.tag === 19)
          Jm(t, i, e);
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
        i = Fm(e.child), i === null ? (o = e.child, e.child = null) : (o = i.sibling, i.sibling = null, zc(e)), yu(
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
          if (t = o.alternate, t !== null && lu(t) === null) {
            e.child = o;
            break;
          }
          t = o.sibling, o.sibling = i, i = o, o = t;
        }
        yu(
          e,
          !0,
          i,
          null,
          r,
          a
        );
        break;
      case "together":
        yu(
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
        i = Fm(e.child), i === null ? (o = e.child, e.child = null) : (o = i.sibling, i.sibling = null), yu(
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
  function Wm(t, e, i) {
    var a = e.pendingProps;
    return xa(e, e.type, a.value), Me(t, e, a.children, i), e.child;
  }
  function Pi(t, e, i) {
    if (t !== null && (e.dependencies = t.dependencies), Na |= e.lanes, (i & e.childLanes) === 0)
      if (t !== null) {
        if (yl(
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
      for (t = e.child, i = Fn(t, t.pendingProps), e.child = i, i.return = e; t.sibling !== null; )
        t = t.sibling, i = i.sibling = Fn(t, t.pendingProps), i.return = e;
      i.sibling = null;
    }
    return e.child;
  }
  function Oc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Fs(t)));
  }
  function Y_(t, e, i) {
    switch (e.tag) {
      case 3:
        Ka(e, e.stateNode.containerInfo), xa(e, Te, t.memoizedState.cache), vl();
        break;
      case 27:
      case 5:
        Xo(e);
        break;
      case 4:
        Ka(e, e.stateNode.containerInfo);
        break;
      case 10:
        xa(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, $f(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Aa(e), e.flags |= 128, null;
          a = yl(
            t,
            e,
            i,
            !1
          );
          var o = e.child.childLanes;
          return a || (i & o) !== 0 ? Km(t, e, i) : (Aa(e), t = Pi(
            t,
            e,
            i
          ), t !== null ? t.sibling : null);
        }
        Aa(e);
        break;
      case 19:
        if (e.flags & 128)
          return Ac(
            t,
            e,
            i
          );
        if (o = (t.flags & 128) !== 0, a = (i & e.childLanes) !== 0, a || (yl(
          t,
          e,
          i,
          !1
        ), a = (i & e.childLanes) !== 0), o) {
          if (a)
            return Ac(
              t,
              e,
              i
            );
          e.flags |= 128;
        }
        if (o = e.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Hr(e, ke.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Ym(
          t,
          e,
          i,
          e.pendingProps
        );
      case 24:
        xa(e, Te, t.memoizedState.cache);
    }
    return Pi(t, e, i);
  }
  function $m(t, e, i) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Ee = !0;
      else {
        if (!Oc(t, i) && (e.flags & 128) === 0)
          return Ee = !1, Y_(
            t,
            e,
            i
          );
        Ee = (t.flags & 131072) !== 0;
      }
    else
      Ee = !1, Ct && (e.flags & 1048576) !== 0 && Cd(e, gl, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Tl(e.elementType), e.type = t, typeof t == "function")
            Mr(t) ? (a = Al(t, a), e.tag = 1, e = Qm(
              null,
              e,
              t,
              a,
              i
            )) : (e.tag = 0, e = xc(
              null,
              e,
              t,
              a,
              i
            ));
          else {
            if (t != null) {
              var o = t.$$typeof;
              if (o === K) {
                e.tag = 11, e = Pm(
                  null,
                  e,
                  t,
                  a,
                  i
                );
                break t;
              } else if (o === et) {
                e.tag = 14, e = km(
                  null,
                  e,
                  t,
                  a,
                  i
                );
                break t;
              } else if (o === fe) {
                e.tag = 10, e.type = t, e = Wm(
                  null,
                  e,
                  i
                );
                break t;
              }
            }
            throw e = Ht(t) || t, Error(p(306, e, ""));
          }
        }
        return e;
      case 0:
        return xc(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 1:
        return a = e.type, o = Al(
          a,
          e.pendingProps
        ), Qm(
          t,
          e,
          a,
          o,
          i
        );
      case 3:
        t: {
          if (Ka(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(p(387));
          a = e.pendingProps;
          var r = e.memoizedState;
          o = r.element, If(t, e), Ur(e, a, null, i);
          var c = e.memoizedState;
          if (a = c.cache, xa(e, Te, a), a !== r.cache && qf(
            e,
            [Te],
            i,
            !0
          ), Zr(), a = c.element, r.isDehydrated)
            if (r = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = r, e.memoizedState = r, e.flags & 256) {
              e = Im(
                t,
                e,
                a,
                i
              );
              break t;
            } else if (a !== o) {
              o = dn(
                Error(p(424)),
                e
              ), Cr(o), e = Im(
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
              for (ae = Yn(t.firstChild), De = e, Ct = !0, ya = null, kn = !0, i = Yd(
                e,
                null,
                a,
                i
              ), e.child = i; i; )
                i.flags = i.flags & -3 | 134221824, i = i.sibling;
            }
          else {
            if (vl(), a === o) {
              e = Pi(
                t,
                e,
                i
              );
              break t;
            }
            Me(t, e, a, i);
          }
          e = e.child;
        }
        return e;
      case 26:
        return bo(t, e), t === null ? (i = wg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = i : Ct || (e.stateNode = ig(
          e.type,
          e.pendingProps,
          Cn.current,
          e
        )) : e.memoizedState = wg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Xo(e), t === null && Ct && (a = e.stateNode = bg(
          e.type,
          e.pendingProps,
          Cn.current
        ), De = e, kn = !0, o = ae, Za(e.type) ? (wh = o, ae = Yn(a.firstChild)) : ae = o), Me(
          t,
          e,
          e.pendingProps.children,
          i
        ), bo(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && Ct && ((o = a = ae) && (a = U0(
          a,
          e.type,
          e.pendingProps,
          kn
        ), a !== null ? (e.stateNode = a, De = e, ae = Yn(a.firstChild), kn = !1, o = !0) : o = !1), o || ba(e)), Xo(e), o = e.type, r = e.pendingProps, c = t !== null ? t.memoizedProps : null, a = r.children, ph(o, r) ? a = null : c !== null && ph(o, c) && (e.flags |= 32), e.memoizedState !== null && (o = nc(
          t,
          e,
          N_,
          null,
          null,
          i
        ), Ho._currentValue = o), bo(t, e), Me(t, e, a, i), e.child;
      case 6:
        return t === null && Ct && ((t = i = ae) && (i = H0(
          i,
          e.pendingProps,
          kn
        ), i !== null ? (e.stateNode = i, De = e, ae = null, t = !0) : t = !1), t || ba(e)), null;
      case 13:
        return Km(t, e, i);
      case 4:
        return Ka(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = El(
          e,
          null,
          a,
          i
        ) : Me(t, e, a, i), e.child;
      case 11:
        return Pm(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 7:
        return a = e.pendingProps, bo(t, e), Me(t, e, a, i), e.child;
      case 8:
        return Me(
          t,
          e,
          e.pendingProps.children,
          i
        ), e.child;
      case 12:
        return Me(
          t,
          e,
          e.pendingProps.children,
          i
        ), e.child;
      case 10:
        return Wm(t, e, i);
      case 9:
        return o = e.type._context, a = e.pendingProps.children, bl(e), o = je(o), a = a(o), e.flags |= 1, Me(t, e, a, i), e.child;
      case 14:
        return km(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 15:
        return qm(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 19:
        return Ac(t, e, i);
      case 31:
        return k_(t, e, i);
      case 22:
        return Ym(
          t,
          e,
          i,
          e.pendingProps
        );
      case 24:
        return bl(e), a = je(Te), t === null ? (o = Vf(), o === null && (o = ne, r = Yf(), o.pooledCache = r, r.refCount++, r !== null && (o.pooledCacheLanes |= i), o = r), e.memoizedState = { parent: a, cache: o }, Qf(e), xa(e, Te, o)) : ((t.lanes & i) !== 0 && (If(t, e), Ur(e, null, null, i), Zr()), o = t.memoizedState, r = e.memoizedState, o.parent !== a ? (o = { parent: a, cache: a }, e.memoizedState = o, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = o), xa(e, Te, a)) : (a = r.cache, xa(e, Te, a), a !== o.cache && qf(
          e,
          [Te],
          i,
          !0
        ))), Me(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : Ct && Is(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : bo(t, e), Me(t, e, a.children, i), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(p(156, e.tag));
  }
  function ki(t) {
    t.flags |= 4;
  }
  function Mc(t, e, i, a, o) {
    var r;
    if ((r = (t.mode & 32) !== 0) && (r = i === null ? Og(e, a) : Og(e, a) && (a.src !== i.src || a.srcSet !== i.srcSet)), r) {
      if (t.flags |= 16777216, (o & 335544128) === o)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Rp()) t.flags |= 8192;
        else
          throw wl = eu, Xf;
    } else t.flags &= -16777217;
  }
  function tp(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Mg(e))
      if (Rp()) t.flags |= 8192;
      else
        throw wl = eu, Xf;
  }
  function bu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? $o() : 536870912, t.lanes |= e, Eo |= e);
  }
  function Yr(t, e) {
    if (!Ct)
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
  function G_(t, e, i) {
    var a = e.pendingProps;
    switch (Hf(e), e.tag) {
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
        return i = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Ui(Te), Ki(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (t === null || t.child === null) && (ho(e) ? ki(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Pf())), le(e), null;
      case 26:
        var o = e.type, r = e.memoizedState;
        return t === null ? (ki(e), r !== null ? (le(e), tp(e, r)) : (le(e), Mc(
          e,
          o,
          null,
          a,
          i
        ))) : r ? r !== t.memoizedState ? (ki(e), le(e), tp(e, r)) : (le(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && ki(e), le(e), Mc(
          e,
          o,
          t,
          a,
          i
        )), null;
      case 27:
        if (Ji(e), i = Cn.current, o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && ki(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(p(166));
            return le(e), e.subtreeFlags &= -33554433, null;
          }
          t = Mn.current, ho(e) ? Nd(e) : (t = bg(o, a, i), e.stateNode = t, ki(e));
        }
        return le(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Ji(e), o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && ki(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(p(166));
            return le(e), e.subtreeFlags &= -33554433, null;
          }
          if (r = Mn.current, ho(e))
            Nd(e);
          else {
            var c = ts(
              Cn.current
            );
            switch (r) {
              case 1:
                r = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  o
                );
                break;
              case 2:
                r = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  o
                );
                break;
              default:
                switch (o) {
                  case "svg":
                    r = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      o
                    );
                    break;
                  case "math":
                    r = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o
                    );
                    break;
                  case "script":
                    r = c.createElement("div"), r.innerHTML = "<script><\/script>", r = r.removeChild(
                      r.firstChild
                    );
                    break;
                  case "select":
                    r = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? r.multiple = !0 : a.size && (r.size = a.size);
                    break;
                  default:
                    r = typeof a.is == "string" ? c.createElement(o, { is: a.is }) : c.createElement(o);
                }
            }
            r[Ae] = e, r[Ce] = a;
            t: for (c = e.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                r.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === e) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === e)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            e.stateNode = r;
            t: switch (Ye(r, o, a), o) {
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
            a && ki(e);
          }
        }
        return le(e), e.subtreeFlags &= -33554433, Mc(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          i
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && ki(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(p(166));
          if (t = Cn.current, ho(e)) {
            if (t = e.stateNode, i = e.memoizedProps, a = null, o = De, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  a = o.memoizedProps;
              }
            t[Ae] = e, t = !!(t.nodeValue === i || a !== null && a.suppressHydrationWarning === !0 || $p(t.nodeValue, i)), t || ba(e, !0);
          } else
            t = ts(t).createTextNode(
              a
            ), t[Ae] = e, e.stateNode = t;
        }
        return le(e), null;
      case 31:
        if (i = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = ho(e), i !== null) {
            if (t === null) {
              if (!a) throw Error(p(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(557));
              t[Ae] = e;
            } else
              vl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            le(e), t = !1;
          } else
            i = Pf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), t = !0;
          if (!t)
            return e.flags & 256 ? (xn(e), e) : (xn(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(p(558));
        }
        return le(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (o = ho(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!o) throw Error(p(318));
              if (o = e.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(p(317));
              o[Ae] = e;
            } else
              vl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            le(e), o = !1;
          } else
            o = Pf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return e.flags & 256 ? (xn(e), e) : (xn(e), null);
        }
        return xn(e), (e.flags & 128) !== 0 ? (e.lanes = i, e) : (i = a !== null, t = t !== null && t.memoizedState !== null, i && (a = e.child, o = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (o = a.alternate.memoizedState.cachePool.pool), r = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (r = a.memoizedState.cachePool.pool), r !== o && (a.flags |= 2048)), i !== t && i && (e.child.flags |= 8192), bu(e, e.updateQueue), le(e), null);
      case 4:
        return Ki(), t === null && fh(e.stateNode.containerInfo), e.flags |= 67108864, le(e), null;
      case 10:
        return Ui(e.type), le(e), null;
      case 19:
        if (tc(e), a = e.memoizedState, a === null) return le(e), null;
        if (o = (e.flags & 128) !== 0, r = a.rendering, r === null)
          if (o) Yr(a, !1);
          else {
            if (ve !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (r = lu(t), r !== null) {
                  for (e.flags |= 128, Yr(a, !1), t = r.updateQueue, e.updateQueue = t, bu(e, t), e.subtreeFlags = 0, t = i, i = e.child; i !== null; )
                    Xs(i, t), i = i.sibling;
                  return Hr(
                    e,
                    ke.current & 1 | 2
                  ), Ct && Bi(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Je() > Nu && (e.flags |= 128, o = !0, Yr(a, !1), e.lanes = 4194304);
          }
        else {
          if (!o)
            if (t = lu(r), t !== null) {
              if (e.flags |= 128, o = !0, t = t.updateQueue, e.updateQueue = t, bu(e, t), Yr(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !r.alternate && !Ct)
                return le(e), null;
            } else
              2 * Je() - a.renderingStartTime > Nu && i !== 536870912 && (e.flags |= 128, o = !0, Yr(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Je(), t.sibling = null, r = ke.current, r = o ? r & 1 | 2 : r & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !i || Ct ? Hr(e, r) : (i = r, Gt(Pe, e), Gt(ke, i), Ie === null && (Ie = e)), Ct && Bi(e, a.treeForkCount), t;
        }
        return le(e), null;
      case 22:
      case 23:
        return xn(e), Wf(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (i & 536870912) !== 0 && (e.flags & 128) === 0 && (le(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : le(e), i = e.updateQueue, i !== null && bu(e, i.retryQueue), i = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== i && (e.flags |= 2048), t !== null && ye(Sl), null;
      case 24:
        return i = null, t !== null && (i = t.memoizedState.cache), e.memoizedState.cache !== i && (e.flags |= 2048), Ui(Te), le(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, le(e), null;
    }
    throw Error(p(156, e.tag));
  }
  function V_(t, e) {
    switch (Hf(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Ui(Te), Ki(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Ji(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (xn(e), e.alternate === null)
            throw Error(p(340));
          vl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (xn(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(p(340));
          vl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return tc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ki(), null;
      case 10:
        return Ui(e.type), null;
      case 22:
      case 23:
        return xn(e), Wf(), t !== null && ye(Sl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Ui(Te), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ep(t, e) {
    switch (Hf(e), e.tag) {
      case 3:
        Ui(Te), Ki();
        break;
      case 26:
      case 27:
      case 5:
        Ji(e);
        break;
      case 4:
        Ki();
        break;
      case 31:
        e.memoizedState !== null && xn(e);
        break;
      case 13:
        xn(e);
        break;
      case 19:
        tc(e);
        break;
      case 10:
        Ui(e.type);
        break;
      case 22:
      case 23:
        xn(e), Wf(), t !== null && ye(Sl);
        break;
      case 24:
        Ui(Te);
    }
  }
  function Gr(t, e) {
    try {
      var i = e.updateQueue, a = i !== null ? i.lastEffect : null;
      if (a !== null) {
        var o = a.next;
        i = o;
        do {
          if ((i.tag & t) === t) {
            a = void 0;
            var r = i.create, c = i.inst;
            a = r(), c.destroy = a;
          }
          i = i.next;
        } while (i !== o);
      }
    } catch (g) {
      Ft(e, e.return, g);
    }
  }
  function Ma(t, e, i) {
    try {
      var a = e.updateQueue, o = a !== null ? a.lastEffect : null;
      if (o !== null) {
        var r = o.next;
        a = r;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, g = c.destroy;
            if (g !== void 0) {
              c.destroy = void 0, o = e;
              var y = i, O = g;
              try {
                O();
              } catch (R) {
                Ft(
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
      Ft(e, e.return, R);
    }
  }
  function np(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var i = t.stateNode;
      try {
        Vd(e, i);
      } catch (a) {
        Ft(t, t.return, a);
      }
    }
  }
  function ip(t, e, i) {
    i.props = Al(
      t.type,
      t.memoizedProps
    ), i.state = t.memoizedState;
    try {
      i.componentWillUnmount();
    } catch (a) {
      Ft(t, e, a);
    }
  }
  function mi(t, e) {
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
              var c = new zn(t);
              w(
                t.child,
                !1,
                B0,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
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
  function qe(t, e) {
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
  function xu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var i = 0; i < e.length; i++)
        gg(
          t.stateNode,
          e[i]
        );
  }
  function ap(t) {
    for (var e = t.return; e !== null && (Lc(e) && gg(t.stateNode, e.stateNode), !Cc(e)); )
      e = e.return;
  }
  function Vr(t) {
    for (var e = t.return; e !== null && (Lc(e) && Z0(t.stateNode, e.stateNode), !Cc(e)); )
      e = e.return;
  }
  function Cc(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Lc(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Nc(t) {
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
  function Dc(t, e, i) {
    try {
      var a = t.stateNode;
      v0(a, t.type, i, e), a[Ce] = e;
    } catch (o) {
      Ft(t, t.return, o);
    }
  }
  function lp(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Za(t.type) || t.tag === 4;
  }
  function Rc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || lp(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Za(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Bc(t, e, i, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(o, e) : (e = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, e.appendChild(o), i = i._reactRootContainer, i != null || e.onclick !== null || (e.onclick = bn)), xu(t, a), Rt = !0;
    else if (o !== 4 && (o === 27 && (xu(t, a), a = null, Za(t.type) && (i = t.stateNode, e = null)), t = t.child, t !== null))
      for (Bc(
        t,
        e,
        i,
        a
      ), t = t.sibling; t !== null; )
        Bc(
          t,
          e,
          i,
          a
        ), t = t.sibling;
  }
  function Su(t, e, i, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? i.insertBefore(o, e) : i.appendChild(o), xu(t, a), Rt = !0;
    else if (o !== 4 && (o === 27 && (xu(t, a), a = null, Za(t.type) && (i = t.stateNode)), t = t.child, t !== null))
      for (Su(
        t,
        e,
        i,
        a
      ), t = t.sibling; t !== null; )
        Su(
          t,
          e,
          i,
          a
        ), t = t.sibling;
  }
  function op(t) {
    var e = t.stateNode, i = t.memoizedProps;
    try {
      for (var a = t.type, o = e.attributes; o.length; )
        e.removeAttributeNode(o[0]);
      Ye(e, a, i), e[Ae] = t, e[Ce] = i;
    } catch (r) {
      Ft(t, t.return, r);
    }
  }
  var Tu = !1, Sn = null;
  function rp(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Tu = !0);
  }
  var pi = null;
  function sp() {
    var t = pi;
    return pi = null, t;
  }
  var mn = 0;
  function xo(t, e, i, a, o) {
    return mn = 0, up(
      t.child,
      e,
      i,
      a,
      o
    );
  }
  function up(t, e, i, a, o) {
    for (var r = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (a !== null) {
          var g = _h(c);
          a.push(g), g.view && (r = !0);
        } else
          r || _h(c).view && (r = !0);
        Tu = !0, sg(
          c,
          mn === 0 ? e : e + "_" + mn,
          i
        ), mn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o || up(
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
  function gi(t, e) {
    for (; t !== null; )
      t.tag === 5 ? ug(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || gi(
        t.child,
        e
      )), t = t.sibling;
  }
  function wu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (wu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(p(544));
          var i = e.name;
          e = h(e.default, e.share), e !== "none" && (xo(
            t,
            i,
            e,
            null,
            !1
          ) || gi(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Zc(t, e) {
    if (t.tag === 30) {
      var i = t.stateNode, a = t.memoizedProps, o = s(a, i), r = h(
        a.default,
        i.paired ? a.share : a.enter
      );
      r !== "none" ? xo(t, o, r, null, !1) ? (wu(t), i.paired || e || Mo(t, a.onEnter)) : gi(t.child, !1) : wu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Zc(t, e), t = t.sibling;
    else wu(t);
  }
  function Uc(t) {
    if (Sn !== null && Sn.size !== 0) {
      var e = Sn;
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
                  if (r !== "none" && (xo(
                    t,
                    a,
                    r,
                    null,
                    !1
                  ) ? (r = t.stateNode, o.paired = r, r.paired = o, Mo(t, i.onShare)) : gi(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Uc(t);
          }
          t = t.sibling;
        }
    }
  }
  function Hc(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, i = s(e, t.stateNode), a = Sn !== null ? Sn.get(i) : void 0, o = h(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      o !== "none" && (xo(t, i, o, null, !1) ? a !== void 0 ? (o = t.stateNode, a.paired = o, o.paired = a, Sn.delete(i), Mo(t, e.onShare)) : Mo(t, e.onExit) : gi(t.child, !1)), Sn !== null && Uc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Hc(t), t = t.sibling;
    else
      Sn !== null && Uc(t);
  }
  function fp(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, i = s(e, t.stateNode);
        e = h(e.default, e.update), t.flags &= -5, e !== "none" && xo(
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
  function jc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, gi(t.child, !1));
          }
          jc(t);
        }
        t = t.sibling;
      }
  }
  function Eu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, gi(t.child, !1), jc(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Eu(t), t = t.sibling;
    else jc(t);
  }
  function cp(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? gi(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && cp(t), t = t.sibling;
  }
  function Pc(t, e, i, a, o, r, c) {
    for (var g = !1; e !== null; ) {
      if (e.tag === 5) {
        var y = e.stateNode;
        if (r !== null && mn < r.length) {
          var O = r[mn], R = _h(y);
          (O.view || R.view) && (g = !0);
          var q;
          if (q = (t.flags & 4) === 0)
            if (R.clip) q = !0;
            else {
              q = O.rect;
              var E = R.rect;
              q = q.y !== E.y || q.x !== E.x || q.height !== E.height || q.width !== E.width;
            }
          q && (t.flags |= 4), R.abs ? R = !O.abs : (O = O.rect, R = R.rect, R = O.height !== R.height || O.width !== R.width), R && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && sg(
          y,
          mn === 0 ? i : i + "_" + mn,
          o
        ), g && (t.flags & 4) !== 0 || (pi === null && (pi = []), pi.push(
          y,
          mn === 0 ? a : a + "_" + mn,
          e.memoizedProps
        )), mn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c ? t.flags |= e.flags & 32 : Pc(
        t,
        e.child,
        i,
        a,
        o,
        r,
        c
      ) && (g = !0));
      e = e.sibling;
    }
    return g;
  }
  function hp(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var i = t.memoizedProps, a = t.stateNode, o = s(i, a), r = h(i.default, i.update), c;
        c = t.memoizedState, t.memoizedState = null, a = t;
        var g = t.child;
        mn = 0, o = Pc(
          a,
          g,
          o,
          o,
          r,
          c,
          !1
        ), (t.flags & 4) !== 0 && o && Mo(t, i.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && hp(t);
      t = t.sibling;
    }
  }
  var Re = !1, Qt = !1, vi = !1, kc = !1, dp = typeof WeakSet == "function" ? WeakSet : Set, Be = null, _i = !1, Xr = !1, zu = !1, qc = !1;
  function X_(t, e, i) {
    if (t = t.containerInfo, dh = jo, t = xr(t), so(t)) {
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
            var r = o.anchorOffset, c = o.focusNode;
            o = o.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var g = 0, y = -1, O = -1, R = 0, q = 0, E = t, N = null;
            e: for (; ; ) {
              for (var J; E !== a || r !== 0 && E.nodeType !== 3 || (y = g + r), E !== c || o !== 0 && E.nodeType !== 3 || (O = g + o), E.nodeType === 3 && (g += E.nodeValue.length), (J = E.firstChild) !== null; )
                N = E, E = J;
              for (; ; ) {
                if (E === t) break e;
                if (N === a && ++R === r && (y = g), N === c && ++q === o && (O = g), (J = E.nextSibling) !== null) break;
                E = N, N = E.parentNode;
              }
              E = J;
            }
            a = y === -1 || O === -1 ? null : { start: y, end: O };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (mh = { focusedElem: t, selectionRange: a }, jo = !1, i = (i & 335544064) === i, Be = e, e = i ? 9270 : 1024; Be !== null; ) {
      if (t = Be, i && (a = t.deletions, a !== null))
        for (r = 0; r < a.length; r++)
          i && Hc(a[r]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        i && rp(t), Au(i);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && i && Hc(a), Au(i);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            i && rp(t), Au(i);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Be = a) : (i && fp(t), Au(i));
      }
    }
    Sn = null;
  }
  function Au(t) {
    for (; Be !== null; ) {
      var e = Be, i = t, a = e.alternate, o = e.flags;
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
              var c = Al(
                e.type,
                o
              );
              i = r.getSnapshotBeforeUpdate(
                c,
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
              xh(a);
            else if (i === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  xh(a);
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
          ), o = e.memoizedProps, o = h(o.default, o.update), o !== "none" && xo(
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
        a.return = e.return, Be = a;
        break;
      }
      Be = e.return;
    }
  }
  function mp(t, e, i) {
    var a = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        yi(t, i), a & 4 && Gr(5, i);
        break;
      case 1:
        if (yi(t, i), a & 4)
          if (t = i.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (c) {
              Ft(i, i.return, c);
            }
          else {
            var o = Al(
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
            } catch (c) {
              Ft(
                i,
                i.return,
                c
              );
            }
          }
        a & 64 && np(i), a & 512 && mi(i, i.return);
        break;
      case 3:
        if (yi(t, i), a & 64 && (t = i.updateQueue, t !== null)) {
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
            Vd(t, e);
          } catch (c) {
            Ft(i, i.return, c);
          }
        }
        break;
      case 27:
        e === null && a & 4 && op(i);
      case 26:
      case 5:
        yi(t, i), e === null && a & 4 && Nc(i), a & 512 && mi(i, i.return);
        break;
      case 12:
        yi(t, i);
        break;
      case 31:
        yi(t, i), a & 4 && _p(t, i);
        break;
      case 13:
        yi(t, i), a & 4 && yp(t, i), a & 64 && (t = i.memoizedState, t !== null && (t = t.dehydrated, t !== null && (i = a0.bind(
          null,
          i
        ), j0(t, i))));
        break;
      case 22:
        if (a = i.memoizedState !== null || Re, !a) {
          var r = e !== null && e.memoizedState !== null || Qt;
          e = Re, o = Qt, Re = a, (Qt = r) && !o ? (a = 2, (i.subtreeFlags & 8772) !== 0 && (a |= 1), ti(
            t,
            i,
            a
          )) : yi(t, i), Re = e, Qt = o;
        }
        break;
      case 30:
        yi(t, i), a & 512 && mi(i, i.return);
        break;
      case 7:
        a & 512 && mi(i, i.return);
      default:
        yi(t, i);
    }
  }
  function Yc(t, e) {
    for (t = t.child; t !== null; )
      pp(t, e), t = t.sibling;
  }
  function pp(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var i = t.stateNode;
          if (e) {
            var a = i.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var o = t.stateNode, r = t.memoizedProps.style, c = r != null && r.hasOwnProperty("display") ? r.display : null;
            o.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (y) {
          Ft(t, t.return, y);
        }
        Gc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Rt = !0;
        } catch (y) {
          Ft(t, t.return, y);
        }
        break;
      case 18:
        try {
          var g = t.stateNode;
          e ? rg(g, !0) : rg(t.stateNode, !1);
        } catch (y) {
          Ft(t, t.return, y);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Yc(t, e);
        break;
      default:
        Yc(t, e);
    }
  }
  function Gc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var i = t, a = e;
          switch (i.tag) {
            case 4:
              pp(i, a);
              break t;
            case 22:
              i.memoizedState === null && Gc(i, a);
              break t;
            default:
              Gc(i, a);
          }
        }
        t = t.sibling;
      }
  }
  function gp(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, gp(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Xn(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var ue = null, pn = !1;
  function Wn(t, e, i) {
    for (i = i.child; i !== null; )
      vp(t, e, i), i = i.sibling;
  }
  function vp(t, e, i) {
    if (Ze && typeof Ze.onCommitFiberUnmount == "function")
      try {
        Ze.onCommitFiberUnmount(Wa, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        Qt || qe(i, e), Wn(
          t,
          e,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !Qt && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        Qt || qe(i, e), Vr(i);
        var a = ue, o = pn;
        Za(i.type) && (ue = i.stateNode, pn = !1), Wn(
          t,
          e,
          i
        ), xg(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), ue = a, pn = o;
        break;
      case 5:
        Qt || qe(i, e), Vr(i);
      case 6:
        if (i.tag === 6 && Vr(i), a = ue, o = pn, ue = null, Wn(
          t,
          e,
          i
        ), ue = a, pn = o, ue !== null)
          if (pn)
            try {
              (ue.nodeType === 9 ? ue.body : ue.nodeName === "HTML" ? ue.ownerDocument.body : ue).removeChild(i.stateNode), Rt = !0;
            } catch (r) {
              Ft(
                i,
                e,
                r
              );
            }
          else
            try {
              ue.removeChild(i.stateNode), Rt = !0;
            } catch (r) {
              Ft(
                i,
                e,
                r
              );
            }
        break;
      case 18:
        ue !== null && (pn ? (t = ue, og(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          i.stateNode
        ), Po(t)) : og(ue, i.stateNode));
        break;
      case 4:
        a = ue, o = pn, ue = i.stateNode.containerInfo, pn = !0, Wn(
          t,
          e,
          i
        ), ue = a, pn = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ma(2, i, e), Qt || Ma(4, i, e), Wn(
          t,
          e,
          i
        );
        break;
      case 1:
        Qt || (qe(i, e), a = i.stateNode, typeof a.componentWillUnmount == "function" && ip(
          i,
          e,
          a
        )), Wn(
          t,
          e,
          i
        );
        break;
      case 21:
        Wn(
          t,
          e,
          i
        );
        break;
      case 22:
        Qt = (a = Qt) || i.memoizedState !== null, Wn(
          t,
          e,
          i
        ), Qt = a;
        break;
      case 30:
        qe(i, e), Wn(
          t,
          e,
          i
        );
        break;
      case 7:
        Qt || qe(i, e), Wn(
          t,
          e,
          i
        );
        break;
      default:
        Wn(
          t,
          e,
          i
        );
    }
  }
  function _p(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Po(t);
      } catch (i) {
        Ft(e, e.return, i);
      }
    }
  }
  function yp(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Po(t);
      } catch (i) {
        Ft(e, e.return, i);
      }
  }
  function Q_(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new dp()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new dp()), e;
      default:
        throw Error(p(435, t.tag));
    }
  }
  function Ou(t, e) {
    var i = Q_(t);
    e.forEach(function(a) {
      if (!i.has(a)) {
        i.add(a);
        var o = l0.bind(null, t, a);
        a.then(o, o);
      }
    });
  }
  function an(t, e, i) {
    var a = e.deletions;
    if (a !== null)
      for (var o = 0; o < a.length; o++) {
        var r = a[o], c = t, g = e, y = g;
        t: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (Za(y.type)) {
                ue = y.stateNode, pn = !1;
                break t;
              }
              break;
            case 5:
              ue = y.stateNode, pn = !1;
              break t;
            case 3:
            case 4:
              ue = y.stateNode.containerInfo, pn = !0;
              break t;
          }
          y = y.return;
        }
        if (ue === null) throw Error(p(160));
        vp(c, g, r), ue = null, pn = !1, c = r.alternate, c !== null && (c.return = null), r.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        bp(e, t, i), e = e.sibling;
  }
  var $n = null;
  function bp(t, e, i) {
    var a = t.alternate, o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (o & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var r = 0; r < a.length; r++) {
            var c = a[r];
            c.ref.impl = c.nextImpl;
          }
        an(e, t, i), ln(t), o & 4 && (Ma(3, t, t.return), Gr(3, t), Ma(5, t, t.return));
        break;
      case 1:
        an(e, t, i), ln(t), o & 512 && (Qt || a === null || qe(a, a.return)), o & 64 && Re && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (i = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = i === null ? e : i.concat(e))));
        break;
      case 26:
        if (r = $n, an(e, t, i), ln(t), o & 512 && (Qt || a === null || qe(a, a.return)), o & 4)
          if (o = a !== null ? a.memoizedState : null, i = t.memoizedState, a === null)
            if (i === null)
              if (t.stateNode === null)
                if (Re)
                  t.stateNode = ig(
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
                        a = o.getElementsByTagName("title")[0], (!a || a[It] || a[Ae] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = o.createElement(e), o.head.insertBefore(
                          a,
                          o.querySelector("head > title")
                        )), Ye(a, e, i), a[Ae] = t, me(a), e = a;
                        break t;
                      case "link":
                        if (r = Ag(
                          "link",
                          "href",
                          o
                        ).get(e + (i.href || ""))) {
                          for (c = 0; c < r.length; c++)
                            if (a = r[c], a.getAttribute("href") === (i.href == null || i.href === "" ? null : i.href) && a.getAttribute("rel") === (i.rel == null ? null : i.rel) && a.getAttribute("title") === (i.title == null ? null : i.title) && a.getAttribute("crossorigin") === (i.crossOrigin == null ? null : i.crossOrigin)) {
                              r.splice(c, 1);
                              break e;
                            }
                        }
                        a = o.createElement(e), Ye(a, e, i), o.head.appendChild(a);
                        break;
                      case "meta":
                        if (r = Ag(
                          "meta",
                          "content",
                          o
                        ).get(e + (i.content || ""))) {
                          for (c = 0; c < r.length; c++)
                            if (a = r[c], a.getAttribute("content") === (i.content == null ? null : "" + i.content) && a.getAttribute("name") === (i.name == null ? null : i.name) && a.getAttribute("property") === (i.property == null ? null : i.property) && a.getAttribute("http-equiv") === (i.httpEquiv == null ? null : i.httpEquiv) && a.getAttribute("charset") === (i.charSet == null ? null : i.charSet)) {
                              r.splice(c, 1);
                              break e;
                            }
                        }
                        a = o.createElement(e), Ye(a, e, i), o.head.appendChild(a);
                        break;
                      default:
                        throw Error(p(468, e));
                    }
                    a[Ae] = t, me(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                Re || Oh(r, t.type, t.stateNode);
            else
              t.stateNode = zg(
                r,
                i,
                t.memoizedProps
              );
          else
            o !== i ? (o === null ? (e = a.stateNode, e === null || Qt || e.parentNode.removeChild(e)) : o.count--, i === null ? Re || Oh(r, t.type, t.stateNode) : zg(r, i, t.memoizedProps)) : i === null && t.stateNode !== null && Dc(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        an(e, t, i), ln(t), o & 512 && (Qt || a === null || qe(a, a.return)), a !== null && o & 4 && Dc(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (r = vi, vi = !1, an(e, t, i), vi = r, ln(t), o & 512 && (Qt || a === null || qe(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            fn(e, ""), Rt = !0;
          } catch (R) {
            Ft(t, t.return, R);
          }
        }
        o & 4 && t.stateNode != null && (e = t.memoizedProps, Dc(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), o & 1024 && (kc = !0);
        break;
      case 6:
        if (an(e, t, i), ln(t), o & 4) {
          if (t.stateNode === null)
            throw Error(p(162));
          e = t.memoizedProps, i = t.stateNode;
          try {
            i.nodeValue = e, Rt = !0;
          } catch (R) {
            Ft(t, t.return, R);
          }
        }
        break;
      case 3:
        if (Rt = !1, Yu = null, r = $n, $n = es(e.containerInfo), an(e, t, i), $n = r, ln(t), o & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Po(e.containerInfo);
          } catch (R) {
            Ft(t, t.return, R);
          }
        kc && (kc = !1, xp(t)), Rt = !1;
        break;
      case 4:
        o = vi, vi = Re, a = ta(), r = $n, $n = es(
          t.stateNode.containerInfo
        ), an(e, t, i), ln(t), $n = r, Rt && Xr && (zu = !0), Rt = a, vi = o;
        break;
      case 12:
        an(e, t, i), ln(t);
        break;
      case 31:
        an(e, t, i), ln(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ou(t, e)));
        break;
      case 13:
        an(e, t, i), ln(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Lu = Je()), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ou(t, e)));
        break;
      case 22:
        r = t.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var g = Re, y = Qt, O = vi;
        Re = g || r, vi = O || r, Qt = y || c, an(e, t, i), Qt = y, vi = O, Re = g, ln(t), o & 8192 && (e = t.stateNode, e._visibility = r ? e._visibility & -2 : e._visibility | 1, !r || a === null || c || Re || Qt || (e = c || Qt, i = Re, a = Qt, Re = r || Re, Qt = e, Ca(t, 2), Re = i, Qt = a), !r && vi || Yc(t, r)), o & 4 && (e = t.updateQueue, e !== null && (i = e.retryQueue, i !== null && (e.retryQueue = null, Ou(t, i))));
        break;
      case 19:
        an(e, t, i), ln(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ou(t, e)));
        break;
      case 30:
        o & 512 && (Qt || a === null || qe(a, a.return)), o = ta(), r = Xr, c = (i & 335544064) === i, g = t.memoizedProps, Xr = c && h(
          g.default,
          g.update
        ) !== "none", an(e, t, i), ln(t), c && a !== null && Rt && (t.flags |= 4), Xr = r, Rt = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && (Qt || a === null || qe(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        an(e, t, i), ln(t);
    }
  }
  function ln(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var i, a = t.return; a !== null; ) {
          if (lp(a)) {
            i = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var o = t.return; o !== null; ) {
          if (Lc(o)) {
            var r = o.stateNode;
            a === null ? a = [r] : a.push(r);
          }
          if (Cc(o)) break;
          o = o.return;
        }
        var c = a;
        if (i == null) throw Error(p(160));
        switch (i.tag) {
          case 27:
            var g = i.stateNode, y = Rc(t);
            Su(
              t,
              y,
              g,
              c
            );
            break;
          case 5:
            var O = i.stateNode;
            i.flags & 32 && (fn(O, ""), i.flags &= -33);
            var R = Rc(t);
            Su(
              t,
              R,
              O,
              c
            );
            break;
          case 3:
          case 4:
            var q = i.stateNode.containerInfo, E = Rc(t);
            Bc(
              t,
              E,
              q,
              c
            );
            break;
          default:
            throw Error(p(161));
        }
      } catch (N) {
        Ft(t, t.return, N);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function xp(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        xp(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, jo = !0, e.reset(), jo = !1), t = t.sibling;
      }
  }
  function So(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Sp(e, t), e = e.sibling;
    else hp(e);
  }
  function Sp(t, e) {
    var i = t.alternate;
    if (i === null) Zc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (qc = _i = !1, sp(), So(e, t), !_i && !zu) {
            if (t = pi, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                i = t[a];
                var o = t[a + 1];
                ug(i, t[a + 2]), i = i.ownerDocument.documentElement, i !== null && i.animate(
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
            )), qc = !0;
          }
          pi = null;
          break;
        case 5:
          So(e, t);
          break;
        case 4:
          a = _i, _i = !1, So(e, t), _i && (zu = !0), _i = a;
          break;
        case 22:
          t.memoizedState === null && (i.memoizedState !== null ? Zc(t, !1) : So(e, t));
          break;
        case 30:
          a = _i, o = sp(), _i = !1, So(e, t), _i && (t.flags |= 4);
          var r = t.memoizedProps, c = t.stateNode;
          e = s(r, c), c = s(i.memoizedProps, c);
          var g = h(r.default, r.update);
          g === "none" ? e = !1 : (r = i.memoizedState, i.memoizedState = null, i = t.child, mn = 0, e = Pc(
            t,
            i,
            e,
            c,
            g,
            r,
            !0
          ), mn !== (r === null ? 0 : r.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Mo(
            t,
            t.memoizedProps.onUpdate
          ), pi = o) : o !== null && (o.push.apply(o, pi), pi = o), _i = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          So(e, t);
      }
  }
  function yi(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        mp(t, e.alternate, e), e = e.sibling;
  }
  function Ca(t, e) {
    for (t = t.child; t !== null; ) {
      var i = t, a = e;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ma(4, i, i.return), Ca(
            i,
            a
          );
          break;
        case 1:
          qe(i, i.return);
          var o = i.stateNode;
          typeof o.componentWillUnmount == "function" && ip(
            i,
            i.return,
            o
          ), Ca(
            i,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && xg(
            i.stateNode,
            i.type,
            i.memoizedProps
          );
        case 5:
          qe(i, i.return), i.tag !== 5 && i.tag !== 27 || Vr(i), Ca(
            i,
            a
          );
          break;
        case 6:
          Vr(i);
          break;
        case 26:
          qe(i, i.return), o = i.stateNode, i.memoizedState !== null || o === null || Qt || o.parentNode.removeChild(o), Ca(
            i,
            a
          );
          break;
        case 22:
          i.memoizedState === null && Ca(
            i,
            a
          );
          break;
        case 30:
          qe(i, i.return), Ca(
            i,
            a
          );
          break;
        case 7:
          qe(i, i.return);
        default:
          Ca(
            i,
            a
          );
      }
      t = t.sibling;
    }
  }
  function ti(t, e, i) {
    for (i = (e.subtreeFlags & 8772) !== 0 ? i : i & -2, e = e.child; e !== null; ) {
      var a = e.alternate, o = t, r = e, c = r.flags, g = (i & 1) !== 0;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          ti(
            o,
            r,
            i
          ), Gr(4, r);
          break;
        case 1:
          if (ti(
            o,
            r,
            i
          ), a = r, o = a.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (R) {
              Ft(a, a.return, R);
            }
          if (a = r, o = a.updateQueue, o !== null) {
            var y = a.stateNode;
            try {
              var O = o.shared.hiddenCallbacks;
              if (O !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < O.length; o++)
                  Gd(O[o], y);
            } catch (R) {
              Ft(a, a.return, R);
            }
          }
          g && c & 64 && np(r), mi(r, r.return);
          break;
        case 27:
          (i & 2) !== 0 && op(r);
        case 5:
          r.tag !== 5 && r.tag !== 27 || ap(r), ti(
            o,
            r,
            i
          ), g && a === null && c & 4 && Nc(r), mi(r, r.return);
          break;
        case 6:
          ap(r);
          break;
        case 26:
          y = r.stateNode, r.memoizedState !== null || y === null || Re || Oh(
            es(y.ownerDocument),
            r.type,
            y
          ), ti(
            o,
            r,
            i
          ), g && a === null && c & 4 && Nc(r), mi(r, r.return);
          break;
        case 12:
          ti(
            o,
            r,
            i
          );
          break;
        case 31:
          ti(
            o,
            r,
            i
          ), g && c & 4 && _p(o, r);
          break;
        case 13:
          ti(
            o,
            r,
            i
          ), g && c & 4 && yp(o, r);
          break;
        case 22:
          r.memoizedState === null && ti(
            o,
            r,
            i
          ), mi(r, r.return);
          break;
        case 30:
          ti(
            o,
            r,
            i
          ), mi(r, r.return);
          break;
        case 7:
          mi(r, r.return);
        default:
          ti(
            o,
            r,
            i
          );
      }
      e = e.sibling;
    }
  }
  function Vc(t, e) {
    var i = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== i && (t != null && t.refCount++, i != null && Lr(i));
  }
  function Xc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Lr(t));
  }
  function qn(t, e, i, a) {
    var o = (i & 335544064) === i;
    if (e.subtreeFlags & (o ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Tp(
          t,
          e,
          i,
          a
        ), e = e.sibling;
    else o && cp(e);
  }
  function Tp(t, e, i, a) {
    var o = (i & 335544064) === i;
    o && e.alternate === null && e.return !== null && e.return.alternate !== null && Eu(e);
    var r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        qn(
          t,
          e,
          i,
          a
        ), r & 2048 && Gr(9, e);
        break;
      case 1:
        qn(
          t,
          e,
          i,
          a
        );
        break;
      case 3:
        qn(
          t,
          e,
          i,
          a
        ), o && qc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), r & 2048 && (r = null, e.alternate !== null && (r = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== r && (e.refCount++, r != null && Lr(r)));
        break;
      case 12:
        if (r & 2048) {
          qn(
            t,
            e,
            i,
            a
          ), r = e.stateNode;
          try {
            var c = e.memoizedProps, g = c.id, y = c.onPostCommit;
            typeof y == "function" && y(
              g,
              e.alternate === null ? "mount" : "update",
              r.passiveEffectDuration,
              -0
            );
          } catch (O) {
            Ft(e, e.return, O);
          }
        } else
          qn(
            t,
            e,
            i,
            a
          );
        break;
      case 31:
        qn(
          t,
          e,
          i,
          a
        );
        break;
      case 13:
        qn(
          t,
          e,
          i,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = e.stateNode, g = e.alternate, e.memoizedState !== null ? (o && g !== null && g.memoizedState === null && Eu(g), c._visibility & 2 ? qn(
          t,
          e,
          i,
          a
        ) : Qr(
          t,
          e
        )) : (o && g !== null && g.memoizedState !== null && Eu(e), c._visibility & 2 ? qn(
          t,
          e,
          i,
          a
        ) : (c._visibility |= 2, To(
          t,
          e,
          i,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), r & 2048 && Vc(g, e);
        break;
      case 24:
        qn(
          t,
          e,
          i,
          a
        ), r & 2048 && Xc(e.alternate, e);
        break;
      case 30:
        o && (r = e.alternate, r !== null && (gi(r.child, !0), gi(e.child, !0))), qn(
          t,
          e,
          i,
          a
        );
        break;
      default:
        qn(
          t,
          e,
          i,
          a
        );
    }
  }
  function To(t, e, i, a, o) {
    for (o = o && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var r = t, c = e, g = i, y = a, O = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          To(
            r,
            c,
            g,
            y,
            o
          ), Gr(8, c);
          break;
        case 23:
          break;
        case 22:
          var R = c.stateNode;
          c.memoizedState !== null ? R._visibility & 2 ? To(
            r,
            c,
            g,
            y,
            o
          ) : Qr(
            r,
            c
          ) : (R._visibility |= 2, To(
            r,
            c,
            g,
            y,
            o
          )), o && O & 2048 && Vc(
            c.alternate,
            c
          );
          break;
        case 24:
          To(
            r,
            c,
            g,
            y,
            o
          ), o && O & 2048 && Xc(c.alternate, c);
          break;
        default:
          To(
            r,
            c,
            g,
            y,
            o
          );
      }
      e = e.sibling;
    }
  }
  function Qr(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var i = t, a = e, o = a.flags;
        switch (a.tag) {
          case 22:
            Qr(i, a), o & 2048 && Vc(
              a.alternate,
              a
            );
            break;
          case 24:
            Qr(i, a), o & 2048 && Xc(a.alternate, a);
            break;
          default:
            Qr(i, a);
        }
        e = e.sibling;
      }
  }
  var Ol = 8192;
  function Ml(t, e, i) {
    if (t.subtreeFlags & Ol)
      for (t = t.child; t !== null; )
        wp(
          t,
          e,
          i
        ), t = t.sibling;
  }
  function wp(t, e, i) {
    switch (t.tag) {
      case 26:
        Ml(
          t,
          e,
          i
        ), t.flags & Ol && (t.memoizedState !== null ? $0(
          i,
          $n,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Lg(i, t)));
        break;
      case 5:
        Ml(
          t,
          e,
          i
        ), t.flags & Ol && (t = t.stateNode, (e & 335544128) === e && Lg(i, t));
        break;
      case 3:
      case 4:
        var a = $n;
        $n = es(t.stateNode.containerInfo), Ml(
          t,
          e,
          i
        ), $n = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ol, Ol = 16777216, Ml(
          t,
          e,
          i
        ), Ol = a) : Ml(
          t,
          e,
          i
        ));
        break;
      case 30:
        if ((t.flags & Ol) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var o = t.stateNode;
          o.paired = null, Sn === null && (Sn = /* @__PURE__ */ new Map()), Sn.set(a, o);
        }
        Ml(
          t,
          e,
          i
        );
        break;
      default:
        Ml(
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
  function Ir(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var i = 0; i < e.length; i++) {
          var a = e[i];
          Be = a, Ap(
            a,
            t
          );
        }
      Ep(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        zp(t), t = t.sibling;
  }
  function zp(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ir(t), t.flags & 2048 && Ma(9, t, t.return);
        break;
      case 3:
        Ir(t);
        break;
      case 12:
        Ir(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Mu(t)) : Ir(t);
        break;
      default:
        Ir(t);
    }
  }
  function Mu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var i = 0; i < e.length; i++) {
          var a = e[i];
          Be = a, Ap(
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
          Ma(8, e, e.return), Mu(e);
          break;
        case 22:
          i = e.stateNode, i._visibility & 2 && (i._visibility &= -3, Mu(e));
          break;
        default:
          Mu(e);
      }
      t = t.sibling;
    }
  }
  function Ap(t, e) {
    for (; Be !== null; ) {
      var i = Be;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ma(8, i, e);
          break;
        case 23:
        case 22:
          if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
            var a = i.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Lr(i.memoizedState.cache);
      }
      if (a = i.child, a !== null) a.return = i, Be = a;
      else
        t: for (i = t; Be !== null; ) {
          a = Be;
          var o = a.sibling, r = a.return;
          if (gp(a), a === i) {
            Be = null;
            break t;
          }
          if (o !== null) {
            o.return = r, Be = o;
            break t;
          }
          Be = r;
        }
    }
  }
  var I_ = {
    getCacheForType: function(t) {
      var e = je(Te), i = e.data.get(t);
      return i === void 0 && (i = t(), e.data.set(t, i)), i;
    },
    cacheSignal: function() {
      return je(Te).controller.signal;
    }
  }, K_ = typeof WeakMap == "function" ? WeakMap : Map, Vt = 0, ne = null, Nt = null, Bt = 0, Jt = 0, Tn = null, La = !1, wo = !1, Qc = !1, qi = 0, ve = 0, Na = 0, Cl = 0, Cu = 0, wn = 0, Eo = 0, Kr = null, gn = null, Ic = !1, Lu = 0, Op = 0, Nu = 1 / 0, Du = null, Da = null, de = 0, ei = null, Ll = null, bi = 0, Kc = 0, Jc = null, Mp = null, zo = null, Ao = null, Oo = null, Jr = 0, Ru = null;
  function En() {
    return (Vt & 2) !== 0 && Bt !== 0 ? Bt & -Bt : ot.T !== null ? oh() : Ts();
  }
  function Cp() {
    if (wn === 0)
      if ((Bt & 536870912) === 0 || Ct) {
        var t = $a;
        $a <<= 1, ($a & 3932160) === 0 && ($a = 262144), wn = t;
      } else wn = 536870912;
    return t = Pe.current, t !== null && (t.flags |= 32), wn;
  }
  function Mo(t, e) {
    if (e != null) {
      var i = t.stateNode, a = i.ref;
      a === null && (a = i.ref = fg(
        s(t.memoizedProps, i)
      )), Ao === null && (Ao = []), Ao.push(e.bind(null, a));
    }
  }
  function vn(t, e, i) {
    (t === ne && (Jt === 2 || Jt === 9) || t.cancelPendingCommit !== null) && (Co(t, 0), Ra(
      t,
      Bt,
      wn,
      !1
    )), nl(t, i), ((Vt & 2) === 0 || t !== ne) && (t === ne && ((Vt & 2) === 0 && (Cl |= i), ve === 4 && Ra(
      t,
      Bt,
      wn,
      !1
    )), xi(t));
  }
  function Lp(t, e, i) {
    if ((Vt & 6) !== 0) throw Error(p(327));
    var a = !i && (e & 127) === 0 && (e & t.expiredLanes) === 0 || zi(t, e), o = a ? W_(t, e) : Wc(t, e, !0), r = a;
    do {
      if (o === 0) {
        wo && !a && Ra(t, e, 0, !1);
        break;
      } else {
        if (i = t.current.alternate, r && !J_(i)) {
          o = Wc(t, e, !1), r = !1;
          continue;
        }
        if (o === 2) {
          if (r = e, t.errorRecoveryDisabledLanes & r)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            e = c;
            t: {
              var g = t;
              o = Kr;
              var y = g.current.memoizedState.isDehydrated;
              if (y && (Co(g, c).flags |= 256), c = Wc(
                g,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Qc && !y) {
                  g.errorRecoveryDisabledLanes |= r, Cl |= r, o = 4;
                  break t;
                }
                r = gn, gn = o, r !== null && (gn === null ? gn = r : gn.push.apply(
                  gn,
                  r
                ));
              }
              o = c;
            }
            if (r = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          Co(t, 0), Ra(t, e, 0, !0);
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
              Ra(
                a,
                e,
                wn,
                !La
              );
              break t;
            case 2:
              gn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(p(329));
          }
          if ((e & 62914560) === e && (o = Lu + 300 - Je(), 10 < o)) {
            if (Ra(
              a,
              e,
              wn,
              !La
            ), el(a, 0, !0) !== 0) break t;
            bi = e, a.timeoutHandle = vh(
              Np.bind(
                null,
                a,
                i,
                gn,
                Du,
                Ic,
                e,
                wn,
                Cl,
                Eo,
                La,
                r,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break t;
          }
          Np(
            a,
            i,
            gn,
            Du,
            Ic,
            e,
            wn,
            Cl,
            Eo,
            La,
            r,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    xi(t);
  }
  function Np(t, e, i, a, o, r, c, g, y, O, R, q, E, N) {
    t.timeoutHandle = -1;
    var J = e.subtreeFlags, lt = (r & 335544064) === r;
    if (q = null, (lt || J & 8192 || (J & 16785408) === 16785408) && (q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: bn
    }, Sn = null, wp(
      e,
      r,
      q
    ), lt && (J = q, lt = t.containerInfo, lt = (lt.nodeType === 9 ? lt : lt.ownerDocument).__reactViewTransition, lt != null && (J.count++, J.waitingForViewTransition = !0, J = as.bind(J), lt.finished.then(J, J))), J = (r & 62914560) === r ? Lu - Je() : (r & 4194048) === r ? Op - Je() : 0, J = ty(
      q,
      J
    ), J !== null)) {
      bi = r, t.cancelPendingCommit = J(
        Pp.bind(
          null,
          t,
          e,
          r,
          i,
          a,
          o,
          c,
          g,
          y,
          O,
          R,
          q,
          null,
          E,
          N
        )
      ), Ra(t, r, c, !O);
      return;
    }
    Pp(
      t,
      e,
      r,
      i,
      a,
      o,
      c,
      g,
      y,
      O,
      R,
      q
    );
  }
  function J_(t) {
    for (var e = t; ; ) {
      var i = e.tag;
      if ((i === 0 || i === 11 || i === 15) && e.flags & 16384 && (i = e.updateQueue, i !== null && (i = i.stores, i !== null)))
        for (var a = 0; a < i.length; a++) {
          var o = i[a], r = o.getSnapshot;
          o = o.value;
          try {
            if (!en(r(), o)) return !1;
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
  function Ra(t, e, i, a) {
    e = Wo(t, e), e &= ~Cu, e &= ~Cl, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var o = e; 0 < o; ) {
      var r = 31 - Fe(o), c = 1 << r;
      a[r] = -1, o &= ~c;
    }
    i !== 0 && xs(t, i, e);
  }
  function Bu() {
    return (Vt & 6) === 0 ? (Fr(0), !1) : !0;
  }
  function Fc() {
    if (Nt !== null) {
      if (Jt === 0)
        var t = Nt.return;
      else
        t = Nt, Zi = _l = null, lc(t), go = null, Rr = 0, t = Nt;
      for (; t !== null; )
        ep(t.alternate, t), t = t.return;
      Nt = null;
    }
  }
  function Co(t, e) {
    var i = t.timeoutHandle;
    return i !== -1 && (t.timeoutHandle = -1, b0(i)), i = t.cancelPendingCommit, i !== null && (t.cancelPendingCommit = null, i()), bi = 0, Fc(), ne = t, Nt = i = Fn(t.current, null), Bt = e, Jt = 0, Tn = null, La = !1, wo = zi(t, e), Qc = !1, Eo = wn = Cu = Cl = Na = ve = 0, gn = Kr = null, Ic = !1, qi = Wo(t, e), G(), i;
  }
  function Dp(t, e) {
    zt = null, ot.H = mu, e === po || e === tu ? (e = Pd(), Jt = 3) : e === Xf ? (e = Pd(), Jt = 4) : Jt = e === bc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Tn = e, Nt === null && (ve = 1, pu(
      t,
      dn(e, t.current)
    ));
  }
  function Rp() {
    var t = Pe.current;
    return t === null ? !0 : (Bt & 4194048) === Bt ? Ie === null : (Bt & 62914560) === Bt || (Bt & 536870912) !== 0 ? t === Ie : !1;
  }
  function Bp() {
    var t = ot.H;
    return ot.H = mu, t === null ? mu : t;
  }
  function Zp() {
    var t = ot.A;
    return ot.A = I_, t;
  }
  function Zu() {
    ve = 4, La || (Bt & 4194048) !== Bt && Pe.current !== null || (wo = !0), (Na & 134217727) === 0 && (Cl & 134217727) === 0 || ne === null || Ra(
      ne,
      Bt,
      wn,
      !1
    );
  }
  function Wc(t, e, i) {
    var a = Vt;
    Vt |= 2;
    var o = Bp(), r = Zp();
    (ne !== t || Bt !== e) && (Du = null, Co(t, e)), e = !1;
    var c = ve;
    t: do
      try {
        if (Jt !== 0 && Nt !== null) {
          var g = Nt, y = Tn;
          switch (Jt) {
            case 8:
              Fc(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Pe.current === null && (e = !0);
              var O = Jt;
              if (Jt = 0, Tn = null, Lo(t, g, y, O), i && wo) {
                c = 0;
                break t;
              }
              break;
            default:
              O = Jt, Jt = 0, Tn = null, Lo(t, g, y, O);
          }
        }
        F_(), c = ve;
        break;
      } catch (R) {
        Dp(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Zi = _l = null, Vt = a, ot.H = o, ot.A = r, Nt === null && (ne = null, Bt = 0, G()), c;
  }
  function F_() {
    for (; Nt !== null; ) Up(Nt);
  }
  function W_(t, e) {
    var i = Vt;
    Vt |= 2;
    var a = Bp(), o = Zp();
    ne !== t || Bt !== e ? (Du = null, Nu = Je() + 500, Co(t, e)) : wo = zi(
      t,
      e
    );
    t: do
      try {
        if (Jt !== 0 && Nt !== null) {
          e = Nt;
          var r = Tn;
          e: switch (Jt) {
            case 1:
              Jt = 0, Tn = null, Lo(t, e, r, 1);
              break;
            case 2:
            case 9:
              if (Hd(r)) {
                Jt = 0, Tn = null, Hp(e);
                break;
              }
              e = function() {
                Jt !== 2 && Jt !== 9 || ne !== t || (Jt = 7), xi(t);
              }, r.then(e, e);
              break t;
            case 3:
              Jt = 7;
              break t;
            case 4:
              Jt = 5;
              break t;
            case 7:
              Hd(r) ? (Jt = 0, Tn = null, Hp(e)) : (Jt = 0, Tn = null, Lo(t, e, r, 7));
              break;
            case 5:
              var c = null;
              switch (Nt.tag) {
                case 26:
                  c = Nt.memoizedState;
                case 5:
                case 27:
                  var g = Nt;
                  if (c ? Mg(c) : g.stateNode.complete) {
                    Jt = 0, Tn = null;
                    var y = g.sibling;
                    if (y !== null) Nt = y;
                    else {
                      var O = g.return;
                      O !== null ? (Nt = O, Uu(O)) : Nt = null;
                    }
                    break e;
                  }
              }
              Jt = 0, Tn = null, Lo(t, e, r, 5);
              break;
            case 6:
              Jt = 0, Tn = null, Lo(t, e, r, 6);
              break;
            case 8:
              Fc(), ve = 6;
              break t;
            default:
              throw Error(p(462));
          }
        }
        $_();
        break;
      } catch (R) {
        Dp(t, R);
      }
    while (!0);
    return Zi = _l = null, ot.H = a, ot.A = o, Vt = i, Nt !== null ? 0 : (ne = null, Bt = 0, G(), ve);
  }
  function $_() {
    for (; Nt !== null && !Fa(); )
      Up(Nt);
  }
  function Up(t) {
    var e = $m(t.alternate, t, qi);
    t.memoizedProps = t.pendingProps, e === null ? Uu(t) : Nt = e;
  }
  function Hp(t) {
    var e = t, i = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Xm(
          i,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Bt
        );
        break;
      case 11:
        e = Xm(
          i,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Bt
        );
        break;
      case 5:
        lc(e);
        var a = e;
        a === De && (Ct ? (Ks(a), a.tag === 5 && a.stateNode != null && (ae = a.stateNode)) : (Ks(a), Ct = !0));
      default:
        ep(i, e), e = Nt = Xs(e, qi), e = $m(i, e, qi);
    }
    t.memoizedProps = t.pendingProps, e === null ? Uu(t) : Nt = e;
  }
  function Lo(t, e, i, a) {
    Zi = _l = null, lc(e), go = null, Rr = 0;
    var o = e.return;
    try {
      if (P_(
        t,
        o,
        e,
        i,
        Bt
      )) {
        ve = 1, pu(
          t,
          dn(i, t.current)
        ), Nt = null;
        return;
      }
    } catch (r) {
      if (o !== null) throw Nt = o, r;
      ve = 1, pu(
        t,
        dn(i, t.current)
      ), Nt = null;
      return;
    }
    e.flags & 32768 ? (Ct || a === 1 ? t = !0 : wo || (Bt & 536870912) !== 0 ? t = !1 : (La = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Pe.current, a !== null && a.tag === 13 && (a.flags |= 16384))), jp(e, t)) : Uu(e);
  }
  function Uu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        jp(
          e,
          La
        );
        return;
      }
      t = e.return;
      var i = G_(
        e.alternate,
        e,
        qi
      );
      if (i !== null) {
        Nt = i;
        return;
      }
      if (e = e.sibling, e !== null) {
        Nt = e;
        return;
      }
      Nt = e = t;
    } while (e !== null);
    ve === 0 && (ve = 5);
  }
  function jp(t, e) {
    do {
      var i = V_(t.alternate, t);
      if (i !== null) {
        i.flags &= 32767, Nt = i;
        return;
      }
      if (i = t.return, i !== null && (i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null), !e && (t = t.sibling, t !== null)) {
        Nt = t;
        return;
      }
      Nt = t = i;
    } while (t !== null);
    ve = 6, Nt = null;
  }
  function Pp(t, e, i, a, o, r, c, g, y, O, R, q) {
    t.cancelPendingCommit = null;
    do
      Hu();
    while (de !== 0);
    if ((Vt & 6) !== 0) throw Error(p(327));
    if (e !== null) {
      if (e === t.current) throw Error(p(177));
      t === ne && (Nt = ne = null, Bt = 0), Ll = e, ei = t, bi = i, Jc = o, Mp = a, t0(
        t,
        e,
        i,
        c,
        g,
        y,
        q
      );
    }
  }
  function t0(t, e, i, a, o, r, c) {
    var g = e.lanes | e.childLanes;
    if (Kc = g, g |= B, Tf(
      t,
      i,
      g,
      a,
      o,
      r
    ), Ao = null, (i & 335544064) === i ? (Oo = O_(t), a = 10262) : (Oo = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, o0(Pl, function() {
      return nh(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Tu = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = ot.T, ot.T = null, o = _t.p, _t.p = 2, r = Vt, Vt |= 4;
      try {
        X_(t, e, i);
      } finally {
        Vt = r, _t.p = o, ot.T = a;
      }
    }
    de = 1, Tu ? zo = z0(
      c,
      t.containerInfo,
      Oo,
      $c,
      th,
      n0,
      eh,
      nh,
      e0
    ) : ($c(), th(), eh());
  }
  function e0(t) {
    if (de !== 0) {
      var e = ei.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function n0() {
    de === 3 && (de = 0, Sp(Ll, ei), de = 4);
  }
  function $c() {
    if (de === 1) {
      de = 0;
      var t = ei, e = Ll, i = bi, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = ot.T, ot.T = null;
        var o = _t.p;
        _t.p = 2;
        var r = Vt;
        Vt |= 4;
        try {
          Xr = zu = !1, bp(e, t, i), i = mh;
          var c = xr(t.containerInfo), g = i.focusedElem, y = i.selectionRange;
          if (c !== g && g && g.ownerDocument && Li(
            g.ownerDocument.documentElement,
            g
          )) {
            if (y !== null && so(g)) {
              var O = y.start, R = y.end;
              if (R === void 0 && (R = O), "selectionStart" in g)
                g.selectionStart = O, g.selectionEnd = Math.min(
                  R,
                  g.value.length
                );
              else {
                var q = g.ownerDocument || document, E = q && q.defaultView || window;
                if (E.getSelection) {
                  var N = E.getSelection(), J = g.textContent.length, lt = Math.min(y.start, J), At = y.end === void 0 ? lt : Math.min(y.end, J);
                  !N.extend && lt > At && (c = At, At = lt, lt = c);
                  var A = qs(
                    g,
                    lt
                  ), T = qs(
                    g,
                    At
                  );
                  if (A && T && (N.rangeCount !== 1 || N.anchorNode !== A.node || N.anchorOffset !== A.offset || N.focusNode !== T.node || N.focusOffset !== T.offset)) {
                    var C = q.createRange();
                    C.setStart(A.node, A.offset), N.removeAllRanges(), lt > At ? (N.addRange(C), N.extend(T.node, T.offset)) : (C.setEnd(T.node, T.offset), N.addRange(C));
                  }
                }
              }
            }
            for (q = [], N = g; N = N.parentNode; )
              N.nodeType === 1 && q.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof g.focus == "function" && g.focus(), g = 0; g < q.length; g++) {
              var P = q[g];
              P.element.scrollLeft = P.left, P.element.scrollTop = P.top;
            }
          }
          jo = !!dh, mh = dh = null;
        } finally {
          Vt = r, _t.p = o, ot.T = a;
        }
      }
      t.current = e, de = 2;
    }
  }
  function th() {
    if (de === 2) {
      de = 0;
      var t = ei, e = Ll, i = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || i) {
        i = ot.T, ot.T = null;
        var a = _t.p;
        _t.p = 2;
        var o = Vt;
        Vt |= 4;
        try {
          mp(t, e.alternate, e);
        } finally {
          Vt = o, _t.p = a, ot.T = i;
        }
      }
      de = 3;
    }
  }
  function eh() {
    if (de === 4 || de === 3) {
      de = 0;
      var t = zo;
      zo = null, vf();
      var e = ei, i = Ll, a = bi, o = Mp, r = (a & 335544064) === a ? 10262 : 10256;
      if ((i.subtreeFlags & r) !== 0 || (i.flags & r) !== 0 ? de = 5 : (de = 0, Ll = ei = null, kp(e, e.pendingLanes)), r = e.pendingLanes, r === 0 && (Da = null), nr(a), i = i.stateNode, Ze && typeof Ze.onCommitFiberRoot == "function")
        try {
          Ze.onCommitFiberRoot(
            Wa,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        i = ot.T, r = _t.p, _t.p = 2, ot.T = null;
        try {
          for (var c = e.onRecoverableError, g = 0; g < o.length; g++) {
            var y = o[g];
            c(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          ot.T = i, _t.p = r;
        }
      }
      if (o = Ao, c = Oo, Oo = null, o !== null && (Ao = null, c === null && (c = []), t !== null))
        for (y = 0; y < o.length; y++)
          i = (0, o[y])(
            c
          ), i !== void 0 && t.finished.finally(i);
      (bi & 3) !== 0 && Hu(), xi(e), r = e.pendingLanes, (a & 261930) !== 0 && (r & 42) !== 0 ? e === Ru ? Jr++ : (Jr = 0, Ru = e) : (Jr = 0, Ru = null), Fr(0);
    }
  }
  function kp(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Lr(e)));
  }
  function Hu() {
    return zo !== null && (zo.skipTransition(), zo = null), $c(), th(), eh(), nh();
  }
  function nh() {
    if (de !== 5) return !1;
    var t = ei, e = Kc;
    Kc = 0;
    var i = nr(bi), a = ot.T, o = _t.p;
    try {
      _t.p = 32 > i ? 32 : i, ot.T = null, i = Jc, Jc = null;
      var r = ei, c = bi;
      if (de = 0, Ll = ei = null, bi = 0, (Vt & 6) !== 0) throw Error(p(331));
      var g = Vt;
      if (Vt |= 4, zp(r.current), Tp(
        r,
        r.current,
        c,
        i
      ), Vt = g, Fr(0, !1), Ze && typeof Ze.onPostCommitFiberRoot == "function")
        try {
          Ze.onPostCommitFiberRoot(Wa, r);
        } catch {
        }
      return !0;
    } finally {
      _t.p = o, ot.T = a, kp(t, e);
    }
  }
  function qp(t, e, i) {
    e = dn(i, e), e = yc(t.stateNode, e, 2), t = Ea(t, e, 2), t !== null && (nl(t, 2), xi(t));
  }
  function Ft(t, e, i) {
    if (t.tag === 3)
      qp(t, t, i);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          qp(
            e,
            t,
            i
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Da === null || !Da.has(a))) {
            t = dn(i, t), i = Hm(2), a = Ea(e, i, 2), a !== null && (jm(
              i,
              a,
              e,
              t
            ), nl(a, 2), xi(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function ih(t, e, i) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new K_();
      var o = /* @__PURE__ */ new Set();
      a.set(e, o);
    } else
      o = a.get(e), o === void 0 && (o = /* @__PURE__ */ new Set(), a.set(e, o));
    o.has(i) || (Qc = !0, o.add(i), t = i0.bind(null, t, e, i), e.then(t, t));
  }
  function i0(t, e, i) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & i, t.warmLanes &= ~i, ne === t && (Bt & i) === i && ((ve === 4 || ve === 3 && (Bt & 62914560) === Bt && 300 > Je() - Lu) && (Vt & 2) === 0 ? Co(t, 0) : Cu |= i, Eo === Bt && (Eo = 0)), xi(t);
  }
  function Yp(t, e) {
    e === 0 && (e = $o()), t = Tt(t, e), t !== null && (nl(t, e), xi(t));
  }
  function a0(t) {
    var e = t.memoizedState, i = 0;
    e !== null && (i = e.retryLane), Yp(t, i);
  }
  function l0(t, e) {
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
    a !== null && a.delete(e), Yp(t, i);
  }
  function o0(t, e) {
    return jl(t, e);
  }
  var No = null, Do = null, ah = !1, ju = !1, lh = !1, Ba = 0;
  function xi(t) {
    t !== Do && t.next === null && (Do === null ? No = Do = t : Do = Do.next = t), ju = !0, ah || (ah = !0, s0());
  }
  function Fr(t, e) {
    if (!lh && ju) {
      lh = !0;
      do
        for (var i = !1, a = No; a !== null; ) {
          if (t !== 0) {
            var o = a.pendingLanes;
            if (o === 0) var r = 0;
            else {
              var c = a.suspendedLanes, g = a.pingedLanes;
              r = (1 << 31 - Fe(42 | t) + 1) - 1, r &= o & ~(c & ~g), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (i = !0, Qp(a, r));
          } else
            r = Bt, r = el(
              a,
              a === ne ? r : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (r & 3) === 0 || zi(a, r) || (i = !0, Qp(a, r));
          a = a.next;
        }
      while (i);
      lh = !1;
    }
  }
  function r0() {
    Gp();
  }
  function Gp() {
    ju = ah = !1;
    var t = 0;
    Ba !== 0 && y0() && (t = Ba);
    for (var e = Je(), i = null, a = No; a !== null; ) {
      var o = a.next, r = Vp(a, e);
      r === 0 ? (a.next = null, i === null ? No = o : i.next = o, o === null && (Do = i)) : (i = a, (t !== 0 || (r & 3) !== 0) && (ju = !0)), a = o;
    }
    de !== 0 && de !== 5 || Fr(t), Ba !== 0 && (Ba = 0);
  }
  function Vp(t, e) {
    for (var i = t.suspendedLanes, a = t.pingedLanes, o = t.expirationTimes, r = t.pendingLanes & -62914561; 0 < r; ) {
      var c = 31 - Fe(r), g = 1 << c, y = o[c];
      y === -1 ? ((g & i) === 0 || (g & a) !== 0) && (o[c] = Fi(g, e)) : y <= e && (t.expiredLanes |= g), r &= ~g;
    }
    if (e = ne, i = Bt, i = el(
      t,
      t === e ? i : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, i === 0 || t === e && (Jt === 2 || Jt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && Ko(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((i & 3) === 0 || zi(t, i)) {
      if (e = i & -i, e === t.callbackPriority) return e;
      switch (a !== null && Ko(a), nr(i)) {
        case 2:
        case 8:
          i = Fo;
          break;
        case 32:
          i = Pl;
          break;
        case 268435456:
          i = bs;
          break;
        default:
          i = Pl;
      }
      return a = Xp.bind(null, t), i = jl(i, a), t.callbackPriority = e, t.callbackNode = i, e;
    }
    return a !== null && a !== null && Ko(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Xp(t, e) {
    if (de !== 0 && de !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var i = t.callbackNode;
    if (Hu() && t.callbackNode !== i)
      return null;
    var a = Bt;
    return a = el(
      t,
      t === ne ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Lp(t, a, e), Vp(t, Je()), t.callbackNode != null && t.callbackNode === i ? Xp.bind(null, t) : null);
  }
  function Qp(t, e) {
    if (Hu()) return null;
    Lp(t, e, !0);
  }
  function s0() {
    x0(function() {
      (Vt & 6) !== 0 ? jl(
        Jo,
        r0
      ) : Gp();
    });
  }
  function oh() {
    if (Ba === 0) {
      var t = xl;
      t === 0 && (t = rt, rt <<= 1, (rt & 261888) === 0 && (rt = 256)), Ba = t;
    }
    return Ba;
  }
  function Ip(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Il(t);
  }
  function u0(t, e, i, a, o) {
    if (e === "submit" && i && i.stateNode === o) {
      var r = Ip(
        (o[Ce] || null).action
      ), c = a.submitter;
      c && (e = (e = c[Ce] || null) ? Ip(e.formAction) : c.getAttribute("formAction"), e !== null && (r = e, c = null));
      var g = new ul(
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
                if (Ba !== 0) {
                  var y = new FormData(o, c);
                  mc(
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
                typeof r == "function" && (g.preventDefault(), y = new FormData(o, c), mc(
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
  for (var rh = 0; rh < Or.length; rh++) {
    var sh = Or[rh], f0 = sh.toLowerCase(), c0 = sh[0].toUpperCase() + sh.slice(1);
    n(
      f0,
      "on" + c0
    );
  }
  n(Tr, "onAnimationEnd"), n(wr, "onAnimationIteration"), n(Er, "onAnimationStart"), n("dblclick", "onDoubleClick"), n("focusin", "onFocus"), n("focusout", "onBlur"), n(Gs, "onTransitionRun"), n(Vs, "onTransitionStart"), n(Uf, "onTransitionCancel"), n(zr, "onTransitionEnd"), rn("onMouseEnter", ["mouseout", "mouseover"]), rn("onMouseLeave", ["mouseout", "mouseover"]), rn("onPointerEnter", ["pointerout", "pointerover"]), rn("onPointerLeave", ["pointerout", "pointerover"]), Dn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Dn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Dn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Dn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Dn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Dn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Wr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), h0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wr)
  );
  function Kp(t, e) {
    e = (e & 4) !== 0;
    for (var i = 0; i < t.length; i++) {
      var a = t[i], o = a.event;
      a = a.listeners;
      t: {
        var r = void 0;
        if (e)
          for (var c = a.length - 1; 0 <= c; c--) {
            var g = a[c], y = g.instance, O = g.currentTarget;
            if (g = g.listener, y !== r && o.isPropagationStopped())
              break t;
            r = g, o.currentTarget = O;
            try {
              r(o);
            } catch (R) {
              v(R);
            }
            o.currentTarget = null, r = y;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (g = a[c], y = g.instance, O = g.currentTarget, g = g.listener, y !== r && o.isPropagationStopped())
              break t;
            r = g, o.currentTarget = O;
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
  function Dt(t, e) {
    var i = e[ir];
    i === void 0 && (i = e[ir] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    i.has(a) || (Jp(e, t, 2, !1), i.add(a));
  }
  function uh(t, e, i) {
    var a = 0;
    e && (a |= 4), Jp(
      i,
      t,
      a,
      e
    );
  }
  var Pu = "_reactListening" + Math.random().toString(36).slice(2);
  function fh(t) {
    if (!t[Pu]) {
      t[Pu] = !0, We.forEach(function(i) {
        i !== "selectionchange" && (h0.has(i) || uh(i, !1, t), uh(i, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Pu] || (e[Pu] = !0, uh("selectionchange", !1, e));
    }
  }
  function Jp(t, e, i, a) {
    switch (jg(e)) {
      case 2:
        var o = ay;
        break;
      case 8:
        o = ly;
        break;
      default:
        o = Ch;
    }
    i = o.bind(
      null,
      e,
      i,
      t
    ), o = void 0, !rl || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (o = !0), a ? o !== void 0 ? t.addEventListener(e, i, {
      capture: !0,
      passive: o
    }) : t.addEventListener(e, i, !0) : o !== void 0 ? t.addEventListener(e, i, {
      passive: o
    }) : t.addEventListener(e, i, !1);
  }
  function ch(t, e, i, a, o) {
    var r = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var g = a.stateNode.containerInfo;
          if (g === o) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var y = c.tag;
              if ((y === 3 || y === 4) && c.stateNode.containerInfo === o)
                return;
              c = c.return;
            }
          for (; g !== null; ) {
            if (c = on(g), c === null) return;
            if (y = c.tag, y === 5 || y === 6 || y === 26 || y === 27) {
              a = r = c;
              continue t;
            }
            g = g.parentNode;
          }
        }
        a = a.return;
      }
    aa(function() {
      var O = r, R = lr(i), q = [];
      t: {
        var E = Ar.get(t);
        if (E !== void 0) {
          var N = ul, J = t;
          switch (t) {
            case "keypress":
              if (Fl(i) === 0) break t;
            case "keydown":
            case "keyup":
              N = Rs;
              break;
            case "focusin":
              J = "focus", N = to;
              break;
            case "focusout":
              J = "blur", N = to;
              break;
            case "beforeblur":
            case "afterblur":
              N = to;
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
              N = Ls;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = Ef;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = Lf;
              break;
            case Tr:
            case wr:
            case Er:
              N = Mi;
              break;
            case zr:
              N = Nf;
              break;
            case "scroll":
            case "scrollend":
              N = rr;
              break;
            case "wheel":
              N = Bs;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = fl;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = hn;
              break;
            case "submit":
              N = Cf;
              break;
            case "toggle":
            case "beforetoggle":
              N = Df;
          }
          var lt = (e & 4) !== 0, At = !lt && (t === "scroll" || t === "scrollend"), A = lt ? E !== null ? E + "Capture" : null : E;
          lt = [];
          for (var T = O, C; T !== null; ) {
            var P = T;
            if (C = P.stateNode, P = P.tag, P !== 5 && P !== 26 && P !== 27 || C === null || A === null || (P = la(T, A), P != null && lt.push(
              $r(T, P, C)
            )), At) break;
            T = T.return;
          }
          0 < lt.length && (E = new N(
            E,
            J,
            null,
            i,
            R
          ), q.push({ event: E, listeners: lt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (N = t === "mouseover" || t === "pointerover", E = t === "mouseout" || t === "pointerout", N && i !== ol && (J = i.relatedTarget || i.fromElement) && (on(J) || J[Nn]))
            break t;
          (E || N) && (J = R.window === R ? R : (N = R.ownerDocument) ? N.defaultView || N.parentWindow : window, E ? (N = i.relatedTarget || i.toElement, E = O, N = N ? on(N) : null, N !== null && (At = x(N), lt = N.tag, N !== At || lt !== 5 && lt !== 27 && lt !== 6) && (N = null)) : (E = null, N = O), E !== N && (lt = Ls, P = "onMouseLeave", A = "onMouseEnter", T = "mouse", (t === "pointerout" || t === "pointerover") && (lt = hn, P = "onPointerLeave", A = "onPointerEnter", T = "pointer"), At = E == null ? J : St(E), C = N == null ? J : St(N), J = new lt(
            P,
            T + "leave",
            E,
            i,
            R
          ), J.target = At, J.relatedTarget = C, P = null, on(R) === O && (lt = new lt(
            A,
            T + "enter",
            N,
            i,
            R
          ), lt.target = C, lt.relatedTarget = At, P = lt), At = P, lt = E && N ? qt(
            E,
            N,
            d0
          ) : null, E !== null && Fp(
            q,
            J,
            E,
            lt,
            !1
          ), N !== null && At !== null && Fp(
            q,
            At,
            N,
            lt,
            !0
          )));
        }
        t: {
          if (E = O ? St(O) : window, N = E.nodeName && E.nodeName.toLowerCase(), N === "select" || N === "input" && E.type === "file")
            var nt = gr;
          else if (dl(E))
            if (Ps)
              nt = Bf;
            else {
              nt = Zn;
              var Zt = Rf;
            }
          else
            N = E.nodeName, !N || N.toLowerCase() !== "input" || E.type !== "checkbox" && E.type !== "radio" ? O && Qn(O.elementType) && (nt = gr) : nt = oo;
          if (nt && (nt = nt(t, O))) {
            ao(
              q,
              nt,
              i,
              R
            );
            break t;
          }
          Zt && Zt(t, E, O);
        }
        switch (Zt = O ? St(O) : window, t) {
          case "focusin":
            (dl(Zt) || Zt.contentEditable === "true") && (Xe = Zt, uo = O, pa = null);
            break;
          case "focusout":
            pa = uo = Xe = null;
            break;
          case "mousedown":
            Ni = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ni = !1, Ys(q, i, R);
            break;
          case "selectionchange":
            if (Zf) break;
          case "keydown":
          case "keyup":
            Ys(q, i, R);
        }
        var ht;
        if (fa)
          t: {
            switch (t) {
              case "compositionstart":
                var bt = "onCompositionStart";
                break t;
              case "compositionend":
                bt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                bt = "onCompositionUpdate";
                break t;
            }
            bt = void 0;
          }
        else
          Ve ? Ci(t, i) && (bt = "onCompositionEnd") : t === "keydown" && i.keyCode === 229 && (bt = "onCompositionStart");
        bt && (Zs && i.locale !== "ko" && (Ve || bt !== "onCompositionStart" ? bt === "onCompositionEnd" && Ve && (ht = Jl()) : (Kn = R, or = "value" in Kn ? Kn.value : Kn.textContent, Ve = !0)), Zt = ku(O, bt), 0 < Zt.length && (bt = new fr(
          bt,
          t,
          null,
          i,
          R
        ), q.push({ event: bt, listeners: Zt }), ht ? bt.data = ht : (ht = Hs(i), ht !== null && (bt.data = ht)))), (ht = mr ? io(t, i) : js(t, i)) && (bt = ku(O, "onBeforeInput"), 0 < bt.length && (Zt = new fr(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          R
        ), q.push({
          event: Zt,
          listeners: bt
        }), Zt.data = ht)), u0(
          q,
          t,
          O,
          i,
          R
        );
      }
      Kp(q, e);
    });
  }
  function $r(t, e, i) {
    return {
      instance: t,
      listener: e,
      currentTarget: i
    };
  }
  function ku(t, e) {
    for (var i = e + "Capture", a = []; t !== null; ) {
      var o = t, r = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || r === null || (o = la(t, i), o != null && a.unshift(
        $r(t, o, r)
      ), o = la(t, e), o != null && a.push(
        $r(t, o, r)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function d0(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Fp(t, e, i, a, o) {
    for (var r = e._reactName, c = []; i !== null && i !== a; ) {
      var g = i, y = g.alternate, O = g.stateNode;
      if (g = g.tag, y !== null && y === a) break;
      g !== 5 && g !== 26 && g !== 27 || O === null || (y = O, o ? (O = la(i, r), O != null && c.unshift(
        $r(i, O, y)
      )) : o || (O = la(i, r), O != null && c.push(
        $r(i, O, y)
      ))), i = i.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var m0 = /\r\n?/g, p0 = /\u0000|\uFFFD/g;
  function Wp(t) {
    return (typeof t == "string" ? t : "" + t).replace(m0, `
`).replace(p0, "");
  }
  function $p(t, e) {
    return e = Wp(e), Wp(t) === e;
  }
  function Wt(t, e, i, a, o, r) {
    switch (i) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || fn(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && fn(t, "" + a);
        else return;
        break;
      case "className":
        na(t, "class", a);
        break;
      case "tabIndex":
        na(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        na(t, i, a);
        break;
      case "style":
        Se(t, a, r);
        return;
      case "data":
        if (e !== "object") {
          na(t, "data", a);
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
        a = Il(a), t.setAttribute(i, a);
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
        a = Il(a), t.setAttribute(i, a);
        break;
      case "onClick":
        a != null && (t.onclick = bn);
        return;
      case "onScroll":
        a != null && Dt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Dt("scrollend", t);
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
        i = Il(a), t.setAttributeNS(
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
        Dt("beforetoggle", t), Dt("toggle", t), ea(t, "popover", a);
        break;
      case "xlinkActuate":
        sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        sn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        sn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        sn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        ea(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = As.get(i) || i, ea(t, i, a);
        else return;
    }
    Rt = !0;
  }
  function hh(t, e, i, a, o, r) {
    switch (i) {
      case "style":
        Se(t, a, r);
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
        if (typeof a == "string") fn(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          fn(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Dt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Dt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = bn);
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
        if (!zs.hasOwnProperty(i))
          t: {
            if (i[0] === "o" && i[1] === "n" && (o = i.endsWith("Capture"), r = i.slice(2, o ? i.length - 7 : void 0), e = t[Ce] || null, e = e != null ? e[i] : null, typeof e == "function" && t.removeEventListener(r, e, o), typeof a == "function")) {
              typeof e != "function" && e !== null && (i in t ? t[i] = null : t.hasAttribute(i) && t.removeAttribute(i)), t.addEventListener(r, a, o);
              break t;
            }
            Rt = !0, i in t ? t[i] = a : a === !0 ? t.setAttribute(i, "") : ea(t, i, a);
          }
        return;
    }
    Rt = !0;
  }
  function Ye(t, e, i) {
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
        Dt("error", t), Dt("load", t);
        var a = !1, o = !1, r;
        for (r in i)
          if (i.hasOwnProperty(r)) {
            var c = i[r];
            if (c != null)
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
                  Wt(t, e, r, c, i, null);
              }
          }
        o && Wt(t, e, "srcSet", i.srcSet, i, null), a && Wt(t, e, "src", i.src, i, null);
        return;
      case "input":
        Dt("invalid", t);
        var g = r = c = o = null, y = null, O = null;
        for (a in i)
          if (i.hasOwnProperty(a)) {
            var R = i[a];
            if (R != null)
              switch (a) {
                case "name":
                  o = R;
                  break;
                case "type":
                  c = R;
                  break;
                case "checked":
                  y = R;
                  break;
                case "defaultChecked":
                  O = R;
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
                  Wt(t, e, a, R, i, null);
              }
          }
        Kt(
          t,
          r,
          g,
          y,
          O,
          c,
          o,
          !1
        );
        return;
      case "select":
        Dt("invalid", t), a = c = r = null;
        for (o in i)
          if (i.hasOwnProperty(o) && (g = i[o], g != null))
            switch (o) {
              case "value":
                r = g;
                break;
              case "defaultValue":
                c = g;
                break;
              case "multiple":
                a = g;
              default:
                Wt(t, e, o, g, i, null);
            }
        e = r, i = c, t.multiple = !!a, e != null ? si(t, !!a, e, !1) : i != null && si(t, !!a, i, !0);
        return;
      case "textarea":
        Dt("invalid", t), r = o = a = null;
        for (c in i)
          if (i.hasOwnProperty(c) && (g = i[c], g != null))
            switch (c) {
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
                Wt(t, e, c, g, i, null);
            }
        Ql(t, a, o, r);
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
        Dt("beforetoggle", t), Dt("toggle", t), Dt("cancel", t), Dt("close", t);
        break;
      case "iframe":
      case "object":
        Dt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Wr.length; a++)
          Dt(Wr[a], t);
        break;
      case "image":
        Dt("error", t), Dt("load", t);
        break;
      case "details":
        Dt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Dt("error", t), Dt("load", t);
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
        for (O in i)
          if (i.hasOwnProperty(O) && (a = i[O], a != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(p(137, e));
              default:
                Wt(t, e, O, a, i, null);
            }
        return;
      default:
        if (Qn(e)) {
          for (R in i)
            i.hasOwnProperty(R) && (a = i[R], a !== void 0 && hh(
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
      i.hasOwnProperty(g) && (a = i[g], a != null && Wt(t, e, g, a, i, null));
  }
  var g0 = {};
  function v0(t, e, i, a) {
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
        var o = null, r = null, c = null, g = null, y = null, O = null, R = null;
        for (N in i) {
          var q = i[N];
          if (i.hasOwnProperty(N) && q != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                y = q;
              default:
                a.hasOwnProperty(N) || Wt(t, e, N, null, a, q);
            }
        }
        for (var E in a) {
          var N = a[E];
          if (q = i[E], a.hasOwnProperty(E) && (N != null || q != null))
            switch (E) {
              case "type":
                N !== q && (Rt = !0), r = N;
                break;
              case "name":
                N !== q && (Rt = !0), o = N;
                break;
              case "checked":
                N !== q && (Rt = !0), O = N;
                break;
              case "defaultChecked":
                N !== q && (Rt = !0), R = N;
                break;
              case "value":
                N !== q && (Rt = !0), c = N;
                break;
              case "defaultValue":
                N !== q && (Rt = !0), g = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(p(137, e));
                break;
              default:
                N !== q && Wt(
                  t,
                  e,
                  E,
                  N,
                  a,
                  q
                );
            }
        }
        un(
          t,
          c,
          g,
          y,
          O,
          R,
          r,
          o
        );
        return;
      case "select":
        N = c = g = E = null;
        for (r in i)
          if (y = i[r], i.hasOwnProperty(r) && y != null)
            switch (r) {
              case "value":
                break;
              case "multiple":
                N = y;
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
                r !== y && (Rt = !0), E = r;
                break;
              case "defaultValue":
                r !== y && (Rt = !0), g = r;
                break;
              case "multiple":
                r !== y && (Rt = !0), c = r;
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
        e = g, i = c, a = N, E != null ? si(t, !!i, E, !1) : !!a != !!i && (e != null ? si(t, !!i, e, !0) : si(t, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        N = E = null;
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
        for (c in a)
          if (o = a[c], r = i[c], a.hasOwnProperty(c) && (o != null || r != null))
            switch (c) {
              case "value":
                o !== r && (Rt = !0), E = o;
                break;
              case "defaultValue":
                o !== r && (Rt = !0), N = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(p(91));
                break;
              default:
                o !== r && Wt(t, e, c, o, a, r);
            }
        Xl(t, E, N);
        return;
      case "option":
        for (var J in i)
          if (E = i[J], i.hasOwnProperty(J) && E != null && !a.hasOwnProperty(J))
            switch (J) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Wt(
                  t,
                  e,
                  J,
                  null,
                  a,
                  E
                );
            }
        for (y in a)
          if (E = a[y], N = i[y], a.hasOwnProperty(y) && E !== N && (E != null || N != null))
            switch (y) {
              case "selected":
                E !== N && (Rt = !0), t.selected = E && typeof E != "function" && typeof E != "symbol";
                break;
              default:
                Wt(
                  t,
                  e,
                  y,
                  E,
                  a,
                  N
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
        for (var lt in i)
          E = i[lt], i.hasOwnProperty(lt) && E != null && !a.hasOwnProperty(lt) && Wt(t, e, lt, null, a, E);
        for (O in a)
          if (E = a[O], N = i[O], a.hasOwnProperty(O) && E !== N && (E != null || N != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(p(137, e));
                break;
              default:
                Wt(
                  t,
                  e,
                  O,
                  E,
                  a,
                  N
                );
            }
        return;
      default:
        if (Qn(e)) {
          for (var At in i)
            E = i[At], i.hasOwnProperty(At) && E !== void 0 && !a.hasOwnProperty(At) && hh(
              t,
              e,
              At,
              void 0,
              a,
              E
            );
          for (R in a)
            E = a[R], N = i[R], !a.hasOwnProperty(R) || E === N || E === void 0 && N === void 0 || hh(
              t,
              e,
              R,
              E,
              a,
              N
            );
          return;
        }
    }
    for (var A in i)
      E = i[A], i.hasOwnProperty(A) && E != null && !a.hasOwnProperty(A) && Wt(t, e, A, null, a, E);
    for (q in a)
      E = a[q], N = i[q], !a.hasOwnProperty(q) || E === N || E == null && N == null || Wt(t, e, q, E, a, N);
  }
  function tg(t) {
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
  function _0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, i = performance.getEntriesByType("resource"), a = 0; a < i.length; a++) {
        var o = i[a], r = o.transferSize, c = o.initiatorType, g = o.duration;
        if (r && g && tg(c)) {
          for (c = 0, g = o.responseEnd, a += 1; a < i.length; a++) {
            var y = i[a], O = y.startTime;
            if (O > g) break;
            var R = y.transferSize, q = y.initiatorType;
            R && tg(q) && (y = y.responseEnd, c += R * (y < g ? 1 : (g - O) / (y - O)));
          }
          if (--a, e += 8 * (r + c) / (o.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var dh = null, mh = null;
  function ts(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function eg(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ng(t, e) {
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
  function ig(t, e, i, a) {
    return i = ts(
      i
    ).createElement(t), i[Ae] = a, i[Ce] = e, Ye(i, t, e), me(i), i;
  }
  function ph(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var gh = null;
  function y0() {
    var t = window.event;
    return t && t.type === "popstate" ? t === gh ? !1 : (gh = t, !0) : (gh = null, !1);
  }
  var vh = typeof setTimeout == "function" ? setTimeout : void 0, b0 = typeof clearTimeout == "function" ? clearTimeout : void 0, ag = typeof Promise == "function" ? Promise : void 0, lg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : vh, x0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ag < "u" ? function(t) {
    return ag.resolve(null).then(t).catch(S0);
  } : vh;
  function S0(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Za(t) {
    return t === "head";
  }
  function og(t, e) {
    var i = e, a = 0;
    do {
      var o = i.nextSibling;
      if (t.removeChild(i), o && o.nodeType === 8)
        if (i = o.data, i === "/$" || i === "/&") {
          if (a === 0) {
            t.removeChild(o), Po(e);
            return;
          }
          a--;
        } else if (i === "$" || i === "$?" || i === "$~" || i === "$!" || i === "&")
          a++;
        else if (i === "html")
          Eh(
            t.ownerDocument.documentElement
          );
        else if (i === "head") {
          i = t.ownerDocument.head, Eh(i);
          for (var r = i.firstChild; r; ) {
            var c = r.nextSibling, g = r.nodeName;
            r[It] || g === "SCRIPT" || g === "STYLE" || g === "LINK" && r.rel.toLowerCase() === "stylesheet" || i.removeChild(r), r = c;
          }
        } else
          i === "body" && Eh(t.ownerDocument.body);
      i = o;
    } while (i);
    Po(e);
  }
  function rg(t, e) {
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
  function sg(t, e, i) {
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
  function ug(t, e) {
    t = t.style, e = e.style;
    var i = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), i = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (i = e.display, t.display = i == null || typeof i == "boolean" ? "" : i, i = e.margin, i != null ? t.margin = i : (i = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = i == null || typeof i == "boolean" ? "" : i, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function T0(t, e, i) {
    return i = i.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= i.innerHeight && t.left <= i.innerWidth
    };
  }
  function _h(t) {
    var e = t.getBoundingClientRect(), i = getComputedStyle(t);
    return T0(e, i, t);
  }
  function w0(t) {
    return t.documentElement.clientHeight;
  }
  function E0(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function z0(t, e, i, a, o, r, c, g, y) {
    var O = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = O.startViewTransition({
        update: function() {
          var E = O.defaultView, N = E.navigation && E.navigation.transition, J = O.fonts.status;
          a();
          var lt = [];
          if (J === "loaded" && (w0(O), O.fonts.status === "loading" && lt.push(O.fonts.ready)), J = lt.length, t !== null)
            for (var At = t.suspenseyImages, A = 0, T = 0; T < At.length; T++) {
              var C = At[T];
              if (!C.complete) {
                var P = C.getBoundingClientRect();
                if (0 < P.bottom && 0 < P.right && P.top < E.innerHeight && P.left < E.innerWidth) {
                  if (A += Cg(C), A > Gu) {
                    lt.length = J;
                    break;
                  }
                  C = new Promise(
                    E0.bind(C)
                  ), lt.push(C);
                }
              }
            }
          if (0 < lt.length)
            return E = Promise.race([
              Promise.all(lt),
              new Promise(function(nt) {
                return setTimeout(nt, 500);
              })
            ]).then(o, o), (N ? Promise.allSettled([N.finished, E]) : E).then(r, r);
          if (o(), N)
            return N.finished.then(
              r,
              r
            );
          r();
        },
        types: i
      });
      O.__reactViewTransition = R;
      var q = [];
      return R.ready.then(
        function() {
          for (var E = O.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < E.length; N++) {
            var J = E[N], lt = J.effect, At = lt.pseudoElement;
            if (At != null && At.startsWith("::view-transition")) {
              q.push(J), J = lt.getKeyframes();
              for (var A = At = void 0, T = !0, C = 0; C < J.length; C++) {
                var P = J[C], nt = P.width;
                if (At === void 0) At = nt;
                else if (At !== nt) {
                  T = !1;
                  break;
                }
                if (nt = P.height, A === void 0) A = nt;
                else if (A !== nt) {
                  T = !1;
                  break;
                }
                delete P.width, delete P.height, P.transform === "none" && delete P.transform;
              }
              T && At !== void 0 && A !== void 0 && (lt.setKeyframes(J), T = getComputedStyle(
                lt.target,
                lt.pseudoElement
              ), T.width !== At || T.height !== A) && (T = J[0], T.width = At, T.height = A, T = J[J.length - 1], T.width = At, T.height = A, lt.setKeyframes(J));
            }
          }
          c();
        },
        function(E) {
          O.__reactViewTransition === R && (O.__reactViewTransition = null);
          try {
            if (typeof E == "object" && E !== null)
              switch (E.name) {
                case "InvalidStateError":
                  (E.message === "View transition was skipped because document visibility state is hidden." || E.message === "Skipping view transition because document visibility state has become hidden." || E.message === "Skipping view transition because viewport size changed." || E.message === "Transition was aborted because of invalid state") && (E = null);
              }
            E !== null && y(E);
          } finally {
            a(), o(), c();
          }
        }
      ), R.finished.finally(function() {
        for (var E = 0; E < q.length; E++)
          q[E].cancel();
        O.__reactViewTransition === R && (O.__reactViewTransition = null), g();
      }), R;
    } catch {
      return a(), o(), c(), null;
    }
  }
  function Nl(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Nl.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : st({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Nl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, i = t.getAnimations({ subtree: !0 }), a = [], o = 0; o < i.length; o++) {
      var r = i[o].effect;
      r !== null && r.target === t && r.pseudoElement === e && a.push(i[o]);
    }
    return a;
  }, Nl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function fg(t) {
    return {
      name: t,
      group: new Nl("group", t),
      imagePair: new Nl("image-pair", t),
      old: new Nl("old", t),
      new: new Nl("new", t)
    };
  }
  function zn(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  zn.prototype.addEventListener = function(t, e, i) {
    var a = null, o = null;
    if (!(i != null && typeof i != "boolean" && (a = i.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var r = this._eventListeners;
      if (hg(r, t, e, i) === -1) {
        var c = this, g = e;
        i != null && typeof i != "boolean" && i.once === !0 && (g = function(y) {
          c.removeEventListener(
            t,
            e,
            i
          ), typeof e == "function" ? e.call(this, y) : e.handleEvent(y);
        }), a !== null && (o = c.removeEventListener.bind(
          c,
          t,
          e,
          i
        ), a.addEventListener("abort", o, { once: !0 }), o = a.removeEventListener.bind(a, "abort", o)), a = Ro(i), r.push({
          type: t,
          listener: e,
          optionsOrUseCapture: i,
          attachedListener: g,
          cleanup: o
        }), w(
          this._fragmentFiber.child,
          !1,
          A0,
          t,
          g,
          a
        );
      }
      this._eventListeners = r;
    }
  };
  function A0(t, e, i, a) {
    return $(t).addEventListener(
      e,
      i,
      a
    ), !1;
  }
  zn.prototype.removeEventListener = function(t, e, i) {
    var a = this._eventListeners;
    if (a !== null && (e = hg(
      a,
      t,
      e,
      i
    ), e !== -1)) {
      var o = a[e];
      i = o.attachedListener;
      var r = o.cleanup;
      o = Ro(o.optionsOrUseCapture), w(
        this._fragmentFiber.child,
        !1,
        O0,
        t,
        i,
        o
      ), a.splice(e, 1), r !== null && r();
    }
  };
  function O0(t, e, i, a) {
    return $(t).removeEventListener(
      e,
      i,
      a
    ), !1;
  }
  function Ro(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function cg(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function hg(t, e, i, a) {
    if (t.length === 0) return -1;
    a = cg(a);
    for (var o = 0; o < t.length; o++) {
      var r = t[o];
      if (r.type === e && r.listener === i && cg(r.optionsOrUseCapture) === a)
        return o;
    }
    return -1;
  }
  zn.prototype.dispatchEvent = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = $(e);
    var i = this._eventListeners;
    if (i !== null && 0 < i.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (i)
        for (var o = 0; o < i.length; o++) {
          var r = i[o];
          a.addEventListener(
            r.type,
            r.attachedListener,
            Ro(r.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), i)
        for (o = 0; o < i.length; o++)
          r = i[o], a.removeEventListener(
            r.type,
            r.attachedListener,
            Ro(r.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, zn.prototype.focus = function(t) {
    w(
      this._fragmentFiber.child,
      !0,
      dg,
      t,
      void 0,
      void 0
    );
  };
  function dg(t, e) {
    return t.tag === 6 ? !1 : (t = $(t), P0(t, e));
  }
  zn.prototype.focusLast = function(t) {
    var e = [];
    w(
      this._fragmentFiber.child,
      !0,
      yh,
      e,
      void 0,
      void 0
    );
    for (var i = e.length - 1; 0 <= i && !dg(e[i], t); i--) ;
  };
  function yh(t, e) {
    return e.push(t), !1;
  }
  zn.prototype.blur = function() {
    var t = j(
      this._fragmentFiber
    );
    t !== null && (t = $(t), t = ts(t).activeElement, t !== null && w(
      this._fragmentFiber.child,
      !1,
      M0,
      t,
      void 0,
      void 0
    ));
  };
  function M0(t, e) {
    return t.tag === 6 ? !1 : (t = $(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  zn.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), w(
      this._fragmentFiber.child,
      !1,
      C0,
      t,
      void 0,
      void 0
    );
  };
  function C0(t, e) {
    return t.tag === 6 || (t = $(t), e.observe(t)), !1;
  }
  zn.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), w(
        this._fragmentFiber.child,
        !1,
        L0,
        t,
        void 0,
        void 0
      );
      for (var i = e = 0; i < ni.length; i++) {
        var a = ni[i];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : ni[e++] = a;
      }
      ni.length = e;
    }
  };
  function L0(t, e) {
    return t.tag === 6 || (t = $(t), e.unobserve(t)), !1;
  }
  var ni = [], bh = !1;
  function N0(t, e, i) {
    ni.push({
      fragmentInstance: t,
      observer: e,
      instance: i
    }), bh || (bh = !0, k0(function() {
      bh = !1;
      var a = ni;
      ni = [];
      for (var o = 0; o < a.length; o++) {
        var r = a[o];
        r.observer.unobserve(r.instance);
      }
    }));
  }
  zn.prototype.getClientRects = function() {
    var t = [];
    return w(
      this._fragmentFiber.child,
      !1,
      D0,
      t,
      void 0,
      void 0
    ), t;
  };
  function D0(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var i = t.ownerDocument.createRange();
      i.selectNodeContents(t), e.push.apply(e, i.getClientRects());
    } else
      t = $(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  zn.prototype.getRootNode = function(t) {
    var e = j(
      this._fragmentFiber
    );
    return e === null ? this : $(e).getRootNode(t);
  }, zn.prototype.compareDocumentPosition = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    w(
      this._fragmentFiber.child,
      !1,
      yh,
      i,
      void 0,
      void 0
    );
    var a = $(e);
    if (i.length === 0) {
      if (i = a, it(this._fragmentFiber)) {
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
      return i === t ? o = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = gt(e)[1], i === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (t = $(i).compareDocumentPosition(
        t
      ), o = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = $(i[0]), o = $(i[i.length - 1]);
    var r = it(this._fragmentFiber) ? e.parentElement : a;
    if (r == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = r.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, r = r.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), g = o.compareDocumentPosition(t), y = c & Node.DOCUMENT_POSITION_CONTAINED_BY || g & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return g = a && r && c & Node.DOCUMENT_POSITION_FOLLOWING && g & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || r && o === t || y || g ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !r && o === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || R0(
      e,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function R0(t, e, i, a, o) {
    var r = on(o);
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
        for (r = e, e = j(e); r !== null; ) {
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!r) && !(e = r === i) && (e = qt(
      i,
      r,
      xt
    ), e === null ? e = !1 : (w(
      e,
      !0,
      ft,
      r,
      i
    ), r = mt, mt = null, e = r !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!r) && !(e = r === a) && (e = qt(
      a,
      r,
      xt
    ), e === null ? e = !1 : (w(
      e,
      !0,
      W,
      r,
      a
    ), r = mt, yt = mt = null, e = r !== null)), e) : !1;
  }
  function mg(t, e) {
    var i = t.ownerDocument.createRange();
    i.selectNodeContents(t), t = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  zn.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(p(566));
    var e = [];
    w(
      this._fragmentFiber.child,
      !1,
      yh,
      e,
      void 0,
      void 0
    );
    var i = t !== !1;
    if (e.length === 0) {
      var a = gt(
        this._fragmentFiber
      );
      if (a = i ? a[1] || a[0] || j(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = $(a), mg(t, i);
        return;
      }
      if (a = $(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          i = "host" in a ? a.host : null, i !== null && i.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = i ? e.length - 1 : 0; a !== (i ? -1 : e.length); ) {
      var o = e[a];
      o.tag === 6 ? (o = $(o), mg(o, i)) : $(o).scrollIntoView(t), a += i ? -1 : 1;
    }
  };
  function B0(t, e) {
    return t = $(t), pg(t, e), !1;
  }
  function pg(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function gg(t, e) {
    var i = e._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var o = i[a];
        t.addEventListener(
          o.type,
          o.attachedListener,
          Ro(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (i = e._observers, i !== null && i.forEach(function(r) {
      for (var c = 0, g = 0; g < ni.length; g++) {
        var y = ni[g];
        (y.fragmentInstance !== e || y.observer !== r || y.instance !== t) && (ni[c++] = y);
      }
      ni.length = c, r.observe(t);
    }), pg(t, e));
  }
  function Z0(t, e) {
    var i = e._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var o = i[a];
        t.removeEventListener(
          o.type,
          o.attachedListener,
          Ro(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (i = e._observers, i !== null && i.forEach(function(r) {
      typeof r.rootMargin == "string" ? N0(
        e,
        r,
        t
      ) : r.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function xh(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var i = e;
      switch (e = e.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          xh(i), Xn(i);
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
  function U0(t, e, i, a) {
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
      if (t = Yn(t.nextSibling), t === null) break;
    }
    return null;
  }
  function H0(t, e, i) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !i || (t = Yn(t.nextSibling), t === null)) return null;
    return t;
  }
  function vg(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Yn(t.nextSibling), t === null)) return null;
    return t;
  }
  function Sh(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Th(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function j0(t, e) {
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
  function Yn(t) {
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
  var wh = null;
  function _g(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var i = t.data;
        if (i === "/$" || i === "/&") {
          if (e === 0)
            return Yn(t.nextSibling);
          e--;
        } else
          i !== "$" && i !== "$!" && i !== "$?" && i !== "$~" && i !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function yg(t) {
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
  function P0(t, e) {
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
  function k0(t) {
    lg(function() {
      lg(function(e) {
        return t(e);
      });
    });
  }
  function bg(t, e, i) {
    switch (e = ts(i), t) {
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
  function xg(t, e, i) {
    for (var a in i) {
      var o = i[a];
      i.hasOwnProperty(a) && o != null && Wt(t, e, a, null, g0, o);
    }
    i.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === bn && (t.onclick = null), Xn(t);
  }
  function Eh(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Xn(t);
  }
  var Gn = /* @__PURE__ */ new Map(), Sg = /* @__PURE__ */ new Set();
  function es(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Yi = _t.d;
  _t.d = {
    f: q0,
    r: Y0,
    D: G0,
    C: V0,
    L: X0,
    m: Q0,
    X: K0,
    S: I0,
    M: J0
  };
  function q0() {
    var t = Yi.f(), e = Bu();
    return t || e;
  }
  function Y0(t) {
    var e = oi(t);
    e !== null && e.tag === 5 && e.type === "form" ? wm(e) : Yi.r(t);
  }
  var Bo = typeof document > "u" ? null : document;
  function Tg(t, e, i) {
    var a = Bo;
    if (a && typeof e == "string" && e) {
      var o = pt(e);
      o = 'link[rel="' + t + '"][href="' + o + '"]', typeof i == "string" && (o += '[crossorigin="' + i + '"]'), Sg.has(o) || (Sg.add(o), t = { rel: t, crossOrigin: i, href: e }, a.querySelector(o) === null && (e = a.createElement("link"), Ye(e, "link", t), me(e), a.head.appendChild(e)));
    }
  }
  function G0(t) {
    Yi.D(t), Tg("dns-prefetch", t, null);
  }
  function V0(t, e) {
    Yi.C(t, e), Tg("preconnect", t, e);
  }
  function X0(t, e, i) {
    Yi.L(t, e, i);
    var a = Bo;
    if (a && t && e) {
      var o = 'link[rel="preload"][as="' + pt(e) + '"]';
      e === "image" && i && i.imageSrcSet ? (o += '[imagesrcset="' + pt(
        i.imageSrcSet
      ) + '"]', typeof i.imageSizes == "string" && (o += '[imagesizes="' + pt(
        i.imageSizes
      ) + '"]')) : o += '[href="' + pt(t) + '"]';
      var r = o;
      switch (e) {
        case "style":
          r = Zo(t);
          break;
        case "script":
          r = Uo(t);
      }
      if (!(Gn.has(r) || (t = st(
        {
          rel: "preload",
          href: e === "image" && i && i.imageSrcSet ? void 0 : t,
          as: e
        },
        i
      ), Gn.set(r, t), a.querySelector(o) !== null || e === "style" && a.querySelector(ns(r)) || e === "script" && a.querySelector(is(r))))) {
        var c = a.createElement("link");
        Ye(c, "link", t), e === "style" && (c[Ai] = !0, c.onload = c.onerror = function() {
          al(c);
        }), me(c), a.head.appendChild(c);
      }
    }
  }
  function Q0(t, e) {
    Yi.m(t, e);
    var i = Bo;
    if (i && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", o = 'link[rel="modulepreload"][as="' + pt(a) + '"][href="' + pt(t) + '"]', r = o;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = Uo(t);
      }
      if (!Gn.has(r) && (t = st({ rel: "modulepreload", href: t }, e), Gn.set(r, t), i.querySelector(o) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (i.querySelector(is(r)))
              return;
        }
        a = i.createElement("link"), Ye(a, "link", t), me(a), i.head.appendChild(a);
      }
    }
  }
  function I0(t, e, i) {
    Yi.S(t, e, i);
    var a = Bo;
    if (a && t) {
      var o = $t(a).hoistableStyles, r = Zo(t);
      e = e || "default";
      var c = o.get(r);
      if (!c) {
        var g = { loading: 0, preload: null };
        if (c = a.querySelector(
          ns(r)
        ))
          g.loading = 5;
        else {
          t = st(
            { rel: "stylesheet", href: t, "data-precedence": e },
            i
          ), (i = Gn.get(r)) && zh(t, i);
          var y = c = a.createElement("link");
          me(y), Ye(y, "link", t), y._p = new Promise(function(O, R) {
            y.onload = O, y.onerror = R;
          }), y.addEventListener("load", function() {
            g.loading |= 1;
          }), y.addEventListener("error", function() {
            g.loading |= 2;
          }), g.loading |= 4, qu(c, e, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: g
        }, o.set(r, c);
      }
    }
  }
  function K0(t, e) {
    Yi.X(t, e);
    var i = Bo;
    if (i && t) {
      var a = $t(i).hoistableScripts, o = Uo(t), r = a.get(o);
      r || (r = i.querySelector(is(o)), r || (t = st({ src: t, async: !0 }, e), (e = Gn.get(o)) && Ah(t, e), r = i.createElement("script"), me(r), Ye(r, "link", t), i.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function J0(t, e) {
    Yi.M(t, e);
    var i = Bo;
    if (i && t) {
      var a = $t(i).hoistableScripts, o = Uo(t), r = a.get(o);
      r || (r = i.querySelector(is(o)), r || (t = st({ src: t, async: !0, type: "module" }, e), (e = Gn.get(o)) && Ah(t, e), r = i.createElement("script"), me(r), Ye(r, "link", t), i.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function wg(t, e, i, a) {
    var o = (o = Cn.current) ? es(o) : null;
    if (!o) throw Error(p(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof i.precedence == "string" && typeof i.href == "string" ? (i = Zo(i.href), e = $t(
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
          var r = $t(
            o
          ).hoistableStyles, c = r.get(t);
          if (c || (o = o.ownerDocument || o, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, r.set(t, c), (r = o.querySelector(
            ns(t)
          )) ? r._p || (c.instance = r, c.state.loading = 5) : (r = Gn.get(t), r || (r = {
            rel: "preload",
            as: "style",
            href: i.href,
            crossOrigin: i.crossOrigin,
            integrity: i.integrity,
            media: i.media,
            hrefLang: i.hrefLang,
            referrerPolicy: i.referrerPolicy
          }, Gn.set(t, r)), F0(
            o,
            t,
            r,
            c.state
          ))), e && a === null)
            throw Error(p(528, ""));
          return c;
        }
        if (e && a !== null)
          throw Error(p(529, ""));
        return null;
      case "script":
        return e = i.async, i = i.src, typeof i == "string" && e && typeof e != "function" && typeof e != "symbol" ? (i = Uo(i), e = $t(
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
    return 'href="' + pt(t) + '"';
  }
  function ns(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Eg(t) {
    return st({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function F0(t, e, i, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Ai] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Ai] = !0, e.onload = e.onerror = al.bind(null, e), Ye(e, "link", i), me(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Uo(t) {
    return '[src="' + pt(t) + '"]';
  }
  function is(t) {
    return "script[async]" + t;
  }
  function zg(t, e, i) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + pt(i.href) + '"]'
          );
          if (a)
            return e.instance = a, me(a), a;
          var o = st({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), me(a), Ye(a, "style", o), qu(a, i.precedence, t), e.instance = a;
        case "stylesheet":
          o = Zo(i.href);
          var r = t.querySelector(
            ns(o)
          );
          if (r)
            return e.state.loading |= 4, e.instance = r, me(r), r;
          a = Eg(i), (o = Gn.get(o)) && zh(a, o), r = (t.ownerDocument || t).createElement("link"), me(r);
          var c = r;
          return c._p = new Promise(function(g, y) {
            c.onload = g, c.onerror = y;
          }), Ye(r, "link", a), e.state.loading |= 4, qu(r, i.precedence, t), e.instance = r;
        case "script":
          return r = Uo(i.src), (o = t.querySelector(
            is(r)
          )) ? (e.instance = o, me(o), o) : (a = i, (o = Gn.get(r)) && (a = st({}, i), Ah(a, o)), t = t.ownerDocument || t, o = t.createElement("script"), me(o), Ye(o, "link", a), t.head.appendChild(o), e.instance = o);
        case "void":
          return null;
        default:
          throw Error(p(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, qu(a, i.precedence, t));
    return e.instance;
  }
  function qu(t, e, i) {
    for (var a = i.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = a.length ? a[a.length - 1] : null, r = o, c = 0; c < a.length; c++) {
      var g = a[c];
      if (g.dataset.precedence === e) r = g;
      else if (r !== o) break;
    }
    r ? r.parentNode.insertBefore(t, r.nextSibling) : (e = i.nodeType === 9 ? i.head : i, e.insertBefore(t, e.firstChild));
  }
  function zh(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Ah(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Yu = null;
  function Ag(t, e, i) {
    if (Yu === null) {
      var a = /* @__PURE__ */ new Map(), o = Yu = /* @__PURE__ */ new Map();
      o.set(i, a);
    } else
      o = Yu, a = o.get(i), a || (a = /* @__PURE__ */ new Map(), o.set(i, a));
    if (a.has(t)) return a;
    for (a.set(t, null), i = i.getElementsByTagName(t), o = 0; o < i.length; o++) {
      var r = i[o];
      if (!(r[It] || r[Ae] || t === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = r.getAttribute(e) || "";
        c = t + c;
        var g = a.get(c);
        g ? g.push(r) : a.set(c, [r]);
      }
    }
    return a;
  }
  function Oh(t, e, i) {
    t = t.ownerDocument || t, t.head.insertBefore(
      i,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function W0(t, e, i) {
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
  function Og(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Mg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Cg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Lg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Cg(e), t.suspenseyImages.push(e)), t = ey.bind(t), e.decode().then(t, t));
  }
  function $0(t, e, i, a) {
    if (i.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var o = Zo(a.href), r = e.querySelector(
          ns(o)
        );
        if (r) {
          e = r._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = as.bind(t), e.then(t, t)), i.state.loading |= 4, i.instance = r, me(r);
          return;
        }
        r = e.ownerDocument || e, a = Eg(a), (o = Gn.get(o)) && zh(a, o), r = r.createElement("link"), me(r);
        var c = r;
        c._p = new Promise(function(g, y) {
          c.onload = g, c.onerror = y;
        }), Ye(r, "link", a), i.instance = r;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(i, e), (e = i.state.preload) && (i.state.loading & 3) === 0 && (t.count++, i = as.bind(t), e.addEventListener("load", i), e.addEventListener("error", i));
    }
  }
  var Gu = 0;
  function ty(t, e) {
    return t.stylesheets && t.count === 0 && Xu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(i) {
      var a = setTimeout(function() {
        if (t.stylesheets && Xu(t, t.stylesheets), t.unsuspend) {
          var r = t.unsuspend;
          t.unsuspend = null, r();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Gu === 0 && (Gu = 62500 * _0());
      var o = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Xu(t, t.stylesheets), t.unsuspend)) {
            var r = t.unsuspend;
            t.unsuspend = null, r();
          }
        },
        (t.imgBytes > Gu ? 50 : 800) + e
      );
      return t.unsuspend = i, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(o);
      };
    } : null;
  }
  function Ng(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Xu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function as() {
    this.count--, Ng(this);
  }
  function ey() {
    this.imgCount--, Ng(this);
  }
  var Vu = null;
  function Xu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Vu = /* @__PURE__ */ new Map(), e.forEach(ny, t), Vu = null, as.call(t));
  }
  function ny(t, e) {
    if (!(e.state.loading & 4)) {
      var i = Vu.get(t);
      if (i) var a = i.get(null);
      else {
        i = /* @__PURE__ */ new Map(), Vu.set(t, i);
        for (var o = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), r = 0; r < o.length; r++) {
          var c = o[r];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (i.set(c.dataset.precedence, c), a = c);
        }
        a && i.set(null, a);
      }
      o = e.instance, c = o.getAttribute("data-precedence"), r = i.get(c) || a, r === a && i.set(null, o), i.set(c, o), this.count++, a = as.bind(this), o.addEventListener("load", a), o.addEventListener("error", a), r ? r.parentNode.insertBefore(o, r.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(o, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Ho = {
    $$typeof: fe,
    Provider: null,
    Consumer: null,
    _currentValue: _n,
    _currentValue2: _n,
    _threadCount: 0
  };
  function iy(t, e, i, a, o, r, c, g, y) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = tr(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = tr(0), this.hiddenUpdates = tr(null), this.identifierPrefix = a, this.onUncaughtError = o, this.onCaughtError = r, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = y, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Dg(t, e, i, a, o, r, c, g, y, O, R, q) {
    return t = new iy(
      t,
      e,
      i,
      c,
      y,
      O,
      R,
      q,
      g
    ), e = 1, r === !0 && (e |= 24), r = be(3, null, null, e), t.current = r, r.stateNode = t, e = Yf(), e.refCount++, t.pooledCache = e, e.refCount++, r.memoizedState = {
      element: a,
      isDehydrated: i,
      cache: e
    }, Qf(r), t;
  }
  function Rg(t) {
    return t ? (t = Oe, t) : Oe;
  }
  function Bg(t, e, i, a, o, r) {
    o = Rg(o), a.context === null ? a.context = o : a.pendingContext = o, a = wa(e), a.payload = { element: i }, r = r === void 0 ? null : r, r !== null && (a.callback = r), i = Ea(t, a, e), i !== null && (vn(i, t, e), Br(i, t, e));
  }
  function Zg(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var i = t.retryLane;
      t.retryLane = i !== 0 && i < e ? i : e;
    }
  }
  function Mh(t, e) {
    Zg(t, e), (t = t.alternate) && Zg(t, e);
  }
  function Ug(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Tt(t, 67108864);
      e !== null && vn(e, t, 67108864), Mh(t, 67108864);
    }
  }
  function Hg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = En();
      e = Wi(e);
      var i = Tt(t, e);
      i !== null && vn(i, t, e), Mh(t, e);
    }
  }
  var jo = !0;
  function ay(t, e, i, a) {
    var o = ot.T;
    ot.T = null;
    var r = _t.p;
    try {
      _t.p = 2, Ch(t, e, i, a);
    } finally {
      _t.p = r, ot.T = o;
    }
  }
  function ly(t, e, i, a) {
    var o = ot.T;
    ot.T = null;
    var r = _t.p;
    try {
      _t.p = 8, Ch(t, e, i, a);
    } finally {
      _t.p = r, ot.T = o;
    }
  }
  function Ch(t, e, i, a) {
    if (jo) {
      var o = Lh(a);
      if (o === null)
        ch(
          t,
          e,
          a,
          Qu,
          i
        ), Pg(t, a);
      else if (ry(
        o,
        t,
        e,
        i,
        a
      ))
        a.stopPropagation();
      else if (Pg(t, a), e & 4 && -1 < oy.indexOf(t)) {
        for (; o !== null; ) {
          var r = oi(o);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
                  var c = li(r.pendingLanes);
                  if (c !== 0) {
                    var g = r;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; c; ) {
                      var y = 1 << 31 - Fe(c);
                      g.entanglements[1] |= y, c &= ~y;
                    }
                    xi(r), (Vt & 6) === 0 && (Nu = Je() + 500, Fr(0));
                  }
                }
                break;
              case 31:
              case 13:
                g = Tt(r, 2), g !== null && vn(g, r, 2), Bu(), Mh(r, 2);
            }
          if (r = Lh(a), r === null && ch(
            t,
            e,
            a,
            Qu,
            i
          ), r === o) break;
          o = r;
        }
        o !== null && a.stopPropagation();
      } else
        ch(
          t,
          e,
          a,
          null,
          i
        );
    }
  }
  function Lh(t) {
    return t = lr(t), Nh(t);
  }
  var Qu = null;
  function Nh(t) {
    if (Qu = null, t = on(t), t !== null) {
      var e = x(t);
      if (e === null) t = null;
      else {
        var i = e.tag;
        if (i === 13) {
          if (t = z(e), t !== null) return t;
          t = null;
        } else if (i === 31) {
          if (t = Z(e), t !== null) return t;
          t = null;
        } else if (i === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Qu = t, null;
  }
  function jg(t) {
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
        switch (ys()) {
          case Jo:
            return 2;
          case Fo:
            return 8;
          case Pl:
          case _f:
            return 32;
          case bs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Dh = !1, Ua = null, Ha = null, ja = null, ls = /* @__PURE__ */ new Map(), os = /* @__PURE__ */ new Map(), Pa = [], oy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Pg(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Ua = null;
        break;
      case "dragenter":
      case "dragleave":
        Ha = null;
        break;
      case "mouseover":
      case "mouseout":
        ja = null;
        break;
      case "pointerover":
      case "pointerout":
        ls.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        os.delete(e.pointerId);
    }
  }
  function rs(t, e, i, a, o, r) {
    return t === null || t.nativeEvent !== r ? (t = {
      blockedOn: e,
      domEventName: i,
      eventSystemFlags: a,
      nativeEvent: r,
      targetContainers: [o]
    }, e !== null && (e = oi(e), e !== null && Ug(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, o !== null && e.indexOf(o) === -1 && e.push(o), t);
  }
  function ry(t, e, i, a, o) {
    switch (e) {
      case "focusin":
        return Ua = rs(
          Ua,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "dragenter":
        return Ha = rs(
          Ha,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "mouseover":
        return ja = rs(
          ja,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "pointerover":
        var r = o.pointerId;
        return ls.set(
          r,
          rs(
            ls.get(r) || null,
            t,
            e,
            i,
            a,
            o
          )
        ), !0;
      case "gotpointercapture":
        return r = o.pointerId, os.set(
          r,
          rs(
            os.get(r) || null,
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
  function kg(t) {
    var e = on(t.target);
    if (e !== null) {
      var i = x(e);
      if (i !== null) {
        if (e = i.tag, e === 13) {
          if (e = z(i), e !== null) {
            t.blockedOn = e, ws(t.priority, function() {
              Hg(i);
            });
            return;
          }
        } else if (e === 31) {
          if (e = Z(i), e !== null) {
            t.blockedOn = e, ws(t.priority, function() {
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
  function Iu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var i = Lh(t.nativeEvent);
      if (i === null) {
        i = t.nativeEvent;
        var a = new i.constructor(
          i.type,
          i
        );
        ol = a, i.target.dispatchEvent(a), ol = null;
      } else
        return e = oi(i), e !== null && Ug(e), t.blockedOn = i, !1;
      e.shift();
    }
    return !0;
  }
  function qg(t, e, i) {
    Iu(t) && i.delete(e);
  }
  function sy() {
    Dh = !1, Ua !== null && Iu(Ua) && (Ua = null), Ha !== null && Iu(Ha) && (Ha = null), ja !== null && Iu(ja) && (ja = null), ls.forEach(qg), os.forEach(qg);
  }
  function Ku(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Dh || (Dh = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      sy
    )));
  }
  var Ju = null;
  function Yg(t) {
    Ju !== t && (Ju = t, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        Ju === t && (Ju = null);
        for (var e = 0; e < t.length; e += 3) {
          var i = t[e], a = t[e + 1], o = t[e + 2];
          if (typeof a != "function") {
            if (Nh(a || i) === null)
              continue;
            break;
          }
          var r = oi(i);
          r !== null && (t.splice(e, 3), e -= 3, mc(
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
  function Po(t) {
    function e(y) {
      return Ku(y, t);
    }
    Ua !== null && Ku(Ua, t), Ha !== null && Ku(Ha, t), ja !== null && Ku(ja, t), ls.forEach(e), os.forEach(e);
    for (var i = 0; i < Pa.length; i++) {
      var a = Pa[i];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Pa.length && (i = Pa[0], i.blockedOn === null); )
      kg(i), i.blockedOn === null && Pa.shift();
    if (i = (t.ownerDocument || t).$$reactFormReplay, i != null)
      for (a = 0; a < i.length; a += 3) {
        var o = i[a], r = i[a + 1], c = o[Ce] || null;
        if (typeof r == "function")
          c || Yg(i);
        else if (c) {
          var g = null;
          if (r && r.hasAttribute("formAction")) {
            if (o = r, c = r[Ce] || null)
              g = c.formAction;
            else if (Nh(o) !== null) continue;
          } else g = c.action;
          typeof g == "function" ? i[a + 1] = g : (i.splice(a, 3), a -= 3), Yg(i);
        }
      }
  }
  function Gg() {
    function t(r) {
      r.canIntercept && r.info === "react-transition" && r.intercept({
        handler: function() {
          return new Promise(function(c) {
            return o = c;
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
  function Rh(t) {
    this._internalRoot = t;
  }
  Fu.prototype.render = Rh.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(p(409));
    var i = e.current, a = En();
    Bg(i, a, t, e, null, null);
  }, Fu.prototype.unmount = Rh.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Bg(t.current, 2, null, t, null, null), Bu(), e[Nn] = null;
    }
  };
  function Fu(t) {
    this._internalRoot = t;
  }
  Fu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Ts();
      t = { blockedOn: null, target: t, priority: e };
      for (var i = 0; i < Pa.length && e !== 0 && e < Pa[i].priority; i++) ;
      Pa.splice(i, 0, t), i === 0 && kg(t);
    }
  };
  var Vg = m.version;
  if (Vg !== "19.3.1")
    throw Error(
      p(
        527,
        Vg,
        "19.3.1"
      )
    );
  _t.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(p(188)) : (t = Object.keys(t).join(","), Error(p(268, t)));
    return t = Y(e), t = t !== null ? k(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var uy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ot,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Wu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Wu.isDisabled && Wu.supportsFiber)
      try {
        Wa = Wu.inject(
          uy
        ), Ze = Wu;
      } catch {
      }
  }
  return us.createRoot = function(t, e) {
    if (!_(t)) throw Error(p(299));
    var i = !1, a = "", o = Rm, r = Bm, c = Zm;
    return e != null && (e.unstable_strictMode === !0 && (i = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (o = e.onUncaughtError), e.onCaughtError !== void 0 && (r = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = Dg(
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
      c,
      Gg
    ), t[Nn] = e.current, fh(t), new Rh(e);
  }, us.hydrateRoot = function(t, e, i) {
    if (!_(t)) throw Error(p(299));
    var a = !1, o = "", r = Rm, c = Bm, g = Zm, y = null;
    return i != null && (i.unstable_strictMode === !0 && (a = !0), i.identifierPrefix !== void 0 && (o = i.identifierPrefix), i.onUncaughtError !== void 0 && (r = i.onUncaughtError), i.onCaughtError !== void 0 && (c = i.onCaughtError), i.onRecoverableError !== void 0 && (g = i.onRecoverableError), i.formState !== void 0 && (y = i.formState)), e = Dg(
      t,
      1,
      !0,
      e,
      i ?? null,
      a,
      o,
      y,
      r,
      c,
      g,
      Gg
    ), e.context = Rg(null), i = e.current, a = En(), a = Wi(a), o = wa(a), o.callback = null, Ea(i, o, a), i = a, e.current.lanes = i, nl(e, i), xi(e), t[Nn] = e.current, fh(t), new Fu(e);
  }, us.version = "19.3.1", us;
}
var ev;
function xy() {
  if (ev) return Zh.exports;
  ev = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (m) {
        console.error(m);
      }
  }
  return f(), Zh.exports = by(), Zh.exports;
}
var Sy = xy();
/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */
function Ty(f, m, d) {
  return (m = Ey(m)) in f ? Object.defineProperty(f, m, {
    value: d,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : f[m] = d, f;
}
function nv(f, m) {
  var d = Object.keys(f);
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(f);
    m && (p = p.filter(function(_) {
      return Object.getOwnPropertyDescriptor(f, _).enumerable;
    })), d.push.apply(d, p);
  }
  return d;
}
function Q(f) {
  for (var m = 1; m < arguments.length; m++) {
    var d = arguments[m] != null ? arguments[m] : {};
    m % 2 ? nv(Object(d), !0).forEach(function(p) {
      Ty(f, p, d[p]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(f, Object.getOwnPropertyDescriptors(d)) : nv(Object(d)).forEach(function(p) {
      Object.defineProperty(f, p, Object.getOwnPropertyDescriptor(d, p));
    });
  }
  return f;
}
function wy(f, m) {
  if (typeof f != "object" || !f) return f;
  var d = f[Symbol.toPrimitive];
  if (d !== void 0) {
    var p = d.call(f, m);
    if (typeof p != "object") return p;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (m === "string" ? String : Number)(f);
}
function Ey(f) {
  var m = wy(f, "string");
  return typeof m == "symbol" ? m : m + "";
}
const iv = () => {
};
let yd = {}, kv = {}, qv = null, Yv = {
  mark: iv,
  measure: iv
};
try {
  typeof window < "u" && (yd = window), typeof document < "u" && (kv = document), typeof MutationObserver < "u" && (qv = MutationObserver), typeof performance < "u" && (Yv = performance);
} catch {
}
const {
  userAgent: av = ""
} = yd.navigator || {}, Va = yd, se = kv, lv = qv, tf = Yv;
Va.document;
const Qi = !!se.documentElement && !!se.head && typeof se.addEventListener == "function" && typeof se.createElement == "function", Gv = ~av.indexOf("MSIE") || ~av.indexOf("Trident/");
var zy = /fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/, Ay = /Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i, Vv = {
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
}, Oy = {
  GROUP: "duotone-group",
  PRIMARY: "primary",
  SECONDARY: "secondary"
}, Xv = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone"], Ke = "classic", cf = "duotone", My = "sharp", Cy = "sharp-duotone", Qv = [Ke, cf, My, Cy], Ly = {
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
}, Ny = {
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
}, Dy = /* @__PURE__ */ new Map([["classic", {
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
}]]), Ry = {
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
}, By = ["fak", "fa-kit", "fakd", "fa-kit-duotone"], ov = {
  kit: {
    fak: "kit",
    "fa-kit": "kit"
  },
  "kit-duotone": {
    fakd: "kit-duotone",
    "fa-kit-duotone": "kit-duotone"
  }
}, Zy = ["kit"], Uy = {
  kit: {
    "fa-kit": "fak"
  }
}, Hy = ["fak", "fakd"], jy = {
  kit: {
    fak: "fa-kit"
  }
}, rv = {
  kit: {
    kit: "fak"
  },
  "kit-duotone": {
    "kit-duotone": "fakd"
  }
}, ef = {
  GROUP: "duotone-group",
  SWAP_OPACITY: "swap-opacity",
  PRIMARY: "primary",
  SECONDARY: "secondary"
}, Py = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone"], ky = ["fak", "fa-kit", "fakd", "fa-kit-duotone"], qy = {
  "Font Awesome Kit": {
    400: "fak",
    normal: "fak"
  },
  "Font Awesome Kit Duotone": {
    400: "fakd",
    normal: "fakd"
  }
}, Yy = {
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
}, Gy = {
  classic: ["fas", "far", "fal", "fat", "fad"],
  duotone: ["fadr", "fadl", "fadt"],
  sharp: ["fass", "fasr", "fasl", "fast"],
  "sharp-duotone": ["fasds", "fasdr", "fasdl", "fasdt"]
}, Jh = {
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
}, Vy = ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands"], Fh = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", ...Py, ...Vy], Xy = ["solid", "regular", "light", "thin", "duotone", "brands"], Iv = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], Qy = Iv.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]), Iy = [...Object.keys(Gy), ...Xy, "2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "fw", "inverse", "layers-counter", "layers-text", "layers", "li", "pull-left", "pull-right", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", ef.GROUP, ef.SWAP_OPACITY, ef.PRIMARY, ef.SECONDARY].concat(Iv.map((f) => "".concat(f, "x"))).concat(Qy.map((f) => "w-".concat(f))), Ky = {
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
const Vi = "___FONT_AWESOME___", Wh = 16, Kv = "fa", Jv = "svg-inline--fa", Rl = "data-fa-i2svg", $h = "data-fa-pseudo-element", Jy = "data-fa-pseudo-element-pending", bd = "data-prefix", xd = "data-icon", sv = "fontawesome-i2svg", Fy = "async", Wy = ["HTML", "HEAD", "STYLE", "SCRIPT"], Fv = (() => {
  try {
    return !0;
  } catch {
    return !1;
  }
})();
function vs(f) {
  return new Proxy(f, {
    get(m, d) {
      return d in m ? m[d] : m[Ke];
    }
  });
}
const Wv = Q({}, Vv);
Wv[Ke] = Q(Q(Q(Q({}, {
  "fa-duotone": "duotone"
}), Vv[Ke]), ov.kit), ov["kit-duotone"]);
const $y = vs(Wv), td = Q({}, Ry);
td[Ke] = Q(Q(Q(Q({}, {
  duotone: "fad"
}), td[Ke]), rv.kit), rv["kit-duotone"]);
const uv = vs(td), ed = Q({}, Jh);
ed[Ke] = Q(Q({}, ed[Ke]), jy.kit);
const Sd = vs(ed), nd = Q({}, Yy);
nd[Ke] = Q(Q({}, nd[Ke]), Uy.kit);
vs(nd);
const t1 = zy, $v = "fa-layers-text", e1 = Ay, n1 = Q({}, Ly);
vs(n1);
const i1 = ["class", "data-prefix", "data-icon", "data-fa-transform", "data-fa-mask"], kh = Oy, a1 = [...Zy, ...Iy], hs = Va.FontAwesomeConfig || {};
function l1(f) {
  var m = se.querySelector("script[" + f + "]");
  if (m)
    return m.getAttribute(f);
}
function o1(f) {
  return f === "" ? !0 : f === "false" ? !1 : f === "true" ? !0 : f;
}
se && typeof se.querySelector == "function" && [["data-family-prefix", "familyPrefix"], ["data-css-prefix", "cssPrefix"], ["data-family-default", "familyDefault"], ["data-style-default", "styleDefault"], ["data-replacement-class", "replacementClass"], ["data-auto-replace-svg", "autoReplaceSvg"], ["data-auto-add-css", "autoAddCss"], ["data-auto-a11y", "autoA11y"], ["data-search-pseudo-elements", "searchPseudoElements"], ["data-observe-mutations", "observeMutations"], ["data-mutate-approach", "mutateApproach"], ["data-keep-original-source", "keepOriginalSource"], ["data-measure-performance", "measurePerformance"], ["data-show-missing-icons", "showMissingIcons"]].forEach((m) => {
  let [d, p] = m;
  const _ = o1(l1(d));
  _ != null && (hs[p] = _);
});
const t_ = {
  styleDefault: "solid",
  familyDefault: Ke,
  cssPrefix: Kv,
  replacementClass: Jv,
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
hs.familyPrefix && (hs.cssPrefix = hs.familyPrefix);
const Yo = Q(Q({}, t_), hs);
Yo.autoReplaceSvg || (Yo.observeMutations = !1);
const ut = {};
Object.keys(t_).forEach((f) => {
  Object.defineProperty(ut, f, {
    enumerable: !0,
    set: function(m) {
      Yo[f] = m, ds.forEach((d) => d(ut));
    },
    get: function() {
      return Yo[f];
    }
  });
});
Object.defineProperty(ut, "familyPrefix", {
  enumerable: !0,
  set: function(f) {
    Yo.cssPrefix = f, ds.forEach((m) => m(ut));
  },
  get: function() {
    return Yo.cssPrefix;
  }
});
Va.FontAwesomeConfig = ut;
const ds = [];
function r1(f) {
  return ds.push(f), () => {
    ds.splice(ds.indexOf(f), 1);
  };
}
const qa = Wh, Ti = {
  size: 16,
  x: 0,
  y: 0,
  rotate: 0,
  flipX: !1,
  flipY: !1
};
function s1(f) {
  if (!f || !Qi)
    return;
  const m = se.createElement("style");
  m.setAttribute("type", "text/css"), m.innerHTML = f;
  const d = se.head.childNodes;
  let p = null;
  for (let _ = d.length - 1; _ > -1; _--) {
    const x = d[_], z = (x.tagName || "").toUpperCase();
    ["STYLE", "LINK"].indexOf(z) > -1 && (p = x);
  }
  return se.head.insertBefore(m, p), f;
}
const u1 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function ms() {
  let f = 12, m = "";
  for (; f-- > 0; )
    m += u1[Math.random() * 62 | 0];
  return m;
}
function Go(f) {
  const m = [];
  for (let d = (f || []).length >>> 0; d--; )
    m[d] = f[d];
  return m;
}
function Td(f) {
  return f.classList ? Go(f.classList) : (f.getAttribute("class") || "").split(" ").filter((m) => m);
}
function e_(f) {
  return "".concat(f).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function f1(f) {
  return Object.keys(f || {}).reduce((m, d) => m + "".concat(d, '="').concat(e_(f[d]), '" '), "").trim();
}
function hf(f) {
  return Object.keys(f || {}).reduce((m, d) => m + "".concat(d, ": ").concat(f[d].trim(), ";"), "");
}
function wd(f) {
  return f.size !== Ti.size || f.x !== Ti.x || f.y !== Ti.y || f.rotate !== Ti.rotate || f.flipX || f.flipY;
}
function c1(f) {
  let {
    transform: m,
    containerWidth: d,
    iconWidth: p
  } = f;
  const _ = {
    transform: "translate(".concat(d / 2, " 256)")
  }, x = "translate(".concat(m.x * 32, ", ").concat(m.y * 32, ") "), z = "scale(".concat(m.size / 16 * (m.flipX ? -1 : 1), ", ").concat(m.size / 16 * (m.flipY ? -1 : 1), ") "), Z = "rotate(".concat(m.rotate, " 0 0)"), U = {
    transform: "".concat(x, " ").concat(z, " ").concat(Z)
  }, Y = {
    transform: "translate(".concat(p / 2 * -1, " -256)")
  };
  return {
    outer: _,
    inner: U,
    path: Y
  };
}
function h1(f) {
  let {
    transform: m,
    width: d = Wh,
    height: p = Wh,
    startCentered: _ = !1
  } = f, x = "";
  return _ && Gv ? x += "translate(".concat(m.x / qa - d / 2, "em, ").concat(m.y / qa - p / 2, "em) ") : _ ? x += "translate(calc(-50% + ".concat(m.x / qa, "em), calc(-50% + ").concat(m.y / qa, "em)) ") : x += "translate(".concat(m.x / qa, "em, ").concat(m.y / qa, "em) "), x += "scale(".concat(m.size / qa * (m.flipX ? -1 : 1), ", ").concat(m.size / qa * (m.flipY ? -1 : 1), ") "), x += "rotate(".concat(m.rotate, "deg) "), x;
}
var d1 = `:root, :host {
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
function n_() {
  const f = Kv, m = Jv, d = ut.cssPrefix, p = ut.replacementClass;
  let _ = d1;
  if (d !== f || p !== m) {
    const x = new RegExp("\\.".concat(f, "\\-"), "g"), z = new RegExp("\\--".concat(f, "\\-"), "g"), Z = new RegExp("\\.".concat(m), "g");
    _ = _.replace(x, ".".concat(d, "-")).replace(z, "--".concat(d, "-")).replace(Z, ".".concat(p));
  }
  return _;
}
let fv = !1;
function qh() {
  ut.autoAddCss && !fv && (s1(n_()), fv = !0);
}
var m1 = {
  mixout() {
    return {
      dom: {
        css: n_,
        insertCss: qh
      }
    };
  },
  hooks() {
    return {
      beforeDOMElementCreation() {
        qh();
      },
      beforeI2svg() {
        qh();
      }
    };
  }
};
const Xi = Va || {};
Xi[Vi] || (Xi[Vi] = {});
Xi[Vi].styles || (Xi[Vi].styles = {});
Xi[Vi].hooks || (Xi[Vi].hooks = {});
Xi[Vi].shims || (Xi[Vi].shims = []);
var wi = Xi[Vi];
const i_ = [], a_ = function() {
  se.removeEventListener("DOMContentLoaded", a_), of = 1, i_.map((f) => f());
};
let of = !1;
Qi && (of = (se.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(se.readyState), of || se.addEventListener("DOMContentLoaded", a_));
function p1(f) {
  Qi && (of ? setTimeout(f, 0) : i_.push(f));
}
function _s(f) {
  const {
    tag: m,
    attributes: d = {},
    children: p = []
  } = f;
  return typeof f == "string" ? e_(f) : "<".concat(m, " ").concat(f1(d), ">").concat(p.map(_s).join(""), "</").concat(m, ">");
}
function cv(f, m, d) {
  if (f && f[m] && f[m][d])
    return {
      prefix: m,
      iconName: d,
      icon: f[m][d]
    };
}
var Yh = function(m, d, p, _) {
  var x = Object.keys(m), z = x.length, Z = d, U, Y, k;
  for (p === void 0 ? (U = 1, k = m[x[0]]) : (U = 0, k = p); U < z; U++)
    Y = x[U], k = Z(k, m[Y], Y, m);
  return k;
};
function g1(f) {
  const m = [];
  let d = 0;
  const p = f.length;
  for (; d < p; ) {
    const _ = f.charCodeAt(d++);
    if (_ >= 55296 && _ <= 56319 && d < p) {
      const x = f.charCodeAt(d++);
      (x & 64512) == 56320 ? m.push(((_ & 1023) << 10) + (x & 1023) + 65536) : (m.push(_), d--);
    } else
      m.push(_);
  }
  return m;
}
function id(f) {
  const m = g1(f);
  return m.length === 1 ? m[0].toString(16) : null;
}
function v1(f, m) {
  const d = f.length;
  let p = f.charCodeAt(m), _;
  return p >= 55296 && p <= 56319 && d > m + 1 && (_ = f.charCodeAt(m + 1), _ >= 56320 && _ <= 57343) ? (p - 55296) * 1024 + _ - 56320 + 65536 : p;
}
function hv(f) {
  return Object.keys(f).reduce((m, d) => {
    const p = f[d];
    return !!p.icon ? m[p.iconName] = p.icon : m[d] = p, m;
  }, {});
}
function ad(f, m) {
  let d = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  const {
    skipHooks: p = !1
  } = d, _ = hv(m);
  typeof wi.hooks.addPack == "function" && !p ? wi.hooks.addPack(f, hv(m)) : wi.styles[f] = Q(Q({}, wi.styles[f] || {}), _), f === "fas" && ad("fa", m);
}
const {
  styles: ps,
  shims: _1
} = wi, l_ = Object.keys(Sd), y1 = l_.reduce((f, m) => (f[m] = Object.keys(Sd[m]), f), {});
let Ed = null, o_ = {}, r_ = {}, s_ = {}, u_ = {}, f_ = {};
function b1(f) {
  return ~a1.indexOf(f);
}
function x1(f, m) {
  const d = m.split("-"), p = d[0], _ = d.slice(1).join("-");
  return p === f && _ !== "" && !b1(_) ? _ : null;
}
const c_ = () => {
  const f = (p) => Yh(ps, (_, x, z) => (_[z] = Yh(x, p, {}), _), {});
  o_ = f((p, _, x) => (_[3] && (p[_[3]] = x), _[2] && _[2].filter((Z) => typeof Z == "number").forEach((Z) => {
    p[Z.toString(16)] = x;
  }), p)), r_ = f((p, _, x) => (p[x] = x, _[2] && _[2].filter((Z) => typeof Z == "string").forEach((Z) => {
    p[Z] = x;
  }), p)), f_ = f((p, _, x) => {
    const z = _[2];
    return p[x] = x, z.forEach((Z) => {
      p[Z] = x;
    }), p;
  });
  const m = "far" in ps || ut.autoFetchSvg, d = Yh(_1, (p, _) => {
    const x = _[0];
    let z = _[1];
    const Z = _[2];
    return z === "far" && !m && (z = "fas"), typeof x == "string" && (p.names[x] = {
      prefix: z,
      iconName: Z
    }), typeof x == "number" && (p.unicodes[x.toString(16)] = {
      prefix: z,
      iconName: Z
    }), p;
  }, {
    names: {},
    unicodes: {}
  });
  s_ = d.names, u_ = d.unicodes, Ed = df(ut.styleDefault, {
    family: ut.familyDefault
  });
};
r1((f) => {
  Ed = df(f.styleDefault, {
    family: ut.familyDefault
  });
});
c_();
function zd(f, m) {
  return (o_[f] || {})[m];
}
function S1(f, m) {
  return (r_[f] || {})[m];
}
function Dl(f, m) {
  return (f_[f] || {})[m];
}
function h_(f) {
  return s_[f] || {
    prefix: null,
    iconName: null
  };
}
function T1(f) {
  const m = u_[f], d = zd("fas", f);
  return m || (d ? {
    prefix: "fas",
    iconName: d
  } : null) || {
    prefix: null,
    iconName: null
  };
}
function Xa() {
  return Ed;
}
const d_ = () => ({
  prefix: null,
  iconName: null,
  rest: []
});
function w1(f) {
  let m = Ke;
  const d = l_.reduce((p, _) => (p[_] = "".concat(ut.cssPrefix, "-").concat(_), p), {});
  return Qv.forEach((p) => {
    (f.includes(d[p]) || f.some((_) => y1[p].includes(_))) && (m = p);
  }), m;
}
function df(f) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    family: d = Ke
  } = m, p = $y[d][f];
  if (d === cf && !f)
    return "fad";
  const _ = uv[d][f] || uv[d][p], x = f in wi.styles ? f : null;
  return _ || x || null;
}
function E1(f) {
  let m = [], d = null;
  return f.forEach((p) => {
    const _ = x1(ut.cssPrefix, p);
    _ ? d = _ : p && m.push(p);
  }), {
    iconName: d,
    rest: m
  };
}
function dv(f) {
  return f.sort().filter((m, d, p) => p.indexOf(m) === d);
}
function mf(f) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    skipLookups: d = !1
  } = m;
  let p = null;
  const _ = Fh.concat(ky), x = dv(f.filter((w) => _.includes(w))), z = dv(f.filter((w) => !Fh.includes(w))), Z = x.filter((w) => (p = w, !Xv.includes(w))), [U = null] = Z, Y = w1(x), k = Q(Q({}, E1(z)), {}, {
    prefix: df(U, {
      family: Y
    })
  });
  return Q(Q(Q({}, k), M1({
    values: f,
    family: Y,
    styles: ps,
    config: ut,
    canonical: k,
    givenPrefix: p
  })), z1(d, p, k));
}
function z1(f, m, d) {
  let {
    prefix: p,
    iconName: _
  } = d;
  if (f || !p || !_)
    return {
      prefix: p,
      iconName: _
    };
  const x = m === "fa" ? h_(_) : {}, z = Dl(p, _);
  return _ = x.iconName || z || _, p = x.prefix || p, p === "far" && !ps.far && ps.fas && !ut.autoFetchSvg && (p = "fas"), {
    prefix: p,
    iconName: _
  };
}
const A1 = Qv.filter((f) => f !== Ke || f !== cf), O1 = Object.keys(Jh).filter((f) => f !== Ke).map((f) => Object.keys(Jh[f])).flat();
function M1(f) {
  const {
    values: m,
    family: d,
    canonical: p,
    givenPrefix: _ = "",
    styles: x = {},
    config: z = {}
  } = f, Z = d === cf, U = m.includes("fa-duotone") || m.includes("fad"), Y = z.familyDefault === "duotone", k = p.prefix === "fad" || p.prefix === "fa-duotone";
  if (!Z && (U || Y || k) && (p.prefix = "fad"), (m.includes("fa-brands") || m.includes("fab")) && (p.prefix = "fab"), !p.prefix && A1.includes(d) && (Object.keys(x).find((j) => O1.includes(j)) || z.autoFetchSvg)) {
    const j = Dy.get(d).defaultShortPrefixId;
    p.prefix = j, p.iconName = Dl(p.prefix, p.iconName) || p.iconName;
  }
  return (p.prefix === "fa" || _ === "fa") && (p.prefix = Xa() || "fas"), p;
}
class C1 {
  constructor() {
    this.definitions = {};
  }
  add() {
    for (var m = arguments.length, d = new Array(m), p = 0; p < m; p++)
      d[p] = arguments[p];
    const _ = d.reduce(this._pullDefinitions, {});
    Object.keys(_).forEach((x) => {
      this.definitions[x] = Q(Q({}, this.definitions[x] || {}), _[x]), ad(x, _[x]);
      const z = Sd[Ke][x];
      z && ad(z, _[x]), c_();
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
        iconName: z,
        icon: Z
      } = p[_], U = Z[2];
      m[x] || (m[x] = {}), U.length > 0 && U.forEach((Y) => {
        typeof Y == "string" && (m[x][Y] = Z);
      }), m[x][z] = Z;
    }), m;
  }
}
let mv = [], ko = {};
const qo = {}, L1 = Object.keys(qo);
function N1(f, m) {
  let {
    mixoutsTo: d
  } = m;
  return mv = f, ko = {}, Object.keys(qo).forEach((p) => {
    L1.indexOf(p) === -1 && delete qo[p];
  }), mv.forEach((p) => {
    const _ = p.mixout ? p.mixout() : {};
    if (Object.keys(_).forEach((x) => {
      typeof _[x] == "function" && (d[x] = _[x]), typeof _[x] == "object" && Object.keys(_[x]).forEach((z) => {
        d[x] || (d[x] = {}), d[x][z] = _[x][z];
      });
    }), p.hooks) {
      const x = p.hooks();
      Object.keys(x).forEach((z) => {
        ko[z] || (ko[z] = []), ko[z].push(x[z]);
      });
    }
    p.provides && p.provides(qo);
  }), d;
}
function ld(f, m) {
  for (var d = arguments.length, p = new Array(d > 2 ? d - 2 : 0), _ = 2; _ < d; _++)
    p[_ - 2] = arguments[_];
  return (ko[f] || []).forEach((z) => {
    m = z.apply(null, [m, ...p]);
  }), m;
}
function Bl(f) {
  for (var m = arguments.length, d = new Array(m > 1 ? m - 1 : 0), p = 1; p < m; p++)
    d[p - 1] = arguments[p];
  (ko[f] || []).forEach((x) => {
    x.apply(null, d);
  });
}
function Qa() {
  const f = arguments[0], m = Array.prototype.slice.call(arguments, 1);
  return qo[f] ? qo[f].apply(null, m) : void 0;
}
function od(f) {
  f.prefix === "fa" && (f.prefix = "fas");
  let {
    iconName: m
  } = f;
  const d = f.prefix || Xa();
  if (m)
    return m = Dl(d, m) || m, cv(m_.definitions, d, m) || cv(wi.styles, d, m);
}
const m_ = new C1(), D1 = () => {
  ut.autoReplaceSvg = !1, ut.observeMutations = !1, Bl("noAuto");
}, R1 = {
  i2svg: function() {
    let f = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    return Qi ? (Bl("beforeI2svg", f), Qa("pseudoElements2svg", f), Qa("i2svg", f)) : Promise.reject(new Error("Operation requires a DOM of some kind."));
  },
  watch: function() {
    let f = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    const {
      autoReplaceSvgRoot: m
    } = f;
    ut.autoReplaceSvg === !1 && (ut.autoReplaceSvg = !0), ut.observeMutations = !0, p1(() => {
      Z1({
        autoReplaceSvgRoot: m
      }), Bl("watch", f);
    });
  }
}, B1 = {
  icon: (f) => {
    if (f === null)
      return null;
    if (typeof f == "object" && f.prefix && f.iconName)
      return {
        prefix: f.prefix,
        iconName: Dl(f.prefix, f.iconName) || f.iconName
      };
    if (Array.isArray(f) && f.length === 2) {
      const m = f[1].indexOf("fa-") === 0 ? f[1].slice(3) : f[1], d = df(f[0]);
      return {
        prefix: d,
        iconName: Dl(d, m) || m
      };
    }
    if (typeof f == "string" && (f.indexOf("".concat(ut.cssPrefix, "-")) > -1 || f.match(t1))) {
      const m = mf(f.split(" "), {
        skipLookups: !0
      });
      return {
        prefix: m.prefix || Xa(),
        iconName: Dl(m.prefix, m.iconName) || m.iconName
      };
    }
    if (typeof f == "string") {
      const m = Xa();
      return {
        prefix: m,
        iconName: Dl(m, f) || f
      };
    }
  }
}, An = {
  noAuto: D1,
  config: ut,
  dom: R1,
  parse: B1,
  library: m_,
  findIconDefinition: od,
  toHtml: _s
}, Z1 = function() {
  let f = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const {
    autoReplaceSvgRoot: m = se
  } = f;
  (Object.keys(wi.styles).length > 0 || ut.autoFetchSvg) && Qi && ut.autoReplaceSvg && An.dom.i2svg({
    node: m
  });
};
function pf(f, m) {
  return Object.defineProperty(f, "abstract", {
    get: m
  }), Object.defineProperty(f, "html", {
    get: function() {
      return f.abstract.map((d) => _s(d));
    }
  }), Object.defineProperty(f, "node", {
    get: function() {
      if (!Qi) return;
      const d = se.createElement("div");
      return d.innerHTML = f.html, d.children;
    }
  }), f;
}
function U1(f) {
  let {
    children: m,
    main: d,
    mask: p,
    attributes: _,
    styles: x,
    transform: z
  } = f;
  if (wd(z) && d.found && !p.found) {
    const {
      width: Z,
      height: U
    } = d, Y = {
      x: Z / U / 2,
      y: 0.5
    };
    _.style = hf(Q(Q({}, x), {}, {
      "transform-origin": "".concat(Y.x + z.x / 16, "em ").concat(Y.y + z.y / 16, "em")
    }));
  }
  return [{
    tag: "svg",
    attributes: _,
    children: m
  }];
}
function H1(f) {
  let {
    prefix: m,
    iconName: d,
    children: p,
    attributes: _,
    symbol: x
  } = f;
  const z = x === !0 ? "".concat(m, "-").concat(ut.cssPrefix, "-").concat(d) : x;
  return [{
    tag: "svg",
    attributes: {
      style: "display: none;"
    },
    children: [{
      tag: "symbol",
      attributes: Q(Q({}, _), {}, {
        id: z
      }),
      children: p
    }]
  }];
}
function Ad(f) {
  const {
    icons: {
      main: m,
      mask: d
    },
    prefix: p,
    iconName: _,
    transform: x,
    symbol: z,
    title: Z,
    maskId: U,
    titleId: Y,
    extra: k,
    watchable: w = !1
  } = f, {
    width: j,
    height: it
  } = d.found ? d : m, gt = Hy.includes(p), tt = [ut.replacementClass, _ ? "".concat(ut.cssPrefix, "-").concat(_) : ""].filter((xt) => k.classes.indexOf(xt) === -1).filter((xt) => xt !== "" || !!xt).concat(k.classes).join(" ");
  let $ = {
    children: [],
    attributes: Q(Q({}, k.attributes), {}, {
      "data-prefix": p,
      "data-icon": _,
      class: tt,
      role: k.attributes.role || "img",
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 ".concat(j, " ").concat(it)
    })
  };
  const mt = gt && !~k.classes.indexOf("fa-fw") ? {
    width: "".concat(j / it * 16 * 0.0625, "em")
  } : {};
  w && ($.attributes[Rl] = ""), Z && ($.children.push({
    tag: "title",
    attributes: {
      id: $.attributes["aria-labelledby"] || "title-".concat(Y || ms())
    },
    children: [Z]
  }), delete $.attributes.title);
  const yt = Q(Q({}, $), {}, {
    prefix: p,
    iconName: _,
    main: m,
    mask: d,
    maskId: U,
    transform: x,
    symbol: z,
    styles: Q(Q({}, mt), k.styles)
  }), {
    children: ft,
    attributes: W
  } = d.found && m.found ? Qa("generateAbstractMask", yt) || {
    children: [],
    attributes: {}
  } : Qa("generateAbstractIcon", yt) || {
    children: [],
    attributes: {}
  };
  return yt.children = ft, yt.attributes = W, z ? H1(yt) : U1(yt);
}
function pv(f) {
  const {
    content: m,
    width: d,
    height: p,
    transform: _,
    title: x,
    extra: z,
    watchable: Z = !1
  } = f, U = Q(Q(Q({}, z.attributes), x ? {
    title: x
  } : {}), {}, {
    class: z.classes.join(" ")
  });
  Z && (U[Rl] = "");
  const Y = Q({}, z.styles);
  wd(_) && (Y.transform = h1({
    transform: _,
    startCentered: !0,
    width: d,
    height: p
  }), Y["-webkit-transform"] = Y.transform);
  const k = hf(Y);
  k.length > 0 && (U.style = k);
  const w = [];
  return w.push({
    tag: "span",
    attributes: U,
    children: [m]
  }), x && w.push({
    tag: "span",
    attributes: {
      class: "sr-only"
    },
    children: [x]
  }), w;
}
function j1(f) {
  const {
    content: m,
    title: d,
    extra: p
  } = f, _ = Q(Q(Q({}, p.attributes), d ? {
    title: d
  } : {}), {}, {
    class: p.classes.join(" ")
  }), x = hf(p.styles);
  x.length > 0 && (_.style = x);
  const z = [];
  return z.push({
    tag: "span",
    attributes: _,
    children: [m]
  }), d && z.push({
    tag: "span",
    attributes: {
      class: "sr-only"
    },
    children: [d]
  }), z;
}
const {
  styles: Gh
} = wi;
function rd(f) {
  const m = f[0], d = f[1], [p] = f.slice(4);
  let _ = null;
  return Array.isArray(p) ? _ = {
    tag: "g",
    attributes: {
      class: "".concat(ut.cssPrefix, "-").concat(kh.GROUP)
    },
    children: [{
      tag: "path",
      attributes: {
        class: "".concat(ut.cssPrefix, "-").concat(kh.SECONDARY),
        fill: "currentColor",
        d: p[0]
      }
    }, {
      tag: "path",
      attributes: {
        class: "".concat(ut.cssPrefix, "-").concat(kh.PRIMARY),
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
const P1 = {
  found: !1,
  width: 512,
  height: 512
};
function k1(f, m) {
  !Fv && !ut.showMissingIcons && f && console.error('Icon with name "'.concat(f, '" and prefix "').concat(m, '" is missing.'));
}
function sd(f, m) {
  let d = m;
  return m === "fa" && ut.styleDefault !== null && (m = Xa()), new Promise((p, _) => {
    if (d === "fa") {
      const x = h_(f) || {};
      f = x.iconName || f, m = x.prefix || m;
    }
    if (f && m && Gh[m] && Gh[m][f]) {
      const x = Gh[m][f];
      return p(rd(x));
    }
    k1(f, m), p(Q(Q({}, P1), {}, {
      icon: ut.showMissingIcons && f ? Qa("missingIconAbstract") || {} : {}
    }));
  });
}
const gv = () => {
}, ud = ut.measurePerformance && tf && tf.mark && tf.measure ? tf : {
  mark: gv,
  measure: gv
}, fs = 'FA "6.7.2"', q1 = (f) => (ud.mark("".concat(fs, " ").concat(f, " begins")), () => p_(f)), p_ = (f) => {
  ud.mark("".concat(fs, " ").concat(f, " ends")), ud.measure("".concat(fs, " ").concat(f), "".concat(fs, " ").concat(f, " begins"), "".concat(fs, " ").concat(f, " ends"));
};
var Od = {
  begin: q1,
  end: p_
};
const nf = () => {
};
function vv(f) {
  return typeof (f.getAttribute ? f.getAttribute(Rl) : null) == "string";
}
function Y1(f) {
  const m = f.getAttribute ? f.getAttribute(bd) : null, d = f.getAttribute ? f.getAttribute(xd) : null;
  return m && d;
}
function G1(f) {
  return f && f.classList && f.classList.contains && f.classList.contains(ut.replacementClass);
}
function V1() {
  return ut.autoReplaceSvg === !0 ? af.replace : af[ut.autoReplaceSvg] || af.replace;
}
function X1(f) {
  return se.createElementNS("http://www.w3.org/2000/svg", f);
}
function Q1(f) {
  return se.createElement(f);
}
function g_(f) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    ceFn: d = f.tag === "svg" ? X1 : Q1
  } = m;
  if (typeof f == "string")
    return se.createTextNode(f);
  const p = d(f.tag);
  return Object.keys(f.attributes || []).forEach(function(x) {
    p.setAttribute(x, f.attributes[x]);
  }), (f.children || []).forEach(function(x) {
    p.appendChild(g_(x, {
      ceFn: d
    }));
  }), p;
}
function I1(f) {
  let m = " ".concat(f.outerHTML, " ");
  return m = "".concat(m, "Font Awesome fontawesome.com "), m;
}
const af = {
  replace: function(f) {
    const m = f[0];
    if (m.parentNode)
      if (f[1].forEach((d) => {
        m.parentNode.insertBefore(g_(d), m);
      }), m.getAttribute(Rl) === null && ut.keepOriginalSource) {
        let d = se.createComment(I1(m));
        m.parentNode.replaceChild(d, m);
      } else
        m.remove();
  },
  nest: function(f) {
    const m = f[0], d = f[1];
    if (~Td(m).indexOf(ut.replacementClass))
      return af.replace(f);
    const p = new RegExp("".concat(ut.cssPrefix, "-.*"));
    if (delete d[0].attributes.id, d[0].attributes.class) {
      const x = d[0].attributes.class.split(" ").reduce((z, Z) => (Z === ut.replacementClass || Z.match(p) ? z.toSvg.push(Z) : z.toNode.push(Z), z), {
        toNode: [],
        toSvg: []
      });
      d[0].attributes.class = x.toSvg.join(" "), x.toNode.length === 0 ? m.removeAttribute("class") : m.setAttribute("class", x.toNode.join(" "));
    }
    const _ = d.map((x) => _s(x)).join(`
`);
    m.setAttribute(Rl, ""), m.innerHTML = _;
  }
};
function _v(f) {
  f();
}
function v_(f, m) {
  const d = typeof m == "function" ? m : nf;
  if (f.length === 0)
    d();
  else {
    let p = _v;
    ut.mutateApproach === Fy && (p = Va.requestAnimationFrame || _v), p(() => {
      const _ = V1(), x = Od.begin("mutate");
      f.map(_), x(), d();
    });
  }
}
let Md = !1;
function __() {
  Md = !0;
}
function fd() {
  Md = !1;
}
let rf = null;
function yv(f) {
  if (!lv || !ut.observeMutations)
    return;
  const {
    treeCallback: m = nf,
    nodeCallback: d = nf,
    pseudoElementsCallback: p = nf,
    observeMutationsRoot: _ = se
  } = f;
  rf = new lv((x) => {
    if (Md) return;
    const z = Xa();
    Go(x).forEach((Z) => {
      if (Z.type === "childList" && Z.addedNodes.length > 0 && !vv(Z.addedNodes[0]) && (ut.searchPseudoElements && p(Z.target), m(Z.target)), Z.type === "attributes" && Z.target.parentNode && ut.searchPseudoElements && p(Z.target.parentNode), Z.type === "attributes" && vv(Z.target) && ~i1.indexOf(Z.attributeName))
        if (Z.attributeName === "class" && Y1(Z.target)) {
          const {
            prefix: U,
            iconName: Y
          } = mf(Td(Z.target));
          Z.target.setAttribute(bd, U || z), Y && Z.target.setAttribute(xd, Y);
        } else G1(Z.target) && d(Z.target);
    });
  }), Qi && rf.observe(_, {
    childList: !0,
    attributes: !0,
    characterData: !0,
    subtree: !0
  });
}
function K1() {
  rf && rf.disconnect();
}
function J1(f) {
  const m = f.getAttribute("style");
  let d = [];
  return m && (d = m.split(";").reduce((p, _) => {
    const x = _.split(":"), z = x[0], Z = x.slice(1);
    return z && Z.length > 0 && (p[z] = Z.join(":").trim()), p;
  }, {})), d;
}
function F1(f) {
  const m = f.getAttribute("data-prefix"), d = f.getAttribute("data-icon"), p = f.innerText !== void 0 ? f.innerText.trim() : "";
  let _ = mf(Td(f));
  return _.prefix || (_.prefix = Xa()), m && d && (_.prefix = m, _.iconName = d), _.iconName && _.prefix || (_.prefix && p.length > 0 && (_.iconName = S1(_.prefix, f.innerText) || zd(_.prefix, id(f.innerText))), !_.iconName && ut.autoFetchSvg && f.firstChild && f.firstChild.nodeType === Node.TEXT_NODE && (_.iconName = f.firstChild.data)), _;
}
function W1(f) {
  const m = Go(f.attributes).reduce((_, x) => (_.name !== "class" && _.name !== "style" && (_[x.name] = x.value), _), {}), d = f.getAttribute("title"), p = f.getAttribute("data-fa-title-id");
  return ut.autoA11y && (d ? m["aria-labelledby"] = "".concat(ut.replacementClass, "-title-").concat(p || ms()) : (m["aria-hidden"] = "true", m.focusable = "false")), m;
}
function $1() {
  return {
    iconName: null,
    title: null,
    titleId: null,
    prefix: null,
    transform: Ti,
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
function bv(f) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
    styleParser: !0
  };
  const {
    iconName: d,
    prefix: p,
    rest: _
  } = F1(f), x = W1(f), z = ld("parseNodeAttributes", {}, f);
  let Z = m.styleParser ? J1(f) : [];
  return Q({
    iconName: d,
    title: f.getAttribute("title"),
    titleId: f.getAttribute("data-fa-title-id"),
    prefix: p,
    transform: Ti,
    mask: {
      iconName: null,
      prefix: null,
      rest: []
    },
    maskId: null,
    symbol: !1,
    extra: {
      classes: _,
      styles: Z,
      attributes: x
    }
  }, z);
}
const {
  styles: tb
} = wi;
function y_(f) {
  const m = ut.autoReplaceSvg === "nest" ? bv(f, {
    styleParser: !1
  }) : bv(f);
  return ~m.extra.classes.indexOf($v) ? Qa("generateLayersText", f, m) : Qa("generateSvgReplacementMutation", f, m);
}
function eb() {
  return [...By, ...Fh];
}
function xv(f) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
  if (!Qi) return Promise.resolve();
  const d = se.documentElement.classList, p = (k) => d.add("".concat(sv, "-").concat(k)), _ = (k) => d.remove("".concat(sv, "-").concat(k)), x = ut.autoFetchSvg ? eb() : Xv.concat(Object.keys(tb));
  x.includes("fa") || x.push("fa");
  const z = [".".concat($v, ":not([").concat(Rl, "])")].concat(x.map((k) => ".".concat(k, ":not([").concat(Rl, "])"))).join(", ");
  if (z.length === 0)
    return Promise.resolve();
  let Z = [];
  try {
    Z = Go(f.querySelectorAll(z));
  } catch {
  }
  if (Z.length > 0)
    p("pending"), _("complete");
  else
    return Promise.resolve();
  const U = Od.begin("onTree"), Y = Z.reduce((k, w) => {
    try {
      const j = y_(w);
      j && k.push(j);
    } catch (j) {
      Fv || j.name === "MissingIcon" && console.error(j);
    }
    return k;
  }, []);
  return new Promise((k, w) => {
    Promise.all(Y).then((j) => {
      v_(j, () => {
        p("active"), p("complete"), _("pending"), typeof m == "function" && m(), U(), k();
      });
    }).catch((j) => {
      U(), w(j);
    });
  });
}
function nb(f) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
  y_(f).then((d) => {
    d && v_([d], m);
  });
}
function ib(f) {
  return function(m) {
    let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const p = (m || {}).icon ? m : od(m || {});
    let {
      mask: _
    } = d;
    return _ && (_ = (_ || {}).icon ? _ : od(_ || {})), f(p, Q(Q({}, d), {}, {
      mask: _
    }));
  };
}
const ab = function(f) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    transform: d = Ti,
    symbol: p = !1,
    mask: _ = null,
    maskId: x = null,
    title: z = null,
    titleId: Z = null,
    classes: U = [],
    attributes: Y = {},
    styles: k = {}
  } = m;
  if (!f) return;
  const {
    prefix: w,
    iconName: j,
    icon: it
  } = f;
  return pf(Q({
    type: "icon"
  }, f), () => (Bl("beforeDOMElementCreation", {
    iconDefinition: f,
    params: m
  }), ut.autoA11y && (z ? Y["aria-labelledby"] = "".concat(ut.replacementClass, "-title-").concat(Z || ms()) : (Y["aria-hidden"] = "true", Y.focusable = "false")), Ad({
    icons: {
      main: rd(it),
      mask: _ ? rd(_.icon) : {
        found: !1,
        width: null,
        height: null,
        icon: {}
      }
    },
    prefix: w,
    iconName: j,
    transform: Q(Q({}, Ti), d),
    symbol: p,
    title: z,
    maskId: x,
    titleId: Z,
    extra: {
      attributes: Y,
      styles: k,
      classes: U
    }
  })));
};
var lb = {
  mixout() {
    return {
      icon: ib(ab)
    };
  },
  hooks() {
    return {
      mutationObserverCallbacks(f) {
        return f.treeCallback = xv, f.nodeCallback = nb, f;
      }
    };
  },
  provides(f) {
    f.i2svg = function(m) {
      const {
        node: d = se,
        callback: p = () => {
        }
      } = m;
      return xv(d, p);
    }, f.generateSvgReplacementMutation = function(m, d) {
      const {
        iconName: p,
        title: _,
        titleId: x,
        prefix: z,
        transform: Z,
        symbol: U,
        mask: Y,
        maskId: k,
        extra: w
      } = d;
      return new Promise((j, it) => {
        Promise.all([sd(p, z), Y.iconName ? sd(Y.iconName, Y.prefix) : Promise.resolve({
          found: !1,
          width: 512,
          height: 512,
          icon: {}
        })]).then((gt) => {
          let [tt, $] = gt;
          j([m, Ad({
            icons: {
              main: tt,
              mask: $
            },
            prefix: z,
            iconName: p,
            transform: Z,
            symbol: U,
            maskId: k,
            title: _,
            titleId: x,
            extra: w,
            watchable: !0
          })]);
        }).catch(it);
      });
    }, f.generateAbstractIcon = function(m) {
      let {
        children: d,
        attributes: p,
        main: _,
        transform: x,
        styles: z
      } = m;
      const Z = hf(z);
      Z.length > 0 && (p.style = Z);
      let U;
      return wd(x) && (U = Qa("generateAbstractTransformGrouping", {
        main: _,
        transform: x,
        containerWidth: _.width,
        iconWidth: _.width
      })), d.push(U || _.icon), {
        children: d,
        attributes: p
      };
    };
  }
}, ob = {
  mixout() {
    return {
      layer(f) {
        let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          classes: d = []
        } = m;
        return pf({
          type: "layer"
        }, () => {
          Bl("beforeDOMElementCreation", {
            assembler: f,
            params: m
          });
          let p = [];
          return f((_) => {
            Array.isArray(_) ? _.map((x) => {
              p = p.concat(x.abstract);
            }) : p = p.concat(_.abstract);
          }), [{
            tag: "span",
            attributes: {
              class: ["".concat(ut.cssPrefix, "-layers"), ...d].join(" ")
            },
            children: p
          }];
        });
      }
    };
  }
}, rb = {
  mixout() {
    return {
      counter(f) {
        let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          title: d = null,
          classes: p = [],
          attributes: _ = {},
          styles: x = {}
        } = m;
        return pf({
          type: "counter",
          content: f
        }, () => (Bl("beforeDOMElementCreation", {
          content: f,
          params: m
        }), j1({
          content: f.toString(),
          title: d,
          extra: {
            attributes: _,
            styles: x,
            classes: ["".concat(ut.cssPrefix, "-layers-counter"), ...p]
          }
        })));
      }
    };
  }
}, sb = {
  mixout() {
    return {
      text(f) {
        let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          transform: d = Ti,
          title: p = null,
          classes: _ = [],
          attributes: x = {},
          styles: z = {}
        } = m;
        return pf({
          type: "text",
          content: f
        }, () => (Bl("beforeDOMElementCreation", {
          content: f,
          params: m
        }), pv({
          content: f,
          transform: Q(Q({}, Ti), d),
          title: p,
          extra: {
            attributes: x,
            styles: z,
            classes: ["".concat(ut.cssPrefix, "-layers-text"), ..._]
          }
        })));
      }
    };
  },
  provides(f) {
    f.generateLayersText = function(m, d) {
      const {
        title: p,
        transform: _,
        extra: x
      } = d;
      let z = null, Z = null;
      if (Gv) {
        const U = parseInt(getComputedStyle(m).fontSize, 10), Y = m.getBoundingClientRect();
        z = Y.width / U, Z = Y.height / U;
      }
      return ut.autoA11y && !p && (x.attributes["aria-hidden"] = "true"), Promise.resolve([m, pv({
        content: m.innerHTML,
        width: z,
        height: Z,
        transform: _,
        title: p,
        extra: x,
        watchable: !0
      })]);
    };
  }
};
const ub = new RegExp('"', "ug"), Sv = [1105920, 1112319], Tv = Q(Q(Q(Q({}, {
  FontAwesome: {
    normal: "fas",
    400: "fas"
  }
}), Ny), Ky), qy), cd = Object.keys(Tv).reduce((f, m) => (f[m.toLowerCase()] = Tv[m], f), {}), fb = Object.keys(cd).reduce((f, m) => {
  const d = cd[m];
  return f[m] = d[900] || [...Object.entries(d)][0][1], f;
}, {});
function cb(f) {
  const m = f.replace(ub, ""), d = v1(m, 0), p = d >= Sv[0] && d <= Sv[1], _ = m.length === 2 ? m[0] === m[1] : !1;
  return {
    value: id(_ ? m[0] : m),
    isSecondary: p || _
  };
}
function hb(f, m) {
  const d = f.replace(/^['"]|['"]$/g, "").toLowerCase(), p = parseInt(m), _ = isNaN(p) ? "normal" : p;
  return (cd[d] || {})[_] || fb[d];
}
function wv(f, m) {
  const d = "".concat(Jy).concat(m.replace(":", "-"));
  return new Promise((p, _) => {
    if (f.getAttribute(d) !== null)
      return p();
    const z = Go(f.children).filter((j) => j.getAttribute($h) === m)[0], Z = Va.getComputedStyle(f, m), U = Z.getPropertyValue("font-family"), Y = U.match(e1), k = Z.getPropertyValue("font-weight"), w = Z.getPropertyValue("content");
    if (z && !Y)
      return f.removeChild(z), p();
    if (Y && w !== "none" && w !== "") {
      const j = Z.getPropertyValue("content");
      let it = hb(U, k);
      const {
        value: gt,
        isSecondary: tt
      } = cb(j), $ = Y[0].startsWith("FontAwesome");
      let mt = zd(it, gt), yt = mt;
      if ($) {
        const ft = T1(gt);
        ft.iconName && ft.prefix && (mt = ft.iconName, it = ft.prefix);
      }
      if (mt && !tt && (!z || z.getAttribute(bd) !== it || z.getAttribute(xd) !== yt)) {
        f.setAttribute(d, yt), z && f.removeChild(z);
        const ft = $1(), {
          extra: W
        } = ft;
        W.attributes[$h] = m, sd(mt, it).then((xt) => {
          const qt = Ad(Q(Q({}, ft), {}, {
            icons: {
              main: xt,
              mask: d_()
            },
            prefix: it,
            iconName: yt,
            extra: W,
            watchable: !0
          })), st = se.createElementNS("http://www.w3.org/2000/svg", "svg");
          m === "::before" ? f.insertBefore(st, f.firstChild) : f.appendChild(st), st.outerHTML = qt.map((dt) => _s(dt)).join(`
`), f.removeAttribute(d), p();
        }).catch(_);
      } else
        p();
    } else
      p();
  });
}
function db(f) {
  return Promise.all([wv(f, "::before"), wv(f, "::after")]);
}
function mb(f) {
  return f.parentNode !== document.head && !~Wy.indexOf(f.tagName.toUpperCase()) && !f.getAttribute($h) && (!f.parentNode || f.parentNode.tagName !== "svg");
}
function Ev(f) {
  if (Qi)
    return new Promise((m, d) => {
      const p = Go(f.querySelectorAll("*")).filter(mb).map(db), _ = Od.begin("searchPseudoElements");
      __(), Promise.all(p).then(() => {
        _(), fd(), m();
      }).catch(() => {
        _(), fd(), d();
      });
    });
}
var pb = {
  hooks() {
    return {
      mutationObserverCallbacks(f) {
        return f.pseudoElementsCallback = Ev, f;
      }
    };
  },
  provides(f) {
    f.pseudoElements2svg = function(m) {
      const {
        node: d = se
      } = m;
      ut.searchPseudoElements && Ev(d);
    };
  }
};
let zv = !1;
var gb = {
  mixout() {
    return {
      dom: {
        unwatch() {
          __(), zv = !0;
        }
      }
    };
  },
  hooks() {
    return {
      bootstrap() {
        yv(ld("mutationObserverCallbacks", {}));
      },
      noAuto() {
        K1();
      },
      watch(f) {
        const {
          observeMutationsRoot: m
        } = f;
        zv ? fd() : yv(ld("mutationObserverCallbacks", {
          observeMutationsRoot: m
        }));
      }
    };
  }
};
const Av = (f) => {
  let m = {
    size: 16,
    x: 0,
    y: 0,
    flipX: !1,
    flipY: !1,
    rotate: 0
  };
  return f.toLowerCase().split(" ").reduce((d, p) => {
    const _ = p.toLowerCase().split("-"), x = _[0];
    let z = _.slice(1).join("-");
    if (x && z === "h")
      return d.flipX = !0, d;
    if (x && z === "v")
      return d.flipY = !0, d;
    if (z = parseFloat(z), isNaN(z))
      return d;
    switch (x) {
      case "grow":
        d.size = d.size + z;
        break;
      case "shrink":
        d.size = d.size - z;
        break;
      case "left":
        d.x = d.x - z;
        break;
      case "right":
        d.x = d.x + z;
        break;
      case "up":
        d.y = d.y - z;
        break;
      case "down":
        d.y = d.y + z;
        break;
      case "rotate":
        d.rotate = d.rotate + z;
        break;
    }
    return d;
  }, m);
};
var vb = {
  mixout() {
    return {
      parse: {
        transform: (f) => Av(f)
      }
    };
  },
  hooks() {
    return {
      parseNodeAttributes(f, m) {
        const d = m.getAttribute("data-fa-transform");
        return d && (f.transform = Av(d)), f;
      }
    };
  },
  provides(f) {
    f.generateAbstractTransformGrouping = function(m) {
      let {
        main: d,
        transform: p,
        containerWidth: _,
        iconWidth: x
      } = m;
      const z = {
        transform: "translate(".concat(_ / 2, " 256)")
      }, Z = "translate(".concat(p.x * 32, ", ").concat(p.y * 32, ") "), U = "scale(".concat(p.size / 16 * (p.flipX ? -1 : 1), ", ").concat(p.size / 16 * (p.flipY ? -1 : 1), ") "), Y = "rotate(".concat(p.rotate, " 0 0)"), k = {
        transform: "".concat(Z, " ").concat(U, " ").concat(Y)
      }, w = {
        transform: "translate(".concat(x / 2 * -1, " -256)")
      }, j = {
        outer: z,
        inner: k,
        path: w
      };
      return {
        tag: "g",
        attributes: Q({}, j.outer),
        children: [{
          tag: "g",
          attributes: Q({}, j.inner),
          children: [{
            tag: d.icon.tag,
            children: d.icon.children,
            attributes: Q(Q({}, d.icon.attributes), j.path)
          }]
        }]
      };
    };
  }
};
const Vh = {
  x: 0,
  y: 0,
  width: "100%",
  height: "100%"
};
function Ov(f) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  return f.attributes && (f.attributes.fill || m) && (f.attributes.fill = "black"), f;
}
function _b(f) {
  return f.tag === "g" ? f.children : [f];
}
var yb = {
  hooks() {
    return {
      parseNodeAttributes(f, m) {
        const d = m.getAttribute("data-fa-mask"), p = d ? mf(d.split(" ").map((_) => _.trim())) : d_();
        return p.prefix || (p.prefix = Xa()), f.mask = p, f.maskId = m.getAttribute("data-fa-mask-id"), f;
      }
    };
  },
  provides(f) {
    f.generateAbstractMask = function(m) {
      let {
        children: d,
        attributes: p,
        main: _,
        mask: x,
        maskId: z,
        transform: Z
      } = m;
      const {
        width: U,
        icon: Y
      } = _, {
        width: k,
        icon: w
      } = x, j = c1({
        transform: Z,
        containerWidth: k,
        iconWidth: U
      }), it = {
        tag: "rect",
        attributes: Q(Q({}, Vh), {}, {
          fill: "white"
        })
      }, gt = Y.children ? {
        children: Y.children.map(Ov)
      } : {}, tt = {
        tag: "g",
        attributes: Q({}, j.inner),
        children: [Ov(Q({
          tag: Y.tag,
          attributes: Q(Q({}, Y.attributes), j.path)
        }, gt))]
      }, $ = {
        tag: "g",
        attributes: Q({}, j.outer),
        children: [tt]
      }, mt = "mask-".concat(z || ms()), yt = "clip-".concat(z || ms()), ft = {
        tag: "mask",
        attributes: Q(Q({}, Vh), {}, {
          id: mt,
          maskUnits: "userSpaceOnUse",
          maskContentUnits: "userSpaceOnUse"
        }),
        children: [it, $]
      }, W = {
        tag: "defs",
        children: [{
          tag: "clipPath",
          attributes: {
            id: yt
          },
          children: _b(w)
        }, ft]
      };
      return d.push(W, {
        tag: "rect",
        attributes: Q({
          fill: "currentColor",
          "clip-path": "url(#".concat(yt, ")"),
          mask: "url(#".concat(mt, ")")
        }, Vh)
      }), {
        children: d,
        attributes: p
      };
    };
  }
}, bb = {
  provides(f) {
    let m = !1;
    Va.matchMedia && (m = Va.matchMedia("(prefers-reduced-motion: reduce)").matches), f.missingIconAbstract = function() {
      const d = [], p = {
        fill: "currentColor"
      }, _ = {
        attributeType: "XML",
        repeatCount: "indefinite",
        dur: "2s"
      };
      d.push({
        tag: "path",
        attributes: Q(Q({}, p), {}, {
          d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
        })
      });
      const x = Q(Q({}, _), {}, {
        attributeName: "opacity"
      }), z = {
        tag: "circle",
        attributes: Q(Q({}, p), {}, {
          cx: "256",
          cy: "364",
          r: "28"
        }),
        children: []
      };
      return m || z.children.push({
        tag: "animate",
        attributes: Q(Q({}, _), {}, {
          attributeName: "r",
          values: "28;14;28;28;14;28;"
        })
      }, {
        tag: "animate",
        attributes: Q(Q({}, x), {}, {
          values: "1;0;1;1;0;1;"
        })
      }), d.push(z), d.push({
        tag: "path",
        attributes: Q(Q({}, p), {}, {
          opacity: "1",
          d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
        }),
        children: m ? [] : [{
          tag: "animate",
          attributes: Q(Q({}, x), {}, {
            values: "1;0;0;0;0;1;"
          })
        }]
      }), m || d.push({
        tag: "path",
        attributes: Q(Q({}, p), {}, {
          opacity: "0",
          d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
        }),
        children: [{
          tag: "animate",
          attributes: Q(Q({}, x), {}, {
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
}, xb = {
  hooks() {
    return {
      parseNodeAttributes(f, m) {
        const d = m.getAttribute("data-fa-symbol"), p = d === null ? !1 : d === "" ? !0 : d;
        return f.symbol = p, f;
      }
    };
  }
}, Sb = [m1, lb, ob, rb, sb, pb, gb, vb, yb, bb, xb];
N1(Sb, {
  mixoutsTo: An
});
An.noAuto;
const Tb = An.config;
An.library;
const wb = An.dom, hd = An.parse;
An.findIconDefinition;
An.toHtml;
const Eb = An.icon;
An.layer;
An.text;
An.counter;
var Ut = _d();
const b_ = /* @__PURE__ */ vd(Ut);
var Xh = { exports: {} }, Qh, Mv;
function zb() {
  if (Mv) return Qh;
  Mv = 1;
  var f = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Qh = f, Qh;
}
var Ih, Cv;
function Ab() {
  if (Cv) return Ih;
  Cv = 1;
  var f = /* @__PURE__ */ zb();
  function m() {
  }
  function d() {
  }
  return d.resetWarningCache = m, Ih = function() {
    function p(z, Z, U, Y, k, w) {
      if (w !== f) {
        var j = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw j.name = "Invariant Violation", j;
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
  }, Ih;
}
var Lv;
function Ob() {
  return Lv || (Lv = 1, Xh.exports = /* @__PURE__ */ Ab()()), Xh.exports;
}
var Mb = /* @__PURE__ */ Ob();
const Lt = /* @__PURE__ */ vd(Mb);
function dd(f, m) {
  (m == null || m > f.length) && (m = f.length);
  for (var d = 0, p = Array(m); d < m; d++) p[d] = f[d];
  return p;
}
function Cb(f) {
  if (Array.isArray(f)) return f;
}
function Lb(f) {
  if (Array.isArray(f)) return dd(f);
}
function Ga(f, m, d) {
  return (m = jb(m)) in f ? Object.defineProperty(f, m, {
    value: d,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : f[m] = d, f;
}
function Nb(f) {
  if (typeof Symbol < "u" && f[Symbol.iterator] != null || f["@@iterator"] != null) return Array.from(f);
}
function Db(f, m) {
  var d = f == null ? null : typeof Symbol < "u" && f[Symbol.iterator] || f["@@iterator"];
  if (d != null) {
    var p, _, x, z, Z = [], U = !0, Y = !1;
    try {
      if (x = (d = d.call(f)).next, m !== 0) for (; !(U = (p = x.call(d)).done) && (Z.push(p.value), Z.length !== m); U = !0) ;
    } catch (k) {
      Y = !0, _ = k;
    } finally {
      try {
        if (!U && d.return != null && (z = d.return(), Object(z) !== z)) return;
      } finally {
        if (Y) throw _;
      }
    }
    return Z;
  }
}
function Rb() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Bb() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Nv(f, m) {
  var d = Object.keys(f);
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(f);
    m && (p = p.filter(function(_) {
      return Object.getOwnPropertyDescriptor(f, _).enumerable;
    })), d.push.apply(d, p);
  }
  return d;
}
function Si(f) {
  for (var m = 1; m < arguments.length; m++) {
    var d = arguments[m] != null ? arguments[m] : {};
    m % 2 ? Nv(Object(d), !0).forEach(function(p) {
      Ga(f, p, d[p]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(f, Object.getOwnPropertyDescriptors(d)) : Nv(Object(d)).forEach(function(p) {
      Object.defineProperty(f, p, Object.getOwnPropertyDescriptor(d, p));
    });
  }
  return f;
}
function Zb(f, m) {
  if (f == null) return {};
  var d, p, _ = Ub(f, m);
  if (Object.getOwnPropertySymbols) {
    var x = Object.getOwnPropertySymbols(f);
    for (p = 0; p < x.length; p++) d = x[p], m.indexOf(d) === -1 && {}.propertyIsEnumerable.call(f, d) && (_[d] = f[d]);
  }
  return _;
}
function Ub(f, m) {
  if (f == null) return {};
  var d = {};
  for (var p in f) if ({}.hasOwnProperty.call(f, p)) {
    if (m.indexOf(p) !== -1) continue;
    d[p] = f[p];
  }
  return d;
}
function Dv(f, m) {
  return Cb(f) || Db(f, m) || x_(f, m) || Rb();
}
function md(f) {
  return Lb(f) || Nb(f) || x_(f) || Bb();
}
function Hb(f, m) {
  if (typeof f != "object" || !f) return f;
  var d = f[Symbol.toPrimitive];
  if (d !== void 0) {
    var p = d.call(f, m);
    if (typeof p != "object") return p;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (m === "string" ? String : Number)(f);
}
function jb(f) {
  var m = Hb(f, "string");
  return typeof m == "symbol" ? m : m + "";
}
function sf(f) {
  "@babel/helpers - typeof";
  return sf = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(m) {
    return typeof m;
  } : function(m) {
    return m && typeof Symbol == "function" && m.constructor === Symbol && m !== Symbol.prototype ? "symbol" : typeof m;
  }, sf(f);
}
function x_(f, m) {
  if (f) {
    if (typeof f == "string") return dd(f, m);
    var d = {}.toString.call(f).slice(8, -1);
    return d === "Object" && f.constructor && (d = f.constructor.name), d === "Map" || d === "Set" ? Array.from(f) : d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d) ? dd(f, m) : void 0;
  }
}
var Pb = "7.0.0", pd;
try {
  var kb = require("@fortawesome/fontawesome-svg-core/package.json");
  pd = kb.version;
} catch {
  pd = typeof process < "u" && process.env.FA_VERSION || "7.0.0";
}
function qb(f) {
  var m = f.beat, d = f.fade, p = f.beatFade, _ = f.bounce, x = f.shake, z = f.flash, Z = f.spin, U = f.spinPulse, Y = f.spinReverse, k = f.pulse, w = f.fixedWidth, j = f.inverse, it = f.border, gt = f.listItem, tt = f.flip, $ = f.size, mt = f.rotation, yt = f.pull, ft = f.swapOpacity, W = f.rotateBy, xt = f.widthAuto, qt = Yb(pd, Pb), st = Ga(Ga(Ga(Ga(Ga(Ga({
    "fa-beat": m,
    "fa-fade": d,
    "fa-beat-fade": p,
    "fa-bounce": _,
    "fa-shake": x,
    "fa-flash": z,
    "fa-spin": Z,
    "fa-spin-reverse": Y,
    "fa-spin-pulse": U,
    "fa-pulse": k,
    "fa-fw": w,
    "fa-inverse": j,
    "fa-border": it,
    "fa-li": gt,
    "fa-flip": tt === !0,
    "fa-flip-horizontal": tt === "horizontal" || tt === "both",
    "fa-flip-vertical": tt === "vertical" || tt === "both"
  }, "fa-".concat($), typeof $ < "u" && $ !== null), "fa-rotate-".concat(mt), typeof mt < "u" && mt !== null && mt !== 0), "fa-pull-".concat(yt), typeof yt < "u" && yt !== null), "fa-swap-opacity", ft), "fa-rotate-by", qt && W), "fa-width-auto", qt && xt);
  return Object.keys(st).map(function(dt) {
    return st[dt] ? dt : null;
  }).filter(function(dt) {
    return dt;
  });
}
function Yb(f, m) {
  for (var d = f.split("-"), p = Dv(d, 2), _ = p[0], x = p[1], z = m.split("-"), Z = Dv(z, 2), U = Z[0], Y = Z[1], k = _.split("."), w = U.split("."), j = 0; j < Math.max(k.length, w.length); j++) {
    var it = k[j] || "0", gt = w[j] || "0", tt = parseInt(it, 10), $ = parseInt(gt, 10);
    if (tt !== $)
      return tt > $;
  }
  for (var mt = 0; mt < Math.max(k.length, w.length); mt++) {
    var yt = k[mt] || "0", ft = w[mt] || "0";
    if (yt !== ft && yt.length !== ft.length)
      return yt.length < ft.length;
  }
  return !(x && !Y);
}
function Gb(f) {
  return f = f - 0, f === f;
}
function S_(f) {
  return Gb(f) ? f : (f = f.replace(/[\-_\s]+(.)?/g, function(m, d) {
    return d ? d.toUpperCase() : "";
  }), f.substr(0, 1).toLowerCase() + f.substr(1));
}
var Vb = ["style"];
function Xb(f) {
  return f.charAt(0).toUpperCase() + f.slice(1);
}
function Qb(f) {
  return f.split(";").map(function(m) {
    return m.trim();
  }).filter(function(m) {
    return m;
  }).reduce(function(m, d) {
    var p = d.indexOf(":"), _ = S_(d.slice(0, p)), x = d.slice(p + 1).trim();
    return _.startsWith("webkit") ? m[Xb(_)] = x : m[_] = x, m;
  }, {});
}
function T_(f, m) {
  var d = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  if (typeof m == "string")
    return m;
  var p = (m.children || []).map(function(U) {
    return T_(f, U);
  }), _ = Object.keys(m.attributes || {}).reduce(function(U, Y) {
    var k = m.attributes[Y];
    switch (Y) {
      case "class":
        U.attrs.className = k, delete m.attributes.class;
        break;
      case "style":
        U.attrs.style = Qb(k);
        break;
      default:
        Y.indexOf("aria-") === 0 || Y.indexOf("data-") === 0 ? U.attrs[Y.toLowerCase()] = k : U.attrs[S_(Y)] = k;
    }
    return U;
  }, {
    attrs: {}
  }), x = d.style, z = x === void 0 ? {} : x, Z = Zb(d, Vb);
  return _.attrs.style = Si(Si({}, _.attrs.style), z), f.apply(void 0, [m.tag, Si(Si({}, _.attrs), Z)].concat(md(p)));
}
var w_ = !1;
try {
  w_ = !0;
} catch {
}
function Ib() {
  if (!w_ && console && typeof console.error == "function") {
    var f;
    (f = console).error.apply(f, arguments);
  }
}
function Rv(f) {
  if (f && sf(f) === "object" && f.prefix && f.iconName && f.icon)
    return f;
  if (hd.icon)
    return hd.icon(f);
  if (f === null)
    return null;
  if (f && sf(f) === "object" && f.prefix && f.iconName)
    return f;
  if (Array.isArray(f) && f.length === 2)
    return {
      prefix: f[0],
      iconName: f[1]
    };
  if (typeof f == "string")
    return {
      prefix: "fas",
      iconName: f
    };
}
function Kh(f, m) {
  return Array.isArray(m) && m.length > 0 || !Array.isArray(m) && m ? Ga({}, f, m) : {};
}
var Bv = {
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
}, Gi = /* @__PURE__ */ b_.forwardRef(function(f, m) {
  var d = Si(Si({}, Bv), f), p = d.icon, _ = d.mask, x = d.symbol, z = d.className, Z = d.title, U = d.titleId, Y = d.maskId, k = Rv(p), w = Kh("classes", [].concat(md(qb(d)), md((z || "").split(" ")))), j = Kh("transform", typeof d.transform == "string" ? hd.transform(d.transform) : d.transform), it = Kh("mask", Rv(_)), gt = Eb(k, Si(Si(Si(Si({}, w), j), it), {}, {
    symbol: x,
    title: Z,
    titleId: U,
    maskId: Y
  }));
  if (!gt)
    return Ib("Could not find icon", k), null;
  var tt = gt.abstract, $ = {
    ref: m
  };
  return Object.keys(d).forEach(function(mt) {
    Bv.hasOwnProperty(mt) || ($[mt] = d[mt]);
  }), Kb(tt[0], $);
});
Gi.displayName = "FontAwesomeIcon";
Gi.propTypes = {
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
var Kb = T_.bind(null, b_.createElement);
/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */
const Jb = {
  prefix: "fas",
  iconName: "person-walking",
  icon: [320, 512, [128694, "walking"], "f554", "M160 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM126.5 199.3c-1 .4-1.9 .8-2.9 1.2l-8 3.5c-16.4 7.3-29 21.2-34.7 38.2l-2.6 7.8c-5.6 16.8-23.7 25.8-40.5 20.2s-25.8-23.7-20.2-40.5l2.6-7.8c11.4-34.1 36.6-61.9 69.4-76.5l8-3.5c20.8-9.2 43.3-14 66.1-14c44.6 0 84.8 26.8 101.9 67.9L281 232.7l21.4 10.7c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3L247 287.3c-10.3-5.2-18.4-13.8-22.8-24.5l-9.6-23-19.3 65.5 49.5 54c5.4 5.9 9.2 13 11.2 20.8l23 92.1c4.3 17.1-6.1 34.5-23.3 38.8s-34.5-6.1-38.8-23.3l-22-88.1-70.7-77.1c-14.8-16.1-20.3-38.6-14.7-59.7l16.9-63.5zM68.7 398l25-62.4c2.1 3 4.5 5.8 7 8.6l40.7 44.4-14.5 36.2c-2.4 6-6 11.5-10.6 16.1L54.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L68.7 398z"]
}, Fb = {
  prefix: "fas",
  iconName: "map-location-dot",
  icon: [576, 512, ["map-marked-alt"], "f5a0", "M408 120c0 54.6-73.1 151.9-105.2 192c-7.7 9.6-22 9.6-29.6 0C241.1 271.9 168 174.6 168 120C168 53.7 221.7 0 288 0s120 53.7 120 120zm8 80.4c3.5-6.9 6.7-13.8 9.6-20.6c.5-1.2 1-2.5 1.5-3.7l116-46.4C558.9 123.4 576 135 576 152l0 270.8c0 9.8-6 18.6-15.1 22.3L416 503l0-302.6zM137.6 138.3c2.4 14.1 7.2 28.3 12.8 41.5c2.9 6.8 6.1 13.7 9.6 20.6l0 251.4L32.9 502.7C17.1 509 0 497.4 0 480.4L0 209.6c0-9.8 6-18.6 15.1-22.3l122.6-49zM327.8 332c13.9-17.4 35.7-45.7 56.2-77l0 249.3L192 449.4 192 255c20.5 31.3 42.3 59.6 56.2 77c20.5 25.6 59.1 25.6 79.6 0zM288 152a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"]
}, Wb = {
  prefix: "fas",
  iconName: "pause",
  icon: [320, 512, [9208], "f04c", "M48 64C21.5 64 0 85.5 0 112L0 400c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48L48 64zm192 0c-26.5 0-48 21.5-48 48l0 288c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48l-32 0z"]
}, $b = {
  prefix: "fas",
  iconName: "backward-step",
  icon: [320, 512, ["step-backward"], "f048", "M267.5 440.6c9.5 7.9 22.8 9.7 34.1 4.4s18.4-16.6 18.4-29l0-320c0-12.4-7.2-23.7-18.4-29s-24.5-3.6-34.1 4.4l-192 160L64 241 64 96c0-17.7-14.3-32-32-32S0 78.3 0 96L0 416c0 17.7 14.3 32 32 32s32-14.3 32-32l0-145 11.5 9.6 192 160z"]
}, t2 = {
  prefix: "fas",
  iconName: "car",
  icon: [512, 512, [128664, "automobile"], "f1b9", "M135.2 117.4L109.1 192l293.8 0-26.1-74.6C372.3 104.6 360.2 96 346.6 96L165.4 96c-13.6 0-25.7 8.6-30.2 21.4zM39.6 196.8L74.8 96.3C88.3 57.8 124.6 32 165.4 32l181.2 0c40.8 0 77.1 25.8 90.6 64.3l35.2 100.5c23.2 9.6 39.6 32.5 39.6 59.2l0 144 0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L96 400l0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L0 256c0-26.7 16.4-49.6 39.6-59.2zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"]
}, e2 = {
  prefix: "fas",
  iconName: "play",
  icon: [384, 512, [9654], "f04b", "M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"]
}, n2 = {
  prefix: "fas",
  iconName: "chevron-left",
  icon: [320, 512, [9001], "f053", "M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"]
}, i2 = {
  prefix: "fas",
  iconName: "chevron-right",
  icon: [320, 512, [9002], "f054", "M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"]
}, a2 = {
  prefix: "fas",
  iconName: "chart-column",
  icon: [512, 512, [], "e0e3", "M32 32c17.7 0 32 14.3 32 32l0 336c0 8.8 7.2 16 16 16l400 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L80 480c-44.2 0-80-35.8-80-80L0 64C0 46.3 14.3 32 32 32zM160 224c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32zm128-64l0 160c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160c0-17.7 14.3-32 32-32s32 14.3 32 32zm64 32c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96c0-17.7 14.3-32 32-32zM480 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-224c0-17.7 14.3-32 32-32s32 14.3 32 32z"]
};
var cs = { exports: {} };
/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
var l2 = cs.exports, Zv;
function o2() {
  return Zv || (Zv = 1, (function(f, m) {
    (function(d, p) {
      p(m);
    })(l2, (function(d) {
      var p = "1.9.4";
      function _(n) {
        var l, s, u, h;
        for (s = 1, u = arguments.length; s < u; s++) {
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
      function z(n, l) {
        var s = Array.prototype.slice;
        if (n.bind)
          return n.bind.apply(n, s.call(arguments, 1));
        var u = s.call(arguments, 2);
        return function() {
          return n.apply(l, u.length ? u.concat(s.call(arguments)) : arguments);
        };
      }
      var Z = 0;
      function U(n) {
        return "_leaflet_id" in n || (n._leaflet_id = ++Z), n._leaflet_id;
      }
      function Y(n, l, s) {
        var u, h, v, b;
        return b = function() {
          u = !1, h && (v.apply(s, h), h = !1);
        }, v = function() {
          u ? h = arguments : (n.apply(s, arguments), setTimeout(b, l), u = !0);
        }, v;
      }
      function k(n, l, s) {
        var u = l[1], h = l[0], v = u - h;
        return n === u && s ? n : ((n - h) % v + v) % v + h;
      }
      function w() {
        return !1;
      }
      function j(n, l) {
        if (l === !1)
          return n;
        var s = Math.pow(10, l === void 0 ? 6 : l);
        return Math.round(n * s) / s;
      }
      function it(n) {
        return n.trim ? n.trim() : n.replace(/^\s+|\s+$/g, "");
      }
      function gt(n) {
        return it(n).split(/\s+/);
      }
      function tt(n, l) {
        Object.prototype.hasOwnProperty.call(n, "options") || (n.options = n.options ? x(n.options) : {});
        for (var s in l)
          n.options[s] = l[s];
        return n.options;
      }
      function $(n, l, s) {
        var u = [];
        for (var h in n)
          u.push(encodeURIComponent(s ? h.toUpperCase() : h) + "=" + encodeURIComponent(n[h]));
        return (!l || l.indexOf("?") === -1 ? "?" : "&") + u.join("&");
      }
      var mt = /\{ *([\w_ -]+) *\}/g;
      function yt(n, l) {
        return n.replace(mt, function(s, u) {
          var h = l[u];
          if (h === void 0)
            throw new Error("No value provided for variable " + s);
          return typeof h == "function" && (h = h(l)), h;
        });
      }
      var ft = Array.isArray || function(n) {
        return Object.prototype.toString.call(n) === "[object Array]";
      };
      function W(n, l) {
        for (var s = 0; s < n.length; s++)
          if (n[s] === l)
            return s;
        return -1;
      }
      var xt = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
      function qt(n) {
        return window["webkit" + n] || window["moz" + n] || window["ms" + n];
      }
      var st = 0;
      function dt(n) {
        var l = +/* @__PURE__ */ new Date(), s = Math.max(0, 16 - (l - st));
        return st = l + s, window.setTimeout(n, s);
      }
      var ee = window.requestAnimationFrame || qt("RequestAnimationFrame") || dt, oe = window.cancelAnimationFrame || qt("CancelAnimationFrame") || qt("CancelRequestAnimationFrame") || function(n) {
        window.clearTimeout(n);
      };
      function Yt(n, l, s) {
        if (s && ee === dt)
          n.call(l);
        else
          return ee.call(window, z(n, l));
      }
      function Xt(n) {
        n && oe.call(window, n);
      }
      var On = {
        __proto__: null,
        extend: _,
        create: x,
        bind: z,
        get lastId() {
          return Z;
        },
        stamp: U,
        throttle: Y,
        wrapNum: k,
        falseFn: w,
        formatNum: j,
        trim: it,
        splitWords: gt,
        setOptions: tt,
        getParamString: $,
        template: yt,
        isArray: ft,
        indexOf: W,
        emptyImageUrl: xt,
        requestFn: ee,
        cancelFn: oe,
        requestAnimFrame: Yt,
        cancelAnimFrame: Xt
      };
      function _e() {
      }
      _e.extend = function(n) {
        var l = function() {
          tt(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
        }, s = l.__super__ = this.prototype, u = x(s);
        u.constructor = l, l.prototype = u;
        for (var h in this)
          Object.prototype.hasOwnProperty.call(this, h) && h !== "prototype" && h !== "__super__" && (l[h] = this[h]);
        return n.statics && _(l, n.statics), n.includes && (fe(n.includes), _.apply(null, [u].concat(n.includes))), _(u, n), delete u.statics, delete u.includes, u.options && (u.options = s.options ? x(s.options) : {}, _(u.options, n.options)), u._initHooks = [], u.callInitHooks = function() {
          if (!this._initHooksCalled) {
            s.callInitHooks && s.callInitHooks.call(this), this._initHooksCalled = !0;
            for (var v = 0, b = u._initHooks.length; v < b; v++)
              u._initHooks[v].call(this);
          }
        }, l;
      }, _e.include = function(n) {
        var l = this.prototype.options;
        return _(this.prototype, n), n.options && (this.prototype.options = l, this.mergeOptions(n.options)), this;
      }, _e.mergeOptions = function(n) {
        return _(this.prototype.options, n), this;
      }, _e.addInitHook = function(n) {
        var l = Array.prototype.slice.call(arguments, 1), s = typeof n == "function" ? n : function() {
          this[n].apply(this, l);
        };
        return this.prototype._initHooks = this.prototype._initHooks || [], this.prototype._initHooks.push(s), this;
      };
      function fe(n) {
        if (!(typeof L > "u" || !L || !L.Mixin)) {
          n = ft(n) ? n : [n];
          for (var l = 0; l < n.length; l++)
            n[l] === L.Mixin.Events && console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", new Error().stack);
        }
      }
      var K = {
        /* @method on(type: String, fn: Function, context?: Object): this
         * Adds a listener function (`fn`) to a particular event type of the object. You can optionally specify the context of the listener (object the this keyword will point to). You can also pass several space-separated types (e.g. `'click dblclick'`).
         *
         * @alternative
         * @method on(eventMap: Object): this
         * Adds a set of type/listener pairs, e.g. `{click: onClick, mousemove: onMouseMove}`
         */
        on: function(n, l, s) {
          if (typeof n == "object")
            for (var u in n)
              this._on(u, n[u], l);
          else {
            n = gt(n);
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
            for (var u in n)
              this._off(u, n[u], l);
          else {
            n = gt(n);
            for (var h = arguments.length === 1, v = 0, b = n.length; v < b; v++)
              h ? this._off(n[v]) : this._off(n[v], l, s);
          }
          return this;
        },
        // attach listener (without syntactic sugar now)
        _on: function(n, l, s, u) {
          if (typeof l != "function") {
            console.warn("wrong listener type: " + typeof l);
            return;
          }
          if (this._listens(n, l, s) === !1) {
            s === this && (s = void 0);
            var h = { fn: l, ctx: s };
            u && (h.once = !0), this._events = this._events || {}, this._events[n] = this._events[n] || [], this._events[n].push(h);
          }
        },
        _off: function(n, l, s) {
          var u, h, v;
          if (this._events && (u = this._events[n], !!u)) {
            if (arguments.length === 1) {
              if (this._firingCount)
                for (h = 0, v = u.length; h < v; h++)
                  u[h].fn = w;
              delete this._events[n];
              return;
            }
            if (typeof l != "function") {
              console.warn("wrong listener type: " + typeof l);
              return;
            }
            var b = this._listens(n, l, s);
            if (b !== !1) {
              var M = u[b];
              this._firingCount && (M.fn = w, this._events[n] = u = u.slice()), u.splice(b, 1);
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
          var u = _({}, l, {
            type: n,
            target: this,
            sourceTarget: l && l.sourceTarget || this
          });
          if (this._events) {
            var h = this._events[n];
            if (h) {
              this._firingCount = this._firingCount + 1 || 1;
              for (var v = 0, b = h.length; v < b; v++) {
                var M = h[v], B = M.fn;
                M.once && this.off(n, B, M.ctx), B.call(M.ctx || this, u);
              }
              this._firingCount--;
            }
          }
          return s && this._propagateEvent(u), this;
        },
        // @method listens(type: String, propagate?: Boolean): Boolean
        // @method listens(type: String, fn: Function, context?: Object, propagate?: Boolean): Boolean
        // Returns `true` if a particular event type has any listeners attached to it.
        // The verification can optionally be propagated, it will return `true` if parents have the listener attached to it.
        listens: function(n, l, s, u) {
          typeof n != "string" && console.warn('"string" type argument expected');
          var h = l;
          typeof l != "function" && (u = !!l, h = void 0, s = void 0);
          var v = this._events && this._events[n];
          if (v && v.length && this._listens(n, h, s) !== !1)
            return !0;
          if (u) {
            for (var b in this._eventParents)
              if (this._eventParents[b].listens(n, l, s, u))
                return !0;
          }
          return !1;
        },
        // returns the index (number) or false
        _listens: function(n, l, s) {
          if (!this._events)
            return !1;
          var u = this._events[n] || [];
          if (!l)
            return !!u.length;
          s === this && (s = void 0);
          for (var h = 0, v = u.length; h < v; h++)
            if (u[h].fn === l && u[h].ctx === s)
              return h;
          return !1;
        },
        // @method once(…): this
        // Behaves as [`on(…)`](#evented-on), except the listener will only get fired once and then removed.
        once: function(n, l, s) {
          if (typeof n == "object")
            for (var u in n)
              this._on(u, n[u], l, !0);
          else {
            n = gt(n);
            for (var h = 0, v = n.length; h < v; h++)
              this._on(n[h], l, s, !0);
          }
          return this;
        },
        // @method addEventParent(obj: Evented): this
        // Adds an event parent - an `Evented` that will receive propagated events
        addEventParent: function(n) {
          return this._eventParents = this._eventParents || {}, this._eventParents[U(n)] = n, this;
        },
        // @method removeEventParent(obj: Evented): this
        // Removes an event parent, so it will stop receiving propagated events
        removeEventParent: function(n) {
          return this._eventParents && delete this._eventParents[U(n)], this;
        },
        _propagateEvent: function(n) {
          for (var l in this._eventParents)
            this._eventParents[l].fire(n.type, _({
              layer: n.target,
              propagatedFrom: n.target
            }, n), !0);
        }
      };
      K.addEventListener = K.on, K.removeEventListener = K.clearAllEventListeners = K.off, K.addOneTimeEventListener = K.once, K.fireEvent = K.fire, K.hasEventListeners = K.listens;
      var ct = _e.extend(K);
      function D(n, l, s) {
        this.x = s ? Math.round(n) : n, this.y = s ? Math.round(l) : l;
      }
      var et = Math.trunc || function(n) {
        return n > 0 ? Math.floor(n) : Math.ceil(n);
      };
      D.prototype = {
        // @method clone(): Point
        // Returns a copy of the current point.
        clone: function() {
          return new D(this.x, this.y);
        },
        // @method add(otherPoint: Point): Point
        // Returns the result of addition of the current and the given points.
        add: function(n) {
          return this.clone()._add(V(n));
        },
        _add: function(n) {
          return this.x += n.x, this.y += n.y, this;
        },
        // @method subtract(otherPoint: Point): Point
        // Returns the result of subtraction of the given point from the current.
        subtract: function(n) {
          return this.clone()._subtract(V(n));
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
          return new D(this.x * n.x, this.y * n.y);
        },
        // @method unscaleBy(scale: Point): Point
        // Inverse of `scaleBy`. Divide each coordinate of the current point by
        // each coordinate of `scale`.
        unscaleBy: function(n) {
          return new D(this.x / n.x, this.y / n.y);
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
          return this.x = et(this.x), this.y = et(this.y), this;
        },
        // @method distanceTo(otherPoint: Point): Number
        // Returns the cartesian distance between the current and the given points.
        distanceTo: function(n) {
          n = V(n);
          var l = n.x - this.x, s = n.y - this.y;
          return Math.sqrt(l * l + s * s);
        },
        // @method equals(otherPoint: Point): Boolean
        // Returns `true` if the given point has the same coordinates.
        equals: function(n) {
          return n = V(n), n.x === this.x && n.y === this.y;
        },
        // @method contains(otherPoint: Point): Boolean
        // Returns `true` if both coordinates of the given point are less than the corresponding current point coordinates (in absolute values).
        contains: function(n) {
          return n = V(n), Math.abs(n.x) <= Math.abs(this.x) && Math.abs(n.y) <= Math.abs(this.y);
        },
        // @method toString(): String
        // Returns a string representation of the point for debugging purposes.
        toString: function() {
          return "Point(" + j(this.x) + ", " + j(this.y) + ")";
        }
      };
      function V(n, l, s) {
        return n instanceof D ? n : ft(n) ? new D(n[0], n[1]) : n == null ? n : typeof n == "object" && "x" in n && "y" in n ? new D(n.x, n.y) : new D(n, l, s);
      }
      function Mt(n, l) {
        if (n)
          for (var s = l ? [n, l] : n, u = 0, h = s.length; u < h; u++)
            this.extend(s[u]);
      }
      Mt.prototype = {
        // @method extend(point: Point): this
        // Extends the bounds to contain the given point.
        // @alternative
        // @method extend(otherBounds: Bounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var l, s;
          if (!n)
            return this;
          if (n instanceof D || typeof n[0] == "number" || "x" in n)
            l = s = V(n);
          else if (n = ie(n), l = n.min, s = n.max, !l || !s)
            return this;
          return !this.min && !this.max ? (this.min = l.clone(), this.max = s.clone()) : (this.min.x = Math.min(l.x, this.min.x), this.max.x = Math.max(s.x, this.max.x), this.min.y = Math.min(l.y, this.min.y), this.max.y = Math.max(s.y, this.max.y)), this;
        },
        // @method getCenter(round?: Boolean): Point
        // Returns the center point of the bounds.
        getCenter: function(n) {
          return V(
            (this.min.x + this.max.x) / 2,
            (this.min.y + this.max.y) / 2,
            n
          );
        },
        // @method getBottomLeft(): Point
        // Returns the bottom-left point of the bounds.
        getBottomLeft: function() {
          return V(this.min.x, this.max.y);
        },
        // @method getTopRight(): Point
        // Returns the top-right point of the bounds.
        getTopRight: function() {
          return V(this.max.x, this.min.y);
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
          return typeof n[0] == "number" || n instanceof D ? n = V(n) : n = ie(n), n instanceof Mt ? (l = n.min, s = n.max) : l = s = n, l.x >= this.min.x && s.x <= this.max.x && l.y >= this.min.y && s.y <= this.max.y;
        },
        // @method intersects(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds
        // intersect if they have at least one point in common.
        intersects: function(n) {
          n = ie(n);
          var l = this.min, s = this.max, u = n.min, h = n.max, v = h.x >= l.x && u.x <= s.x, b = h.y >= l.y && u.y <= s.y;
          return v && b;
        },
        // @method overlaps(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds
        // overlap if their intersection is an area.
        overlaps: function(n) {
          n = ie(n);
          var l = this.min, s = this.max, u = n.min, h = n.max, v = h.x > l.x && u.x < s.x, b = h.y > l.y && u.y < s.y;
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
          var l = this.min, s = this.max, u = Math.abs(l.x - s.x) * n, h = Math.abs(l.y - s.y) * n;
          return ie(
            V(l.x - u, l.y - h),
            V(s.x + u, s.y + h)
          );
        },
        // @method equals(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle is equivalent to the given bounds.
        equals: function(n) {
          return n ? (n = ie(n), this.min.equals(n.getTopLeft()) && this.max.equals(n.getBottomRight())) : !1;
        }
      };
      function ie(n, l) {
        return !n || n instanceof Mt ? n : new Mt(n, l);
      }
      function re(n, l) {
        if (n)
          for (var s = l ? [n, l] : n, u = 0, h = s.length; u < h; u++)
            this.extend(s[u]);
      }
      re.prototype = {
        // @method extend(latlng: LatLng): this
        // Extend the bounds to contain the given point
        // @alternative
        // @method extend(otherBounds: LatLngBounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var l = this._southWest, s = this._northEast, u, h;
          if (n instanceof H)
            u = n, h = n;
          else if (n instanceof re) {
            if (u = n._southWest, h = n._northEast, !u || !h)
              return this;
          } else
            return n ? this.extend(I(n) || S(n)) : this;
          return !l && !s ? (this._southWest = new H(u.lat, u.lng), this._northEast = new H(h.lat, h.lng)) : (l.lat = Math.min(u.lat, l.lat), l.lng = Math.min(u.lng, l.lng), s.lat = Math.max(h.lat, s.lat), s.lng = Math.max(h.lng, s.lng)), this;
        },
        // @method pad(bufferRatio: Number): LatLngBounds
        // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
        // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
        // Negative values will retract the bounds.
        pad: function(n) {
          var l = this._southWest, s = this._northEast, u = Math.abs(l.lat - s.lat) * n, h = Math.abs(l.lng - s.lng) * n;
          return new re(
            new H(l.lat - u, l.lng - h),
            new H(s.lat + u, s.lng + h)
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
          typeof n[0] == "number" || n instanceof H || "lat" in n ? n = I(n) : n = S(n);
          var l = this._southWest, s = this._northEast, u, h;
          return n instanceof re ? (u = n.getSouthWest(), h = n.getNorthEast()) : u = h = n, u.lat >= l.lat && h.lat <= s.lat && u.lng >= l.lng && h.lng <= s.lng;
        },
        // @method intersects(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds intersect if they have at least one point in common.
        intersects: function(n) {
          n = S(n);
          var l = this._southWest, s = this._northEast, u = n.getSouthWest(), h = n.getNorthEast(), v = h.lat >= l.lat && u.lat <= s.lat, b = h.lng >= l.lng && u.lng <= s.lng;
          return v && b;
        },
        // @method overlaps(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds overlap if their intersection is an area.
        overlaps: function(n) {
          n = S(n);
          var l = this._southWest, s = this._northEast, u = n.getSouthWest(), h = n.getNorthEast(), v = h.lat > l.lat && u.lat < s.lat, b = h.lng > l.lng && u.lng < s.lng;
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
          n = I(n);
          var s = Math.max(
            Math.abs(this.lat - n.lat),
            Math.abs(this.lng - n.lng)
          );
          return s <= (l === void 0 ? 1e-9 : l);
        },
        // @method toString(): String
        // Returns a string representation of the point (for debugging purposes).
        toString: function(n) {
          return "LatLng(" + j(this.lat, n) + ", " + j(this.lng, n) + ")";
        },
        // @method distanceTo(otherLatLng: LatLng): Number
        // Returns the distance (in meters) to the given `LatLng` calculated using the [Spherical Law of Cosines](https://en.wikipedia.org/wiki/Spherical_law_of_cosines).
        distanceTo: function(n) {
          return Et.distance(this, I(n));
        },
        // @method wrap(): LatLng
        // Returns a new `LatLng` object with the longitude wrapped so it's always between -180 and +180 degrees.
        wrap: function() {
          return Et.wrapLatLng(this);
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
          return new H(this.lat, this.lng, this.alt);
        }
      };
      function I(n, l, s) {
        return n instanceof H ? n : ft(n) && typeof n[0] != "object" ? n.length === 3 ? new H(n[0], n[1], n[2]) : n.length === 2 ? new H(n[0], n[1]) : null : n == null ? n : typeof n == "object" && "lat" in n ? new H(n.lat, "lng" in n ? n.lng : n.lon, n.alt) : l === void 0 ? null : new H(n, l, s);
      }
      var at = {
        // @method latLngToPoint(latlng: LatLng, zoom: Number): Point
        // Projects geographical coordinates into pixel coordinates for a given zoom.
        latLngToPoint: function(n, l) {
          var s = this.projection.project(n), u = this.scale(l);
          return this.transformation._transform(s, u);
        },
        // @method pointToLatLng(point: Point, zoom: Number): LatLng
        // The inverse of `latLngToPoint`. Projects pixel coordinates on a given
        // zoom into geographical coordinates.
        pointToLatLng: function(n, l) {
          var s = this.scale(l), u = this.transformation.untransform(n, s);
          return this.projection.unproject(u);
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
          var l = this.projection.bounds, s = this.scale(n), u = this.transformation.transform(l.min, s), h = this.transformation.transform(l.max, s);
          return new Mt(u, h);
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
          var l = this.wrapLng ? k(n.lng, this.wrapLng, !0) : n.lng, s = this.wrapLat ? k(n.lat, this.wrapLat, !0) : n.lat, u = n.alt;
          return new H(s, l, u);
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring
        // that its center is within the CRS's bounds.
        // Only accepts actual `L.LatLngBounds` instances, not arrays.
        wrapLatLngBounds: function(n) {
          var l = n.getCenter(), s = this.wrapLatLng(l), u = l.lat - s.lat, h = l.lng - s.lng;
          if (u === 0 && h === 0)
            return n;
          var v = n.getSouthWest(), b = n.getNorthEast(), M = new H(v.lat - u, v.lng - h), B = new H(b.lat - u, b.lng - h);
          return new re(M, B);
        }
      }, Et = _({}, at, {
        wrapLng: [-180, 180],
        // Mean Earth Radius, as recommended for use by
        // the International Union of Geodesy and Geophysics,
        // see https://rosettacode.org/wiki/Haversine_formula
        R: 6371e3,
        // distance between two geographical points using spherical law of cosines approximation
        distance: function(n, l) {
          var s = Math.PI / 180, u = n.lat * s, h = l.lat * s, v = Math.sin((l.lat - n.lat) * s / 2), b = Math.sin((l.lng - n.lng) * s / 2), M = v * v + Math.cos(u) * Math.cos(h) * b * b, B = 2 * Math.atan2(Math.sqrt(M), Math.sqrt(1 - M));
          return this.R * B;
        }
      }), Ht = 6378137, jt = {
        R: Ht,
        MAX_LATITUDE: 85.0511287798,
        project: function(n) {
          var l = Math.PI / 180, s = this.MAX_LATITUDE, u = Math.max(Math.min(s, n.lat), -s), h = Math.sin(u * l);
          return new D(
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
          var n = Ht * Math.PI;
          return new Mt([-n, -n], [n, n]);
        })()
      };
      function ot(n, l, s, u) {
        if (ft(n)) {
          this._a = n[0], this._b = n[1], this._c = n[2], this._d = n[3];
          return;
        }
        this._a = n, this._b = l, this._c = s, this._d = u;
      }
      ot.prototype = {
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
          return l = l || 1, new D(
            (n.x / l - this._b) / this._a,
            (n.y / l - this._d) / this._c
          );
        }
      };
      function _t(n, l, s, u) {
        return new ot(n, l, s, u);
      }
      var _n = _({}, Et, {
        code: "EPSG:3857",
        projection: jt,
        transformation: (function() {
          var n = 0.5 / (Math.PI * jt.R);
          return _t(n, 0.5, -n, 0.5);
        })()
      }), Vo = _({}, _n, {
        code: "EPSG:900913"
      });
      function Ei(n) {
        return document.createElementNS("http://www.w3.org/2000/svg", n);
      }
      function yn(n, l) {
        var s = "", u, h, v, b, M, B;
        for (u = 0, v = n.length; u < v; u++) {
          for (M = n[u], h = 0, b = M.length; h < b; h++)
            B = M[h], s += (h ? "L" : "M") + B.x + " " + B.y;
          s += l ? rt.svg ? "z" : "x" : "";
        }
        return s || "M0 0";
      }
      var ye = document.documentElement.style, Gt = "ActiveXObject" in window, Mn = Gt && !document.addEventListener, Ii = "msLaunchUri" in navigator && !("documentMode" in document), Cn = Ln("webkit"), Ia = Ln("android"), Ka = Ln("android 2") || Ln("android 3"), Ki = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), Xo = Ia && Ln("Google") && Ki < 537 && !("AudioNode" in window), Ji = !!window.opera, Zl = !Ii && Ln("chrome"), Qo = Ln("gecko") && !Cn && !Ji && !Gt, ii = !Zl && Ln("safari"), Ul = Ln("phantom"), Hl = "OTransition" in ye, gf = navigator.platform.indexOf("Win") === 0, Io = Gt && "transition" in ye, Ja = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !Ka, jl = "MozPerspective" in ye, Ko = !window.L_DISABLE_3D && (Io || Ja || jl) && !Hl && !Ul, Fa = typeof orientation < "u" || Ln("mobile"), vf = Fa && Cn, Je = Fa && Ja, ys = !window.PointerEvent && window.MSPointerEvent, Jo = !!(window.PointerEvent || ys), Fo = "ontouchstart" in window || !!window.TouchEvent, Pl = !window.L_NO_TOUCH && (Fo || Jo), _f = Fa && Ji, bs = Fa && Qo, yf = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1, bf = (function() {
        var n = !1;
        try {
          var l = Object.defineProperty({}, "passive", {
            get: function() {
              n = !0;
            }
          });
          window.addEventListener("testPassiveEventSupport", w, l), window.removeEventListener("testPassiveEventSupport", w, l);
        } catch {
        }
        return n;
      })(), Wa = (function() {
        return !!document.createElement("canvas").getContext;
      })(), Ze = !!(document.createElementNS && Ei("svg").createSVGRect), ai = !!Ze && (function() {
        var n = document.createElement("div");
        return n.innerHTML = "<svg/>", (n.firstChild && n.firstChild.namespaceURI) === "http://www.w3.org/2000/svg";
      })(), Fe = !Ze && (function() {
        try {
          var n = document.createElement("div");
          n.innerHTML = '<v:shape adj="1"/>';
          var l = n.firstChild;
          return l.style.behavior = "url(#default#VML)", l && typeof l.adj == "object";
        } catch {
          return !1;
        }
      })(), xf = navigator.platform.indexOf("Mac") === 0, Sf = navigator.platform.indexOf("Linux") === 0;
      function Ln(n) {
        return navigator.userAgent.toLowerCase().indexOf(n) >= 0;
      }
      var rt = {
        ie: Gt,
        ielt9: Mn,
        edge: Ii,
        webkit: Cn,
        android: Ia,
        android23: Ka,
        androidStock: Xo,
        opera: Ji,
        chrome: Zl,
        gecko: Qo,
        safari: ii,
        phantom: Ul,
        opera12: Hl,
        win: gf,
        ie3d: Io,
        webkit3d: Ja,
        gecko3d: jl,
        any3d: Ko,
        mobile: Fa,
        mobileWebkit: vf,
        mobileWebkit3d: Je,
        msPointer: ys,
        pointer: Jo,
        touch: Pl,
        touchNative: Fo,
        mobileOpera: _f,
        mobileGecko: bs,
        retina: yf,
        passiveEvents: bf,
        canvas: Wa,
        svg: Ze,
        vml: Fe,
        inlineSvg: ai,
        mac: xf,
        linux: Sf
      }, $a = rt.msPointer ? "MSPointerDown" : "pointerdown", tl = rt.msPointer ? "MSPointerMove" : "pointermove", li = rt.msPointer ? "MSPointerUp" : "pointerup", el = rt.msPointer ? "MSPointerCancel" : "pointercancel", zi = {
        touchstart: $a,
        touchmove: tl,
        touchend: li,
        touchcancel: el
      }, Wo = {
        touchstart: nr,
        touchmove: Wi,
        touchend: Wi,
        touchcancel: Wi
      }, Fi = {}, $o = !1;
      function tr(n, l, s) {
        return l === "touchstart" && Ss(), Wo[l] ? (s = Wo[l].bind(this, s), n.addEventListener(zi[l], s, !1), s) : (console.warn("wrong event specified:", l), w);
      }
      function nl(n, l, s) {
        if (!zi[l]) {
          console.warn("wrong event specified:", l);
          return;
        }
        n.removeEventListener(zi[l], s, !1);
      }
      function Tf(n) {
        Fi[n.pointerId] = n;
      }
      function xs(n) {
        Fi[n.pointerId] && (Fi[n.pointerId] = n);
      }
      function er(n) {
        delete Fi[n.pointerId];
      }
      function Ss() {
        $o || (document.addEventListener($a, Tf, !0), document.addEventListener(tl, xs, !0), document.addEventListener(li, er, !0), document.addEventListener(el, er, !0), $o = !0);
      }
      function Wi(n, l) {
        if (l.pointerType !== (l.MSPOINTER_TYPE_MOUSE || "mouse")) {
          l.touches = [];
          for (var s in Fi)
            l.touches.push(Fi[s]);
          l.changedTouches = [l], n(l);
        }
      }
      function nr(n, l) {
        l.MSPOINTER_TYPE_TOUCH && l.pointerType === l.MSPOINTER_TYPE_TOUCH && Se(l), Wi(n, l);
      }
      function Ts(n) {
        var l = {}, s, u;
        for (u in n)
          s = n[u], l[u] = s && s.bind ? s.bind(n) : s;
        return n = l, l.type = "dblclick", l.detail = 2, l.isTrusted = !1, l._simulated = !0, l;
      }
      var ws = 200;
      function Vn(n, l) {
        n.addEventListener("dblclick", l);
        var s = 0, u;
        function h(v) {
          if (v.detail !== 1) {
            u = v.detail;
            return;
          }
          if (!(v.pointerType === "mouse" || v.sourceCapabilities && !v.sourceCapabilities.firesTouchEvents)) {
            var b = As(v);
            if (!(b.some(function(B) {
              return B instanceof HTMLLabelElement && B.attributes.for;
            }) && !b.some(function(B) {
              return B instanceof HTMLInputElement || B instanceof HTMLSelectElement;
            }))) {
              var M = Date.now();
              M - s <= ws ? (u++, u === 2 && l(Ts(v))) : u = 1, s = M;
            }
          }
        }
        return n.addEventListener("click", h), {
          dblclick: l,
          simDblclick: h
        };
      }
      function Ae(n, l) {
        n.removeEventListener("dblclick", l.dblclick), n.removeEventListener("click", l.simDblclick);
      }
      var Ce = Dn(
        ["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]
      ), Nn = Dn(
        ["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]
      ), ir = Nn === "webkitTransition" || Nn === "OTransition" ? Nn + "End" : "transitionend";
      function Es(n) {
        return typeof n == "string" ? document.getElementById(n) : n;
      }
      function il(n, l) {
        var s = n.style[l] || n.currentStyle && n.currentStyle[l];
        if ((!s || s === "auto") && document.defaultView) {
          var u = document.defaultView.getComputedStyle(n, null);
          s = u ? u[l] : null;
        }
        return s === "auto" ? null : s;
      }
      function Pt(n, l, s) {
        var u = document.createElement(n);
        return u.className = l || "", s && s.appendChild(u), u;
      }
      function It(n) {
        var l = n.parentNode;
        l && l.removeChild(n);
      }
      function Ai(n) {
        for (; n.firstChild; )
          n.removeChild(n.firstChild);
      }
      function Xn(n) {
        var l = n.parentNode;
        l && l.lastChild !== n && l.appendChild(n);
      }
      function on(n) {
        var l = n.parentNode;
        l && l.firstChild !== n && l.insertBefore(n, l.firstChild);
      }
      function oi(n, l) {
        if (n.classList !== void 0)
          return n.classList.contains(l);
        var s = al(n);
        return s.length > 0 && new RegExp("(^|\\s)" + l + "(\\s|$)").test(s);
      }
      function St(n, l) {
        if (n.classList !== void 0)
          for (var s = gt(l), u = 0, h = s.length; u < h; u++)
            n.classList.add(s[u]);
        else if (!oi(n, l)) {
          var v = al(n);
          me(n, (v ? v + " " : "") + l);
        }
      }
      function $t(n, l) {
        n.classList !== void 0 ? n.classList.remove(l) : me(n, it((" " + al(n) + " ").replace(" " + l + " ", " ")));
      }
      function me(n, l) {
        n.className.baseVal === void 0 ? n.className = l : n.className.baseVal = l;
      }
      function al(n) {
        return n.correspondingElement && (n = n.correspondingElement), n.className.baseVal === void 0 ? n.className : n.className.baseVal;
      }
      function We(n, l) {
        "opacity" in n.style ? n.style.opacity = l : "filter" in n.style && zs(n, l);
      }
      function zs(n, l) {
        var s = !1, u = "DXImageTransform.Microsoft.Alpha";
        try {
          s = n.filters.item(u);
        } catch {
          if (l === 1)
            return;
        }
        l = Math.round(l * 100), s ? (s.Enabled = l !== 100, s.Opacity = l) : n.style.filter += " progid:" + u + "(opacity=" + l + ")";
      }
      function Dn(n) {
        for (var l = document.documentElement.style, s = 0; s < n.length; s++)
          if (n[s] in l)
            return n[s];
        return !1;
      }
      function rn(n, l, s) {
        var u = l || new D(0, 0);
        n.style[Ce] = (rt.ie3d ? "translate(" + u.x + "px," + u.y + "px)" : "translate3d(" + u.x + "px," + u.y + "px,0)") + (s ? " scale(" + s + ")" : "");
      }
      function pe(n, l) {
        n._leaflet_pos = l, rt.any3d ? rn(n, l) : (n.style.left = l.x + "px", n.style.top = l.y + "px");
      }
      function ri(n) {
        return n._leaflet_pos || new D(0, 0);
      }
      var $i, ll, Rt;
      if ("onselectstart" in document)
        $i = function() {
          pt(window, "selectstart", Se);
        }, ll = function() {
          Kt(window, "selectstart", Se);
        };
      else {
        var ta = Dn(
          ["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]
        );
        $i = function() {
          if (ta) {
            var n = document.documentElement.style;
            Rt = n[ta], n[ta] = "none";
          }
        }, ll = function() {
          ta && (document.documentElement.style[ta] = Rt, Rt = void 0);
        };
      }
      function ea() {
        pt(window, "dragstart", Se);
      }
      function na() {
        Kt(window, "dragstart", Se);
      }
      var sn, Ue;
      function kl(n) {
        for (; n.tabIndex === -1; )
          n = n.parentNode;
        n.style && (ql(), sn = n, Ue = n.style.outlineStyle, n.style.outlineStyle = "none", pt(window, "keydown", ql));
      }
      function ql() {
        sn && (sn.style.outlineStyle = Ue, sn = void 0, Ue = void 0, Kt(window, "keydown", ql));
      }
      function Yl(n) {
        do
          n = n.parentNode;
        while ((!n.offsetWidth || !n.offsetHeight) && n !== document.body);
        return n;
      }
      function Gl(n) {
        var l = n.getBoundingClientRect();
        return {
          x: l.width / n.offsetWidth || 1,
          y: l.height / n.offsetHeight || 1,
          boundingClientRect: l
        };
      }
      var wf = {
        __proto__: null,
        TRANSFORM: Ce,
        TRANSITION: Nn,
        TRANSITION_END: ir,
        get: Es,
        getStyle: il,
        create: Pt,
        remove: It,
        empty: Ai,
        toFront: Xn,
        toBack: on,
        hasClass: oi,
        addClass: St,
        removeClass: $t,
        setClass: me,
        getClass: al,
        setOpacity: We,
        testProp: Dn,
        setTransform: rn,
        setPosition: pe,
        getPosition: ri,
        get disableTextSelection() {
          return $i;
        },
        get enableTextSelection() {
          return ll;
        },
        disableImageDrag: ea,
        enableImageDrag: na,
        preventOutline: kl,
        restoreOutline: ql,
        getSizedParentNode: Yl,
        getScale: Gl
      };
      function pt(n, l, s, u) {
        if (l && typeof l == "object")
          for (var h in l)
            Xl(n, h, l[h], s);
        else {
          l = gt(l);
          for (var v = 0, b = l.length; v < b; v++)
            Xl(n, l[v], s, u);
        }
        return this;
      }
      var un = "_leaflet_events";
      function Kt(n, l, s, u) {
        if (arguments.length === 1)
          Vl(n), delete n[un];
        else if (l && typeof l == "object")
          for (var h in l)
            Ql(n, h, l[h], s);
        else if (l = gt(l), arguments.length === 2)
          Vl(n, function(M) {
            return W(l, M) !== -1;
          });
        else
          for (var v = 0, b = l.length; v < b; v++)
            Ql(n, l[v], s, u);
        return this;
      }
      function Vl(n, l) {
        for (var s in n[un]) {
          var u = s.split(/\d/)[0];
          (!l || l(u)) && Ql(n, u, null, null, s);
        }
      }
      var si = {
        mouseenter: "mouseover",
        mouseleave: "mouseout",
        wheel: !("onwheel" in window) && "mousewheel"
      };
      function Xl(n, l, s, u) {
        var h = l + U(s) + (u ? "_" + U(u) : "");
        if (n[un] && n[un][h])
          return this;
        var v = function(M) {
          return s.call(u || n, M || window.event);
        }, b = v;
        !rt.touchNative && rt.pointer && l.indexOf("touch") === 0 ? v = tr(n, l, v) : rt.touch && l === "dblclick" ? v = Vn(n, v) : "addEventListener" in n ? l === "touchstart" || l === "touchmove" || l === "wheel" || l === "mousewheel" ? n.addEventListener(si[l] || l, v, rt.passiveEvents ? { passive: !1 } : !1) : l === "mouseenter" || l === "mouseleave" ? (v = function(M) {
          M = M || window.event, ol(n, M) && b(M);
        }, n.addEventListener(si[l], v, !1)) : n.addEventListener(l, b, !1) : n.attachEvent("on" + l, v), n[un] = n[un] || {}, n[un][h] = v;
      }
      function Ql(n, l, s, u, h) {
        h = h || l + U(s) + (u ? "_" + U(u) : "");
        var v = n[un] && n[un][h];
        if (!v)
          return this;
        !rt.touchNative && rt.pointer && l.indexOf("touch") === 0 ? nl(n, l, v) : rt.touch && l === "dblclick" ? Ae(n, v) : "removeEventListener" in n ? n.removeEventListener(si[l] || l, v, !1) : n.detachEvent("on" + l, v), n[un][h] = null;
      }
      function fn(n) {
        return n.stopPropagation ? n.stopPropagation() : n.originalEvent ? n.originalEvent._stopped = !0 : n.cancelBubble = !0, this;
      }
      function ar(n) {
        return Xl(n, "wheel", fn), this;
      }
      function ia(n) {
        return pt(n, "mousedown touchstart dblclick contextmenu", fn), n._leaflet_disable_click = !0, this;
      }
      function Se(n) {
        return n.preventDefault ? n.preventDefault() : n.returnValue = !1, this;
      }
      function Qn(n) {
        return Se(n), fn(n), this;
      }
      function As(n) {
        if (n.composedPath)
          return n.composedPath();
        for (var l = [], s = n.target; s; )
          l.push(s), s = s.parentNode;
        return l;
      }
      function Os(n, l) {
        if (!l)
          return new D(n.clientX, n.clientY);
        var s = Gl(l), u = s.boundingClientRect;
        return new D(
          // offset.left/top values are in page scale (like clientX/Y),
          // whereas clientLeft/Top (border width) values are the original values (before CSS scale applies).
          (n.clientX - u.left) / s.x - l.clientLeft,
          (n.clientY - u.top) / s.y - l.clientTop
        );
      }
      var Il = rt.linux && rt.chrome ? window.devicePixelRatio : rt.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
      function bn(n) {
        return rt.edge ? n.wheelDeltaY / 2 : (
          // Don't trust window-geometry-based delta
          n.deltaY && n.deltaMode === 0 ? -n.deltaY / Il : (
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
      function ol(n, l) {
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
      var lr = {
        __proto__: null,
        on: pt,
        off: Kt,
        stopPropagation: fn,
        disableScrollPropagation: ar,
        disableClickPropagation: ia,
        preventDefault: Se,
        stop: Qn,
        getPropagationPath: As,
        getMousePosition: Os,
        getWheelDelta: bn,
        isExternalTarget: ol,
        addListener: pt,
        removeListener: Kt
      }, Oi = ct.extend({
        // @method run(el: HTMLElement, newPos: Point, duration?: Number, easeLinearity?: Number)
        // Run an animation of a given element to a new position, optionally setting
        // duration in seconds (`0.25` by default) and easing linearity factor (3rd
        // argument of the [cubic bezier curve](https://cubic-bezier.com/#0,0,.5,1),
        // `0.5` by default).
        run: function(n, l, s, u) {
          this.stop(), this._el = n, this._inProgress = !0, this._duration = s || 0.25, this._easeOutPower = 1 / Math.max(u || 0.5, 0.2), this._startPos = ri(n), this._offset = l.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
        },
        // @method stop()
        // Stops the animation (if currently running).
        stop: function() {
          this._inProgress && (this._step(!0), this._complete());
        },
        _animate: function() {
          this._animId = Yt(this._animate, this), this._step();
        },
        _step: function(n) {
          var l = +/* @__PURE__ */ new Date() - this._startTime, s = this._duration * 1e3;
          l < s ? this._runFrame(this._easeOut(l / s), n) : (this._runFrame(1), this._complete());
        },
        _runFrame: function(n, l) {
          var s = this._startPos.add(this._offset.multiplyBy(n));
          l && s._round(), pe(this._el, s), this.fire("step");
        },
        _complete: function() {
          Xt(this._animId), this._inProgress = !1, this.fire("end");
        },
        _easeOut: function(n) {
          return 1 - Math.pow(1 - n, this._easeOutPower);
        }
      }), Ot = ct.extend({
        options: {
          // @section Map State Options
          // @option crs: CRS = L.CRS.EPSG3857
          // The [Coordinate Reference System](#crs) to use. Don't change this if you're not
          // sure what it means.
          crs: _n,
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
          l = tt(this, l), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(n), this._initLayout(), this._onResize = z(this._onResize, this), this._initEvents(), l.maxBounds && this.setMaxBounds(l.maxBounds), l.zoom !== void 0 && (this._zoom = this._limitZoom(l.zoom)), l.center && l.zoom !== void 0 && this.setView(I(l.center), l.zoom, { reset: !0 }), this.callInitHooks(), this._zoomAnimated = Nn && rt.any3d && !rt.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), pt(this._proxy, ir, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
        },
        // @section Methods for modifying map state
        // @method setView(center: LatLng, zoom: Number, options?: Zoom/pan options): this
        // Sets the view of the map (geographical center and zoom) with the given
        // animation options.
        setView: function(n, l, s) {
          if (l = l === void 0 ? this._zoom : this._limitZoom(l), n = this._limitCenter(I(n), l, this.options.maxBounds), s = s || {}, this._stop(), this._loaded && !s.reset && s !== !0) {
            s.animate !== void 0 && (s.zoom = _({ animate: s.animate }, s.zoom), s.pan = _({ animate: s.animate, duration: s.duration }, s.pan));
            var u = this._zoom !== l ? this._tryAnimatedZoom && this._tryAnimatedZoom(n, l, s.zoom) : this._tryAnimatedPan(n, s.pan);
            if (u)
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
          return n = n || (rt.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom + n, l);
        },
        // @method zoomOut(delta?: Number, options?: Zoom options): this
        // Decreases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
        zoomOut: function(n, l) {
          return n = n || (rt.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom - n, l);
        },
        // @method setZoomAround(latlng: LatLng, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified geographical point on the map
        // stationary (e.g. used internally for scroll zoom and double-click zoom).
        // @alternative
        // @method setZoomAround(offset: Point, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified pixel on the map (relative to the top-left corner) stationary.
        setZoomAround: function(n, l, s) {
          var u = this.getZoomScale(l), h = this.getSize().divideBy(2), v = n instanceof D ? n : this.latLngToContainerPoint(n), b = v.subtract(h).multiplyBy(1 - 1 / u), M = this.containerPointToLatLng(h.add(b));
          return this.setView(M, l, { zoom: s });
        },
        _getBoundsCenterZoom: function(n, l) {
          l = l || {}, n = n.getBounds ? n.getBounds() : S(n);
          var s = V(l.paddingTopLeft || l.padding || [0, 0]), u = V(l.paddingBottomRight || l.padding || [0, 0]), h = this.getBoundsZoom(n, !1, s.add(u));
          if (h = typeof l.maxZoom == "number" ? Math.min(l.maxZoom, h) : h, h === 1 / 0)
            return {
              center: n.getCenter(),
              zoom: h
            };
          var v = u.subtract(s).divideBy(2), b = this.project(n.getSouthWest(), h), M = this.project(n.getNorthEast(), h), B = this.unproject(b.add(M).divideBy(2).add(v), h);
          return {
            center: B,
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
          if (n = V(n).round(), l = l || {}, !n.x && !n.y)
            return this.fire("moveend");
          if (l.animate !== !0 && !this.getSize().contains(n))
            return this._resetView(this.unproject(this.project(this.getCenter()).add(n)), this.getZoom()), this;
          if (this._panAnim || (this._panAnim = new Oi(), this._panAnim.on({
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
          if (s = s || {}, s.animate === !1 || !rt.any3d)
            return this.setView(n, l, s);
          this._stop();
          var u = this.project(this.getCenter()), h = this.project(n), v = this.getSize(), b = this._zoom;
          n = I(n), l = l === void 0 ? b : l;
          var M = Math.max(v.x, v.y), B = M * this.getZoomScale(b, l), G = h.distanceTo(u) || 1, F = 1.42, vt = F * F;
          function Tt(he) {
            var ga = he ? -1 : 1, Qs = he ? B : M, dn = B * B - M * M + ga * vt * vt * G * G, va = 2 * Qs * vt * G, ci = dn / va, pl = Math.sqrt(ci * ci + 1) - ci, gl = pl < 1e-9 ? -18 : Math.log(pl);
            return gl;
          }
          function Ne(he) {
            return (Math.exp(he) - Math.exp(-he)) / 2;
          }
          function ce(he) {
            return (Math.exp(he) + Math.exp(-he)) / 2;
          }
          function Oe(he) {
            return Ne(he) / ce(he);
          }
          var Qe = Tt(0);
          function be(he) {
            return M * (ce(Qe) / ce(Qe + F * he));
          }
          function Mr(he) {
            return M * (ce(Qe) * Oe(Qe + F * he) - Ne(Qe)) / vt;
          }
          function Fn(he) {
            return 1 - Math.pow(1 - he, 1.5);
          }
          var Xs = Date.now(), ml = (Tt(1) - Qe) / F, Ri = s.duration ? 1e3 * s.duration : 1e3 * ml * 0.8;
          function co() {
            var he = (Date.now() - Xs) / Ri, ga = Fn(he) * ml;
            he <= 1 ? (this._flyToFrame = Yt(co, this), this._move(
              this.unproject(u.add(h.subtract(u).multiplyBy(Mr(ga) / G)), b),
              this.getScaleZoom(M / be(ga), b),
              { flyTo: !0 }
            )) : this._move(n, l)._moveEnd(!0);
          }
          return this._moveStart(!0, s.noMoveStart), co.call(this), this;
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
          var s = this.getCenter(), u = this._limitCenter(s, this._zoom, S(n));
          return s.equals(u) || this.panTo(u, l), this._enforcingBounds = !1, this;
        },
        // @method panInside(latlng: LatLng, options?: padding options): this
        // Pans the map the minimum amount to make the `latlng` visible. Use
        // padding options to fit the display to more restricted bounds.
        // If `latlng` is already within the (optionally padded) display bounds,
        // the map will not be panned.
        panInside: function(n, l) {
          l = l || {};
          var s = V(l.paddingTopLeft || l.padding || [0, 0]), u = V(l.paddingBottomRight || l.padding || [0, 0]), h = this.project(this.getCenter()), v = this.project(n), b = this.getPixelBounds(), M = ie([b.min.add(s), b.max.subtract(u)]), B = M.getSize();
          if (!M.contains(v)) {
            this._enforcingBounds = !0;
            var G = v.subtract(M.getCenter()), F = M.extend(v).getSize().subtract(B);
            h.x += G.x < 0 ? -F.x : F.x, h.y += G.y < 0 ? -F.y : F.y, this.panTo(this.unproject(h), l), this._enforcingBounds = !1;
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
          var s = this.getSize(), u = l.divideBy(2).round(), h = s.divideBy(2).round(), v = u.subtract(h);
          return !v.x && !v.y ? this : (n.animate && n.pan ? this.panBy(v) : (n.pan && this._rawPanBy(v), this.fire("move"), n.debounceMoveend ? (clearTimeout(this._sizeTimer), this._sizeTimer = setTimeout(z(this.fire, this, "moveend"), 200)) : this.fire("moveend")), this.fire("resize", {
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
          var l = z(this._handleGeolocationResponse, this), s = z(this._handleGeolocationError, this);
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
            var l = n.coords.latitude, s = n.coords.longitude, u = new H(l, s), h = u.toBounds(n.coords.accuracy * 2), v = this._locateOptions;
            if (v.setView) {
              var b = this.getBoundsZoom(h);
              this.setView(u, v.maxZoom ? Math.min(b, v.maxZoom) : b);
            }
            var M = {
              latlng: u,
              bounds: h,
              timestamp: n.timestamp
            };
            for (var B in n.coords)
              typeof n.coords[B] == "number" && (M[B] = n.coords[B]);
            this.fire("locationfound", M);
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
          this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), It(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest && (Xt(this._resizeRequest), this._resizeRequest = null), this._clearHandlers(), this._loaded && this.fire("unload");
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
          var s = "leaflet-pane" + (n ? " leaflet-" + n.replace("Pane", "") + "-pane" : ""), u = Pt("div", s, l || this._mapPane);
          return n && (this._panes[n] = u), u;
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
          n = S(n), s = V(s || [0, 0]);
          var u = this.getZoom() || 0, h = this.getMinZoom(), v = this.getMaxZoom(), b = n.getNorthWest(), M = n.getSouthEast(), B = this.getSize().subtract(s), G = ie(this.project(M, u), this.project(b, u)).getSize(), F = rt.any3d ? this.options.zoomSnap : 1, vt = B.x / G.x, Tt = B.y / G.y, Ne = l ? Math.max(vt, Tt) : Math.min(vt, Tt);
          return u = this.getScaleZoom(Ne, u), F && (u = Math.round(u / (F / 100)) * (F / 100), u = l ? Math.ceil(u / F) * F : Math.floor(u / F) * F), Math.max(h, Math.min(v, u));
        },
        // @method getSize(): Point
        // Returns the current size of the map container (in pixels).
        getSize: function() {
          return (!this._size || this._sizeChanged) && (this._size = new D(
            this._container.clientWidth || 0,
            this._container.clientHeight || 0
          ), this._sizeChanged = !1), this._size.clone();
        },
        // @method getPixelBounds(): Bounds
        // Returns the bounds of the current map view in projected pixel
        // coordinates (sometimes useful in layer and overlay implementations).
        getPixelBounds: function(n, l) {
          var s = this._getTopLeftPoint(n, l);
          return new Mt(s, s.add(this.getSize()));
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
          var u = s.zoom(n * s.scale(l));
          return isNaN(u) ? 1 / 0 : u;
        },
        // @method project(latlng: LatLng, zoom: Number): Point
        // Projects a geographical coordinate `LatLng` according to the projection
        // of the map's CRS, then scales it according to `zoom` and the CRS's
        // `Transformation`. The result is pixel coordinate relative to
        // the CRS origin.
        project: function(n, l) {
          return l = l === void 0 ? this._zoom : l, this.options.crs.latLngToPoint(I(n), l);
        },
        // @method unproject(point: Point, zoom: Number): LatLng
        // Inverse of [`project`](#map-project).
        unproject: function(n, l) {
          return l = l === void 0 ? this._zoom : l, this.options.crs.pointToLatLng(V(n), l);
        },
        // @method layerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding geographical coordinate (for the current zoom level).
        layerPointToLatLng: function(n) {
          var l = V(n).add(this.getPixelOrigin());
          return this.unproject(l);
        },
        // @method latLngToLayerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the [origin pixel](#map-getpixelorigin).
        latLngToLayerPoint: function(n) {
          var l = this.project(I(n))._round();
          return l._subtract(this.getPixelOrigin());
        },
        // @method wrapLatLng(latlng: LatLng): LatLng
        // Returns a `LatLng` where `lat` and `lng` has been wrapped according to the
        // map's CRS's `wrapLat` and `wrapLng` properties, if they are outside the
        // CRS's bounds.
        // By default this means longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees.
        wrapLatLng: function(n) {
          return this.options.crs.wrapLatLng(I(n));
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
          return this.options.crs.distance(I(n), I(l));
        },
        // @method containerPointToLayerPoint(point: Point): Point
        // Given a pixel coordinate relative to the map container, returns the corresponding
        // pixel coordinate relative to the [origin pixel](#map-getpixelorigin).
        containerPointToLayerPoint: function(n) {
          return V(n).subtract(this._getMapPanePos());
        },
        // @method layerPointToContainerPoint(point: Point): Point
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding pixel coordinate relative to the map container.
        layerPointToContainerPoint: function(n) {
          return V(n).add(this._getMapPanePos());
        },
        // @method containerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the map container, returns
        // the corresponding geographical coordinate (for the current zoom level).
        containerPointToLatLng: function(n) {
          var l = this.containerPointToLayerPoint(V(n));
          return this.layerPointToLatLng(l);
        },
        // @method latLngToContainerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the map container.
        latLngToContainerPoint: function(n) {
          return this.layerPointToContainerPoint(this.latLngToLayerPoint(I(n)));
        },
        // @method mouseEventToContainerPoint(ev: MouseEvent): Point
        // Given a MouseEvent object, returns the pixel coordinate relative to the
        // map container where the event took place.
        mouseEventToContainerPoint: function(n) {
          return Os(n, this._container);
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
          var l = this._container = Es(n);
          if (l) {
            if (l._leaflet_id)
              throw new Error("Map container is already initialized.");
          } else throw new Error("Map container not found.");
          pt(l, "scroll", this._onScroll, this), this._containerId = U(l);
        },
        _initLayout: function() {
          var n = this._container;
          this._fadeAnimated = this.options.fadeAnimation && rt.any3d, St(n, "leaflet-container" + (rt.touch ? " leaflet-touch" : "") + (rt.retina ? " leaflet-retina" : "") + (rt.ielt9 ? " leaflet-oldie" : "") + (rt.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
          var l = il(n, "position");
          l !== "absolute" && l !== "relative" && l !== "fixed" && l !== "sticky" && (n.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
        },
        _initPanes: function() {
          var n = this._panes = {};
          this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), pe(this._mapPane, new D(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (St(n.markerPane, "leaflet-zoom-hide"), St(n.shadowPane, "leaflet-zoom-hide"));
        },
        // private methods that modify map state
        // @section Map state change events
        _resetView: function(n, l, s) {
          pe(this._mapPane, new D(0, 0));
          var u = !this._loaded;
          this._loaded = !0, l = this._limitZoom(l), this.fire("viewprereset");
          var h = this._zoom !== l;
          this._moveStart(h, s)._move(n, l)._moveEnd(h), this.fire("viewreset"), u && this.fire("load");
        },
        _moveStart: function(n, l) {
          return n && this.fire("zoomstart"), l || this.fire("movestart"), this;
        },
        _move: function(n, l, s, u) {
          l === void 0 && (l = this._zoom);
          var h = this._zoom !== l;
          return this._zoom = l, this._lastCenter = n, this._pixelOrigin = this._getNewPixelOrigin(n), u ? s && s.pinch && this.fire("zoom", s) : ((h || s && s.pinch) && this.fire("zoom", s), this.fire("move", s)), this;
        },
        _moveEnd: function(n) {
          return n && this.fire("zoomend"), this.fire("moveend");
        },
        _stop: function() {
          return Xt(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
        },
        _rawPanBy: function(n) {
          pe(this._mapPane, this._getMapPanePos().subtract(n));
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
          this._targets = {}, this._targets[U(this._container)] = this;
          var l = n ? Kt : pt;
          l(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && l(window, "resize", this._onResize, this), rt.any3d && this.options.transform3DLimit && (n ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
        },
        _onResize: function() {
          Xt(this._resizeRequest), this._resizeRequest = Yt(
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
          for (var s = [], u, h = l === "mouseout" || l === "mouseover", v = n.target || n.srcElement, b = !1; v; ) {
            if (u = this._targets[U(v)], u && (l === "click" || l === "preclick") && this._draggableMoved(u)) {
              b = !0;
              break;
            }
            if (u && u.listens(l, !0) && (h && !ol(v, n) || (s.push(u), h)) || v === this._container)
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
            s === "mousedown" && kl(l), this._fireDOMEvent(n, s);
          }
        },
        _mouseEvents: ["click", "dblclick", "mouseover", "mouseout", "contextmenu"],
        _fireDOMEvent: function(n, l, s) {
          if (n.type === "click") {
            var u = _({}, n);
            u.type = "preclick", this._fireDOMEvent(u, u.type, s);
          }
          var h = this._findEventTargets(n, l);
          if (s) {
            for (var v = [], b = 0; b < s.length; b++)
              s[b].listens(l, !0) && v.push(s[b]);
            h = v.concat(h);
          }
          if (h.length) {
            l === "contextmenu" && Se(n);
            var M = h[0], B = {
              originalEvent: n
            };
            if (n.type !== "keypress" && n.type !== "keydown" && n.type !== "keyup") {
              var G = M.getLatLng && (!M._radius || M._radius <= 10);
              B.containerPoint = G ? this.latLngToContainerPoint(M.getLatLng()) : this.mouseEventToContainerPoint(n), B.layerPoint = this.containerPointToLayerPoint(B.containerPoint), B.latlng = G ? M.getLatLng() : this.layerPointToLatLng(B.layerPoint);
            }
            for (b = 0; b < h.length; b++)
              if (h[b].fire(l, B, !0), B.originalEvent._stopped || h[b].options.bubblingMouseEvents === !1 && W(this._mouseEvents, l) !== -1)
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
          return ri(this._mapPane) || new D(0, 0);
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
          var u = this._getNewPixelOrigin(s, l);
          return this.project(n, l)._subtract(u);
        },
        _latLngBoundsToNewLayerBounds: function(n, l, s) {
          var u = this._getNewPixelOrigin(s, l);
          return ie([
            this.project(n.getSouthWest(), l)._subtract(u),
            this.project(n.getNorthWest(), l)._subtract(u),
            this.project(n.getSouthEast(), l)._subtract(u),
            this.project(n.getNorthEast(), l)._subtract(u)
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
          var u = this.project(n, l), h = this.getSize().divideBy(2), v = new Mt(u.subtract(h), u.add(h)), b = this._getBoundsOffset(v, s, l);
          return Math.abs(b.x) <= 1 && Math.abs(b.y) <= 1 ? n : this.unproject(u.add(b), l);
        },
        // adjust offset for view to get inside bounds
        _limitOffset: function(n, l) {
          if (!l)
            return n;
          var s = this.getPixelBounds(), u = new Mt(s.min.add(n), s.max.add(n));
          return n.add(this._getBoundsOffset(u, l));
        },
        // returns offset needed for pxBounds to get inside maxBounds at a specified zoom
        _getBoundsOffset: function(n, l, s) {
          var u = ie(
            this.project(l.getNorthEast(), s),
            this.project(l.getSouthWest(), s)
          ), h = u.min.subtract(n.min), v = u.max.subtract(n.max), b = this._rebound(h.x, -v.x), M = this._rebound(h.y, -v.y);
          return new D(b, M);
        },
        _rebound: function(n, l) {
          return n + l > 0 ? Math.round(n - l) / 2 : Math.max(0, Math.ceil(n)) - Math.max(0, Math.floor(l));
        },
        _limitZoom: function(n) {
          var l = this.getMinZoom(), s = this.getMaxZoom(), u = rt.any3d ? this.options.zoomSnap : 1;
          return u && (n = Math.round(n / u) * u), Math.max(l, Math.min(s, n));
        },
        _onPanTransitionStep: function() {
          this.fire("move");
        },
        _onPanTransitionEnd: function() {
          $t(this._mapPane, "leaflet-pan-anim"), this.fire("moveend");
        },
        _tryAnimatedPan: function(n, l) {
          var s = this._getCenterOffset(n)._trunc();
          return (l && l.animate) !== !0 && !this.getSize().contains(s) ? !1 : (this.panBy(s, l), !0);
        },
        _createAnimProxy: function() {
          var n = this._proxy = Pt("div", "leaflet-proxy leaflet-zoom-animated");
          this._panes.mapPane.appendChild(n), this.on("zoomanim", function(l) {
            var s = Ce, u = this._proxy.style[s];
            rn(this._proxy, this.project(l.center, l.zoom), this.getZoomScale(l.zoom, 1)), u === this._proxy.style[s] && this._animatingZoom && this._onZoomTransitionEnd();
          }, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
        },
        _destroyAnimProxy: function() {
          It(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
        },
        _animMoveEnd: function() {
          var n = this.getCenter(), l = this.getZoom();
          rn(this._proxy, this.project(n, l), this.getZoomScale(l, 1));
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
          var u = this.getZoomScale(l), h = this._getCenterOffset(n)._divideBy(1 - 1 / u);
          return s.animate !== !0 && !this.getSize().contains(h) ? !1 : (Yt(function() {
            this._moveStart(!0, s.noMoveStart || !1)._animateZoom(n, l, !0);
          }, this), !0);
        },
        _animateZoom: function(n, l, s, u) {
          this._mapPane && (s && (this._animatingZoom = !0, this._animateToCenter = n, this._animateToZoom = l, St(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", {
            center: n,
            zoom: l,
            noUpdate: u
          }), this._tempFireZoomEvent || (this._tempFireZoomEvent = this._zoom !== this._animateToZoom), this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(z(this._onZoomTransitionEnd, this), 250));
        },
        _onZoomTransitionEnd: function() {
          this._animatingZoom && (this._mapPane && $t(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0));
        }
      });
      function Ms(n, l) {
        return new Ot(n, l);
      }
      var $e = _e.extend({
        // @section
        // @aka Control Options
        options: {
          // @option position: String = 'topright'
          // The position of the control (one of the map corners). Possible values are `'topleft'`,
          // `'topright'`, `'bottomleft'` or `'bottomright'`
          position: "topright"
        },
        initialize: function(n) {
          tt(this, n);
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
          var l = this._container = this.onAdd(n), s = this.getPosition(), u = n._controlCorners[s];
          return St(l, "leaflet-control"), s.indexOf("bottom") !== -1 ? u.insertBefore(l, u.firstChild) : u.appendChild(l), this._map.on("unload", this.remove, this), this;
        },
        // @method remove: this
        // Removes the control from the map it is currently active on.
        remove: function() {
          return this._map ? (It(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), this._map = null, this) : this;
        },
        _refocusOnMap: function(n) {
          this._map && n && n.screenX > 0 && n.screenY > 0 && this._map.getContainer().focus();
        }
      }), aa = function(n) {
        return new $e(n);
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
          var n = this._controlCorners = {}, l = "leaflet-", s = this._controlContainer = Pt("div", l + "control-container", this._container);
          function u(h, v) {
            var b = l + h + " " + l + v;
            n[h + v] = Pt("div", b, s);
          }
          u("top", "left"), u("top", "right"), u("bottom", "left"), u("bottom", "right");
        },
        _clearControlPos: function() {
          for (var n in this._controlCorners)
            It(this._controlCorners[n]);
          It(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
        }
      });
      var la = $e.extend({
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
          sortFunction: function(n, l, s, u) {
            return s < u ? -1 : u < s ? 1 : 0;
          }
        },
        initialize: function(n, l, s) {
          tt(this, s), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = !1, this._preventClick = !1;
          for (var u in n)
            this._addLayer(n[u], u);
          for (u in l)
            this._addLayer(l[u], u, !0);
        },
        onAdd: function(n) {
          this._initLayout(), this._update(), this._map = n, n.on("zoomend", this._checkDisabledLayers, this);
          for (var l = 0; l < this._layers.length; l++)
            this._layers[l].layer.on("add remove", this._onLayerChange, this);
          return this._container;
        },
        addTo: function(n) {
          return $e.prototype.addTo.call(this, n), this._expandIfNotCollapsed();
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
          var l = this._getLayer(U(n));
          return l && this._layers.splice(this._layers.indexOf(l), 1), this._map ? this._update() : this;
        },
        // @method expand(): this
        // Expand the control container if collapsed.
        expand: function() {
          St(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
          var n = this._map.getSize().y - (this._container.offsetTop + 50);
          return n < this._section.clientHeight ? (St(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = n + "px") : $t(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
        },
        // @method collapse(): this
        // Collapse the control container if expanded.
        collapse: function() {
          return $t(this._container, "leaflet-control-layers-expanded"), this;
        },
        _initLayout: function() {
          var n = "leaflet-control-layers", l = this._container = Pt("div", n), s = this.options.collapsed;
          l.setAttribute("aria-haspopup", !0), ia(l), ar(l);
          var u = this._section = Pt("section", n + "-list");
          s && (this._map.on("click", this.collapse, this), pt(l, {
            mouseenter: this._expandSafely,
            mouseleave: this.collapse
          }, this));
          var h = this._layersLink = Pt("a", n + "-toggle", l);
          h.href = "#", h.title = "Layers", h.setAttribute("role", "button"), pt(h, {
            keydown: function(v) {
              v.keyCode === 13 && this._expandSafely();
            },
            // Certain screen readers intercept the key event and instead send a click event
            click: function(v) {
              Se(v), this._expandSafely();
            }
          }, this), s || this.expand(), this._baseLayersList = Pt("div", n + "-base", u), this._separator = Pt("div", n + "-separator", u), this._overlaysList = Pt("div", n + "-overlays", u), l.appendChild(u);
        },
        _getLayer: function(n) {
          for (var l = 0; l < this._layers.length; l++)
            if (this._layers[l] && U(this._layers[l].layer) === n)
              return this._layers[l];
        },
        _addLayer: function(n, l, s) {
          this._map && n.on("add remove", this._onLayerChange, this), this._layers.push({
            layer: n,
            name: l,
            overlay: s
          }), this.options.sortLayers && this._layers.sort(z(function(u, h) {
            return this.options.sortFunction(u.layer, h.layer, u.name, h.name);
          }, this)), this.options.autoZIndex && n.setZIndex && (this._lastZIndex++, n.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed();
        },
        _update: function() {
          if (!this._container)
            return this;
          Ai(this._baseLayersList), Ai(this._overlaysList), this._layerControlInputs = [];
          var n, l, s, u, h = 0;
          for (s = 0; s < this._layers.length; s++)
            u = this._layers[s], this._addItem(u), l = l || u.overlay, n = n || !u.overlay, h += u.overlay ? 0 : 1;
          return this.options.hideSingleBase && (n = n && h > 1, this._baseLayersList.style.display = n ? "" : "none"), this._separator.style.display = l && n ? "" : "none", this;
        },
        _onLayerChange: function(n) {
          this._handlingClick || this._update();
          var l = this._getLayer(U(n.target)), s = l.overlay ? n.type === "add" ? "overlayadd" : "overlayremove" : n.type === "add" ? "baselayerchange" : null;
          s && this._map.fire(s, l);
        },
        // IE7 bugs out if you create a radio dynamically, so you have to do it this hacky way (see https://stackoverflow.com/a/119079)
        _createRadioElement: function(n, l) {
          var s = '<input type="radio" class="leaflet-control-layers-selector" name="' + n + '"' + (l ? ' checked="checked"' : "") + "/>", u = document.createElement("div");
          return u.innerHTML = s, u.firstChild;
        },
        _addItem: function(n) {
          var l = document.createElement("label"), s = this._map.hasLayer(n.layer), u;
          n.overlay ? (u = document.createElement("input"), u.type = "checkbox", u.className = "leaflet-control-layers-selector", u.defaultChecked = s) : u = this._createRadioElement("leaflet-base-layers_" + U(this), s), this._layerControlInputs.push(u), u.layerId = U(n.layer), pt(u, "click", this._onInputClick, this);
          var h = document.createElement("span");
          h.innerHTML = " " + n.name;
          var v = document.createElement("span");
          l.appendChild(v), v.appendChild(u), v.appendChild(h);
          var b = n.overlay ? this._overlaysList : this._baseLayersList;
          return b.appendChild(l), this._checkDisabledLayers(), l;
        },
        _onInputClick: function() {
          if (!this._preventClick) {
            var n = this._layerControlInputs, l, s, u = [], h = [];
            this._handlingClick = !0;
            for (var v = n.length - 1; v >= 0; v--)
              l = n[v], s = this._getLayer(l.layerId).layer, l.checked ? u.push(s) : l.checked || h.push(s);
            for (v = 0; v < h.length; v++)
              this._map.hasLayer(h[v]) && this._map.removeLayer(h[v]);
            for (v = 0; v < u.length; v++)
              this._map.hasLayer(u[v]) || this._map.addLayer(u[v]);
            this._handlingClick = !1, this._refocusOnMap();
          }
        },
        _checkDisabledLayers: function() {
          for (var n = this._layerControlInputs, l, s, u = this._map.getZoom(), h = n.length - 1; h >= 0; h--)
            l = n[h], s = this._getLayer(l.layerId).layer, l.disabled = s.options.minZoom !== void 0 && u < s.options.minZoom || s.options.maxZoom !== void 0 && u > s.options.maxZoom;
        },
        _expandIfNotCollapsed: function() {
          return this._map && !this.options.collapsed && this.expand(), this;
        },
        _expandSafely: function() {
          var n = this._section;
          this._preventClick = !0, pt(n, "click", Se), this.expand();
          var l = this;
          setTimeout(function() {
            Kt(n, "click", Se), l._preventClick = !1;
          });
        }
      }), In = function(n, l, s) {
        return new la(n, l, s);
      }, rl = $e.extend({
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
          var l = "leaflet-control-zoom", s = Pt("div", l + " leaflet-bar"), u = this.options;
          return this._zoomInButton = this._createButton(
            u.zoomInText,
            u.zoomInTitle,
            l + "-in",
            s,
            this._zoomIn
          ), this._zoomOutButton = this._createButton(
            u.zoomOutText,
            u.zoomOutTitle,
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
        _createButton: function(n, l, s, u, h) {
          var v = Pt("a", s, u);
          return v.innerHTML = n, v.href = "#", v.title = l, v.setAttribute("role", "button"), v.setAttribute("aria-label", l), ia(v), pt(v, "click", Qn), pt(v, "click", h, this), pt(v, "click", this._refocusOnMap, this), v;
        },
        _updateDisabled: function() {
          var n = this._map, l = "leaflet-disabled";
          $t(this._zoomInButton, l), $t(this._zoomOutButton, l), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), (this._disabled || n._zoom === n.getMinZoom()) && (St(this._zoomOutButton, l), this._zoomOutButton.setAttribute("aria-disabled", "true")), (this._disabled || n._zoom === n.getMaxZoom()) && (St(this._zoomInButton, l), this._zoomInButton.setAttribute("aria-disabled", "true"));
        }
      });
      Ot.mergeOptions({
        zoomControl: !0
      }), Ot.addInitHook(function() {
        this.options.zoomControl && (this.zoomControl = new rl(), this.addControl(this.zoomControl));
      });
      var sl = function(n) {
        return new rl(n);
      }, Kn = $e.extend({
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
          var l = "leaflet-control-scale", s = Pt("div", l), u = this.options;
          return this._addScales(u, l + "-line", s), n.on(u.updateWhenIdle ? "moveend" : "move", this._update, this), n.whenReady(this._update, this), s;
        },
        onRemove: function(n) {
          n.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
        },
        _addScales: function(n, l, s) {
          n.metric && (this._mScale = Pt("div", l, s)), n.imperial && (this._iScale = Pt("div", l, s));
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
          var l = n * 3.2808399, s, u, h;
          l > 5280 ? (s = l / 5280, u = this._getRoundNum(s), this._updateScale(this._iScale, u + " mi", u / s)) : (h = this._getRoundNum(l), this._updateScale(this._iScale, h + " ft", h / l));
        },
        _updateScale: function(n, l, s) {
          n.style.width = Math.round(this.options.maxWidth * s) + "px", n.innerHTML = l;
        },
        _getRoundNum: function(n) {
          var l = Math.pow(10, (Math.floor(n) + "").length - 1), s = n / l;
          return s = s >= 10 ? 10 : s >= 5 ? 5 : s >= 3 ? 3 : s >= 2 ? 2 : 1, l * s;
        }
      }), or = function(n) {
        return new Kn(n);
      }, Kl = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>', Jl = $e.extend({
        // @section
        // @aka Control.Attribution options
        options: {
          position: "bottomright",
          // @option prefix: String|false = 'Leaflet'
          // The HTML text shown before the attributions. Pass `false` to disable.
          prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + (rt.inlineSvg ? Kl + " " : "") + "Leaflet</a>"
        },
        initialize: function(n) {
          tt(this, n), this._attributions = {};
        },
        onAdd: function(n) {
          n.attributionControl = this, this._container = Pt("div", "leaflet-control-attribution"), ia(this._container);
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
        this.options.attributionControl && new Jl().addTo(this);
      });
      var Fl = function(n) {
        return new Jl(n);
      };
      $e.Layers = la, $e.Zoom = rl, $e.Scale = Kn, $e.Attribution = Jl, aa.layers = In, aa.zoom = sl, aa.scale = or, aa.attribution = Fl;
      var tn = _e.extend({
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
      tn.addTo = function(n, l) {
        return n.addHandler(l, this), this;
      };
      var Cs = { Events: K }, Le = rt.touch ? "touchstart mousedown" : "mousedown", He = ct.extend({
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
        initialize: function(n, l, s, u) {
          tt(this, u), this._element = n, this._dragStartTarget = l || n, this._preventOutline = s;
        },
        // @method enable()
        // Enables the dragging ability
        enable: function() {
          this._enabled || (pt(this._dragStartTarget, Le, this._onDown, this), this._enabled = !0);
        },
        // @method disable()
        // Disables the dragging ability
        disable: function() {
          this._enabled && (He._dragging === this && this.finishDrag(!0), Kt(this._dragStartTarget, Le, this._onDown, this), this._enabled = !1, this._moved = !1);
        },
        _onDown: function(n) {
          if (this._enabled && (this._moved = !1, !oi(this._element, "leaflet-zoom-anim"))) {
            if (n.touches && n.touches.length !== 1) {
              He._dragging === this && this.finishDrag();
              return;
            }
            if (!(He._dragging || n.shiftKey || n.which !== 1 && n.button !== 1 && !n.touches) && (He._dragging = this, this._preventOutline && kl(this._element), ea(), $i(), !this._moving)) {
              this.fire("down");
              var l = n.touches ? n.touches[0] : n, s = Yl(this._element);
              this._startPoint = new D(l.clientX, l.clientY), this._startPos = ri(this._element), this._parentScale = Gl(s);
              var u = n.type === "mousedown";
              pt(document, u ? "mousemove" : "touchmove", this._onMove, this), pt(document, u ? "mouseup" : "touchend touchcancel", this._onUp, this);
            }
          }
        },
        _onMove: function(n) {
          if (this._enabled) {
            if (n.touches && n.touches.length > 1) {
              this._moved = !0;
              return;
            }
            var l = n.touches && n.touches.length === 1 ? n.touches[0] : n, s = new D(l.clientX, l.clientY)._subtract(this._startPoint);
            !s.x && !s.y || Math.abs(s.x) + Math.abs(s.y) < this.options.clickTolerance || (s.x /= this._parentScale.x, s.y /= this._parentScale.y, Se(n), this._moved || (this.fire("dragstart"), this._moved = !0, St(document.body, "leaflet-dragging"), this._lastTarget = n.target || n.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), St(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(s), this._moving = !0, this._lastEvent = n, this._updatePosition());
          }
        },
        _updatePosition: function() {
          var n = { originalEvent: this._lastEvent };
          this.fire("predrag", n), pe(this._element, this._newPos), this.fire("drag", n);
        },
        _onUp: function() {
          this._enabled && this.finishDrag();
        },
        finishDrag: function(n) {
          $t(document.body, "leaflet-dragging"), this._lastTarget && ($t(this._lastTarget, "leaflet-drag-target"), this._lastTarget = null), Kt(document, "mousemove touchmove", this._onMove, this), Kt(document, "mouseup touchend touchcancel", this._onUp, this), na(), ll();
          var l = this._moved && this._moving;
          this._moving = !1, He._dragging = !1, l && this.fire("dragend", {
            noInertia: n,
            distance: this._newPos.distanceTo(this._startPos)
          });
        }
      });
      function ul(n, l, s) {
        var u, h = [1, 4, 2, 8], v, b, M, B, G, F, vt, Tt;
        for (v = 0, F = n.length; v < F; v++)
          n[v]._code = Mi(n[v], l);
        for (M = 0; M < 4; M++) {
          for (vt = h[M], u = [], v = 0, F = n.length, b = F - 1; v < F; b = v++)
            B = n[v], G = n[b], B._code & vt ? G._code & vt || (Tt = eo(G, B, vt, l, s), Tt._code = Mi(Tt, l), u.push(Tt)) : (G._code & vt && (Tt = eo(G, B, vt, l, s), Tt._code = Mi(Tt, l), u.push(Tt)), u.push(B));
          n = u;
        }
        return n;
      }
      function oa(n, l) {
        var s, u, h, v, b, M, B, G, F;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        cn(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var vt = I([0, 0]), Tt = S(n), Ne = Tt.getNorthWest().distanceTo(Tt.getSouthWest()) * Tt.getNorthEast().distanceTo(Tt.getNorthWest());
        Ne < 1700 && (vt = rr(n));
        var ce = n.length, Oe = [];
        for (s = 0; s < ce; s++) {
          var Qe = I(n[s]);
          Oe.push(l.project(I([Qe.lat - vt.lat, Qe.lng - vt.lng])));
        }
        for (M = B = G = 0, s = 0, u = ce - 1; s < ce; u = s++)
          h = Oe[s], v = Oe[u], b = h.y * v.x - v.y * h.x, B += (h.x + v.x) * b, G += (h.y + v.y) * b, M += b * 3;
        M === 0 ? F = Oe[0] : F = [B / M, G / M];
        var be = l.unproject(V(F));
        return I([be.lat + vt.lat, be.lng + vt.lng]);
      }
      function rr(n) {
        for (var l = 0, s = 0, u = 0, h = 0; h < n.length; h++) {
          var v = I(n[h]);
          l += v.lat, s += v.lng, u++;
        }
        return I([l / u, s / u]);
      }
      var sr = {
        __proto__: null,
        clipPolygon: ul,
        polygonCenter: oa,
        centroid: rr
      };
      function Wl(n, l) {
        if (!l || !n.length)
          return n.slice();
        var s = l * l;
        return n = Ef(n, s), n = Ls(n, s), n;
      }
      function ra(n, l, s) {
        return Math.sqrt(fl(n, l, s, !0));
      }
      function $l(n, l, s) {
        return fl(n, l, s);
      }
      function Ls(n, l) {
        var s = n.length, u = typeof Uint8Array < "u" ? Uint8Array : Array, h = new u(s);
        h[0] = h[s - 1] = 1, ur(n, h, l, 0, s - 1);
        var v, b = [];
        for (v = 0; v < s; v++)
          h[v] && b.push(n[v]);
        return b;
      }
      function ur(n, l, s, u, h) {
        var v = 0, b, M, B;
        for (M = u + 1; M <= h - 1; M++)
          B = fl(n[M], n[u], n[h], !0), B > v && (b = M, v = B);
        v > s && (l[b] = 1, ur(n, l, s, u, b), ur(n, l, s, b, h));
      }
      function Ef(n, l) {
        for (var s = [n[0]], u = 1, h = 0, v = n.length; u < v; u++)
          zf(n[u], n[h]) > l && (s.push(n[u]), h = u);
        return h < v - 1 && s.push(n[v - 1]), s;
      }
      var Ns;
      function to(n, l, s, u, h) {
        var v = u ? Ns : Mi(n, s), b = Mi(l, s), M, B, G;
        for (Ns = b; ; ) {
          if (!(v | b))
            return [n, l];
          if (v & b)
            return !1;
          M = v || b, B = eo(n, l, M, s, h), G = Mi(B, s), M === v ? (n = B, v = G) : (l = B, b = G);
        }
      }
      function eo(n, l, s, u, h) {
        var v = l.x - n.x, b = l.y - n.y, M = u.min, B = u.max, G, F;
        return s & 8 ? (G = n.x + v * (B.y - n.y) / b, F = B.y) : s & 4 ? (G = n.x + v * (M.y - n.y) / b, F = M.y) : s & 2 ? (G = B.x, F = n.y + b * (B.x - n.x) / v) : s & 1 && (G = M.x, F = n.y + b * (M.x - n.x) / v), new D(G, F, h);
      }
      function Mi(n, l) {
        var s = 0;
        return n.x < l.min.x ? s |= 1 : n.x > l.max.x && (s |= 2), n.y < l.min.y ? s |= 4 : n.y > l.max.y && (s |= 8), s;
      }
      function zf(n, l) {
        var s = l.x - n.x, u = l.y - n.y;
        return s * s + u * u;
      }
      function fl(n, l, s, u) {
        var h = l.x, v = l.y, b = s.x - h, M = s.y - v, B = b * b + M * M, G;
        return B > 0 && (G = ((n.x - h) * b + (n.y - v) * M) / B, G > 1 ? (h = s.x, v = s.y) : G > 0 && (h += b * G, v += M * G)), b = n.x - h, M = n.y - v, u ? b * b + M * M : new D(h, v);
      }
      function cn(n) {
        return !ft(n[0]) || typeof n[0][0] != "object" && typeof n[0][0] < "u";
      }
      function fr(n) {
        return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), cn(n);
      }
      function Ds(n, l) {
        var s, u, h, v, b, M, B, G;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        cn(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var F = I([0, 0]), vt = S(n), Tt = vt.getNorthWest().distanceTo(vt.getSouthWest()) * vt.getNorthEast().distanceTo(vt.getNorthWest());
        Tt < 1700 && (F = rr(n));
        var Ne = n.length, ce = [];
        for (s = 0; s < Ne; s++) {
          var Oe = I(n[s]);
          ce.push(l.project(I([Oe.lat - F.lat, Oe.lng - F.lng])));
        }
        for (s = 0, u = 0; s < Ne - 1; s++)
          u += ce[s].distanceTo(ce[s + 1]) / 2;
        if (u === 0)
          G = ce[0];
        else
          for (s = 0, v = 0; s < Ne - 1; s++)
            if (b = ce[s], M = ce[s + 1], h = b.distanceTo(M), v += h, v > u) {
              B = (v - u) / h, G = [
                M.x - B * (M.x - b.x),
                M.y - B * (M.y - b.y)
              ];
              break;
            }
        var Qe = l.unproject(V(G));
        return I([Qe.lat + F.lat, Qe.lng + F.lng]);
      }
      var Af = {
        __proto__: null,
        simplify: Wl,
        pointToSegmentDistance: ra,
        closestPointOnSegment: $l,
        clipSegment: to,
        _getEdgeIntersection: eo,
        _getBitCode: Mi,
        _sqClosestPointOnSegment: fl,
        isFlat: cn,
        _flat: fr,
        polylineCenter: Ds
      }, cr = {
        project: function(n) {
          return new D(n.lng, n.lat);
        },
        unproject: function(n) {
          return new H(n.y, n.x);
        },
        bounds: new Mt([-180, -90], [180, 90])
      }, hr = {
        R: 6378137,
        R_MINOR: 6356752314245179e-9,
        bounds: new Mt([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]),
        project: function(n) {
          var l = Math.PI / 180, s = this.R, u = n.lat * l, h = this.R_MINOR / s, v = Math.sqrt(1 - h * h), b = v * Math.sin(u), M = Math.tan(Math.PI / 4 - u / 2) / Math.pow((1 - b) / (1 + b), v / 2);
          return u = -s * Math.log(Math.max(M, 1e-10)), new D(n.lng * l * s, u);
        },
        unproject: function(n) {
          for (var l = 180 / Math.PI, s = this.R, u = this.R_MINOR / s, h = Math.sqrt(1 - u * u), v = Math.exp(-n.y / s), b = Math.PI / 2 - 2 * Math.atan(v), M = 0, B = 0.1, G; M < 15 && Math.abs(B) > 1e-7; M++)
            G = h * Math.sin(b), G = Math.pow((1 - G) / (1 + G), h / 2), B = Math.PI / 2 - 2 * Math.atan(v * G) - b, b += B;
          return new H(b * l, n.x * l / s);
        }
      }, dr = {
        __proto__: null,
        LonLat: cr,
        Mercator: hr,
        SphericalMercator: jt
      }, Of = _({}, Et, {
        code: "EPSG:3395",
        projection: hr,
        transformation: (function() {
          var n = 0.5 / (Math.PI * hr.R);
          return _t(n, 0.5, -n, 0.5);
        })()
      }), Rs = _({}, Et, {
        code: "EPSG:4326",
        projection: cr,
        transformation: _t(1 / 180, 1, -1 / 180, 0.5)
      }), Mf = _({}, at, {
        projection: cr,
        transformation: _t(1, 0, -1, 0),
        scale: function(n) {
          return Math.pow(2, n);
        },
        zoom: function(n) {
          return Math.log(n) / Math.LN2;
        },
        distance: function(n, l) {
          var s = l.lng - n.lng, u = l.lat - n.lat;
          return Math.sqrt(s * s + u * u);
        },
        infinite: !0
      });
      at.Earth = Et, at.EPSG3395 = Of, at.EPSG3857 = _n, at.EPSG900913 = Vo, at.EPSG4326 = Rs, at.Simple = Mf;
      var hn = ct.extend({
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
          return this._map._targets[U(n)] = this, this;
        },
        removeInteractiveTarget: function(n) {
          return delete this._map._targets[U(n)], this;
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
          var l = U(n);
          return this._layers[l] ? this : (this._layers[l] = n, n._mapToAdd = this, n.beforeAdd && n.beforeAdd(this), this.whenReady(n._layerAdd, n), this);
        },
        // @method removeLayer(layer: Layer): this
        // Removes the given layer from the map.
        removeLayer: function(n) {
          var l = U(n);
          return this._layers[l] ? (this._loaded && n.onRemove(this), delete this._layers[l], this._loaded && (this.fire("layerremove", { layer: n }), n.fire("remove")), n._map = n._mapToAdd = null, this) : this;
        },
        // @method hasLayer(layer: Layer): Boolean
        // Returns `true` if the given layer is currently added to the map
        hasLayer: function(n) {
          return U(n) in this._layers;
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
          n = n ? ft(n) ? n : [n] : [];
          for (var l = 0, s = n.length; l < s; l++)
            this.addLayer(n[l]);
        },
        _addZoomLimit: function(n) {
          (!isNaN(n.options.maxZoom) || !isNaN(n.options.minZoom)) && (this._zoomBoundLayers[U(n)] = n, this._updateZoomLevels());
        },
        _removeZoomLimit: function(n) {
          var l = U(n);
          this._zoomBoundLayers[l] && (delete this._zoomBoundLayers[l], this._updateZoomLevels());
        },
        _updateZoomLevels: function() {
          var n = 1 / 0, l = -1 / 0, s = this._getZoomSpan();
          for (var u in this._zoomBoundLayers) {
            var h = this._zoomBoundLayers[u].options;
            n = h.minZoom === void 0 ? n : Math.min(n, h.minZoom), l = h.maxZoom === void 0 ? l : Math.max(l, h.maxZoom);
          }
          this._layersMaxZoom = l === -1 / 0 ? void 0 : l, this._layersMinZoom = n === 1 / 0 ? void 0 : n, s !== this._getZoomSpan() && this.fire("zoomlevelschange"), this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom);
        }
      });
      var sa = hn.extend({
        initialize: function(n, l) {
          tt(this, l), this._layers = {};
          var s, u;
          if (n)
            for (s = 0, u = n.length; s < u; s++)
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
          var l = Array.prototype.slice.call(arguments, 1), s, u;
          for (s in this._layers)
            u = this._layers[s], u[n] && u[n].apply(u, l);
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
          return U(n);
        }
      }), Cf = function(n, l) {
        return new sa(n, l);
      }, Jn = sa.extend({
        addLayer: function(n) {
          return this.hasLayer(n) ? this : (n.addEventParent(this), sa.prototype.addLayer.call(this, n), this.fire("layeradd", { layer: n }));
        },
        removeLayer: function(n) {
          return this.hasLayer(n) ? (n in this._layers && (n = this._layers[n]), n.removeEventParent(this), sa.prototype.removeLayer.call(this, n), this.fire("layerremove", { layer: n })) : this;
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
      }), Lf = function(n, l) {
        return new Jn(n, l);
      }, ua = _e.extend({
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
          tt(this, n);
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
          var u = this._createImg(s, l && l.tagName === "IMG" ? l : null);
          return this._setIconStyles(u, n), (this.options.crossOrigin || this.options.crossOrigin === "") && (u.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), u;
        },
        _setIconStyles: function(n, l) {
          var s = this.options, u = s[l + "Size"];
          typeof u == "number" && (u = [u, u]);
          var h = V(u), v = V(l === "shadow" && s.shadowAnchor || s.iconAnchor || h && h.divideBy(2, !0));
          n.className = "leaflet-marker-" + l + " " + (s.className || ""), v && (n.style.marginLeft = -v.x + "px", n.style.marginTop = -v.y + "px"), h && (n.style.width = h.x + "px", n.style.height = h.y + "px");
        },
        _createImg: function(n, l) {
          return l = l || document.createElement("img"), l.src = n, l;
        },
        _getIconUrl: function(n) {
          return rt.retina && this.options[n + "RetinaUrl"] || this.options[n + "Url"];
        }
      });
      function Nf(n) {
        return new ua(n);
      }
      var cl = ua.extend({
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
          return typeof cl.imagePath != "string" && (cl.imagePath = this._detectIconPath()), (this.options.imagePath || cl.imagePath) + ua.prototype._getIconUrl.call(this, n);
        },
        _stripUrl: function(n) {
          var l = function(s, u, h) {
            var v = u.exec(s);
            return v && v[h];
          };
          return n = l(n, /^url\((['"])?(.+)\1\)$/, 2), n && l(n, /^(.*)marker-icon\.png$/, 1);
        },
        _detectIconPath: function() {
          var n = Pt("div", "leaflet-default-icon-path", document.body), l = il(n, "background-image") || il(n, "backgroundImage");
          if (document.body.removeChild(n), l = this._stripUrl(l), l)
            return l;
          var s = document.querySelector('link[href$="leaflet.css"]');
          return s ? s.href.substring(0, s.href.length - 11 - 1) : "";
        }
      }), Bs = tn.extend({
        initialize: function(n) {
          this._marker = n;
        },
        addHooks: function() {
          var n = this._marker._icon;
          this._draggable || (this._draggable = new He(n, n, !0)), this._draggable.on({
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
          }, this).disable(), this._marker._icon && $t(this._marker._icon, "leaflet-marker-draggable");
        },
        moved: function() {
          return this._draggable && this._draggable._moved;
        },
        _adjustPan: function(n) {
          var l = this._marker, s = l._map, u = this._marker.options.autoPanSpeed, h = this._marker.options.autoPanPadding, v = ri(l._icon), b = s.getPixelBounds(), M = s.getPixelOrigin(), B = ie(
            b.min._subtract(M).add(h),
            b.max._subtract(M).subtract(h)
          );
          if (!B.contains(v)) {
            var G = V(
              (Math.max(B.max.x, v.x) - B.max.x) / (b.max.x - B.max.x) - (Math.min(B.min.x, v.x) - B.min.x) / (b.min.x - B.min.x),
              (Math.max(B.max.y, v.y) - B.max.y) / (b.max.y - B.max.y) - (Math.min(B.min.y, v.y) - B.min.y) / (b.min.y - B.min.y)
            ).multiplyBy(u);
            s.panBy(G, { animate: !1 }), this._draggable._newPos._add(G), this._draggable._startPos._add(G), pe(l._icon, this._draggable._newPos), this._onDrag(n), this._panRequest = Yt(this._adjustPan.bind(this, n));
          }
        },
        _onDragStart: function() {
          this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
        },
        _onPreDrag: function(n) {
          this._marker.options.autoPan && (Xt(this._panRequest), this._panRequest = Yt(this._adjustPan.bind(this, n)));
        },
        _onDrag: function(n) {
          var l = this._marker, s = l._shadow, u = ri(l._icon), h = l._map.layerPointToLatLng(u);
          s && pe(s, u), l._latlng = h, n.latlng = h, n.oldLatLng = this._oldLatLng, l.fire("move", n).fire("drag", n);
        },
        _onDragEnd: function(n) {
          Xt(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", n);
        }
      }), no = hn.extend({
        // @section
        // @aka Marker options
        options: {
          // @option icon: Icon = *
          // Icon instance to use for rendering the marker.
          // See [Icon documentation](#L.Icon) for details on how to customize the marker icon.
          // If not specified, a common instance of `L.Icon.Default` is used.
          icon: new cl(),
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
          tt(this, l), this._latlng = I(n);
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
          return this._latlng = I(n), this.update(), this.fire("move", { oldLatLng: l, latlng: this._latlng });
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
          var n = this.options, l = "leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide"), s = n.icon.createIcon(this._icon), u = !1;
          s !== this._icon && (this._icon && this._removeIcon(), u = !0, n.title && (s.title = n.title), s.tagName === "IMG" && (s.alt = n.alt || "")), St(s, l), n.keyboard && (s.tabIndex = "0", s.setAttribute("role", "button")), this._icon = s, n.riseOnHover && this.on({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && pt(s, "focus", this._panOnFocus, this);
          var h = n.icon.createShadow(this._shadow), v = !1;
          h !== this._shadow && (this._removeShadow(), v = !0), h && (St(h, l), h.alt = ""), this._shadow = h, n.opacity < 1 && this._updateOpacity(), u && this.getPane().appendChild(this._icon), this._initInteraction(), h && v && this.getPane(n.shadowPane).appendChild(this._shadow);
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
          this._icon && pe(this._icon, n), this._shadow && pe(this._shadow, n), this._zIndex = n.y + this.options.zIndexOffset, this._resetZIndex();
        },
        _updateZIndex: function(n) {
          this._icon && (this._icon.style.zIndex = this._zIndex + n);
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center).round();
          this._setPos(l);
        },
        _initInteraction: function() {
          if (this.options.interactive && (St(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), Bs)) {
            var n = this.options.draggable;
            this.dragging && (n = this.dragging.enabled(), this.dragging.disable()), this.dragging = new Bs(this), n && this.dragging.enable();
          }
        },
        // @method setOpacity(opacity: Number): this
        // Changes the opacity of the marker.
        setOpacity: function(n) {
          return this.options.opacity = n, this._map && this._updateOpacity(), this;
        },
        _updateOpacity: function() {
          var n = this.options.opacity;
          this._icon && We(this._icon, n), this._shadow && We(this._shadow, n);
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
            var l = this.options.icon.options, s = l.iconSize ? V(l.iconSize) : V(0, 0), u = l.iconAnchor ? V(l.iconAnchor) : V(0, 0);
            n.panInside(this._latlng, {
              paddingTopLeft: u,
              paddingBottomRight: s.subtract(u)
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
      function Df(n, l) {
        return new no(n, l);
      }
      var ui = hn.extend({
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
          return tt(this, n), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && n && Object.prototype.hasOwnProperty.call(n, "weight") && this._updateBounds()), this;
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
      }), fa = ui.extend({
        // @section
        // @aka CircleMarker options
        options: {
          fill: !0,
          // @option radius: Number = 10
          // Radius of the circle marker, in pixels
          radius: 10
        },
        initialize: function(n, l) {
          tt(this, l), this._latlng = I(n), this._radius = this.options.radius;
        },
        // @method setLatLng(latLng: LatLng): this
        // Sets the position of a circle marker to a new location.
        setLatLng: function(n) {
          var l = this._latlng;
          return this._latlng = I(n), this.redraw(), this.fire("move", { oldLatLng: l, latlng: this._latlng });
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
          return ui.prototype.setStyle.call(this, n), this.setRadius(l), this;
        },
        _project: function() {
          this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds();
        },
        _updateBounds: function() {
          var n = this._radius, l = this._radiusY || n, s = this._clickTolerance(), u = [n + s, l + s];
          this._pxBounds = new Mt(this._point.subtract(u), this._point.add(u));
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
      function hl(n, l) {
        return new fa(n, l);
      }
      var mr = fa.extend({
        initialize: function(n, l, s) {
          if (typeof l == "number" && (l = _({}, s, { radius: l })), tt(this, l), this._latlng = I(n), isNaN(this.options.radius))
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
        setStyle: ui.prototype.setStyle,
        _project: function() {
          var n = this._latlng.lng, l = this._latlng.lat, s = this._map, u = s.options.crs;
          if (u.distance === Et.distance) {
            var h = Math.PI / 180, v = this._mRadius / Et.R / h, b = s.project([l + v, n]), M = s.project([l - v, n]), B = b.add(M).divideBy(2), G = s.unproject(B).lat, F = Math.acos((Math.cos(v * h) - Math.sin(l * h) * Math.sin(G * h)) / (Math.cos(l * h) * Math.cos(G * h))) / h;
            (isNaN(F) || F === 0) && (F = v / Math.cos(Math.PI / 180 * l)), this._point = B.subtract(s.getPixelOrigin()), this._radius = isNaN(F) ? 0 : B.x - s.project([G, n - F]).x, this._radiusY = B.y - b.y;
          } else {
            var vt = u.unproject(u.project(this._latlng).subtract([this._mRadius, 0]));
            this._point = s.latLngToLayerPoint(this._latlng), this._radius = this._point.x - s.latLngToLayerPoint(vt).x;
          }
          this._updateBounds();
        }
      });
      function Zs(n, l, s) {
        return new mr(n, l, s);
      }
      var Rn = ui.extend({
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
          tt(this, l), this._setLatLngs(n);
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
          for (var l = 1 / 0, s = null, u = fl, h, v, b = 0, M = this._parts.length; b < M; b++)
            for (var B = this._parts[b], G = 1, F = B.length; G < F; G++) {
              h = B[G - 1], v = B[G];
              var vt = u(n, h, v, !0);
              vt < l && (l = vt, s = u(n, h, v));
            }
          return s && (s.distance = Math.sqrt(l)), s;
        },
        // @method getCenter(): LatLng
        // Returns the center ([centroid](https://en.wikipedia.org/wiki/Centroid)) of the polyline.
        getCenter: function() {
          if (!this._map)
            throw new Error("Must add layer to map before using getCenter()");
          return Ds(this._defaultShape(), this._map.options.crs);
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
          return l = l || this._defaultShape(), n = I(n), l.push(n), this._bounds.extend(n), this.redraw();
        },
        _setLatLngs: function(n) {
          this._bounds = new re(), this._latlngs = this._convertLatLngs(n);
        },
        _defaultShape: function() {
          return cn(this._latlngs) ? this._latlngs : this._latlngs[0];
        },
        // recursively convert latlngs input into actual LatLng instances; calculate bounds along the way
        _convertLatLngs: function(n) {
          for (var l = [], s = cn(n), u = 0, h = n.length; u < h; u++)
            s ? (l[u] = I(n[u]), this._bounds.extend(l[u])) : l[u] = this._convertLatLngs(n[u]);
          return l;
        },
        _project: function() {
          var n = new Mt();
          this._rings = [], this._projectLatlngs(this._latlngs, this._rings, n), this._bounds.isValid() && n.isValid() && (this._rawPxBounds = n, this._updateBounds());
        },
        _updateBounds: function() {
          var n = this._clickTolerance(), l = new D(n, n);
          this._rawPxBounds && (this._pxBounds = new Mt([
            this._rawPxBounds.min.subtract(l),
            this._rawPxBounds.max.add(l)
          ]));
        },
        // recursively turns latlngs into a set of rings with projected coordinates
        _projectLatlngs: function(n, l, s) {
          var u = n[0] instanceof H, h = n.length, v, b;
          if (u) {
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
            var l = this._parts, s, u, h, v, b, M, B;
            for (s = 0, h = 0, v = this._rings.length; s < v; s++)
              for (B = this._rings[s], u = 0, b = B.length; u < b - 1; u++)
                M = to(B[u], B[u + 1], n, u, !0), M && (l[h] = l[h] || [], l[h].push(M[0]), (M[1] !== B[u + 1] || u === b - 2) && (l[h].push(M[1]), h++));
          }
        },
        // simplify each clipped part of the polyline for performance
        _simplifyPoints: function() {
          for (var n = this._parts, l = this.options.smoothFactor, s = 0, u = n.length; s < u; s++)
            n[s] = Wl(n[s], l);
        },
        _update: function() {
          this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath());
        },
        _updatePath: function() {
          this._renderer._updatePoly(this);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n, l) {
          var s, u, h, v, b, M, B = this._clickTolerance();
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (s = 0, v = this._parts.length; s < v; s++)
            for (M = this._parts[s], u = 0, b = M.length, h = b - 1; u < b; h = u++)
              if (!(!l && u === 0) && ra(n, M[h], M[u]) <= B)
                return !0;
          return !1;
        }
      });
      function Us(n, l) {
        return new Rn(n, l);
      }
      Rn._flat = fr;
      var Ci = Rn.extend({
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
          return oa(this._defaultShape(), this._map.options.crs);
        },
        _convertLatLngs: function(n) {
          var l = Rn.prototype._convertLatLngs.call(this, n), s = l.length;
          return s >= 2 && l[0] instanceof H && l[0].equals(l[s - 1]) && l.pop(), l;
        },
        _setLatLngs: function(n) {
          Rn.prototype._setLatLngs.call(this, n), cn(this._latlngs) && (this._latlngs = [this._latlngs]);
        },
        _defaultShape: function() {
          return cn(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0];
        },
        _clipPoints: function() {
          var n = this._renderer._bounds, l = this.options.weight, s = new D(l, l);
          if (n = new Mt(n.min.subtract(s), n.max.add(s)), this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(n))) {
            if (this.options.noClip) {
              this._parts = this._rings;
              return;
            }
            for (var u = 0, h = this._rings.length, v; u < h; u++)
              v = ul(this._rings[u], n, !0), v.length && this._parts.push(v);
          }
        },
        _updatePath: function() {
          this._renderer._updatePoly(this, !0);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n) {
          var l = !1, s, u, h, v, b, M, B, G;
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (v = 0, B = this._parts.length; v < B; v++)
            for (s = this._parts[v], b = 0, G = s.length, M = G - 1; b < G; M = b++)
              u = s[b], h = s[M], u.y > n.y != h.y > n.y && n.x < (h.x - u.x) * (n.y - u.y) / (h.y - u.y) + u.x && (l = !l);
          return l || Rn.prototype._containsPoint.call(this, n, !0);
        }
      });
      function Hs(n, l) {
        return new Ci(n, l);
      }
      var Ve = Jn.extend({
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
          tt(this, l), this._layers = {}, n && this.addData(n);
        },
        // @method addData( <GeoJSON> data ): this
        // Adds a GeoJSON object to the layer.
        addData: function(n) {
          var l = ft(n) ? n : n.features, s, u, h;
          if (l) {
            for (s = 0, u = l.length; s < u; s++)
              h = l[s], (h.geometries || h.geometry || h.features || h.coordinates) && this.addData(h);
            return this;
          }
          var v = this.options;
          if (v.filter && !v.filter(n))
            return this;
          var b = io(n, v);
          return b ? (b.feature = lo(n), b.defaultOptions = b.options, this.resetStyle(b), v.onEachFeature && v.onEachFeature(n, b), this.addLayer(b)) : this;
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
      function io(n, l) {
        var s = n.type === "Feature" ? n.geometry : n, u = s ? s.coordinates : null, h = [], v = l && l.pointToLayer, b = l && l.coordsToLatLng || pr, M, B, G, F;
        if (!u && !s)
          return null;
        switch (s.type) {
          case "Point":
            return M = b(u), js(v, n, M, l);
          case "MultiPoint":
            for (G = 0, F = u.length; G < F; G++)
              M = b(u[G]), h.push(js(v, n, M, l));
            return new Jn(h);
          case "LineString":
          case "MultiLineString":
            return B = dl(u, s.type === "LineString" ? 0 : 1, b), new Rn(B, l);
          case "Polygon":
          case "MultiPolygon":
            return B = dl(u, s.type === "Polygon" ? 1 : 2, b), new Ci(B, l);
          case "GeometryCollection":
            for (G = 0, F = s.geometries.length; G < F; G++) {
              var vt = io({
                geometry: s.geometries[G],
                type: "Feature",
                properties: n.properties
              }, l);
              vt && h.push(vt);
            }
            return new Jn(h);
          case "FeatureCollection":
            for (G = 0, F = s.features.length; G < F; G++) {
              var Tt = io(s.features[G], l);
              Tt && h.push(Tt);
            }
            return new Jn(h);
          default:
            throw new Error("Invalid GeoJSON object.");
        }
      }
      function js(n, l, s, u) {
        return n ? n(l, s) : new no(s, u && u.markersInheritOptions && u);
      }
      function pr(n) {
        return new H(n[1], n[0], n[2]);
      }
      function dl(n, l, s) {
        for (var u = [], h = 0, v = n.length, b; h < v; h++)
          b = l ? dl(n[h], l - 1, s) : (s || pr)(n[h]), u.push(b);
        return u;
      }
      function ao(n, l) {
        return n = I(n), n.alt !== void 0 ? [j(n.lng, l), j(n.lat, l), j(n.alt, l)] : [j(n.lng, l), j(n.lat, l)];
      }
      function fi(n, l, s, u) {
        for (var h = [], v = 0, b = n.length; v < b; v++)
          h.push(l ? fi(n[v], cn(n[v]) ? 0 : l - 1, s, u) : ao(n[v], u));
        return !l && s && h.length > 0 && h.push(h[0].slice()), h;
      }
      function Bn(n, l) {
        return n.feature ? _({}, n.feature, { geometry: l }) : lo(l);
      }
      function lo(n) {
        return n.type === "Feature" || n.type === "FeatureCollection" ? n : {
          type: "Feature",
          properties: {},
          geometry: n
        };
      }
      var ca = {
        toGeoJSON: function(n) {
          return Bn(this, {
            type: "Point",
            coordinates: ao(this.getLatLng(), n)
          });
        }
      };
      no.include(ca), mr.include(ca), fa.include(ca), Rn.include({
        toGeoJSON: function(n) {
          var l = !cn(this._latlngs), s = fi(this._latlngs, l ? 1 : 0, !1, n);
          return Bn(this, {
            type: (l ? "Multi" : "") + "LineString",
            coordinates: s
          });
        }
      }), Ci.include({
        toGeoJSON: function(n) {
          var l = !cn(this._latlngs), s = l && !cn(this._latlngs[0]), u = fi(this._latlngs, s ? 2 : l ? 1 : 0, !0, n);
          return l || (u = [u]), Bn(this, {
            type: (s ? "Multi" : "") + "Polygon",
            coordinates: u
          });
        }
      }), sa.include({
        toMultiPoint: function(n) {
          var l = [];
          return this.eachLayer(function(s) {
            l.push(s.toGeoJSON(n).geometry.coordinates);
          }), Bn(this, {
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
          var s = l === "GeometryCollection", u = [];
          return this.eachLayer(function(h) {
            if (h.toGeoJSON) {
              var v = h.toGeoJSON(n);
              if (s)
                u.push(v.geometry);
              else {
                var b = lo(v);
                b.type === "FeatureCollection" ? u.push.apply(u, b.features) : u.push(b);
              }
            }
          }), s ? Bn(this, {
            geometries: u,
            type: "GeometryCollection"
          }) : {
            type: "FeatureCollection",
            features: u
          };
        }
      });
      function gr(n, l) {
        return new Ve(n, l);
      }
      var Ps = gr, ha = hn.extend({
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
          this._url = n, this._bounds = S(l), tt(this, s);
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
          return this._map && Xn(this._image), this;
        },
        // @method bringToBack(): this
        // Brings the layer to the bottom of all overlays.
        bringToBack: function() {
          return this._map && on(this._image), this;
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
          var n = this._url.tagName === "IMG", l = this._image = n ? this._url : Pt("img");
          if (St(l, "leaflet-image-layer"), this._zoomAnimated && St(l, "leaflet-zoom-animated"), this.options.className && St(l, this.options.className), l.onselectstart = w, l.onmousemove = w, l.onload = z(this.fire, this, "load"), l.onerror = z(this._overlayOnError, this, "error"), (this.options.crossOrigin || this.options.crossOrigin === "") && (l.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), n) {
            this._url = l.src;
            return;
          }
          l.src = this._url, l.alt = this.options.alt;
        },
        _animateZoom: function(n) {
          var l = this._map.getZoomScale(n.zoom), s = this._map._latLngBoundsToNewLayerBounds(this._bounds, n.zoom, n.center).min;
          rn(this._image, s, l);
        },
        _reset: function() {
          var n = this._image, l = new Mt(
            this._map.latLngToLayerPoint(this._bounds.getNorthWest()),
            this._map.latLngToLayerPoint(this._bounds.getSouthEast())
          ), s = l.getSize();
          pe(n, l.min), n.style.width = s.x + "px", n.style.height = s.y + "px";
        },
        _updateOpacity: function() {
          We(this._image, this.options.opacity);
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
      }), vr = function(n, l, s) {
        return new ha(n, l, s);
      }, _r = ha.extend({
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
          var n = this._url.tagName === "VIDEO", l = this._image = n ? this._url : Pt("video");
          if (St(l, "leaflet-image-layer"), this._zoomAnimated && St(l, "leaflet-zoom-animated"), this.options.className && St(l, this.options.className), l.onselectstart = w, l.onmousemove = w, l.onloadeddata = z(this.fire, this, "load"), n) {
            for (var s = l.getElementsByTagName("source"), u = [], h = 0; h < s.length; h++)
              u.push(s[h].src);
            this._url = s.length > 0 ? u : [l.src];
            return;
          }
          ft(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(l.style, "objectFit") && (l.style.objectFit = "fill"), l.autoplay = !!this.options.autoplay, l.loop = !!this.options.loop, l.muted = !!this.options.muted, l.playsInline = !!this.options.playsInline;
          for (var v = 0; v < this._url.length; v++) {
            var b = Pt("source");
            b.src = this._url[v], l.appendChild(b);
          }
        }
        // @method getElement(): HTMLVideoElement
        // Returns the instance of [`HTMLVideoElement`](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement)
        // used by this overlay.
      });
      function ks(n, l, s) {
        return new _r(n, l, s);
      }
      var yr = ha.extend({
        _initImage: function() {
          var n = this._image = this._url;
          St(n, "leaflet-image-layer"), this._zoomAnimated && St(n, "leaflet-zoom-animated"), this.options.className && St(n, this.options.className), n.onselectstart = w, n.onmousemove = w;
        }
        // @method getElement(): SVGElement
        // Returns the instance of [`SVGElement`](https://developer.mozilla.org/docs/Web/API/SVGElement)
        // used by this overlay.
      });
      function Rf(n, l, s) {
        return new yr(n, l, s);
      }
      var Zn = hn.extend({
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
          n && (n instanceof H || ft(n)) ? (this._latlng = I(n), tt(this, l)) : (tt(this, n), this._source = l), this.options.content && (this._content = this.options.content);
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
          this._zoomAnimated = n._zoomAnimated, this._container || this._initLayout(), n._fadeAnimated && We(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), n._fadeAnimated && We(this._container, 1), this.bringToFront(), this.options.interactive && (St(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
        },
        onRemove: function(n) {
          n._fadeAnimated ? (We(this._container, 0), this._removeTimeout = setTimeout(z(It, void 0, this._container), 200)) : It(this._container), this.options.interactive && ($t(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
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
          return this._latlng = I(n), this._map && (this._updatePosition(), this._adjustPan()), this;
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
          return this._map && Xn(this._container), this;
        },
        // @method bringToBack: this
        // Brings this overlay to the back of other overlays (in the same map pane).
        bringToBack: function() {
          return this._map && on(this._container), this;
        },
        // prepare bound overlay to open: update latlng pos / content source (for FeatureGroup)
        _prepareOpen: function(n) {
          var l = this._source;
          if (!l._map)
            return !1;
          if (l instanceof Jn) {
            l = null;
            var s = this._source._layers;
            for (var u in s)
              if (s[u]._map) {
                l = s[u];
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
            var n = this._map.latLngToLayerPoint(this._latlng), l = V(this.options.offset), s = this._getAnchor();
            this._zoomAnimated ? pe(this._container, n.add(s)) : l = l.add(n).add(s);
            var u = this._containerBottom = -l.y, h = this._containerLeft = -Math.round(this._containerWidth / 2) + l.x;
            this._container.style.bottom = u + "px", this._container.style.left = h + "px";
          }
        },
        _getAnchor: function() {
          return [0, 0];
        }
      });
      Ot.include({
        _initOverlay: function(n, l, s, u) {
          var h = l;
          return h instanceof n || (h = new n(u).setContent(l)), s && h.setLatLng(s), h;
        }
      }), hn.include({
        _initOverlay: function(n, l, s, u) {
          var h = s;
          return h instanceof n ? (tt(h, u), h._source = this) : (h = l && !u ? l : new n(u, this), h.setContent(s)), h;
        }
      });
      var oo = Zn.extend({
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
          Zn.prototype.onAdd.call(this, n), n.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, !0), this._source instanceof ui || this._source.on("preclick", fn));
        },
        onRemove: function(n) {
          Zn.prototype.onRemove.call(this, n), n.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, !0), this._source instanceof ui || this._source.off("preclick", fn));
        },
        getEvents: function() {
          var n = Zn.prototype.getEvents.call(this);
          return (this.options.closeOnClick !== void 0 ? this.options.closeOnClick : this._map.options.closePopupOnClick) && (n.preclick = this.close), this.options.keepInView && (n.moveend = this._adjustPan), n;
        },
        _initLayout: function() {
          var n = "leaflet-popup", l = this._container = Pt(
            "div",
            n + " " + (this.options.className || "") + " leaflet-zoom-animated"
          ), s = this._wrapper = Pt("div", n + "-content-wrapper", l);
          if (this._contentNode = Pt("div", n + "-content", s), ia(l), ar(this._contentNode), pt(l, "contextmenu", fn), this._tipContainer = Pt("div", n + "-tip-container", l), this._tip = Pt("div", n + "-tip", this._tipContainer), this.options.closeButton) {
            var u = this._closeButton = Pt("a", n + "-close-button", l);
            u.setAttribute("role", "button"), u.setAttribute("aria-label", "Close popup"), u.href = "#close", u.innerHTML = '<span aria-hidden="true">&#215;</span>', pt(u, "click", function(h) {
              Se(h), this.close();
            }, this);
          }
        },
        _updateLayout: function() {
          var n = this._contentNode, l = n.style;
          l.width = "", l.whiteSpace = "nowrap";
          var s = n.offsetWidth;
          s = Math.min(s, this.options.maxWidth), s = Math.max(s, this.options.minWidth), l.width = s + 1 + "px", l.whiteSpace = "", l.height = "";
          var u = n.offsetHeight, h = this.options.maxHeight, v = "leaflet-popup-scrolled";
          h && u > h ? (l.height = h + "px", St(n, v)) : $t(n, v), this._containerWidth = this._container.offsetWidth;
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center), s = this._getAnchor();
          pe(this._container, l.add(s));
        },
        _adjustPan: function() {
          if (this.options.autoPan) {
            if (this._map._panAnim && this._map._panAnim.stop(), this._autopanning) {
              this._autopanning = !1;
              return;
            }
            var n = this._map, l = parseInt(il(this._container, "marginBottom"), 10) || 0, s = this._container.offsetHeight + l, u = this._containerWidth, h = new D(this._containerLeft, -s - this._containerBottom);
            h._add(ri(this._container));
            var v = n.layerPointToContainerPoint(h), b = V(this.options.autoPanPadding), M = V(this.options.autoPanPaddingTopLeft || b), B = V(this.options.autoPanPaddingBottomRight || b), G = n.getSize(), F = 0, vt = 0;
            v.x + u + B.x > G.x && (F = v.x + u - G.x + B.x), v.x - F - M.x < 0 && (F = v.x - M.x), v.y + s + B.y > G.y && (vt = v.y + s - G.y + B.y), v.y - vt - M.y < 0 && (vt = v.y - M.y), (F || vt) && (this.options.keepInView && (this._autopanning = !0), n.fire("autopanstart").panBy([F, vt]));
          }
        },
        _getAnchor: function() {
          return V(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
        }
      }), Bf = function(n, l) {
        return new oo(n, l);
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
          return this._initOverlay(oo, n, l, s).openOn(this), this;
        },
        // @method closePopup(popup?: Popup): this
        // Closes the popup previously opened with [openPopup](#map-openpopup) (or the given one).
        closePopup: function(n) {
          return n = arguments.length ? n : this._popup, n && n.close(), this;
        }
      }), hn.include({
        // @method bindPopup(content: String|HTMLElement|Function|Popup, options?: Popup options): this
        // Binds a popup to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindPopup: function(n, l) {
          return this._popup = this._initOverlay(oo, this._popup, n, l), this._popupHandlersAdded || (this.on({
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
          return this._popup && (this instanceof Jn || (this._popup._source = this), this._popup._prepareOpen(n || this._latlng) && this._popup.openOn(this._map)), this;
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
            Qn(n);
            var l = n.layer || n.target;
            if (this._popup._source === l && !(l instanceof ui)) {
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
      var ro = Zn.extend({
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
          this._contentNode = this._container = Pt("div", l), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + U(this));
        },
        _updateLayout: function() {
        },
        _adjustPan: function() {
        },
        _setPosition: function(n) {
          var l, s, u = this._map, h = this._container, v = u.latLngToContainerPoint(u.getCenter()), b = u.layerPointToContainerPoint(n), M = this.options.direction, B = h.offsetWidth, G = h.offsetHeight, F = V(this.options.offset), vt = this._getAnchor();
          M === "top" ? (l = B / 2, s = G) : M === "bottom" ? (l = B / 2, s = 0) : M === "center" ? (l = B / 2, s = G / 2) : M === "right" ? (l = 0, s = G / 2) : M === "left" ? (l = B, s = G / 2) : b.x < v.x ? (M = "right", l = 0, s = G / 2) : (M = "left", l = B + (F.x + vt.x) * 2, s = G / 2), n = n.subtract(V(l, s, !0)).add(F).add(vt), $t(h, "leaflet-tooltip-right"), $t(h, "leaflet-tooltip-left"), $t(h, "leaflet-tooltip-top"), $t(h, "leaflet-tooltip-bottom"), St(h, "leaflet-tooltip-" + M), pe(h, n);
        },
        _updatePosition: function() {
          var n = this._map.latLngToLayerPoint(this._latlng);
          this._setPosition(n);
        },
        setOpacity: function(n) {
          this.options.opacity = n, this._container && We(this._container, n);
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center);
          this._setPosition(l);
        },
        _getAnchor: function() {
          return V(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
        }
      }), en = function(n, l) {
        return new ro(n, l);
      };
      Ot.include({
        // @method openTooltip(tooltip: Tooltip): this
        // Opens the specified tooltip.
        // @alternative
        // @method openTooltip(content: String|HTMLElement, latlng: LatLng, options?: Tooltip options): this
        // Creates a tooltip with the specified content and options and open it.
        openTooltip: function(n, l, s) {
          return this._initOverlay(ro, n, l, s).openOn(this), this;
        },
        // @method closeTooltip(tooltip: Tooltip): this
        // Closes the tooltip given as parameter.
        closeTooltip: function(n) {
          return n.close(), this;
        }
      }), hn.include({
        // @method bindTooltip(content: String|HTMLElement|Function|Tooltip, options?: Tooltip options): this
        // Binds a tooltip to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindTooltip: function(n, l) {
          return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(ro, this._tooltip, n, l), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this;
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
          return this._tooltip && (this instanceof Jn || (this._tooltip._source = this), this._tooltip._prepareOpen(n) && (this._tooltip.openOn(this._map), this.getElement ? this._setAriaDescribedByOnLayer(this) : this.eachLayer && this.eachLayer(this._setAriaDescribedByOnLayer, this))), this;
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
          l && (pt(l, "focus", function() {
            this._tooltip._source = n, this.openTooltip();
          }, this), pt(l, "blur", this.closeTooltip, this));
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
          var l = n.latlng, s, u;
          this._tooltip.options.sticky && n.originalEvent && (s = this._map.mouseEventToContainerPoint(n.originalEvent), u = this._map.containerPointToLayerPoint(s), l = this._map.layerPointToLatLng(u)), this._tooltip.setLatLng(l);
        }
      });
      var da = ua.extend({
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
          if (s.html instanceof Element ? (Ai(l), l.appendChild(s.html)) : l.innerHTML = s.html !== !1 ? s.html : "", s.bgPos) {
            var u = V(s.bgPos);
            l.style.backgroundPosition = -u.x + "px " + -u.y + "px";
          }
          return this._setIconStyles(l, "icon"), l;
        },
        createShadow: function() {
          return null;
        }
      });
      function br(n) {
        return new da(n);
      }
      ua.Default = cl;
      var ma = hn.extend({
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
          updateWhenIdle: rt.mobile,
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
          tt(this, n);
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
          return this._map && (Xn(this._container), this._setAutoZIndex(Math.max)), this;
        },
        // @method bringToBack: this
        // Brings the tile layer to the bottom of all tile layers.
        bringToBack: function() {
          return this._map && (on(this._container), this._setAutoZIndex(Math.min)), this;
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
          return this.options.updateWhenIdle || (this._onMove || (this._onMove = Y(this._onMoveEnd, this.options.updateInterval, this)), n.move = this._onMove), this._zoomAnimated && (n.zoomanim = this._animateZoom), n;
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
          return n instanceof D ? n : new D(n, n);
        },
        _updateZIndex: function() {
          this._container && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._container.style.zIndex = this.options.zIndex);
        },
        _setAutoZIndex: function(n) {
          for (var l = this.getPane().children, s = -n(-1 / 0, 1 / 0), u = 0, h = l.length, v; u < h; u++)
            v = l[u].style.zIndex, l[u] !== this._container && v && (s = n(s, +v));
          isFinite(s) && (this.options.zIndex = s + n(-1, 1), this._updateZIndex());
        },
        _updateOpacity: function() {
          if (this._map && !rt.ielt9) {
            We(this._container, this.options.opacity);
            var n = +/* @__PURE__ */ new Date(), l = !1, s = !1;
            for (var u in this._tiles) {
              var h = this._tiles[u];
              if (!(!h.current || !h.loaded)) {
                var v = Math.min(1, (n - h.loaded) / 200);
                We(h.el, v), v < 1 ? l = !0 : (h.active ? s = !0 : this._onOpaqueTile(h), h.active = !0);
              }
            }
            s && !this._noPrune && this._pruneTiles(), l && (Xt(this._fadeFrame), this._fadeFrame = Yt(this._updateOpacity, this));
          }
        },
        _onOpaqueTile: w,
        _initContainer: function() {
          this._container || (this._container = Pt("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container));
        },
        _updateLevels: function() {
          var n = this._tileZoom, l = this.options.maxZoom;
          if (n !== void 0) {
            for (var s in this._levels)
              s = Number(s), this._levels[s].el.children.length || s === n ? (this._levels[s].el.style.zIndex = l - Math.abs(n - s), this._onUpdateLevel(s)) : (It(this._levels[s].el), this._removeTilesAtZoom(s), this._onRemoveLevel(s), delete this._levels[s]);
            var u = this._levels[n], h = this._map;
            return u || (u = this._levels[n] = {}, u.el = Pt("div", "leaflet-tile-container leaflet-zoom-animated", this._container), u.el.style.zIndex = l, u.origin = h.project(h.unproject(h.getPixelOrigin()), n).round(), u.zoom = n, this._setZoomTransform(u, h.getCenter(), h.getZoom()), w(u.el.offsetWidth), this._onCreateLevel(u)), this._level = u, u;
          }
        },
        _onUpdateLevel: w,
        _onRemoveLevel: w,
        _onCreateLevel: w,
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
                var u = l.coords;
                this._retainParent(u.x, u.y, u.z, u.z - 5) || this._retainChildren(u.x, u.y, u.z, u.z + 2);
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
        _retainParent: function(n, l, s, u) {
          var h = Math.floor(n / 2), v = Math.floor(l / 2), b = s - 1, M = new D(+h, +v);
          M.z = +b;
          var B = this._tileCoordsToKey(M), G = this._tiles[B];
          return G && G.active ? (G.retain = !0, !0) : (G && G.loaded && (G.retain = !0), b > u ? this._retainParent(h, v, b, u) : !1);
        },
        _retainChildren: function(n, l, s, u) {
          for (var h = 2 * n; h < 2 * n + 2; h++)
            for (var v = 2 * l; v < 2 * l + 2; v++) {
              var b = new D(h, v);
              b.z = s + 1;
              var M = this._tileCoordsToKey(b), B = this._tiles[M];
              if (B && B.active) {
                B.retain = !0;
                continue;
              } else B && B.loaded && (B.retain = !0);
              s + 1 < u && this._retainChildren(h, v, s + 1, u);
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
        _setView: function(n, l, s, u) {
          var h = Math.round(l);
          this.options.maxZoom !== void 0 && h > this.options.maxZoom || this.options.minZoom !== void 0 && h < this.options.minZoom ? h = void 0 : h = this._clampZoom(h);
          var v = this.options.updateWhenZooming && h !== this._tileZoom;
          (!u || v) && (this._tileZoom = h, this._abortLoading && this._abortLoading(), this._updateLevels(), this._resetGrid(), h !== void 0 && this._update(n), s || this._pruneTiles(), this._noPrune = !!s), this._setZoomTransforms(n, l);
        },
        _setZoomTransforms: function(n, l) {
          for (var s in this._levels)
            this._setZoomTransform(this._levels[s], n, l);
        },
        _setZoomTransform: function(n, l, s) {
          var u = this._map.getZoomScale(s, n.zoom), h = n.origin.multiplyBy(u).subtract(this._map._getNewPixelOrigin(l, s)).round();
          rt.any3d ? rn(n.el, h, u) : pe(n.el, h);
        },
        _resetGrid: function() {
          var n = this._map, l = n.options.crs, s = this._tileSize = this.getTileSize(), u = this._tileZoom, h = this._map.getPixelWorldBounds(this._tileZoom);
          h && (this._globalTileRange = this._pxBoundsToTileRange(h)), this._wrapX = l.wrapLng && !this.options.noWrap && [
            Math.floor(n.project([0, l.wrapLng[0]], u).x / s.x),
            Math.ceil(n.project([0, l.wrapLng[1]], u).x / s.y)
          ], this._wrapY = l.wrapLat && !this.options.noWrap && [
            Math.floor(n.project([l.wrapLat[0], 0], u).y / s.x),
            Math.ceil(n.project([l.wrapLat[1], 0], u).y / s.y)
          ];
        },
        _onMoveEnd: function() {
          !this._map || this._map._animatingZoom || this._update();
        },
        _getTiledPixelBounds: function(n) {
          var l = this._map, s = l._animatingZoom ? Math.max(l._animateToZoom, l.getZoom()) : l.getZoom(), u = l.getZoomScale(s, this._tileZoom), h = l.project(n, this._tileZoom).floor(), v = l.getSize().divideBy(u * 2);
          return new Mt(h.subtract(v), h.add(v));
        },
        // Private method to load tiles in the grid's active zoom level according to map bounds
        _update: function(n) {
          var l = this._map;
          if (l) {
            var s = this._clampZoom(l.getZoom());
            if (n === void 0 && (n = l.getCenter()), this._tileZoom !== void 0) {
              var u = this._getTiledPixelBounds(n), h = this._pxBoundsToTileRange(u), v = h.getCenter(), b = [], M = this.options.keepBuffer, B = new Mt(
                h.getBottomLeft().subtract([M, -M]),
                h.getTopRight().add([M, -M])
              );
              if (!(isFinite(h.min.x) && isFinite(h.min.y) && isFinite(h.max.x) && isFinite(h.max.y)))
                throw new Error("Attempted to load an infinite number of tiles");
              for (var G in this._tiles) {
                var F = this._tiles[G].coords;
                (F.z !== this._tileZoom || !B.contains(new D(F.x, F.y))) && (this._tiles[G].current = !1);
              }
              if (Math.abs(s - this._tileZoom) > 1) {
                this._setView(n, s);
                return;
              }
              for (var vt = h.min.y; vt <= h.max.y; vt++)
                for (var Tt = h.min.x; Tt <= h.max.x; Tt++) {
                  var Ne = new D(Tt, vt);
                  if (Ne.z = this._tileZoom, !!this._isValidTile(Ne)) {
                    var ce = this._tiles[this._tileCoordsToKey(Ne)];
                    ce ? ce.current = !0 : b.push(Ne);
                  }
                }
              if (b.sort(function(Qe, be) {
                return Qe.distanceTo(v) - be.distanceTo(v);
              }), b.length !== 0) {
                this._loading || (this._loading = !0, this.fire("loading"));
                var Oe = document.createDocumentFragment();
                for (Tt = 0; Tt < b.length; Tt++)
                  this._addTile(b[Tt], Oe);
                this._level.el.appendChild(Oe);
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
          var u = this._tileCoordsToBounds(n);
          return S(this.options.bounds).overlaps(u);
        },
        _keyToBounds: function(n) {
          return this._tileCoordsToBounds(this._keyToTileCoords(n));
        },
        _tileCoordsToNwSe: function(n) {
          var l = this._map, s = this.getTileSize(), u = n.scaleBy(s), h = u.add(s), v = l.unproject(u, n.z), b = l.unproject(h, n.z);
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
          var l = n.split(":"), s = new D(+l[0], +l[1]);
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
          n.style.width = l.x + "px", n.style.height = l.y + "px", n.onselectstart = w, n.onmousemove = w, rt.ielt9 && this.options.opacity < 1 && We(n, this.options.opacity);
        },
        _addTile: function(n, l) {
          var s = this._getTilePos(n), u = this._tileCoordsToKey(n), h = this.createTile(this._wrapCoords(n), z(this._tileReady, this, n));
          this._initTile(h), this.createTile.length < 2 && Yt(z(this._tileReady, this, n, null, h)), pe(h, s), this._tiles[u] = {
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
          var u = this._tileCoordsToKey(n);
          s = this._tiles[u], s && (s.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? (We(s.el, 0), Xt(this._fadeFrame), this._fadeFrame = Yt(this._updateOpacity, this)) : (s.active = !0, this._pruneTiles()), l || (St(s.el, "leaflet-tile-loaded"), this.fire("tileload", {
            tile: s.el,
            coords: n
          })), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), rt.ielt9 || !this._map._fadeAnimated ? Yt(this._pruneTiles, this) : setTimeout(z(this._pruneTiles, this), 250)));
        },
        _getTilePos: function(n) {
          return n.scaleBy(this.getTileSize()).subtract(this._level.origin);
        },
        _wrapCoords: function(n) {
          var l = new D(
            this._wrapX ? k(n.x, this._wrapX) : n.x,
            this._wrapY ? k(n.y, this._wrapY) : n.y
          );
          return l.z = n.z, l;
        },
        _pxBoundsToTileRange: function(n) {
          var l = this.getTileSize();
          return new Mt(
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
      function qs(n) {
        return new ma(n);
      }
      var Li = ma.extend({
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
          this._url = n, l = tt(this, l), l.detectRetina && rt.retina && l.maxZoom > 0 ? (l.tileSize = Math.floor(l.tileSize / 2), l.zoomReverse ? (l.zoomOffset--, l.minZoom = Math.min(l.maxZoom, l.minZoom + 1)) : (l.zoomOffset++, l.maxZoom = Math.max(l.minZoom, l.maxZoom - 1)), l.minZoom = Math.max(0, l.minZoom)) : l.zoomReverse ? l.minZoom = Math.min(l.maxZoom, l.minZoom) : l.maxZoom = Math.max(l.minZoom, l.maxZoom), typeof l.subdomains == "string" && (l.subdomains = l.subdomains.split("")), this.on("tileunload", this._onTileRemove);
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
          return pt(s, "load", z(this._tileOnLoad, this, l, s)), pt(s, "error", z(this._tileOnError, this, l, s)), (this.options.crossOrigin || this.options.crossOrigin === "") && (s.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (s.referrerPolicy = this.options.referrerPolicy), s.alt = "", s.src = this.getTileUrl(n), s;
        },
        // @section Extension methods
        // @uninheritable
        // Layers extending `TileLayer` might reimplement the following method.
        // @method getTileUrl(coords: Object): String
        // Called only internally, returns the URL for a tile given its coordinates.
        // Classes extending `TileLayer` can override this function to provide custom tile URL naming schemes.
        getTileUrl: function(n) {
          var l = {
            r: rt.retina ? "@2x" : "",
            s: this._getSubdomain(n),
            x: n.x,
            y: n.y,
            z: this._getZoomForUrl()
          };
          if (this._map && !this._map.options.crs.infinite) {
            var s = this._globalTileRange.max.y - n.y;
            this.options.tms && (l.y = s), l["-y"] = s;
          }
          return yt(this._url, _(l, this.options));
        },
        _tileOnLoad: function(n, l) {
          rt.ielt9 ? setTimeout(z(n, this, null, l), 0) : n(null, l);
        },
        _tileOnError: function(n, l, s) {
          var u = this.options.errorTileUrl;
          u && l.getAttribute("src") !== u && (l.src = u), n(s, l);
        },
        _onTileRemove: function(n) {
          n.tile.onload = null;
        },
        _getZoomForUrl: function() {
          var n = this._tileZoom, l = this.options.maxZoom, s = this.options.zoomReverse, u = this.options.zoomOffset;
          return s && (n = l - n), n + u;
        },
        _getSubdomain: function(n) {
          var l = Math.abs(n.x + n.y) % this.options.subdomains.length;
          return this.options.subdomains[l];
        },
        // stops loading all tiles in the background layer
        _abortLoading: function() {
          var n, l;
          for (n in this._tiles)
            if (this._tiles[n].coords.z !== this._tileZoom && (l = this._tiles[n].el, l.onload = w, l.onerror = w, !l.complete)) {
              l.src = xt;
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
            return l.el.setAttribute("src", xt), ma.prototype._removeTile.call(this, n);
        },
        _tileReady: function(n, l, s) {
          if (!(!this._map || s && s.getAttribute("src") === xt))
            return ma.prototype._tileReady.call(this, n, l, s);
        }
      });
      function xr(n, l) {
        return new Li(n, l);
      }
      var so = Li.extend({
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
          for (var u in l)
            u in this.options || (s[u] = l[u]);
          l = tt(this, l);
          var h = l.detectRetina && rt.retina ? 2 : 1, v = this.getTileSize();
          s.width = v.x * h, s.height = v.y * h, this.wmsParams = s;
        },
        onAdd: function(n) {
          this._crs = this.options.crs || n.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
          var l = this._wmsVersion >= 1.3 ? "crs" : "srs";
          this.wmsParams[l] = this._crs.code, Li.prototype.onAdd.call(this, n);
        },
        getTileUrl: function(n) {
          var l = this._tileCoordsToNwSe(n), s = this._crs, u = ie(s.project(l[0]), s.project(l[1])), h = u.min, v = u.max, b = (this._wmsVersion >= 1.3 && this._crs === Rs ? [h.y, h.x, v.y, v.x] : [h.x, h.y, v.x, v.y]).join(","), M = Li.prototype.getTileUrl.call(this, n);
          return M + $(this.wmsParams, M, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + b;
        },
        // @method setParams(params: Object, noRedraw?: Boolean): this
        // Merges an object with the new parameters and re-requests tiles on the current screen (unless `noRedraw` was set to true).
        setParams: function(n, l) {
          return _(this.wmsParams, n), l || this.redraw(), this;
        }
      });
      function Zf(n, l) {
        return new so(n, l);
      }
      Li.WMS = so, xr.wms = Zf;
      var Xe = hn.extend({
        // @section
        // @aka Renderer options
        options: {
          // @option padding: Number = 0.1
          // How much to extend the clip area around the map view (relative to its size)
          // e.g. 0.1 would be 10% of map view in each direction
          padding: 0.1
        },
        initialize: function(n) {
          tt(this, n), U(this), this._layers = this._layers || {};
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
          var s = this._map.getZoomScale(l, this._zoom), u = this._map.getSize().multiplyBy(0.5 + this.options.padding), h = this._map.project(this._center, l), v = u.multiplyBy(-s).add(h).subtract(this._map._getNewPixelOrigin(n, l));
          rt.any3d ? rn(this._container, v, s) : pe(this._container, v);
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
          this._bounds = new Mt(s, s.add(l.multiplyBy(1 + n * 2)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom();
        }
      }), uo = Xe.extend({
        // @section
        // @aka Canvas options
        options: {
          // @option tolerance: Number = 0
          // How much to extend the click tolerance around a path/object on the map.
          tolerance: 0
        },
        getEvents: function() {
          var n = Xe.prototype.getEvents.call(this);
          return n.viewprereset = this._onViewPreReset, n;
        },
        _onViewPreReset: function() {
          this._postponeUpdatePaths = !0;
        },
        onAdd: function() {
          Xe.prototype.onAdd.call(this), this._draw();
        },
        _initContainer: function() {
          var n = this._container = document.createElement("canvas");
          pt(n, "mousemove", this._onMouseMove, this), pt(n, "click dblclick mousedown mouseup contextmenu", this._onClick, this), pt(n, "mouseout", this._handleMouseOut, this), n._leaflet_disable_events = !0, this._ctx = n.getContext("2d");
        },
        _destroyContainer: function() {
          Xt(this._redrawRequest), delete this._ctx, It(this._container), Kt(this._container), delete this._container;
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
            Xe.prototype._update.call(this);
            var n = this._bounds, l = this._container, s = n.getSize(), u = rt.retina ? 2 : 1;
            pe(l, n.min), l.width = u * s.x, l.height = u * s.y, l.style.width = s.x + "px", l.style.height = s.y + "px", rt.retina && this._ctx.scale(2, 2), this._ctx.translate(-n.min.x, -n.min.y), this.fire("update");
          }
        },
        _reset: function() {
          Xe.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths());
        },
        _initPath: function(n) {
          this._updateDashArray(n), this._layers[U(n)] = n;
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
          var l = n._order, s = l.next, u = l.prev;
          s ? s.prev = u : this._drawLast = u, u ? u.next = s : this._drawFirst = s, delete n._order, delete this._layers[U(n)], this._requestRedraw(n);
        },
        _updatePath: function(n) {
          this._extendRedrawBounds(n), n._project(), n._update(), this._requestRedraw(n);
        },
        _updateStyle: function(n) {
          this._updateDashArray(n), this._requestRedraw(n);
        },
        _updateDashArray: function(n) {
          if (typeof n.options.dashArray == "string") {
            var l = n.options.dashArray.split(/[, ]+/), s = [], u, h;
            for (h = 0; h < l.length; h++) {
              if (u = Number(l[h]), isNaN(u))
                return;
              s.push(u);
            }
            n.options._dashArray = s;
          } else
            n.options._dashArray = n.options.dashArray;
        },
        _requestRedraw: function(n) {
          this._map && (this._extendRedrawBounds(n), this._redrawRequest = this._redrawRequest || Yt(this._redraw, this));
        },
        _extendRedrawBounds: function(n) {
          if (n._pxBounds) {
            var l = (n.options.weight || 0) + 1;
            this._redrawBounds = this._redrawBounds || new Mt(), this._redrawBounds.extend(n._pxBounds.min.subtract([l, l])), this._redrawBounds.extend(n._pxBounds.max.add([l, l]));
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
          for (var u = this._drawFirst; u; u = u.next)
            n = u.layer, (!l || n._pxBounds && n._pxBounds.intersects(l)) && n._updatePath();
          this._drawing = !1, this._ctx.restore();
        },
        _updatePoly: function(n, l) {
          if (this._drawing) {
            var s, u, h, v, b = n._parts, M = b.length, B = this._ctx;
            if (M) {
              for (B.beginPath(), s = 0; s < M; s++) {
                for (u = 0, h = b[s].length; u < h; u++)
                  v = b[s][u], B[u ? "lineTo" : "moveTo"](v.x, v.y);
                l && B.closePath();
              }
              this._fillStroke(B, n);
            }
          }
        },
        _updateCircle: function(n) {
          if (!(!this._drawing || n._empty())) {
            var l = n._point, s = this._ctx, u = Math.max(Math.round(n._radius), 1), h = (Math.max(Math.round(n._radiusY), 1) || u) / u;
            h !== 1 && (s.save(), s.scale(1, h)), s.beginPath(), s.arc(l.x, l.y / h, u, 0, Math.PI * 2, !1), h !== 1 && s.restore(), this._fillStroke(s, n);
          }
        },
        _fillStroke: function(n, l) {
          var s = l.options;
          s.fill && (n.globalAlpha = s.fillOpacity, n.fillStyle = s.fillColor || s.color, n.fill(s.fillRule || "evenodd")), s.stroke && s.weight !== 0 && (n.setLineDash && n.setLineDash(l.options && l.options._dashArray || []), n.globalAlpha = s.opacity, n.lineWidth = s.weight, n.strokeStyle = s.color, n.lineCap = s.lineCap, n.lineJoin = s.lineJoin, n.stroke());
        },
        // Canvas obviously doesn't have mouse events for individual drawn objects,
        // so we emulate that by calculating what's under the mouse on mousemove/click manually
        _onClick: function(n) {
          for (var l = this._map.mouseEventToLayerPoint(n), s, u, h = this._drawFirst; h; h = h.next)
            s = h.layer, s.options.interactive && s._containsPoint(l) && (!(n.type === "click" || n.type === "preclick") || !this._map._draggableMoved(s)) && (u = s);
          this._fireEvent(u ? [u] : !1, n);
        },
        _onMouseMove: function(n) {
          if (!(!this._map || this._map.dragging.moving() || this._map._animatingZoom)) {
            var l = this._map.mouseEventToLayerPoint(n);
            this._handleMouseHover(n, l);
          }
        },
        _handleMouseOut: function(n) {
          var l = this._hoveredLayer;
          l && ($t(this._container, "leaflet-interactive"), this._fireEvent([l], n, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = !1);
        },
        _handleMouseHover: function(n, l) {
          if (!this._mouseHoverThrottled) {
            for (var s, u, h = this._drawFirst; h; h = h.next)
              s = h.layer, s.options.interactive && s._containsPoint(l) && (u = s);
            u !== this._hoveredLayer && (this._handleMouseOut(n), u && (St(this._container, "leaflet-interactive"), this._fireEvent([u], n, "mouseover"), this._hoveredLayer = u)), this._fireEvent(this._hoveredLayer ? [this._hoveredLayer] : !1, n), this._mouseHoverThrottled = !0, setTimeout(z(function() {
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
            var s = l.next, u = l.prev;
            if (s)
              s.prev = u;
            else
              return;
            u ? u.next = s : s && (this._drawFirst = s), l.prev = this._drawLast, this._drawLast.next = l, l.next = null, this._drawLast = l, this._requestRedraw(n);
          }
        },
        _bringToBack: function(n) {
          var l = n._order;
          if (l) {
            var s = l.next, u = l.prev;
            if (u)
              u.next = s;
            else
              return;
            s ? s.prev = u : u && (this._drawLast = u), l.prev = null, l.next = this._drawFirst, this._drawFirst.prev = l, this._drawFirst = l, this._requestRedraw(n);
          }
        }
      });
      function pa(n) {
        return rt.canvas ? new uo(n) : null;
      }
      var Ni = (function() {
        try {
          return document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml"), function(n) {
            return document.createElement("<lvml:" + n + ' class="lvml">');
          };
        } catch {
        }
        return function(n) {
          return document.createElement("<" + n + ' xmlns="urn:schemas-microsoft.com:vml" class="lvml">');
        };
      })(), Ys = {
        _initContainer: function() {
          this._container = Pt("div", "leaflet-vml-container");
        },
        _update: function() {
          this._map._animatingZoom || (Xe.prototype._update.call(this), this.fire("update"));
        },
        _initPath: function(n) {
          var l = n._container = Ni("shape");
          St(l, "leaflet-vml-shape " + (this.options.className || "")), l.coordsize = "1 1", n._path = Ni("path"), l.appendChild(n._path), this._updateStyle(n), this._layers[U(n)] = n;
        },
        _addPath: function(n) {
          var l = n._container;
          this._container.appendChild(l), n.options.interactive && n.addInteractiveTarget(l);
        },
        _removePath: function(n) {
          var l = n._container;
          It(l), n.removeInteractiveTarget(l), delete this._layers[U(n)];
        },
        _updateStyle: function(n) {
          var l = n._stroke, s = n._fill, u = n.options, h = n._container;
          h.stroked = !!u.stroke, h.filled = !!u.fill, u.stroke ? (l || (l = n._stroke = Ni("stroke")), h.appendChild(l), l.weight = u.weight + "px", l.color = u.color, l.opacity = u.opacity, u.dashArray ? l.dashStyle = ft(u.dashArray) ? u.dashArray.join(" ") : u.dashArray.replace(/( *, *)/g, " ") : l.dashStyle = "", l.endcap = u.lineCap.replace("butt", "flat"), l.joinstyle = u.lineJoin) : l && (h.removeChild(l), n._stroke = null), u.fill ? (s || (s = n._fill = Ni("fill")), h.appendChild(s), s.color = u.fillColor || u.color, s.opacity = u.fillOpacity) : s && (h.removeChild(s), n._fill = null);
        },
        _updateCircle: function(n) {
          var l = n._point.round(), s = Math.round(n._radius), u = Math.round(n._radiusY || s);
          this._setPath(n, n._empty() ? "M0 0" : "AL " + l.x + "," + l.y + " " + s + "," + u + " 0," + 65535 * 360);
        },
        _setPath: function(n, l) {
          n._path.v = l;
        },
        _bringToFront: function(n) {
          Xn(n._container);
        },
        _bringToBack: function(n) {
          on(n._container);
        }
      }, Un = rt.vml ? Ni : Ei, Hn = Xe.extend({
        _initContainer: function() {
          this._container = Un("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = Un("g"), this._container.appendChild(this._rootGroup);
        },
        _destroyContainer: function() {
          It(this._container), Kt(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
        },
        _update: function() {
          if (!(this._map._animatingZoom && this._bounds)) {
            Xe.prototype._update.call(this);
            var n = this._bounds, l = n.getSize(), s = this._container;
            (!this._svgSize || !this._svgSize.equals(l)) && (this._svgSize = l, s.setAttribute("width", l.x), s.setAttribute("height", l.y)), pe(s, n.min), s.setAttribute("viewBox", [n.min.x, n.min.y, l.x, l.y].join(" ")), this.fire("update");
          }
        },
        // methods below are called by vector layers implementations
        _initPath: function(n) {
          var l = n._path = Un("path");
          n.options.className && St(l, n.options.className), n.options.interactive && St(l, "leaflet-interactive"), this._updateStyle(n), this._layers[U(n)] = n;
        },
        _addPath: function(n) {
          this._rootGroup || this._initContainer(), this._rootGroup.appendChild(n._path), n.addInteractiveTarget(n._path);
        },
        _removePath: function(n) {
          It(n._path), n.removeInteractiveTarget(n._path), delete this._layers[U(n)];
        },
        _updatePath: function(n) {
          n._project(), n._update();
        },
        _updateStyle: function(n) {
          var l = n._path, s = n.options;
          l && (s.stroke ? (l.setAttribute("stroke", s.color), l.setAttribute("stroke-opacity", s.opacity), l.setAttribute("stroke-width", s.weight), l.setAttribute("stroke-linecap", s.lineCap), l.setAttribute("stroke-linejoin", s.lineJoin), s.dashArray ? l.setAttribute("stroke-dasharray", s.dashArray) : l.removeAttribute("stroke-dasharray"), s.dashOffset ? l.setAttribute("stroke-dashoffset", s.dashOffset) : l.removeAttribute("stroke-dashoffset")) : l.setAttribute("stroke", "none"), s.fill ? (l.setAttribute("fill", s.fillColor || s.color), l.setAttribute("fill-opacity", s.fillOpacity), l.setAttribute("fill-rule", s.fillRule || "evenodd")) : l.setAttribute("fill", "none"));
        },
        _updatePoly: function(n, l) {
          this._setPath(n, yn(n._parts, l));
        },
        _updateCircle: function(n) {
          var l = n._point, s = Math.max(Math.round(n._radius), 1), u = Math.max(Math.round(n._radiusY), 1) || s, h = "a" + s + "," + u + " 0 1,0 ", v = n._empty() ? "M0 0" : "M" + (l.x - s) + "," + l.y + h + s * 2 + ",0 " + h + -s * 2 + ",0 ";
          this._setPath(n, v);
        },
        _setPath: function(n, l) {
          n._path.setAttribute("d", l);
        },
        // SVG does not have the concept of zIndex so we resort to changing the DOM order of elements
        _bringToFront: function(n) {
          Xn(n._path);
        },
        _bringToBack: function(n) {
          on(n._path);
        }
      });
      rt.vml && Hn.include(Ys);
      function fo(n) {
        return rt.svg || rt.vml ? new Hn(n) : null;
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
          return this.options.preferCanvas && pa(n) || fo(n);
        }
      });
      var Sr = Ci.extend({
        initialize: function(n, l) {
          Ci.prototype.initialize.call(this, this._boundsToLatLngs(n), l);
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
      function Di(n, l) {
        return new Sr(n, l);
      }
      Hn.create = Un, Hn.pointsToPath = yn, Ve.geometryToLayer = io, Ve.coordsToLatLng = pr, Ve.coordsToLatLngs = dl, Ve.latLngToCoords = ao, Ve.latLngsToCoords = fi, Ve.getFeature = Bn, Ve.asFeature = lo, Ot.mergeOptions({
        // @option boxZoom: Boolean = true
        // Whether the map can be zoomed to a rectangular area specified by
        // dragging the mouse while pressing the shift key.
        boxZoom: !0
      });
      var Tr = tn.extend({
        initialize: function(n) {
          this._map = n, this._container = n._container, this._pane = n._panes.overlayPane, this._resetStateTimeout = 0, n.on("unload", this._destroy, this);
        },
        addHooks: function() {
          pt(this._container, "mousedown", this._onMouseDown, this);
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
          this._clearDeferredResetState(), this._resetState(), $i(), ea(), this._startPoint = this._map.mouseEventToContainerPoint(n), pt(document, {
            contextmenu: Qn,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseMove: function(n) {
          this._moved || (this._moved = !0, this._box = Pt("div", "leaflet-zoom-box", this._container), St(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(n);
          var l = new Mt(this._point, this._startPoint), s = l.getSize();
          pe(this._box, l.min), this._box.style.width = s.x + "px", this._box.style.height = s.y + "px";
        },
        _finish: function() {
          this._moved && (It(this._box), $t(this._container, "leaflet-crosshair")), ll(), na(), Kt(document, {
            contextmenu: Qn,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseUp: function(n) {
          if (!(n.which !== 1 && n.button !== 1) && (this._finish(), !!this._moved)) {
            this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(z(this._resetState, this), 0);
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
      Ot.addInitHook("addHandler", "boxZoom", Tr), Ot.mergeOptions({
        // @option doubleClickZoom: Boolean|String = true
        // Whether the map can be zoomed in by double clicking on it and
        // zoomed out by double clicking while holding shift. If passed
        // `'center'`, double-click zoom will zoom to the center of the
        //  view regardless of where the mouse was.
        doubleClickZoom: !0
      });
      var wr = tn.extend({
        addHooks: function() {
          this._map.on("dblclick", this._onDoubleClick, this);
        },
        removeHooks: function() {
          this._map.off("dblclick", this._onDoubleClick, this);
        },
        _onDoubleClick: function(n) {
          var l = this._map, s = l.getZoom(), u = l.options.zoomDelta, h = n.originalEvent.shiftKey ? s - u : s + u;
          l.options.doubleClickZoom === "center" ? l.setZoom(h) : l.setZoomAround(n.containerPoint, h);
        }
      });
      Ot.addInitHook("addHandler", "doubleClickZoom", wr), Ot.mergeOptions({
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
      var Er = tn.extend({
        addHooks: function() {
          if (!this._draggable) {
            var n = this._map;
            this._draggable = new He(n._mapPane, n._container), this._draggable.on({
              dragstart: this._onDragStart,
              drag: this._onDrag,
              dragend: this._onDragEnd
            }, this), this._draggable.on("predrag", this._onPreDragLimit, this), n.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), n.on("zoomend", this._onZoomEnd, this), n.whenReady(this._onZoomEnd, this));
          }
          St(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
        },
        removeHooks: function() {
          $t(this._map._container, "leaflet-grab"), $t(this._map._container, "leaflet-touch-drag"), this._draggable.disable();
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
            this._offsetLimit = ie(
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
          var n = this._worldWidth, l = Math.round(n / 2), s = this._initialWorldOffset, u = this._draggable._newPos.x, h = (u - l + s) % n + l - s, v = (u + l + s) % n - l - s, b = Math.abs(h + s) < Math.abs(v + s) ? h : v;
          this._draggable._absPos = this._draggable._newPos.clone(), this._draggable._newPos.x = b;
        },
        _onDragEnd: function(n) {
          var l = this._map, s = l.options, u = !s.inertia || n.noInertia || this._times.length < 2;
          if (l.fire("dragend", n), u)
            l.fire("moveend");
          else {
            this._prunePositions(+/* @__PURE__ */ new Date());
            var h = this._lastPos.subtract(this._positions[0]), v = (this._lastTime - this._times[0]) / 1e3, b = s.easeLinearity, M = h.multiplyBy(b / v), B = M.distanceTo([0, 0]), G = Math.min(s.inertiaMaxSpeed, B), F = M.multiplyBy(G / B), vt = G / (s.inertiaDeceleration * b), Tt = F.multiplyBy(-vt / 2).round();
            !Tt.x && !Tt.y ? l.fire("moveend") : (Tt = l._limitOffset(Tt, l.options.maxBounds), Yt(function() {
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
      Ot.addInitHook("addHandler", "dragging", Er), Ot.mergeOptions({
        // @option keyboard: Boolean = true
        // Makes the map focusable and allows users to navigate the map with keyboard
        // arrows and `+`/`-` keys.
        keyboard: !0,
        // @option keyboardPanDelta: Number = 80
        // Amount of pixels to pan when pressing an arrow key.
        keyboardPanDelta: 80
      });
      var Gs = tn.extend({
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
          n.tabIndex <= 0 && (n.tabIndex = "0"), pt(n, {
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
            var n = document.body, l = document.documentElement, s = n.scrollTop || l.scrollTop, u = n.scrollLeft || l.scrollLeft;
            this._map._container.focus(), window.scrollTo(u, s);
          }
        },
        _onFocus: function() {
          this._focused = !0, this._map.fire("focus");
        },
        _onBlur: function() {
          this._focused = !1, this._map.fire("blur");
        },
        _setPanDelta: function(n) {
          var l = this._panKeys = {}, s = this.keyCodes, u, h;
          for (u = 0, h = s.left.length; u < h; u++)
            l[s.left[u]] = [-1 * n, 0];
          for (u = 0, h = s.right.length; u < h; u++)
            l[s.right[u]] = [n, 0];
          for (u = 0, h = s.down.length; u < h; u++)
            l[s.down[u]] = [0, n];
          for (u = 0, h = s.up.length; u < h; u++)
            l[s.up[u]] = [0, -1 * n];
        },
        _setZoomDelta: function(n) {
          var l = this._zoomKeys = {}, s = this.keyCodes, u, h;
          for (u = 0, h = s.zoomIn.length; u < h; u++)
            l[s.zoomIn[u]] = n;
          for (u = 0, h = s.zoomOut.length; u < h; u++)
            l[s.zoomOut[u]] = -n;
        },
        _addHooks: function() {
          pt(document, "keydown", this._onKeyDown, this);
        },
        _removeHooks: function() {
          Kt(document, "keydown", this._onKeyDown, this);
        },
        _onKeyDown: function(n) {
          if (!(n.altKey || n.ctrlKey || n.metaKey)) {
            var l = n.keyCode, s = this._map, u;
            if (l in this._panKeys) {
              if (!s._panAnim || !s._panAnim._inProgress)
                if (u = this._panKeys[l], n.shiftKey && (u = V(u).multiplyBy(3)), s.options.maxBounds && (u = s._limitOffset(V(u), s.options.maxBounds)), s.options.worldCopyJump) {
                  var h = s.wrapLatLng(s.unproject(s.project(s.getCenter()).add(u)));
                  s.panTo(h);
                } else
                  s.panBy(u);
            } else if (l in this._zoomKeys)
              s.setZoom(s.getZoom() + (n.shiftKey ? 3 : 1) * this._zoomKeys[l]);
            else if (l === 27 && s._popup && s._popup.options.closeOnEscapeKey)
              s.closePopup();
            else
              return;
            Qn(n);
          }
        }
      });
      Ot.addInitHook("addHandler", "keyboard", Gs), Ot.mergeOptions({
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
      var Vs = tn.extend({
        addHooks: function() {
          pt(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
        },
        removeHooks: function() {
          Kt(this._map._container, "wheel", this._onWheelScroll, this);
        },
        _onWheelScroll: function(n) {
          var l = bn(n), s = this._map.options.wheelDebounceTime;
          this._delta += l, this._lastMousePos = this._map.mouseEventToContainerPoint(n), this._startTime || (this._startTime = +/* @__PURE__ */ new Date());
          var u = Math.max(s - (+/* @__PURE__ */ new Date() - this._startTime), 0);
          clearTimeout(this._timer), this._timer = setTimeout(z(this._performZoom, this), u), Qn(n);
        },
        _performZoom: function() {
          var n = this._map, l = n.getZoom(), s = this._map.options.zoomSnap || 0;
          n._stop();
          var u = this._delta / (this._map.options.wheelPxPerZoomLevel * 4), h = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(u)))) / Math.LN2, v = s ? Math.ceil(h / s) * s : h, b = n._limitZoom(l + (this._delta > 0 ? v : -v)) - l;
          this._delta = 0, this._startTime = null, b && (n.options.scrollWheelZoom === "center" ? n.setZoom(l + b) : n.setZoomAround(this._lastMousePos, l + b));
        }
      });
      Ot.addInitHook("addHandler", "scrollWheelZoom", Vs);
      var Uf = 600;
      Ot.mergeOptions({
        // @section Touch interaction options
        // @option tapHold: Boolean
        // Enables simulation of `contextmenu` event, default is `true` for mobile Safari.
        tapHold: rt.touchNative && rt.safari && rt.mobile,
        // @option tapTolerance: Number = 15
        // The max number of pixels a user can shift his finger during touch
        // for it to be considered a valid tap.
        tapTolerance: 15
      });
      var zr = tn.extend({
        addHooks: function() {
          pt(this._map._container, "touchstart", this._onDown, this);
        },
        removeHooks: function() {
          Kt(this._map._container, "touchstart", this._onDown, this);
        },
        _onDown: function(n) {
          if (clearTimeout(this._holdTimeout), n.touches.length === 1) {
            var l = n.touches[0];
            this._startPos = this._newPos = new D(l.clientX, l.clientY), this._holdTimeout = setTimeout(z(function() {
              this._cancel(), this._isTapValid() && (pt(document, "touchend", Se), pt(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", l));
            }, this), Uf), pt(document, "touchend touchcancel contextmenu", this._cancel, this), pt(document, "touchmove", this._onMove, this);
          }
        },
        _cancelClickPrevent: function n() {
          Kt(document, "touchend", Se), Kt(document, "touchend touchcancel", n);
        },
        _cancel: function() {
          clearTimeout(this._holdTimeout), Kt(document, "touchend touchcancel contextmenu", this._cancel, this), Kt(document, "touchmove", this._onMove, this);
        },
        _onMove: function(n) {
          var l = n.touches[0];
          this._newPos = new D(l.clientX, l.clientY);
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
      Ot.addInitHook("addHandler", "tapHold", zr), Ot.mergeOptions({
        // @section Touch interaction options
        // @option touchZoom: Boolean|String = *
        // Whether the map can be zoomed by touch-dragging with two fingers. If
        // passed `'center'`, it will zoom to the center of the view regardless of
        // where the touch events (fingers) were. Enabled for touch-capable web
        // browsers.
        touchZoom: rt.touch,
        // @option bounceAtZoomLimits: Boolean = true
        // Set it to false if you don't want the map to zoom beyond min/max zoom
        // and then bounce back when pinch-zooming.
        bounceAtZoomLimits: !0
      });
      var Ar = tn.extend({
        addHooks: function() {
          St(this._map._container, "leaflet-touch-zoom"), pt(this._map._container, "touchstart", this._onTouchStart, this);
        },
        removeHooks: function() {
          $t(this._map._container, "leaflet-touch-zoom"), Kt(this._map._container, "touchstart", this._onTouchStart, this);
        },
        _onTouchStart: function(n) {
          var l = this._map;
          if (!(!n.touches || n.touches.length !== 2 || l._animatingZoom || this._zooming)) {
            var s = l.mouseEventToContainerPoint(n.touches[0]), u = l.mouseEventToContainerPoint(n.touches[1]);
            this._centerPoint = l.getSize()._divideBy(2), this._startLatLng = l.containerPointToLatLng(this._centerPoint), l.options.touchZoom !== "center" && (this._pinchStartLatLng = l.containerPointToLatLng(s.add(u)._divideBy(2))), this._startDist = s.distanceTo(u), this._startZoom = l.getZoom(), this._moved = !1, this._zooming = !0, l._stop(), pt(document, "touchmove", this._onTouchMove, this), pt(document, "touchend touchcancel", this._onTouchEnd, this), Se(n);
          }
        },
        _onTouchMove: function(n) {
          if (!(!n.touches || n.touches.length !== 2 || !this._zooming)) {
            var l = this._map, s = l.mouseEventToContainerPoint(n.touches[0]), u = l.mouseEventToContainerPoint(n.touches[1]), h = s.distanceTo(u) / this._startDist;
            if (this._zoom = l.getScaleZoom(h, this._startZoom), !l.options.bounceAtZoomLimits && (this._zoom < l.getMinZoom() && h < 1 || this._zoom > l.getMaxZoom() && h > 1) && (this._zoom = l._limitZoom(this._zoom)), l.options.touchZoom === "center") {
              if (this._center = this._startLatLng, h === 1)
                return;
            } else {
              var v = s._add(u)._divideBy(2)._subtract(this._centerPoint);
              if (h === 1 && v.x === 0 && v.y === 0)
                return;
              this._center = l.unproject(l.project(this._pinchStartLatLng, this._zoom).subtract(v), this._zoom);
            }
            this._moved || (l._moveStart(!0, !1), this._moved = !0), Xt(this._animRequest);
            var b = z(l._move, l, this._center, this._zoom, { pinch: !0, round: !1 }, void 0);
            this._animRequest = Yt(b, this, !0), Se(n);
          }
        },
        _onTouchEnd: function() {
          if (!this._moved || !this._zooming) {
            this._zooming = !1;
            return;
          }
          this._zooming = !1, Xt(this._animRequest), Kt(document, "touchmove", this._onTouchMove, this), Kt(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom));
        }
      });
      Ot.addInitHook("addHandler", "touchZoom", Ar), Ot.BoxZoom = Tr, Ot.DoubleClickZoom = wr, Ot.Drag = Er, Ot.Keyboard = Gs, Ot.ScrollWheelZoom = Vs, Ot.TapHold = zr, Ot.TouchZoom = Ar, d.Bounds = Mt, d.Browser = rt, d.CRS = at, d.Canvas = uo, d.Circle = mr, d.CircleMarker = fa, d.Class = _e, d.Control = $e, d.DivIcon = da, d.DivOverlay = Zn, d.DomEvent = lr, d.DomUtil = wf, d.Draggable = He, d.Evented = ct, d.FeatureGroup = Jn, d.GeoJSON = Ve, d.GridLayer = ma, d.Handler = tn, d.Icon = ua, d.ImageOverlay = ha, d.LatLng = H, d.LatLngBounds = re, d.Layer = hn, d.LayerGroup = sa, d.LineUtil = Af, d.Map = Ot, d.Marker = no, d.Mixin = Cs, d.Path = ui, d.Point = D, d.PolyUtil = sr, d.Polygon = Ci, d.Polyline = Rn, d.Popup = oo, d.PosAnimation = Oi, d.Projection = dr, d.Rectangle = Sr, d.Renderer = Xe, d.SVG = Hn, d.SVGOverlay = yr, d.TileLayer = Li, d.Tooltip = ro, d.Transformation = ot, d.Util = On, d.VideoOverlay = _r, d.bind = z, d.bounds = ie, d.canvas = pa, d.circle = Zs, d.circleMarker = hl, d.control = aa, d.divIcon = br, d.extend = _, d.featureGroup = Lf, d.geoJSON = gr, d.geoJson = Ps, d.gridLayer = qs, d.icon = Nf, d.imageOverlay = vr, d.latLng = I, d.latLngBounds = S, d.layerGroup = Cf, d.map = Ms, d.marker = Df, d.point = V, d.polygon = Hs, d.polyline = Us, d.popup = Bf, d.rectangle = Di, d.setOptions = tt, d.stamp = U, d.svg = fo, d.svgOverlay = Rf, d.tileLayer = xr, d.tooltip = en, d.transformation = _t, d.version = p, d.videoOverlay = ks;
      var Or = window.L;
      d.noConflict = function() {
        return window.L = Or, this;
      }, window.L = d;
    }));
  })(cs, cs.exports)), cs.exports;
}
var r2 = o2();
const Ya = /* @__PURE__ */ vd(r2), Uv = [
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
], gs = (f) => Uv[f % Uv.length];
function uf(f) {
  const m = (d) => String(d).padStart(2, "0");
  return `${f.getFullYear()}-${m(f.getMonth() + 1)}-${m(f.getDate())}`;
}
function ff(f, m) {
  const [d, p, _] = f.split("-").map(Number);
  return uf(new Date(d, p - 1, _ + m));
}
const Hv = (f, m) => new Date(f * 1e3).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: m }), s2 = (f, m) => new Date(f * 1e3).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short", timeZone: m });
function gd(f) {
  const m = Math.round(f / 60);
  if (m < 60) return `${m}m`;
  const d = Math.floor(m / 60);
  return d >= 24 ? `${Math.floor(d / 24)}d ${d % 24}h` : `${d}h ${String(m % 60).padStart(2, "0")}m`;
}
const lf = (f) => `${(f / 1609.344).toFixed(1)} mi`;
function u2(f, m) {
  if (!f.length || m < f[0][0]) return null;
  let d = 0, p = f.length - 1;
  for (; d < p; ) {
    const Z = d + p + 1 >> 1;
    f[Z][0] <= m ? d = Z : p = Z - 1;
  }
  const _ = f[d], x = f[d + 1];
  if (!x || x[0] - _[0] > 3 * 3600 || _[6] === 0 && (_[3] ?? 0) < 7) return { lat: _[1], lon: _[2], fix: _ };
  const z = (m - _[0]) / (x[0] - _[0]);
  return { lat: _[1] + (x[1] - _[1]) * z, lon: _[2] + (x[2] - _[2]) * z, fix: _ };
}
function f2({ day: f, members: m, visible: d, t: p, focus: _, dark: x }) {
  const z = Ut.useRef(null), Z = Ut.useRef(null), U = Ut.useRef(null), Y = Ut.useRef(/* @__PURE__ */ new Map()), k = Ut.useRef(null);
  return Ut.useEffect(() => {
    if (!z.current || Z.current) return;
    const w = Ya.map(z.current, { zoomControl: !0, attributionControl: !0 }).setView([52.04, -1.32], 10);
    Ya.tileLayer("https://{s}.basemaps.cartocdn.com/{style}/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
      subdomains: "abcd",
      style: x ? "dark_all" : "light_all",
      attribution: "&copy; OpenStreetMap &copy; CARTO"
    }).addTo(w), U.current = Ya.layerGroup().addTo(w), Z.current = w;
    const j = new ResizeObserver(() => w.invalidateSize());
    return j.observe(z.current), () => {
      j.disconnect(), w.remove(), Z.current = null, Y.current.clear();
    };
  }, [x]), Ut.useEffect(() => {
    const w = Z.current, j = U.current;
    if (!w || !j) return;
    j.clearLayers();
    const it = [];
    m.forEach((gt, tt) => {
      const $ = f == null ? void 0 : f.members[gt.entity_id];
      if (!$ || !d.has(gt.entity_id)) return;
      const mt = gs(tt), yt = $.fixes.filter((ft) => ft[0] <= p);
      if (yt.length > 1) {
        const ft = yt.map((W) => [W[1], W[2]]);
        Ya.polyline(ft, { color: mt, weight: 4, opacity: 0.85 }).addTo(j);
      }
      $.fixes.forEach((ft) => it.push([ft[1], ft[2]])), $.segments.forEach((ft) => {
        ft.type === "stay" && ft.start <= p && Ya.circleMarker([ft.lat, ft.lon], { radius: 5, color: mt, fillColor: mt, fillOpacity: 0.5, weight: 1 }).bindTooltip(ft.label).addTo(j);
      });
    }), f && k.current !== f && it.length && (w.fitBounds(Ya.latLngBounds(it).pad(0.15), { maxZoom: 15 }), k.current = f);
  }, [f, m, d, p]), Ut.useEffect(() => {
    const w = Z.current;
    if (!w) return;
    const j = /* @__PURE__ */ new Set();
    m.forEach((it, gt) => {
      const tt = f == null ? void 0 : f.members[it.entity_id], $ = tt && d.has(it.entity_id) ? u2(tt.fixes, p) : null;
      if (!$) return;
      j.add(it.entity_id);
      let mt = Y.current.get(it.entity_id);
      if (mt)
        mt.setLatLng([$.lat, $.lon]);
      else {
        const yt = Ya.divIcon({
          className: "",
          iconSize: [30, 30],
          iconAnchor: [15, 15],
          html: `<div class="l3-pin" style="--c:${gs(gt)};background-image:url('${it.picture ?? ""}')"></div>`
        });
        mt = Ya.marker([$.lat, $.lon], { icon: yt, title: it.name }).addTo(w), Y.current.set(it.entity_id, mt);
      }
    });
    for (const [it, gt] of Y.current) j.has(it) || (gt.remove(), Y.current.delete(it));
  }, [f, m, d, p]), Ut.useEffect(() => {
    _ && Z.current && Z.current.setView([_.lat, _.lon], 15);
  }, [_]), /* @__PURE__ */ X.jsx("div", { ref: z, className: "h-full w-full" });
}
const c2 = [7, 30, 90, 365];
function h2({ hass: f, groupId: m, members: d, groupEntities: p }) {
  var mt, yt, ft;
  const [_, x] = Ut.useState(30), [z, Z] = Ut.useState(null), [U, Y] = Ut.useState(null), [k, w] = Ut.useState(null), j = uf(/* @__PURE__ */ new Date());
  Ut.useEffect(() => {
    let W = !0;
    return Z(null), Y(null), f.callWS({ type: "life360_history/stats", start: ff(j, -(_ - 1)), end: j, group_id: m }).then((xt) => W && Z(xt)).catch((xt) => W && Y((xt == null ? void 0 : xt.message) ?? String(xt))), () => {
      W = !1;
    };
  }, [f, m, _, j]);
  const it = Ut.useMemo(() => d.filter((W) => p.includes(W.entity_id)).map((W) => {
    const xt = z == null ? void 0 : z.members[W.entity_id], qt = Object.values((xt == null ? void 0 : xt.daily) ?? {}), st = (ee) => qt.reduce((oe, Yt) => oe + Yt[ee], 0), dt = st("home_s") + st("away_s");
    return {
      m: W,
      s: xt,
      distance: st("distance_m"),
      trips: st("trips"),
      drive: st("drive_s"),
      homePct: dt ? st("home_s") / dt * 100 : null,
      top: Math.max(0, ...qt.map((ee) => ee.max_kmh ?? 0))
    };
  }), [z, d, p]), gt = Ut.useMemo(() => {
    const W = [];
    for (let xt = _ - 1; xt >= 0; xt--) {
      const qt = ff(j, -xt);
      W.push({ date: qt, total: it.reduce((st, dt) => {
        var ee, oe;
        return st + (((oe = (ee = dt.s) == null ? void 0 : ee.daily[qt]) == null ? void 0 : oe.distance_m) ?? 0);
      }, 0) });
    }
    return W;
  }, [it, _, j]), tt = Math.max(1, ...gt.map((W) => W.total)), $ = it.find((W) => W.m.entity_id === k) ?? null;
  return /* @__PURE__ */ X.jsxs("div", { className: "flex h-full flex-col gap-3 overflow-auto p-1", children: [
    /* @__PURE__ */ X.jsx("div", { className: "flex gap-2", children: c2.map((W) => /* @__PURE__ */ X.jsx("button", { className: "l3-btn", "data-active": W === _, onClick: () => x(W), children: W === 365 ? "12 months" : `${W} days` }, W)) }),
    U && /* @__PURE__ */ X.jsx("div", { className: "l3-card p-3 text-red-400", children: U }),
    !z && !U && /* @__PURE__ */ X.jsx("div", { className: "l3-muted p-3", children: "Crunching the history…" }),
    z && /* @__PURE__ */ X.jsxs(X.Fragment, { children: [
      /* @__PURE__ */ X.jsxs("div", { className: "l3-card p-3", children: [
        /* @__PURE__ */ X.jsx("div", { className: "mb-2 text-sm l3-muted", children: "Distance per day, whole group (straight line between reports, so a lower bound)" }),
        /* @__PURE__ */ X.jsx("svg", { viewBox: `0 0 ${gt.length * 10} 100`, preserveAspectRatio: "none", className: "h-32 w-full", children: gt.map((W, xt) => {
          const qt = W.total / tt * 96;
          return /* @__PURE__ */ X.jsx("rect", { x: xt * 10 + 1, y: 100 - qt, width: 8, height: qt, fill: "var(--accent)", opacity: 0.85, children: /* @__PURE__ */ X.jsx("title", { children: `${W.date}: ${lf(W.total)}` }) }, W.date);
        }) }),
        /* @__PURE__ */ X.jsxs("div", { className: "mt-1 flex justify-between text-xs l3-muted", children: [
          /* @__PURE__ */ X.jsx("span", { children: (mt = gt[0]) == null ? void 0 : mt.date }),
          /* @__PURE__ */ X.jsxs("span", { children: [
            "busiest ",
            lf(tt)
          ] }),
          /* @__PURE__ */ X.jsx("span", { children: (yt = gt.at(-1)) == null ? void 0 : yt.date })
        ] })
      ] }),
      /* @__PURE__ */ X.jsx("div", { className: "l3-card overflow-x-auto p-1", children: /* @__PURE__ */ X.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ X.jsx("thead", { className: "l3-muted text-left", children: /* @__PURE__ */ X.jsxs("tr", { children: [
          /* @__PURE__ */ X.jsx("th", { className: "p-2", children: "Member" }),
          /* @__PURE__ */ X.jsx("th", { children: "Distance" }),
          /* @__PURE__ */ X.jsx("th", { children: "Trips" }),
          /* @__PURE__ */ X.jsx("th", { children: "Driving" }),
          /* @__PURE__ */ X.jsx("th", { children: "At home" }),
          /* @__PURE__ */ X.jsx("th", { children: "Top speed" })
        ] }) }),
        /* @__PURE__ */ X.jsx("tbody", { children: it.map((W, xt) => /* @__PURE__ */ X.jsxs("tr", { className: "cursor-pointer border-t hover:bg-white/5", onClick: () => w(W.m.entity_id), children: [
          /* @__PURE__ */ X.jsxs("td", { className: "p-2", children: [
            /* @__PURE__ */ X.jsx("span", { className: "mr-2 inline-block h-2 w-2 rounded-full", style: { background: gs(d.indexOf(W.m) >= 0 ? d.indexOf(W.m) : xt) } }),
            W.m.name
          ] }),
          /* @__PURE__ */ X.jsx("td", { children: lf(W.distance) }),
          /* @__PURE__ */ X.jsx("td", { children: W.trips }),
          /* @__PURE__ */ X.jsx("td", { children: gd(W.drive) }),
          /* @__PURE__ */ X.jsx("td", { children: W.homePct == null ? "–" : `${Math.round(W.homePct)}%` }),
          /* @__PURE__ */ X.jsx("td", { children: W.top ? `${Math.round(W.top * 0.621371)} mph` : "–" })
        ] }, W.m.entity_id)) })
      ] }) }),
      $ && /* @__PURE__ */ X.jsxs("div", { className: "l3-card p-3", children: [
        /* @__PURE__ */ X.jsxs("div", { className: "mb-2 font-medium", children: [
          $.m.name,
          ": where the time went"
        ] }),
        /* @__PURE__ */ X.jsx("table", { className: "w-full text-sm", children: /* @__PURE__ */ X.jsx("tbody", { children: (((ft = $.s) == null ? void 0 : ft.places) ?? []).slice(0, 12).map((W) => /* @__PURE__ */ X.jsxs("tr", { className: "border-t", children: [
          /* @__PURE__ */ X.jsx("td", { className: "py-1", children: W.label }),
          /* @__PURE__ */ X.jsx("td", { children: gd(W.total_s) }),
          /* @__PURE__ */ X.jsxs("td", { className: "l3-muted", children: [
            W.visits,
            " visit",
            W.visits === 1 ? "" : "s"
          ] })
        ] }, W.label)) }) })
      ] }),
      /* @__PURE__ */ X.jsx("div", { className: "text-xs l3-muted", children: "History only goes back as far as it has been stored, so early weeks may be thin." })
    ] })
  ] });
}
const jv = [60, 300, 900, 1800];
function d2({ hass: f }) {
  var ct;
  const [m, d] = Ut.useState(null), [p, _] = Ut.useState("map"), [x, z] = Ut.useState("all"), [Z, U] = Ut.useState(uf(/* @__PURE__ */ new Date())), [Y, k] = Ut.useState(null), [w, j] = Ut.useState(null), [it, gt] = Ut.useState(/* @__PURE__ */ new Set()), [tt, $] = Ut.useState(0), [mt, yt] = Ut.useState(!1), [ft, W] = Ut.useState(jv[1]), [xt, qt] = Ut.useState(null), st = ((ct = f.themes) == null ? void 0 : ct.darkMode) ?? !0;
  Ut.useEffect(() => {
    f.callWS({ type: "life360_history/overview" }).then((D) => {
      d(D);
      const et = D.groups.find((V) => V.name.toLowerCase() === "family");
      z((et == null ? void 0 : et.id) ?? D.default_group);
    }).catch((D) => j((D == null ? void 0 : D.message) ?? String(D)));
  }, [f]);
  const dt = (m == null ? void 0 : m.groups.find((D) => D.id === x)) ?? null, ee = Ut.useMemo(() => (m == null ? void 0 : m.members) ?? [], [m]), oe = Ut.useMemo(() => ee.filter((D) => dt == null ? void 0 : dt.entity_ids.includes(D.entity_id)), [ee, dt]), Yt = Ut.useMemo(() => new Set(oe.map((D) => D.entity_id).filter((D) => !it.has(D))), [oe, it]);
  Ut.useEffect(() => {
    if (!m || !dt) return;
    let D = !0;
    return yt(!1), f.callWS({ type: "life360_history/day", date: Z, group_id: x }).then((et) => {
      if (!D) return;
      k(et);
      const V = m.now;
      $(V >= et.start && V < et.end ? V : et.end - 1);
    }).catch((et) => D && j((et == null ? void 0 : et.message) ?? String(et))), () => {
      D = !1;
    };
  }, [f, m, dt, x, Z]);
  const Xt = Ut.useRef(0);
  Ut.useEffect(() => {
    if (!mt || !Y) return;
    let D = performance.now();
    const et = (V) => {
      const Mt = (V - D) / 1e3;
      D = V, $((ie) => {
        const re = ie + Mt * ft;
        return re >= Y.end - 1 ? (yt(!1), Y.end - 1) : re;
      }), Xt.current = requestAnimationFrame(et);
    };
    return Xt.current = requestAnimationFrame(et), () => cancelAnimationFrame(Xt.current);
  }, [mt, ft, Y]);
  const On = Ut.useCallback((D) => gt((et) => {
    const V = new Set(et);
    return V.has(D) ? V.delete(D) : V.add(D), V;
  }), []);
  if (w) return /* @__PURE__ */ X.jsxs("div", { className: "p-6 text-red-400", children: [
    "Could not load: ",
    w
  ] });
  if (!m) return /* @__PURE__ */ X.jsx("div", { className: "p-6 l3-muted", children: "Loading…" });
  const _e = m.time_zone, fe = oe.flatMap(
    (D) => {
      var et;
      return (((et = Y == null ? void 0 : Y.members[D.entity_id]) == null ? void 0 : et.segments) ?? []).filter((V) => V.type === "trip" && Yt.has(D.entity_id)).map((V) => ({ m: D, s: V }));
    }
  ).sort((D, et) => D.s.start - et.s.start), K = uf(/* @__PURE__ */ new Date());
  return /* @__PURE__ */ X.jsxs("div", { className: "l3-root flex flex-col gap-3 p-3", children: [
    /* @__PURE__ */ X.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ X.jsx("div", { className: "text-lg font-semibold mr-2", children: "Life360 History" }),
      /* @__PURE__ */ X.jsx("select", { className: "l3-select", value: x, onChange: (D) => {
        z(D.target.value), gt(/* @__PURE__ */ new Set());
      }, children: m.groups.map((D) => /* @__PURE__ */ X.jsxs("option", { value: D.id, children: [
        D.name,
        " (",
        D.entity_ids.length,
        ")"
      ] }, D.id)) }),
      /* @__PURE__ */ X.jsxs("button", { className: "l3-btn", "data-active": p === "map", onClick: () => _("map"), children: [
        /* @__PURE__ */ X.jsx(Gi, { icon: Fb }),
        "Map"
      ] }),
      /* @__PURE__ */ X.jsxs("button", { className: "l3-btn", "data-active": p === "stats", onClick: () => _("stats"), children: [
        /* @__PURE__ */ X.jsx(Gi, { icon: a2 }),
        "Stats"
      ] }),
      /* @__PURE__ */ X.jsxs("div", { className: "ml-auto text-xs l3-muted", children: [
        m.fix_count.toLocaleString(),
        " reports stored",
        m.bounds ? `, since ${s2(m.bounds[0], _e)}` : ""
      ] })
    ] }),
    p === "stats" ? /* @__PURE__ */ X.jsx("div", { className: "min-h-0 flex-1", children: /* @__PURE__ */ X.jsx(h2, { hass: f, groupId: x, members: ee, groupEntities: (dt == null ? void 0 : dt.entity_ids) ?? [] }) }) : /* @__PURE__ */ X.jsxs("div", { className: "grid min-h-0 flex-1 gap-3 lg:grid-cols-[280px_1fr]", style: { height: "calc(100vh - 110px)" }, children: [
      /* @__PURE__ */ X.jsxs("div", { className: "l3-card flex min-h-0 flex-col overflow-hidden", children: [
        /* @__PURE__ */ X.jsxs("div", { className: "flex items-center gap-1 border-b p-2", children: [
          /* @__PURE__ */ X.jsx("button", { className: "l3-btn", onClick: () => U(ff(Z, -1)), children: /* @__PURE__ */ X.jsx(Gi, { icon: n2 }) }),
          /* @__PURE__ */ X.jsx("input", { type: "date", className: "l3-input flex-1", value: Z, max: K, onChange: (D) => D.target.value && U(D.target.value) }),
          /* @__PURE__ */ X.jsx("button", { className: "l3-btn", disabled: Z >= K, onClick: () => U(ff(Z, 1)), children: /* @__PURE__ */ X.jsx(Gi, { icon: i2 }) })
        ] }),
        /* @__PURE__ */ X.jsxs("div", { className: "overflow-auto", children: [
          oe.map((D) => {
            const et = ee.indexOf(D), V = Y == null ? void 0 : Y.members[D.entity_id], Mt = (V == null ? void 0 : V.fixes.length) ?? 0;
            return /* @__PURE__ */ X.jsxs("label", { className: "flex cursor-pointer items-center gap-2 border-b px-3 py-2 text-sm hover:bg-white/5", children: [
              /* @__PURE__ */ X.jsx("input", { type: "checkbox", checked: Yt.has(D.entity_id), onChange: () => On(D.entity_id), style: { accentColor: gs(et) } }),
              /* @__PURE__ */ X.jsx("span", { className: "h-2.5 w-2.5 rounded-full", style: { background: gs(et) } }),
              /* @__PURE__ */ X.jsx("span", { className: "flex-1 truncate", children: D.name }),
              /* @__PURE__ */ X.jsx("span", { className: "l3-muted text-xs", children: Mt ? `${Mt} pts` : "no data" })
            ] }, D.entity_id);
          }),
          /* @__PURE__ */ X.jsx("div", { className: "p-2 text-xs l3-muted", children: "Trips" }),
          fe.length === 0 && /* @__PURE__ */ X.jsx("div", { className: "px-3 pb-3 text-sm l3-muted", children: "No trips recorded this day." }),
          fe.map(({ m: D, s: et }) => /* @__PURE__ */ X.jsxs(
            "button",
            {
              className: "block w-full border-t px-3 py-2 text-left text-sm hover:bg-white/5",
              onClick: () => {
                $(et.start);
                const V = et.points[0];
                V && qt({ lat: V[1], lon: V[2] });
              },
              children: [
                /* @__PURE__ */ X.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ X.jsx(Gi, { icon: et.driving ? t2 : Jb }),
                  /* @__PURE__ */ X.jsx("span", { className: "truncate font-medium", children: D.name }),
                  /* @__PURE__ */ X.jsx("span", { className: "ml-auto l3-muted text-xs", children: Hv(et.start, _e) })
                ] }),
                /* @__PURE__ */ X.jsxs("div", { className: "l3-muted text-xs", children: [
                  et.from ?? "?",
                  " → ",
                  et.to ?? "on the move",
                  " · ",
                  lf(et.distance_m),
                  " · ",
                  gd(et.end - et.start),
                  et.sparse ? " · estimated" : ""
                ] })
              ]
            },
            D.entity_id + et.start
          ))
        ] })
      ] }),
      /* @__PURE__ */ X.jsxs("div", { className: "flex min-h-0 flex-col gap-2", children: [
        /* @__PURE__ */ X.jsx("div", { className: "min-h-0 flex-1", children: /* @__PURE__ */ X.jsx(f2, { day: Y, members: ee, visible: Yt, t: tt, focus: xt, dark: st }) }),
        /* @__PURE__ */ X.jsxs("div", { className: "l3-card flex items-center gap-3 p-3", children: [
          /* @__PURE__ */ X.jsx("button", { className: "l3-btn", onClick: () => Y && $(Y.start), title: "Start of day", children: /* @__PURE__ */ X.jsx(Gi, { icon: $b }) }),
          /* @__PURE__ */ X.jsx("button", { className: "l3-btn", "data-active": mt, onClick: () => yt((D) => !D), children: /* @__PURE__ */ X.jsx(Gi, { icon: mt ? Wb : e2 }) }),
          /* @__PURE__ */ X.jsx("input", { type: "range", className: "l3-range", min: (Y == null ? void 0 : Y.start) ?? 0, max: ((Y == null ? void 0 : Y.end) ?? 1) - 1, step: 30, value: tt, onChange: (D) => {
            yt(!1), $(Number(D.target.value));
          } }),
          /* @__PURE__ */ X.jsx("div", { className: "w-14 text-right tabular-nums", children: Hv(tt, _e) }),
          /* @__PURE__ */ X.jsx("select", { className: "l3-select", value: ft, onChange: (D) => W(Number(D.target.value)), title: "Playback speed", children: jv.map((D) => /* @__PURE__ */ X.jsxs("option", { value: D, children: [
            D / 60,
            " min/s"
          ] }, D)) })
        ] })
      ] })
    ] })
  ] });
}
const Pv = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-red-400:oklch(70.4% .191 22.216);--color-white:#fff;--spacing:.25rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--font-weight-medium:500;--font-weight-semibold:600;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.visible{visibility:visible}.mt-1{margin-top:var(--spacing)}.mr-2{margin-right:calc(var(--spacing) * 2)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.h-2{height:calc(var(--spacing) * 2)}.h-2\\.5{height:calc(var(--spacing) * 2.5)}.h-32{height:calc(var(--spacing) * 32)}.h-full{height:100%}.min-h-0{min-height:0}.w-2{width:calc(var(--spacing) * 2)}.w-2\\.5{width:calc(var(--spacing) * 2.5)}.w-14{width:calc(var(--spacing) * 14)}.w-full{width:100%}.flex-1{flex:1}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-1{gap:var(--spacing)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.rounded-full{border-radius:2147483647px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-3{padding:calc(var(--spacing) * 3)}.p-6{padding:calc(var(--spacing) * 6)}.px-3{padding-inline:calc(var(--spacing) * 3)}.py-1{padding-block:var(--spacing)}.py-2{padding-block:calc(var(--spacing) * 2)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.text-left{text-align:left}.text-right{text-align:right}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-red-400{color:var(--color-red-400)}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.hover\\:bg-white\\/5:hover{background-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-white\\/5:hover{background-color:color-mix(in oklab,var(--color-white) 5%,transparent)}}}@media(min-width:64rem){.lg\\:grid-cols-\\[280px_1fr\\]{grid-template-columns:280px 1fr}}}:host{all:initial;height:100%;display:block}.l3-root{--bg:var(--primary-background-color,#111827);--card:var(--card-background-color,#1f2937);--fg:var(--primary-text-color,#e5e7eb);--muted:var(--secondary-text-color,#9ca3af);--accent:var(--primary-color,#3b82f6);--line:var(--divider-color,#374151);background:var(--bg);color:var(--fg);height:100%;font-family:var(--paper-font-body1_-_font-family,system-ui, sans-serif)}.l3-root *{border-color:var(--line)}.l3-card{background:var(--card);border:1px solid var(--line);border-radius:.75rem}.l3-muted{color:var(--muted)}.l3-btn{border:1px solid var(--line);background:var(--card);color:var(--fg);cursor:pointer;border-radius:.5rem;align-items:center;gap:.4rem;padding:.35rem .7rem;font-size:.875rem;display:inline-flex}.l3-btn:hover{border-color:var(--accent)}.l3-btn[data-active=true]{background:var(--accent);border-color:var(--accent);color:#fff}.l3-select,.l3-input{background:var(--card);color:var(--fg);border:1px solid var(--line);border-radius:.5rem;padding:.35rem .6rem;font-size:.875rem}.l3-range{width:100%;accent-color:var(--accent)}.leaflet-container{background:#1b2430;border-radius:.75rem;width:100%;height:100%}.l3-pin{border:3px solid var(--c);background-color:#222;background-size:cover;border-radius:50%;width:30px;height:30px;box-shadow:0 1px 6px #0009}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}', m2 = '.leaflet-pane,.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-tile-container,.leaflet-pane>svg,.leaflet-pane>canvas,.leaflet-zoom-box,.leaflet-image-layer,.leaflet-layer{position:absolute;left:0;top:0}.leaflet-container{overflow:hidden}.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-user-drag:none}.leaflet-tile::selection{background:transparent}.leaflet-safari .leaflet-tile{image-rendering:-webkit-optimize-contrast}.leaflet-safari .leaflet-tile-container{width:1600px;height:1600px;-webkit-transform-origin:0 0}.leaflet-marker-icon,.leaflet-marker-shadow{display:block}.leaflet-container .leaflet-overlay-pane svg{max-width:none!important;max-height:none!important}.leaflet-container .leaflet-marker-pane img,.leaflet-container .leaflet-shadow-pane img,.leaflet-container .leaflet-tile-pane img,.leaflet-container img.leaflet-image-layer,.leaflet-container .leaflet-tile{max-width:none!important;max-height:none!important;width:auto;padding:0}.leaflet-container img.leaflet-tile{mix-blend-mode:plus-lighter}.leaflet-container.leaflet-touch-zoom{-ms-touch-action:pan-x pan-y;touch-action:pan-x pan-y}.leaflet-container.leaflet-touch-drag{-ms-touch-action:pinch-zoom;touch-action:none;touch-action:pinch-zoom}.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom{-ms-touch-action:none;touch-action:none}.leaflet-container{-webkit-tap-highlight-color:transparent}.leaflet-container a{-webkit-tap-highlight-color:rgba(51,181,229,.4)}.leaflet-tile{filter:inherit;visibility:hidden}.leaflet-tile-loaded{visibility:inherit}.leaflet-zoom-box{width:0;height:0;-moz-box-sizing:border-box;box-sizing:border-box;z-index:800}.leaflet-overlay-pane svg{-moz-user-select:none}.leaflet-pane{z-index:400}.leaflet-tile-pane{z-index:200}.leaflet-overlay-pane{z-index:400}.leaflet-shadow-pane{z-index:500}.leaflet-marker-pane{z-index:600}.leaflet-tooltip-pane{z-index:650}.leaflet-popup-pane{z-index:700}.leaflet-map-pane canvas{z-index:100}.leaflet-map-pane svg{z-index:200}.leaflet-vml-shape{width:1px;height:1px}.lvml{behavior:url(#default#VML);display:inline-block;position:absolute}.leaflet-control{position:relative;z-index:800;pointer-events:visiblePainted;pointer-events:auto}.leaflet-top,.leaflet-bottom{position:absolute;z-index:1000;pointer-events:none}.leaflet-top{top:0}.leaflet-right{right:0}.leaflet-bottom{bottom:0}.leaflet-left{left:0}.leaflet-control{float:left;clear:both}.leaflet-right .leaflet-control{float:right}.leaflet-top .leaflet-control{margin-top:10px}.leaflet-bottom .leaflet-control{margin-bottom:10px}.leaflet-left .leaflet-control{margin-left:10px}.leaflet-right .leaflet-control{margin-right:10px}.leaflet-fade-anim .leaflet-popup{opacity:0;-webkit-transition:opacity .2s linear;-moz-transition:opacity .2s linear;transition:opacity .2s linear}.leaflet-fade-anim .leaflet-map-pane .leaflet-popup{opacity:1}.leaflet-zoom-animated{-webkit-transform-origin:0 0;-ms-transform-origin:0 0;transform-origin:0 0}svg.leaflet-zoom-animated{will-change:transform}.leaflet-zoom-anim .leaflet-zoom-animated{-webkit-transition:-webkit-transform .25s cubic-bezier(0,0,.25,1);-moz-transition:-moz-transform .25s cubic-bezier(0,0,.25,1);transition:transform .25s cubic-bezier(0,0,.25,1)}.leaflet-zoom-anim .leaflet-tile,.leaflet-pan-anim .leaflet-tile{-webkit-transition:none;-moz-transition:none;transition:none}.leaflet-zoom-anim .leaflet-zoom-hide{visibility:hidden}.leaflet-interactive{cursor:pointer}.leaflet-grab{cursor:-webkit-grab;cursor:-moz-grab;cursor:grab}.leaflet-crosshair,.leaflet-crosshair .leaflet-interactive{cursor:crosshair}.leaflet-popup-pane,.leaflet-control{cursor:auto}.leaflet-dragging .leaflet-grab,.leaflet-dragging .leaflet-grab .leaflet-interactive,.leaflet-dragging .leaflet-marker-draggable{cursor:move;cursor:-webkit-grabbing;cursor:-moz-grabbing;cursor:grabbing}.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer,.leaflet-pane>svg path,.leaflet-tile-container{pointer-events:none}.leaflet-marker-icon.leaflet-interactive,.leaflet-image-layer.leaflet-interactive,.leaflet-pane>svg path.leaflet-interactive,svg.leaflet-image-layer.leaflet-interactive path{pointer-events:visiblePainted;pointer-events:auto}.leaflet-container{background:#ddd;outline-offset:1px}.leaflet-container a{color:#0078a8}.leaflet-zoom-box{border:2px dotted #38f;background:#ffffff80}.leaflet-container{font-family:Helvetica Neue,Arial,Helvetica,sans-serif;font-size:12px;font-size:.75rem;line-height:1.5}.leaflet-bar{box-shadow:0 1px 5px #000000a6;border-radius:4px}.leaflet-bar a{background-color:#fff;border-bottom:1px solid #ccc;width:26px;height:26px;line-height:26px;display:block;text-align:center;text-decoration:none;color:#000}.leaflet-bar a,.leaflet-control-layers-toggle{background-position:50% 50%;background-repeat:no-repeat;display:block}.leaflet-bar a:hover,.leaflet-bar a:focus{background-color:#f4f4f4}.leaflet-bar a:first-child{border-top-left-radius:4px;border-top-right-radius:4px}.leaflet-bar a:last-child{border-bottom-left-radius:4px;border-bottom-right-radius:4px;border-bottom:none}.leaflet-bar a.leaflet-disabled{cursor:default;background-color:#f4f4f4;color:#bbb}.leaflet-touch .leaflet-bar a{width:30px;height:30px;line-height:30px}.leaflet-touch .leaflet-bar a:first-child{border-top-left-radius:2px;border-top-right-radius:2px}.leaflet-touch .leaflet-bar a:last-child{border-bottom-left-radius:2px;border-bottom-right-radius:2px}.leaflet-control-zoom-in,.leaflet-control-zoom-out{font:700 18px Lucida Console,Monaco,monospace;text-indent:1px}.leaflet-touch .leaflet-control-zoom-in,.leaflet-touch .leaflet-control-zoom-out{font-size:22px}.leaflet-control-layers{box-shadow:0 1px 5px #0006;background:#fff;border-radius:5px}.leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAQAAAADQ4RFAAACf0lEQVR4AY1UM3gkARTePdvdoTxXKc+qTl3aU5U6b2Kbkz3Gtq3Zw6ziLGNPzrYx7946Tr6/ee/XeCQ4D3ykPtL5tHno4n0d/h3+xfuWHGLX81cn7r0iTNzjr7LrlxCqPtkbTQEHeqOrTy4Yyt3VCi/IOB0v7rVC7q45Q3Gr5K6jt+3Gl5nCoDD4MtO+j96Wu8atmhGqcNGHObuf8OM/x3AMx38+4Z2sPqzCxRFK2aF2e5Jol56XTLyggAMTL56XOMoS1W4pOyjUcGGQdZxU6qRh7B9Zp+PfpOFlqt0zyDZckPi1ttmIp03jX8gyJ8a/PG2yutpS/Vol7peZIbZcKBAEEheEIAgFbDkz5H6Zrkm2hVWGiXKiF4Ycw0RWKdtC16Q7qe3X4iOMxruonzegJzWaXFrU9utOSsLUmrc0YjeWYjCW4PDMADElpJSSQ0vQvA1Tm6/JlKnqFs1EGyZiFCqnRZTEJJJiKRYzVYzJck2Rm6P4iH+cmSY0YzimYa8l0EtTODFWhcMIMVqdsI2uiTvKmTisIDHJ3od5GILVhBCarCfVRmo4uTjkhrhzkiBV7SsaqS+TzrzM1qpGGUFt28pIySQHR6h7F6KSwGWm97ay+Z+ZqMcEjEWebE7wxCSQwpkhJqoZA5ivCdZDjJepuJ9IQjGGUmuXJdBFUygxVqVsxFsLMbDe8ZbDYVCGKxs+W080max1hFCarCfV+C1KATwcnvE9gRRuMP2prdbWGowm1KB1y+zwMMENkM755cJ2yPDtqhTI6ED1M/82yIDtC/4j4BijjeObflpO9I9MwXTCsSX8jWAFeHr05WoLTJ5G8IQVS/7vwR6ohirYM7f6HzYpogfS3R2OAAAAAElFTkSuQmCC);width:36px;height:36px}.leaflet-retina .leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAA0CAQAAABvcdNgAAAEsklEQVR4AWL4TydIhpZK1kpWOlg0w3ZXP6D2soBtG42jeI6ZmQTHzAxiTbSJsYLjO9HhP+WOmcuhciVnmHVQcJnp7DFvScowZorad/+V/fVzMdMT2g9Cv9guXGv/7pYOrXh2U+RRR3dSd9JRx6bIFc/ekqHI29JC6pJ5ZEh1yWkhkbcFeSjxgx3L2m1cb1C7bceyxA+CNjT/Ifff+/kDk2u/w/33/IeCMOSaWZ4glosqT3DNnNZQ7Cs58/3Ce5HL78iZH/vKVIaYlqzfdLu8Vi7dnvUbEza5Idt36tquZFldl6N5Z/POLof0XLK61mZCmJSWjVF9tEjUluu74IUXvgttuVIHE7YxSkaYhJZam7yiM9Pv82JYfl9nptxZaxMJE4YSPty+vF0+Y2up9d3wwijfjZbabqm/3bZ9ecKHsiGmRflnn1MW4pjHf9oLufyn2z3y1D6n8g8TZhxyzipLNPnAUpsOiuWimg52psrTZYnOWYNDTMuWBWa0tJb4rgq1UvmutpaYEbZlwU3CLJm/ayYjHW5/h7xWLn9Hh1vepDkyf7dE7MtT5LR4e7yYpHrkhOUpEfssBLq2pPhAqoSWKUkk7EDqkmK6RrCEzqDjhNDWNE+XSMvkJRDWlZTmCW0l0PHQGRZY5t1L83kT0Y3l2SItk5JAWHl2dCOBm+fPu3fo5/3v61RMCO9Jx2EEYYhb0rmNQMX/vm7gqOEJLcXTGw3CAuRNeyaPWwjR8PRqKQ1PDA/dpv+on9Shox52WFnx0KY8onHayrJzm87i5h9xGw/tfkev0jGsQizqezUKjk12hBMKJ4kbCqGPVNXudyyrShovGw5CgxsRICxF6aRmSjlBnHRzg7Gx8fKqEubI2rahQYdR1YgDIRQO7JvQyD52hoIQx0mxa0ODtW2Iozn1le2iIRdzwWewedyZzewidueOGqlsn1MvcnQpuVwLGG3/IR1hIKxCjelIDZ8ldqWz25jWAsnldEnK0Zxro19TGVb2ffIZEsIO89EIEDvKMPrzmBOQcKQ+rroye6NgRRxqR4U8EAkz0CL6uSGOm6KQCdWjvjRiSP1BPalCRS5iQYiEIvxuBMJEWgzSoHADcVMuN7IuqqTeyUPq22qFimFtxDyBBJEwNyt6TM88blFHao/6tWWhuuOM4SAK4EI4QmFHA+SEyWlp4EQoJ13cYGzMu7yszEIBOm2rVmHUNqwAIQabISNMRstmdhNWcFLsSm+0tjJH1MdRxO5Nx0WDMhCtgD6OKgZeljJqJKc9po8juskR9XN0Y1lZ3mWjLR9JCO1jRDMd0fpYC2VnvjBSEFg7wBENc0R9HFlb0xvF1+TBEpF68d+DHR6IOWVv2BECtxo46hOFUBd/APU57WIoEwJhIi2CdpyZX0m93BZicktMj1AS9dClteUFAUNUIEygRZCtik5zSxI9MubTBH1GOiHsiLJ3OCoSZkILa9PxiN0EbvhsAo8tdAf9Seepd36lGWHmtNANTv5Jd0z4QYyeo/UEJqxKRpg5LZx6btLPsOaEmdMyxYdlc8LMaJnikDlhclqmPiQnTEpLUIZEwkRagjYkEibQErwhkTAKCLQEbUgkzJQWc/0PstHHcfEdQ+UAAAAASUVORK5CYII=);background-size:26px 26px}.leaflet-touch .leaflet-control-layers-toggle{width:44px;height:44px}.leaflet-control-layers .leaflet-control-layers-list,.leaflet-control-layers-expanded .leaflet-control-layers-toggle{display:none}.leaflet-control-layers-expanded .leaflet-control-layers-list{display:block;position:relative}.leaflet-control-layers-expanded{padding:6px 10px 6px 6px;color:#333;background:#fff}.leaflet-control-layers-scrollbar{overflow-y:scroll;overflow-x:hidden;padding-right:5px}.leaflet-control-layers-selector{margin-top:2px;position:relative;top:1px}.leaflet-control-layers label{display:block;font-size:13px;font-size:1.08333em}.leaflet-control-layers-separator{height:0;border-top:1px solid #ddd;margin:5px -10px 5px -6px}.leaflet-default-icon-path{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=)}.leaflet-container .leaflet-control-attribution{background:#fff;background:#fffc;margin:0}.leaflet-control-attribution,.leaflet-control-scale-line{padding:0 5px;color:#333;line-height:1.4}.leaflet-control-attribution a{text-decoration:none}.leaflet-control-attribution a:hover,.leaflet-control-attribution a:focus{text-decoration:underline}.leaflet-attribution-flag{display:inline!important;vertical-align:baseline!important;width:1em;height:.6669em}.leaflet-left .leaflet-control-scale{margin-left:5px}.leaflet-bottom .leaflet-control-scale{margin-bottom:5px}.leaflet-control-scale-line{border:2px solid #777;border-top:none;line-height:1.1;padding:2px 5px 1px;white-space:nowrap;-moz-box-sizing:border-box;box-sizing:border-box;background:#fffc;text-shadow:1px 1px #fff}.leaflet-control-scale-line:not(:first-child){border-top:2px solid #777;border-bottom:none;margin-top:-2px}.leaflet-control-scale-line:not(:first-child):not(:last-child){border-bottom:2px solid #777}.leaflet-touch .leaflet-control-attribution,.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{box-shadow:none}.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{border:2px solid rgba(0,0,0,.2);background-clip:padding-box}.leaflet-popup{position:absolute;text-align:center;margin-bottom:20px}.leaflet-popup-content-wrapper{padding:1px;text-align:left;border-radius:12px}.leaflet-popup-content{margin:13px 24px 13px 20px;line-height:1.3;font-size:13px;font-size:1.08333em;min-height:1px}.leaflet-popup-content p{margin:1.3em 0}.leaflet-popup-tip-container{width:40px;height:20px;position:absolute;left:50%;margin-top:-1px;margin-left:-20px;overflow:hidden;pointer-events:none}.leaflet-popup-tip{width:17px;height:17px;padding:1px;margin:-10px auto 0;pointer-events:auto;-webkit-transform:rotate(45deg);-moz-transform:rotate(45deg);-ms-transform:rotate(45deg);transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{background:#fff;color:#333;box-shadow:0 3px 14px #0006}.leaflet-container a.leaflet-popup-close-button{position:absolute;top:0;right:0;border:none;text-align:center;width:24px;height:24px;font:16px/24px Tahoma,Verdana,sans-serif;color:#757575;text-decoration:none;background:transparent}.leaflet-container a.leaflet-popup-close-button:hover,.leaflet-container a.leaflet-popup-close-button:focus{color:#585858}.leaflet-popup-scrolled{overflow:auto}.leaflet-oldie .leaflet-popup-content-wrapper{-ms-zoom:1}.leaflet-oldie .leaflet-popup-tip{width:24px;margin:0 auto;-ms-filter:"progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";filter:progid:DXImageTransform.Microsoft.Matrix(M11=.70710678,M12=.70710678,M21=-.70710678,M22=.70710678)}.leaflet-oldie .leaflet-control-zoom,.leaflet-oldie .leaflet-control-layers,.leaflet-oldie .leaflet-popup-content-wrapper,.leaflet-oldie .leaflet-popup-tip{border:1px solid #999}.leaflet-div-icon{background:#fff;border:1px solid #666}.leaflet-tooltip{position:absolute;padding:6px;background-color:#fff;border:1px solid #fff;border-radius:3px;color:#222;white-space:nowrap;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;pointer-events:none;box-shadow:0 1px 3px #0006}.leaflet-tooltip.leaflet-interactive{cursor:pointer;pointer-events:auto}.leaflet-tooltip-top:before,.leaflet-tooltip-bottom:before,.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{position:absolute;pointer-events:none;border:6px solid transparent;background:transparent;content:""}.leaflet-tooltip-bottom{margin-top:6px}.leaflet-tooltip-top{margin-top:-6px}.leaflet-tooltip-bottom:before,.leaflet-tooltip-top:before{left:50%;margin-left:-6px}.leaflet-tooltip-top:before{bottom:0;margin-bottom:-12px;border-top-color:#fff}.leaflet-tooltip-bottom:before{top:0;margin-top:-12px;margin-left:-6px;border-bottom-color:#fff}.leaflet-tooltip-left{margin-left:-6px}.leaflet-tooltip-right{margin-left:6px}.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{top:50%;margin-top:-6px}.leaflet-tooltip-left:before{right:0;margin-right:-12px;border-left-color:#fff}.leaflet-tooltip-right:before{left:0;margin-left:-12px;border-right-color:#fff}@media print{.leaflet-control{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
Tb.autoAddCss = !1;
class p2 extends HTMLElement {
  constructor() {
    super(...arguments);
    $u(this, "_hass");
    $u(this, "root");
    $u(this, "mounted", !1);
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
    p.textContent = m2 + wb.css() + Pv;
    const _ = document.createElement("div");
    _.style.height = "100%", d.append(p, _);
    const x = document.createElement("style");
    x.textContent = (Pv.match(/@property[^{]+\{[^}]*\}/g) ?? []).join(`
`), document.head.appendChild(x), this.style.display = "block", this.style.height = "100%", this.style.overflow = "auto", this.root = Sy.createRoot(_);
    const z = {
      callWS: (U) => this._hass.callWS(U),
      get themes() {
        var U;
        return (U = Z._hass) == null ? void 0 : U.themes;
      }
    }, Z = this;
    this.root.render(/* @__PURE__ */ X.jsx(d2, { hass: z }));
  }
  disconnectedCallback() {
    var d;
    (d = this.root) == null || d.unmount(), this.mounted = !1;
  }
}
customElements.get("life360-history-panel") || customElements.define("life360-history-panel", p2);
