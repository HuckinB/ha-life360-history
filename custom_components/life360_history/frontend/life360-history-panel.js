var fy = Object.defineProperty;
var hy = (c, m, d) => m in c ? fy(c, m, { enumerable: !0, configurable: !0, writable: !0, value: d }) : c[m] = d;
var tc = (c, m, d) => hy(c, typeof m != "symbol" ? m + "" : m, d);
function vd(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var Uh = { exports: {} }, us = {};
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
  if (Xg) return us;
  Xg = 1;
  var c = Symbol.for("react.transitional.element"), m = Symbol.for("react.fragment");
  function d(p, _, S) {
    var E = null;
    if (S !== void 0 && (E = "" + S), _.key !== void 0 && (E = "" + _.key), "key" in _) {
      S = {};
      for (var U in _)
        U !== "key" && (S[U] = _[U]);
    } else S = _;
    return _ = S.ref, {
      $$typeof: c,
      type: p,
      key: E,
      ref: _ !== void 0 ? _ : null,
      props: S
    };
  }
  return us.Fragment = m, us.jsx = d, us.jsxs = d, us;
}
var Qg;
function my() {
  return Qg || (Qg = 1, Uh.exports = dy()), Uh.exports;
}
var Y = my(), Zh = { exports: {} }, cs = {}, Hh = { exports: {} }, jh = {};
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
  return Ig || (Ig = 1, (function(c) {
    function m(K, ut) {
      var Q = K.length;
      K.push(ut);
      t: for (; 0 < Q; ) {
        var qt = Q - 1 >>> 1, $ = K[qt];
        if (0 < _($, ut))
          K[qt] = ut, K[Q] = $, Q = qt;
        else break t;
      }
    }
    function d(K) {
      return K.length === 0 ? null : K[0];
    }
    function p(K) {
      if (K.length === 0) return null;
      var ut = K[0], Q = K.pop();
      if (Q !== ut) {
        K[0] = Q;
        t: for (var qt = 0, $ = K.length, Lt = $ >>> 1; qt < Lt; ) {
          var ae = 2 * (qt + 1) - 1, V = K[ae], y = ae + 1, R = K[y];
          if (0 > _(V, Q))
            y < $ && 0 > _(R, V) ? (K[qt] = R, K[y] = Q, qt = y) : (K[qt] = V, K[ae] = Q, qt = ae);
          else if (y < $ && 0 > _(R, Q))
            K[qt] = R, K[y] = Q, qt = y;
          else break t;
        }
      }
      return ut;
    }
    function _(K, ut) {
      var Q = K.sortIndex - ut.sortIndex;
      return Q !== 0 ? Q : K.id - ut.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var S = performance;
      c.unstable_now = function() {
        return S.now();
      };
    } else {
      var E = Date, U = E.now();
      c.unstable_now = function() {
        return E.now() - U;
      };
    }
    var Z = [], H = [], P = 1, w = null, j = 3, it = !1, gt = !1, nt = !1, et = !1, dt = typeof setTimeout == "function" ? setTimeout : null, yt = typeof clearTimeout == "function" ? clearTimeout : null, ft = typeof setImmediate < "u" ? setImmediate : null;
    function Gt(K) {
      for (var ut = d(H); ut !== null; ) {
        if (ut.callback === null) p(H);
        else if (ut.startTime <= K)
          p(H), ut.sortIndex = ut.expirationTime, m(Z, ut);
        else break;
        ut = d(H);
      }
    }
    function Qt(K) {
      if (nt = !1, Gt(K), !gt)
        if (d(Z) !== null)
          gt = !0, J || (J = !0, Bt());
        else {
          var ut = d(H);
          ut !== null && de(Qt, ut.startTime - K);
        }
    }
    var J = !1, W = -1, mt = 5, ee = -1;
    function It() {
      return et ? !0 : !(c.unstable_now() - ee < mt);
    }
    function zt() {
      if (et = !1, J) {
        var K = c.unstable_now();
        ee = K;
        var ut = !0;
        try {
          t: {
            gt = !1, nt && (nt = !1, yt(W), W = -1), it = !0;
            var Q = j;
            try {
              e: {
                for (Gt(K), w = d(Z); w !== null && !(w.expirationTime > K && It()); ) {
                  var qt = w.callback;
                  if (typeof qt == "function") {
                    w.callback = null, j = w.priorityLevel;
                    var $ = qt(
                      w.expirationTime <= K
                    );
                    if (K = c.unstable_now(), typeof $ == "function") {
                      w.callback = $, Gt(K), ut = !0;
                      break e;
                    }
                    w === d(Z) && p(Z), Gt(K);
                  } else p(Z);
                  w = d(Z);
                }
                if (w !== null) ut = !0;
                else {
                  var Lt = d(H);
                  Lt !== null && de(
                    Qt,
                    Lt.startTime - K
                  ), ut = !1;
                }
              }
              break t;
            } finally {
              w = null, j = Q, it = !1;
            }
            ut = void 0;
          }
        } finally {
          ut ? Bt() : J = !1;
        }
      }
    }
    var Bt;
    if (typeof ft == "function")
      Bt = function() {
        ft(zt);
      };
    else if (typeof MessageChannel < "u") {
      var Ve = new MessageChannel(), _e = Ve.port2;
      Ve.port1.onmessage = zt, Bt = function() {
        _e.postMessage(null);
      };
    } else
      Bt = function() {
        dt(zt, 0);
      };
    function de(K, ut) {
      W = dt(function() {
        K(c.unstable_now());
      }, ut);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(K) {
      K.callback = null;
    }, c.unstable_forceFrameRate = function(K) {
      0 > K || 125 < K ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : mt = 0 < K ? Math.floor(1e3 / K) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, c.unstable_next = function(K) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var ut = 3;
          break;
        default:
          ut = j;
      }
      var Q = j;
      j = ut;
      try {
        return K();
      } finally {
        j = Q;
      }
    }, c.unstable_requestPaint = function() {
      et = !0;
    }, c.unstable_runWithPriority = function(K, ut) {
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
      var Q = j;
      j = K;
      try {
        return ut();
      } finally {
        j = Q;
      }
    }, c.unstable_scheduleCallback = function(K, ut, Q) {
      var qt = c.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? qt + Q : qt) : Q = qt, K) {
        case 1:
          var $ = -1;
          break;
        case 2:
          $ = 250;
          break;
        case 5:
          $ = 1073741823;
          break;
        case 4:
          $ = 1e4;
          break;
        default:
          $ = 5e3;
      }
      return $ = Q + $, K = {
        id: P++,
        callback: ut,
        priorityLevel: K,
        startTime: Q,
        expirationTime: $,
        sortIndex: -1
      }, Q > qt ? (K.sortIndex = Q, m(H, K), d(Z) === null && K === d(H) && (nt ? (yt(W), W = -1) : nt = !0, de(Qt, Q - qt))) : (K.sortIndex = $, m(Z, K), gt || it || (gt = !0, J || (J = !0, Bt()))), K;
    }, c.unstable_shouldYield = It, c.unstable_wrapCallback = function(K) {
      var ut = j;
      return function() {
        var Q = j;
        j = ut;
        try {
          return K.apply(this, arguments);
        } finally {
          j = Q;
        }
      };
    };
  })(jh)), jh;
}
var Kg;
function gy() {
  return Kg || (Kg = 1, Hh.exports = py()), Hh.exports;
}
var kh = { exports: {} }, Tt = {};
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
  if (Jg) return Tt;
  Jg = 1;
  var c = Symbol.for("react.transitional.element"), m = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), p = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), E = Symbol.for("react.context"), U = Symbol.for("react.forward_ref"), Z = Symbol.for("react.suspense"), H = Symbol.for("react.memo"), P = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), j = Symbol.for("react.view_transition"), it = Symbol.iterator;
  function gt(y) {
    return y === null || typeof y != "object" ? null : (y = it && y[it] || y["@@iterator"], typeof y == "function" ? y : null);
  }
  var nt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, et = Object.assign, dt = {};
  function yt(y, R, X) {
    this.props = y, this.context = R, this.refs = dt, this.updater = X || nt;
  }
  yt.prototype.isReactComponent = {}, yt.prototype.setState = function(y, R) {
    if (typeof y != "object" && typeof y != "function" && y != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, y, R, "setState");
  }, yt.prototype.forceUpdate = function(y) {
    this.updater.enqueueForceUpdate(this, y, "forceUpdate");
  };
  function ft() {
  }
  ft.prototype = yt.prototype;
  function Gt(y, R, X) {
    this.props = y, this.context = R, this.refs = dt, this.updater = X || nt;
  }
  var Qt = Gt.prototype = new ft();
  Qt.constructor = Gt, et(Qt, yt.prototype), Qt.isPureReactComponent = !0;
  var J = Array.isArray;
  function W() {
  }
  var mt = { H: null, A: null, T: null, S: null }, ee = Object.prototype.hasOwnProperty;
  function It(y, R, X) {
    var at = X.ref;
    return {
      $$typeof: c,
      type: y,
      key: R,
      ref: at !== void 0 ? at : null,
      props: X
    };
  }
  function zt(y, R) {
    return It(y.type, R, y.props);
  }
  function Bt(y) {
    return typeof y == "object" && y !== null && y.$$typeof === c;
  }
  function Ve(y) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + y.replace(/[=:]/g, function(X) {
      return R[X];
    });
  }
  var _e = /\/+/g;
  function de(y, R) {
    return typeof y == "object" && y !== null && y.key != null ? Ve("" + y.key) : R.toString(36);
  }
  function K(y) {
    switch (y.status) {
      case "fulfilled":
        return y.value;
      case "rejected":
        throw y.reason;
      default:
        switch (typeof y.status == "string" ? y.then(W, W) : (y.status = "pending", y.then(
          function(R) {
            y.status === "pending" && (y.status = "fulfilled", y.value = R);
          },
          function(R) {
            y.status === "pending" && (y.status = "rejected", y.reason = R);
          }
        )), y.status) {
          case "fulfilled":
            return y.value;
          case "rejected":
            throw y.reason;
        }
    }
    throw y;
  }
  function ut(y, R, X, at, wt) {
    var jt = typeof y;
    (jt === "undefined" || jt === "boolean") && (y = null);
    var kt = !1;
    if (y === null) kt = !0;
    else
      switch (jt) {
        case "bigint":
        case "string":
        case "number":
          kt = !0;
          break;
        case "object":
          switch (y.$$typeof) {
            case c:
            case m:
              kt = !0;
              break;
            case P:
              return kt = y._init, ut(
                kt(y._payload),
                R,
                X,
                at,
                wt
              );
          }
      }
    if (kt)
      return wt = wt(y), kt = at === "" ? "." + de(y, 0) : at, J(wt) ? (X = "", kt != null && (X = kt.replace(_e, "$&/") + "/"), ut(wt, R, X, "", function(yn) {
        return yn;
      })) : wt != null && (Bt(wt) && (wt = zt(
        wt,
        X + (wt.key == null || y && y.key === wt.key ? "" : ("" + wt.key).replace(
          _e,
          "$&/"
        ) + "/") + kt
      )), R.push(wt)), 1;
    kt = 0;
    var rt = at === "" ? "." : at + ":";
    if (J(y))
      for (var _t = 0; _t < y.length; _t++)
        at = y[_t], jt = rt + de(at, _t), kt += ut(
          at,
          R,
          X,
          jt,
          wt
        );
    else if (_t = gt(y), typeof _t == "function")
      for (y = _t.call(y), _t = 0; !(at = y.next()).done; )
        at = at.value, jt = rt + de(at, _t++), kt += ut(
          at,
          R,
          X,
          jt,
          wt
        );
    else if (jt === "object") {
      if (typeof y.then == "function")
        return ut(
          K(y),
          R,
          X,
          at,
          wt
        );
      throw R = String(y), Error(
        "Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(y).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return kt;
  }
  function Q(y, R, X) {
    if (y == null) return y;
    var at = [], wt = 0;
    return ut(y, at, "", "", function(jt) {
      return R.call(X, jt, wt++);
    }), at;
  }
  function qt(y) {
    if (y._status === -1) {
      var R = y._result, X = R();
      X.then(
        function(at) {
          (y._status === 0 || y._status === -1) && (y._status = 1, y._result = at, X.status === void 0 && (X.status = "fulfilled", X.value = at));
        },
        function(at) {
          (y._status === 0 || y._status === -1) && (y._status = 2, y._result = at, X.status === void 0 && (X.status = "rejected", X.reason = at));
        }
      ), y._status === -1 && (y._status = 0, y._result = X);
    }
    if (y._status === 1) return y._result.default;
    throw y._result;
  }
  var $ = typeof reportError == "function" ? reportError : function(y) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var R = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof y == "object" && y !== null && typeof y.message == "string" ? String(y.message) : String(y),
        error: y
      });
      if (!window.dispatchEvent(R)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", y);
      return;
    }
    console.error(y);
  };
  function Lt(y) {
    var R = mt.T, X = {};
    X.types = R !== null ? R.types : null, mt.T = X;
    try {
      var at = y(), wt = mt.S;
      wt !== null && wt(X, at), typeof at == "object" && at !== null && typeof at.then == "function" && at.then(W, $);
    } catch (jt) {
      $(jt);
    } finally {
      R !== null && X.types !== null && (R.types = X.types), mt.T = R;
    }
  }
  function ae(y) {
    var R = mt.T;
    if (R !== null) {
      var X = R.types;
      X === null ? R.types = [y] : X.indexOf(y) === -1 && X.push(y);
    } else Lt(ae.bind(null, y));
  }
  var V = {
    map: Q,
    forEach: function(y, R, X) {
      Q(
        y,
        function() {
          R.apply(this, arguments);
        },
        X
      );
    },
    count: function(y) {
      var R = 0;
      return Q(y, function() {
        R++;
      }), R;
    },
    toArray: function(y) {
      return Q(y, function(R) {
        return R;
      }) || [];
    },
    only: function(y) {
      if (!Bt(y))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return y;
    }
  };
  return Tt.Activity = w, Tt.Children = V, Tt.Component = yt, Tt.Fragment = d, Tt.Profiler = _, Tt.PureComponent = Gt, Tt.StrictMode = p, Tt.Suspense = Z, Tt.ViewTransition = j, Tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = mt, Tt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(y) {
      return mt.H.useMemoCache(y);
    }
  }, Tt.addTransitionType = ae, Tt.cache = function(y) {
    return function() {
      return y.apply(null, arguments);
    };
  }, Tt.cacheSignal = function() {
    return null;
  }, Tt.cloneElement = function(y, R, X) {
    if (y == null)
      throw Error(
        "The argument must be a React element, but you passed " + y + "."
      );
    var at = et({}, y.props), wt = y.key;
    if (R != null)
      for (jt in R.key !== void 0 && (wt = "" + R.key), R)
        !ee.call(R, jt) || jt === "key" || jt === "__self" || jt === "__source" || jt === "ref" && R.ref === void 0 || (at[jt] = R[jt]);
    var jt = arguments.length - 2;
    if (jt === 1) at.children = X;
    else if (1 < jt) {
      for (var kt = Array(jt), rt = 0; rt < jt; rt++)
        kt[rt] = arguments[rt + 2];
      at.children = kt;
    }
    return It(y.type, wt, at);
  }, Tt.createContext = function(y) {
    return y = {
      $$typeof: E,
      _currentValue: y,
      _currentValue2: y,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, y.Provider = y, y.Consumer = {
      $$typeof: S,
      _context: y
    }, y;
  }, Tt.createElement = function(y, R, X) {
    var at, wt = {}, jt = null;
    if (R != null)
      for (at in R.key !== void 0 && (jt = "" + R.key), R)
        ee.call(R, at) && at !== "key" && at !== "__self" && at !== "__source" && (wt[at] = R[at]);
    var kt = arguments.length - 2;
    if (kt === 1) wt.children = X;
    else if (1 < kt) {
      for (var rt = Array(kt), _t = 0; _t < kt; _t++)
        rt[_t] = arguments[_t + 2];
      wt.children = rt;
    }
    if (y && y.defaultProps)
      for (at in kt = y.defaultProps, kt)
        wt[at] === void 0 && (wt[at] = kt[at]);
    return It(y, jt, wt);
  }, Tt.createRef = function() {
    return { current: null };
  }, Tt.forwardRef = function(y) {
    return { $$typeof: U, render: y };
  }, Tt.isValidElement = Bt, Tt.lazy = function(y) {
    return {
      $$typeof: P,
      _payload: { _status: -1, _result: y },
      _init: qt
    };
  }, Tt.memo = function(y, R) {
    return {
      $$typeof: H,
      type: y,
      compare: R === void 0 ? null : R
    };
  }, Tt.startTransition = Lt, Tt.unstable_useCacheRefresh = function() {
    return mt.H.useCacheRefresh();
  }, Tt.use = function(y) {
    return mt.H.use(y);
  }, Tt.useActionState = function(y, R, X) {
    return mt.H.useActionState(y, R, X);
  }, Tt.useCallback = function(y, R) {
    return mt.H.useCallback(y, R);
  }, Tt.useContext = function(y) {
    return mt.H.useContext(y);
  }, Tt.useDebugValue = function() {
  }, Tt.useDeferredValue = function(y, R) {
    return mt.H.useDeferredValue(y, R);
  }, Tt.useEffect = function(y, R) {
    return mt.H.useEffect(y, R);
  }, Tt.useEffectEvent = function(y) {
    return mt.H.useEffectEvent(y);
  }, Tt.useId = function() {
    return mt.H.useId();
  }, Tt.useImperativeHandle = function(y, R, X) {
    return mt.H.useImperativeHandle(y, R, X);
  }, Tt.useInsertionEffect = function(y, R) {
    return mt.H.useInsertionEffect(y, R);
  }, Tt.useLayoutEffect = function(y, R) {
    return mt.H.useLayoutEffect(y, R);
  }, Tt.useMemo = function(y, R) {
    return mt.H.useMemo(y, R);
  }, Tt.useOptimistic = function(y, R) {
    return mt.H.useOptimistic(y, R);
  }, Tt.useReducer = function(y, R, X) {
    return mt.H.useReducer(y, R, X);
  }, Tt.useRef = function(y) {
    return mt.H.useRef(y);
  }, Tt.useState = function(y) {
    return mt.H.useState(y);
  }, Tt.useSyncExternalStore = function(y, R, X) {
    return mt.H.useSyncExternalStore(
      y,
      R,
      X
    );
  }, Tt.useTransition = function() {
    return mt.H.useTransition();
  }, Tt.version = "19.3.1", Tt;
}
var Fg;
function _d() {
  return Fg || (Fg = 1, kh.exports = vy()), kh.exports;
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
  var c = _d();
  function m(P) {
    var w = "https://react.dev/errors/" + P;
    if (1 < arguments.length) {
      w += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        w += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + P + "; visit " + w + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, _ = Symbol.for("react.portal"), S = Symbol.for("react.recoverable"), E = Symbol.for("react.optimistic_key");
  function U(P, w, j) {
    var it = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: it == null ? null : it === E ? E : "" + it,
      children: P,
      containerInfo: w,
      implementation: j
    };
  }
  var Z = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function H(P, w) {
    if (P === "font") return "";
    if (typeof w == "string")
      return w === "use-credentials" ? w : "";
  }
  return Ge.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = p, Ge.browser = function(P) {
    return { $$typeof: S, _reason: P };
  }, Ge.createPortal = function(P, w) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!w || w.nodeType !== 1 && w.nodeType !== 9 && w.nodeType !== 11)
      throw Error(m(299));
    return U(P, w, null, j);
  }, Ge.flushSync = function(P) {
    var w = Z.T, j = p.p;
    try {
      if (Z.T = null, p.p = 2, P) return P();
    } finally {
      Z.T = w, p.p = j, p.d.f();
    }
  }, Ge.preconnect = function(P, w) {
    typeof P == "string" && (w ? (w = w.crossOrigin, w = typeof w == "string" ? w === "use-credentials" ? w : "" : void 0) : w = null, p.d.C(P, w));
  }, Ge.prefetchDNS = function(P) {
    typeof P == "string" && p.d.D(P);
  }, Ge.preinit = function(P, w) {
    if (typeof P == "string" && w && typeof w.as == "string") {
      var j = w.as, it = H(j, w.crossOrigin), gt = typeof w.integrity == "string" ? w.integrity : void 0, nt = typeof w.fetchPriority == "string" ? w.fetchPriority : void 0;
      j === "style" ? p.d.S(
        P,
        typeof w.precedence == "string" ? w.precedence : void 0,
        {
          crossOrigin: it,
          integrity: gt,
          fetchPriority: nt
        }
      ) : j === "script" && p.d.X(P, {
        crossOrigin: it,
        integrity: gt,
        fetchPriority: nt,
        nonce: typeof w.nonce == "string" ? w.nonce : void 0
      });
    }
  }, Ge.preinitModule = function(P, w) {
    if (typeof P == "string")
      if (typeof w == "object" && w !== null) {
        if (w.as == null || w.as === "script") {
          var j = H(
            w.as,
            w.crossOrigin
          );
          p.d.M(P, {
            crossOrigin: j,
            integrity: typeof w.integrity == "string" ? w.integrity : void 0,
            nonce: typeof w.nonce == "string" ? w.nonce : void 0,
            fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0
          });
        }
      } else w == null && p.d.M(P);
  }, Ge.preload = function(P, w) {
    if (typeof P == "string" && typeof w == "object" && w !== null && typeof w.as == "string") {
      var j = w.as, it = H(j, w.crossOrigin);
      p.d.L(P, j, {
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
  }, Ge.preloadModule = function(P, w) {
    if (typeof P == "string")
      if (w) {
        var j = H(w.as, w.crossOrigin);
        p.d.m(P, {
          as: typeof w.as == "string" && w.as !== "script" ? w.as : void 0,
          crossOrigin: j,
          integrity: typeof w.integrity == "string" ? w.integrity : void 0,
          nonce: typeof w.nonce == "string" ? w.nonce : void 0,
          fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0
        });
      } else p.d.m(P);
  }, Ge.requestFormReset = function(P) {
    p.d.r(P);
  }, Ge.unstable_batchedUpdates = function(P, w) {
    return P(w);
  }, Ge.useFormState = function(P, w, j) {
    return Z.H.useFormState(P, w, j);
  }, Ge.useFormStatus = function() {
    return Z.H.useHostTransitionStatus();
  }, Ge.version = "19.3.1", Ge;
}
var $g;
function yy() {
  if ($g) return Ph.exports;
  $g = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (m) {
        console.error(m);
      }
  }
  return c(), Ph.exports = _y(), Ph.exports;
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
  if (tv) return cs;
  tv = 1;
  var c = gy(), m = _d(), d = yy();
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
  function U(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function Z(t) {
    if (S(t) !== t)
      throw Error(p(188));
  }
  function H(t) {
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
  function P(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = P(t), e !== null) return e;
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
    return i === null || nt(
      e,
      t,
      i.child,
      { foundSelf: !1 }
    ), e;
  }
  function nt(t, e, i, a) {
    for (; i !== null; ) {
      if (i === e) a.foundSelf = !0;
      else if (i.tag === 5 || i.tag === 27 || i.tag === 6) {
        if (a.foundSelf) return t[1] = i, !0;
        t[0] = i;
      } else if ((i.tag !== 22 || i.memoizedState === null) && nt(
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
  function et(t) {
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
  var dt = null, yt = null;
  function ft(t, e, i) {
    return t === i ? !0 : t === e ? (dt = t, !0) : !1;
  }
  function Gt(t, e, i) {
    return t === i ? (yt = t, !1) : t === e ? (yt !== null && (dt = t), !0) : !1;
  }
  function Qt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function J(t, e, i) {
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
  var W = Object.assign, mt = Symbol.for("react.element"), ee = Symbol.for("react.transitional.element"), It = Symbol.for("react.portal"), zt = Symbol.for("react.fragment"), Bt = Symbol.for("react.strict_mode"), Ve = Symbol.for("react.profiler"), _e = Symbol.for("react.consumer"), de = Symbol.for("react.context"), K = Symbol.for("react.forward_ref"), ut = Symbol.for("react.suspense"), Q = Symbol.for("react.suspense_list"), qt = Symbol.for("react.memo"), $ = Symbol.for("react.lazy"), Lt = Symbol.for("react.activity"), ae = Symbol.for("react.legacy_hidden"), V = Symbol.for("react.memo_cache_sentinel"), y = Symbol.for("react.view_transition"), R = Symbol.for("react.recoverable"), X = Symbol.iterator;
  function at(t) {
    return t === null || typeof t != "object" ? null : (t = X && t[X] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var wt = Symbol.for("react.client.reference");
  function jt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === wt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case zt:
        return "Fragment";
      case Ve:
        return "Profiler";
      case Bt:
        return "StrictMode";
      case ut:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case Lt:
        return "Activity";
      case y:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case It:
          return "Portal";
        case de:
          return t.displayName || "Context";
        case _e:
          return (t._context.displayName || "Context") + ".Consumer";
        case K:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case qt:
          return e = t.displayName || null, e !== null ? e : jt(t.type) || "Memo";
        case $:
          e = t._payload, t = t._init;
          try {
            return jt(t(e));
          } catch {
          }
      }
    return null;
  }
  var kt = Array.isArray, rt = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _t = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, yn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xo = [], Ei = -1;
  function bn(t) {
    return { current: t };
  }
  function ye(t) {
    0 > Ei || (t.current = Xo[Ei], Xo[Ei] = null, Ei--);
  }
  function Vt(t, e) {
    Ei++, Xo[Ei] = t.current, t.current = e;
  }
  var Mn = bn(null), Ki = bn(null), Cn = bn(null), Ia = bn(null);
  function Ka(t, e) {
    switch (Vt(Cn, e), Vt(Ki, t), Vt(Mn, null), e.nodeType) {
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
    ye(Mn), Vt(Mn, t);
  }
  function Ji() {
    ye(Mn), ye(Ki), ye(Cn);
  }
  function Qo(t) {
    var e = t.memoizedState;
    e !== null && (jo._currentValue = e.memoizedState, Vt(Ia, t)), e = Mn.current;
    var i = ng(e, t.type);
    e !== i && (Vt(Ki, t), Vt(Mn, i));
  }
  function Fi(t) {
    Ki.current === t && (ye(Mn), ye(Ki)), Ia.current === t && (ye(Ia), jo._currentValue = yn);
  }
  var Zl, Io;
  function ai(t) {
    if (Zl === void 0)
      try {
        throw Error();
      } catch (i) {
        var e = i.stack.trim().match(/\n( *(at )?)/);
        Zl = e && e[1] || "", Io = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zl + t + Io;
  }
  var Hl = !1;
  function jl(t, e) {
    if (!t || Hl) return "";
    Hl = !0;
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
                } catch (F) {
                  var z = F;
                }
                Reflect.construct(t, [], q);
              } else {
                try {
                  q.call();
                } catch (F) {
                  z = F;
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
              } catch (F) {
                z = F;
              }
              (q = t()) && typeof q.catch == "function" && q.catch(function() {
              });
            }
          } catch (F) {
            if (F && z && typeof F.stack == "string")
              return [F.stack, z.stack];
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
        var b = f.split(`
`), O = g.split(`
`);
        for (o = a = 0; a < b.length && !b[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; o < O.length && !O[o].includes(
          "DetermineComponentFrameRoot"
        ); )
          o++;
        if (a === b.length || o === O.length)
          for (a = b.length - 1, o = O.length - 1; 1 <= a && 0 <= o && b[a] !== O[o]; )
            o--;
        for (; 1 <= a && 0 <= o; a--, o--)
          if (b[a] !== O[o]) {
            if (a !== 1 || o !== 1)
              do
                if (a--, o--, 0 > o || b[a] !== O[o]) {
                  var D = `
` + b[a].replace(" at new ", " at ");
                  return t.displayName && D.includes("<anonymous>") && (D = D.replace("<anonymous>", t.displayName)), D;
                }
              while (1 <= a && 0 <= o);
            break;
          }
      }
    } finally {
      Hl = !1, Error.prepareStackTrace = i;
    }
    return (i = t ? t.displayName || t.name : "") ? ai(i) : "";
  }
  function gc(t, e) {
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
        return jl(t.type, !1);
      case 11:
        return jl(t.type.render, !1);
      case 1:
        return jl(t.type, !0);
      case 31:
        return ai("Activity");
      case 30:
        return ai("ViewTransition");
      default:
        return "";
    }
  }
  function Ko(t) {
    try {
      var e = "", i = null;
      do
        e += gc(t, i), i = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Ja = Object.prototype.hasOwnProperty, kl = c.unstable_scheduleCallback, Jo = c.unstable_cancelCallback, Fa = c.unstable_shouldYield, vc = c.unstable_requestPaint, Fe = c.unstable_now, bs = c.unstable_getCurrentPriorityLevel, Fo = c.unstable_ImmediatePriority, Wo = c.unstable_UserBlockingPriority, Pl = c.unstable_NormalPriority, _c = c.unstable_LowPriority, xs = c.unstable_IdlePriority, yc = c.log, bc = c.unstable_setDisableYieldValue, Wa = null, Ue = null;
  function li(t) {
    if (typeof yc == "function" && bc(t), Ue && typeof Ue.setStrictMode == "function")
      try {
        Ue.setStrictMode(Wa, t);
      } catch {
      }
  }
  var We = Math.clz32 ? Math.clz32 : Ln, xc = Math.log, Sc = Math.LN2;
  function Ln(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (xc(t) / Sc | 0) | 0;
  }
  var st = 256, $a = 262144, tl = 4194304;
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
  function el(t, e, i) {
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
  function $o(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var i = t.entangledLanes;
    if (i !== 0)
      for (t = t.entanglements, i &= e; 0 < i; ) {
        var a = 31 - We(i), o = 1 << a;
        e |= t[a], i &= ~o;
      }
    return e;
  }
  function Wi(t, e) {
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
  function tr() {
    var t = tl;
    return tl <<= 1, (tl & 62914560) === 0 && (tl = 4194304), t;
  }
  function er(t) {
    for (var e = [], i = 0; 31 > i; i++) e.push(t);
    return e;
  }
  function nl(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Tc(t, e, i, a, o, r) {
    var f = t.pendingLanes;
    t.pendingLanes = i, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= i, t.entangledLanes &= i, t.errorRecoveryDisabledLanes &= i, t.shellSuspendCounter = 0;
    var g = t.entanglements, b = t.expirationTimes, O = t.hiddenUpdates;
    for (i = f & ~i; 0 < i; ) {
      var D = 31 - We(i), q = 1 << D;
      g[D] = 0, b[D] = -1;
      var z = O[D];
      if (z !== null)
        for (O[D] = null, D = 0; D < z.length; D++) {
          var N = z[D];
          N !== null && (N.lane &= -536870913);
        }
      i &= ~q;
    }
    a !== 0 && Ss(t, a, 0), r !== 0 && o === 0 && t.tag !== 0 && (t.suspendedLanes |= r & ~(f & ~e));
  }
  function Ss(t, e, i) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - We(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | i & 261930;
  }
  function nr(t, e) {
    var i = t.entangledLanes |= e;
    for (t = t.entanglements; i; ) {
      var a = 31 - We(i), o = 1 << a;
      o & e | t[a] & e && (t[a] |= e), i &= ~o;
    }
  }
  function Ts(t, e) {
    var i = e & -e;
    return i = (i & 42) !== 0 ? 1 : $i(i), (i & (t.suspendedLanes | e)) !== 0 ? 0 : i;
  }
  function $i(t) {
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
  function ir(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ws() {
    var t = _t.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : jg(t.type));
  }
  function zs(t, e) {
    var i = _t.p;
    try {
      return _t.p = t, e();
    } finally {
      _t.p = i;
    }
  }
  var Vn = Math.random().toString(36).slice(2), Ae = "__reactFiber$" + Vn, Ce = "__reactProps$" + Vn, Nn = "__reactContainer$" + Vn, ar = "__reactEvents$" + Vn, Es = "__reactListeners$" + Vn, il = "__reactHandles$" + Vn, Pt = "__reactResources$" + Vn, Jt = "__reactMarker$" + Vn, Oi = "__reactLoad$" + Vn;
  function Xn(t) {
    delete t[Ae], delete t[Ce], delete t[Es], delete t[il];
  }
  function rn(t) {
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
  function ri(t) {
    if (t = t[Ae] || t[Nn]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function xt(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(p(33));
  }
  function ne(t) {
    var e = t[Pt];
    return e || (e = t[Pt] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function me(t) {
    t[Jt] = !0;
  }
  function al(t) {
    t[Oi] = void 0;
  }
  var $e = /* @__PURE__ */ new Set(), As = {};
  function Dn(t, e) {
    sn(t, e), sn(t + "Capture", e);
  }
  function sn(t, e) {
    for (As[t] = e, t = 0; t < e.length; t++)
      $e.add(e[t]);
  }
  var pe = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), si = {}, ta = {};
  function ll(t) {
    return Ja.call(ta, t) ? !0 : Ja.call(si, t) ? !1 : pe.test(t) ? ta[t] = !0 : (si[t] = !0, !1);
  }
  var Ut = !1;
  function ea() {
    var t = Ut;
    return Ut = !1, t;
  }
  function na(t, e, i) {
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
  function ia(t, e, i) {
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
  function un(t, e, i, a) {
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
  function Ze(t) {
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
  function ql(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Yl(t, e, i) {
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
  function Gl(t) {
    if (!t._valueTracker) {
      var e = ql(t) ? "checked" : "value";
      t._valueTracker = Yl(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Vl(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var i = e.getValue(), a = "";
    return t && (a = ql(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== i ? (e.setValue(t), !0) : !1;
  }
  var wc = /[\n"\\]/g;
  function pt(t) {
    return t.replace(
      wc,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function cn(t, e, i, a, o, r, f, g) {
    t.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"), e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ze(e)) : t.value !== "" + Ze(e) && (t.value = "" + Ze(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"), e != null ? f === "number" && t.value == e ? Xl(t, Ze(t.value)) : Xl(t, Ze(e)) : i != null ? Xl(t, Ze(i)) : a != null && t.removeAttribute("value"), o == null && r != null && (t.defaultChecked = !!r), o != null && (t.checked = o && typeof o != "function" && typeof o != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? t.name = "" + Ze(g) : t.removeAttribute("name");
  }
  function Ft(t, e, i, a, o, r, f, g) {
    if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (t.type = r), e != null || i != null) {
      if (!(r !== "submit" && r !== "reset" || e != null)) {
        Gl(t);
        return;
      }
      i = i != null ? "" + Ze(i) : "", e = e != null ? "" + Ze(e) : i, g || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? o, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = g ? t.checked : !!a, t.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f), Gl(t);
  }
  function Xl(t, e) {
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
      for (i = "" + Ze(i), e = null, o = 0; o < t.length; o++) {
        if (t[o].value === i) {
          t[o].selected = !0, a && (t[o].defaultSelected = !0);
          return;
        }
        e !== null || t[o].disabled || (e = t[o]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Ql(t, e, i) {
    if (e != null && (e = "" + Ze(e), e !== t.value && (t.value = e), i == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = i != null ? "" + Ze(i) : "";
  }
  function Il(t, e, i, a) {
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
    i = Ze(e), t.defaultValue = i, a = t.textContent, a === i && a !== "" && a !== null && (t.value = a), Gl(t);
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
  var lr = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function aa(t, e, i) {
    var a = e.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, i) : typeof i != "number" || i === 0 || lr.has(e) ? e === "float" ? t.cssFloat = i : t[e] = ("" + i).trim() : t[e] = i + "px";
  }
  function Se(t, e, i) {
    if (e != null && typeof e != "object")
      throw Error(p(62));
    if (t = t.style, i != null) {
      for (var a in i)
        !i.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Ut = !0);
      for (var o in e)
        a = e[o], e.hasOwnProperty(o) && i[o] !== a && (aa(t, o, a), Ut = !0);
    } else
      for (var r in e)
        e.hasOwnProperty(r) && aa(t, r, e[r]);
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
  var Os = /* @__PURE__ */ new Map([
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
  ]), Ms = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Kl(t) {
    return Ms.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function xn() {
  }
  var ol = null;
  function or(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Mi = null, Ot = null;
  function Cs(t) {
    var e = ri(t);
    if (e && (t = e.stateNode)) {
      var i = t[Ce] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (cn(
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
                cn(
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
              a = i[e], a.form === t.form && Vl(a);
          }
          break t;
        case "textarea":
          Ql(t, i.value, i.defaultValue);
          break t;
        case "select":
          e = i.value, e != null && ui(t, !!i.multiple, e, !1);
      }
    }
  }
  var tn = !1;
  function la(t, e, i) {
    if (tn) return t(e, i);
    tn = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (tn = !1, (Mi !== null || Ot !== null) && (Uu(), Mi && (e = Mi, t = Ot, Ot = Mi = null, Cs(e), t)))
        for (e = 0; e < t.length; e++) Cs(t[e]);
    }
  }
  function oa(t, e) {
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
  var Kn = null, rr = null, Jl = null;
  function Fl() {
    if (Jl) return Jl;
    var t, e = rr, i = e.length, a, o = "value" in Kn ? Kn.value : Kn.textContent, r = o.length;
    for (t = 0; t < i && e[t] === o[t]; t++) ;
    var f = i - t;
    for (a = 1; a <= f && e[i - a] === o[r - a]; a++) ;
    return Jl = o.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Wl(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function en() {
    return !0;
  }
  function Ls() {
    return !1;
  }
  function Le(t) {
    function e(i, a, o, r, f) {
      this._reactName = i, this._targetInst = o, this.type = a, this.nativeEvent = r, this.target = f, this.currentTarget = null;
      for (var g in t)
        t.hasOwnProperty(g) && (i = t[g], this[g] = i ? i(r) : r[g]);
      return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? en : Ls, this.isPropagationStopped = Ls, this;
    }
    return W(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var i = this.nativeEvent;
        i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = en);
      },
      stopPropagation: function() {
        var i = this.nativeEvent;
        i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = en);
      },
      persist: function() {
      },
      isPersistent: en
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
  }, ul = Le(He), ra = W({}, He, { view: 0, detail: 0 }), sr = Le(ra), ur, $l, sa, to = W({}, ra, {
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
    getModifierState: mr,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== sa && (sa && t.type === "mousemove" ? (ur = t.screenX - sa.screenX, $l = t.screenY - sa.screenY) : $l = ur = 0, sa = t), ur);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : $l;
    }
  }), Ns = Le(to), cr = W({}, to, { dataTransfer: 0 }), zc = Le(cr), Ds = W({}, ra, { relatedTarget: 0 }), eo = Le(Ds), no = W({}, He, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ci = Le(no), Ec = W({}, He, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), cl = Le(Ec), hn = W({}, He, { data: 0 }), fr = Le(hn), Rs = {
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
  }, Ac = {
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
  }, hr = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function dr(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = hr[t]) ? !!e[t] : !1;
  }
  function mr() {
    return dr;
  }
  var Oc = W({}, ra, {
    key: function(t) {
      if (t.key) {
        var e = Rs[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Wl(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Ac[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: mr,
    charCode: function(t) {
      return t.type === "keypress" ? Wl(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Wl(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Bs = Le(Oc), Mc = W({}, to, {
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
  }), dn = Le(Mc), ua = W({}, He, { submitter: 0 }), Cc = Le(ua), Jn = W({}, ra, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: mr
  }), Lc = Le(Jn), ca = W({}, He, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Nc = Le(ca), fl = W({}, to, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Us = Le(fl), io = W({}, He, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Dc = Le(io), ci = [9, 13, 27, 32], fa = In && "CompositionEvent" in window, hl = null;
  In && "documentMode" in document && (hl = document.documentMode);
  var pr = In && "TextEvent" in window && !hl, Zs = In && (!fa || hl && 8 < hl && 11 >= hl), Rn = " ", Hs = !1;
  function Li(t, e) {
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
  function js(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Xe = !1;
  function ao(t, e) {
    switch (t) {
      case "compositionend":
        return js(e);
      case "keypress":
        return e.which !== 32 ? null : (Hs = !0, Rn);
      case "textInput":
        return t = e.data, t === Rn && Hs ? null : t;
      default:
        return null;
    }
  }
  function ks(t, e) {
    if (Xe)
      return t === "compositionend" || !fa && Li(t, e) ? (t = Fl(), Jl = rr = Kn = null, Xe = !1, t) : null;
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
  var gr = {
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
    return e === "input" ? !!gr[t.type] : e === "textarea";
  }
  function lo(t, e, i, a) {
    Mi ? Ot ? Ot.push(a) : Ot = [a] : Mi = a, e = qu(e, "onChange"), 0 < e.length && (i = new ul(
      "onChange",
      "change",
      null,
      i,
      a
    ), t.push({ event: i, listeners: e }));
  }
  var fi = null, Bn = null;
  function oo(t) {
    Kp(t, 0);
  }
  function ha(t) {
    var e = xt(t);
    if (Vl(e)) return t;
  }
  function vr(t, e) {
    if (t === "change") return e;
  }
  var Ps = !1;
  if (In) {
    var da;
    if (In) {
      var _r = "oninput" in document;
      if (!_r) {
        var yr = document.createElement("div");
        yr.setAttribute("oninput", "return;"), _r = typeof yr.oninput == "function";
      }
      da = _r;
    } else da = !1;
    Ps = da && (!document.documentMode || 9 < document.documentMode);
  }
  function qs() {
    fi && (fi.detachEvent("onpropertychange", br), Bn = fi = null);
  }
  function br(t) {
    if (t.propertyName === "value" && ha(Bn)) {
      var e = [];
      lo(
        e,
        Bn,
        t,
        or(t)
      ), la(oo, e);
    }
  }
  function Rc(t, e, i) {
    t === "focusin" ? (qs(), fi = e, Bn = i, fi.attachEvent("onpropertychange", br)) : t === "focusout" && qs();
  }
  function Un(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ha(Bn);
  }
  function ro(t, e) {
    if (t === "click") return ha(e);
  }
  function Bc(t, e) {
    if (t === "input" || t === "change")
      return ha(e);
  }
  function so(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var nn = typeof Object.is == "function" ? Object.is : so;
  function ma(t, e) {
    if (nn(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var i = Object.keys(t), a = Object.keys(e);
    if (i.length !== a.length) return !1;
    for (a = 0; a < i.length; a++) {
      var o = i[a];
      if (!Ja.call(e, o) || !nn(t[o], e[o]))
        return !1;
    }
    return !0;
  }
  function xr(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function pa(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Ys(t, e) {
    var i = pa(t);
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
      i = pa(i);
    }
  }
  function Ni(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Ni(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Sr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = xr(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var i = typeof e.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) t = e.contentWindow;
      else break;
      e = xr(t.document);
    }
    return e;
  }
  function uo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Uc = In && "documentMode" in document && 11 >= document.documentMode, Qe = null, co = null, ga = null, Di = !1;
  function Gs(t, e, i) {
    var a = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    Di || Qe == null || Qe !== xr(a) || (a = Qe, "selectionStart" in a && uo(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), ga && ma(ga, a) || (ga = a, a = qu(co, "onSelect"), 0 < a.length && (e = new ul(
      "onSelect",
      "select",
      null,
      e,
      i
    ), t.push({ event: e, listeners: a }), e.target = Qe)));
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
  }, fo = {}, Tr = {};
  In && (Tr = document.createElement("div").style, "AnimationEvent" in window || (delete Hn.animationend.animation, delete Hn.animationiteration.animation, delete Hn.animationstart.animation), "TransitionEvent" in window || delete Hn.transitionend.transition);
  function Ri(t) {
    if (fo[t]) return fo[t];
    if (!Hn[t]) return t;
    var e = Hn[t], i;
    for (i in e)
      if (e.hasOwnProperty(i) && i in Tr)
        return fo[t] = e[i];
    return t;
  }
  var wr = Ri("animationend"), zr = Ri("animationiteration"), Er = Ri("animationstart"), Vs = Ri("transitionrun"), Xs = Ri("transitionstart"), Zc = Ri("transitioncancel"), Ar = Ri("transitionend"), Or = /* @__PURE__ */ new Map(), Mr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Mr.push("scrollEnd");
  function n(t, e) {
    Or.set(t, e), Dn(e, [t]);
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
    var e = null, i = Mo;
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
  }, x = [], M = 0, B = 0;
  function G() {
    for (var t = M, e = B = M = 0; e < t; ) {
      var i = x[e];
      x[e++] = null;
      var a = x[e];
      x[e++] = null;
      var o = x[e];
      x[e++] = null;
      var r = x[e];
      if (x[e++] = null, a !== null && o !== null) {
        var f = a.pending;
        f === null ? o.next = o : (o.next = f.next, f.next = o), a.pending = o;
      }
      r !== 0 && Ne(i, o, r);
    }
  }
  function tt(t, e, i, a) {
    x[M++] = t, x[M++] = e, x[M++] = i, x[M++] = a, B |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function vt(t, e, i, a) {
    return tt(t, e, i, a), ce(t);
  }
  function St(t, e) {
    return tt(t, null, null, e), ce(t);
  }
  function Ne(t, e, i) {
    t.lanes |= i;
    var a = t.alternate;
    a !== null && (a.lanes |= i);
    for (var o = !1, r = t.return; r !== null; )
      r.childLanes |= i, a = r.alternate, a !== null && (a.childLanes |= i), r.tag === 22 && (t = r.stateNode, t === null || t._visibility & 1 || (o = !0)), t = r, r = r.return;
    return t.tag === 3 ? (r = t.stateNode, o && e !== null && (o = 31 - We(i), t = r.hiddenUpdates, a = t[o], a === null ? t[o] = [e] : a.push(e), e.lane = i | 536870912), r) : null;
  }
  function ce(t) {
    if (50 < Fr)
      throw Fr = 0, Bu = null, Error(p(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Oe = {};
  function Ie(t, e, i, a) {
    this.tag = t, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function be(t, e, i, a) {
    return new Ie(t, e, i, a);
  }
  function Cr(t) {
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
  function Qs(t, e) {
    t.flags &= 1206910978;
    var i = t.alternate;
    return i === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = i.childLanes, t.lanes = i.lanes, t.child = i.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = i.memoizedProps, t.memoizedState = i.memoizedState, t.updateQueue = i.updateQueue, t.type = i.type, e = i.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function ml(t, e, i, a, o, r) {
    var f = 0;
    if (a = t, typeof a == "function") Cr(a) && (f = 1);
    else if (typeof a == "string")
      f = W0(
        t,
        i,
        Mn.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case Lt:
          return t = be(31, i, e, o), t.elementType = Lt, t.lanes = r, t;
        case zt:
          return Bi(i.children, o, r, e);
        case Bt:
          f = 8, o |= 24;
          break;
        case Ve:
          return t = be(12, i, e, o | 2), t.elementType = Ve, t.lanes = r, t;
        case ut:
          return t = be(13, i, e, o), t.elementType = ut, t.lanes = r, t;
        case Q:
          return t = be(19, i, e, o), t.elementType = Q, t.lanes = r, t;
        case ae:
        case y:
          return t = o | 32, t = be(30, i, e, t), t.elementType = y, t.lanes = r, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case de:
                f = 10;
                break t;
              case _e:
                f = 9;
                break t;
              case K:
                f = 11;
                break t;
              case qt:
                f = 14;
                break t;
              case $:
                f = 16, a = null;
                break t;
            }
          f = 29, i = Error(
            p(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = be(f, i, e, o), e.elementType = t, e.type = a, e.lanes = r, e;
  }
  function Bi(t, e, i, a) {
    return t = be(7, t, a, e), t.lanes = i, t;
  }
  function ho(t, e, i) {
    return t = be(6, t, null, e), t.lanes = i, t;
  }
  function fe(t) {
    var e = be(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function va(t, e, i) {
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
  var Is = /* @__PURE__ */ new WeakMap();
  function mn(t, e) {
    if (typeof t == "object" && t !== null) {
      var i = Is.get(t);
      return i !== void 0 ? i : (e = {
        value: t,
        source: e,
        stack: Ko(e)
      }, Is.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Ko(e)
    };
  }
  var _a = [], hi = 0, pl = null, gl = 0, jn = [], kn = 0, ya = null, di = 1, mi = "";
  function Ui(t, e) {
    _a[hi++] = gl, _a[hi++] = pl, pl = t, gl = e;
  }
  function Cd(t, e, i) {
    jn[kn++] = di, jn[kn++] = mi, jn[kn++] = ya, ya = t;
    var a = di;
    t = mi;
    var o = 32 - We(a) - 1;
    a &= ~(1 << o), i += 1;
    var r = 32 - We(e) + o;
    if (30 < r) {
      var f = o - o % 5;
      r = (a & (1 << f) - 1).toString(32), a >>= f, o -= f, di = 1 << 32 - We(e) + o | i << o | a, mi = r + t;
    } else
      di = 1 << r | i << o | a, mi = t;
  }
  function Ks(t) {
    t.return !== null && (Ui(t, 1), Cd(t, 1, 0));
  }
  function Hc(t) {
    for (; t === pl; )
      pl = _a[--hi], _a[hi] = null, gl = _a[--hi], _a[hi] = null;
    for (; t === ya; )
      ya = jn[--kn], jn[kn] = null, mi = jn[--kn], jn[kn] = null, di = jn[--kn], jn[kn] = null;
  }
  function Ld(t, e) {
    jn[kn++] = di, jn[kn++] = mi, jn[kn++] = ya, di = e.id, mi = e.overflow, ya = t;
  }
  var De = null, oe = null, Mt = !1, ba = null, Pn = !1, jc = Error(p(519));
  function xa(t) {
    var e = Error(
      p(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Lr(mn(e, t)), jc;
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
        for (i = 0; i < $r.length; i++)
          Dt($r[i], e);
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
        Dt("invalid", e), Ft(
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
        Dt("invalid", e), Il(e, a.value, a.defaultValue, a.children);
    }
    i = a.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || e.textContent === "" + i || a.suppressHydrationWarning === !0 || $p(e.textContent, i) ? (a.popover != null && (Dt("beforetoggle", e), Dt("toggle", e)), a.onScroll != null && Dt("scroll", e), a.onScrollEnd != null && Dt("scrollend", e), a.onClick != null && (e.onclick = xn), e = !0) : e = !1, e || xa(t, !0);
  }
  function Js(t) {
    for (De = t.return; De; )
      switch (De.tag) {
        case 5:
        case 31:
        case 13:
          Pn = !1;
          return;
        case 27:
        case 3:
          Pn = !0;
          return;
        default:
          De = De.return;
      }
  }
  function mo(t) {
    if (t !== De) return !1;
    if (!Mt) return Js(t), Mt = !0, !1;
    var e = t.tag, i;
    if ((i = e !== 3 && e !== 27) && ((i = e === 5) && (i = t.type, i = !(i !== "form" && i !== "button") || gh(t.type, t.memoizedProps)), i = !i), i && oe && xa(t), Js(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(317));
      oe = _g(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(317));
      oe = _g(t);
    } else
      e === 27 ? (e = oe, Za(t.type) ? (t = zh, zh = null, oe = t) : oe = e) : oe = De ? Yn(t.stateNode.nextSibling) : null;
    return !0;
  }
  function vl() {
    oe = De = null, Mt = !1;
  }
  function kc() {
    var t = ba;
    return t !== null && (vn === null ? vn = t : vn.push.apply(
      vn,
      t
    ), ba = null), t;
  }
  function Lr(t) {
    ba === null ? ba = [t] : ba.push(t);
  }
  var Pc = bn(null), _l = null, Zi = null;
  function Sa(t, e, i) {
    Vt(Pc, e._currentValue), e._currentValue = i;
  }
  function Hi(t) {
    t._currentValue = Pc.current, ye(Pc);
  }
  function Fs(t, e, i) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === i) break;
      t = t.return;
    }
  }
  function qc(t, e, i, a) {
    var o = t.child;
    for (o !== null && (o.return = t); o !== null; ) {
      var r = o.dependencies;
      if (r !== null) {
        var f = o.child;
        r = r.firstContext;
        t: for (; r !== null; ) {
          var g = r;
          r = o;
          for (var b = 0; b < e.length; b++)
            if (g.context === e[b]) {
              r.lanes |= i, g = r.alternate, g !== null && (g.lanes |= i), Fs(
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
        f.lanes |= i, r = f.alternate, r !== null && (r.lanes |= i), Fs(f, i, t), f = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= i, f = o.alternate, f !== null && (f.lanes |= i), Fs(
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
  function yl(t, e, i, a) {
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
          nn(o.pendingProps.value, f.value) || (t !== null ? t.push(g) : t = [g]);
        }
      } else if (o === Ia.current) {
        if (f = o.alternate, f === null) throw Error(p(387));
        f.memoizedState.memoizedState !== o.memoizedState.memoizedState && (t !== null ? t.push(jo) : t = [jo]);
      }
      o = o.return;
    }
    return t !== null && qc(
      e,
      t,
      i,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Ws(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!nn(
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
  function $s(t, e) {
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
  var z_ = typeof AbortController < "u" ? AbortController : function() {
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
  }, E_ = c.unstable_scheduleCallback, A_ = c.unstable_NormalPriority, Te = {
    $$typeof: de,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Yc() {
    return {
      controller: new z_(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Nr(t) {
    t.refCount--, t.refCount === 0 && E_(A_, function() {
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
  var Dr = null;
  function O_(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Rr = null, Gc = 0, xl = 0, po = null;
  function M_(t, e) {
    if (Rr === null) {
      var i = Rr = [];
      Gc = 0, xl = rh(), po = {
        status: "pending",
        value: void 0,
        then: function(a) {
          i.push(a);
        }
      };
    }
    return Gc++, e.then(Bd, Bd), e;
  }
  function Bd() {
    if (--Gc === 0 && (Dr = null, Rr !== null)) {
      po !== null && (po.status = "fulfilled");
      var t = Rr;
      Rr = null, xl = 0, po = null;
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
  var Ud = rt.S;
  rt.S = function(t, e) {
    if (Op = Fe(), typeof e == "object" && e !== null && typeof e.then == "function" && M_(t, e), Dr !== null)
      for (var i = Do; i !== null; )
        Rd(i, Dr), i = i.next;
    if (i = t.types, i !== null) {
      for (var a = Do; a !== null; )
        Rd(a, i), a = a.next;
      if (xl !== 0) {
        a = Dr, a === null && (a = Dr = []);
        for (var o = 0; o < i.length; o++) {
          var r = i[o];
          a.indexOf(r) === -1 && a.push(r);
        }
      }
    }
    Ud !== null && Ud(t, e);
  };
  var Sl = bn(null);
  function Vc() {
    var t = Sl.current;
    return t !== null ? t : le.pooledCache;
  }
  function tu(t, e) {
    e === null ? Vt(Sl, Sl.current) : Vt(Sl, e.pool);
  }
  function Zd() {
    var t = Vc();
    return t === null ? null : { parent: Te._currentValue, pool: t };
  }
  var go = Error(p(460)), Xc = Error(p(474)), eu = Error(p(542)), nu = { then: function() {
  } };
  function Hd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function jd(t, e, i) {
    switch (i = t[i], i === void 0 ? t.push(e) : i !== e && (e.then(xn, xn), e = i), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Pd(t), t === void 0 && !("reason" in e) ? Error(p(600)) : t;
      default:
        if (typeof e.status == "string") e.then(xn, xn);
        else {
          if (t = le, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, Pd(t), t;
        }
        throw wl = e, go;
    }
  }
  function Tl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? (wl = i, go) : i;
    }
  }
  var wl = null;
  function kd() {
    if (wl === null) throw Error(p(459));
    var t = wl;
    return wl = null, t;
  }
  function Pd(t) {
    if (t === go || t === eu)
      throw Error(p(483));
  }
  var vo = null, Br = 0;
  function iu(t) {
    var e = Br;
    return Br += 1, vo === null && (vo = []), jd(vo, t, e);
  }
  function Ta(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function au(t, e) {
    throw e.$$typeof === mt ? Error(p(525)) : (t = Object.prototype.toString.call(e), Error(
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
    function f(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function g(A, T, C, k) {
      return T === null || T.tag !== 6 ? (T = ho(C, A.mode, k), T.return = A, T) : (T = o(T, C), T.return = A, T);
    }
    function b(A, T, C, k) {
      var lt = C.type;
      return lt === zt ? (A = D(
        A,
        T,
        C.props.children,
        k,
        C.key
      ), Ta(A, C), A) : T !== null && (T.elementType === lt || typeof lt == "object" && lt !== null && lt.$$typeof === $ && Tl(lt) === T.type) ? (T = o(T, C.props), Ta(T, C), T.return = A, T) : (T = ml(
        C.type,
        C.key,
        C.props,
        null,
        A.mode,
        k
      ), Ta(T, C), T.return = A, T);
    }
    function O(A, T, C, k) {
      return T === null || T.tag !== 4 || T.stateNode.containerInfo !== C.containerInfo || T.stateNode.implementation !== C.implementation ? (T = va(C, A.mode, k), T.return = A, T) : (T = o(T, C.children || []), T.return = A, T);
    }
    function D(A, T, C, k, lt) {
      return T === null || T.tag !== 7 ? (T = Bi(
        C,
        A.mode,
        k,
        lt
      ), T.return = A, T) : (T = o(T, C), T.return = A, T);
    }
    function q(A, T, C) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return T = ho(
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
            ), Ta(C, T), C.return = A, C;
          case It:
            return T = va(
              T,
              A.mode,
              C
            ), T.return = A, T;
          case $:
            return T = Tl(T), q(A, T, C);
        }
        if (kt(T) || at(T))
          return T = Bi(
            T,
            A.mode,
            C,
            null
          ), T.return = A, T;
        if (typeof T.then == "function")
          return q(A, iu(T), C);
        if (T.$$typeof === de)
          return q(
            A,
            $s(A, T),
            C
          );
        au(A, T);
      }
      return null;
    }
    function z(A, T, C, k) {
      var lt = T !== null ? T.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return lt !== null ? null : g(A, T, "" + C, k);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case ee:
            return C.key === lt ? b(A, T, C, k) : null;
          case It:
            return C.key === lt ? O(A, T, C, k) : null;
          case $:
            return C = Tl(C), z(A, T, C, k);
        }
        if (kt(C) || at(C))
          return lt !== null ? null : D(A, T, C, k, null);
        if (typeof C.then == "function")
          return z(
            A,
            T,
            iu(C),
            k
          );
        if (C.$$typeof === de)
          return z(
            A,
            T,
            $s(A, C),
            k
          );
        au(A, C);
      }
      return null;
    }
    function N(A, T, C, k, lt) {
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return A = A.get(C) || null, g(T, A, "" + k, lt);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case ee:
            return A = A.get(
              k.key === null ? C : k.key
            ) || null, b(T, A, k, lt);
          case It:
            return A = A.get(
              k.key === null ? C : k.key
            ) || null, O(T, A, k, lt);
          case $:
            return k = Tl(k), N(
              A,
              T,
              C,
              k,
              lt
            );
        }
        if (kt(k) || at(k))
          return A = A.get(C) || null, D(T, A, k, lt, null);
        if (typeof k.then == "function")
          return N(
            A,
            T,
            C,
            iu(k),
            lt
          );
        if (k.$$typeof === de)
          return N(
            A,
            T,
            C,
            $s(T, k),
            lt
          );
        au(T, k);
      }
      return null;
    }
    function F(A, T, C, k) {
      for (var lt = null, Ht = null, ht = T, bt = T = 0, Ee = null; ht !== null && bt < C.length; bt++) {
        ht.index > bt ? (Ee = ht, ht = null) : Ee = ht.sibling;
        var Yt = z(
          A,
          ht,
          C[bt],
          k
        );
        if (Yt === null) {
          ht === null && (ht = Ee);
          break;
        }
        t && ht && Yt.alternate === null && e(A, ht), T = r(Yt, T, bt), Ht === null ? lt = Yt : Ht.sibling = Yt, Ht = Yt, ht = Ee;
      }
      if (bt === C.length)
        return i(A, ht), Mt && Ui(A, bt), lt;
      if (ht === null) {
        for (; bt < C.length; bt++)
          ht = q(A, C[bt], k), ht !== null && (T = r(
            ht,
            T,
            bt
          ), Ht === null ? lt = ht : Ht.sibling = ht, Ht = ht);
        return Mt && Ui(A, bt), lt;
      }
      for (ht = a(ht); bt < C.length; bt++)
        Ee = N(
          ht,
          A,
          bt,
          C[bt],
          k
        ), Ee !== null && (t && (Yt = Ee.alternate, Yt !== null && ht.delete(Yt.key === null ? bt : Yt.key)), T = r(
          Ee,
          T,
          bt
        ), Ht === null ? lt = Ee : Ht.sibling = Ee, Ht = Ee);
      return t && ht.forEach(function(qa) {
        return e(A, qa);
      }), Mt && Ui(A, bt), lt;
    }
    function ot(A, T, C, k) {
      if (C == null) throw Error(p(151));
      for (var lt = null, Ht = null, ht = T, bt = T = 0, Ee = null, Yt = C.next(); ht !== null && !Yt.done; bt++, Yt = C.next()) {
        ht.index > bt ? (Ee = ht, ht = null) : Ee = ht.sibling;
        var qa = z(A, ht, Yt.value, k);
        if (qa === null) {
          ht === null && (ht = Ee);
          break;
        }
        t && ht && qa.alternate === null && e(A, ht), T = r(qa, T, bt), Ht === null ? lt = qa : Ht.sibling = qa, Ht = qa, ht = Ee;
      }
      if (Yt.done)
        return i(A, ht), Mt && Ui(A, bt), lt;
      if (ht === null) {
        for (; !Yt.done; bt++, Yt = C.next())
          Yt = q(A, Yt.value, k), Yt !== null && (T = r(Yt, T, bt), Ht === null ? lt = Yt : Ht.sibling = Yt, Ht = Yt);
        return Mt && Ui(A, bt), lt;
      }
      for (ht = a(ht); !Yt.done; bt++, Yt = C.next())
        Yt = N(ht, A, bt, Yt.value, k), Yt !== null && (t && (Ee = Yt.alternate, Ee !== null && ht.delete(
          Ee.key === null ? bt : Ee.key
        )), T = r(Yt, T, bt), Ht === null ? lt = Yt : Ht.sibling = Yt, Ht = Yt);
      return t && ht.forEach(function(cy) {
        return e(A, cy);
      }), Mt && Ui(A, bt), lt;
    }
    function At(A, T, C, k) {
      if (typeof C == "object" && C !== null && C.type === zt && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case ee:
            t: {
              for (var lt = C.key; T !== null; ) {
                if (T.key === lt) {
                  if (lt = C.type, lt === zt) {
                    if (T.tag === 7) {
                      i(
                        A,
                        T.sibling
                      ), k = o(
                        T,
                        C.props.children
                      ), Ta(k, C), k.return = A, A = k;
                      break t;
                    }
                  } else if (T.elementType === lt || typeof lt == "object" && lt !== null && lt.$$typeof === $ && Tl(lt) === T.type) {
                    i(
                      A,
                      T.sibling
                    ), k = o(T, C.props), Ta(k, C), k.return = A, A = k;
                    break t;
                  }
                  i(A, T);
                  break;
                } else e(A, T);
                T = T.sibling;
              }
              C.type === zt ? (k = Bi(
                C.props.children,
                A.mode,
                k,
                C.key
              ), Ta(k, C), k.return = A, A = k) : (k = ml(
                C.type,
                C.key,
                C.props,
                null,
                A.mode,
                k
              ), Ta(k, C), k.return = A, A = k);
            }
            return f(A);
          case It:
            t: {
              for (lt = C.key; T !== null; ) {
                if (T.key === lt)
                  if (T.tag === 4 && T.stateNode.containerInfo === C.containerInfo && T.stateNode.implementation === C.implementation) {
                    i(
                      A,
                      T.sibling
                    ), k = o(T, C.children || []), k.return = A, A = k;
                    break t;
                  } else {
                    i(A, T);
                    break;
                  }
                else e(A, T);
                T = T.sibling;
              }
              k = va(C, A.mode, k), k.return = A, A = k;
            }
            return f(A);
          case $:
            return C = Tl(C), At(
              A,
              T,
              C,
              k
            );
        }
        if (kt(C))
          return F(
            A,
            T,
            C,
            k
          );
        if (at(C)) {
          if (lt = at(C), typeof lt != "function") throw Error(p(150));
          return C = lt.call(C), ot(
            A,
            T,
            C,
            k
          );
        }
        if (typeof C.then == "function")
          return At(
            A,
            T,
            iu(C),
            k
          );
        if (C.$$typeof === de)
          return At(
            A,
            T,
            $s(A, C),
            k
          );
        au(A, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, T !== null && T.tag === 6 ? (i(A, T.sibling), k = o(T, C), k.return = A, A = k) : (i(A, T), k = ho(C, A.mode, k), k.return = A, A = k), f(A)) : i(A, T);
    }
    return function(A, T, C, k) {
      try {
        Br = 0;
        var lt = At(
          A,
          T,
          C,
          k
        );
        return vo = null, lt;
      } catch (ht) {
        if (ht === go || ht === eu) throw ht;
        var Ht = be(29, ht, null, A.mode);
        return Ht.lanes = k, Ht.return = A, Ht;
      } finally {
      }
    };
  }
  var zl = qd(!0), Yd = qd(!1), wa = !1;
  function Qc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ic(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function za(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ea(t, e, i) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Xt & 2) !== 0) {
      var o = a.pending;
      return o === null ? e.next = e : (e.next = o.next, o.next = e), a.pending = e, e = ce(t), Ne(t, null, i), e;
    }
    return tt(t, a, e, i), ce(t);
  }
  function Ur(t, e, i) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (i & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, i |= a, e.lanes = i, nr(t, i);
    }
  }
  function Kc(t, e) {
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
  var Jc = !1;
  function Zr() {
    if (Jc) {
      var t = po;
      if (t !== null) throw t;
    }
  }
  function Hr(t, e, i, a) {
    Jc = !1;
    var o = t.updateQueue;
    wa = !1;
    var r = o.firstBaseUpdate, f = o.lastBaseUpdate, g = o.shared.pending;
    if (g !== null) {
      o.shared.pending = null;
      var b = g, O = b.next;
      b.next = null, f === null ? r = O : f.next = O, f = b;
      var D = t.alternate;
      D !== null && (D = D.updateQueue, g = D.lastBaseUpdate, g !== f && (g === null ? D.firstBaseUpdate = O : g.next = O, D.lastBaseUpdate = b));
    }
    if (r !== null) {
      var q = o.baseState;
      f = 0, D = O = b = null, g = r;
      do {
        var z = g.lane & -536870913, N = z !== g.lane;
        if (N ? (Zt & z) === z : (a & z) === z) {
          z !== 0 && z === xl && (Jc = !0), D !== null && (D = D.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          t: {
            var F = t, ot = g;
            z = e;
            var At = i;
            switch (ot.tag) {
              case 1:
                if (F = ot.payload, typeof F == "function") {
                  q = F.call(At, q, z);
                  break t;
                }
                q = F;
                break t;
              case 3:
                F.flags = F.flags & -65537 | 128;
              case 0:
                if (F = ot.payload, z = typeof F == "function" ? F.call(At, q, z) : F, z == null) break t;
                q = W({}, q, z);
                break t;
              case 2:
                wa = !0;
            }
          }
          z = g.callback, z !== null && (t.flags |= 64, N && (t.flags |= 8192), N = o.callbacks, N === null ? o.callbacks = [z] : N.push(z));
        } else
          N = {
            lane: z,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          }, D === null ? (O = D = N, b = q) : D = D.next = N, f |= z;
        if (g = g.next, g === null) {
          if (g = o.shared.pending, g === null)
            break;
          N = g, g = N.next, N.next = null, o.lastBaseUpdate = N, o.shared.pending = null;
        }
      } while (!0);
      D === null && (b = q), o.baseState = b, o.firstBaseUpdate = O, o.lastBaseUpdate = D, r === null && (o.shared.lanes = 0), Da |= f, t.lanes = f, t.memoizedState = q;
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
  var Aa = bn(null), lu = bn(0);
  function Xd(t, e) {
    t = Yi, Vt(lu, t), Vt(Aa, e), Yi = t | e.baseLanes;
  }
  function Fc() {
    Vt(lu, Yi), Vt(Aa, Aa.current);
  }
  function Wc() {
    Yi = lu.current, ye(Aa), ye(lu);
  }
  var ke = bn(null), Ke = null;
  function Oa(t) {
    var e = t.alternate;
    Vt(Pe, Pe.current & 1), Vt(ke, t), Ke === null && (e === null || Aa.current !== null || e.memoizedState !== null) && (Ke = t);
  }
  function $c(t) {
    Vt(Pe, Pe.current), Vt(ke, t), Ke === null && (Ke = t);
  }
  function Qd(t) {
    t.tag === 22 ? (Vt(Pe, Pe.current), Vt(ke, t), Ke === null && (Ke = t)) : Ma();
  }
  function Ma() {
    Vt(Pe, Pe.current), Vt(ke, ke.current);
  }
  function Sn(t) {
    ye(ke), Ke === t && (Ke = null), ye(Pe);
  }
  var Pe = bn(0);
  function jr(t, e) {
    Vt(ke, ke.current), Vt(Pe, e);
  }
  function tf(t) {
    ye(Pe), ye(ke), Ke === t && (Ke = null);
  }
  function ou(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var i = e.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || Th(i) || wh(i)))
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
  var ji = 0, Et = null, ie = null, we = null, ru = !1, _o = !1, El = !1, su = 0, kr = 0, yo = null, L_ = 0;
  function ge() {
    throw Error(p(321));
  }
  function ef(t, e) {
    if (e === null) return !1;
    for (var i = 0; i < e.length && i < t.length; i++)
      if (!nn(t[i], e[i])) return !1;
    return !0;
  }
  function nf(t, e, i, a, o, r) {
    return ji = r, Et = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, rt.H = t === null || t.memoizedState === null ? Cm : Lm, El = !1, r = i(a, o), El = !1, _o && (r = Kd(
      e,
      i,
      a,
      o
    )), Id(t), r;
  }
  function Id(t) {
    rt.H = pu;
    var e = ie !== null && ie.next !== null;
    if (ji = 0, we = ie = Et = null, ru = !1, kr = 0, yo = null, e) throw Error(p(300));
    t === null || ze || (t = t.dependencies, t !== null && Ws(t) && (ze = !0));
  }
  function Kd(t, e, i, a) {
    Et = t;
    var o = 0;
    do {
      if (_o && (yo = null), kr = 0, _o = !1, 25 <= o) throw Error(p(301));
      if (o += 1, we = ie = null, t.updateQueue != null) {
        var r = t.updateQueue;
        r.lastEffect = null, r.events = null, r.stores = null, r.memoCache != null && (r.memoCache.index = 0);
      }
      rt.H = j_, r = e(i, a);
    } while (_o);
    return r;
  }
  function N_() {
    var t = rt.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Pr(e) : e, t = t.useState()[0], (ie !== null ? ie.memoizedState : null) !== t && (Et.flags |= 1024), e;
  }
  function af() {
    var t = su !== 0;
    return su = 0, t;
  }
  function lf(t, e, i) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~i;
  }
  function of(t) {
    if (ru) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ru = !1;
    }
    ji = 0, we = ie = Et = null, _o = !1, kr = su = 0, yo = null;
  }
  function an() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return we === null ? Et.memoizedState = we = t : we = we.next = t, we;
  }
  function xe() {
    if (ie === null) {
      var t = Et.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ie.next;
    var e = we === null ? Et.memoizedState : we.next;
    if (e !== null)
      we = e, ie = t;
    else {
      if (t === null)
        throw Et.alternate === null ? Error(p(467)) : Error(p(310));
      ie = t, t = {
        memoizedState: ie.memoizedState,
        baseState: ie.baseState,
        baseQueue: ie.baseQueue,
        queue: ie.queue,
        next: null
      }, we === null ? Et.memoizedState = we = t : we = we.next = t;
    }
    return we;
  }
  function uu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Pr(t) {
    var e = kr;
    return kr += 1, yo === null && (yo = []), t = jd(yo, t, e), e = Et, (we === null ? e.memoizedState : we.next) === null && (e = e.alternate, rt.H = e === null || e.memoizedState === null ? Cm : Lm), t;
  }
  function cu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Pr(t);
      if (t.$$typeof === R) return;
      if (t.$$typeof === de) return je(t);
    }
    throw Error(p(438, String(t)));
  }
  function rf(t) {
    var e = null, i = Et.updateQueue;
    if (i !== null && (e = i.memoCache), e == null) {
      var a = Et.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(o) {
          return o.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), i === null && (i = uu(), Et.updateQueue = i), i.memoCache = e, i = e.data[e.index], i === void 0)
      for (i = e.data[e.index] = Array(t), a = 0; a < t; a++)
        i[a] = V;
    return e.index++, i;
  }
  function ki(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function fu(t) {
    var e = xe();
    return sf(e, ie, t);
  }
  function sf(t, e, i) {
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
      var g = f = null, b = null, O = e, D = !1;
      do {
        var q = O.lane & -536870913;
        if (q !== O.lane ? (Zt & q) === q : (ji & q) === q) {
          var z = O.revertLane;
          if (z === 0)
            b !== null && (b = b.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }), q === xl && (D = !0);
          else if ((ji & z) === z) {
            O = O.next, z === xl && (D = !0);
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
            }, b === null ? (g = b = q, f = r) : b = b.next = q, Et.lanes |= z, Da |= z;
          q = O.action, El && i(r, q), r = O.hasEagerState ? O.eagerState : i(r, q);
        } else
          z = {
            lane: q,
            revertLane: O.revertLane,
            gesture: O.gesture,
            action: O.action,
            hasEagerState: O.hasEagerState,
            eagerState: O.eagerState,
            next: null
          }, b === null ? (g = b = z, f = r) : b = b.next = z, Et.lanes |= q, Da |= q;
        O = O.next;
      } while (O !== null && O !== e);
      if (b === null ? f = r : b.next = g, !nn(r, t.memoizedState) && (ze = !0, D && (i = po, i !== null)))
        throw i;
      t.memoizedState = r, t.baseState = f, t.baseQueue = b, a.lastRenderedState = r;
    }
    return o === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function uf(t) {
    var e = xe(), i = e.queue;
    if (i === null) throw Error(p(311));
    i.lastRenderedReducer = t;
    var a = i.dispatch, o = i.pending, r = e.memoizedState;
    if (o !== null) {
      i.pending = null;
      var f = o = o.next;
      do
        r = t(r, f.action), f = f.next;
      while (f !== o);
      nn(r, e.memoizedState) || (ze = !0), e.memoizedState = r, e.baseQueue === null && (e.baseState = r), i.lastRenderedState = r;
    }
    return [r, a];
  }
  function Jd(t, e, i) {
    var a = Et, o = xe(), r = Mt;
    if (r) {
      if (i === void 0) throw Error(p(407));
      i = i();
    } else i = e();
    var f = !nn(
      (ie || o).memoizedState,
      i
    );
    if (f && (o.memoizedState = i, ze = !0), o = o.queue, hf($d.bind(null, a, o, t), [
      t
    ]), t = o.getSnapshot !== e || f || we !== null && (we.memoizedState.tag & 1) !== 0, bo(
      t ? 9 : 8,
      { destroy: void 0 },
      Wd.bind(null, a, o, i, e),
      null
    ), t) {
      if (a.flags |= 2048, le === null) throw Error(p(349));
      r || (ji & 127) !== 0 || Fd(a, e, i);
    }
    return i;
  }
  function Fd(t, e, i) {
    t.flags |= 16384, t = { getSnapshot: e, value: i }, e = Et.updateQueue, e === null ? (e = uu(), Et.updateQueue = e, e.stores = [t]) : (i = e.stores, i === null ? e.stores = [t] : i.push(t));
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
      return !nn(t, i);
    } catch {
      return !0;
    }
  }
  function em(t) {
    var e = St(t, 2);
    e !== null && _n(e, t, 2);
  }
  function cf(t) {
    var e = an();
    if (typeof t == "function") {
      var i = t;
      if (t = i(), El) {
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
  function nm(t, e, i, a) {
    return t.baseState = i, sf(
      t,
      ie,
      typeof a == "function" ? a : ki
    );
  }
  function D_(t, e, i, a, o) {
    if (mu(t)) throw Error(p(485));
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
      rt.T !== null ? i(!0) : r.isTransition = !1, a(r), i = e.pending, i === null ? (r.next = e.pending = r, im(e, r)) : (r.next = i.next, e.pending = i.next = r);
    }
  }
  function im(t, e) {
    var i = e.action, a = e.payload, o = t.state;
    if (e.isTransition) {
      var r = rt.T, f = {};
      f.types = r !== null ? r.types : null, rt.T = f;
      try {
        var g = i(o, a), b = rt.S;
        b !== null && b(f, g), am(t, e, g);
      } catch (O) {
        ff(t, e, O);
      } finally {
        r !== null && f.types !== null && (r.types = f.types), rt.T = r;
      }
    } else
      try {
        r = i(o, a), am(t, e, r);
      } catch (O) {
        ff(t, e, O);
      }
  }
  function am(t, e, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(a) {
        lm(t, e, a);
      },
      function(a) {
        return ff(t, e, a);
      }
    ) : lm(t, e, i);
  }
  function lm(t, e, i) {
    e.status = "fulfilled", e.value = i, om(e), t.state = i, e = t.pending, e !== null && (i = e.next, i === e ? t.pending = null : (i = i.next, e.next = i, im(t, i)));
  }
  function ff(t, e, i) {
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
    if (Mt) {
      var i = le.formState;
      if (i !== null) {
        t: {
          var a = Et;
          if (Mt) {
            if (oe) {
              e: {
                for (var o = oe, r = Pn; o.nodeType !== 8; ) {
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
                oe = Yn(
                  o.nextSibling
                ), a = o.data === "F!";
                break t;
              }
            }
            xa(a);
          }
          a = !1;
        }
        a && (e = i[0]);
      }
    }
    return i = an(), i.memoizedState = i.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: rm,
      lastRenderedState: e
    }, i.queue = a, i = Am.bind(
      null,
      Et,
      a
    ), a.dispatch = i, a = cf(!1), r = vf.bind(
      null,
      Et,
      !1,
      a.queue
    ), a = an(), o = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = o, i = D_.bind(
      null,
      Et,
      o,
      r,
      i
    ), o.dispatch = i, a.memoizedState = t, [e, i, !1];
  }
  function um(t) {
    var e = xe();
    return cm(e, ie, t);
  }
  function cm(t, e, i) {
    if (e = sf(
      t,
      e,
      rm
    )[0], t = fu(ki)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Pr(e);
      } catch (f) {
        throw f === go ? eu : f;
      }
    else a = e;
    e = xe();
    var o = e.queue, r = o.dispatch;
    return i !== e.memoizedState && (Et.flags |= 2048, bo(
      9,
      { destroy: void 0 },
      R_.bind(null, o, i),
      null
    )), [a, r, t];
  }
  function R_(t, e) {
    t.action = e;
  }
  function fm(t) {
    var e = xe(), i = ie;
    if (i !== null)
      return cm(e, i, t);
    xe(), e = e.memoizedState, i = xe();
    var a = i.queue.dispatch;
    return i.memoizedState = t, [e, a, !1];
  }
  function bo(t, e, i, a) {
    return t = { tag: t, create: i, deps: a, inst: e, next: null }, e = Et.updateQueue, e === null && (e = uu(), Et.updateQueue = e), i = e.lastEffect, i === null ? e.lastEffect = t.next = t : (a = i.next, i.next = t, t.next = a, e.lastEffect = t), t;
  }
  function hm() {
    return xe().memoizedState;
  }
  function hu(t, e, i, a) {
    var o = an();
    Et.flags |= t, o.memoizedState = bo(
      1 | e,
      { destroy: void 0 },
      i,
      a === void 0 ? null : a
    );
  }
  function du(t, e, i, a) {
    var o = xe();
    a = a === void 0 ? null : a;
    var r = o.memoizedState.inst;
    ie !== null && a !== null && ef(a, ie.memoizedState.deps) ? o.memoizedState = bo(e, r, i, a) : (Et.flags |= t, o.memoizedState = bo(
      1 | e,
      r,
      i,
      a
    ));
  }
  function dm(t, e) {
    hu(8390656, 8, t, e);
  }
  function hf(t, e) {
    du(2048, 8, t, e);
  }
  function B_(t) {
    Et.flags |= 4;
    var e = Et.updateQueue;
    if (e === null)
      e = uu(), Et.updateQueue = e, e.events = [t];
    else {
      var i = e.events;
      i === null ? e.events = [t] : i.push(t);
    }
  }
  function mm(t) {
    var e = xe().memoizedState;
    return B_({ ref: e, nextImpl: t }), function() {
      if ((Xt & 2) !== 0) throw Error(p(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function pm(t, e) {
    return du(4, 2, t, e);
  }
  function gm(t, e) {
    return du(4, 4, t, e);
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
    i = i != null ? i.concat([t]) : null, du(4, 4, vm.bind(null, e, t), i);
  }
  function df() {
  }
  function ym(t, e) {
    var i = xe();
    e = e === void 0 ? null : e;
    var a = i.memoizedState;
    return e !== null && ef(e, a[1]) ? a[0] : (i.memoizedState = [t, e], t);
  }
  function bm(t, e) {
    var i = xe();
    e = e === void 0 ? null : e;
    var a = i.memoizedState;
    if (e !== null && ef(e, a[1]))
      return a[0];
    if (a = t(), El) {
      li(!0);
      try {
        t();
      } finally {
        li(!1);
      }
    }
    return i.memoizedState = [a, e], a;
  }
  function mf(t, e, i) {
    return i === void 0 || (ji & 1073741824) !== 0 && (Zt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = i, t = Cp(), Et.lanes |= t, Da |= t, i);
  }
  function xm(t, e, i, a) {
    return nn(i, e) ? i : Aa.current !== null ? (t = mf(t, i, a), nn(t, e) || (ze = !0), t) : (ji & 106) === 0 || (ji & 1073741824) !== 0 && (Zt & 261930) === 0 ? (ze = !0, t.memoizedState = i) : (t = Cp(), Et.lanes |= t, Da |= t, e);
  }
  function Sm(t, e, i, a, o) {
    var r = _t.p;
    _t.p = r !== 0 && 8 > r ? r : 8;
    var f = rt.T, g = {};
    g.types = f !== null ? f.types : null, rt.T = g, vf(t, !1, e, i);
    try {
      var b = o(), O = rt.S;
      if (O !== null && O(g, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var D = C_(
          b,
          a
        );
        qr(
          t,
          e,
          D,
          En(t)
        );
      } else
        qr(
          t,
          e,
          a,
          En(t)
        );
    } catch (q) {
      qr(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: q },
        En()
      );
    } finally {
      _t.p = r, f !== null && g.types !== null && (f.types = g.types), rt.T = f;
    }
  }
  function U_() {
  }
  function pf(t, e, i, a) {
    if (t.tag !== 5) throw Error(p(476));
    var o = Tm(t).queue;
    Sm(
      t,
      o,
      e,
      yn,
      i === null ? U_ : function() {
        return wm(t), i(a);
      }
    );
  }
  function Tm(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: yn,
      baseState: yn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ki,
        lastRenderedState: yn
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
  function wm(t) {
    var e = Tm(t);
    e.next === null && (e = t.alternate.memoizedState), qr(
      t,
      e.next.queue,
      {},
      En()
    );
  }
  function gf() {
    return je(jo);
  }
  function zm() {
    return xe().memoizedState;
  }
  function Em() {
    return xe().memoizedState;
  }
  function Z_(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var i = En();
          t = za(i);
          var a = Ea(e, t, i);
          a !== null && (_n(a, e, i), Ur(a, e, i)), e = { cache: Yc() }, t.payload = e;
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
    }, mu(t) ? Om(e, i) : (i = vt(t, e, i, a), i !== null && (_n(i, t, a), Mm(i, e, a)));
  }
  function Am(t, e, i) {
    var a = En();
    qr(t, e, i, a);
  }
  function qr(t, e, i, a) {
    var o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (mu(t)) Om(e, o);
    else {
      var r = t.alternate;
      if (t.lanes === 0 && (r === null || r.lanes === 0) && (r = e.lastRenderedReducer, r !== null))
        try {
          var f = e.lastRenderedState, g = r(f, i);
          if (o.hasEagerState = !0, o.eagerState = g, nn(g, f))
            return tt(t, e, o, 0), le === null && G(), !1;
        } catch {
        } finally {
        }
      if (i = vt(t, e, o, a), i !== null)
        return _n(i, t, a), Mm(i, e, a), !0;
    }
    return !1;
  }
  function vf(t, e, i, a) {
    if (a = {
      lane: 2,
      revertLane: rh(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, mu(t)) {
      if (e) throw Error(p(479));
    } else
      e = vt(
        t,
        i,
        a,
        2
      ), e !== null && _n(e, t, 2);
  }
  function mu(t) {
    var e = t.alternate;
    return t === Et || e !== null && e === Et;
  }
  function Om(t, e) {
    _o = ru = !0;
    var i = t.pending;
    i === null ? e.next = e : (e.next = i.next, i.next = e), t.pending = e;
  }
  function Mm(t, e, i) {
    if ((i & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, i |= a, e.lanes = i, nr(t, i);
    }
  }
  var pu = {
    readContext: je,
    use: cu,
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
    use: cu,
    useCallback: function(t, e) {
      return an().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: je,
    useEffect: dm,
    useImperativeHandle: function(t, e, i) {
      i = i != null ? i.concat([t]) : null, hu(
        4194308,
        4,
        vm.bind(null, e, t),
        i
      );
    },
    useLayoutEffect: function(t, e) {
      return hu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      hu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var i = an();
      e = e === void 0 ? null : e;
      var a = t();
      if (El) {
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
      var a = an();
      if (i !== void 0) {
        var o = i(e);
        if (El) {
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
      }, a.queue = t, t = t.dispatch = H_.bind(
        null,
        Et,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = an();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = cf(t);
      var e = t.queue, i = Am.bind(null, Et, e);
      return e.dispatch = i, [t.memoizedState, i];
    },
    useDebugValue: df,
    useDeferredValue: function(t, e) {
      var i = an();
      return mf(i, t, e);
    },
    useTransition: function() {
      var t = cf(!1);
      return t = Sm.bind(
        null,
        Et,
        t.queue,
        !0,
        !1
      ), an().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, i) {
      var a = Et, o = an();
      if (Mt) {
        if (i === void 0)
          throw Error(p(407));
        i = i();
      } else {
        if (i = e(), le === null)
          throw Error(p(349));
        (Zt & 127) !== 0 || Fd(a, e, i);
      }
      o.memoizedState = i;
      var r = { value: i, getSnapshot: e };
      return o.queue = r, dm($d.bind(null, a, r, t), [
        t
      ]), a.flags |= 2048, bo(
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
      var t = an(), e = le.identifierPrefix;
      if (Mt) {
        var i = mi, a = di;
        i = (a & ~(1 << 32 - We(a) - 1)).toString(32) + i, e = "_" + e + "R_" + i, i = su++, 0 < i && (e += "H" + i.toString(32)), e += "_";
      } else
        i = L_++, e = "_" + e + "r_" + i.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: gf,
    useFormState: sm,
    useActionState: sm,
    useOptimistic: function(t) {
      var e = an();
      e.memoizedState = e.baseState = t;
      var i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = i, e = vf.bind(
        null,
        Et,
        !0,
        i
      ), i.dispatch = e, [t, e];
    },
    useMemoCache: rf,
    useCacheRefresh: function() {
      return an().memoizedState = Z_.bind(
        null,
        Et
      );
    },
    useEffectEvent: function(t) {
      var e = an(), i = { impl: t };
      return e.memoizedState = i, function() {
        if ((Xt & 2) !== 0)
          throw Error(p(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, Lm = {
    readContext: je,
    use: cu,
    useCallback: ym,
    useContext: je,
    useEffect: hf,
    useImperativeHandle: _m,
    useInsertionEffect: pm,
    useLayoutEffect: gm,
    useMemo: bm,
    useReducer: fu,
    useRef: hm,
    useState: function() {
      return fu(ki);
    },
    useDebugValue: df,
    useDeferredValue: function(t, e) {
      var i = xe();
      return xm(
        i,
        ie.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = fu(ki)[0], e = xe().memoizedState;
      return [
        typeof t == "boolean" ? t : Pr(t),
        e
      ];
    },
    useSyncExternalStore: Jd,
    useId: zm,
    useHostTransitionStatus: gf,
    useFormState: um,
    useActionState: um,
    useOptimistic: function(t, e) {
      var i = xe();
      return nm(i, ie, t, e);
    },
    useMemoCache: rf,
    useCacheRefresh: Em,
    useEffectEvent: mm
  }, j_ = {
    readContext: je,
    use: cu,
    useCallback: ym,
    useContext: je,
    useEffect: hf,
    useImperativeHandle: _m,
    useInsertionEffect: pm,
    useLayoutEffect: gm,
    useMemo: bm,
    useReducer: uf,
    useRef: hm,
    useState: function() {
      return uf(ki);
    },
    useDebugValue: df,
    useDeferredValue: function(t, e) {
      var i = xe();
      return ie === null ? mf(i, t, e) : xm(
        i,
        ie.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = uf(ki)[0], e = xe().memoizedState;
      return [
        typeof t == "boolean" ? t : Pr(t),
        e
      ];
    },
    useSyncExternalStore: Jd,
    useId: zm,
    useHostTransitionStatus: gf,
    useFormState: fm,
    useActionState: fm,
    useOptimistic: function(t, e) {
      var i = xe();
      return ie !== null ? nm(i, ie, t, e) : (i.baseState = t, [t, i.queue.dispatch]);
    },
    useMemoCache: rf,
    useCacheRefresh: Em,
    useEffectEvent: mm
  };
  function _f(t, e, i, a) {
    e = t.memoizedState, i = i(a, e), i = i == null ? e : W({}, e, i), t.memoizedState = i, t.lanes === 0 && (t.updateQueue.baseState = i);
  }
  var yf = {
    enqueueSetState: function(t, e, i) {
      t = t._reactInternals;
      var a = En(), o = za(a);
      o.payload = e, i != null && (o.callback = i), e = Ea(t, o, a), e !== null && (_n(e, t, a), Ur(e, t, a));
    },
    enqueueReplaceState: function(t, e, i) {
      t = t._reactInternals;
      var a = En(), o = za(a);
      o.tag = 1, o.payload = e, i != null && (o.callback = i), e = Ea(t, o, a), e !== null && (_n(e, t, a), Ur(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var i = En(), a = za(i);
      a.tag = 2, e != null && (a.callback = e), e = Ea(t, a, i), e !== null && (_n(e, t, i), Ur(e, t, i));
    }
  };
  function Nm(t, e, i, a, o, r, f) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, r, f) : e.prototype && e.prototype.isPureReactComponent ? !ma(i, a) || !ma(o, r) : !0;
  }
  function Dm(t, e, i, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(i, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(i, a), e.state !== t && yf.enqueueReplaceState(e, e.state, null);
  }
  function Al(t, e) {
    var i = e;
    if ("ref" in e) {
      i = {};
      for (var a in e)
        a !== "ref" && (i[a] = e[a]);
    }
    if (t = t.defaultProps) {
      i === e && (i = W({}, i));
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
  function Um(t) {
    v(t);
  }
  function gu(t, e) {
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
  function bf(t, e, i) {
    return i = za(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      gu(t, e);
    }, i;
  }
  function Hm(t) {
    return t = za(t), t.tag = 3, t;
  }
  function jm(t, e, i, a) {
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
      Zm(e, i, a), typeof o != "function" && (Ra === null ? Ra = /* @__PURE__ */ new Set([this]) : Ra.add(this));
      var g = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function k_(t, e, i, a, o) {
    if (i.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = i.alternate, e !== null && yl(
        e,
        i,
        o,
        !0
      ), i = ke.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return Ke === null ? Zu() : i.alternate === null && ve === 0 && (ve = 3), i.flags &= -257, i.flags |= 65536, i.lanes = o, a === nu ? i.flags |= 16384 : (e = i.updateQueue, e === null ? i.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), ah(t, a, o)), !1;
          case 22:
            return i.flags |= 65536, a === nu ? i.flags |= 16384 : (e = i.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, i.updateQueue = e) : (i = e.retryQueue, i === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : i.add(a)), ah(t, a, o)), !1;
        }
        throw Error(p(435, i.tag));
      }
      return ah(t, a, o), Zu(), !1;
    }
    if (Mt)
      return e = ke.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = o, a !== jc && (t = Error(p(422), { cause: a }), Lr(mn(t, i)))) : (a !== jc && (e = Error(p(423), {
        cause: a
      }), Lr(
        mn(e, i)
      )), t = t.current.alternate, t.flags |= 65536, o &= -o, t.lanes |= o, a = mn(a, i), o = bf(
        t.stateNode,
        a,
        o
      ), Kc(t, o), ve !== 4 && (ve = 2)), !1;
    var r = Error(p(520), { cause: a });
    if (r = mn(r, i), Jr === null ? Jr = [r] : Jr.push(r), ve !== 4 && (ve = 2), e === null) return !0;
    a = mn(a, i), i = e;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, t = o & -o, i.lanes |= t, t = bf(i.stateNode, a, t), Kc(i, t), !1;
        case 1:
          if (e = i.type, r = i.stateNode, (i.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (Ra === null || !Ra.has(r))))
            return i.flags |= 65536, o &= -o, i.lanes |= o, o = Hm(o), jm(
              o,
              t,
              i,
              a
            ), Kc(i, o), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var xf = Error(p(461)), ze = !1;
  function Me(t, e, i, a) {
    e.child = t === null ? Yd(e, null, i, a) : zl(
      e,
      t.child,
      i,
      a
    );
  }
  function km(t, e, i, a, o) {
    i = i.render;
    var r = e.ref;
    if ("ref" in a) {
      var f = {};
      for (var g in a)
        g !== "ref" && (f[g] = a[g]);
    } else f = a;
    return bl(e), a = nf(
      t,
      e,
      i,
      f,
      r,
      o
    ), g = af(), t !== null && !ze ? (lf(t, e, o), Pi(t, e, o)) : (Mt && g && Ks(e), e.flags |= 1, Me(t, e, a, o), e.child);
  }
  function Pm(t, e, i, a, o) {
    if (t === null) {
      var r = i.type;
      return typeof r == "function" && !Cr(r) && r.defaultProps === void 0 && i.compare === null ? (e.tag = 15, e.type = r, qm(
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
    if (r = t.child, !Mf(t, o)) {
      var f = r.memoizedProps;
      if (i = i.compare, i = i !== null ? i : ma, i(f, a) && t.ref === e.ref)
        return Pi(t, e, o);
    }
    return e.flags |= 1, t = Fn(r, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function qm(t, e, i, a, o) {
    if (t !== null) {
      var r = t.memoizedProps;
      if (ma(r, a) && t.ref === e.ref)
        if (ze = !1, e.pendingProps = a = r, Mf(t, o))
          (t.flags & 131072) !== 0 && (ze = !0);
        else
          return e.lanes = t.lanes, Pi(t, e, o);
    }
    return Sf(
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
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && tu(
          e,
          r !== null ? r.cachePool : null
        ), r !== null ? Xd(e, r) : Fc(), Qd(e);
      else
        return a = e.lanes = 536870912, Gm(
          t,
          e,
          r !== null ? r.baseLanes | i : i,
          i,
          a
        );
    } else
      r !== null ? (tu(e, r.cachePool), Xd(e, r), Ma(), e.memoizedState = null) : (t !== null && tu(e, null), Fc(), Ma());
    return Me(t, e, o, i), e.child;
  }
  function Yr(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Gm(t, e, i, a, o) {
    var r = Vc();
    return r = r === null ? null : { parent: Te._currentValue, pool: r }, e.memoizedState = {
      baseLanes: i,
      cachePool: r
    }, t !== null && tu(e, null), Fc(), Qd(e), t !== null && yl(t, e, a, !0), e.childLanes = o, null;
  }
  function vu(t, e) {
    return e = _u(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Vm(t, e, i) {
    return zl(e, t.child, null, i), t = vu(e, e.pendingProps), t.flags |= 2, Sn(e), e.memoizedState = null, t;
  }
  function P_(t, e, i) {
    var a = e.pendingProps, o = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (Mt) {
        if (a.mode === "hidden")
          return t = vu(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Yr(null, t);
        if ($c(e), (t = oe) ? (t = vg(
          t,
          Pn
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: ya !== null ? { id: di, overflow: mi } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = fe(t), i.return = e, e.child = i, De = e, oe = null)) : t = null, t === null) throw xa(e);
        return e.lanes = 536870912, null;
      }
      return vu(e, a);
    }
    var r = t.memoizedState;
    if (r !== null) {
      var f = r.dehydrated;
      if ($c(e), o)
        if (e.flags & 256)
          e.flags &= -257, e = Vm(
            t,
            e,
            i
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(p(558));
      else if (ze || yl(t, e, i, !1), o = (i & t.childLanes) !== 0, ze || o) {
        if (Aa.current === null) {
          if (a = le, a !== null && (f = Ts(a, i), f !== 0 && f !== r.retryLane))
            throw r.retryLane = f, St(t, f), _n(a, t, f), xf;
          Zu();
        }
        e = Vm(
          t,
          e,
          i
        );
      } else
        t = r.treeContext, oe = Yn(f.nextSibling), De = e, Mt = !0, ba = null, Pn = !1, t !== null && Ld(e, t), e = vu(e, a), e.flags |= 134221824;
      return e;
    }
    return t = Fn(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function xo(t, e) {
    var i = e.ref;
    if (i === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof i != "function" && typeof i != "object")
        throw Error(p(284));
      (t === null || t.ref !== i) && (e.flags |= 4194816);
    }
  }
  function Sf(t, e, i, a, o) {
    return bl(e), i = nf(
      t,
      e,
      i,
      a,
      void 0,
      o
    ), a = af(), t !== null && !ze ? (lf(t, e, o), Pi(t, e, o)) : (Mt && a && Ks(e), e.flags |= 1, Me(t, e, i, o), e.child);
  }
  function Xm(t, e, i, a, o, r) {
    return bl(e), e.updateQueue = null, i = Kd(
      e,
      a,
      i,
      o
    ), Id(t), a = af(), t !== null && !ze ? (lf(t, e, r), Pi(t, e, r)) : (Mt && a && Ks(e), e.flags |= 1, Me(t, e, i, r), e.child);
  }
  function Qm(t, e, i, a, o) {
    if (bl(e), e.stateNode === null) {
      var r = Oe, f = i.contextType;
      typeof f == "object" && f !== null && (r = je(f)), r = new i(a, r), e.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = yf, e.stateNode = r, r._reactInternals = e, r = e.stateNode, r.props = a, r.state = e.memoizedState, r.refs = {}, Qc(e), f = i.contextType, r.context = typeof f == "object" && f !== null ? je(f) : Oe, r.state = e.memoizedState, f = i.getDerivedStateFromProps, typeof f == "function" && (_f(
        e,
        i,
        f,
        a
      ), r.state = e.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (f = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), f !== r.state && yf.enqueueReplaceState(r, r.state, null), Hr(e, a, r, o), Zr(), r.state = e.memoizedState), typeof r.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      r = e.stateNode;
      var g = e.memoizedProps, b = Al(i, g);
      r.props = b;
      var O = r.context, D = i.contextType;
      f = Oe, typeof D == "object" && D !== null && (f = je(D));
      var q = i.getDerivedStateFromProps;
      D = typeof q == "function" || typeof r.getSnapshotBeforeUpdate == "function", g = e.pendingProps !== g, D || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (g || O !== f) && Dm(
        e,
        r,
        a,
        f
      ), wa = !1;
      var z = e.memoizedState;
      r.state = z, Hr(e, a, r, o), Zr(), O = e.memoizedState, g || z !== O || wa ? (typeof q == "function" && (_f(
        e,
        i,
        q,
        a
      ), O = e.memoizedState), (b = wa || Nm(
        e,
        i,
        b,
        a,
        z,
        O,
        f
      )) ? (D || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()), typeof r.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = O), r.props = a, r.state = O, r.context = f, a = b) : (typeof r.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      r = e.stateNode, Ic(t, e), f = e.memoizedProps, D = Al(i, f), r.props = D, q = e.pendingProps, z = r.context, O = i.contextType, b = Oe, typeof O == "object" && O !== null && (b = je(O)), g = i.getDerivedStateFromProps, (O = typeof g == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (f !== q || z !== b) && Dm(
        e,
        r,
        a,
        b
      ), wa = !1, z = e.memoizedState, r.state = z, Hr(e, a, r, o), Zr();
      var N = e.memoizedState;
      f !== q || z !== N || wa || t !== null && t.dependencies !== null && Ws(t.dependencies) ? (typeof g == "function" && (_f(
        e,
        i,
        g,
        a
      ), N = e.memoizedState), (D = wa || Nm(
        e,
        i,
        D,
        a,
        z,
        N,
        b
      ) || t !== null && t.dependencies !== null && Ws(t.dependencies)) ? (O || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(a, N, b), typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(
        a,
        N,
        b
      )), typeof r.componentDidUpdate == "function" && (e.flags |= 4), typeof r.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof r.componentDidUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = N), r.props = a, r.state = N, r.context = b, a = D) : (typeof r.componentDidUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return r = a, xo(t, e), a = (e.flags & 128) !== 0, r || a ? (r = e.stateNode, i = a && typeof i.getDerivedStateFromError != "function" ? null : r.render(), e.flags |= 1, t !== null && a ? (e.child = zl(
      e,
      t.child,
      null,
      o
    ), e.child = zl(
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
  var Tf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function wf(t) {
    return { baseLanes: t, cachePool: Zd() };
  }
  function zf(t, e, i) {
    return t = t !== null ? t.childLanes & ~i : 0, e && (t |= zn), t;
  }
  function Km(t, e, i) {
    var a = e.pendingProps, o = !1, r = (e.flags & 128) !== 0, f;
    if ((f = r) || (f = t !== null && t.memoizedState === null ? !1 : (Pe.current & 2) !== 0), f && (o = !0, e.flags &= -129), f = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (Mt) {
        if (o ? Oa(e) : Ma(), (t = oe) ? (t = vg(
          t,
          Pn
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: ya !== null ? { id: di, overflow: mi } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = fe(t), i.return = e, e.child = i, De = e, oe = null)) : t = null, t === null) throw xa(e);
        return wh(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return r = a.children, a = a.fallback, o ? (Ma(), o = e.mode, r = _u(
        { mode: "hidden", children: r },
        o
      ), a = Bi(
        a,
        o,
        i,
        null
      ), r.return = e, a.return = e, r.sibling = a, e.child = r, a = e.child, a.memoizedState = wf(i), a.childLanes = zf(
        t,
        f,
        i
      ), e.memoizedState = Tf, Yr(null, a)) : (Oa(e), Ef(e, r));
    }
    var g = t.memoizedState;
    if (g !== null) {
      var b = g.dehydrated;
      if (b !== null)
        return q_(
          t,
          e,
          r,
          f,
          a,
          b,
          g,
          i
        );
    }
    return o ? (Ma(), o = a.fallback, r = e.mode, g = t.child, b = g.sibling, a = Fn(g, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = g.subtreeFlags & 1206910976, b !== null ? o = Fn(b, o) : (o = Bi(
      o,
      r,
      i,
      null
    ), o.flags |= 2), o.return = e, a.return = e, a.sibling = o, e.child = a, Yr(null, a), a = e.child, o = t.child.memoizedState, o === null ? o = wf(i) : (r = o.cachePool, r !== null ? (g = Te._currentValue, r = r.parent !== g ? { parent: g, pool: g } : r) : r = Zd(), o = {
      baseLanes: o.baseLanes | i,
      cachePool: r
    }), a.memoizedState = o, a.childLanes = zf(
      t,
      f,
      i
    ), e.memoizedState = Tf, Yr(t.child, a)) : (Oa(e), i = t.child, t = i.sibling, i = Fn(i, {
      mode: "visible",
      children: a.children
    }), i.return = e, i.sibling = null, t !== null && (f = e.deletions, f === null ? (e.deletions = [t], e.flags |= 16) : f.push(t)), e.child = i, e.memoizedState = null, i);
  }
  function Ef(t, e) {
    return e = _u(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function _u(t, e) {
    return t = be(22, t, null, e), t.lanes = 0, t;
  }
  function yu(t, e, i) {
    return zl(e, t.child, null, i), t = Ef(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function q_(t, e, i, a, o, r, f, g) {
    if (i)
      return e.flags & 256 ? (Oa(e), e.flags &= -257, yu(
        t,
        e,
        g
      )) : e.memoizedState !== null ? (Ma(), e.child = t.child, e.flags |= 128, null) : (Ma(), r = o.fallback, f = e.mode, o = _u(
        { mode: "visible", children: o.children },
        f
      ), r = Bi(
        r,
        f,
        g,
        null
      ), r.flags |= 2, o.return = e, r.return = e, o.sibling = r, e.child = o, zl(e, t.child, null, g), o = e.child, o.memoizedState = wf(g), o.childLanes = zf(
        t,
        a,
        g
      ), e.memoizedState = Tf, Yr(null, o));
    if (Oa(e), wh(r)) {
      if (a = r.nextSibling && r.nextSibling.dataset, a) var b = a.dgst;
      return a = b, a !== "" && (o = Error(p(419)), o.stack = "", o.digest = a, Lr({ value: o, source: null, stack: null })), yu(
        t,
        e,
        g
      );
    }
    if (ze || yl(t, e, g, !1), a = (g & t.childLanes) !== 0, ze || a) {
      if (Aa.current !== null)
        return yu(
          t,
          e,
          g
        );
      if (a = le, a !== null && (o = Ts(
        a,
        g
      ), o !== 0 && o !== f.retryLane))
        throw f.retryLane = o, St(t, o), _n(a, t, o), xf;
      return Th(r) || Zu(), yu(
        t,
        e,
        g
      );
    }
    return Th(r) ? (e.flags |= 192, e.child = t.child, null) : (t = f.treeContext, oe = Yn(r.nextSibling), De = e, Mt = !0, ba = null, Pn = !1, t !== null && Ld(e, t), e = Ef(
      e,
      o.children
    ), e.flags |= 134221824, e);
  }
  function Jm(t, e, i) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Fs(t.return, e, i);
  }
  function Fm(t) {
    for (var e = null; t !== null; ) {
      var i = t.alternate;
      i !== null && ou(i) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function bu(t, e, i, a, o, r) {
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
  function Af(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var i = e.sibling;
      e.sibling = t.child, t.child = e, e = i;
    }
  }
  function Of(t, e, i) {
    var a = e.pendingProps, o = a.revealOrder, r = a.tail;
    a = a.children;
    var f = Pe.current;
    if (e.flags & 128)
      return jr(e, f), null;
    var g = (f & 2) !== 0;
    if (g ? (f = f & 1 | 2, e.flags |= 128) : f &= 1, jr(e, f), o === "backwards" && t !== null ? (Af(t), Me(t, e, a, i), Af(t)) : Me(t, e, a, i), a = Mt ? gl : 0, !g && t !== null && (t.flags & 128) !== 0)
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
        i = Fm(e.child), i === null ? (o = e.child, e.child = null) : (o = i.sibling, i.sibling = null, Af(e)), bu(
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
          if (t = o.alternate, t !== null && ou(t) === null) {
            e.child = o;
            break;
          }
          t = o.sibling, o.sibling = i, i = o, o = t;
        }
        bu(
          e,
          !0,
          i,
          null,
          r,
          a
        );
        break;
      case "together":
        bu(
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
        i = Fm(e.child), i === null ? (o = e.child, e.child = null) : (o = i.sibling, i.sibling = null), bu(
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
    return Sa(e, e.type, a.value), Me(t, e, a.children, i), e.child;
  }
  function Pi(t, e, i) {
    if (t !== null && (e.dependencies = t.dependencies), Da |= e.lanes, (i & e.childLanes) === 0)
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
  function Mf(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Ws(t)));
  }
  function Y_(t, e, i) {
    switch (e.tag) {
      case 3:
        Ka(e, e.stateNode.containerInfo), Sa(e, Te, t.memoizedState.cache), vl();
        break;
      case 27:
      case 5:
        Qo(e);
        break;
      case 4:
        Ka(e, e.stateNode.containerInfo);
        break;
      case 10:
        Sa(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, $c(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Oa(e), e.flags |= 128, null;
          a = yl(
            t,
            e,
            i,
            !1
          );
          var o = e.child.childLanes;
          return a || (i & o) !== 0 ? Km(t, e, i) : (Oa(e), t = Pi(
            t,
            e,
            i
          ), t !== null ? t.sibling : null);
        }
        Oa(e);
        break;
      case 19:
        if (e.flags & 128)
          return Of(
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
            return Of(
              t,
              e,
              i
            );
          e.flags |= 128;
        }
        if (o = e.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), jr(e, Pe.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Ym(
          t,
          e,
          i,
          e.pendingProps
        );
      case 24:
        Sa(e, Te, t.memoizedState.cache);
    }
    return Pi(t, e, i);
  }
  function $m(t, e, i) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        ze = !0;
      else {
        if (!Mf(t, i) && (e.flags & 128) === 0)
          return ze = !1, Y_(
            t,
            e,
            i
          );
        ze = (t.flags & 131072) !== 0;
      }
    else
      ze = !1, Mt && (e.flags & 1048576) !== 0 && Cd(e, gl, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Tl(e.elementType), e.type = t, typeof t == "function")
            Cr(t) ? (a = Al(t, a), e.tag = 1, e = Qm(
              null,
              e,
              t,
              a,
              i
            )) : (e.tag = 0, e = Sf(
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
                e.tag = 11, e = km(
                  null,
                  e,
                  t,
                  a,
                  i
                );
                break t;
              } else if (o === qt) {
                e.tag = 14, e = Pm(
                  null,
                  e,
                  t,
                  a,
                  i
                );
                break t;
              } else if (o === de) {
                e.tag = 10, e.type = t, e = Wm(
                  null,
                  e,
                  i
                );
                break t;
              }
            }
            throw e = jt(t) || t, Error(p(306, e, ""));
          }
        }
        return e;
      case 0:
        return Sf(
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
          o = r.element, Ic(t, e), Hr(e, a, null, i);
          var f = e.memoizedState;
          if (a = f.cache, Sa(e, Te, a), a !== r.cache && qc(
            e,
            [Te],
            i,
            !0
          ), Zr(), a = f.element, r.isDehydrated)
            if (r = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, e.updateQueue.baseState = r, e.memoizedState = r, e.flags & 256) {
              e = Im(
                t,
                e,
                a,
                i
              );
              break t;
            } else if (a !== o) {
              o = mn(
                Error(p(424)),
                e
              ), Lr(o), e = Im(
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
              for (oe = Yn(t.firstChild), De = e, Mt = !0, ba = null, Pn = !0, i = Yd(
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
        return xo(t, e), t === null ? (i = wg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = i : Mt || (e.stateNode = ig(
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
        return Qo(e), t === null && Mt && (a = e.stateNode = bg(
          e.type,
          e.pendingProps,
          Cn.current
        ), De = e, Pn = !0, o = oe, Za(e.type) ? (zh = o, oe = Yn(a.firstChild)) : oe = o), Me(
          t,
          e,
          e.pendingProps.children,
          i
        ), xo(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && Mt && ((o = a = oe) && (a = Z0(
          a,
          e.type,
          e.pendingProps,
          Pn
        ), a !== null ? (e.stateNode = a, De = e, oe = Yn(a.firstChild), Pn = !1, o = !0) : o = !1), o || xa(e)), Qo(e), o = e.type, r = e.pendingProps, f = t !== null ? t.memoizedProps : null, a = r.children, gh(o, r) ? a = null : f !== null && gh(o, f) && (e.flags |= 32), e.memoizedState !== null && (o = nf(
          t,
          e,
          N_,
          null,
          null,
          i
        ), jo._currentValue = o), xo(t, e), Me(t, e, a, i), e.child;
      case 6:
        return t === null && Mt && ((t = i = oe) && (i = H0(
          i,
          e.pendingProps,
          Pn
        ), i !== null ? (e.stateNode = i, De = e, oe = null, t = !0) : t = !1), t || xa(e)), null;
      case 13:
        return Km(t, e, i);
      case 4:
        return Ka(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = zl(
          e,
          null,
          a,
          i
        ) : Me(t, e, a, i), e.child;
      case 11:
        return km(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 7:
        return a = e.pendingProps, xo(t, e), Me(t, e, a, i), e.child;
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
        return Pm(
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
        return Of(t, e, i);
      case 31:
        return P_(t, e, i);
      case 22:
        return Ym(
          t,
          e,
          i,
          e.pendingProps
        );
      case 24:
        return bl(e), a = je(Te), t === null ? (o = Vc(), o === null && (o = le, r = Yc(), o.pooledCache = r, r.refCount++, r !== null && (o.pooledCacheLanes |= i), o = r), e.memoizedState = { parent: a, cache: o }, Qc(e), Sa(e, Te, o)) : ((t.lanes & i) !== 0 && (Ic(t, e), Hr(e, null, null, i), Zr()), o = t.memoizedState, r = e.memoizedState, o.parent !== a ? (o = { parent: a, cache: a }, e.memoizedState = o, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = o), Sa(e, Te, a)) : (a = r.cache, Sa(e, Te, a), a !== o.cache && qc(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : Mt && Ks(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : xo(t, e), Me(t, e, a.children, i), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(p(156, e.tag));
  }
  function qi(t) {
    t.flags |= 4;
  }
  function Cf(t, e, i, a, o) {
    var r;
    if ((r = (t.mode & 32) !== 0) && (r = i === null ? Og(e, a) : Og(e, a) && (a.src !== i.src || a.srcSet !== i.srcSet)), r) {
      if (t.flags |= 16777216, (o & 335544128) === o)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Rp()) t.flags |= 8192;
        else
          throw wl = nu, Xc;
    } else t.flags &= -16777217;
  }
  function tp(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Mg(e))
      if (Rp()) t.flags |= 8192;
      else
        throw wl = nu, Xc;
  }
  function xu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? tr() : 536870912, t.lanes |= e, Eo |= e);
  }
  function Gr(t, e) {
    if (!Mt)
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
  function re(t) {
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
        return re(e), null;
      case 1:
        return re(e), null;
      case 3:
        return i = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Hi(Te), Ji(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (t === null || t.child === null) && (mo(e) ? qi(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, kc())), re(e), null;
      case 26:
        var o = e.type, r = e.memoizedState;
        return t === null ? (qi(e), r !== null ? (re(e), tp(e, r)) : (re(e), Cf(
          e,
          o,
          null,
          a,
          i
        ))) : r ? r !== t.memoizedState ? (qi(e), re(e), tp(e, r)) : (re(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && qi(e), re(e), Cf(
          e,
          o,
          t,
          a,
          i
        )), null;
      case 27:
        if (Fi(e), i = Cn.current, o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && qi(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(p(166));
            return re(e), e.subtreeFlags &= -33554433, null;
          }
          t = Mn.current, mo(e) ? Nd(e) : (t = bg(o, a, i), e.stateNode = t, qi(e));
        }
        return re(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Fi(e), o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && qi(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(p(166));
            return re(e), e.subtreeFlags &= -33554433, null;
          }
          if (r = Mn.current, mo(e))
            Nd(e);
          else {
            var f = es(
              Cn.current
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
            r[Ae] = e, r[Ce] = a;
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
            a && qi(e);
          }
        }
        return re(e), e.subtreeFlags &= -33554433, Cf(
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
          if (t = Cn.current, mo(e)) {
            if (t = e.stateNode, i = e.memoizedProps, a = null, o = De, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  a = o.memoizedProps;
              }
            t[Ae] = e, t = !!(t.nodeValue === i || a !== null && a.suppressHydrationWarning === !0 || $p(t.nodeValue, i)), t || xa(e, !0);
          } else
            t = es(t).createTextNode(
              a
            ), t[Ae] = e, e.stateNode = t;
        }
        return re(e), null;
      case 31:
        if (i = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = mo(e), i !== null) {
            if (t === null) {
              if (!a) throw Error(p(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(557));
              t[Ae] = e;
            } else
              vl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            re(e), t = !1;
          } else
            i = kc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), t = !0;
          if (!t)
            return e.flags & 256 ? (Sn(e), e) : (Sn(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(p(558));
        }
        return re(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (o = mo(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!o) throw Error(p(318));
              if (o = e.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(p(317));
              o[Ae] = e;
            } else
              vl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            re(e), o = !1;
          } else
            o = kc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return e.flags & 256 ? (Sn(e), e) : (Sn(e), null);
        }
        return Sn(e), (e.flags & 128) !== 0 ? (e.lanes = i, e) : (i = a !== null, t = t !== null && t.memoizedState !== null, i && (a = e.child, o = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (o = a.alternate.memoizedState.cachePool.pool), r = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (r = a.memoizedState.cachePool.pool), r !== o && (a.flags |= 2048)), i !== t && i && (e.child.flags |= 8192), xu(e, e.updateQueue), re(e), null);
      case 4:
        return Ji(), t === null && fh(e.stateNode.containerInfo), e.flags |= 67108864, re(e), null;
      case 10:
        return Hi(e.type), re(e), null;
      case 19:
        if (tf(e), a = e.memoizedState, a === null) return re(e), null;
        if (o = (e.flags & 128) !== 0, r = a.rendering, r === null)
          if (o) Gr(a, !1);
          else {
            if (ve !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (r = ou(t), r !== null) {
                  for (e.flags |= 128, Gr(a, !1), t = r.updateQueue, e.updateQueue = t, xu(e, t), e.subtreeFlags = 0, t = i, i = e.child; i !== null; )
                    Qs(i, t), i = i.sibling;
                  return jr(
                    e,
                    Pe.current & 1 | 2
                  ), Mt && Ui(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Fe() > Du && (e.flags |= 128, o = !0, Gr(a, !1), e.lanes = 4194304);
          }
        else {
          if (!o)
            if (t = ou(r), t !== null) {
              if (e.flags |= 128, o = !0, t = t.updateQueue, e.updateQueue = t, xu(e, t), Gr(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !r.alternate && !Mt)
                return re(e), null;
            } else
              2 * Fe() - a.renderingStartTime > Du && i !== 536870912 && (e.flags |= 128, o = !0, Gr(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Fe(), t.sibling = null, r = Pe.current, r = o ? r & 1 | 2 : r & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !i || Mt ? jr(e, r) : (i = r, Vt(ke, e), Vt(Pe, i), Ke === null && (Ke = e)), Mt && Ui(e, a.treeForkCount), t;
        }
        return re(e), null;
      case 22:
      case 23:
        return Sn(e), Wc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (i & 536870912) !== 0 && (e.flags & 128) === 0 && (re(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : re(e), i = e.updateQueue, i !== null && xu(e, i.retryQueue), i = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== i && (e.flags |= 2048), t !== null && ye(Sl), null;
      case 24:
        return i = null, t !== null && (i = t.memoizedState.cache), e.memoizedState.cache !== i && (e.flags |= 2048), Hi(Te), re(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, re(e), null;
    }
    throw Error(p(156, e.tag));
  }
  function V_(t, e) {
    switch (Hc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Hi(Te), Ji(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Fi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Sn(e), e.alternate === null)
            throw Error(p(340));
          vl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Sn(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(p(340));
          vl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return tf(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ji(), null;
      case 10:
        return Hi(e.type), null;
      case 22:
      case 23:
        return Sn(e), Wc(), t !== null && ye(Sl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Hi(Te), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ep(t, e) {
    switch (Hc(e), e.tag) {
      case 3:
        Hi(Te), Ji();
        break;
      case 26:
      case 27:
      case 5:
        Fi(e);
        break;
      case 4:
        Ji();
        break;
      case 31:
        e.memoizedState !== null && Sn(e);
        break;
      case 13:
        Sn(e);
        break;
      case 19:
        tf(e);
        break;
      case 10:
        Hi(e.type);
        break;
      case 22:
      case 23:
        Sn(e), Wc(), t !== null && ye(Sl);
        break;
      case 24:
        Hi(Te);
    }
  }
  function Vr(t, e) {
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
      $t(e, e.return, g);
    }
  }
  function Ca(t, e, i) {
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
              var b = i, O = g;
              try {
                O();
              } catch (D) {
                $t(
                  o,
                  b,
                  D
                );
              }
            }
          }
          a = a.next;
        } while (a !== r);
      }
    } catch (D) {
      $t(e, e.return, D);
    }
  }
  function np(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var i = t.stateNode;
      try {
        Vd(e, i);
      } catch (a) {
        $t(t, t.return, a);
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
      $t(t, e, a);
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
            (o.ref === null || o.ref.name !== r) && (o.ref = cg(r)), a = o.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var f = new An(t);
              w(
                t.child,
                !1,
                B0,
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
      $t(t, e, g);
    }
  }
  function qe(t, e) {
    var i = t.ref, a = t.refCleanup;
    if (i !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (o) {
          $t(t, e, o);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof i == "function")
        try {
          i(null);
        } catch (o) {
          $t(t, e, o);
        }
      else i.current = null;
  }
  function Su(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var i = 0; i < e.length; i++)
        gg(
          t.stateNode,
          e[i]
        );
  }
  function ap(t) {
    for (var e = t.return; e !== null && (Nf(e) && gg(t.stateNode, e.stateNode), !Lf(e)); )
      e = e.return;
  }
  function Xr(t) {
    for (var e = t.return; e !== null && (Nf(e) && U0(t.stateNode, e.stateNode), !Lf(e)); )
      e = e.return;
  }
  function Lf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Nf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Df(t) {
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
      $t(t, t.return, o);
    }
  }
  function Rf(t, e, i) {
    try {
      var a = t.stateNode;
      v0(a, t.type, i, e), a[Ce] = e;
    } catch (o) {
      $t(t, t.return, o);
    }
  }
  function lp(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Za(t.type) || t.tag === 4;
  }
  function Bf(t) {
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
  function Uf(t, e, i, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(o, e) : (e = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, e.appendChild(o), i = i._reactRootContainer, i != null || e.onclick !== null || (e.onclick = xn)), Su(t, a), Ut = !0;
    else if (o !== 4 && (o === 27 && (Su(t, a), a = null, Za(t.type) && (i = t.stateNode, e = null)), t = t.child, t !== null))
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
  function Tu(t, e, i, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? i.insertBefore(o, e) : i.appendChild(o), Su(t, a), Ut = !0;
    else if (o !== 4 && (o === 27 && (Su(t, a), a = null, Za(t.type) && (i = t.stateNode)), t = t.child, t !== null))
      for (Tu(
        t,
        e,
        i,
        a
      ), t = t.sibling; t !== null; )
        Tu(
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
      $t(t, t.return, r);
    }
  }
  var wu = !1, Tn = null;
  function rp(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (wu = !0);
  }
  var gi = null;
  function sp() {
    var t = gi;
    return gi = null, t;
  }
  var pn = 0;
  function So(t, e, i, a, o) {
    return pn = 0, up(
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
        var f = t.stateNode;
        if (a !== null) {
          var g = yh(f);
          a.push(g), g.view && (r = !0);
        } else
          r || yh(f).view && (r = !0);
        wu = !0, sg(
          f,
          pn === 0 ? e : e + "_" + pn,
          i
        ), pn++;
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
  function vi(t, e) {
    for (; t !== null; )
      t.tag === 5 ? ug(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || vi(
        t.child,
        e
      )), t = t.sibling;
  }
  function zu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (zu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(p(544));
          var i = e.name;
          e = h(e.default, e.share), e !== "none" && (So(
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
      r !== "none" ? So(t, o, r, null, !1) ? (zu(t), i.paired || e || Co(t, a.onEnter)) : vi(t.child, !1) : zu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Zf(t, e), t = t.sibling;
    else zu(t);
  }
  function Hf(t) {
    if (Tn !== null && Tn.size !== 0) {
      var e = Tn;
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
                  if (r !== "none" && (So(
                    t,
                    a,
                    r,
                    null,
                    !1
                  ) ? (r = t.stateNode, o.paired = r, r.paired = o, Co(t, i.onShare)) : vi(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Hf(t);
          }
          t = t.sibling;
        }
    }
  }
  function jf(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, i = s(e, t.stateNode), a = Tn !== null ? Tn.get(i) : void 0, o = h(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      o !== "none" && (So(t, i, o, null, !1) ? a !== void 0 ? (o = t.stateNode, a.paired = o, o.paired = a, Tn.delete(i), Co(t, e.onShare)) : Co(t, e.onExit) : vi(t.child, !1)), Tn !== null && Hf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        jf(t), t = t.sibling;
    else
      Tn !== null && Hf(t);
  }
  function cp(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, i = s(e, t.stateNode);
        e = h(e.default, e.update), t.flags &= -5, e !== "none" && So(
          t,
          i,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && cp(t);
      t = t.sibling;
    }
  }
  function kf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, vi(t.child, !1));
          }
          kf(t);
        }
        t = t.sibling;
      }
  }
  function Eu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, vi(t.child, !1), kf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Eu(t), t = t.sibling;
    else kf(t);
  }
  function fp(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? vi(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && fp(t), t = t.sibling;
  }
  function Pf(t, e, i, a, o, r, f) {
    for (var g = !1; e !== null; ) {
      if (e.tag === 5) {
        var b = e.stateNode;
        if (r !== null && pn < r.length) {
          var O = r[pn], D = yh(b);
          (O.view || D.view) && (g = !0);
          var q;
          if (q = (t.flags & 4) === 0)
            if (D.clip) q = !0;
            else {
              q = O.rect;
              var z = D.rect;
              q = q.y !== z.y || q.x !== z.x || q.height !== z.height || q.width !== z.width;
            }
          q && (t.flags |= 4), D.abs ? D = !O.abs : (O = O.rect, D = D.rect, D = O.height !== D.height || O.width !== D.width), D && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && sg(
          b,
          pn === 0 ? i : i + "_" + pn,
          o
        ), g && (t.flags & 4) !== 0 || (gi === null && (gi = []), gi.push(
          b,
          pn === 0 ? a : a + "_" + pn,
          e.memoizedProps
        )), pn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && f ? t.flags |= e.flags & 32 : Pf(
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
  function hp(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var i = t.memoizedProps, a = t.stateNode, o = s(i, a), r = h(i.default, i.update), f;
        f = t.memoizedState, t.memoizedState = null, a = t;
        var g = t.child;
        pn = 0, o = Pf(
          a,
          g,
          o,
          o,
          r,
          f,
          !1
        ), (t.flags & 4) !== 0 && o && Co(t, i.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && hp(t);
      t = t.sibling;
    }
  }
  var Re = !1, Kt = !1, _i = !1, qf = !1, dp = typeof WeakSet == "function" ? WeakSet : Set, Be = null, yi = !1, Qr = !1, Au = !1, Yf = !1;
  function X_(t, e, i) {
    if (t = t.containerInfo, mh = ko, t = Sr(t), uo(t)) {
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
            var g = 0, b = -1, O = -1, D = 0, q = 0, z = t, N = null;
            e: for (; ; ) {
              for (var F; z !== a || r !== 0 && z.nodeType !== 3 || (b = g + r), z !== f || o !== 0 && z.nodeType !== 3 || (O = g + o), z.nodeType === 3 && (g += z.nodeValue.length), (F = z.firstChild) !== null; )
                N = z, z = F;
              for (; ; ) {
                if (z === t) break e;
                if (N === a && ++D === r && (b = g), N === f && ++q === o && (O = g), (F = z.nextSibling) !== null) break;
                z = N, N = z.parentNode;
              }
              z = F;
            }
            a = b === -1 || O === -1 ? null : { start: b, end: O };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ph = { focusedElem: t, selectionRange: a }, ko = !1, i = (i & 335544064) === i, Be = e, e = i ? 9270 : 1024; Be !== null; ) {
      if (t = Be, i && (a = t.deletions, a !== null))
        for (r = 0; r < a.length; r++)
          i && jf(a[r]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        i && rp(t), Ou(i);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && i && jf(a), Ou(i);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            i && rp(t), Ou(i);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Be = a) : (i && cp(t), Ou(i));
      }
    }
    Tn = null;
  }
  function Ou(t) {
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
              var f = Al(
                e.type,
                o
              );
              i = r.getSnapshotBeforeUpdate(
                f,
                a
              ), r.__reactInternalSnapshotBeforeUpdate = i;
            } catch (g) {
              $t(e, e.return, g);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, i = a.nodeType, i === 9)
              Sh(a);
            else if (i === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Sh(a);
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
          ), o = e.memoizedProps, o = h(o.default, o.update), o !== "none" && So(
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
        bi(t, i), a & 4 && Vr(5, i);
        break;
      case 1:
        if (bi(t, i), a & 4)
          if (t = i.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (f) {
              $t(i, i.return, f);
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
            } catch (f) {
              $t(
                i,
                i.return,
                f
              );
            }
          }
        a & 64 && np(i), a & 512 && pi(i, i.return);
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
            Vd(t, e);
          } catch (f) {
            $t(i, i.return, f);
          }
        }
        break;
      case 27:
        e === null && a & 4 && op(i);
      case 26:
      case 5:
        bi(t, i), e === null && a & 4 && Df(i), a & 512 && pi(i, i.return);
        break;
      case 12:
        bi(t, i);
        break;
      case 31:
        bi(t, i), a & 4 && _p(t, i);
        break;
      case 13:
        bi(t, i), a & 4 && yp(t, i), a & 64 && (t = i.memoizedState, t !== null && (t = t.dehydrated, t !== null && (i = a0.bind(
          null,
          i
        ), j0(t, i))));
        break;
      case 22:
        if (a = i.memoizedState !== null || Re, !a) {
          var r = e !== null && e.memoizedState !== null || Kt;
          e = Re, o = Kt, Re = a, (Kt = r) && !o ? (a = 2, (i.subtreeFlags & 8772) !== 0 && (a |= 1), ti(
            t,
            i,
            a
          )) : bi(t, i), Re = e, Kt = o;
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
  function Gf(t, e) {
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
            var o = t.stateNode, r = t.memoizedProps.style, f = r != null && r.hasOwnProperty("display") ? r.display : null;
            o.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (b) {
          $t(t, t.return, b);
        }
        Vf(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Ut = !0;
        } catch (b) {
          $t(t, t.return, b);
        }
        break;
      case 18:
        try {
          var g = t.stateNode;
          e ? rg(g, !0) : rg(t.stateNode, !1);
        } catch (b) {
          $t(t, t.return, b);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Gf(t, e);
        break;
      default:
        Gf(t, e);
    }
  }
  function Vf(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var i = t, a = e;
          switch (i.tag) {
            case 4:
              pp(i, a);
              break t;
            case 22:
              i.memoizedState === null && Vf(i, a);
              break t;
            default:
              Vf(i, a);
          }
        }
        t = t.sibling;
      }
  }
  function gp(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, gp(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Xn(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var ue = null, gn = !1;
  function Wn(t, e, i) {
    for (i = i.child; i !== null; )
      vp(t, e, i), i = i.sibling;
  }
  function vp(t, e, i) {
    if (Ue && typeof Ue.onCommitFiberUnmount == "function")
      try {
        Ue.onCommitFiberUnmount(Wa, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        Kt || qe(i, e), Wn(
          t,
          e,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !Kt && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        Kt || qe(i, e), Xr(i);
        var a = ue, o = gn;
        Za(i.type) && (ue = i.stateNode, gn = !1), Wn(
          t,
          e,
          i
        ), xg(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), ue = a, gn = o;
        break;
      case 5:
        Kt || qe(i, e), Xr(i);
      case 6:
        if (i.tag === 6 && Xr(i), a = ue, o = gn, ue = null, Wn(
          t,
          e,
          i
        ), ue = a, gn = o, ue !== null)
          if (gn)
            try {
              (ue.nodeType === 9 ? ue.body : ue.nodeName === "HTML" ? ue.ownerDocument.body : ue).removeChild(i.stateNode), Ut = !0;
            } catch (r) {
              $t(
                i,
                e,
                r
              );
            }
          else
            try {
              ue.removeChild(i.stateNode), Ut = !0;
            } catch (r) {
              $t(
                i,
                e,
                r
              );
            }
        break;
      case 18:
        ue !== null && (gn ? (t = ue, og(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          i.stateNode
        ), Po(t)) : og(ue, i.stateNode));
        break;
      case 4:
        a = ue, o = gn, ue = i.stateNode.containerInfo, gn = !0, Wn(
          t,
          e,
          i
        ), ue = a, gn = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ca(2, i, e), Kt || Ca(4, i, e), Wn(
          t,
          e,
          i
        );
        break;
      case 1:
        Kt || (qe(i, e), a = i.stateNode, typeof a.componentWillUnmount == "function" && ip(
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
        Kt = (a = Kt) || i.memoizedState !== null, Wn(
          t,
          e,
          i
        ), Kt = a;
        break;
      case 30:
        qe(i, e), Wn(
          t,
          e,
          i
        );
        break;
      case 7:
        Kt || qe(i, e), Wn(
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
        $t(e, e.return, i);
      }
    }
  }
  function yp(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Po(t);
      } catch (i) {
        $t(e, e.return, i);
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
  function Mu(t, e) {
    var i = Q_(t);
    e.forEach(function(a) {
      if (!i.has(a)) {
        i.add(a);
        var o = l0.bind(null, t, a);
        a.then(o, o);
      }
    });
  }
  function ln(t, e, i) {
    var a = e.deletions;
    if (a !== null)
      for (var o = 0; o < a.length; o++) {
        var r = a[o], f = t, g = e, b = g;
        t: for (; b !== null; ) {
          switch (b.tag) {
            case 27:
              if (Za(b.type)) {
                ue = b.stateNode, gn = !1;
                break t;
              }
              break;
            case 5:
              ue = b.stateNode, gn = !1;
              break t;
            case 3:
            case 4:
              ue = b.stateNode.containerInfo, gn = !0;
              break t;
          }
          b = b.return;
        }
        if (ue === null) throw Error(p(160));
        vp(f, g, r), ue = null, gn = !1, f = r.alternate, f !== null && (f.return = null), r.return = null;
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
            var f = a[r];
            f.ref.impl = f.nextImpl;
          }
        ln(e, t, i), on(t), o & 4 && (Ca(3, t, t.return), Vr(3, t), Ca(5, t, t.return));
        break;
      case 1:
        ln(e, t, i), on(t), o & 512 && (Kt || a === null || qe(a, a.return)), o & 64 && Re && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (i = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = i === null ? e : i.concat(e))));
        break;
      case 26:
        if (r = $n, ln(e, t, i), on(t), o & 512 && (Kt || a === null || qe(a, a.return)), o & 4)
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
                        a = o.getElementsByTagName("title")[0], (!a || a[Jt] || a[Ae] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = o.createElement(e), o.head.insertBefore(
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
                          for (f = 0; f < r.length; f++)
                            if (a = r[f], a.getAttribute("href") === (i.href == null || i.href === "" ? null : i.href) && a.getAttribute("rel") === (i.rel == null ? null : i.rel) && a.getAttribute("title") === (i.title == null ? null : i.title) && a.getAttribute("crossorigin") === (i.crossOrigin == null ? null : i.crossOrigin)) {
                              r.splice(f, 1);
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
                          for (f = 0; f < r.length; f++)
                            if (a = r[f], a.getAttribute("content") === (i.content == null ? null : "" + i.content) && a.getAttribute("name") === (i.name == null ? null : i.name) && a.getAttribute("property") === (i.property == null ? null : i.property) && a.getAttribute("http-equiv") === (i.httpEquiv == null ? null : i.httpEquiv) && a.getAttribute("charset") === (i.charSet == null ? null : i.charSet)) {
                              r.splice(f, 1);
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
                Re || Mh(r, t.type, t.stateNode);
            else
              t.stateNode = Eg(
                r,
                i,
                t.memoizedProps
              );
          else
            o !== i ? (o === null ? (e = a.stateNode, e === null || Kt || e.parentNode.removeChild(e)) : o.count--, i === null ? Re || Mh(r, t.type, t.stateNode) : Eg(r, i, t.memoizedProps)) : i === null && t.stateNode !== null && Rf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ln(e, t, i), on(t), o & 512 && (Kt || a === null || qe(a, a.return)), a !== null && o & 4 && Rf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (r = _i, _i = !1, ln(e, t, i), _i = r, on(t), o & 512 && (Kt || a === null || qe(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            fn(e, ""), Ut = !0;
          } catch (D) {
            $t(t, t.return, D);
          }
        }
        o & 4 && t.stateNode != null && (e = t.memoizedProps, Rf(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), o & 1024 && (qf = !0);
        break;
      case 6:
        if (ln(e, t, i), on(t), o & 4) {
          if (t.stateNode === null)
            throw Error(p(162));
          e = t.memoizedProps, i = t.stateNode;
          try {
            i.nodeValue = e, Ut = !0;
          } catch (D) {
            $t(t, t.return, D);
          }
        }
        break;
      case 3:
        if (Ut = !1, Gu = null, r = $n, $n = ns(e.containerInfo), ln(e, t, i), $n = r, on(t), o & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Po(e.containerInfo);
          } catch (D) {
            $t(t, t.return, D);
          }
        qf && (qf = !1, xp(t)), Ut = !1;
        break;
      case 4:
        o = _i, _i = Re, a = ea(), r = $n, $n = ns(
          t.stateNode.containerInfo
        ), ln(e, t, i), on(t), $n = r, Ut && Qr && (Au = !0), Ut = a, _i = o;
        break;
      case 12:
        ln(e, t, i), on(t);
        break;
      case 31:
        ln(e, t, i), on(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Mu(t, e)));
        break;
      case 13:
        ln(e, t, i), on(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Nu = Fe()), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Mu(t, e)));
        break;
      case 22:
        r = t.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var g = Re, b = Kt, O = _i;
        Re = g || r, _i = O || r, Kt = b || f, ln(e, t, i), Kt = b, _i = O, Re = g, on(t), o & 8192 && (e = t.stateNode, e._visibility = r ? e._visibility & -2 : e._visibility | 1, !r || a === null || f || Re || Kt || (e = f || Kt, i = Re, a = Kt, Re = r || Re, Kt = e, La(t, 2), Re = i, Kt = a), !r && _i || Gf(t, r)), o & 4 && (e = t.updateQueue, e !== null && (i = e.retryQueue, i !== null && (e.retryQueue = null, Mu(t, i))));
        break;
      case 19:
        ln(e, t, i), on(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Mu(t, e)));
        break;
      case 30:
        o & 512 && (Kt || a === null || qe(a, a.return)), o = ea(), r = Qr, f = (i & 335544064) === i, g = t.memoizedProps, Qr = f && h(
          g.default,
          g.update
        ) !== "none", ln(e, t, i), on(t), f && a !== null && Ut && (t.flags |= 4), Qr = r, Ut = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && (Kt || a === null || qe(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        ln(e, t, i), on(t);
    }
  }
  function on(t) {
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
          if (Nf(o)) {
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
            var g = i.stateNode, b = Bf(t);
            Tu(
              t,
              b,
              g,
              f
            );
            break;
          case 5:
            var O = i.stateNode;
            i.flags & 32 && (fn(O, ""), i.flags &= -33);
            var D = Bf(t);
            Tu(
              t,
              D,
              O,
              f
            );
            break;
          case 3:
          case 4:
            var q = i.stateNode.containerInfo, z = Bf(t);
            Uf(
              t,
              z,
              q,
              f
            );
            break;
          default:
            throw Error(p(161));
        }
      } catch (N) {
        $t(t, t.return, N);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function xp(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        xp(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, ko = !0, e.reset(), ko = !1), t = t.sibling;
      }
  }
  function To(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Sp(e, t), e = e.sibling;
    else hp(e);
  }
  function Sp(t, e) {
    var i = t.alternate;
    if (i === null) Zf(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Yf = yi = !1, sp(), To(e, t), !yi && !Au) {
            if (t = gi, t !== null)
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
            )), Yf = !0;
          }
          gi = null;
          break;
        case 5:
          To(e, t);
          break;
        case 4:
          a = yi, yi = !1, To(e, t), yi && (Au = !0), yi = a;
          break;
        case 22:
          t.memoizedState === null && (i.memoizedState !== null ? Zf(t, !1) : To(e, t));
          break;
        case 30:
          a = yi, o = sp(), yi = !1, To(e, t), yi && (t.flags |= 4);
          var r = t.memoizedProps, f = t.stateNode;
          e = s(r, f), f = s(i.memoizedProps, f);
          var g = h(r.default, r.update);
          g === "none" ? e = !1 : (r = i.memoizedState, i.memoizedState = null, i = t.child, pn = 0, e = Pf(
            t,
            i,
            e,
            f,
            g,
            r,
            !0
          ), pn !== (r === null ? 0 : r.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Co(
            t,
            t.memoizedProps.onUpdate
          ), gi = o) : o !== null && (o.push.apply(o, gi), gi = o), yi = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          To(e, t);
      }
  }
  function bi(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        mp(t, e.alternate, e), e = e.sibling;
  }
  function La(t, e) {
    for (t = t.child; t !== null; ) {
      var i = t, a = e;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ca(4, i, i.return), La(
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
          ), La(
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
          qe(i, i.return), i.tag !== 5 && i.tag !== 27 || Xr(i), La(
            i,
            a
          );
          break;
        case 6:
          Xr(i);
          break;
        case 26:
          qe(i, i.return), o = i.stateNode, i.memoizedState !== null || o === null || Kt || o.parentNode.removeChild(o), La(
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
          qe(i, i.return), La(
            i,
            a
          );
          break;
        case 7:
          qe(i, i.return);
        default:
          La(
            i,
            a
          );
      }
      t = t.sibling;
    }
  }
  function ti(t, e, i) {
    for (i = (e.subtreeFlags & 8772) !== 0 ? i : i & -2, e = e.child; e !== null; ) {
      var a = e.alternate, o = t, r = e, f = r.flags, g = (i & 1) !== 0;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          ti(
            o,
            r,
            i
          ), Vr(4, r);
          break;
        case 1:
          if (ti(
            o,
            r,
            i
          ), a = r, o = a.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (D) {
              $t(a, a.return, D);
            }
          if (a = r, o = a.updateQueue, o !== null) {
            var b = a.stateNode;
            try {
              var O = o.shared.hiddenCallbacks;
              if (O !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < O.length; o++)
                  Gd(O[o], b);
            } catch (D) {
              $t(a, a.return, D);
            }
          }
          g && f & 64 && np(r), pi(r, r.return);
          break;
        case 27:
          (i & 2) !== 0 && op(r);
        case 5:
          r.tag !== 5 && r.tag !== 27 || ap(r), ti(
            o,
            r,
            i
          ), g && a === null && f & 4 && Df(r), pi(r, r.return);
          break;
        case 6:
          ap(r);
          break;
        case 26:
          b = r.stateNode, r.memoizedState !== null || b === null || Re || Mh(
            ns(b.ownerDocument),
            r.type,
            b
          ), ti(
            o,
            r,
            i
          ), g && a === null && f & 4 && Df(r), pi(r, r.return);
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
          ), g && f & 4 && _p(o, r);
          break;
        case 13:
          ti(
            o,
            r,
            i
          ), g && f & 4 && yp(o, r);
          break;
        case 22:
          r.memoizedState === null && ti(
            o,
            r,
            i
          ), pi(r, r.return);
          break;
        case 30:
          ti(
            o,
            r,
            i
          ), pi(r, r.return);
          break;
        case 7:
          pi(r, r.return);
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
  function Xf(t, e) {
    var i = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== i && (t != null && t.refCount++, i != null && Nr(i));
  }
  function Qf(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Nr(t));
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
    else o && fp(e);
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
        ), r & 2048 && Vr(9, e);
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
        ), o && Yf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), r & 2048 && (r = null, e.alternate !== null && (r = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== r && (e.refCount++, r != null && Nr(r)));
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
            var f = e.memoizedProps, g = f.id, b = f.onPostCommit;
            typeof b == "function" && b(
              g,
              e.alternate === null ? "mount" : "update",
              r.passiveEffectDuration,
              -0
            );
          } catch (O) {
            $t(e, e.return, O);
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
        f = e.stateNode, g = e.alternate, e.memoizedState !== null ? (o && g !== null && g.memoizedState === null && Eu(g), f._visibility & 2 ? qn(
          t,
          e,
          i,
          a
        ) : Ir(
          t,
          e
        )) : (o && g !== null && g.memoizedState !== null && Eu(e), f._visibility & 2 ? qn(
          t,
          e,
          i,
          a
        ) : (f._visibility |= 2, wo(
          t,
          e,
          i,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), r & 2048 && Xf(g, e);
        break;
      case 24:
        qn(
          t,
          e,
          i,
          a
        ), r & 2048 && Qf(e.alternate, e);
        break;
      case 30:
        o && (r = e.alternate, r !== null && (vi(r.child, !0), vi(e.child, !0))), qn(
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
  function wo(t, e, i, a, o) {
    for (o = o && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var r = t, f = e, g = i, b = a, O = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          wo(
            r,
            f,
            g,
            b,
            o
          ), Vr(8, f);
          break;
        case 23:
          break;
        case 22:
          var D = f.stateNode;
          f.memoizedState !== null ? D._visibility & 2 ? wo(
            r,
            f,
            g,
            b,
            o
          ) : Ir(
            r,
            f
          ) : (D._visibility |= 2, wo(
            r,
            f,
            g,
            b,
            o
          )), o && O & 2048 && Xf(
            f.alternate,
            f
          );
          break;
        case 24:
          wo(
            r,
            f,
            g,
            b,
            o
          ), o && O & 2048 && Qf(f.alternate, f);
          break;
        default:
          wo(
            r,
            f,
            g,
            b,
            o
          );
      }
      e = e.sibling;
    }
  }
  function Ir(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var i = t, a = e, o = a.flags;
        switch (a.tag) {
          case 22:
            Ir(i, a), o & 2048 && Xf(
              a.alternate,
              a
            );
            break;
          case 24:
            Ir(i, a), o & 2048 && Qf(a.alternate, a);
            break;
          default:
            Ir(i, a);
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
        $n = ns(t.stateNode.containerInfo), Ml(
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
          o.paired = null, Tn === null && (Tn = /* @__PURE__ */ new Map()), Tn.set(a, o);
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
  function zp(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Kr(t) {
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
      zp(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Ep(t), t = t.sibling;
  }
  function Ep(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Kr(t), t.flags & 2048 && Ca(9, t, t.return);
        break;
      case 3:
        Kr(t);
        break;
      case 12:
        Kr(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Cu(t)) : Kr(t);
        break;
      default:
        Kr(t);
    }
  }
  function Cu(t) {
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
      zp(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Ca(8, e, e.return), Cu(e);
          break;
        case 22:
          i = e.stateNode, i._visibility & 2 && (i._visibility &= -3, Cu(e));
          break;
        default:
          Cu(e);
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
          Ca(8, i, e);
          break;
        case 23:
        case 22:
          if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
            var a = i.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Nr(i.memoizedState.cache);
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
  }, K_ = typeof WeakMap == "function" ? WeakMap : Map, Xt = 0, le = null, Nt = null, Zt = 0, Wt = 0, wn = null, Na = !1, zo = !1, If = !1, Yi = 0, ve = 0, Da = 0, Cl = 0, Lu = 0, zn = 0, Eo = 0, Jr = null, vn = null, Kf = !1, Nu = 0, Op = 0, Du = 1 / 0, Ru = null, Ra = null, he = 0, ei = null, Ll = null, xi = 0, Jf = 0, Ff = null, Mp = null, Ao = null, Oo = null, Mo = null, Fr = 0, Bu = null;
  function En() {
    return (Xt & 2) !== 0 && Zt !== 0 ? Zt & -Zt : rt.T !== null ? rh() : ws();
  }
  function Cp() {
    if (zn === 0)
      if ((Zt & 536870912) === 0 || Mt) {
        var t = $a;
        $a <<= 1, ($a & 3932160) === 0 && ($a = 262144), zn = t;
      } else zn = 536870912;
    return t = ke.current, t !== null && (t.flags |= 32), zn;
  }
  function Co(t, e) {
    if (e != null) {
      var i = t.stateNode, a = i.ref;
      a === null && (a = i.ref = cg(
        s(t.memoizedProps, i)
      )), Oo === null && (Oo = []), Oo.push(e.bind(null, a));
    }
  }
  function _n(t, e, i) {
    (t === le && (Wt === 2 || Wt === 9) || t.cancelPendingCommit !== null) && (Lo(t, 0), Ba(
      t,
      Zt,
      zn,
      !1
    )), nl(t, i), ((Xt & 2) === 0 || t !== le) && (t === le && ((Xt & 2) === 0 && (Cl |= i), ve === 4 && Ba(
      t,
      Zt,
      zn,
      !1
    )), Si(t));
  }
  function Lp(t, e, i) {
    if ((Xt & 6) !== 0) throw Error(p(327));
    var a = !i && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ai(t, e), o = a ? W_(t, e) : $f(t, e, !0), r = a;
    do {
      if (o === 0) {
        zo && !a && Ba(t, e, 0, !1);
        break;
      } else {
        if (i = t.current.alternate, r && !J_(i)) {
          o = $f(t, e, !1), r = !1;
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
              o = Jr;
              var b = g.current.memoizedState.isDehydrated;
              if (b && (Lo(g, f).flags |= 256), f = $f(
                g,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (If && !b) {
                  g.errorRecoveryDisabledLanes |= r, Cl |= r, o = 4;
                  break t;
                }
                r = vn, vn = o, r !== null && (vn === null ? vn = r : vn.push.apply(
                  vn,
                  r
                ));
              }
              o = f;
            }
            if (r = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          Lo(t, 0), Ba(t, e, 0, !0);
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
              Ba(
                a,
                e,
                zn,
                !Na
              );
              break t;
            case 2:
              vn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(p(329));
          }
          if ((e & 62914560) === e && (o = Nu + 300 - Fe(), 10 < o)) {
            if (Ba(
              a,
              e,
              zn,
              !Na
            ), el(a, 0, !0) !== 0) break t;
            xi = e, a.timeoutHandle = _h(
              Np.bind(
                null,
                a,
                i,
                vn,
                Ru,
                Kf,
                e,
                zn,
                Cl,
                Eo,
                Na,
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
            vn,
            Ru,
            Kf,
            e,
            zn,
            Cl,
            Eo,
            Na,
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
  function Np(t, e, i, a, o, r, f, g, b, O, D, q, z, N) {
    t.timeoutHandle = -1;
    var F = e.subtreeFlags, ot = (r & 335544064) === r;
    if (q = null, (ot || F & 8192 || (F & 16785408) === 16785408) && (q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: xn
    }, Tn = null, wp(
      e,
      r,
      q
    ), ot && (F = q, ot = t.containerInfo, ot = (ot.nodeType === 9 ? ot : ot.ownerDocument).__reactViewTransition, ot != null && (F.count++, F.waitingForViewTransition = !0, F = ls.bind(F), ot.finished.then(F, F))), F = (r & 62914560) === r ? Nu - Fe() : (r & 4194048) === r ? Op - Fe() : 0, F = ty(
      q,
      F
    ), F !== null)) {
      xi = r, t.cancelPendingCommit = F(
        kp.bind(
          null,
          t,
          e,
          r,
          i,
          a,
          o,
          f,
          g,
          b,
          O,
          D,
          q,
          null,
          z,
          N
        )
      ), Ba(t, r, f, !O);
      return;
    }
    kp(
      t,
      e,
      r,
      i,
      a,
      o,
      f,
      g,
      b,
      O,
      D,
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
            if (!nn(r(), o)) return !1;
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
  function Ba(t, e, i, a) {
    e = $o(t, e), e &= ~Lu, e &= ~Cl, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var o = e; 0 < o; ) {
      var r = 31 - We(o), f = 1 << r;
      a[r] = -1, o &= ~f;
    }
    i !== 0 && Ss(t, i, e);
  }
  function Uu() {
    return (Xt & 6) === 0 ? (Wr(0), !1) : !0;
  }
  function Wf() {
    if (Nt !== null) {
      if (Wt === 0)
        var t = Nt.return;
      else
        t = Nt, Zi = _l = null, of(t), vo = null, Br = 0, t = Nt;
      for (; t !== null; )
        ep(t.alternate, t), t = t.return;
      Nt = null;
    }
  }
  function Lo(t, e) {
    var i = t.timeoutHandle;
    return i !== -1 && (t.timeoutHandle = -1, b0(i)), i = t.cancelPendingCommit, i !== null && (t.cancelPendingCommit = null, i()), xi = 0, Wf(), le = t, Nt = i = Fn(t.current, null), Zt = e, Wt = 0, wn = null, Na = !1, zo = Ai(t, e), If = !1, Eo = zn = Lu = Cl = Da = ve = 0, vn = Jr = null, Kf = !1, Yi = $o(t, e), G(), i;
  }
  function Dp(t, e) {
    Et = null, rt.H = pu, e === go || e === eu ? (e = kd(), Wt = 3) : e === Xc ? (e = kd(), Wt = 4) : Wt = e === xf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, wn = e, Nt === null && (ve = 1, gu(
      t,
      mn(e, t.current)
    ));
  }
  function Rp() {
    var t = ke.current;
    return t === null ? !0 : (Zt & 4194048) === Zt ? Ke === null : (Zt & 62914560) === Zt || (Zt & 536870912) !== 0 ? t === Ke : !1;
  }
  function Bp() {
    var t = rt.H;
    return rt.H = pu, t === null ? pu : t;
  }
  function Up() {
    var t = rt.A;
    return rt.A = I_, t;
  }
  function Zu() {
    ve = 4, Na || (Zt & 4194048) !== Zt && ke.current !== null || (zo = !0), (Da & 134217727) === 0 && (Cl & 134217727) === 0 || le === null || Ba(
      le,
      Zt,
      zn,
      !1
    );
  }
  function $f(t, e, i) {
    var a = Xt;
    Xt |= 2;
    var o = Bp(), r = Up();
    (le !== t || Zt !== e) && (Ru = null, Lo(t, e)), e = !1;
    var f = ve;
    t: do
      try {
        if (Wt !== 0 && Nt !== null) {
          var g = Nt, b = wn;
          switch (Wt) {
            case 8:
              Wf(), f = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ke.current === null && (e = !0);
              var O = Wt;
              if (Wt = 0, wn = null, No(t, g, b, O), i && zo) {
                f = 0;
                break t;
              }
              break;
            default:
              O = Wt, Wt = 0, wn = null, No(t, g, b, O);
          }
        }
        F_(), f = ve;
        break;
      } catch (D) {
        Dp(t, D);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Zi = _l = null, Xt = a, rt.H = o, rt.A = r, Nt === null && (le = null, Zt = 0, G()), f;
  }
  function F_() {
    for (; Nt !== null; ) Zp(Nt);
  }
  function W_(t, e) {
    var i = Xt;
    Xt |= 2;
    var a = Bp(), o = Up();
    le !== t || Zt !== e ? (Ru = null, Du = Fe() + 500, Lo(t, e)) : zo = Ai(
      t,
      e
    );
    t: do
      try {
        if (Wt !== 0 && Nt !== null) {
          e = Nt;
          var r = wn;
          e: switch (Wt) {
            case 1:
              Wt = 0, wn = null, No(t, e, r, 1);
              break;
            case 2:
            case 9:
              if (Hd(r)) {
                Wt = 0, wn = null, Hp(e);
                break;
              }
              e = function() {
                Wt !== 2 && Wt !== 9 || le !== t || (Wt = 7), Si(t);
              }, r.then(e, e);
              break t;
            case 3:
              Wt = 7;
              break t;
            case 4:
              Wt = 5;
              break t;
            case 7:
              Hd(r) ? (Wt = 0, wn = null, Hp(e)) : (Wt = 0, wn = null, No(t, e, r, 7));
              break;
            case 5:
              var f = null;
              switch (Nt.tag) {
                case 26:
                  f = Nt.memoizedState;
                case 5:
                case 27:
                  var g = Nt;
                  if (f ? Mg(f) : g.stateNode.complete) {
                    Wt = 0, wn = null;
                    var b = g.sibling;
                    if (b !== null) Nt = b;
                    else {
                      var O = g.return;
                      O !== null ? (Nt = O, Hu(O)) : Nt = null;
                    }
                    break e;
                  }
              }
              Wt = 0, wn = null, No(t, e, r, 5);
              break;
            case 6:
              Wt = 0, wn = null, No(t, e, r, 6);
              break;
            case 8:
              Wf(), ve = 6;
              break t;
            default:
              throw Error(p(462));
          }
        }
        $_();
        break;
      } catch (D) {
        Dp(t, D);
      }
    while (!0);
    return Zi = _l = null, rt.H = a, rt.A = o, Xt = i, Nt !== null ? 0 : (le = null, Zt = 0, G(), ve);
  }
  function $_() {
    for (; Nt !== null && !Fa(); )
      Zp(Nt);
  }
  function Zp(t) {
    var e = $m(t.alternate, t, Yi);
    t.memoizedProps = t.pendingProps, e === null ? Hu(t) : Nt = e;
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
          Zt
        );
        break;
      case 11:
        e = Xm(
          i,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Zt
        );
        break;
      case 5:
        of(e);
        var a = e;
        a === De && (Mt ? (Js(a), a.tag === 5 && a.stateNode != null && (oe = a.stateNode)) : (Js(a), Mt = !0));
      default:
        ep(i, e), e = Nt = Qs(e, Yi), e = $m(i, e, Yi);
    }
    t.memoizedProps = t.pendingProps, e === null ? Hu(t) : Nt = e;
  }
  function No(t, e, i, a) {
    Zi = _l = null, of(e), vo = null, Br = 0;
    var o = e.return;
    try {
      if (k_(
        t,
        o,
        e,
        i,
        Zt
      )) {
        ve = 1, gu(
          t,
          mn(i, t.current)
        ), Nt = null;
        return;
      }
    } catch (r) {
      if (o !== null) throw Nt = o, r;
      ve = 1, gu(
        t,
        mn(i, t.current)
      ), Nt = null;
      return;
    }
    e.flags & 32768 ? (Mt || a === 1 ? t = !0 : zo || (Zt & 536870912) !== 0 ? t = !1 : (Na = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ke.current, a !== null && a.tag === 13 && (a.flags |= 16384))), jp(e, t)) : Hu(e);
  }
  function Hu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        jp(
          e,
          Na
        );
        return;
      }
      t = e.return;
      var i = G_(
        e.alternate,
        e,
        Yi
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
  function kp(t, e, i, a, o, r, f, g, b, O, D, q) {
    t.cancelPendingCommit = null;
    do
      ju();
    while (he !== 0);
    if ((Xt & 6) !== 0) throw Error(p(327));
    if (e !== null) {
      if (e === t.current) throw Error(p(177));
      t === le && (Nt = le = null, Zt = 0), Ll = e, ei = t, xi = i, Ff = o, Mp = a, t0(
        t,
        e,
        i,
        f,
        g,
        b,
        q
      );
    }
  }
  function t0(t, e, i, a, o, r, f) {
    var g = e.lanes | e.childLanes;
    if (Jf = g, g |= B, Tc(
      t,
      i,
      g,
      a,
      o,
      r
    ), Oo = null, (i & 335544064) === i ? (Mo = O_(t), a = 10262) : (Mo = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, o0(Pl, function() {
      return ih(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), wu = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = rt.T, rt.T = null, o = _t.p, _t.p = 2, r = Xt, Xt |= 4;
      try {
        X_(t, e, i);
      } finally {
        Xt = r, _t.p = o, rt.T = a;
      }
    }
    he = 1, wu ? Ao = E0(
      f,
      t.containerInfo,
      Mo,
      th,
      eh,
      n0,
      nh,
      ih,
      e0
    ) : (th(), eh(), nh());
  }
  function e0(t) {
    if (he !== 0) {
      var e = ei.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function n0() {
    he === 3 && (he = 0, Sp(Ll, ei), he = 4);
  }
  function th() {
    if (he === 1) {
      he = 0;
      var t = ei, e = Ll, i = xi, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = rt.T, rt.T = null;
        var o = _t.p;
        _t.p = 2;
        var r = Xt;
        Xt |= 4;
        try {
          Qr = Au = !1, bp(e, t, i), i = ph;
          var f = Sr(t.containerInfo), g = i.focusedElem, b = i.selectionRange;
          if (f !== g && g && g.ownerDocument && Ni(
            g.ownerDocument.documentElement,
            g
          )) {
            if (b !== null && uo(g)) {
              var O = b.start, D = b.end;
              if (D === void 0 && (D = O), "selectionStart" in g)
                g.selectionStart = O, g.selectionEnd = Math.min(
                  D,
                  g.value.length
                );
              else {
                var q = g.ownerDocument || document, z = q && q.defaultView || window;
                if (z.getSelection) {
                  var N = z.getSelection(), F = g.textContent.length, ot = Math.min(b.start, F), At = b.end === void 0 ? ot : Math.min(b.end, F);
                  !N.extend && ot > At && (f = At, At = ot, ot = f);
                  var A = Ys(
                    g,
                    ot
                  ), T = Ys(
                    g,
                    At
                  );
                  if (A && T && (N.rangeCount !== 1 || N.anchorNode !== A.node || N.anchorOffset !== A.offset || N.focusNode !== T.node || N.focusOffset !== T.offset)) {
                    var C = q.createRange();
                    C.setStart(A.node, A.offset), N.removeAllRanges(), ot > At ? (N.addRange(C), N.extend(T.node, T.offset)) : (C.setEnd(T.node, T.offset), N.addRange(C));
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
              var k = q[g];
              k.element.scrollLeft = k.left, k.element.scrollTop = k.top;
            }
          }
          ko = !!mh, ph = mh = null;
        } finally {
          Xt = r, _t.p = o, rt.T = a;
        }
      }
      t.current = e, he = 2;
    }
  }
  function eh() {
    if (he === 2) {
      he = 0;
      var t = ei, e = Ll, i = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || i) {
        i = rt.T, rt.T = null;
        var a = _t.p;
        _t.p = 2;
        var o = Xt;
        Xt |= 4;
        try {
          mp(t, e.alternate, e);
        } finally {
          Xt = o, _t.p = a, rt.T = i;
        }
      }
      he = 3;
    }
  }
  function nh() {
    if (he === 4 || he === 3) {
      he = 0;
      var t = Ao;
      Ao = null, vc();
      var e = ei, i = Ll, a = xi, o = Mp, r = (a & 335544064) === a ? 10262 : 10256;
      if ((i.subtreeFlags & r) !== 0 || (i.flags & r) !== 0 ? he = 5 : (he = 0, Ll = ei = null, Pp(e, e.pendingLanes)), r = e.pendingLanes, r === 0 && (Ra = null), ir(a), i = i.stateNode, Ue && typeof Ue.onCommitFiberRoot == "function")
        try {
          Ue.onCommitFiberRoot(
            Wa,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        i = rt.T, r = _t.p, _t.p = 2, rt.T = null;
        try {
          for (var f = e.onRecoverableError, g = 0; g < o.length; g++) {
            var b = o[g];
            f(b.value, {
              componentStack: b.stack
            });
          }
        } finally {
          rt.T = i, _t.p = r;
        }
      }
      if (o = Oo, f = Mo, Mo = null, o !== null && (Oo = null, f === null && (f = []), t !== null))
        for (b = 0; b < o.length; b++)
          i = (0, o[b])(
            f
          ), i !== void 0 && t.finished.finally(i);
      (xi & 3) !== 0 && ju(), Si(e), r = e.pendingLanes, (a & 261930) !== 0 && (r & 42) !== 0 ? e === Bu ? Fr++ : (Fr = 0, Bu = e) : (Fr = 0, Bu = null), Wr(0);
    }
  }
  function Pp(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Nr(e)));
  }
  function ju() {
    return Ao !== null && (Ao.skipTransition(), Ao = null), th(), eh(), nh(), ih();
  }
  function ih() {
    if (he !== 5) return !1;
    var t = ei, e = Jf;
    Jf = 0;
    var i = ir(xi), a = rt.T, o = _t.p;
    try {
      _t.p = 32 > i ? 32 : i, rt.T = null, i = Ff, Ff = null;
      var r = ei, f = xi;
      if (he = 0, Ll = ei = null, xi = 0, (Xt & 6) !== 0) throw Error(p(331));
      var g = Xt;
      if (Xt |= 4, Ep(r.current), Tp(
        r,
        r.current,
        f,
        i
      ), Xt = g, Wr(0, !1), Ue && typeof Ue.onPostCommitFiberRoot == "function")
        try {
          Ue.onPostCommitFiberRoot(Wa, r);
        } catch {
        }
      return !0;
    } finally {
      _t.p = o, rt.T = a, Pp(t, e);
    }
  }
  function qp(t, e, i) {
    e = mn(i, e), e = bf(t.stateNode, e, 2), t = Ea(t, e, 2), t !== null && (nl(t, 2), Si(t));
  }
  function $t(t, e, i) {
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
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ra === null || !Ra.has(a))) {
            t = mn(i, t), i = Hm(2), a = Ea(e, i, 2), a !== null && (jm(
              i,
              a,
              e,
              t
            ), nl(a, 2), Si(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function ah(t, e, i) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new K_();
      var o = /* @__PURE__ */ new Set();
      a.set(e, o);
    } else
      o = a.get(e), o === void 0 && (o = /* @__PURE__ */ new Set(), a.set(e, o));
    o.has(i) || (If = !0, o.add(i), t = i0.bind(null, t, e, i), e.then(t, t));
  }
  function i0(t, e, i) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & i, t.warmLanes &= ~i, le === t && (Zt & i) === i && ((ve === 4 || ve === 3 && (Zt & 62914560) === Zt && 300 > Fe() - Nu) && (Xt & 2) === 0 ? Lo(t, 0) : Lu |= i, Eo === Zt && (Eo = 0)), Si(t);
  }
  function Yp(t, e) {
    e === 0 && (e = tr()), t = St(t, e), t !== null && (nl(t, e), Si(t));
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
    return kl(t, e);
  }
  var Do = null, Ro = null, lh = !1, ku = !1, oh = !1, Ua = 0;
  function Si(t) {
    t !== Ro && t.next === null && (Ro === null ? Do = Ro = t : Ro = Ro.next = t), ku = !0, lh || (lh = !0, s0());
  }
  function Wr(t, e) {
    if (!oh && ku) {
      oh = !0;
      do
        for (var i = !1, a = Do; a !== null; ) {
          if (t !== 0) {
            var o = a.pendingLanes;
            if (o === 0) var r = 0;
            else {
              var f = a.suspendedLanes, g = a.pingedLanes;
              r = (1 << 31 - We(42 | t) + 1) - 1, r &= o & ~(f & ~g), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (i = !0, Qp(a, r));
          } else
            r = Zt, r = el(
              a,
              a === le ? r : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (r & 3) === 0 || Ai(a, r) || (i = !0, Qp(a, r));
          a = a.next;
        }
      while (i);
      oh = !1;
    }
  }
  function r0() {
    Gp();
  }
  function Gp() {
    ku = lh = !1;
    var t = 0;
    Ua !== 0 && y0() && (t = Ua);
    for (var e = Fe(), i = null, a = Do; a !== null; ) {
      var o = a.next, r = Vp(a, e);
      r === 0 ? (a.next = null, i === null ? Do = o : i.next = o, o === null && (Ro = i)) : (i = a, (t !== 0 || (r & 3) !== 0) && (ku = !0)), a = o;
    }
    he !== 0 && he !== 5 || Wr(t), Ua !== 0 && (Ua = 0);
  }
  function Vp(t, e) {
    for (var i = t.suspendedLanes, a = t.pingedLanes, o = t.expirationTimes, r = t.pendingLanes & -62914561; 0 < r; ) {
      var f = 31 - We(r), g = 1 << f, b = o[f];
      b === -1 ? ((g & i) === 0 || (g & a) !== 0) && (o[f] = Wi(g, e)) : b <= e && (t.expiredLanes |= g), r &= ~g;
    }
    if (e = le, i = Zt, i = el(
      t,
      t === e ? i : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, i === 0 || t === e && (Wt === 2 || Wt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && Jo(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((i & 3) === 0 || Ai(t, i)) {
      if (e = i & -i, e === t.callbackPriority) return e;
      switch (a !== null && Jo(a), ir(i)) {
        case 2:
        case 8:
          i = Wo;
          break;
        case 32:
          i = Pl;
          break;
        case 268435456:
          i = xs;
          break;
        default:
          i = Pl;
      }
      return a = Xp.bind(null, t), i = kl(i, a), t.callbackPriority = e, t.callbackNode = i, e;
    }
    return a !== null && a !== null && Jo(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Xp(t, e) {
    if (he !== 0 && he !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var i = t.callbackNode;
    if (ju() && t.callbackNode !== i)
      return null;
    var a = Zt;
    return a = el(
      t,
      t === le ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Lp(t, a, e), Vp(t, Fe()), t.callbackNode != null && t.callbackNode === i ? Xp.bind(null, t) : null);
  }
  function Qp(t, e) {
    if (ju()) return null;
    Lp(t, e, !0);
  }
  function s0() {
    x0(function() {
      (Xt & 6) !== 0 ? kl(
        Fo,
        r0
      ) : Gp();
    });
  }
  function rh() {
    if (Ua === 0) {
      var t = xl;
      t === 0 && (t = st, st <<= 1, (st & 261888) === 0 && (st = 256)), Ua = t;
    }
    return Ua;
  }
  function Ip(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Kl(t);
  }
  function u0(t, e, i, a, o) {
    if (e === "submit" && i && i.stateNode === o) {
      var r = Ip(
        (o[Ce] || null).action
      ), f = a.submitter;
      f && (e = (e = f[Ce] || null) ? Ip(e.formAction) : f.getAttribute("formAction"), e !== null && (r = e, f = null));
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
                if (Ua !== 0) {
                  var b = new FormData(o, f);
                  pf(
                    i,
                    {
                      pending: !0,
                      data: b,
                      method: o.method,
                      action: r
                    },
                    null,
                    b
                  );
                }
              } else
                typeof r == "function" && (g.preventDefault(), b = new FormData(o, f), pf(
                  i,
                  {
                    pending: !0,
                    data: b,
                    method: o.method,
                    action: r
                  },
                  r,
                  b
                ));
            },
            currentTarget: o
          }
        ]
      });
    }
  }
  for (var sh = 0; sh < Mr.length; sh++) {
    var uh = Mr[sh], c0 = uh.toLowerCase(), f0 = uh[0].toUpperCase() + uh.slice(1);
    n(
      c0,
      "on" + f0
    );
  }
  n(wr, "onAnimationEnd"), n(zr, "onAnimationIteration"), n(Er, "onAnimationStart"), n("dblclick", "onDoubleClick"), n("focusin", "onFocus"), n("focusout", "onBlur"), n(Vs, "onTransitionRun"), n(Xs, "onTransitionStart"), n(Zc, "onTransitionCancel"), n(Ar, "onTransitionEnd"), sn("onMouseEnter", ["mouseout", "mouseover"]), sn("onMouseLeave", ["mouseout", "mouseover"]), sn("onPointerEnter", ["pointerout", "pointerover"]), sn("onPointerLeave", ["pointerout", "pointerover"]), Dn(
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
  var $r = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), h0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($r)
  );
  function Kp(t, e) {
    e = (e & 4) !== 0;
    for (var i = 0; i < t.length; i++) {
      var a = t[i], o = a.event;
      a = a.listeners;
      t: {
        var r = void 0;
        if (e)
          for (var f = a.length - 1; 0 <= f; f--) {
            var g = a[f], b = g.instance, O = g.currentTarget;
            if (g = g.listener, b !== r && o.isPropagationStopped())
              break t;
            r = g, o.currentTarget = O;
            try {
              r(o);
            } catch (D) {
              v(D);
            }
            o.currentTarget = null, r = b;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (g = a[f], b = g.instance, O = g.currentTarget, g = g.listener, b !== r && o.isPropagationStopped())
              break t;
            r = g, o.currentTarget = O;
            try {
              r(o);
            } catch (D) {
              v(D);
            }
            o.currentTarget = null, r = b;
          }
      }
    }
  }
  function Dt(t, e) {
    var i = e[ar];
    i === void 0 && (i = e[ar] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    i.has(a) || (Jp(e, t, 2, !1), i.add(a));
  }
  function ch(t, e, i) {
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
      t[Pu] = !0, $e.forEach(function(i) {
        i !== "selectionchange" && (h0.has(i) || ch(i, !1, t), ch(i, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Pu] || (e[Pu] = !0, ch("selectionchange", !1, e));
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
        o = Lh;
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
  function hh(t, e, i, a, o) {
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
              var b = f.tag;
              if ((b === 3 || b === 4) && f.stateNode.containerInfo === o)
                return;
              f = f.return;
            }
          for (; g !== null; ) {
            if (f = rn(g), f === null) return;
            if (b = f.tag, b === 5 || b === 6 || b === 26 || b === 27) {
              a = r = f;
              continue t;
            }
            g = g.parentNode;
          }
        }
        a = a.return;
      }
    la(function() {
      var O = r, D = or(i), q = [];
      t: {
        var z = Or.get(t);
        if (z !== void 0) {
          var N = ul, F = t;
          switch (t) {
            case "keypress":
              if (Wl(i) === 0) break t;
            case "keydown":
            case "keyup":
              N = Bs;
              break;
            case "focusin":
              F = "focus", N = eo;
              break;
            case "focusout":
              F = "blur", N = eo;
              break;
            case "beforeblur":
            case "afterblur":
              N = eo;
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
              N = Ns;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = zc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = Lc;
              break;
            case wr:
            case zr:
            case Er:
              N = Ci;
              break;
            case Ar:
              N = Nc;
              break;
            case "scroll":
            case "scrollend":
              N = sr;
              break;
            case "wheel":
              N = Us;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = cl;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = dn;
              break;
            case "submit":
              N = Cc;
              break;
            case "toggle":
            case "beforetoggle":
              N = Dc;
          }
          var ot = (e & 4) !== 0, At = !ot && (t === "scroll" || t === "scrollend"), A = ot ? z !== null ? z + "Capture" : null : z;
          ot = [];
          for (var T = O, C; T !== null; ) {
            var k = T;
            if (C = k.stateNode, k = k.tag, k !== 5 && k !== 26 && k !== 27 || C === null || A === null || (k = oa(T, A), k != null && ot.push(
              ts(T, k, C)
            )), At) break;
            T = T.return;
          }
          0 < ot.length && (z = new N(
            z,
            F,
            null,
            i,
            D
          ), q.push({ event: z, listeners: ot }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (N = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", N && i !== ol && (F = i.relatedTarget || i.fromElement) && (rn(F) || F[Nn]))
            break t;
          (z || N) && (F = D.window === D ? D : (N = D.ownerDocument) ? N.defaultView || N.parentWindow : window, z ? (N = i.relatedTarget || i.toElement, z = O, N = N ? rn(N) : null, N !== null && (At = S(N), ot = N.tag, N !== At || ot !== 5 && ot !== 27 && ot !== 6) && (N = null)) : (z = null, N = O), z !== N && (ot = Ns, k = "onMouseLeave", A = "onMouseEnter", T = "mouse", (t === "pointerout" || t === "pointerover") && (ot = dn, k = "onPointerLeave", A = "onPointerEnter", T = "pointer"), At = z == null ? F : xt(z), C = N == null ? F : xt(N), F = new ot(
            k,
            T + "leave",
            z,
            i,
            D
          ), F.target = At, F.relatedTarget = C, k = null, rn(D) === O && (ot = new ot(
            A,
            T + "enter",
            N,
            i,
            D
          ), ot.target = C, ot.relatedTarget = At, k = ot), At = k, ot = z && N ? J(
            z,
            N,
            d0
          ) : null, z !== null && Fp(
            q,
            F,
            z,
            ot,
            !1
          ), N !== null && At !== null && Fp(
            q,
            At,
            N,
            ot,
            !0
          )));
        }
        t: {
          if (z = O ? xt(O) : window, N = z.nodeName && z.nodeName.toLowerCase(), N === "select" || N === "input" && z.type === "file")
            var lt = vr;
          else if (dl(z))
            if (Ps)
              lt = Bc;
            else {
              lt = Un;
              var Ht = Rc;
            }
          else
            N = z.nodeName, !N || N.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? O && Qn(O.elementType) && (lt = vr) : lt = ro;
          if (lt && (lt = lt(t, O))) {
            lo(
              q,
              lt,
              i,
              D
            );
            break t;
          }
          Ht && Ht(t, z, O);
        }
        switch (Ht = O ? xt(O) : window, t) {
          case "focusin":
            (dl(Ht) || Ht.contentEditable === "true") && (Qe = Ht, co = O, ga = null);
            break;
          case "focusout":
            ga = co = Qe = null;
            break;
          case "mousedown":
            Di = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Di = !1, Gs(q, i, D);
            break;
          case "selectionchange":
            if (Uc) break;
          case "keydown":
          case "keyup":
            Gs(q, i, D);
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
          Xe ? Li(t, i) && (bt = "onCompositionEnd") : t === "keydown" && i.keyCode === 229 && (bt = "onCompositionStart");
        bt && (Zs && i.locale !== "ko" && (Xe || bt !== "onCompositionStart" ? bt === "onCompositionEnd" && Xe && (ht = Fl()) : (Kn = D, rr = "value" in Kn ? Kn.value : Kn.textContent, Xe = !0)), Ht = qu(O, bt), 0 < Ht.length && (bt = new fr(
          bt,
          t,
          null,
          i,
          D
        ), q.push({ event: bt, listeners: Ht }), ht ? bt.data = ht : (ht = js(i), ht !== null && (bt.data = ht)))), (ht = pr ? ao(t, i) : ks(t, i)) && (bt = qu(O, "onBeforeInput"), 0 < bt.length && (Ht = new fr(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          D
        ), q.push({
          event: Ht,
          listeners: bt
        }), Ht.data = ht)), u0(
          q,
          t,
          O,
          i,
          D
        );
      }
      Kp(q, e);
    });
  }
  function ts(t, e, i) {
    return {
      instance: t,
      listener: e,
      currentTarget: i
    };
  }
  function qu(t, e) {
    for (var i = e + "Capture", a = []; t !== null; ) {
      var o = t, r = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || r === null || (o = oa(t, i), o != null && a.unshift(
        ts(t, o, r)
      ), o = oa(t, e), o != null && a.push(
        ts(t, o, r)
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
    for (var r = e._reactName, f = []; i !== null && i !== a; ) {
      var g = i, b = g.alternate, O = g.stateNode;
      if (g = g.tag, b !== null && b === a) break;
      g !== 5 && g !== 26 && g !== 27 || O === null || (b = O, o ? (O = oa(i, r), O != null && f.unshift(
        ts(i, O, b)
      )) : o || (O = oa(i, r), O != null && f.push(
        ts(i, O, b)
      ))), i = i.return;
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var m0 = /\r\n?/g, p0 = /\u0000|\uFFFD/g;
  function Wp(t) {
    return (typeof t == "string" ? t : "" + t).replace(m0, `
`).replace(p0, "");
  }
  function $p(t, e) {
    return e = Wp(e), Wp(t) === e;
  }
  function te(t, e, i, a, o, r) {
    switch (i) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || fn(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && fn(t, "" + a);
        else return;
        break;
      case "className":
        ia(t, "class", a);
        break;
      case "tabIndex":
        ia(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ia(t, i, a);
        break;
      case "style":
        Se(t, a, r);
        return;
      case "data":
        if (e !== "object") {
          ia(t, "data", a);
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
        a = Kl(a), t.setAttribute(i, a);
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
          typeof r == "function" && (i === "formAction" ? (e !== "input" && te(t, e, "name", o.name, o, null), te(
            t,
            e,
            "formEncType",
            o.formEncType,
            o,
            null
          ), te(
            t,
            e,
            "formMethod",
            o.formMethod,
            o,
            null
          ), te(
            t,
            e,
            "formTarget",
            o.formTarget,
            o,
            null
          )) : (te(t, e, "encType", o.encType, o, null), te(t, e, "method", o.method, o, null), te(t, e, "target", o.target, o, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(i);
          break;
        }
        a = Kl(a), t.setAttribute(i, a);
        break;
      case "onClick":
        a != null && (t.onclick = xn);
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
        i = Kl(a), t.setAttributeNS(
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
        Dt("beforetoggle", t), Dt("toggle", t), na(t, "popover", a);
        break;
      case "xlinkActuate":
        un(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        un(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        un(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        un(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        un(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        un(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        un(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        un(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        un(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        na(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = Os.get(i) || i, na(t, i, a);
        else return;
    }
    Ut = !0;
  }
  function dh(t, e, i, a, o, r) {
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
        a != null && (t.onclick = xn);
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
        if (!As.hasOwnProperty(i))
          t: {
            if (i[0] === "o" && i[1] === "n" && (o = i.endsWith("Capture"), r = i.slice(2, o ? i.length - 7 : void 0), e = t[Ce] || null, e = e != null ? e[i] : null, typeof e == "function" && t.removeEventListener(r, e, o), typeof a == "function")) {
              typeof e != "function" && e !== null && (i in t ? t[i] = null : t.hasAttribute(i) && t.removeAttribute(i)), t.addEventListener(r, a, o);
              break t;
            }
            Ut = !0, i in t ? t[i] = a : a === !0 ? t.setAttribute(i, "") : na(t, i, a);
          }
        return;
    }
    Ut = !0;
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
                  te(t, e, r, f, i, null);
              }
          }
        o && te(t, e, "srcSet", i.srcSet, i, null), a && te(t, e, "src", i.src, i, null);
        return;
      case "input":
        Dt("invalid", t);
        var g = r = f = o = null, b = null, O = null;
        for (a in i)
          if (i.hasOwnProperty(a)) {
            var D = i[a];
            if (D != null)
              switch (a) {
                case "name":
                  o = D;
                  break;
                case "type":
                  f = D;
                  break;
                case "checked":
                  b = D;
                  break;
                case "defaultChecked":
                  O = D;
                  break;
                case "value":
                  r = D;
                  break;
                case "defaultValue":
                  g = D;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (D != null)
                    throw Error(p(137, e));
                  break;
                default:
                  te(t, e, a, D, i, null);
              }
          }
        Ft(
          t,
          r,
          g,
          b,
          O,
          f,
          o,
          !1
        );
        return;
      case "select":
        Dt("invalid", t), a = f = r = null;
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
                te(t, e, o, g, i, null);
            }
        e = r, i = f, t.multiple = !!a, e != null ? ui(t, !!a, e, !1) : i != null && ui(t, !!a, i, !0);
        return;
      case "textarea":
        Dt("invalid", t), r = o = a = null;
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
                te(t, e, f, g, i, null);
            }
        Il(t, a, o, r);
        return;
      case "option":
        for (b in i)
          if (i.hasOwnProperty(b) && (a = i[b], a != null))
            switch (b) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                te(t, e, b, a, i, null);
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
        for (a = 0; a < $r.length; a++)
          Dt($r[a], t);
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
                te(t, e, O, a, i, null);
            }
        return;
      default:
        if (Qn(e)) {
          for (D in i)
            i.hasOwnProperty(D) && (a = i[D], a !== void 0 && dh(
              t,
              e,
              D,
              a,
              i,
              void 0
            ));
          return;
        }
    }
    for (g in i)
      i.hasOwnProperty(g) && (a = i[g], a != null && te(t, e, g, a, i, null));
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
        var o = null, r = null, f = null, g = null, b = null, O = null, D = null;
        for (N in i) {
          var q = i[N];
          if (i.hasOwnProperty(N) && q != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = q;
              default:
                a.hasOwnProperty(N) || te(t, e, N, null, a, q);
            }
        }
        for (var z in a) {
          var N = a[z];
          if (q = i[z], a.hasOwnProperty(z) && (N != null || q != null))
            switch (z) {
              case "type":
                N !== q && (Ut = !0), r = N;
                break;
              case "name":
                N !== q && (Ut = !0), o = N;
                break;
              case "checked":
                N !== q && (Ut = !0), O = N;
                break;
              case "defaultChecked":
                N !== q && (Ut = !0), D = N;
                break;
              case "value":
                N !== q && (Ut = !0), f = N;
                break;
              case "defaultValue":
                N !== q && (Ut = !0), g = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(p(137, e));
                break;
              default:
                N !== q && te(
                  t,
                  e,
                  z,
                  N,
                  a,
                  q
                );
            }
        }
        cn(
          t,
          f,
          g,
          b,
          O,
          D,
          r,
          o
        );
        return;
      case "select":
        N = f = g = z = null;
        for (r in i)
          if (b = i[r], i.hasOwnProperty(r) && b != null)
            switch (r) {
              case "value":
                break;
              case "multiple":
                N = b;
              default:
                a.hasOwnProperty(r) || te(
                  t,
                  e,
                  r,
                  null,
                  a,
                  b
                );
            }
        for (o in a)
          if (r = a[o], b = i[o], a.hasOwnProperty(o) && (r != null || b != null))
            switch (o) {
              case "value":
                r !== b && (Ut = !0), z = r;
                break;
              case "defaultValue":
                r !== b && (Ut = !0), g = r;
                break;
              case "multiple":
                r !== b && (Ut = !0), f = r;
              default:
                r !== b && te(
                  t,
                  e,
                  o,
                  r,
                  a,
                  b
                );
            }
        e = g, i = f, a = N, z != null ? ui(t, !!i, z, !1) : !!a != !!i && (e != null ? ui(t, !!i, e, !0) : ui(t, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        N = z = null;
        for (g in i)
          if (o = i[g], i.hasOwnProperty(g) && o != null && !a.hasOwnProperty(g))
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                te(t, e, g, null, a, o);
            }
        for (f in a)
          if (o = a[f], r = i[f], a.hasOwnProperty(f) && (o != null || r != null))
            switch (f) {
              case "value":
                o !== r && (Ut = !0), z = o;
                break;
              case "defaultValue":
                o !== r && (Ut = !0), N = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(p(91));
                break;
              default:
                o !== r && te(t, e, f, o, a, r);
            }
        Ql(t, z, N);
        return;
      case "option":
        for (var F in i)
          if (z = i[F], i.hasOwnProperty(F) && z != null && !a.hasOwnProperty(F))
            switch (F) {
              case "selected":
                t.selected = !1;
                break;
              default:
                te(
                  t,
                  e,
                  F,
                  null,
                  a,
                  z
                );
            }
        for (b in a)
          if (z = a[b], N = i[b], a.hasOwnProperty(b) && z !== N && (z != null || N != null))
            switch (b) {
              case "selected":
                z !== N && (Ut = !0), t.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                te(
                  t,
                  e,
                  b,
                  z,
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
        for (var ot in i)
          z = i[ot], i.hasOwnProperty(ot) && z != null && !a.hasOwnProperty(ot) && te(t, e, ot, null, a, z);
        for (O in a)
          if (z = a[O], N = i[O], a.hasOwnProperty(O) && z !== N && (z != null || N != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(p(137, e));
                break;
              default:
                te(
                  t,
                  e,
                  O,
                  z,
                  a,
                  N
                );
            }
        return;
      default:
        if (Qn(e)) {
          for (var At in i)
            z = i[At], i.hasOwnProperty(At) && z !== void 0 && !a.hasOwnProperty(At) && dh(
              t,
              e,
              At,
              void 0,
              a,
              z
            );
          for (D in a)
            z = a[D], N = i[D], !a.hasOwnProperty(D) || z === N || z === void 0 && N === void 0 || dh(
              t,
              e,
              D,
              z,
              a,
              N
            );
          return;
        }
    }
    for (var A in i)
      z = i[A], i.hasOwnProperty(A) && z != null && !a.hasOwnProperty(A) && te(t, e, A, null, a, z);
    for (q in a)
      z = a[q], N = i[q], !a.hasOwnProperty(q) || z === N || z == null && N == null || te(t, e, q, z, a, N);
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
        var o = i[a], r = o.transferSize, f = o.initiatorType, g = o.duration;
        if (r && g && tg(f)) {
          for (f = 0, g = o.responseEnd, a += 1; a < i.length; a++) {
            var b = i[a], O = b.startTime;
            if (O > g) break;
            var D = b.transferSize, q = b.initiatorType;
            D && tg(q) && (b = b.responseEnd, f += D * (b < g ? 1 : (g - O) / (b - O)));
          }
          if (--a, e += 8 * (r + f) / (o.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var mh = null, ph = null;
  function es(t) {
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
    return i = es(
      i
    ).createElement(t), i[Ae] = a, i[Ce] = e, Ye(i, t, e), me(i), i;
  }
  function gh(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var vh = null;
  function y0() {
    var t = window.event;
    return t && t.type === "popstate" ? t === vh ? !1 : (vh = t, !0) : (vh = null, !1);
  }
  var _h = typeof setTimeout == "function" ? setTimeout : void 0, b0 = typeof clearTimeout == "function" ? clearTimeout : void 0, ag = typeof Promise == "function" ? Promise : void 0, lg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : _h, x0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ag < "u" ? function(t) {
    return ag.resolve(null).then(t).catch(S0);
  } : _h;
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
            var f = r.nextSibling, g = r.nodeName;
            r[Jt] || g === "SCRIPT" || g === "STYLE" || g === "LINK" && r.rel.toLowerCase() === "stylesheet" || i.removeChild(r), r = f;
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
  function yh(t) {
    var e = t.getBoundingClientRect(), i = getComputedStyle(t);
    return T0(e, i, t);
  }
  function w0(t) {
    return t.documentElement.clientHeight;
  }
  function z0(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function E0(t, e, i, a, o, r, f, g, b) {
    var O = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var D = O.startViewTransition({
        update: function() {
          var z = O.defaultView, N = z.navigation && z.navigation.transition, F = O.fonts.status;
          a();
          var ot = [];
          if (F === "loaded" && (w0(O), O.fonts.status === "loading" && ot.push(O.fonts.ready)), F = ot.length, t !== null)
            for (var At = t.suspenseyImages, A = 0, T = 0; T < At.length; T++) {
              var C = At[T];
              if (!C.complete) {
                var k = C.getBoundingClientRect();
                if (0 < k.bottom && 0 < k.right && k.top < z.innerHeight && k.left < z.innerWidth) {
                  if (A += Cg(C), A > Vu) {
                    ot.length = F;
                    break;
                  }
                  C = new Promise(
                    z0.bind(C)
                  ), ot.push(C);
                }
              }
            }
          if (0 < ot.length)
            return z = Promise.race([
              Promise.all(ot),
              new Promise(function(lt) {
                return setTimeout(lt, 500);
              })
            ]).then(o, o), (N ? Promise.allSettled([N.finished, z]) : z).then(r, r);
          if (o(), N)
            return N.finished.then(
              r,
              r
            );
          r();
        },
        types: i
      });
      O.__reactViewTransition = D;
      var q = [];
      return D.ready.then(
        function() {
          for (var z = O.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < z.length; N++) {
            var F = z[N], ot = F.effect, At = ot.pseudoElement;
            if (At != null && At.startsWith("::view-transition")) {
              q.push(F), F = ot.getKeyframes();
              for (var A = At = void 0, T = !0, C = 0; C < F.length; C++) {
                var k = F[C], lt = k.width;
                if (At === void 0) At = lt;
                else if (At !== lt) {
                  T = !1;
                  break;
                }
                if (lt = k.height, A === void 0) A = lt;
                else if (A !== lt) {
                  T = !1;
                  break;
                }
                delete k.width, delete k.height, k.transform === "none" && delete k.transform;
              }
              T && At !== void 0 && A !== void 0 && (ot.setKeyframes(F), T = getComputedStyle(
                ot.target,
                ot.pseudoElement
              ), T.width !== At || T.height !== A) && (T = F[0], T.width = At, T.height = A, T = F[F.length - 1], T.width = At, T.height = A, ot.setKeyframes(F));
            }
          }
          f();
        },
        function(z) {
          O.__reactViewTransition === D && (O.__reactViewTransition = null);
          try {
            if (typeof z == "object" && z !== null)
              switch (z.name) {
                case "InvalidStateError":
                  (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null);
              }
            z !== null && b(z);
          } finally {
            a(), o(), f();
          }
        }
      ), D.finished.finally(function() {
        for (var z = 0; z < q.length; z++)
          q[z].cancel();
        O.__reactViewTransition === D && (O.__reactViewTransition = null), g();
      }), D;
    } catch {
      return a(), o(), f(), null;
    }
  }
  function Nl(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Nl.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : W({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Nl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, i = t.getAnimations({ subtree: !0 }), a = [], o = 0; o < i.length; o++) {
      var r = i[o].effect;
      r !== null && r.target === t && r.pseudoElement === e && a.push(i[o]);
    }
    return a;
  }, Nl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function cg(t) {
    return {
      name: t,
      group: new Nl("group", t),
      imagePair: new Nl("image-pair", t),
      old: new Nl("old", t),
      new: new Nl("new", t)
    };
  }
  function An(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  An.prototype.addEventListener = function(t, e, i) {
    var a = null, o = null;
    if (!(i != null && typeof i != "boolean" && (a = i.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var r = this._eventListeners;
      if (hg(r, t, e, i) === -1) {
        var f = this, g = e;
        i != null && typeof i != "boolean" && i.once === !0 && (g = function(b) {
          f.removeEventListener(
            t,
            e,
            i
          ), typeof e == "function" ? e.call(this, b) : e.handleEvent(b);
        }), a !== null && (o = f.removeEventListener.bind(
          f,
          t,
          e,
          i
        ), a.addEventListener("abort", o, { once: !0 }), o = a.removeEventListener.bind(a, "abort", o)), a = Bo(i), r.push({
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
    return et(t).addEventListener(
      e,
      i,
      a
    ), !1;
  }
  An.prototype.removeEventListener = function(t, e, i) {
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
      o = Bo(o.optionsOrUseCapture), w(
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
    return et(t).removeEventListener(
      e,
      i,
      a
    ), !1;
  }
  function Bo(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function fg(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function hg(t, e, i, a) {
    if (t.length === 0) return -1;
    a = fg(a);
    for (var o = 0; o < t.length; o++) {
      var r = t[o];
      if (r.type === e && r.listener === i && fg(r.optionsOrUseCapture) === a)
        return o;
    }
    return -1;
  }
  An.prototype.dispatchEvent = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = et(e);
    var i = this._eventListeners;
    if (i !== null && 0 < i.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (i)
        for (var o = 0; o < i.length; o++) {
          var r = i[o];
          a.addEventListener(
            r.type,
            r.attachedListener,
            Bo(r.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), i)
        for (o = 0; o < i.length; o++)
          r = i[o], a.removeEventListener(
            r.type,
            r.attachedListener,
            Bo(r.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, An.prototype.focus = function(t) {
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
    return t.tag === 6 ? !1 : (t = et(t), k0(t, e));
  }
  An.prototype.focusLast = function(t) {
    var e = [];
    w(
      this._fragmentFiber.child,
      !0,
      bh,
      e,
      void 0,
      void 0
    );
    for (var i = e.length - 1; 0 <= i && !dg(e[i], t); i--) ;
  };
  function bh(t, e) {
    return e.push(t), !1;
  }
  An.prototype.blur = function() {
    var t = j(
      this._fragmentFiber
    );
    t !== null && (t = et(t), t = es(t).activeElement, t !== null && w(
      this._fragmentFiber.child,
      !1,
      M0,
      t,
      void 0,
      void 0
    ));
  };
  function M0(t, e) {
    return t.tag === 6 ? !1 : (t = et(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  An.prototype.observeUsing = function(t) {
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
    return t.tag === 6 || (t = et(t), e.observe(t)), !1;
  }
  An.prototype.unobserveUsing = function(t) {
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
    return t.tag === 6 || (t = et(t), e.unobserve(t)), !1;
  }
  var ni = [], xh = !1;
  function N0(t, e, i) {
    ni.push({
      fragmentInstance: t,
      observer: e,
      instance: i
    }), xh || (xh = !0, P0(function() {
      xh = !1;
      var a = ni;
      ni = [];
      for (var o = 0; o < a.length; o++) {
        var r = a[o];
        r.observer.unobserve(r.instance);
      }
    }));
  }
  An.prototype.getClientRects = function() {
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
      t = et(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  An.prototype.getRootNode = function(t) {
    var e = j(
      this._fragmentFiber
    );
    return e === null ? this : et(e).getRootNode(t);
  }, An.prototype.compareDocumentPosition = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    w(
      this._fragmentFiber.child,
      !1,
      bh,
      i,
      void 0,
      void 0
    );
    var a = et(e);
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
      return i === t ? o = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = gt(e)[1], i === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (t = et(i).compareDocumentPosition(
        t
      ), o = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = et(i[0]), o = et(i[i.length - 1]);
    var r = it(this._fragmentFiber) ? e.parentElement : a;
    if (r == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = r.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, r = r.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = e.compareDocumentPosition(t), g = o.compareDocumentPosition(t), b = f & Node.DOCUMENT_POSITION_CONTAINED_BY || g & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return g = a && r && f & Node.DOCUMENT_POSITION_FOLLOWING && g & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || r && o === t || b || g ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !r && o === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || R0(
      e,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function R0(t, e, i, a, o) {
    var r = rn(o);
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!r) && !(e = r === i) && (e = J(
      i,
      r,
      Qt
    ), e === null ? e = !1 : (w(
      e,
      !0,
      ft,
      r,
      i
    ), r = dt, dt = null, e = r !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!r) && !(e = r === a) && (e = J(
      a,
      r,
      Qt
    ), e === null ? e = !1 : (w(
      e,
      !0,
      Gt,
      r,
      a
    ), r = dt, yt = dt = null, e = r !== null)), e) : !1;
  }
  function mg(t, e) {
    var i = t.ownerDocument.createRange();
    i.selectNodeContents(t), t = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  An.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(p(566));
    var e = [];
    w(
      this._fragmentFiber.child,
      !1,
      bh,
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
        t = et(a), mg(t, i);
        return;
      }
      if (a = et(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          i = "host" in a ? a.host : null, i !== null && i.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = i ? e.length - 1 : 0; a !== (i ? -1 : e.length); ) {
      var o = e[a];
      o.tag === 6 ? (o = et(o), mg(o, i)) : et(o).scrollIntoView(t), a += i ? -1 : 1;
    }
  };
  function B0(t, e) {
    return t = et(t), pg(t, e), !1;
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
          Bo(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (i = e._observers, i !== null && i.forEach(function(r) {
      for (var f = 0, g = 0; g < ni.length; g++) {
        var b = ni[g];
        (b.fragmentInstance !== e || b.observer !== r || b.instance !== t) && (ni[f++] = b);
      }
      ni.length = f, r.observe(t);
    }), pg(t, e));
  }
  function U0(t, e) {
    var i = e._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var o = i[a];
        t.removeEventListener(
          o.type,
          o.attachedListener,
          Bo(o.optionsOrUseCapture)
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
  function Sh(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var i = e;
      switch (e = e.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Sh(i), Xn(i);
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
  function Z0(t, e, i, a) {
    for (; t.nodeType === 1; ) {
      var o = i;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Jt])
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
  function Th(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function wh(t) {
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
  var zh = null;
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
  function k0(t, e) {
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
  function P0(t) {
    lg(function() {
      lg(function(e) {
        return t(e);
      });
    });
  }
  function bg(t, e, i) {
    switch (e = es(i), t) {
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
      i.hasOwnProperty(a) && o != null && te(t, e, a, null, g0, o);
    }
    i.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === xn && (t.onclick = null), Xn(t);
  }
  function Eh(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Xn(t);
  }
  var Gn = /* @__PURE__ */ new Map(), Sg = /* @__PURE__ */ new Set();
  function ns(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Gi = _t.d;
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
    var t = Gi.f(), e = Uu();
    return t || e;
  }
  function Y0(t) {
    var e = ri(t);
    e !== null && e.tag === 5 && e.type === "form" ? wm(e) : Gi.r(t);
  }
  var Uo = typeof document > "u" ? null : document;
  function Tg(t, e, i) {
    var a = Uo;
    if (a && typeof e == "string" && e) {
      var o = pt(e);
      o = 'link[rel="' + t + '"][href="' + o + '"]', typeof i == "string" && (o += '[crossorigin="' + i + '"]'), Sg.has(o) || (Sg.add(o), t = { rel: t, crossOrigin: i, href: e }, a.querySelector(o) === null && (e = a.createElement("link"), Ye(e, "link", t), me(e), a.head.appendChild(e)));
    }
  }
  function G0(t) {
    Gi.D(t), Tg("dns-prefetch", t, null);
  }
  function V0(t, e) {
    Gi.C(t, e), Tg("preconnect", t, e);
  }
  function X0(t, e, i) {
    Gi.L(t, e, i);
    var a = Uo;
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
          r = Ho(t);
      }
      if (!(Gn.has(r) || (t = W(
        {
          rel: "preload",
          href: e === "image" && i && i.imageSrcSet ? void 0 : t,
          as: e
        },
        i
      ), Gn.set(r, t), a.querySelector(o) !== null || e === "style" && a.querySelector(is(r)) || e === "script" && a.querySelector(as(r))))) {
        var f = a.createElement("link");
        Ye(f, "link", t), e === "style" && (f[Oi] = !0, f.onload = f.onerror = function() {
          al(f);
        }), me(f), a.head.appendChild(f);
      }
    }
  }
  function Q0(t, e) {
    Gi.m(t, e);
    var i = Uo;
    if (i && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", o = 'link[rel="modulepreload"][as="' + pt(a) + '"][href="' + pt(t) + '"]', r = o;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = Ho(t);
      }
      if (!Gn.has(r) && (t = W({ rel: "modulepreload", href: t }, e), Gn.set(r, t), i.querySelector(o) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (i.querySelector(as(r)))
              return;
        }
        a = i.createElement("link"), Ye(a, "link", t), me(a), i.head.appendChild(a);
      }
    }
  }
  function I0(t, e, i) {
    Gi.S(t, e, i);
    var a = Uo;
    if (a && t) {
      var o = ne(a).hoistableStyles, r = Zo(t);
      e = e || "default";
      var f = o.get(r);
      if (!f) {
        var g = { loading: 0, preload: null };
        if (f = a.querySelector(
          is(r)
        ))
          g.loading = 5;
        else {
          t = W(
            { rel: "stylesheet", href: t, "data-precedence": e },
            i
          ), (i = Gn.get(r)) && Ah(t, i);
          var b = f = a.createElement("link");
          me(b), Ye(b, "link", t), b._p = new Promise(function(O, D) {
            b.onload = O, b.onerror = D;
          }), b.addEventListener("load", function() {
            g.loading |= 1;
          }), b.addEventListener("error", function() {
            g.loading |= 2;
          }), g.loading |= 4, Yu(f, e, a);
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
  function K0(t, e) {
    Gi.X(t, e);
    var i = Uo;
    if (i && t) {
      var a = ne(i).hoistableScripts, o = Ho(t), r = a.get(o);
      r || (r = i.querySelector(as(o)), r || (t = W({ src: t, async: !0 }, e), (e = Gn.get(o)) && Oh(t, e), r = i.createElement("script"), me(r), Ye(r, "link", t), i.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function J0(t, e) {
    Gi.M(t, e);
    var i = Uo;
    if (i && t) {
      var a = ne(i).hoistableScripts, o = Ho(t), r = a.get(o);
      r || (r = i.querySelector(as(o)), r || (t = W({ src: t, async: !0, type: "module" }, e), (e = Gn.get(o)) && Oh(t, e), r = i.createElement("script"), me(r), Ye(r, "link", t), i.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function wg(t, e, i, a) {
    var o = (o = Cn.current) ? ns(o) : null;
    if (!o) throw Error(p(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof i.precedence == "string" && typeof i.href == "string" ? (i = Zo(i.href), e = ne(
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
          var r = ne(
            o
          ).hoistableStyles, f = r.get(t);
          if (f || (o = o.ownerDocument || o, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, r.set(t, f), (r = o.querySelector(
            is(t)
          )) ? r._p || (f.instance = r, f.state.loading = 5) : (r = Gn.get(t), r || (r = {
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
            f.state
          ))), e && a === null)
            throw Error(p(528, ""));
          return f;
        }
        if (e && a !== null)
          throw Error(p(529, ""));
        return null;
      case "script":
        return e = i.async, i = i.src, typeof i == "string" && e && typeof e != "function" && typeof e != "symbol" ? (i = Ho(i), e = ne(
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
  function is(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function zg(t) {
    return W({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function F0(t, e, i, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Oi] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Oi] = !0, e.onload = e.onerror = al.bind(null, e), Ye(e, "link", i), me(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Ho(t) {
    return '[src="' + pt(t) + '"]';
  }
  function as(t) {
    return "script[async]" + t;
  }
  function Eg(t, e, i) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + pt(i.href) + '"]'
          );
          if (a)
            return e.instance = a, me(a), a;
          var o = W({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), me(a), Ye(a, "style", o), Yu(a, i.precedence, t), e.instance = a;
        case "stylesheet":
          o = Zo(i.href);
          var r = t.querySelector(
            is(o)
          );
          if (r)
            return e.state.loading |= 4, e.instance = r, me(r), r;
          a = zg(i), (o = Gn.get(o)) && Ah(a, o), r = (t.ownerDocument || t).createElement("link"), me(r);
          var f = r;
          return f._p = new Promise(function(g, b) {
            f.onload = g, f.onerror = b;
          }), Ye(r, "link", a), e.state.loading |= 4, Yu(r, i.precedence, t), e.instance = r;
        case "script":
          return r = Ho(i.src), (o = t.querySelector(
            as(r)
          )) ? (e.instance = o, me(o), o) : (a = i, (o = Gn.get(r)) && (a = W({}, i), Oh(a, o)), t = t.ownerDocument || t, o = t.createElement("script"), me(o), Ye(o, "link", a), t.head.appendChild(o), e.instance = o);
        case "void":
          return null;
        default:
          throw Error(p(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Yu(a, i.precedence, t));
    return e.instance;
  }
  function Yu(t, e, i) {
    for (var a = i.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = a.length ? a[a.length - 1] : null, r = o, f = 0; f < a.length; f++) {
      var g = a[f];
      if (g.dataset.precedence === e) r = g;
      else if (r !== o) break;
    }
    r ? r.parentNode.insertBefore(t, r.nextSibling) : (e = i.nodeType === 9 ? i.head : i, e.insertBefore(t, e.firstChild));
  }
  function Ah(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Oh(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Gu = null;
  function Ag(t, e, i) {
    if (Gu === null) {
      var a = /* @__PURE__ */ new Map(), o = Gu = /* @__PURE__ */ new Map();
      o.set(i, a);
    } else
      o = Gu, a = o.get(i), a || (a = /* @__PURE__ */ new Map(), o.set(i, a));
    if (a.has(t)) return a;
    for (a.set(t, null), i = i.getElementsByTagName(t), o = 0; o < i.length; o++) {
      var r = i[o];
      if (!(r[Jt] || r[Ae] || t === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = r.getAttribute(e) || "";
        f = t + f;
        var g = a.get(f);
        g ? g.push(r) : a.set(f, [r]);
      }
    }
    return a;
  }
  function Mh(t, e, i) {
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
          is(o)
        );
        if (r) {
          e = r._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ls.bind(t), e.then(t, t)), i.state.loading |= 4, i.instance = r, me(r);
          return;
        }
        r = e.ownerDocument || e, a = zg(a), (o = Gn.get(o)) && Ah(a, o), r = r.createElement("link"), me(r);
        var f = r;
        f._p = new Promise(function(g, b) {
          f.onload = g, f.onerror = b;
        }), Ye(r, "link", a), i.instance = r;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(i, e), (e = i.state.preload) && (i.state.loading & 3) === 0 && (t.count++, i = ls.bind(t), e.addEventListener("load", i), e.addEventListener("error", i));
    }
  }
  var Vu = 0;
  function ty(t, e) {
    return t.stylesheets && t.count === 0 && Qu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(i) {
      var a = setTimeout(function() {
        if (t.stylesheets && Qu(t, t.stylesheets), t.unsuspend) {
          var r = t.unsuspend;
          t.unsuspend = null, r();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Vu === 0 && (Vu = 62500 * _0());
      var o = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Qu(t, t.stylesheets), t.unsuspend)) {
            var r = t.unsuspend;
            t.unsuspend = null, r();
          }
        },
        (t.imgBytes > Vu ? 50 : 800) + e
      );
      return t.unsuspend = i, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(o);
      };
    } : null;
  }
  function Ng(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Qu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function ls() {
    this.count--, Ng(this);
  }
  function ey() {
    this.imgCount--, Ng(this);
  }
  var Xu = null;
  function Qu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Xu = /* @__PURE__ */ new Map(), e.forEach(ny, t), Xu = null, ls.call(t));
  }
  function ny(t, e) {
    if (!(e.state.loading & 4)) {
      var i = Xu.get(t);
      if (i) var a = i.get(null);
      else {
        i = /* @__PURE__ */ new Map(), Xu.set(t, i);
        for (var o = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), r = 0; r < o.length; r++) {
          var f = o[r];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (i.set(f.dataset.precedence, f), a = f);
        }
        a && i.set(null, a);
      }
      o = e.instance, f = o.getAttribute("data-precedence"), r = i.get(f) || a, r === a && i.set(null, o), i.set(f, o), this.count++, a = ls.bind(this), o.addEventListener("load", a), o.addEventListener("error", a), r ? r.parentNode.insertBefore(o, r.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(o, t.firstChild)), e.state.loading |= 4;
    }
  }
  var jo = {
    $$typeof: de,
    Provider: null,
    Consumer: null,
    _currentValue: yn,
    _currentValue2: yn,
    _threadCount: 0
  };
  function iy(t, e, i, a, o, r, f, g, b) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = er(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = er(0), this.hiddenUpdates = er(null), this.identifierPrefix = a, this.onUncaughtError = o, this.onCaughtError = r, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Dg(t, e, i, a, o, r, f, g, b, O, D, q) {
    return t = new iy(
      t,
      e,
      i,
      f,
      b,
      O,
      D,
      q,
      g
    ), e = 1, r === !0 && (e |= 24), r = be(3, null, null, e), t.current = r, r.stateNode = t, e = Yc(), e.refCount++, t.pooledCache = e, e.refCount++, r.memoizedState = {
      element: a,
      isDehydrated: i,
      cache: e
    }, Qc(r), t;
  }
  function Rg(t) {
    return t ? (t = Oe, t) : Oe;
  }
  function Bg(t, e, i, a, o, r) {
    o = Rg(o), a.context === null ? a.context = o : a.pendingContext = o, a = za(e), a.payload = { element: i }, r = r === void 0 ? null : r, r !== null && (a.callback = r), i = Ea(t, a, e), i !== null && (_n(i, t, e), Ur(i, t, e));
  }
  function Ug(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var i = t.retryLane;
      t.retryLane = i !== 0 && i < e ? i : e;
    }
  }
  function Ch(t, e) {
    Ug(t, e), (t = t.alternate) && Ug(t, e);
  }
  function Zg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = St(t, 67108864);
      e !== null && _n(e, t, 67108864), Ch(t, 67108864);
    }
  }
  function Hg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = En();
      e = $i(e);
      var i = St(t, e);
      i !== null && _n(i, t, e), Ch(t, e);
    }
  }
  var ko = !0;
  function ay(t, e, i, a) {
    var o = rt.T;
    rt.T = null;
    var r = _t.p;
    try {
      _t.p = 2, Lh(t, e, i, a);
    } finally {
      _t.p = r, rt.T = o;
    }
  }
  function ly(t, e, i, a) {
    var o = rt.T;
    rt.T = null;
    var r = _t.p;
    try {
      _t.p = 8, Lh(t, e, i, a);
    } finally {
      _t.p = r, rt.T = o;
    }
  }
  function Lh(t, e, i, a) {
    if (ko) {
      var o = Nh(a);
      if (o === null)
        hh(
          t,
          e,
          a,
          Iu,
          i
        ), kg(t, a);
      else if (ry(
        o,
        t,
        e,
        i,
        a
      ))
        a.stopPropagation();
      else if (kg(t, a), e & 4 && -1 < oy.indexOf(t)) {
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
                      var b = 1 << 31 - We(f);
                      g.entanglements[1] |= b, f &= ~b;
                    }
                    Si(r), (Xt & 6) === 0 && (Du = Fe() + 500, Wr(0));
                  }
                }
                break;
              case 31:
              case 13:
                g = St(r, 2), g !== null && _n(g, r, 2), Uu(), Ch(r, 2);
            }
          if (r = Nh(a), r === null && hh(
            t,
            e,
            a,
            Iu,
            i
          ), r === o) break;
          o = r;
        }
        o !== null && a.stopPropagation();
      } else
        hh(
          t,
          e,
          a,
          null,
          i
        );
    }
  }
  function Nh(t) {
    return t = or(t), Dh(t);
  }
  var Iu = null;
  function Dh(t) {
    if (Iu = null, t = rn(t), t !== null) {
      var e = S(t);
      if (e === null) t = null;
      else {
        var i = e.tag;
        if (i === 13) {
          if (t = E(e), t !== null) return t;
          t = null;
        } else if (i === 31) {
          if (t = U(e), t !== null) return t;
          t = null;
        } else if (i === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Iu = t, null;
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
        switch (bs()) {
          case Fo:
            return 2;
          case Wo:
            return 8;
          case Pl:
          case _c:
            return 32;
          case xs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Rh = !1, Ha = null, ja = null, ka = null, os = /* @__PURE__ */ new Map(), rs = /* @__PURE__ */ new Map(), Pa = [], oy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function kg(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Ha = null;
        break;
      case "dragenter":
      case "dragleave":
        ja = null;
        break;
      case "mouseover":
      case "mouseout":
        ka = null;
        break;
      case "pointerover":
      case "pointerout":
        os.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        rs.delete(e.pointerId);
    }
  }
  function ss(t, e, i, a, o, r) {
    return t === null || t.nativeEvent !== r ? (t = {
      blockedOn: e,
      domEventName: i,
      eventSystemFlags: a,
      nativeEvent: r,
      targetContainers: [o]
    }, e !== null && (e = ri(e), e !== null && Zg(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, o !== null && e.indexOf(o) === -1 && e.push(o), t);
  }
  function ry(t, e, i, a, o) {
    switch (e) {
      case "focusin":
        return Ha = ss(
          Ha,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "dragenter":
        return ja = ss(
          ja,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "mouseover":
        return ka = ss(
          ka,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "pointerover":
        var r = o.pointerId;
        return os.set(
          r,
          ss(
            os.get(r) || null,
            t,
            e,
            i,
            a,
            o
          )
        ), !0;
      case "gotpointercapture":
        return r = o.pointerId, rs.set(
          r,
          ss(
            rs.get(r) || null,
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
  function Pg(t) {
    var e = rn(t.target);
    if (e !== null) {
      var i = S(e);
      if (i !== null) {
        if (e = i.tag, e === 13) {
          if (e = E(i), e !== null) {
            t.blockedOn = e, zs(t.priority, function() {
              Hg(i);
            });
            return;
          }
        } else if (e === 31) {
          if (e = U(i), e !== null) {
            t.blockedOn = e, zs(t.priority, function() {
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
  function Ku(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var i = Nh(t.nativeEvent);
      if (i === null) {
        i = t.nativeEvent;
        var a = new i.constructor(
          i.type,
          i
        );
        ol = a, i.target.dispatchEvent(a), ol = null;
      } else
        return e = ri(i), e !== null && Zg(e), t.blockedOn = i, !1;
      e.shift();
    }
    return !0;
  }
  function qg(t, e, i) {
    Ku(t) && i.delete(e);
  }
  function sy() {
    Rh = !1, Ha !== null && Ku(Ha) && (Ha = null), ja !== null && Ku(ja) && (ja = null), ka !== null && Ku(ka) && (ka = null), os.forEach(qg), rs.forEach(qg);
  }
  function Ju(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Rh || (Rh = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      sy
    )));
  }
  var Fu = null;
  function Yg(t) {
    Fu !== t && (Fu = t, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        Fu === t && (Fu = null);
        for (var e = 0; e < t.length; e += 3) {
          var i = t[e], a = t[e + 1], o = t[e + 2];
          if (typeof a != "function") {
            if (Dh(a || i) === null)
              continue;
            break;
          }
          var r = ri(i);
          r !== null && (t.splice(e, 3), e -= 3, pf(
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
    function e(b) {
      return Ju(b, t);
    }
    Ha !== null && Ju(Ha, t), ja !== null && Ju(ja, t), ka !== null && Ju(ka, t), os.forEach(e), rs.forEach(e);
    for (var i = 0; i < Pa.length; i++) {
      var a = Pa[i];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Pa.length && (i = Pa[0], i.blockedOn === null); )
      Pg(i), i.blockedOn === null && Pa.shift();
    if (i = (t.ownerDocument || t).$$reactFormReplay, i != null)
      for (a = 0; a < i.length; a += 3) {
        var o = i[a], r = i[a + 1], f = o[Ce] || null;
        if (typeof r == "function")
          f || Yg(i);
        else if (f) {
          var g = null;
          if (r && r.hasAttribute("formAction")) {
            if (o = r, f = r[Ce] || null)
              g = f.formAction;
            else if (Dh(o) !== null) continue;
          } else g = f.action;
          typeof g == "function" ? i[a + 1] = g : (i.splice(a, 3), a -= 3), Yg(i);
        }
      }
  }
  function Gg() {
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
  function Bh(t) {
    this._internalRoot = t;
  }
  Wu.prototype.render = Bh.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(p(409));
    var i = e.current, a = En();
    Bg(i, a, t, e, null, null);
  }, Wu.prototype.unmount = Bh.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Bg(t.current, 2, null, t, null, null), Uu(), e[Nn] = null;
    }
  };
  function Wu(t) {
    this._internalRoot = t;
  }
  Wu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = ws();
      t = { blockedOn: null, target: t, priority: e };
      for (var i = 0; i < Pa.length && e !== 0 && e < Pa[i].priority; i++) ;
      Pa.splice(i, 0, t), i === 0 && Pg(t);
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
    return t = H(e), t = t !== null ? P(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var uy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: rt,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var $u = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!$u.isDisabled && $u.supportsFiber)
      try {
        Wa = $u.inject(
          uy
        ), Ue = $u;
      } catch {
      }
  }
  return cs.createRoot = function(t, e) {
    if (!_(t)) throw Error(p(299));
    var i = !1, a = "", o = Rm, r = Bm, f = Um;
    return e != null && (e.unstable_strictMode === !0 && (i = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (o = e.onUncaughtError), e.onCaughtError !== void 0 && (r = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError)), e = Dg(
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
      Gg
    ), t[Nn] = e.current, fh(t), new Bh(e);
  }, cs.hydrateRoot = function(t, e, i) {
    if (!_(t)) throw Error(p(299));
    var a = !1, o = "", r = Rm, f = Bm, g = Um, b = null;
    return i != null && (i.unstable_strictMode === !0 && (a = !0), i.identifierPrefix !== void 0 && (o = i.identifierPrefix), i.onUncaughtError !== void 0 && (r = i.onUncaughtError), i.onCaughtError !== void 0 && (f = i.onCaughtError), i.onRecoverableError !== void 0 && (g = i.onRecoverableError), i.formState !== void 0 && (b = i.formState)), e = Dg(
      t,
      1,
      !0,
      e,
      i ?? null,
      a,
      o,
      b,
      r,
      f,
      g,
      Gg
    ), e.context = Rg(null), i = e.current, a = En(), a = $i(a), o = za(a), o.callback = null, Ea(i, o, a), i = a, e.current.lanes = i, nl(e, i), Si(e), t[Nn] = e.current, fh(t), new Wu(e);
  }, cs.version = "19.3.1", cs;
}
var ev;
function xy() {
  if (ev) return Zh.exports;
  ev = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (m) {
        console.error(m);
      }
  }
  return c(), Zh.exports = by(), Zh.exports;
}
var Sy = xy();
/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */
function Ty(c, m, d) {
  return (m = zy(m)) in c ? Object.defineProperty(c, m, {
    value: d,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : c[m] = d, c;
}
function nv(c, m) {
  var d = Object.keys(c);
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(c);
    m && (p = p.filter(function(_) {
      return Object.getOwnPropertyDescriptor(c, _).enumerable;
    })), d.push.apply(d, p);
  }
  return d;
}
function I(c) {
  for (var m = 1; m < arguments.length; m++) {
    var d = arguments[m] != null ? arguments[m] : {};
    m % 2 ? nv(Object(d), !0).forEach(function(p) {
      Ty(c, p, d[p]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(c, Object.getOwnPropertyDescriptors(d)) : nv(Object(d)).forEach(function(p) {
      Object.defineProperty(c, p, Object.getOwnPropertyDescriptor(d, p));
    });
  }
  return c;
}
function wy(c, m) {
  if (typeof c != "object" || !c) return c;
  var d = c[Symbol.toPrimitive];
  if (d !== void 0) {
    var p = d.call(c, m);
    if (typeof p != "object") return p;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (m === "string" ? String : Number)(c);
}
function zy(c) {
  var m = wy(c, "string");
  return typeof m == "symbol" ? m : m + "";
}
const iv = () => {
};
let yd = {}, Pv = {}, qv = null, Yv = {
  mark: iv,
  measure: iv
};
try {
  typeof window < "u" && (yd = window), typeof document < "u" && (Pv = document), typeof MutationObserver < "u" && (qv = MutationObserver), typeof performance < "u" && (Yv = performance);
} catch {
}
const {
  userAgent: av = ""
} = yd.navigator || {}, Va = yd, se = Pv, lv = qv, ec = Yv;
Va.document;
const Ii = !!se.documentElement && !!se.head && typeof se.addEventListener == "function" && typeof se.createElement == "function", Gv = ~av.indexOf("MSIE") || ~av.indexOf("Trident/");
var Ey = /fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/, Ay = /Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i, Vv = {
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
}, Xv = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone"], Je = "classic", fc = "duotone", My = "sharp", Cy = "sharp-duotone", Qv = [Je, fc, My, Cy], Ly = {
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
}, Uy = ["kit"], Zy = {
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
}, nc = {
  GROUP: "duotone-group",
  SWAP_OPACITY: "swap-opacity",
  PRIMARY: "primary",
  SECONDARY: "secondary"
}, ky = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone"], Py = ["fak", "fa-kit", "fakd", "fa-kit-duotone"], qy = {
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
}, Fh = {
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
}, Vy = ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands"], Wh = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", ...ky, ...Vy], Xy = ["solid", "regular", "light", "thin", "duotone", "brands"], Iv = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], Qy = Iv.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]), Iy = [...Object.keys(Gy), ...Xy, "2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "fw", "inverse", "layers-counter", "layers-text", "layers", "li", "pull-left", "pull-right", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", nc.GROUP, nc.SWAP_OPACITY, nc.PRIMARY, nc.SECONDARY].concat(Iv.map((c) => "".concat(c, "x"))).concat(Qy.map((c) => "w-".concat(c))), Ky = {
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
const Xi = "___FONT_AWESOME___", $h = 16, Kv = "fa", Jv = "svg-inline--fa", Bl = "data-fa-i2svg", td = "data-fa-pseudo-element", Jy = "data-fa-pseudo-element-pending", bd = "data-prefix", xd = "data-icon", sv = "fontawesome-i2svg", Fy = "async", Wy = ["HTML", "HEAD", "STYLE", "SCRIPT"], Fv = (() => {
  try {
    return !0;
  } catch {
    return !1;
  }
})();
function _s(c) {
  return new Proxy(c, {
    get(m, d) {
      return d in m ? m[d] : m[Je];
    }
  });
}
const Wv = I({}, Vv);
Wv[Je] = I(I(I(I({}, {
  "fa-duotone": "duotone"
}), Vv[Je]), ov.kit), ov["kit-duotone"]);
const $y = _s(Wv), ed = I({}, Ry);
ed[Je] = I(I(I(I({}, {
  duotone: "fad"
}), ed[Je]), rv.kit), rv["kit-duotone"]);
const uv = _s(ed), nd = I({}, Fh);
nd[Je] = I(I({}, nd[Je]), jy.kit);
const Sd = _s(nd), id = I({}, Yy);
id[Je] = I(I({}, id[Je]), Zy.kit);
_s(id);
const t1 = Ey, $v = "fa-layers-text", e1 = Ay, n1 = I({}, Ly);
_s(n1);
const i1 = ["class", "data-prefix", "data-icon", "data-fa-transform", "data-fa-mask"], qh = Oy, a1 = [...Uy, ...Iy], ms = Va.FontAwesomeConfig || {};
function l1(c) {
  var m = se.querySelector("script[" + c + "]");
  if (m)
    return m.getAttribute(c);
}
function o1(c) {
  return c === "" ? !0 : c === "false" ? !1 : c === "true" ? !0 : c;
}
se && typeof se.querySelector == "function" && [["data-family-prefix", "familyPrefix"], ["data-css-prefix", "cssPrefix"], ["data-family-default", "familyDefault"], ["data-style-default", "styleDefault"], ["data-replacement-class", "replacementClass"], ["data-auto-replace-svg", "autoReplaceSvg"], ["data-auto-add-css", "autoAddCss"], ["data-auto-a11y", "autoA11y"], ["data-search-pseudo-elements", "searchPseudoElements"], ["data-observe-mutations", "observeMutations"], ["data-mutate-approach", "mutateApproach"], ["data-keep-original-source", "keepOriginalSource"], ["data-measure-performance", "measurePerformance"], ["data-show-missing-icons", "showMissingIcons"]].forEach((m) => {
  let [d, p] = m;
  const _ = o1(l1(d));
  _ != null && (ms[p] = _);
});
const t_ = {
  styleDefault: "solid",
  familyDefault: Je,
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
ms.familyPrefix && (ms.cssPrefix = ms.familyPrefix);
const Go = I(I({}, t_), ms);
Go.autoReplaceSvg || (Go.observeMutations = !1);
const ct = {};
Object.keys(t_).forEach((c) => {
  Object.defineProperty(ct, c, {
    enumerable: !0,
    set: function(m) {
      Go[c] = m, ps.forEach((d) => d(ct));
    },
    get: function() {
      return Go[c];
    }
  });
});
Object.defineProperty(ct, "familyPrefix", {
  enumerable: !0,
  set: function(c) {
    Go.cssPrefix = c, ps.forEach((m) => m(ct));
  },
  get: function() {
    return Go.cssPrefix;
  }
});
Va.FontAwesomeConfig = ct;
const ps = [];
function r1(c) {
  return ps.push(c), () => {
    ps.splice(ps.indexOf(c), 1);
  };
}
const Ya = $h, wi = {
  size: 16,
  x: 0,
  y: 0,
  rotate: 0,
  flipX: !1,
  flipY: !1
};
function s1(c) {
  if (!c || !Ii)
    return;
  const m = se.createElement("style");
  m.setAttribute("type", "text/css"), m.innerHTML = c;
  const d = se.head.childNodes;
  let p = null;
  for (let _ = d.length - 1; _ > -1; _--) {
    const S = d[_], E = (S.tagName || "").toUpperCase();
    ["STYLE", "LINK"].indexOf(E) > -1 && (p = S);
  }
  return se.head.insertBefore(m, p), c;
}
const u1 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function gs() {
  let c = 12, m = "";
  for (; c-- > 0; )
    m += u1[Math.random() * 62 | 0];
  return m;
}
function Vo(c) {
  const m = [];
  for (let d = (c || []).length >>> 0; d--; )
    m[d] = c[d];
  return m;
}
function Td(c) {
  return c.classList ? Vo(c.classList) : (c.getAttribute("class") || "").split(" ").filter((m) => m);
}
function e_(c) {
  return "".concat(c).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function c1(c) {
  return Object.keys(c || {}).reduce((m, d) => m + "".concat(d, '="').concat(e_(c[d]), '" '), "").trim();
}
function hc(c) {
  return Object.keys(c || {}).reduce((m, d) => m + "".concat(d, ": ").concat(c[d].trim(), ";"), "");
}
function wd(c) {
  return c.size !== wi.size || c.x !== wi.x || c.y !== wi.y || c.rotate !== wi.rotate || c.flipX || c.flipY;
}
function f1(c) {
  let {
    transform: m,
    containerWidth: d,
    iconWidth: p
  } = c;
  const _ = {
    transform: "translate(".concat(d / 2, " 256)")
  }, S = "translate(".concat(m.x * 32, ", ").concat(m.y * 32, ") "), E = "scale(".concat(m.size / 16 * (m.flipX ? -1 : 1), ", ").concat(m.size / 16 * (m.flipY ? -1 : 1), ") "), U = "rotate(".concat(m.rotate, " 0 0)"), Z = {
    transform: "".concat(S, " ").concat(E, " ").concat(U)
  }, H = {
    transform: "translate(".concat(p / 2 * -1, " -256)")
  };
  return {
    outer: _,
    inner: Z,
    path: H
  };
}
function h1(c) {
  let {
    transform: m,
    width: d = $h,
    height: p = $h,
    startCentered: _ = !1
  } = c, S = "";
  return _ && Gv ? S += "translate(".concat(m.x / Ya - d / 2, "em, ").concat(m.y / Ya - p / 2, "em) ") : _ ? S += "translate(calc(-50% + ".concat(m.x / Ya, "em), calc(-50% + ").concat(m.y / Ya, "em)) ") : S += "translate(".concat(m.x / Ya, "em, ").concat(m.y / Ya, "em) "), S += "scale(".concat(m.size / Ya * (m.flipX ? -1 : 1), ", ").concat(m.size / Ya * (m.flipY ? -1 : 1), ") "), S += "rotate(".concat(m.rotate, "deg) "), S;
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
  const c = Kv, m = Jv, d = ct.cssPrefix, p = ct.replacementClass;
  let _ = d1;
  if (d !== c || p !== m) {
    const S = new RegExp("\\.".concat(c, "\\-"), "g"), E = new RegExp("\\--".concat(c, "\\-"), "g"), U = new RegExp("\\.".concat(m), "g");
    _ = _.replace(S, ".".concat(d, "-")).replace(E, "--".concat(d, "-")).replace(U, ".".concat(p));
  }
  return _;
}
let cv = !1;
function Yh() {
  ct.autoAddCss && !cv && (s1(n_()), cv = !0);
}
var m1 = {
  mixout() {
    return {
      dom: {
        css: n_,
        insertCss: Yh
      }
    };
  },
  hooks() {
    return {
      beforeDOMElementCreation() {
        Yh();
      },
      beforeI2svg() {
        Yh();
      }
    };
  }
};
const Qi = Va || {};
Qi[Xi] || (Qi[Xi] = {});
Qi[Xi].styles || (Qi[Xi].styles = {});
Qi[Xi].hooks || (Qi[Xi].hooks = {});
Qi[Xi].shims || (Qi[Xi].shims = []);
var zi = Qi[Xi];
const i_ = [], a_ = function() {
  se.removeEventListener("DOMContentLoaded", a_), oc = 1, i_.map((c) => c());
};
let oc = !1;
Ii && (oc = (se.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(se.readyState), oc || se.addEventListener("DOMContentLoaded", a_));
function p1(c) {
  Ii && (oc ? setTimeout(c, 0) : i_.push(c));
}
function ys(c) {
  const {
    tag: m,
    attributes: d = {},
    children: p = []
  } = c;
  return typeof c == "string" ? e_(c) : "<".concat(m, " ").concat(c1(d), ">").concat(p.map(ys).join(""), "</").concat(m, ">");
}
function fv(c, m, d) {
  if (c && c[m] && c[m][d])
    return {
      prefix: m,
      iconName: d,
      icon: c[m][d]
    };
}
var Gh = function(m, d, p, _) {
  var S = Object.keys(m), E = S.length, U = d, Z, H, P;
  for (p === void 0 ? (Z = 1, P = m[S[0]]) : (Z = 0, P = p); Z < E; Z++)
    H = S[Z], P = U(P, m[H], H, m);
  return P;
};
function g1(c) {
  const m = [];
  let d = 0;
  const p = c.length;
  for (; d < p; ) {
    const _ = c.charCodeAt(d++);
    if (_ >= 55296 && _ <= 56319 && d < p) {
      const S = c.charCodeAt(d++);
      (S & 64512) == 56320 ? m.push(((_ & 1023) << 10) + (S & 1023) + 65536) : (m.push(_), d--);
    } else
      m.push(_);
  }
  return m;
}
function ad(c) {
  const m = g1(c);
  return m.length === 1 ? m[0].toString(16) : null;
}
function v1(c, m) {
  const d = c.length;
  let p = c.charCodeAt(m), _;
  return p >= 55296 && p <= 56319 && d > m + 1 && (_ = c.charCodeAt(m + 1), _ >= 56320 && _ <= 57343) ? (p - 55296) * 1024 + _ - 56320 + 65536 : p;
}
function hv(c) {
  return Object.keys(c).reduce((m, d) => {
    const p = c[d];
    return !!p.icon ? m[p.iconName] = p.icon : m[d] = p, m;
  }, {});
}
function ld(c, m) {
  let d = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  const {
    skipHooks: p = !1
  } = d, _ = hv(m);
  typeof zi.hooks.addPack == "function" && !p ? zi.hooks.addPack(c, hv(m)) : zi.styles[c] = I(I({}, zi.styles[c] || {}), _), c === "fas" && ld("fa", m);
}
const {
  styles: vs,
  shims: _1
} = zi, l_ = Object.keys(Sd), y1 = l_.reduce((c, m) => (c[m] = Object.keys(Sd[m]), c), {});
let zd = null, o_ = {}, r_ = {}, s_ = {}, u_ = {}, c_ = {};
function b1(c) {
  return ~a1.indexOf(c);
}
function x1(c, m) {
  const d = m.split("-"), p = d[0], _ = d.slice(1).join("-");
  return p === c && _ !== "" && !b1(_) ? _ : null;
}
const f_ = () => {
  const c = (p) => Gh(vs, (_, S, E) => (_[E] = Gh(S, p, {}), _), {});
  o_ = c((p, _, S) => (_[3] && (p[_[3]] = S), _[2] && _[2].filter((U) => typeof U == "number").forEach((U) => {
    p[U.toString(16)] = S;
  }), p)), r_ = c((p, _, S) => (p[S] = S, _[2] && _[2].filter((U) => typeof U == "string").forEach((U) => {
    p[U] = S;
  }), p)), c_ = c((p, _, S) => {
    const E = _[2];
    return p[S] = S, E.forEach((U) => {
      p[U] = S;
    }), p;
  });
  const m = "far" in vs || ct.autoFetchSvg, d = Gh(_1, (p, _) => {
    const S = _[0];
    let E = _[1];
    const U = _[2];
    return E === "far" && !m && (E = "fas"), typeof S == "string" && (p.names[S] = {
      prefix: E,
      iconName: U
    }), typeof S == "number" && (p.unicodes[S.toString(16)] = {
      prefix: E,
      iconName: U
    }), p;
  }, {
    names: {},
    unicodes: {}
  });
  s_ = d.names, u_ = d.unicodes, zd = dc(ct.styleDefault, {
    family: ct.familyDefault
  });
};
r1((c) => {
  zd = dc(c.styleDefault, {
    family: ct.familyDefault
  });
});
f_();
function Ed(c, m) {
  return (o_[c] || {})[m];
}
function S1(c, m) {
  return (r_[c] || {})[m];
}
function Dl(c, m) {
  return (c_[c] || {})[m];
}
function h_(c) {
  return s_[c] || {
    prefix: null,
    iconName: null
  };
}
function T1(c) {
  const m = u_[c], d = Ed("fas", c);
  return m || (d ? {
    prefix: "fas",
    iconName: d
  } : null) || {
    prefix: null,
    iconName: null
  };
}
function Xa() {
  return zd;
}
const d_ = () => ({
  prefix: null,
  iconName: null,
  rest: []
});
function w1(c) {
  let m = Je;
  const d = l_.reduce((p, _) => (p[_] = "".concat(ct.cssPrefix, "-").concat(_), p), {});
  return Qv.forEach((p) => {
    (c.includes(d[p]) || c.some((_) => y1[p].includes(_))) && (m = p);
  }), m;
}
function dc(c) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    family: d = Je
  } = m, p = $y[d][c];
  if (d === fc && !c)
    return "fad";
  const _ = uv[d][c] || uv[d][p], S = c in zi.styles ? c : null;
  return _ || S || null;
}
function z1(c) {
  let m = [], d = null;
  return c.forEach((p) => {
    const _ = x1(ct.cssPrefix, p);
    _ ? d = _ : p && m.push(p);
  }), {
    iconName: d,
    rest: m
  };
}
function dv(c) {
  return c.sort().filter((m, d, p) => p.indexOf(m) === d);
}
function mc(c) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    skipLookups: d = !1
  } = m;
  let p = null;
  const _ = Wh.concat(Py), S = dv(c.filter((w) => _.includes(w))), E = dv(c.filter((w) => !Wh.includes(w))), U = S.filter((w) => (p = w, !Xv.includes(w))), [Z = null] = U, H = w1(S), P = I(I({}, z1(E)), {}, {
    prefix: dc(Z, {
      family: H
    })
  });
  return I(I(I({}, P), M1({
    values: c,
    family: H,
    styles: vs,
    config: ct,
    canonical: P,
    givenPrefix: p
  })), E1(d, p, P));
}
function E1(c, m, d) {
  let {
    prefix: p,
    iconName: _
  } = d;
  if (c || !p || !_)
    return {
      prefix: p,
      iconName: _
    };
  const S = m === "fa" ? h_(_) : {}, E = Dl(p, _);
  return _ = S.iconName || E || _, p = S.prefix || p, p === "far" && !vs.far && vs.fas && !ct.autoFetchSvg && (p = "fas"), {
    prefix: p,
    iconName: _
  };
}
const A1 = Qv.filter((c) => c !== Je || c !== fc), O1 = Object.keys(Fh).filter((c) => c !== Je).map((c) => Object.keys(Fh[c])).flat();
function M1(c) {
  const {
    values: m,
    family: d,
    canonical: p,
    givenPrefix: _ = "",
    styles: S = {},
    config: E = {}
  } = c, U = d === fc, Z = m.includes("fa-duotone") || m.includes("fad"), H = E.familyDefault === "duotone", P = p.prefix === "fad" || p.prefix === "fa-duotone";
  if (!U && (Z || H || P) && (p.prefix = "fad"), (m.includes("fa-brands") || m.includes("fab")) && (p.prefix = "fab"), !p.prefix && A1.includes(d) && (Object.keys(S).find((j) => O1.includes(j)) || E.autoFetchSvg)) {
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
    Object.keys(_).forEach((S) => {
      this.definitions[S] = I(I({}, this.definitions[S] || {}), _[S]), ld(S, _[S]);
      const E = Sd[Je][S];
      E && ld(E, _[S]), f_();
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
        prefix: S,
        iconName: E,
        icon: U
      } = p[_], Z = U[2];
      m[S] || (m[S] = {}), Z.length > 0 && Z.forEach((H) => {
        typeof H == "string" && (m[S][H] = U);
      }), m[S][E] = U;
    }), m;
  }
}
let mv = [], qo = {};
const Yo = {}, L1 = Object.keys(Yo);
function N1(c, m) {
  let {
    mixoutsTo: d
  } = m;
  return mv = c, qo = {}, Object.keys(Yo).forEach((p) => {
    L1.indexOf(p) === -1 && delete Yo[p];
  }), mv.forEach((p) => {
    const _ = p.mixout ? p.mixout() : {};
    if (Object.keys(_).forEach((S) => {
      typeof _[S] == "function" && (d[S] = _[S]), typeof _[S] == "object" && Object.keys(_[S]).forEach((E) => {
        d[S] || (d[S] = {}), d[S][E] = _[S][E];
      });
    }), p.hooks) {
      const S = p.hooks();
      Object.keys(S).forEach((E) => {
        qo[E] || (qo[E] = []), qo[E].push(S[E]);
      });
    }
    p.provides && p.provides(Yo);
  }), d;
}
function od(c, m) {
  for (var d = arguments.length, p = new Array(d > 2 ? d - 2 : 0), _ = 2; _ < d; _++)
    p[_ - 2] = arguments[_];
  return (qo[c] || []).forEach((E) => {
    m = E.apply(null, [m, ...p]);
  }), m;
}
function Ul(c) {
  for (var m = arguments.length, d = new Array(m > 1 ? m - 1 : 0), p = 1; p < m; p++)
    d[p - 1] = arguments[p];
  (qo[c] || []).forEach((S) => {
    S.apply(null, d);
  });
}
function Qa() {
  const c = arguments[0], m = Array.prototype.slice.call(arguments, 1);
  return Yo[c] ? Yo[c].apply(null, m) : void 0;
}
function rd(c) {
  c.prefix === "fa" && (c.prefix = "fas");
  let {
    iconName: m
  } = c;
  const d = c.prefix || Xa();
  if (m)
    return m = Dl(d, m) || m, fv(m_.definitions, d, m) || fv(zi.styles, d, m);
}
const m_ = new C1(), D1 = () => {
  ct.autoReplaceSvg = !1, ct.observeMutations = !1, Ul("noAuto");
}, R1 = {
  i2svg: function() {
    let c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    return Ii ? (Ul("beforeI2svg", c), Qa("pseudoElements2svg", c), Qa("i2svg", c)) : Promise.reject(new Error("Operation requires a DOM of some kind."));
  },
  watch: function() {
    let c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    const {
      autoReplaceSvgRoot: m
    } = c;
    ct.autoReplaceSvg === !1 && (ct.autoReplaceSvg = !0), ct.observeMutations = !0, p1(() => {
      U1({
        autoReplaceSvgRoot: m
      }), Ul("watch", c);
    });
  }
}, B1 = {
  icon: (c) => {
    if (c === null)
      return null;
    if (typeof c == "object" && c.prefix && c.iconName)
      return {
        prefix: c.prefix,
        iconName: Dl(c.prefix, c.iconName) || c.iconName
      };
    if (Array.isArray(c) && c.length === 2) {
      const m = c[1].indexOf("fa-") === 0 ? c[1].slice(3) : c[1], d = dc(c[0]);
      return {
        prefix: d,
        iconName: Dl(d, m) || m
      };
    }
    if (typeof c == "string" && (c.indexOf("".concat(ct.cssPrefix, "-")) > -1 || c.match(t1))) {
      const m = mc(c.split(" "), {
        skipLookups: !0
      });
      return {
        prefix: m.prefix || Xa(),
        iconName: Dl(m.prefix, m.iconName) || m.iconName
      };
    }
    if (typeof c == "string") {
      const m = Xa();
      return {
        prefix: m,
        iconName: Dl(m, c) || c
      };
    }
  }
}, On = {
  noAuto: D1,
  config: ct,
  dom: R1,
  parse: B1,
  library: m_,
  findIconDefinition: rd,
  toHtml: ys
}, U1 = function() {
  let c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const {
    autoReplaceSvgRoot: m = se
  } = c;
  (Object.keys(zi.styles).length > 0 || ct.autoFetchSvg) && Ii && ct.autoReplaceSvg && On.dom.i2svg({
    node: m
  });
};
function pc(c, m) {
  return Object.defineProperty(c, "abstract", {
    get: m
  }), Object.defineProperty(c, "html", {
    get: function() {
      return c.abstract.map((d) => ys(d));
    }
  }), Object.defineProperty(c, "node", {
    get: function() {
      if (!Ii) return;
      const d = se.createElement("div");
      return d.innerHTML = c.html, d.children;
    }
  }), c;
}
function Z1(c) {
  let {
    children: m,
    main: d,
    mask: p,
    attributes: _,
    styles: S,
    transform: E
  } = c;
  if (wd(E) && d.found && !p.found) {
    const {
      width: U,
      height: Z
    } = d, H = {
      x: U / Z / 2,
      y: 0.5
    };
    _.style = hc(I(I({}, S), {}, {
      "transform-origin": "".concat(H.x + E.x / 16, "em ").concat(H.y + E.y / 16, "em")
    }));
  }
  return [{
    tag: "svg",
    attributes: _,
    children: m
  }];
}
function H1(c) {
  let {
    prefix: m,
    iconName: d,
    children: p,
    attributes: _,
    symbol: S
  } = c;
  const E = S === !0 ? "".concat(m, "-").concat(ct.cssPrefix, "-").concat(d) : S;
  return [{
    tag: "svg",
    attributes: {
      style: "display: none;"
    },
    children: [{
      tag: "symbol",
      attributes: I(I({}, _), {}, {
        id: E
      }),
      children: p
    }]
  }];
}
function Ad(c) {
  const {
    icons: {
      main: m,
      mask: d
    },
    prefix: p,
    iconName: _,
    transform: S,
    symbol: E,
    title: U,
    maskId: Z,
    titleId: H,
    extra: P,
    watchable: w = !1
  } = c, {
    width: j,
    height: it
  } = d.found ? d : m, gt = Hy.includes(p), nt = [ct.replacementClass, _ ? "".concat(ct.cssPrefix, "-").concat(_) : ""].filter((Qt) => P.classes.indexOf(Qt) === -1).filter((Qt) => Qt !== "" || !!Qt).concat(P.classes).join(" ");
  let et = {
    children: [],
    attributes: I(I({}, P.attributes), {}, {
      "data-prefix": p,
      "data-icon": _,
      class: nt,
      role: P.attributes.role || "img",
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 ".concat(j, " ").concat(it)
    })
  };
  const dt = gt && !~P.classes.indexOf("fa-fw") ? {
    width: "".concat(j / it * 16 * 0.0625, "em")
  } : {};
  w && (et.attributes[Bl] = ""), U && (et.children.push({
    tag: "title",
    attributes: {
      id: et.attributes["aria-labelledby"] || "title-".concat(H || gs())
    },
    children: [U]
  }), delete et.attributes.title);
  const yt = I(I({}, et), {}, {
    prefix: p,
    iconName: _,
    main: m,
    mask: d,
    maskId: Z,
    transform: S,
    symbol: E,
    styles: I(I({}, dt), P.styles)
  }), {
    children: ft,
    attributes: Gt
  } = d.found && m.found ? Qa("generateAbstractMask", yt) || {
    children: [],
    attributes: {}
  } : Qa("generateAbstractIcon", yt) || {
    children: [],
    attributes: {}
  };
  return yt.children = ft, yt.attributes = Gt, E ? H1(yt) : Z1(yt);
}
function pv(c) {
  const {
    content: m,
    width: d,
    height: p,
    transform: _,
    title: S,
    extra: E,
    watchable: U = !1
  } = c, Z = I(I(I({}, E.attributes), S ? {
    title: S
  } : {}), {}, {
    class: E.classes.join(" ")
  });
  U && (Z[Bl] = "");
  const H = I({}, E.styles);
  wd(_) && (H.transform = h1({
    transform: _,
    startCentered: !0,
    width: d,
    height: p
  }), H["-webkit-transform"] = H.transform);
  const P = hc(H);
  P.length > 0 && (Z.style = P);
  const w = [];
  return w.push({
    tag: "span",
    attributes: Z,
    children: [m]
  }), S && w.push({
    tag: "span",
    attributes: {
      class: "sr-only"
    },
    children: [S]
  }), w;
}
function j1(c) {
  const {
    content: m,
    title: d,
    extra: p
  } = c, _ = I(I(I({}, p.attributes), d ? {
    title: d
  } : {}), {}, {
    class: p.classes.join(" ")
  }), S = hc(p.styles);
  S.length > 0 && (_.style = S);
  const E = [];
  return E.push({
    tag: "span",
    attributes: _,
    children: [m]
  }), d && E.push({
    tag: "span",
    attributes: {
      class: "sr-only"
    },
    children: [d]
  }), E;
}
const {
  styles: Vh
} = zi;
function sd(c) {
  const m = c[0], d = c[1], [p] = c.slice(4);
  let _ = null;
  return Array.isArray(p) ? _ = {
    tag: "g",
    attributes: {
      class: "".concat(ct.cssPrefix, "-").concat(qh.GROUP)
    },
    children: [{
      tag: "path",
      attributes: {
        class: "".concat(ct.cssPrefix, "-").concat(qh.SECONDARY),
        fill: "currentColor",
        d: p[0]
      }
    }, {
      tag: "path",
      attributes: {
        class: "".concat(ct.cssPrefix, "-").concat(qh.PRIMARY),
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
const k1 = {
  found: !1,
  width: 512,
  height: 512
};
function P1(c, m) {
  !Fv && !ct.showMissingIcons && c && console.error('Icon with name "'.concat(c, '" and prefix "').concat(m, '" is missing.'));
}
function ud(c, m) {
  let d = m;
  return m === "fa" && ct.styleDefault !== null && (m = Xa()), new Promise((p, _) => {
    if (d === "fa") {
      const S = h_(c) || {};
      c = S.iconName || c, m = S.prefix || m;
    }
    if (c && m && Vh[m] && Vh[m][c]) {
      const S = Vh[m][c];
      return p(sd(S));
    }
    P1(c, m), p(I(I({}, k1), {}, {
      icon: ct.showMissingIcons && c ? Qa("missingIconAbstract") || {} : {}
    }));
  });
}
const gv = () => {
}, cd = ct.measurePerformance && ec && ec.mark && ec.measure ? ec : {
  mark: gv,
  measure: gv
}, fs = 'FA "6.7.2"', q1 = (c) => (cd.mark("".concat(fs, " ").concat(c, " begins")), () => p_(c)), p_ = (c) => {
  cd.mark("".concat(fs, " ").concat(c, " ends")), cd.measure("".concat(fs, " ").concat(c), "".concat(fs, " ").concat(c, " begins"), "".concat(fs, " ").concat(c, " ends"));
};
var Od = {
  begin: q1,
  end: p_
};
const ic = () => {
};
function vv(c) {
  return typeof (c.getAttribute ? c.getAttribute(Bl) : null) == "string";
}
function Y1(c) {
  const m = c.getAttribute ? c.getAttribute(bd) : null, d = c.getAttribute ? c.getAttribute(xd) : null;
  return m && d;
}
function G1(c) {
  return c && c.classList && c.classList.contains && c.classList.contains(ct.replacementClass);
}
function V1() {
  return ct.autoReplaceSvg === !0 ? ac.replace : ac[ct.autoReplaceSvg] || ac.replace;
}
function X1(c) {
  return se.createElementNS("http://www.w3.org/2000/svg", c);
}
function Q1(c) {
  return se.createElement(c);
}
function g_(c) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    ceFn: d = c.tag === "svg" ? X1 : Q1
  } = m;
  if (typeof c == "string")
    return se.createTextNode(c);
  const p = d(c.tag);
  return Object.keys(c.attributes || []).forEach(function(S) {
    p.setAttribute(S, c.attributes[S]);
  }), (c.children || []).forEach(function(S) {
    p.appendChild(g_(S, {
      ceFn: d
    }));
  }), p;
}
function I1(c) {
  let m = " ".concat(c.outerHTML, " ");
  return m = "".concat(m, "Font Awesome fontawesome.com "), m;
}
const ac = {
  replace: function(c) {
    const m = c[0];
    if (m.parentNode)
      if (c[1].forEach((d) => {
        m.parentNode.insertBefore(g_(d), m);
      }), m.getAttribute(Bl) === null && ct.keepOriginalSource) {
        let d = se.createComment(I1(m));
        m.parentNode.replaceChild(d, m);
      } else
        m.remove();
  },
  nest: function(c) {
    const m = c[0], d = c[1];
    if (~Td(m).indexOf(ct.replacementClass))
      return ac.replace(c);
    const p = new RegExp("".concat(ct.cssPrefix, "-.*"));
    if (delete d[0].attributes.id, d[0].attributes.class) {
      const S = d[0].attributes.class.split(" ").reduce((E, U) => (U === ct.replacementClass || U.match(p) ? E.toSvg.push(U) : E.toNode.push(U), E), {
        toNode: [],
        toSvg: []
      });
      d[0].attributes.class = S.toSvg.join(" "), S.toNode.length === 0 ? m.removeAttribute("class") : m.setAttribute("class", S.toNode.join(" "));
    }
    const _ = d.map((S) => ys(S)).join(`
`);
    m.setAttribute(Bl, ""), m.innerHTML = _;
  }
};
function _v(c) {
  c();
}
function v_(c, m) {
  const d = typeof m == "function" ? m : ic;
  if (c.length === 0)
    d();
  else {
    let p = _v;
    ct.mutateApproach === Fy && (p = Va.requestAnimationFrame || _v), p(() => {
      const _ = V1(), S = Od.begin("mutate");
      c.map(_), S(), d();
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
let rc = null;
function yv(c) {
  if (!lv || !ct.observeMutations)
    return;
  const {
    treeCallback: m = ic,
    nodeCallback: d = ic,
    pseudoElementsCallback: p = ic,
    observeMutationsRoot: _ = se
  } = c;
  rc = new lv((S) => {
    if (Md) return;
    const E = Xa();
    Vo(S).forEach((U) => {
      if (U.type === "childList" && U.addedNodes.length > 0 && !vv(U.addedNodes[0]) && (ct.searchPseudoElements && p(U.target), m(U.target)), U.type === "attributes" && U.target.parentNode && ct.searchPseudoElements && p(U.target.parentNode), U.type === "attributes" && vv(U.target) && ~i1.indexOf(U.attributeName))
        if (U.attributeName === "class" && Y1(U.target)) {
          const {
            prefix: Z,
            iconName: H
          } = mc(Td(U.target));
          U.target.setAttribute(bd, Z || E), H && U.target.setAttribute(xd, H);
        } else G1(U.target) && d(U.target);
    });
  }), Ii && rc.observe(_, {
    childList: !0,
    attributes: !0,
    characterData: !0,
    subtree: !0
  });
}
function K1() {
  rc && rc.disconnect();
}
function J1(c) {
  const m = c.getAttribute("style");
  let d = [];
  return m && (d = m.split(";").reduce((p, _) => {
    const S = _.split(":"), E = S[0], U = S.slice(1);
    return E && U.length > 0 && (p[E] = U.join(":").trim()), p;
  }, {})), d;
}
function F1(c) {
  const m = c.getAttribute("data-prefix"), d = c.getAttribute("data-icon"), p = c.innerText !== void 0 ? c.innerText.trim() : "";
  let _ = mc(Td(c));
  return _.prefix || (_.prefix = Xa()), m && d && (_.prefix = m, _.iconName = d), _.iconName && _.prefix || (_.prefix && p.length > 0 && (_.iconName = S1(_.prefix, c.innerText) || Ed(_.prefix, ad(c.innerText))), !_.iconName && ct.autoFetchSvg && c.firstChild && c.firstChild.nodeType === Node.TEXT_NODE && (_.iconName = c.firstChild.data)), _;
}
function W1(c) {
  const m = Vo(c.attributes).reduce((_, S) => (_.name !== "class" && _.name !== "style" && (_[S.name] = S.value), _), {}), d = c.getAttribute("title"), p = c.getAttribute("data-fa-title-id");
  return ct.autoA11y && (d ? m["aria-labelledby"] = "".concat(ct.replacementClass, "-title-").concat(p || gs()) : (m["aria-hidden"] = "true", m.focusable = "false")), m;
}
function $1() {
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
function bv(c) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
    styleParser: !0
  };
  const {
    iconName: d,
    prefix: p,
    rest: _
  } = F1(c), S = W1(c), E = od("parseNodeAttributes", {}, c);
  let U = m.styleParser ? J1(c) : [];
  return I({
    iconName: d,
    title: c.getAttribute("title"),
    titleId: c.getAttribute("data-fa-title-id"),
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
      styles: U,
      attributes: S
    }
  }, E);
}
const {
  styles: tb
} = zi;
function y_(c) {
  const m = ct.autoReplaceSvg === "nest" ? bv(c, {
    styleParser: !1
  }) : bv(c);
  return ~m.extra.classes.indexOf($v) ? Qa("generateLayersText", c, m) : Qa("generateSvgReplacementMutation", c, m);
}
function eb() {
  return [...By, ...Wh];
}
function xv(c) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
  if (!Ii) return Promise.resolve();
  const d = se.documentElement.classList, p = (P) => d.add("".concat(sv, "-").concat(P)), _ = (P) => d.remove("".concat(sv, "-").concat(P)), S = ct.autoFetchSvg ? eb() : Xv.concat(Object.keys(tb));
  S.includes("fa") || S.push("fa");
  const E = [".".concat($v, ":not([").concat(Bl, "])")].concat(S.map((P) => ".".concat(P, ":not([").concat(Bl, "])"))).join(", ");
  if (E.length === 0)
    return Promise.resolve();
  let U = [];
  try {
    U = Vo(c.querySelectorAll(E));
  } catch {
  }
  if (U.length > 0)
    p("pending"), _("complete");
  else
    return Promise.resolve();
  const Z = Od.begin("onTree"), H = U.reduce((P, w) => {
    try {
      const j = y_(w);
      j && P.push(j);
    } catch (j) {
      Fv || j.name === "MissingIcon" && console.error(j);
    }
    return P;
  }, []);
  return new Promise((P, w) => {
    Promise.all(H).then((j) => {
      v_(j, () => {
        p("active"), p("complete"), _("pending"), typeof m == "function" && m(), Z(), P();
      });
    }).catch((j) => {
      Z(), w(j);
    });
  });
}
function nb(c) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
  y_(c).then((d) => {
    d && v_([d], m);
  });
}
function ib(c) {
  return function(m) {
    let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const p = (m || {}).icon ? m : rd(m || {});
    let {
      mask: _
    } = d;
    return _ && (_ = (_ || {}).icon ? _ : rd(_ || {})), c(p, I(I({}, d), {}, {
      mask: _
    }));
  };
}
const ab = function(c) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    transform: d = wi,
    symbol: p = !1,
    mask: _ = null,
    maskId: S = null,
    title: E = null,
    titleId: U = null,
    classes: Z = [],
    attributes: H = {},
    styles: P = {}
  } = m;
  if (!c) return;
  const {
    prefix: w,
    iconName: j,
    icon: it
  } = c;
  return pc(I({
    type: "icon"
  }, c), () => (Ul("beforeDOMElementCreation", {
    iconDefinition: c,
    params: m
  }), ct.autoA11y && (E ? H["aria-labelledby"] = "".concat(ct.replacementClass, "-title-").concat(U || gs()) : (H["aria-hidden"] = "true", H.focusable = "false")), Ad({
    icons: {
      main: sd(it),
      mask: _ ? sd(_.icon) : {
        found: !1,
        width: null,
        height: null,
        icon: {}
      }
    },
    prefix: w,
    iconName: j,
    transform: I(I({}, wi), d),
    symbol: p,
    title: E,
    maskId: S,
    titleId: U,
    extra: {
      attributes: H,
      styles: P,
      classes: Z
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
      mutationObserverCallbacks(c) {
        return c.treeCallback = xv, c.nodeCallback = nb, c;
      }
    };
  },
  provides(c) {
    c.i2svg = function(m) {
      const {
        node: d = se,
        callback: p = () => {
        }
      } = m;
      return xv(d, p);
    }, c.generateSvgReplacementMutation = function(m, d) {
      const {
        iconName: p,
        title: _,
        titleId: S,
        prefix: E,
        transform: U,
        symbol: Z,
        mask: H,
        maskId: P,
        extra: w
      } = d;
      return new Promise((j, it) => {
        Promise.all([ud(p, E), H.iconName ? ud(H.iconName, H.prefix) : Promise.resolve({
          found: !1,
          width: 512,
          height: 512,
          icon: {}
        })]).then((gt) => {
          let [nt, et] = gt;
          j([m, Ad({
            icons: {
              main: nt,
              mask: et
            },
            prefix: E,
            iconName: p,
            transform: U,
            symbol: Z,
            maskId: P,
            title: _,
            titleId: S,
            extra: w,
            watchable: !0
          })]);
        }).catch(it);
      });
    }, c.generateAbstractIcon = function(m) {
      let {
        children: d,
        attributes: p,
        main: _,
        transform: S,
        styles: E
      } = m;
      const U = hc(E);
      U.length > 0 && (p.style = U);
      let Z;
      return wd(S) && (Z = Qa("generateAbstractTransformGrouping", {
        main: _,
        transform: S,
        containerWidth: _.width,
        iconWidth: _.width
      })), d.push(Z || _.icon), {
        children: d,
        attributes: p
      };
    };
  }
}, ob = {
  mixout() {
    return {
      layer(c) {
        let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          classes: d = []
        } = m;
        return pc({
          type: "layer"
        }, () => {
          Ul("beforeDOMElementCreation", {
            assembler: c,
            params: m
          });
          let p = [];
          return c((_) => {
            Array.isArray(_) ? _.map((S) => {
              p = p.concat(S.abstract);
            }) : p = p.concat(_.abstract);
          }), [{
            tag: "span",
            attributes: {
              class: ["".concat(ct.cssPrefix, "-layers"), ...d].join(" ")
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
      counter(c) {
        let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          title: d = null,
          classes: p = [],
          attributes: _ = {},
          styles: S = {}
        } = m;
        return pc({
          type: "counter",
          content: c
        }, () => (Ul("beforeDOMElementCreation", {
          content: c,
          params: m
        }), j1({
          content: c.toString(),
          title: d,
          extra: {
            attributes: _,
            styles: S,
            classes: ["".concat(ct.cssPrefix, "-layers-counter"), ...p]
          }
        })));
      }
    };
  }
}, sb = {
  mixout() {
    return {
      text(c) {
        let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          transform: d = wi,
          title: p = null,
          classes: _ = [],
          attributes: S = {},
          styles: E = {}
        } = m;
        return pc({
          type: "text",
          content: c
        }, () => (Ul("beforeDOMElementCreation", {
          content: c,
          params: m
        }), pv({
          content: c,
          transform: I(I({}, wi), d),
          title: p,
          extra: {
            attributes: S,
            styles: E,
            classes: ["".concat(ct.cssPrefix, "-layers-text"), ..._]
          }
        })));
      }
    };
  },
  provides(c) {
    c.generateLayersText = function(m, d) {
      const {
        title: p,
        transform: _,
        extra: S
      } = d;
      let E = null, U = null;
      if (Gv) {
        const Z = parseInt(getComputedStyle(m).fontSize, 10), H = m.getBoundingClientRect();
        E = H.width / Z, U = H.height / Z;
      }
      return ct.autoA11y && !p && (S.attributes["aria-hidden"] = "true"), Promise.resolve([m, pv({
        content: m.innerHTML,
        width: E,
        height: U,
        transform: _,
        title: p,
        extra: S,
        watchable: !0
      })]);
    };
  }
};
const ub = new RegExp('"', "ug"), Sv = [1105920, 1112319], Tv = I(I(I(I({}, {
  FontAwesome: {
    normal: "fas",
    400: "fas"
  }
}), Ny), Ky), qy), hd = Object.keys(Tv).reduce((c, m) => (c[m.toLowerCase()] = Tv[m], c), {}), cb = Object.keys(hd).reduce((c, m) => {
  const d = hd[m];
  return c[m] = d[900] || [...Object.entries(d)][0][1], c;
}, {});
function fb(c) {
  const m = c.replace(ub, ""), d = v1(m, 0), p = d >= Sv[0] && d <= Sv[1], _ = m.length === 2 ? m[0] === m[1] : !1;
  return {
    value: ad(_ ? m[0] : m),
    isSecondary: p || _
  };
}
function hb(c, m) {
  const d = c.replace(/^['"]|['"]$/g, "").toLowerCase(), p = parseInt(m), _ = isNaN(p) ? "normal" : p;
  return (hd[d] || {})[_] || cb[d];
}
function wv(c, m) {
  const d = "".concat(Jy).concat(m.replace(":", "-"));
  return new Promise((p, _) => {
    if (c.getAttribute(d) !== null)
      return p();
    const E = Vo(c.children).filter((j) => j.getAttribute(td) === m)[0], U = Va.getComputedStyle(c, m), Z = U.getPropertyValue("font-family"), H = Z.match(e1), P = U.getPropertyValue("font-weight"), w = U.getPropertyValue("content");
    if (E && !H)
      return c.removeChild(E), p();
    if (H && w !== "none" && w !== "") {
      const j = U.getPropertyValue("content");
      let it = hb(Z, P);
      const {
        value: gt,
        isSecondary: nt
      } = fb(j), et = H[0].startsWith("FontAwesome");
      let dt = Ed(it, gt), yt = dt;
      if (et) {
        const ft = T1(gt);
        ft.iconName && ft.prefix && (dt = ft.iconName, it = ft.prefix);
      }
      if (dt && !nt && (!E || E.getAttribute(bd) !== it || E.getAttribute(xd) !== yt)) {
        c.setAttribute(d, yt), E && c.removeChild(E);
        const ft = $1(), {
          extra: Gt
        } = ft;
        Gt.attributes[td] = m, ud(dt, it).then((Qt) => {
          const J = Ad(I(I({}, ft), {}, {
            icons: {
              main: Qt,
              mask: d_()
            },
            prefix: it,
            iconName: yt,
            extra: Gt,
            watchable: !0
          })), W = se.createElementNS("http://www.w3.org/2000/svg", "svg");
          m === "::before" ? c.insertBefore(W, c.firstChild) : c.appendChild(W), W.outerHTML = J.map((mt) => ys(mt)).join(`
`), c.removeAttribute(d), p();
        }).catch(_);
      } else
        p();
    } else
      p();
  });
}
function db(c) {
  return Promise.all([wv(c, "::before"), wv(c, "::after")]);
}
function mb(c) {
  return c.parentNode !== document.head && !~Wy.indexOf(c.tagName.toUpperCase()) && !c.getAttribute(td) && (!c.parentNode || c.parentNode.tagName !== "svg");
}
function zv(c) {
  if (Ii)
    return new Promise((m, d) => {
      const p = Vo(c.querySelectorAll("*")).filter(mb).map(db), _ = Od.begin("searchPseudoElements");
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
      mutationObserverCallbacks(c) {
        return c.pseudoElementsCallback = zv, c;
      }
    };
  },
  provides(c) {
    c.pseudoElements2svg = function(m) {
      const {
        node: d = se
      } = m;
      ct.searchPseudoElements && zv(d);
    };
  }
};
let Ev = !1;
var gb = {
  mixout() {
    return {
      dom: {
        unwatch() {
          __(), Ev = !0;
        }
      }
    };
  },
  hooks() {
    return {
      bootstrap() {
        yv(od("mutationObserverCallbacks", {}));
      },
      noAuto() {
        K1();
      },
      watch(c) {
        const {
          observeMutationsRoot: m
        } = c;
        Ev ? fd() : yv(od("mutationObserverCallbacks", {
          observeMutationsRoot: m
        }));
      }
    };
  }
};
const Av = (c) => {
  let m = {
    size: 16,
    x: 0,
    y: 0,
    flipX: !1,
    flipY: !1,
    rotate: 0
  };
  return c.toLowerCase().split(" ").reduce((d, p) => {
    const _ = p.toLowerCase().split("-"), S = _[0];
    let E = _.slice(1).join("-");
    if (S && E === "h")
      return d.flipX = !0, d;
    if (S && E === "v")
      return d.flipY = !0, d;
    if (E = parseFloat(E), isNaN(E))
      return d;
    switch (S) {
      case "grow":
        d.size = d.size + E;
        break;
      case "shrink":
        d.size = d.size - E;
        break;
      case "left":
        d.x = d.x - E;
        break;
      case "right":
        d.x = d.x + E;
        break;
      case "up":
        d.y = d.y - E;
        break;
      case "down":
        d.y = d.y + E;
        break;
      case "rotate":
        d.rotate = d.rotate + E;
        break;
    }
    return d;
  }, m);
};
var vb = {
  mixout() {
    return {
      parse: {
        transform: (c) => Av(c)
      }
    };
  },
  hooks() {
    return {
      parseNodeAttributes(c, m) {
        const d = m.getAttribute("data-fa-transform");
        return d && (c.transform = Av(d)), c;
      }
    };
  },
  provides(c) {
    c.generateAbstractTransformGrouping = function(m) {
      let {
        main: d,
        transform: p,
        containerWidth: _,
        iconWidth: S
      } = m;
      const E = {
        transform: "translate(".concat(_ / 2, " 256)")
      }, U = "translate(".concat(p.x * 32, ", ").concat(p.y * 32, ") "), Z = "scale(".concat(p.size / 16 * (p.flipX ? -1 : 1), ", ").concat(p.size / 16 * (p.flipY ? -1 : 1), ") "), H = "rotate(".concat(p.rotate, " 0 0)"), P = {
        transform: "".concat(U, " ").concat(Z, " ").concat(H)
      }, w = {
        transform: "translate(".concat(S / 2 * -1, " -256)")
      }, j = {
        outer: E,
        inner: P,
        path: w
      };
      return {
        tag: "g",
        attributes: I({}, j.outer),
        children: [{
          tag: "g",
          attributes: I({}, j.inner),
          children: [{
            tag: d.icon.tag,
            children: d.icon.children,
            attributes: I(I({}, d.icon.attributes), j.path)
          }]
        }]
      };
    };
  }
};
const Xh = {
  x: 0,
  y: 0,
  width: "100%",
  height: "100%"
};
function Ov(c) {
  let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  return c.attributes && (c.attributes.fill || m) && (c.attributes.fill = "black"), c;
}
function _b(c) {
  return c.tag === "g" ? c.children : [c];
}
var yb = {
  hooks() {
    return {
      parseNodeAttributes(c, m) {
        const d = m.getAttribute("data-fa-mask"), p = d ? mc(d.split(" ").map((_) => _.trim())) : d_();
        return p.prefix || (p.prefix = Xa()), c.mask = p, c.maskId = m.getAttribute("data-fa-mask-id"), c;
      }
    };
  },
  provides(c) {
    c.generateAbstractMask = function(m) {
      let {
        children: d,
        attributes: p,
        main: _,
        mask: S,
        maskId: E,
        transform: U
      } = m;
      const {
        width: Z,
        icon: H
      } = _, {
        width: P,
        icon: w
      } = S, j = f1({
        transform: U,
        containerWidth: P,
        iconWidth: Z
      }), it = {
        tag: "rect",
        attributes: I(I({}, Xh), {}, {
          fill: "white"
        })
      }, gt = H.children ? {
        children: H.children.map(Ov)
      } : {}, nt = {
        tag: "g",
        attributes: I({}, j.inner),
        children: [Ov(I({
          tag: H.tag,
          attributes: I(I({}, H.attributes), j.path)
        }, gt))]
      }, et = {
        tag: "g",
        attributes: I({}, j.outer),
        children: [nt]
      }, dt = "mask-".concat(E || gs()), yt = "clip-".concat(E || gs()), ft = {
        tag: "mask",
        attributes: I(I({}, Xh), {}, {
          id: dt,
          maskUnits: "userSpaceOnUse",
          maskContentUnits: "userSpaceOnUse"
        }),
        children: [it, et]
      }, Gt = {
        tag: "defs",
        children: [{
          tag: "clipPath",
          attributes: {
            id: yt
          },
          children: _b(w)
        }, ft]
      };
      return d.push(Gt, {
        tag: "rect",
        attributes: I({
          fill: "currentColor",
          "clip-path": "url(#".concat(yt, ")"),
          mask: "url(#".concat(dt, ")")
        }, Xh)
      }), {
        children: d,
        attributes: p
      };
    };
  }
}, bb = {
  provides(c) {
    let m = !1;
    Va.matchMedia && (m = Va.matchMedia("(prefers-reduced-motion: reduce)").matches), c.missingIconAbstract = function() {
      const d = [], p = {
        fill: "currentColor"
      }, _ = {
        attributeType: "XML",
        repeatCount: "indefinite",
        dur: "2s"
      };
      d.push({
        tag: "path",
        attributes: I(I({}, p), {}, {
          d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
        })
      });
      const S = I(I({}, _), {}, {
        attributeName: "opacity"
      }), E = {
        tag: "circle",
        attributes: I(I({}, p), {}, {
          cx: "256",
          cy: "364",
          r: "28"
        }),
        children: []
      };
      return m || E.children.push({
        tag: "animate",
        attributes: I(I({}, _), {}, {
          attributeName: "r",
          values: "28;14;28;28;14;28;"
        })
      }, {
        tag: "animate",
        attributes: I(I({}, S), {}, {
          values: "1;0;1;1;0;1;"
        })
      }), d.push(E), d.push({
        tag: "path",
        attributes: I(I({}, p), {}, {
          opacity: "1",
          d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
        }),
        children: m ? [] : [{
          tag: "animate",
          attributes: I(I({}, S), {}, {
            values: "1;0;0;0;0;1;"
          })
        }]
      }), m || d.push({
        tag: "path",
        attributes: I(I({}, p), {}, {
          opacity: "0",
          d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
        }),
        children: [{
          tag: "animate",
          attributes: I(I({}, S), {}, {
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
      parseNodeAttributes(c, m) {
        const d = m.getAttribute("data-fa-symbol"), p = d === null ? !1 : d === "" ? !0 : d;
        return c.symbol = p, c;
      }
    };
  }
}, Sb = [m1, lb, ob, rb, sb, pb, gb, vb, yb, bb, xb];
N1(Sb, {
  mixoutsTo: On
});
On.noAuto;
const Tb = On.config;
On.library;
const wb = On.dom, dd = On.parse;
On.findIconDefinition;
On.toHtml;
const zb = On.icon;
On.layer;
On.text;
On.counter;
var Rt = _d();
const b_ = /* @__PURE__ */ vd(Rt);
var Qh = { exports: {} }, Ih, Mv;
function Eb() {
  if (Mv) return Ih;
  Mv = 1;
  var c = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Ih = c, Ih;
}
var Kh, Cv;
function Ab() {
  if (Cv) return Kh;
  Cv = 1;
  var c = /* @__PURE__ */ Eb();
  function m() {
  }
  function d() {
  }
  return d.resetWarningCache = m, Kh = function() {
    function p(E, U, Z, H, P, w) {
      if (w !== c) {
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
      checkPropTypes: d,
      resetWarningCache: m
    };
    return S.PropTypes = S, S;
  }, Kh;
}
var Lv;
function Ob() {
  return Lv || (Lv = 1, Qh.exports = /* @__PURE__ */ Ab()()), Qh.exports;
}
var Mb = /* @__PURE__ */ Ob();
const Ct = /* @__PURE__ */ vd(Mb);
function md(c, m) {
  (m == null || m > c.length) && (m = c.length);
  for (var d = 0, p = Array(m); d < m; d++) p[d] = c[d];
  return p;
}
function Cb(c) {
  if (Array.isArray(c)) return c;
}
function Lb(c) {
  if (Array.isArray(c)) return md(c);
}
function Ga(c, m, d) {
  return (m = jb(m)) in c ? Object.defineProperty(c, m, {
    value: d,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : c[m] = d, c;
}
function Nb(c) {
  if (typeof Symbol < "u" && c[Symbol.iterator] != null || c["@@iterator"] != null) return Array.from(c);
}
function Db(c, m) {
  var d = c == null ? null : typeof Symbol < "u" && c[Symbol.iterator] || c["@@iterator"];
  if (d != null) {
    var p, _, S, E, U = [], Z = !0, H = !1;
    try {
      if (S = (d = d.call(c)).next, m !== 0) for (; !(Z = (p = S.call(d)).done) && (U.push(p.value), U.length !== m); Z = !0) ;
    } catch (P) {
      H = !0, _ = P;
    } finally {
      try {
        if (!Z && d.return != null && (E = d.return(), Object(E) !== E)) return;
      } finally {
        if (H) throw _;
      }
    }
    return U;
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
function Nv(c, m) {
  var d = Object.keys(c);
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(c);
    m && (p = p.filter(function(_) {
      return Object.getOwnPropertyDescriptor(c, _).enumerable;
    })), d.push.apply(d, p);
  }
  return d;
}
function Ti(c) {
  for (var m = 1; m < arguments.length; m++) {
    var d = arguments[m] != null ? arguments[m] : {};
    m % 2 ? Nv(Object(d), !0).forEach(function(p) {
      Ga(c, p, d[p]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(c, Object.getOwnPropertyDescriptors(d)) : Nv(Object(d)).forEach(function(p) {
      Object.defineProperty(c, p, Object.getOwnPropertyDescriptor(d, p));
    });
  }
  return c;
}
function Ub(c, m) {
  if (c == null) return {};
  var d, p, _ = Zb(c, m);
  if (Object.getOwnPropertySymbols) {
    var S = Object.getOwnPropertySymbols(c);
    for (p = 0; p < S.length; p++) d = S[p], m.indexOf(d) === -1 && {}.propertyIsEnumerable.call(c, d) && (_[d] = c[d]);
  }
  return _;
}
function Zb(c, m) {
  if (c == null) return {};
  var d = {};
  for (var p in c) if ({}.hasOwnProperty.call(c, p)) {
    if (m.indexOf(p) !== -1) continue;
    d[p] = c[p];
  }
  return d;
}
function Dv(c, m) {
  return Cb(c) || Db(c, m) || x_(c, m) || Rb();
}
function pd(c) {
  return Lb(c) || Nb(c) || x_(c) || Bb();
}
function Hb(c, m) {
  if (typeof c != "object" || !c) return c;
  var d = c[Symbol.toPrimitive];
  if (d !== void 0) {
    var p = d.call(c, m);
    if (typeof p != "object") return p;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (m === "string" ? String : Number)(c);
}
function jb(c) {
  var m = Hb(c, "string");
  return typeof m == "symbol" ? m : m + "";
}
function sc(c) {
  "@babel/helpers - typeof";
  return sc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(m) {
    return typeof m;
  } : function(m) {
    return m && typeof Symbol == "function" && m.constructor === Symbol && m !== Symbol.prototype ? "symbol" : typeof m;
  }, sc(c);
}
function x_(c, m) {
  if (c) {
    if (typeof c == "string") return md(c, m);
    var d = {}.toString.call(c).slice(8, -1);
    return d === "Object" && c.constructor && (d = c.constructor.name), d === "Map" || d === "Set" ? Array.from(c) : d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d) ? md(c, m) : void 0;
  }
}
var kb = "7.0.0", gd;
try {
  var Pb = require("@fortawesome/fontawesome-svg-core/package.json");
  gd = Pb.version;
} catch {
  gd = typeof process < "u" && process.env.FA_VERSION || "7.0.0";
}
function qb(c) {
  var m = c.beat, d = c.fade, p = c.beatFade, _ = c.bounce, S = c.shake, E = c.flash, U = c.spin, Z = c.spinPulse, H = c.spinReverse, P = c.pulse, w = c.fixedWidth, j = c.inverse, it = c.border, gt = c.listItem, nt = c.flip, et = c.size, dt = c.rotation, yt = c.pull, ft = c.swapOpacity, Gt = c.rotateBy, Qt = c.widthAuto, J = Yb(gd, kb), W = Ga(Ga(Ga(Ga(Ga(Ga({
    "fa-beat": m,
    "fa-fade": d,
    "fa-beat-fade": p,
    "fa-bounce": _,
    "fa-shake": S,
    "fa-flash": E,
    "fa-spin": U,
    "fa-spin-reverse": H,
    "fa-spin-pulse": Z,
    "fa-pulse": P,
    "fa-fw": w,
    "fa-inverse": j,
    "fa-border": it,
    "fa-li": gt,
    "fa-flip": nt === !0,
    "fa-flip-horizontal": nt === "horizontal" || nt === "both",
    "fa-flip-vertical": nt === "vertical" || nt === "both"
  }, "fa-".concat(et), typeof et < "u" && et !== null), "fa-rotate-".concat(dt), typeof dt < "u" && dt !== null && dt !== 0), "fa-pull-".concat(yt), typeof yt < "u" && yt !== null), "fa-swap-opacity", ft), "fa-rotate-by", J && Gt), "fa-width-auto", J && Qt);
  return Object.keys(W).map(function(mt) {
    return W[mt] ? mt : null;
  }).filter(function(mt) {
    return mt;
  });
}
function Yb(c, m) {
  for (var d = c.split("-"), p = Dv(d, 2), _ = p[0], S = p[1], E = m.split("-"), U = Dv(E, 2), Z = U[0], H = U[1], P = _.split("."), w = Z.split("."), j = 0; j < Math.max(P.length, w.length); j++) {
    var it = P[j] || "0", gt = w[j] || "0", nt = parseInt(it, 10), et = parseInt(gt, 10);
    if (nt !== et)
      return nt > et;
  }
  for (var dt = 0; dt < Math.max(P.length, w.length); dt++) {
    var yt = P[dt] || "0", ft = w[dt] || "0";
    if (yt !== ft && yt.length !== ft.length)
      return yt.length < ft.length;
  }
  return !(S && !H);
}
function Gb(c) {
  return c = c - 0, c === c;
}
function S_(c) {
  return Gb(c) ? c : (c = c.replace(/[\-_\s]+(.)?/g, function(m, d) {
    return d ? d.toUpperCase() : "";
  }), c.substr(0, 1).toLowerCase() + c.substr(1));
}
var Vb = ["style"];
function Xb(c) {
  return c.charAt(0).toUpperCase() + c.slice(1);
}
function Qb(c) {
  return c.split(";").map(function(m) {
    return m.trim();
  }).filter(function(m) {
    return m;
  }).reduce(function(m, d) {
    var p = d.indexOf(":"), _ = S_(d.slice(0, p)), S = d.slice(p + 1).trim();
    return _.startsWith("webkit") ? m[Xb(_)] = S : m[_] = S, m;
  }, {});
}
function T_(c, m) {
  var d = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  if (typeof m == "string")
    return m;
  var p = (m.children || []).map(function(Z) {
    return T_(c, Z);
  }), _ = Object.keys(m.attributes || {}).reduce(function(Z, H) {
    var P = m.attributes[H];
    switch (H) {
      case "class":
        Z.attrs.className = P, delete m.attributes.class;
        break;
      case "style":
        Z.attrs.style = Qb(P);
        break;
      default:
        H.indexOf("aria-") === 0 || H.indexOf("data-") === 0 ? Z.attrs[H.toLowerCase()] = P : Z.attrs[S_(H)] = P;
    }
    return Z;
  }, {
    attrs: {}
  }), S = d.style, E = S === void 0 ? {} : S, U = Ub(d, Vb);
  return _.attrs.style = Ti(Ti({}, _.attrs.style), E), c.apply(void 0, [m.tag, Ti(Ti({}, _.attrs), U)].concat(pd(p)));
}
var w_ = !1;
try {
  w_ = !0;
} catch {
}
function Ib() {
  if (!w_ && console && typeof console.error == "function") {
    var c;
    (c = console).error.apply(c, arguments);
  }
}
function Rv(c) {
  if (c && sc(c) === "object" && c.prefix && c.iconName && c.icon)
    return c;
  if (dd.icon)
    return dd.icon(c);
  if (c === null)
    return null;
  if (c && sc(c) === "object" && c.prefix && c.iconName)
    return c;
  if (Array.isArray(c) && c.length === 2)
    return {
      prefix: c[0],
      iconName: c[1]
    };
  if (typeof c == "string")
    return {
      prefix: "fas",
      iconName: c
    };
}
function Jh(c, m) {
  return Array.isArray(m) && m.length > 0 || !Array.isArray(m) && m ? Ga({}, c, m) : {};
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
}, ii = /* @__PURE__ */ b_.forwardRef(function(c, m) {
  var d = Ti(Ti({}, Bv), c), p = d.icon, _ = d.mask, S = d.symbol, E = d.className, U = d.title, Z = d.titleId, H = d.maskId, P = Rv(p), w = Jh("classes", [].concat(pd(qb(d)), pd((E || "").split(" ")))), j = Jh("transform", typeof d.transform == "string" ? dd.transform(d.transform) : d.transform), it = Jh("mask", Rv(_)), gt = zb(P, Ti(Ti(Ti(Ti({}, w), j), it), {}, {
    symbol: S,
    title: U,
    titleId: Z,
    maskId: H
  }));
  if (!gt)
    return Ib("Could not find icon", P), null;
  var nt = gt.abstract, et = {
    ref: m
  };
  return Object.keys(d).forEach(function(dt) {
    Bv.hasOwnProperty(dt) || (et[dt] = d[dt]);
  }), Kb(nt[0], et);
});
ii.displayName = "FontAwesomeIcon";
ii.propTypes = {
  beat: Ct.bool,
  border: Ct.bool,
  beatFade: Ct.bool,
  bounce: Ct.bool,
  className: Ct.string,
  fade: Ct.bool,
  flash: Ct.bool,
  mask: Ct.oneOfType([Ct.object, Ct.array, Ct.string]),
  maskId: Ct.string,
  // the fixedWidth property has been deprecated as of version 7
  fixedWidth: Ct.bool,
  inverse: Ct.bool,
  flip: Ct.oneOf([!0, !1, "horizontal", "vertical", "both"]),
  icon: Ct.oneOfType([Ct.object, Ct.array, Ct.string]),
  listItem: Ct.bool,
  pull: Ct.oneOf(["right", "left"]),
  pulse: Ct.bool,
  rotation: Ct.oneOf([0, 90, 180, 270]),
  rotateBy: Ct.bool,
  shake: Ct.bool,
  size: Ct.oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
  spin: Ct.bool,
  spinPulse: Ct.bool,
  spinReverse: Ct.bool,
  symbol: Ct.oneOfType([Ct.bool, Ct.string]),
  title: Ct.string,
  titleId: Ct.string,
  transform: Ct.oneOfType([Ct.string, Ct.object]),
  swapOpacity: Ct.bool,
  widthAuto: Ct.bool
};
var Kb = T_.bind(null, b_.createElement);
/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */
const Jb = {
  prefix: "fas",
  iconName: "bars",
  icon: [448, 512, ["navicon"], "f0c9", "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"]
}, Fb = {
  prefix: "fas",
  iconName: "users",
  icon: [640, 512, [], "f0c0", "M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192l42.7 0c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0L21.3 320C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7l42.7 0C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3l-213.3 0zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352l117.3 0C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7l-330.7 0c-14.7 0-26.7-11.9-26.7-26.7z"]
}, Wb = {
  prefix: "fas",
  iconName: "person-walking",
  icon: [320, 512, [128694, "walking"], "f554", "M160 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM126.5 199.3c-1 .4-1.9 .8-2.9 1.2l-8 3.5c-16.4 7.3-29 21.2-34.7 38.2l-2.6 7.8c-5.6 16.8-23.7 25.8-40.5 20.2s-25.8-23.7-20.2-40.5l2.6-7.8c11.4-34.1 36.6-61.9 69.4-76.5l8-3.5c20.8-9.2 43.3-14 66.1-14c44.6 0 84.8 26.8 101.9 67.9L281 232.7l21.4 10.7c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3L247 287.3c-10.3-5.2-18.4-13.8-22.8-24.5l-9.6-23-19.3 65.5 49.5 54c5.4 5.9 9.2 13 11.2 20.8l23 92.1c4.3 17.1-6.1 34.5-23.3 38.8s-34.5-6.1-38.8-23.3l-22-88.1-70.7-77.1c-14.8-16.1-20.3-38.6-14.7-59.7l16.9-63.5zM68.7 398l25-62.4c2.1 3 4.5 5.8 7 8.6l40.7 44.4-14.5 36.2c-2.4 6-6 11.5-10.6 16.1L54.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L68.7 398z"]
}, $b = {
  prefix: "fas",
  iconName: "map-location-dot",
  icon: [576, 512, ["map-marked-alt"], "f5a0", "M408 120c0 54.6-73.1 151.9-105.2 192c-7.7 9.6-22 9.6-29.6 0C241.1 271.9 168 174.6 168 120C168 53.7 221.7 0 288 0s120 53.7 120 120zm8 80.4c3.5-6.9 6.7-13.8 9.6-20.6c.5-1.2 1-2.5 1.5-3.7l116-46.4C558.9 123.4 576 135 576 152l0 270.8c0 9.8-6 18.6-15.1 22.3L416 503l0-302.6zM137.6 138.3c2.4 14.1 7.2 28.3 12.8 41.5c2.9 6.8 6.1 13.7 9.6 20.6l0 251.4L32.9 502.7C17.1 509 0 497.4 0 480.4L0 209.6c0-9.8 6-18.6 15.1-22.3l122.6-49zM327.8 332c13.9-17.4 35.7-45.7 56.2-77l0 249.3L192 449.4 192 255c20.5 31.3 42.3 59.6 56.2 77c20.5 25.6 59.1 25.6 79.6 0zM288 152a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"]
}, t2 = {
  prefix: "fas",
  iconName: "pause",
  icon: [320, 512, [9208], "f04c", "M48 64C21.5 64 0 85.5 0 112L0 400c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48L48 64zm192 0c-26.5 0-48 21.5-48 48l0 288c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48l-32 0z"]
}, e2 = {
  prefix: "fas",
  iconName: "backward-step",
  icon: [320, 512, ["step-backward"], "f048", "M267.5 440.6c9.5 7.9 22.8 9.7 34.1 4.4s18.4-16.6 18.4-29l0-320c0-12.4-7.2-23.7-18.4-29s-24.5-3.6-34.1 4.4l-192 160L64 241 64 96c0-17.7-14.3-32-32-32S0 78.3 0 96L0 416c0 17.7 14.3 32 32 32s32-14.3 32-32l0-145 11.5 9.6 192 160z"]
}, n2 = {
  prefix: "fas",
  iconName: "car",
  icon: [512, 512, [128664, "automobile"], "f1b9", "M135.2 117.4L109.1 192l293.8 0-26.1-74.6C372.3 104.6 360.2 96 346.6 96L165.4 96c-13.6 0-25.7 8.6-30.2 21.4zM39.6 196.8L74.8 96.3C88.3 57.8 124.6 32 165.4 32l181.2 0c40.8 0 77.1 25.8 90.6 64.3l35.2 100.5c23.2 9.6 39.6 32.5 39.6 59.2l0 144 0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L96 400l0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L0 256c0-26.7 16.4-49.6 39.6-59.2zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"]
}, i2 = {
  prefix: "fas",
  iconName: "play",
  icon: [384, 512, [9654], "f04b", "M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"]
}, a2 = {
  prefix: "fas",
  iconName: "chevron-left",
  icon: [320, 512, [9001], "f053", "M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"]
}, l2 = {
  prefix: "fas",
  iconName: "chevron-right",
  icon: [320, 512, [9002], "f054", "M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"]
}, o2 = {
  prefix: "fas",
  iconName: "chart-column",
  icon: [512, 512, [], "e0e3", "M32 32c17.7 0 32 14.3 32 32l0 336c0 8.8 7.2 16 16 16l400 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L80 480c-44.2 0-80-35.8-80-80L0 64C0 46.3 14.3 32 32 32zM160 224c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32zm128-64l0 160c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160c0-17.7 14.3-32 32-32s32 14.3 32 32zm64 32c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96c0-17.7 14.3-32 32-32zM480 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-224c0-17.7 14.3-32 32-32s32 14.3 32 32z"]
};
var hs = { exports: {} };
/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
var r2 = hs.exports, Uv;
function s2() {
  return Uv || (Uv = 1, (function(c, m) {
    (function(d, p) {
      p(m);
    })(r2, (function(d) {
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
        var u = s.call(arguments, 2);
        return function() {
          return n.apply(l, u.length ? u.concat(s.call(arguments)) : arguments);
        };
      }
      var U = 0;
      function Z(n) {
        return "_leaflet_id" in n || (n._leaflet_id = ++U), n._leaflet_id;
      }
      function H(n, l, s) {
        var u, h, v, x;
        return x = function() {
          u = !1, h && (v.apply(s, h), h = !1);
        }, v = function() {
          u ? h = arguments : (n.apply(s, arguments), setTimeout(x, l), u = !0);
        }, v;
      }
      function P(n, l, s) {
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
      function nt(n, l) {
        Object.prototype.hasOwnProperty.call(n, "options") || (n.options = n.options ? S(n.options) : {});
        for (var s in l)
          n.options[s] = l[s];
        return n.options;
      }
      function et(n, l, s) {
        var u = [];
        for (var h in n)
          u.push(encodeURIComponent(s ? h.toUpperCase() : h) + "=" + encodeURIComponent(n[h]));
        return (!l || l.indexOf("?") === -1 ? "?" : "&") + u.join("&");
      }
      var dt = /\{ *([\w_ -]+) *\}/g;
      function yt(n, l) {
        return n.replace(dt, function(s, u) {
          var h = l[u];
          if (h === void 0)
            throw new Error("No value provided for variable " + s);
          return typeof h == "function" && (h = h(l)), h;
        });
      }
      var ft = Array.isArray || function(n) {
        return Object.prototype.toString.call(n) === "[object Array]";
      };
      function Gt(n, l) {
        for (var s = 0; s < n.length; s++)
          if (n[s] === l)
            return s;
        return -1;
      }
      var Qt = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
      function J(n) {
        return window["webkit" + n] || window["moz" + n] || window["ms" + n];
      }
      var W = 0;
      function mt(n) {
        var l = +/* @__PURE__ */ new Date(), s = Math.max(0, 16 - (l - W));
        return W = l + s, window.setTimeout(n, s);
      }
      var ee = window.requestAnimationFrame || J("RequestAnimationFrame") || mt, It = window.cancelAnimationFrame || J("CancelAnimationFrame") || J("CancelRequestAnimationFrame") || function(n) {
        window.clearTimeout(n);
      };
      function zt(n, l, s) {
        if (s && ee === mt)
          n.call(l);
        else
          return ee.call(window, E(n, l));
      }
      function Bt(n) {
        n && It.call(window, n);
      }
      var Ve = {
        __proto__: null,
        extend: _,
        create: S,
        bind: E,
        get lastId() {
          return U;
        },
        stamp: Z,
        throttle: H,
        wrapNum: P,
        falseFn: w,
        formatNum: j,
        trim: it,
        splitWords: gt,
        setOptions: nt,
        getParamString: et,
        template: yt,
        isArray: ft,
        indexOf: Gt,
        emptyImageUrl: Qt,
        requestFn: ee,
        cancelFn: It,
        requestAnimFrame: zt,
        cancelAnimFrame: Bt
      };
      function _e() {
      }
      _e.extend = function(n) {
        var l = function() {
          nt(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
        }, s = l.__super__ = this.prototype, u = S(s);
        u.constructor = l, l.prototype = u;
        for (var h in this)
          Object.prototype.hasOwnProperty.call(this, h) && h !== "prototype" && h !== "__super__" && (l[h] = this[h]);
        return n.statics && _(l, n.statics), n.includes && (de(n.includes), _.apply(null, [u].concat(n.includes))), _(u, n), delete u.statics, delete u.includes, u.options && (u.options = s.options ? S(s.options) : {}, _(u.options, n.options)), u._initHooks = [], u.callInitHooks = function() {
          if (!this._initHooksCalled) {
            s.callInitHooks && s.callInitHooks.call(this), this._initHooksCalled = !0;
            for (var v = 0, x = u._initHooks.length; v < x; v++)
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
      function de(n) {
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
            for (var h = arguments.length === 1, v = 0, x = n.length; v < x; v++)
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
            var x = this._listens(n, l, s);
            if (x !== !1) {
              var M = u[x];
              this._firingCount && (M.fn = w, this._events[n] = u = u.slice()), u.splice(x, 1);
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
              for (var v = 0, x = h.length; v < x; v++) {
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
            for (var x in this._eventParents)
              if (this._eventParents[x].listens(n, l, s, u))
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
      K.addEventListener = K.on, K.removeEventListener = K.clearAllEventListeners = K.off, K.addOneTimeEventListener = K.once, K.fireEvent = K.fire, K.hasEventListeners = K.listens;
      var ut = _e.extend(K);
      function Q(n, l, s) {
        this.x = s ? Math.round(n) : n, this.y = s ? Math.round(l) : l;
      }
      var qt = Math.trunc || function(n) {
        return n > 0 ? Math.floor(n) : Math.ceil(n);
      };
      Q.prototype = {
        // @method clone(): Point
        // Returns a copy of the current point.
        clone: function() {
          return new Q(this.x, this.y);
        },
        // @method add(otherPoint: Point): Point
        // Returns the result of addition of the current and the given points.
        add: function(n) {
          return this.clone()._add($(n));
        },
        _add: function(n) {
          return this.x += n.x, this.y += n.y, this;
        },
        // @method subtract(otherPoint: Point): Point
        // Returns the result of subtraction of the given point from the current.
        subtract: function(n) {
          return this.clone()._subtract($(n));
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
          return new Q(this.x * n.x, this.y * n.y);
        },
        // @method unscaleBy(scale: Point): Point
        // Inverse of `scaleBy`. Divide each coordinate of the current point by
        // each coordinate of `scale`.
        unscaleBy: function(n) {
          return new Q(this.x / n.x, this.y / n.y);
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
          return this.x = qt(this.x), this.y = qt(this.y), this;
        },
        // @method distanceTo(otherPoint: Point): Number
        // Returns the cartesian distance between the current and the given points.
        distanceTo: function(n) {
          n = $(n);
          var l = n.x - this.x, s = n.y - this.y;
          return Math.sqrt(l * l + s * s);
        },
        // @method equals(otherPoint: Point): Boolean
        // Returns `true` if the given point has the same coordinates.
        equals: function(n) {
          return n = $(n), n.x === this.x && n.y === this.y;
        },
        // @method contains(otherPoint: Point): Boolean
        // Returns `true` if both coordinates of the given point are less than the corresponding current point coordinates (in absolute values).
        contains: function(n) {
          return n = $(n), Math.abs(n.x) <= Math.abs(this.x) && Math.abs(n.y) <= Math.abs(this.y);
        },
        // @method toString(): String
        // Returns a string representation of the point for debugging purposes.
        toString: function() {
          return "Point(" + j(this.x) + ", " + j(this.y) + ")";
        }
      };
      function $(n, l, s) {
        return n instanceof Q ? n : ft(n) ? new Q(n[0], n[1]) : n == null ? n : typeof n == "object" && "x" in n && "y" in n ? new Q(n.x, n.y) : new Q(n, l, s);
      }
      function Lt(n, l) {
        if (n)
          for (var s = l ? [n, l] : n, u = 0, h = s.length; u < h; u++)
            this.extend(s[u]);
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
          if (n instanceof Q || typeof n[0] == "number" || "x" in n)
            l = s = $(n);
          else if (n = ae(n), l = n.min, s = n.max, !l || !s)
            return this;
          return !this.min && !this.max ? (this.min = l.clone(), this.max = s.clone()) : (this.min.x = Math.min(l.x, this.min.x), this.max.x = Math.max(s.x, this.max.x), this.min.y = Math.min(l.y, this.min.y), this.max.y = Math.max(s.y, this.max.y)), this;
        },
        // @method getCenter(round?: Boolean): Point
        // Returns the center point of the bounds.
        getCenter: function(n) {
          return $(
            (this.min.x + this.max.x) / 2,
            (this.min.y + this.max.y) / 2,
            n
          );
        },
        // @method getBottomLeft(): Point
        // Returns the bottom-left point of the bounds.
        getBottomLeft: function() {
          return $(this.min.x, this.max.y);
        },
        // @method getTopRight(): Point
        // Returns the top-right point of the bounds.
        getTopRight: function() {
          return $(this.max.x, this.min.y);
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
          return typeof n[0] == "number" || n instanceof Q ? n = $(n) : n = ae(n), n instanceof Lt ? (l = n.min, s = n.max) : l = s = n, l.x >= this.min.x && s.x <= this.max.x && l.y >= this.min.y && s.y <= this.max.y;
        },
        // @method intersects(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds
        // intersect if they have at least one point in common.
        intersects: function(n) {
          n = ae(n);
          var l = this.min, s = this.max, u = n.min, h = n.max, v = h.x >= l.x && u.x <= s.x, x = h.y >= l.y && u.y <= s.y;
          return v && x;
        },
        // @method overlaps(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds
        // overlap if their intersection is an area.
        overlaps: function(n) {
          n = ae(n);
          var l = this.min, s = this.max, u = n.min, h = n.max, v = h.x > l.x && u.x < s.x, x = h.y > l.y && u.y < s.y;
          return v && x;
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
          return ae(
            $(l.x - u, l.y - h),
            $(s.x + u, s.y + h)
          );
        },
        // @method equals(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle is equivalent to the given bounds.
        equals: function(n) {
          return n ? (n = ae(n), this.min.equals(n.getTopLeft()) && this.max.equals(n.getBottomRight())) : !1;
        }
      };
      function ae(n, l) {
        return !n || n instanceof Lt ? n : new Lt(n, l);
      }
      function V(n, l) {
        if (n)
          for (var s = l ? [n, l] : n, u = 0, h = s.length; u < h; u++)
            this.extend(s[u]);
      }
      V.prototype = {
        // @method extend(latlng: LatLng): this
        // Extend the bounds to contain the given point
        // @alternative
        // @method extend(otherBounds: LatLngBounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var l = this._southWest, s = this._northEast, u, h;
          if (n instanceof R)
            u = n, h = n;
          else if (n instanceof V) {
            if (u = n._southWest, h = n._northEast, !u || !h)
              return this;
          } else
            return n ? this.extend(X(n) || y(n)) : this;
          return !l && !s ? (this._southWest = new R(u.lat, u.lng), this._northEast = new R(h.lat, h.lng)) : (l.lat = Math.min(u.lat, l.lat), l.lng = Math.min(u.lng, l.lng), s.lat = Math.max(h.lat, s.lat), s.lng = Math.max(h.lng, s.lng)), this;
        },
        // @method pad(bufferRatio: Number): LatLngBounds
        // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
        // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
        // Negative values will retract the bounds.
        pad: function(n) {
          var l = this._southWest, s = this._northEast, u = Math.abs(l.lat - s.lat) * n, h = Math.abs(l.lng - s.lng) * n;
          return new V(
            new R(l.lat - u, l.lng - h),
            new R(s.lat + u, s.lng + h)
          );
        },
        // @method getCenter(): LatLng
        // Returns the center point of the bounds.
        getCenter: function() {
          return new R(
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
          return new R(this.getNorth(), this.getWest());
        },
        // @method getSouthEast(): LatLng
        // Returns the south-east point of the bounds.
        getSouthEast: function() {
          return new R(this.getSouth(), this.getEast());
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
          typeof n[0] == "number" || n instanceof R || "lat" in n ? n = X(n) : n = y(n);
          var l = this._southWest, s = this._northEast, u, h;
          return n instanceof V ? (u = n.getSouthWest(), h = n.getNorthEast()) : u = h = n, u.lat >= l.lat && h.lat <= s.lat && u.lng >= l.lng && h.lng <= s.lng;
        },
        // @method intersects(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds intersect if they have at least one point in common.
        intersects: function(n) {
          n = y(n);
          var l = this._southWest, s = this._northEast, u = n.getSouthWest(), h = n.getNorthEast(), v = h.lat >= l.lat && u.lat <= s.lat, x = h.lng >= l.lng && u.lng <= s.lng;
          return v && x;
        },
        // @method overlaps(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds overlap if their intersection is an area.
        overlaps: function(n) {
          n = y(n);
          var l = this._southWest, s = this._northEast, u = n.getSouthWest(), h = n.getNorthEast(), v = h.lat > l.lat && u.lat < s.lat, x = h.lng > l.lng && u.lng < s.lng;
          return v && x;
        },
        // @method toBBoxString(): String
        // Returns a string with bounding box coordinates in a 'southwest_lng,southwest_lat,northeast_lng,northeast_lat' format. Useful for sending requests to web services that return geo data.
        toBBoxString: function() {
          return [this.getWest(), this.getSouth(), this.getEast(), this.getNorth()].join(",");
        },
        // @method equals(otherBounds: LatLngBounds, maxMargin?: Number): Boolean
        // Returns `true` if the rectangle is equivalent (within a small margin of error) to the given bounds. The margin of error can be overridden by setting `maxMargin` to a small number.
        equals: function(n, l) {
          return n ? (n = y(n), this._southWest.equals(n.getSouthWest(), l) && this._northEast.equals(n.getNorthEast(), l)) : !1;
        },
        // @method isValid(): Boolean
        // Returns `true` if the bounds are properly initialized.
        isValid: function() {
          return !!(this._southWest && this._northEast);
        }
      };
      function y(n, l) {
        return n instanceof V ? n : new V(n, l);
      }
      function R(n, l, s) {
        if (isNaN(n) || isNaN(l))
          throw new Error("Invalid LatLng object: (" + n + ", " + l + ")");
        this.lat = +n, this.lng = +l, s !== void 0 && (this.alt = +s);
      }
      R.prototype = {
        // @method equals(otherLatLng: LatLng, maxMargin?: Number): Boolean
        // Returns `true` if the given `LatLng` point is at the same position (within a small margin of error). The margin of error can be overridden by setting `maxMargin` to a small number.
        equals: function(n, l) {
          if (!n)
            return !1;
          n = X(n);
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
          return wt.distance(this, X(n));
        },
        // @method wrap(): LatLng
        // Returns a new `LatLng` object with the longitude wrapped so it's always between -180 and +180 degrees.
        wrap: function() {
          return wt.wrapLatLng(this);
        },
        // @method toBounds(sizeInMeters: Number): LatLngBounds
        // Returns a new `LatLngBounds` object in which each boundary is `sizeInMeters/2` meters apart from the `LatLng`.
        toBounds: function(n) {
          var l = 180 * n / 40075017, s = l / Math.cos(Math.PI / 180 * this.lat);
          return y(
            [this.lat - l, this.lng - s],
            [this.lat + l, this.lng + s]
          );
        },
        clone: function() {
          return new R(this.lat, this.lng, this.alt);
        }
      };
      function X(n, l, s) {
        return n instanceof R ? n : ft(n) && typeof n[0] != "object" ? n.length === 3 ? new R(n[0], n[1], n[2]) : n.length === 2 ? new R(n[0], n[1]) : null : n == null ? n : typeof n == "object" && "lat" in n ? new R(n.lat, "lng" in n ? n.lng : n.lon, n.alt) : l === void 0 ? null : new R(n, l, s);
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
          return new Lt(u, h);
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
          var l = this.wrapLng ? P(n.lng, this.wrapLng, !0) : n.lng, s = this.wrapLat ? P(n.lat, this.wrapLat, !0) : n.lat, u = n.alt;
          return new R(s, l, u);
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring
        // that its center is within the CRS's bounds.
        // Only accepts actual `L.LatLngBounds` instances, not arrays.
        wrapLatLngBounds: function(n) {
          var l = n.getCenter(), s = this.wrapLatLng(l), u = l.lat - s.lat, h = l.lng - s.lng;
          if (u === 0 && h === 0)
            return n;
          var v = n.getSouthWest(), x = n.getNorthEast(), M = new R(v.lat - u, v.lng - h), B = new R(x.lat - u, x.lng - h);
          return new V(M, B);
        }
      }, wt = _({}, at, {
        wrapLng: [-180, 180],
        // Mean Earth Radius, as recommended for use by
        // the International Union of Geodesy and Geophysics,
        // see https://rosettacode.org/wiki/Haversine_formula
        R: 6371e3,
        // distance between two geographical points using spherical law of cosines approximation
        distance: function(n, l) {
          var s = Math.PI / 180, u = n.lat * s, h = l.lat * s, v = Math.sin((l.lat - n.lat) * s / 2), x = Math.sin((l.lng - n.lng) * s / 2), M = v * v + Math.cos(u) * Math.cos(h) * x * x, B = 2 * Math.atan2(Math.sqrt(M), Math.sqrt(1 - M));
          return this.R * B;
        }
      }), jt = 6378137, kt = {
        R: jt,
        MAX_LATITUDE: 85.0511287798,
        project: function(n) {
          var l = Math.PI / 180, s = this.MAX_LATITUDE, u = Math.max(Math.min(s, n.lat), -s), h = Math.sin(u * l);
          return new Q(
            this.R * n.lng * l,
            this.R * Math.log((1 + h) / (1 - h)) / 2
          );
        },
        unproject: function(n) {
          var l = 180 / Math.PI;
          return new R(
            (2 * Math.atan(Math.exp(n.y / this.R)) - Math.PI / 2) * l,
            n.x * l / this.R
          );
        },
        bounds: (function() {
          var n = jt * Math.PI;
          return new Lt([-n, -n], [n, n]);
        })()
      };
      function rt(n, l, s, u) {
        if (ft(n)) {
          this._a = n[0], this._b = n[1], this._c = n[2], this._d = n[3];
          return;
        }
        this._a = n, this._b = l, this._c = s, this._d = u;
      }
      rt.prototype = {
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
          return l = l || 1, new Q(
            (n.x / l - this._b) / this._a,
            (n.y / l - this._d) / this._c
          );
        }
      };
      function _t(n, l, s, u) {
        return new rt(n, l, s, u);
      }
      var yn = _({}, wt, {
        code: "EPSG:3857",
        projection: kt,
        transformation: (function() {
          var n = 0.5 / (Math.PI * kt.R);
          return _t(n, 0.5, -n, 0.5);
        })()
      }), Xo = _({}, yn, {
        code: "EPSG:900913"
      });
      function Ei(n) {
        return document.createElementNS("http://www.w3.org/2000/svg", n);
      }
      function bn(n, l) {
        var s = "", u, h, v, x, M, B;
        for (u = 0, v = n.length; u < v; u++) {
          for (M = n[u], h = 0, x = M.length; h < x; h++)
            B = M[h], s += (h ? "L" : "M") + B.x + " " + B.y;
          s += l ? st.svg ? "z" : "x" : "";
        }
        return s || "M0 0";
      }
      var ye = document.documentElement.style, Vt = "ActiveXObject" in window, Mn = Vt && !document.addEventListener, Ki = "msLaunchUri" in navigator && !("documentMode" in document), Cn = Ln("webkit"), Ia = Ln("android"), Ka = Ln("android 2") || Ln("android 3"), Ji = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), Qo = Ia && Ln("Google") && Ji < 537 && !("AudioNode" in window), Fi = !!window.opera, Zl = !Ki && Ln("chrome"), Io = Ln("gecko") && !Cn && !Fi && !Vt, ai = !Zl && Ln("safari"), Hl = Ln("phantom"), jl = "OTransition" in ye, gc = navigator.platform.indexOf("Win") === 0, Ko = Vt && "transition" in ye, Ja = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !Ka, kl = "MozPerspective" in ye, Jo = !window.L_DISABLE_3D && (Ko || Ja || kl) && !jl && !Hl, Fa = typeof orientation < "u" || Ln("mobile"), vc = Fa && Cn, Fe = Fa && Ja, bs = !window.PointerEvent && window.MSPointerEvent, Fo = !!(window.PointerEvent || bs), Wo = "ontouchstart" in window || !!window.TouchEvent, Pl = !window.L_NO_TOUCH && (Wo || Fo), _c = Fa && Fi, xs = Fa && Io, yc = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1, bc = (function() {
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
      })(), Ue = !!(document.createElementNS && Ei("svg").createSVGRect), li = !!Ue && (function() {
        var n = document.createElement("div");
        return n.innerHTML = "<svg/>", (n.firstChild && n.firstChild.namespaceURI) === "http://www.w3.org/2000/svg";
      })(), We = !Ue && (function() {
        try {
          var n = document.createElement("div");
          n.innerHTML = '<v:shape adj="1"/>';
          var l = n.firstChild;
          return l.style.behavior = "url(#default#VML)", l && typeof l.adj == "object";
        } catch {
          return !1;
        }
      })(), xc = navigator.platform.indexOf("Mac") === 0, Sc = navigator.platform.indexOf("Linux") === 0;
      function Ln(n) {
        return navigator.userAgent.toLowerCase().indexOf(n) >= 0;
      }
      var st = {
        ie: Vt,
        ielt9: Mn,
        edge: Ki,
        webkit: Cn,
        android: Ia,
        android23: Ka,
        androidStock: Qo,
        opera: Fi,
        chrome: Zl,
        gecko: Io,
        safari: ai,
        phantom: Hl,
        opera12: jl,
        win: gc,
        ie3d: Ko,
        webkit3d: Ja,
        gecko3d: kl,
        any3d: Jo,
        mobile: Fa,
        mobileWebkit: vc,
        mobileWebkit3d: Fe,
        msPointer: bs,
        pointer: Fo,
        touch: Pl,
        touchNative: Wo,
        mobileOpera: _c,
        mobileGecko: xs,
        retina: yc,
        passiveEvents: bc,
        canvas: Wa,
        svg: Ue,
        vml: We,
        inlineSvg: li,
        mac: xc,
        linux: Sc
      }, $a = st.msPointer ? "MSPointerDown" : "pointerdown", tl = st.msPointer ? "MSPointerMove" : "pointermove", oi = st.msPointer ? "MSPointerUp" : "pointerup", el = st.msPointer ? "MSPointerCancel" : "pointercancel", Ai = {
        touchstart: $a,
        touchmove: tl,
        touchend: oi,
        touchcancel: el
      }, $o = {
        touchstart: ir,
        touchmove: $i,
        touchend: $i,
        touchcancel: $i
      }, Wi = {}, tr = !1;
      function er(n, l, s) {
        return l === "touchstart" && Ts(), $o[l] ? (s = $o[l].bind(this, s), n.addEventListener(Ai[l], s, !1), s) : (console.warn("wrong event specified:", l), w);
      }
      function nl(n, l, s) {
        if (!Ai[l]) {
          console.warn("wrong event specified:", l);
          return;
        }
        n.removeEventListener(Ai[l], s, !1);
      }
      function Tc(n) {
        Wi[n.pointerId] = n;
      }
      function Ss(n) {
        Wi[n.pointerId] && (Wi[n.pointerId] = n);
      }
      function nr(n) {
        delete Wi[n.pointerId];
      }
      function Ts() {
        tr || (document.addEventListener($a, Tc, !0), document.addEventListener(tl, Ss, !0), document.addEventListener(oi, nr, !0), document.addEventListener(el, nr, !0), tr = !0);
      }
      function $i(n, l) {
        if (l.pointerType !== (l.MSPOINTER_TYPE_MOUSE || "mouse")) {
          l.touches = [];
          for (var s in Wi)
            l.touches.push(Wi[s]);
          l.changedTouches = [l], n(l);
        }
      }
      function ir(n, l) {
        l.MSPOINTER_TYPE_TOUCH && l.pointerType === l.MSPOINTER_TYPE_TOUCH && Se(l), $i(n, l);
      }
      function ws(n) {
        var l = {}, s, u;
        for (u in n)
          s = n[u], l[u] = s && s.bind ? s.bind(n) : s;
        return n = l, l.type = "dblclick", l.detail = 2, l.isTrusted = !1, l._simulated = !0, l;
      }
      var zs = 200;
      function Vn(n, l) {
        n.addEventListener("dblclick", l);
        var s = 0, u;
        function h(v) {
          if (v.detail !== 1) {
            u = v.detail;
            return;
          }
          if (!(v.pointerType === "mouse" || v.sourceCapabilities && !v.sourceCapabilities.firesTouchEvents)) {
            var x = Os(v);
            if (!(x.some(function(B) {
              return B instanceof HTMLLabelElement && B.attributes.for;
            }) && !x.some(function(B) {
              return B instanceof HTMLInputElement || B instanceof HTMLSelectElement;
            }))) {
              var M = Date.now();
              M - s <= zs ? (u++, u === 2 && l(ws(v))) : u = 1, s = M;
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
      ), ar = Nn === "webkitTransition" || Nn === "OTransition" ? Nn + "End" : "transitionend";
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
      function Jt(n) {
        var l = n.parentNode;
        l && l.removeChild(n);
      }
      function Oi(n) {
        for (; n.firstChild; )
          n.removeChild(n.firstChild);
      }
      function Xn(n) {
        var l = n.parentNode;
        l && l.lastChild !== n && l.appendChild(n);
      }
      function rn(n) {
        var l = n.parentNode;
        l && l.firstChild !== n && l.insertBefore(n, l.firstChild);
      }
      function ri(n, l) {
        if (n.classList !== void 0)
          return n.classList.contains(l);
        var s = al(n);
        return s.length > 0 && new RegExp("(^|\\s)" + l + "(\\s|$)").test(s);
      }
      function xt(n, l) {
        if (n.classList !== void 0)
          for (var s = gt(l), u = 0, h = s.length; u < h; u++)
            n.classList.add(s[u]);
        else if (!ri(n, l)) {
          var v = al(n);
          me(n, (v ? v + " " : "") + l);
        }
      }
      function ne(n, l) {
        n.classList !== void 0 ? n.classList.remove(l) : me(n, it((" " + al(n) + " ").replace(" " + l + " ", " ")));
      }
      function me(n, l) {
        n.className.baseVal === void 0 ? n.className = l : n.className.baseVal = l;
      }
      function al(n) {
        return n.correspondingElement && (n = n.correspondingElement), n.className.baseVal === void 0 ? n.className : n.className.baseVal;
      }
      function $e(n, l) {
        "opacity" in n.style ? n.style.opacity = l : "filter" in n.style && As(n, l);
      }
      function As(n, l) {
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
      function sn(n, l, s) {
        var u = l || new Q(0, 0);
        n.style[Ce] = (st.ie3d ? "translate(" + u.x + "px," + u.y + "px)" : "translate3d(" + u.x + "px," + u.y + "px,0)") + (s ? " scale(" + s + ")" : "");
      }
      function pe(n, l) {
        n._leaflet_pos = l, st.any3d ? sn(n, l) : (n.style.left = l.x + "px", n.style.top = l.y + "px");
      }
      function si(n) {
        return n._leaflet_pos || new Q(0, 0);
      }
      var ta, ll, Ut;
      if ("onselectstart" in document)
        ta = function() {
          pt(window, "selectstart", Se);
        }, ll = function() {
          Ft(window, "selectstart", Se);
        };
      else {
        var ea = Dn(
          ["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]
        );
        ta = function() {
          if (ea) {
            var n = document.documentElement.style;
            Ut = n[ea], n[ea] = "none";
          }
        }, ll = function() {
          ea && (document.documentElement.style[ea] = Ut, Ut = void 0);
        };
      }
      function na() {
        pt(window, "dragstart", Se);
      }
      function ia() {
        Ft(window, "dragstart", Se);
      }
      var un, Ze;
      function ql(n) {
        for (; n.tabIndex === -1; )
          n = n.parentNode;
        n.style && (Yl(), un = n, Ze = n.style.outlineStyle, n.style.outlineStyle = "none", pt(window, "keydown", Yl));
      }
      function Yl() {
        un && (un.style.outlineStyle = Ze, un = void 0, Ze = void 0, Ft(window, "keydown", Yl));
      }
      function Gl(n) {
        do
          n = n.parentNode;
        while ((!n.offsetWidth || !n.offsetHeight) && n !== document.body);
        return n;
      }
      function Vl(n) {
        var l = n.getBoundingClientRect();
        return {
          x: l.width / n.offsetWidth || 1,
          y: l.height / n.offsetHeight || 1,
          boundingClientRect: l
        };
      }
      var wc = {
        __proto__: null,
        TRANSFORM: Ce,
        TRANSITION: Nn,
        TRANSITION_END: ar,
        get: Es,
        getStyle: il,
        create: Pt,
        remove: Jt,
        empty: Oi,
        toFront: Xn,
        toBack: rn,
        hasClass: ri,
        addClass: xt,
        removeClass: ne,
        setClass: me,
        getClass: al,
        setOpacity: $e,
        testProp: Dn,
        setTransform: sn,
        setPosition: pe,
        getPosition: si,
        get disableTextSelection() {
          return ta;
        },
        get enableTextSelection() {
          return ll;
        },
        disableImageDrag: na,
        enableImageDrag: ia,
        preventOutline: ql,
        restoreOutline: Yl,
        getSizedParentNode: Gl,
        getScale: Vl
      };
      function pt(n, l, s, u) {
        if (l && typeof l == "object")
          for (var h in l)
            Ql(n, h, l[h], s);
        else {
          l = gt(l);
          for (var v = 0, x = l.length; v < x; v++)
            Ql(n, l[v], s, u);
        }
        return this;
      }
      var cn = "_leaflet_events";
      function Ft(n, l, s, u) {
        if (arguments.length === 1)
          Xl(n), delete n[cn];
        else if (l && typeof l == "object")
          for (var h in l)
            Il(n, h, l[h], s);
        else if (l = gt(l), arguments.length === 2)
          Xl(n, function(M) {
            return Gt(l, M) !== -1;
          });
        else
          for (var v = 0, x = l.length; v < x; v++)
            Il(n, l[v], s, u);
        return this;
      }
      function Xl(n, l) {
        for (var s in n[cn]) {
          var u = s.split(/\d/)[0];
          (!l || l(u)) && Il(n, u, null, null, s);
        }
      }
      var ui = {
        mouseenter: "mouseover",
        mouseleave: "mouseout",
        wheel: !("onwheel" in window) && "mousewheel"
      };
      function Ql(n, l, s, u) {
        var h = l + Z(s) + (u ? "_" + Z(u) : "");
        if (n[cn] && n[cn][h])
          return this;
        var v = function(M) {
          return s.call(u || n, M || window.event);
        }, x = v;
        !st.touchNative && st.pointer && l.indexOf("touch") === 0 ? v = er(n, l, v) : st.touch && l === "dblclick" ? v = Vn(n, v) : "addEventListener" in n ? l === "touchstart" || l === "touchmove" || l === "wheel" || l === "mousewheel" ? n.addEventListener(ui[l] || l, v, st.passiveEvents ? { passive: !1 } : !1) : l === "mouseenter" || l === "mouseleave" ? (v = function(M) {
          M = M || window.event, ol(n, M) && x(M);
        }, n.addEventListener(ui[l], v, !1)) : n.addEventListener(l, x, !1) : n.attachEvent("on" + l, v), n[cn] = n[cn] || {}, n[cn][h] = v;
      }
      function Il(n, l, s, u, h) {
        h = h || l + Z(s) + (u ? "_" + Z(u) : "");
        var v = n[cn] && n[cn][h];
        if (!v)
          return this;
        !st.touchNative && st.pointer && l.indexOf("touch") === 0 ? nl(n, l, v) : st.touch && l === "dblclick" ? Ae(n, v) : "removeEventListener" in n ? n.removeEventListener(ui[l] || l, v, !1) : n.detachEvent("on" + l, v), n[cn][h] = null;
      }
      function fn(n) {
        return n.stopPropagation ? n.stopPropagation() : n.originalEvent ? n.originalEvent._stopped = !0 : n.cancelBubble = !0, this;
      }
      function lr(n) {
        return Ql(n, "wheel", fn), this;
      }
      function aa(n) {
        return pt(n, "mousedown touchstart dblclick contextmenu", fn), n._leaflet_disable_click = !0, this;
      }
      function Se(n) {
        return n.preventDefault ? n.preventDefault() : n.returnValue = !1, this;
      }
      function Qn(n) {
        return Se(n), fn(n), this;
      }
      function Os(n) {
        if (n.composedPath)
          return n.composedPath();
        for (var l = [], s = n.target; s; )
          l.push(s), s = s.parentNode;
        return l;
      }
      function Ms(n, l) {
        if (!l)
          return new Q(n.clientX, n.clientY);
        var s = Vl(l), u = s.boundingClientRect;
        return new Q(
          // offset.left/top values are in page scale (like clientX/Y),
          // whereas clientLeft/Top (border width) values are the original values (before CSS scale applies).
          (n.clientX - u.left) / s.x - l.clientLeft,
          (n.clientY - u.top) / s.y - l.clientTop
        );
      }
      var Kl = st.linux && st.chrome ? window.devicePixelRatio : st.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
      function xn(n) {
        return st.edge ? n.wheelDeltaY / 2 : (
          // Don't trust window-geometry-based delta
          n.deltaY && n.deltaMode === 0 ? -n.deltaY / Kl : (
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
      var or = {
        __proto__: null,
        on: pt,
        off: Ft,
        stopPropagation: fn,
        disableScrollPropagation: lr,
        disableClickPropagation: aa,
        preventDefault: Se,
        stop: Qn,
        getPropagationPath: Os,
        getMousePosition: Ms,
        getWheelDelta: xn,
        isExternalTarget: ol,
        addListener: pt,
        removeListener: Ft
      }, Mi = ut.extend({
        // @method run(el: HTMLElement, newPos: Point, duration?: Number, easeLinearity?: Number)
        // Run an animation of a given element to a new position, optionally setting
        // duration in seconds (`0.25` by default) and easing linearity factor (3rd
        // argument of the [cubic bezier curve](https://cubic-bezier.com/#0,0,.5,1),
        // `0.5` by default).
        run: function(n, l, s, u) {
          this.stop(), this._el = n, this._inProgress = !0, this._duration = s || 0.25, this._easeOutPower = 1 / Math.max(u || 0.5, 0.2), this._startPos = si(n), this._offset = l.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
        },
        // @method stop()
        // Stops the animation (if currently running).
        stop: function() {
          this._inProgress && (this._step(!0), this._complete());
        },
        _animate: function() {
          this._animId = zt(this._animate, this), this._step();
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
          Bt(this._animId), this._inProgress = !1, this.fire("end");
        },
        _easeOut: function(n) {
          return 1 - Math.pow(1 - n, this._easeOutPower);
        }
      }), Ot = ut.extend({
        options: {
          // @section Map State Options
          // @option crs: CRS = L.CRS.EPSG3857
          // The [Coordinate Reference System](#crs) to use. Don't change this if you're not
          // sure what it means.
          crs: yn,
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
          l = nt(this, l), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(n), this._initLayout(), this._onResize = E(this._onResize, this), this._initEvents(), l.maxBounds && this.setMaxBounds(l.maxBounds), l.zoom !== void 0 && (this._zoom = this._limitZoom(l.zoom)), l.center && l.zoom !== void 0 && this.setView(X(l.center), l.zoom, { reset: !0 }), this.callInitHooks(), this._zoomAnimated = Nn && st.any3d && !st.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), pt(this._proxy, ar, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
        },
        // @section Methods for modifying map state
        // @method setView(center: LatLng, zoom: Number, options?: Zoom/pan options): this
        // Sets the view of the map (geographical center and zoom) with the given
        // animation options.
        setView: function(n, l, s) {
          if (l = l === void 0 ? this._zoom : this._limitZoom(l), n = this._limitCenter(X(n), l, this.options.maxBounds), s = s || {}, this._stop(), this._loaded && !s.reset && s !== !0) {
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
          return n = n || (st.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom + n, l);
        },
        // @method zoomOut(delta?: Number, options?: Zoom options): this
        // Decreases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
        zoomOut: function(n, l) {
          return n = n || (st.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom - n, l);
        },
        // @method setZoomAround(latlng: LatLng, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified geographical point on the map
        // stationary (e.g. used internally for scroll zoom and double-click zoom).
        // @alternative
        // @method setZoomAround(offset: Point, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified pixel on the map (relative to the top-left corner) stationary.
        setZoomAround: function(n, l, s) {
          var u = this.getZoomScale(l), h = this.getSize().divideBy(2), v = n instanceof Q ? n : this.latLngToContainerPoint(n), x = v.subtract(h).multiplyBy(1 - 1 / u), M = this.containerPointToLatLng(h.add(x));
          return this.setView(M, l, { zoom: s });
        },
        _getBoundsCenterZoom: function(n, l) {
          l = l || {}, n = n.getBounds ? n.getBounds() : y(n);
          var s = $(l.paddingTopLeft || l.padding || [0, 0]), u = $(l.paddingBottomRight || l.padding || [0, 0]), h = this.getBoundsZoom(n, !1, s.add(u));
          if (h = typeof l.maxZoom == "number" ? Math.min(l.maxZoom, h) : h, h === 1 / 0)
            return {
              center: n.getCenter(),
              zoom: h
            };
          var v = u.subtract(s).divideBy(2), x = this.project(n.getSouthWest(), h), M = this.project(n.getNorthEast(), h), B = this.unproject(x.add(M).divideBy(2).add(v), h);
          return {
            center: B,
            zoom: h
          };
        },
        // @method fitBounds(bounds: LatLngBounds, options?: fitBounds options): this
        // Sets a map view that contains the given geographical bounds with the
        // maximum zoom level possible.
        fitBounds: function(n, l) {
          if (n = y(n), !n.isValid())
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
          if (n = $(n).round(), l = l || {}, !n.x && !n.y)
            return this.fire("moveend");
          if (l.animate !== !0 && !this.getSize().contains(n))
            return this._resetView(this.unproject(this.project(this.getCenter()).add(n)), this.getZoom()), this;
          if (this._panAnim || (this._panAnim = new Mi(), this._panAnim.on({
            step: this._onPanTransitionStep,
            end: this._onPanTransitionEnd
          }, this)), l.noMoveStart || this.fire("movestart"), l.animate !== !1) {
            xt(this._mapPane, "leaflet-pan-anim");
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
          if (s = s || {}, s.animate === !1 || !st.any3d)
            return this.setView(n, l, s);
          this._stop();
          var u = this.project(this.getCenter()), h = this.project(n), v = this.getSize(), x = this._zoom;
          n = X(n), l = l === void 0 ? x : l;
          var M = Math.max(v.x, v.y), B = M * this.getZoomScale(x, l), G = h.distanceTo(u) || 1, tt = 1.42, vt = tt * tt;
          function St(fe) {
            var va = fe ? -1 : 1, Is = fe ? B : M, mn = B * B - M * M + va * vt * vt * G * G, _a = 2 * Is * vt * G, hi = mn / _a, pl = Math.sqrt(hi * hi + 1) - hi, gl = pl < 1e-9 ? -18 : Math.log(pl);
            return gl;
          }
          function Ne(fe) {
            return (Math.exp(fe) - Math.exp(-fe)) / 2;
          }
          function ce(fe) {
            return (Math.exp(fe) + Math.exp(-fe)) / 2;
          }
          function Oe(fe) {
            return Ne(fe) / ce(fe);
          }
          var Ie = St(0);
          function be(fe) {
            return M * (ce(Ie) / ce(Ie + tt * fe));
          }
          function Cr(fe) {
            return M * (ce(Ie) * Oe(Ie + tt * fe) - Ne(Ie)) / vt;
          }
          function Fn(fe) {
            return 1 - Math.pow(1 - fe, 1.5);
          }
          var Qs = Date.now(), ml = (St(1) - Ie) / tt, Bi = s.duration ? 1e3 * s.duration : 1e3 * ml * 0.8;
          function ho() {
            var fe = (Date.now() - Qs) / Bi, va = Fn(fe) * ml;
            fe <= 1 ? (this._flyToFrame = zt(ho, this), this._move(
              this.unproject(u.add(h.subtract(u).multiplyBy(Cr(va) / G)), x),
              this.getScaleZoom(M / be(va), x),
              { flyTo: !0 }
            )) : this._move(n, l)._moveEnd(!0);
          }
          return this._moveStart(!0, s.noMoveStart), ho.call(this), this;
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
          return n = y(n), this.listens("moveend", this._panInsideMaxBounds) && this.off("moveend", this._panInsideMaxBounds), n.isValid() ? (this.options.maxBounds = n, this._loaded && this._panInsideMaxBounds(), this.on("moveend", this._panInsideMaxBounds)) : (this.options.maxBounds = null, this);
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
          var s = this.getCenter(), u = this._limitCenter(s, this._zoom, y(n));
          return s.equals(u) || this.panTo(u, l), this._enforcingBounds = !1, this;
        },
        // @method panInside(latlng: LatLng, options?: padding options): this
        // Pans the map the minimum amount to make the `latlng` visible. Use
        // padding options to fit the display to more restricted bounds.
        // If `latlng` is already within the (optionally padded) display bounds,
        // the map will not be panned.
        panInside: function(n, l) {
          l = l || {};
          var s = $(l.paddingTopLeft || l.padding || [0, 0]), u = $(l.paddingBottomRight || l.padding || [0, 0]), h = this.project(this.getCenter()), v = this.project(n), x = this.getPixelBounds(), M = ae([x.min.add(s), x.max.subtract(u)]), B = M.getSize();
          if (!M.contains(v)) {
            this._enforcingBounds = !0;
            var G = v.subtract(M.getCenter()), tt = M.extend(v).getSize().subtract(B);
            h.x += G.x < 0 ? -tt.x : tt.x, h.y += G.y < 0 ? -tt.y : tt.y, this.panTo(this.unproject(h), l), this._enforcingBounds = !1;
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
            var l = n.coords.latitude, s = n.coords.longitude, u = new R(l, s), h = u.toBounds(n.coords.accuracy * 2), v = this._locateOptions;
            if (v.setView) {
              var x = this.getBoundsZoom(h);
              this.setView(u, v.maxZoom ? Math.min(x, v.maxZoom) : x);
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
          this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), Jt(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest && (Bt(this._resizeRequest), this._resizeRequest = null), this._clearHandlers(), this._loaded && this.fire("unload");
          var n;
          for (n in this._layers)
            this._layers[n].remove();
          for (n in this._panes)
            Jt(this._panes[n]);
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
          return new V(l, s);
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
          n = y(n), s = $(s || [0, 0]);
          var u = this.getZoom() || 0, h = this.getMinZoom(), v = this.getMaxZoom(), x = n.getNorthWest(), M = n.getSouthEast(), B = this.getSize().subtract(s), G = ae(this.project(M, u), this.project(x, u)).getSize(), tt = st.any3d ? this.options.zoomSnap : 1, vt = B.x / G.x, St = B.y / G.y, Ne = l ? Math.max(vt, St) : Math.min(vt, St);
          return u = this.getScaleZoom(Ne, u), tt && (u = Math.round(u / (tt / 100)) * (tt / 100), u = l ? Math.ceil(u / tt) * tt : Math.floor(u / tt) * tt), Math.max(h, Math.min(v, u));
        },
        // @method getSize(): Point
        // Returns the current size of the map container (in pixels).
        getSize: function() {
          return (!this._size || this._sizeChanged) && (this._size = new Q(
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
          var u = s.zoom(n * s.scale(l));
          return isNaN(u) ? 1 / 0 : u;
        },
        // @method project(latlng: LatLng, zoom: Number): Point
        // Projects a geographical coordinate `LatLng` according to the projection
        // of the map's CRS, then scales it according to `zoom` and the CRS's
        // `Transformation`. The result is pixel coordinate relative to
        // the CRS origin.
        project: function(n, l) {
          return l = l === void 0 ? this._zoom : l, this.options.crs.latLngToPoint(X(n), l);
        },
        // @method unproject(point: Point, zoom: Number): LatLng
        // Inverse of [`project`](#map-project).
        unproject: function(n, l) {
          return l = l === void 0 ? this._zoom : l, this.options.crs.pointToLatLng($(n), l);
        },
        // @method layerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding geographical coordinate (for the current zoom level).
        layerPointToLatLng: function(n) {
          var l = $(n).add(this.getPixelOrigin());
          return this.unproject(l);
        },
        // @method latLngToLayerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the [origin pixel](#map-getpixelorigin).
        latLngToLayerPoint: function(n) {
          var l = this.project(X(n))._round();
          return l._subtract(this.getPixelOrigin());
        },
        // @method wrapLatLng(latlng: LatLng): LatLng
        // Returns a `LatLng` where `lat` and `lng` has been wrapped according to the
        // map's CRS's `wrapLat` and `wrapLng` properties, if they are outside the
        // CRS's bounds.
        // By default this means longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees.
        wrapLatLng: function(n) {
          return this.options.crs.wrapLatLng(X(n));
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring that
        // its center is within the CRS's bounds.
        // By default this means the center longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees, and the majority of the bounds
        // overlaps the CRS's bounds.
        wrapLatLngBounds: function(n) {
          return this.options.crs.wrapLatLngBounds(y(n));
        },
        // @method distance(latlng1: LatLng, latlng2: LatLng): Number
        // Returns the distance between two geographical coordinates according to
        // the map's CRS. By default this measures distance in meters.
        distance: function(n, l) {
          return this.options.crs.distance(X(n), X(l));
        },
        // @method containerPointToLayerPoint(point: Point): Point
        // Given a pixel coordinate relative to the map container, returns the corresponding
        // pixel coordinate relative to the [origin pixel](#map-getpixelorigin).
        containerPointToLayerPoint: function(n) {
          return $(n).subtract(this._getMapPanePos());
        },
        // @method layerPointToContainerPoint(point: Point): Point
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding pixel coordinate relative to the map container.
        layerPointToContainerPoint: function(n) {
          return $(n).add(this._getMapPanePos());
        },
        // @method containerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the map container, returns
        // the corresponding geographical coordinate (for the current zoom level).
        containerPointToLatLng: function(n) {
          var l = this.containerPointToLayerPoint($(n));
          return this.layerPointToLatLng(l);
        },
        // @method latLngToContainerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the map container.
        latLngToContainerPoint: function(n) {
          return this.layerPointToContainerPoint(this.latLngToLayerPoint(X(n)));
        },
        // @method mouseEventToContainerPoint(ev: MouseEvent): Point
        // Given a MouseEvent object, returns the pixel coordinate relative to the
        // map container where the event took place.
        mouseEventToContainerPoint: function(n) {
          return Ms(n, this._container);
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
          pt(l, "scroll", this._onScroll, this), this._containerId = Z(l);
        },
        _initLayout: function() {
          var n = this._container;
          this._fadeAnimated = this.options.fadeAnimation && st.any3d, xt(n, "leaflet-container" + (st.touch ? " leaflet-touch" : "") + (st.retina ? " leaflet-retina" : "") + (st.ielt9 ? " leaflet-oldie" : "") + (st.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
          var l = il(n, "position");
          l !== "absolute" && l !== "relative" && l !== "fixed" && l !== "sticky" && (n.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
        },
        _initPanes: function() {
          var n = this._panes = {};
          this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), pe(this._mapPane, new Q(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (xt(n.markerPane, "leaflet-zoom-hide"), xt(n.shadowPane, "leaflet-zoom-hide"));
        },
        // private methods that modify map state
        // @section Map state change events
        _resetView: function(n, l, s) {
          pe(this._mapPane, new Q(0, 0));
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
          return Bt(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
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
          this._targets = {}, this._targets[Z(this._container)] = this;
          var l = n ? Ft : pt;
          l(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && l(window, "resize", this._onResize, this), st.any3d && this.options.transform3DLimit && (n ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
        },
        _onResize: function() {
          Bt(this._resizeRequest), this._resizeRequest = zt(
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
          for (var s = [], u, h = l === "mouseout" || l === "mouseover", v = n.target || n.srcElement, x = !1; v; ) {
            if (u = this._targets[Z(v)], u && (l === "click" || l === "preclick") && this._draggableMoved(u)) {
              x = !0;
              break;
            }
            if (u && u.listens(l, !0) && (h && !ol(v, n) || (s.push(u), h)) || v === this._container)
              break;
            v = v.parentNode;
          }
          return !s.length && !x && !h && this.listens(l, !0) && (s = [this]), s;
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
            s === "mousedown" && ql(l), this._fireDOMEvent(n, s);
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
            for (var v = [], x = 0; x < s.length; x++)
              s[x].listens(l, !0) && v.push(s[x]);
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
            for (x = 0; x < h.length; x++)
              if (h[x].fire(l, B, !0), B.originalEvent._stopped || h[x].options.bubblingMouseEvents === !1 && Gt(this._mouseEvents, l) !== -1)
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
          return si(this._mapPane) || new Q(0, 0);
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
          return ae([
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
          var u = this.project(n, l), h = this.getSize().divideBy(2), v = new Lt(u.subtract(h), u.add(h)), x = this._getBoundsOffset(v, s, l);
          return Math.abs(x.x) <= 1 && Math.abs(x.y) <= 1 ? n : this.unproject(u.add(x), l);
        },
        // adjust offset for view to get inside bounds
        _limitOffset: function(n, l) {
          if (!l)
            return n;
          var s = this.getPixelBounds(), u = new Lt(s.min.add(n), s.max.add(n));
          return n.add(this._getBoundsOffset(u, l));
        },
        // returns offset needed for pxBounds to get inside maxBounds at a specified zoom
        _getBoundsOffset: function(n, l, s) {
          var u = ae(
            this.project(l.getNorthEast(), s),
            this.project(l.getSouthWest(), s)
          ), h = u.min.subtract(n.min), v = u.max.subtract(n.max), x = this._rebound(h.x, -v.x), M = this._rebound(h.y, -v.y);
          return new Q(x, M);
        },
        _rebound: function(n, l) {
          return n + l > 0 ? Math.round(n - l) / 2 : Math.max(0, Math.ceil(n)) - Math.max(0, Math.floor(l));
        },
        _limitZoom: function(n) {
          var l = this.getMinZoom(), s = this.getMaxZoom(), u = st.any3d ? this.options.zoomSnap : 1;
          return u && (n = Math.round(n / u) * u), Math.max(l, Math.min(s, n));
        },
        _onPanTransitionStep: function() {
          this.fire("move");
        },
        _onPanTransitionEnd: function() {
          ne(this._mapPane, "leaflet-pan-anim"), this.fire("moveend");
        },
        _tryAnimatedPan: function(n, l) {
          var s = this._getCenterOffset(n)._trunc();
          return (l && l.animate) !== !0 && !this.getSize().contains(s) ? !1 : (this.panBy(s, l), !0);
        },
        _createAnimProxy: function() {
          var n = this._proxy = Pt("div", "leaflet-proxy leaflet-zoom-animated");
          this._panes.mapPane.appendChild(n), this.on("zoomanim", function(l) {
            var s = Ce, u = this._proxy.style[s];
            sn(this._proxy, this.project(l.center, l.zoom), this.getZoomScale(l.zoom, 1)), u === this._proxy.style[s] && this._animatingZoom && this._onZoomTransitionEnd();
          }, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
        },
        _destroyAnimProxy: function() {
          Jt(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
        },
        _animMoveEnd: function() {
          var n = this.getCenter(), l = this.getZoom();
          sn(this._proxy, this.project(n, l), this.getZoomScale(l, 1));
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
          return s.animate !== !0 && !this.getSize().contains(h) ? !1 : (zt(function() {
            this._moveStart(!0, s.noMoveStart || !1)._animateZoom(n, l, !0);
          }, this), !0);
        },
        _animateZoom: function(n, l, s, u) {
          this._mapPane && (s && (this._animatingZoom = !0, this._animateToCenter = n, this._animateToZoom = l, xt(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", {
            center: n,
            zoom: l,
            noUpdate: u
          }), this._tempFireZoomEvent || (this._tempFireZoomEvent = this._zoom !== this._animateToZoom), this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(E(this._onZoomTransitionEnd, this), 250));
        },
        _onZoomTransitionEnd: function() {
          this._animatingZoom && (this._mapPane && ne(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0));
        }
      });
      function Cs(n, l) {
        return new Ot(n, l);
      }
      var tn = _e.extend({
        // @section
        // @aka Control Options
        options: {
          // @option position: String = 'topright'
          // The position of the control (one of the map corners). Possible values are `'topleft'`,
          // `'topright'`, `'bottomleft'` or `'bottomright'`
          position: "topright"
        },
        initialize: function(n) {
          nt(this, n);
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
          return xt(l, "leaflet-control"), s.indexOf("bottom") !== -1 ? u.insertBefore(l, u.firstChild) : u.appendChild(l), this._map.on("unload", this.remove, this), this;
        },
        // @method remove: this
        // Removes the control from the map it is currently active on.
        remove: function() {
          return this._map ? (Jt(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), this._map = null, this) : this;
        },
        _refocusOnMap: function(n) {
          this._map && n && n.screenX > 0 && n.screenY > 0 && this._map.getContainer().focus();
        }
      }), la = function(n) {
        return new tn(n);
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
            var x = l + h + " " + l + v;
            n[h + v] = Pt("div", x, s);
          }
          u("top", "left"), u("top", "right"), u("bottom", "left"), u("bottom", "right");
        },
        _clearControlPos: function() {
          for (var n in this._controlCorners)
            Jt(this._controlCorners[n]);
          Jt(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
        }
      });
      var oa = tn.extend({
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
          nt(this, s), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = !1, this._preventClick = !1;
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
          return tn.prototype.addTo.call(this, n), this._expandIfNotCollapsed();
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
          xt(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
          var n = this._map.getSize().y - (this._container.offsetTop + 50);
          return n < this._section.clientHeight ? (xt(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = n + "px") : ne(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
        },
        // @method collapse(): this
        // Collapse the control container if expanded.
        collapse: function() {
          return ne(this._container, "leaflet-control-layers-expanded"), this;
        },
        _initLayout: function() {
          var n = "leaflet-control-layers", l = this._container = Pt("div", n), s = this.options.collapsed;
          l.setAttribute("aria-haspopup", !0), aa(l), lr(l);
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
            if (this._layers[l] && Z(this._layers[l].layer) === n)
              return this._layers[l];
        },
        _addLayer: function(n, l, s) {
          this._map && n.on("add remove", this._onLayerChange, this), this._layers.push({
            layer: n,
            name: l,
            overlay: s
          }), this.options.sortLayers && this._layers.sort(E(function(u, h) {
            return this.options.sortFunction(u.layer, h.layer, u.name, h.name);
          }, this)), this.options.autoZIndex && n.setZIndex && (this._lastZIndex++, n.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed();
        },
        _update: function() {
          if (!this._container)
            return this;
          Oi(this._baseLayersList), Oi(this._overlaysList), this._layerControlInputs = [];
          var n, l, s, u, h = 0;
          for (s = 0; s < this._layers.length; s++)
            u = this._layers[s], this._addItem(u), l = l || u.overlay, n = n || !u.overlay, h += u.overlay ? 0 : 1;
          return this.options.hideSingleBase && (n = n && h > 1, this._baseLayersList.style.display = n ? "" : "none"), this._separator.style.display = l && n ? "" : "none", this;
        },
        _onLayerChange: function(n) {
          this._handlingClick || this._update();
          var l = this._getLayer(Z(n.target)), s = l.overlay ? n.type === "add" ? "overlayadd" : "overlayremove" : n.type === "add" ? "baselayerchange" : null;
          s && this._map.fire(s, l);
        },
        // IE7 bugs out if you create a radio dynamically, so you have to do it this hacky way (see https://stackoverflow.com/a/119079)
        _createRadioElement: function(n, l) {
          var s = '<input type="radio" class="leaflet-control-layers-selector" name="' + n + '"' + (l ? ' checked="checked"' : "") + "/>", u = document.createElement("div");
          return u.innerHTML = s, u.firstChild;
        },
        _addItem: function(n) {
          var l = document.createElement("label"), s = this._map.hasLayer(n.layer), u;
          n.overlay ? (u = document.createElement("input"), u.type = "checkbox", u.className = "leaflet-control-layers-selector", u.defaultChecked = s) : u = this._createRadioElement("leaflet-base-layers_" + Z(this), s), this._layerControlInputs.push(u), u.layerId = Z(n.layer), pt(u, "click", this._onInputClick, this);
          var h = document.createElement("span");
          h.innerHTML = " " + n.name;
          var v = document.createElement("span");
          l.appendChild(v), v.appendChild(u), v.appendChild(h);
          var x = n.overlay ? this._overlaysList : this._baseLayersList;
          return x.appendChild(l), this._checkDisabledLayers(), l;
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
            Ft(n, "click", Se), l._preventClick = !1;
          });
        }
      }), In = function(n, l, s) {
        return new oa(n, l, s);
      }, rl = tn.extend({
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
          return v.innerHTML = n, v.href = "#", v.title = l, v.setAttribute("role", "button"), v.setAttribute("aria-label", l), aa(v), pt(v, "click", Qn), pt(v, "click", h, this), pt(v, "click", this._refocusOnMap, this), v;
        },
        _updateDisabled: function() {
          var n = this._map, l = "leaflet-disabled";
          ne(this._zoomInButton, l), ne(this._zoomOutButton, l), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), (this._disabled || n._zoom === n.getMinZoom()) && (xt(this._zoomOutButton, l), this._zoomOutButton.setAttribute("aria-disabled", "true")), (this._disabled || n._zoom === n.getMaxZoom()) && (xt(this._zoomInButton, l), this._zoomInButton.setAttribute("aria-disabled", "true"));
        }
      });
      Ot.mergeOptions({
        zoomControl: !0
      }), Ot.addInitHook(function() {
        this.options.zoomControl && (this.zoomControl = new rl(), this.addControl(this.zoomControl));
      });
      var sl = function(n) {
        return new rl(n);
      }, Kn = tn.extend({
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
      }), rr = function(n) {
        return new Kn(n);
      }, Jl = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>', Fl = tn.extend({
        // @section
        // @aka Control.Attribution options
        options: {
          position: "bottomright",
          // @option prefix: String|false = 'Leaflet'
          // The HTML text shown before the attributions. Pass `false` to disable.
          prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + (st.inlineSvg ? Jl + " " : "") + "Leaflet</a>"
        },
        initialize: function(n) {
          nt(this, n), this._attributions = {};
        },
        onAdd: function(n) {
          n.attributionControl = this, this._container = Pt("div", "leaflet-control-attribution"), aa(this._container);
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
        this.options.attributionControl && new Fl().addTo(this);
      });
      var Wl = function(n) {
        return new Fl(n);
      };
      tn.Layers = oa, tn.Zoom = rl, tn.Scale = Kn, tn.Attribution = Fl, la.layers = In, la.zoom = sl, la.scale = rr, la.attribution = Wl;
      var en = _e.extend({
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
      en.addTo = function(n, l) {
        return n.addHandler(l, this), this;
      };
      var Ls = { Events: K }, Le = st.touch ? "touchstart mousedown" : "mousedown", He = ut.extend({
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
          nt(this, u), this._element = n, this._dragStartTarget = l || n, this._preventOutline = s;
        },
        // @method enable()
        // Enables the dragging ability
        enable: function() {
          this._enabled || (pt(this._dragStartTarget, Le, this._onDown, this), this._enabled = !0);
        },
        // @method disable()
        // Disables the dragging ability
        disable: function() {
          this._enabled && (He._dragging === this && this.finishDrag(!0), Ft(this._dragStartTarget, Le, this._onDown, this), this._enabled = !1, this._moved = !1);
        },
        _onDown: function(n) {
          if (this._enabled && (this._moved = !1, !ri(this._element, "leaflet-zoom-anim"))) {
            if (n.touches && n.touches.length !== 1) {
              He._dragging === this && this.finishDrag();
              return;
            }
            if (!(He._dragging || n.shiftKey || n.which !== 1 && n.button !== 1 && !n.touches) && (He._dragging = this, this._preventOutline && ql(this._element), na(), ta(), !this._moving)) {
              this.fire("down");
              var l = n.touches ? n.touches[0] : n, s = Gl(this._element);
              this._startPoint = new Q(l.clientX, l.clientY), this._startPos = si(this._element), this._parentScale = Vl(s);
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
            var l = n.touches && n.touches.length === 1 ? n.touches[0] : n, s = new Q(l.clientX, l.clientY)._subtract(this._startPoint);
            !s.x && !s.y || Math.abs(s.x) + Math.abs(s.y) < this.options.clickTolerance || (s.x /= this._parentScale.x, s.y /= this._parentScale.y, Se(n), this._moved || (this.fire("dragstart"), this._moved = !0, xt(document.body, "leaflet-dragging"), this._lastTarget = n.target || n.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), xt(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(s), this._moving = !0, this._lastEvent = n, this._updatePosition());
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
          ne(document.body, "leaflet-dragging"), this._lastTarget && (ne(this._lastTarget, "leaflet-drag-target"), this._lastTarget = null), Ft(document, "mousemove touchmove", this._onMove, this), Ft(document, "mouseup touchend touchcancel", this._onUp, this), ia(), ll();
          var l = this._moved && this._moving;
          this._moving = !1, He._dragging = !1, l && this.fire("dragend", {
            noInertia: n,
            distance: this._newPos.distanceTo(this._startPos)
          });
        }
      });
      function ul(n, l, s) {
        var u, h = [1, 4, 2, 8], v, x, M, B, G, tt, vt, St;
        for (v = 0, tt = n.length; v < tt; v++)
          n[v]._code = Ci(n[v], l);
        for (M = 0; M < 4; M++) {
          for (vt = h[M], u = [], v = 0, tt = n.length, x = tt - 1; v < tt; x = v++)
            B = n[v], G = n[x], B._code & vt ? G._code & vt || (St = no(G, B, vt, l, s), St._code = Ci(St, l), u.push(St)) : (G._code & vt && (St = no(G, B, vt, l, s), St._code = Ci(St, l), u.push(St)), u.push(B));
          n = u;
        }
        return n;
      }
      function ra(n, l) {
        var s, u, h, v, x, M, B, G, tt;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        hn(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var vt = X([0, 0]), St = y(n), Ne = St.getNorthWest().distanceTo(St.getSouthWest()) * St.getNorthEast().distanceTo(St.getNorthWest());
        Ne < 1700 && (vt = sr(n));
        var ce = n.length, Oe = [];
        for (s = 0; s < ce; s++) {
          var Ie = X(n[s]);
          Oe.push(l.project(X([Ie.lat - vt.lat, Ie.lng - vt.lng])));
        }
        for (M = B = G = 0, s = 0, u = ce - 1; s < ce; u = s++)
          h = Oe[s], v = Oe[u], x = h.y * v.x - v.y * h.x, B += (h.x + v.x) * x, G += (h.y + v.y) * x, M += x * 3;
        M === 0 ? tt = Oe[0] : tt = [B / M, G / M];
        var be = l.unproject($(tt));
        return X([be.lat + vt.lat, be.lng + vt.lng]);
      }
      function sr(n) {
        for (var l = 0, s = 0, u = 0, h = 0; h < n.length; h++) {
          var v = X(n[h]);
          l += v.lat, s += v.lng, u++;
        }
        return X([l / u, s / u]);
      }
      var ur = {
        __proto__: null,
        clipPolygon: ul,
        polygonCenter: ra,
        centroid: sr
      };
      function $l(n, l) {
        if (!l || !n.length)
          return n.slice();
        var s = l * l;
        return n = zc(n, s), n = Ns(n, s), n;
      }
      function sa(n, l, s) {
        return Math.sqrt(cl(n, l, s, !0));
      }
      function to(n, l, s) {
        return cl(n, l, s);
      }
      function Ns(n, l) {
        var s = n.length, u = typeof Uint8Array < "u" ? Uint8Array : Array, h = new u(s);
        h[0] = h[s - 1] = 1, cr(n, h, l, 0, s - 1);
        var v, x = [];
        for (v = 0; v < s; v++)
          h[v] && x.push(n[v]);
        return x;
      }
      function cr(n, l, s, u, h) {
        var v = 0, x, M, B;
        for (M = u + 1; M <= h - 1; M++)
          B = cl(n[M], n[u], n[h], !0), B > v && (x = M, v = B);
        v > s && (l[x] = 1, cr(n, l, s, u, x), cr(n, l, s, x, h));
      }
      function zc(n, l) {
        for (var s = [n[0]], u = 1, h = 0, v = n.length; u < v; u++)
          Ec(n[u], n[h]) > l && (s.push(n[u]), h = u);
        return h < v - 1 && s.push(n[v - 1]), s;
      }
      var Ds;
      function eo(n, l, s, u, h) {
        var v = u ? Ds : Ci(n, s), x = Ci(l, s), M, B, G;
        for (Ds = x; ; ) {
          if (!(v | x))
            return [n, l];
          if (v & x)
            return !1;
          M = v || x, B = no(n, l, M, s, h), G = Ci(B, s), M === v ? (n = B, v = G) : (l = B, x = G);
        }
      }
      function no(n, l, s, u, h) {
        var v = l.x - n.x, x = l.y - n.y, M = u.min, B = u.max, G, tt;
        return s & 8 ? (G = n.x + v * (B.y - n.y) / x, tt = B.y) : s & 4 ? (G = n.x + v * (M.y - n.y) / x, tt = M.y) : s & 2 ? (G = B.x, tt = n.y + x * (B.x - n.x) / v) : s & 1 && (G = M.x, tt = n.y + x * (M.x - n.x) / v), new Q(G, tt, h);
      }
      function Ci(n, l) {
        var s = 0;
        return n.x < l.min.x ? s |= 1 : n.x > l.max.x && (s |= 2), n.y < l.min.y ? s |= 4 : n.y > l.max.y && (s |= 8), s;
      }
      function Ec(n, l) {
        var s = l.x - n.x, u = l.y - n.y;
        return s * s + u * u;
      }
      function cl(n, l, s, u) {
        var h = l.x, v = l.y, x = s.x - h, M = s.y - v, B = x * x + M * M, G;
        return B > 0 && (G = ((n.x - h) * x + (n.y - v) * M) / B, G > 1 ? (h = s.x, v = s.y) : G > 0 && (h += x * G, v += M * G)), x = n.x - h, M = n.y - v, u ? x * x + M * M : new Q(h, v);
      }
      function hn(n) {
        return !ft(n[0]) || typeof n[0][0] != "object" && typeof n[0][0] < "u";
      }
      function fr(n) {
        return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), hn(n);
      }
      function Rs(n, l) {
        var s, u, h, v, x, M, B, G;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        hn(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var tt = X([0, 0]), vt = y(n), St = vt.getNorthWest().distanceTo(vt.getSouthWest()) * vt.getNorthEast().distanceTo(vt.getNorthWest());
        St < 1700 && (tt = sr(n));
        var Ne = n.length, ce = [];
        for (s = 0; s < Ne; s++) {
          var Oe = X(n[s]);
          ce.push(l.project(X([Oe.lat - tt.lat, Oe.lng - tt.lng])));
        }
        for (s = 0, u = 0; s < Ne - 1; s++)
          u += ce[s].distanceTo(ce[s + 1]) / 2;
        if (u === 0)
          G = ce[0];
        else
          for (s = 0, v = 0; s < Ne - 1; s++)
            if (x = ce[s], M = ce[s + 1], h = x.distanceTo(M), v += h, v > u) {
              B = (v - u) / h, G = [
                M.x - B * (M.x - x.x),
                M.y - B * (M.y - x.y)
              ];
              break;
            }
        var Ie = l.unproject($(G));
        return X([Ie.lat + tt.lat, Ie.lng + tt.lng]);
      }
      var Ac = {
        __proto__: null,
        simplify: $l,
        pointToSegmentDistance: sa,
        closestPointOnSegment: to,
        clipSegment: eo,
        _getEdgeIntersection: no,
        _getBitCode: Ci,
        _sqClosestPointOnSegment: cl,
        isFlat: hn,
        _flat: fr,
        polylineCenter: Rs
      }, hr = {
        project: function(n) {
          return new Q(n.lng, n.lat);
        },
        unproject: function(n) {
          return new R(n.y, n.x);
        },
        bounds: new Lt([-180, -90], [180, 90])
      }, dr = {
        R: 6378137,
        R_MINOR: 6356752314245179e-9,
        bounds: new Lt([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]),
        project: function(n) {
          var l = Math.PI / 180, s = this.R, u = n.lat * l, h = this.R_MINOR / s, v = Math.sqrt(1 - h * h), x = v * Math.sin(u), M = Math.tan(Math.PI / 4 - u / 2) / Math.pow((1 - x) / (1 + x), v / 2);
          return u = -s * Math.log(Math.max(M, 1e-10)), new Q(n.lng * l * s, u);
        },
        unproject: function(n) {
          for (var l = 180 / Math.PI, s = this.R, u = this.R_MINOR / s, h = Math.sqrt(1 - u * u), v = Math.exp(-n.y / s), x = Math.PI / 2 - 2 * Math.atan(v), M = 0, B = 0.1, G; M < 15 && Math.abs(B) > 1e-7; M++)
            G = h * Math.sin(x), G = Math.pow((1 - G) / (1 + G), h / 2), B = Math.PI / 2 - 2 * Math.atan(v * G) - x, x += B;
          return new R(x * l, n.x * l / s);
        }
      }, mr = {
        __proto__: null,
        LonLat: hr,
        Mercator: dr,
        SphericalMercator: kt
      }, Oc = _({}, wt, {
        code: "EPSG:3395",
        projection: dr,
        transformation: (function() {
          var n = 0.5 / (Math.PI * dr.R);
          return _t(n, 0.5, -n, 0.5);
        })()
      }), Bs = _({}, wt, {
        code: "EPSG:4326",
        projection: hr,
        transformation: _t(1 / 180, 1, -1 / 180, 0.5)
      }), Mc = _({}, at, {
        projection: hr,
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
      at.Earth = wt, at.EPSG3395 = Oc, at.EPSG3857 = yn, at.EPSG900913 = Xo, at.EPSG4326 = Bs, at.Simple = Mc;
      var dn = ut.extend({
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
          n = n ? ft(n) ? n : [n] : [];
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
          for (var u in this._zoomBoundLayers) {
            var h = this._zoomBoundLayers[u].options;
            n = h.minZoom === void 0 ? n : Math.min(n, h.minZoom), l = h.maxZoom === void 0 ? l : Math.max(l, h.maxZoom);
          }
          this._layersMaxZoom = l === -1 / 0 ? void 0 : l, this._layersMinZoom = n === 1 / 0 ? void 0 : n, s !== this._getZoomSpan() && this.fire("zoomlevelschange"), this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom);
        }
      });
      var ua = dn.extend({
        initialize: function(n, l) {
          nt(this, l), this._layers = {};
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
          return Z(n);
        }
      }), Cc = function(n, l) {
        return new ua(n, l);
      }, Jn = ua.extend({
        addLayer: function(n) {
          return this.hasLayer(n) ? this : (n.addEventParent(this), ua.prototype.addLayer.call(this, n), this.fire("layeradd", { layer: n }));
        },
        removeLayer: function(n) {
          return this.hasLayer(n) ? (n in this._layers && (n = this._layers[n]), n.removeEventParent(this), ua.prototype.removeLayer.call(this, n), this.fire("layerremove", { layer: n })) : this;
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
          var n = new V();
          for (var l in this._layers) {
            var s = this._layers[l];
            n.extend(s.getBounds ? s.getBounds() : s.getLatLng());
          }
          return n;
        }
      }), Lc = function(n, l) {
        return new Jn(n, l);
      }, ca = _e.extend({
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
          nt(this, n);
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
          var h = $(u), v = $(l === "shadow" && s.shadowAnchor || s.iconAnchor || h && h.divideBy(2, !0));
          n.className = "leaflet-marker-" + l + " " + (s.className || ""), v && (n.style.marginLeft = -v.x + "px", n.style.marginTop = -v.y + "px"), h && (n.style.width = h.x + "px", n.style.height = h.y + "px");
        },
        _createImg: function(n, l) {
          return l = l || document.createElement("img"), l.src = n, l;
        },
        _getIconUrl: function(n) {
          return st.retina && this.options[n + "RetinaUrl"] || this.options[n + "Url"];
        }
      });
      function Nc(n) {
        return new ca(n);
      }
      var fl = ca.extend({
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
          return typeof fl.imagePath != "string" && (fl.imagePath = this._detectIconPath()), (this.options.imagePath || fl.imagePath) + ca.prototype._getIconUrl.call(this, n);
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
      }), Us = en.extend({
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
          }, this).enable(), xt(n, "leaflet-marker-draggable");
        },
        removeHooks: function() {
          this._draggable.off({
            dragstart: this._onDragStart,
            predrag: this._onPreDrag,
            drag: this._onDrag,
            dragend: this._onDragEnd
          }, this).disable(), this._marker._icon && ne(this._marker._icon, "leaflet-marker-draggable");
        },
        moved: function() {
          return this._draggable && this._draggable._moved;
        },
        _adjustPan: function(n) {
          var l = this._marker, s = l._map, u = this._marker.options.autoPanSpeed, h = this._marker.options.autoPanPadding, v = si(l._icon), x = s.getPixelBounds(), M = s.getPixelOrigin(), B = ae(
            x.min._subtract(M).add(h),
            x.max._subtract(M).subtract(h)
          );
          if (!B.contains(v)) {
            var G = $(
              (Math.max(B.max.x, v.x) - B.max.x) / (x.max.x - B.max.x) - (Math.min(B.min.x, v.x) - B.min.x) / (x.min.x - B.min.x),
              (Math.max(B.max.y, v.y) - B.max.y) / (x.max.y - B.max.y) - (Math.min(B.min.y, v.y) - B.min.y) / (x.min.y - B.min.y)
            ).multiplyBy(u);
            s.panBy(G, { animate: !1 }), this._draggable._newPos._add(G), this._draggable._startPos._add(G), pe(l._icon, this._draggable._newPos), this._onDrag(n), this._panRequest = zt(this._adjustPan.bind(this, n));
          }
        },
        _onDragStart: function() {
          this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
        },
        _onPreDrag: function(n) {
          this._marker.options.autoPan && (Bt(this._panRequest), this._panRequest = zt(this._adjustPan.bind(this, n)));
        },
        _onDrag: function(n) {
          var l = this._marker, s = l._shadow, u = si(l._icon), h = l._map.layerPointToLatLng(u);
          s && pe(s, u), l._latlng = h, n.latlng = h, n.oldLatLng = this._oldLatLng, l.fire("move", n).fire("drag", n);
        },
        _onDragEnd: function(n) {
          Bt(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", n);
        }
      }), io = dn.extend({
        // @section
        // @aka Marker options
        options: {
          // @option icon: Icon = *
          // Icon instance to use for rendering the marker.
          // See [Icon documentation](#L.Icon) for details on how to customize the marker icon.
          // If not specified, a common instance of `L.Icon.Default` is used.
          icon: new fl(),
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
          nt(this, l), this._latlng = X(n);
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
          return this._latlng = X(n), this.update(), this.fire("move", { oldLatLng: l, latlng: this._latlng });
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
          s !== this._icon && (this._icon && this._removeIcon(), u = !0, n.title && (s.title = n.title), s.tagName === "IMG" && (s.alt = n.alt || "")), xt(s, l), n.keyboard && (s.tabIndex = "0", s.setAttribute("role", "button")), this._icon = s, n.riseOnHover && this.on({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && pt(s, "focus", this._panOnFocus, this);
          var h = n.icon.createShadow(this._shadow), v = !1;
          h !== this._shadow && (this._removeShadow(), v = !0), h && (xt(h, l), h.alt = ""), this._shadow = h, n.opacity < 1 && this._updateOpacity(), u && this.getPane().appendChild(this._icon), this._initInteraction(), h && v && this.getPane(n.shadowPane).appendChild(this._shadow);
        },
        _removeIcon: function() {
          this.options.riseOnHover && this.off({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && Ft(this._icon, "focus", this._panOnFocus, this), Jt(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null;
        },
        _removeShadow: function() {
          this._shadow && Jt(this._shadow), this._shadow = null;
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
          if (this.options.interactive && (xt(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), Us)) {
            var n = this.options.draggable;
            this.dragging && (n = this.dragging.enabled(), this.dragging.disable()), this.dragging = new Us(this), n && this.dragging.enable();
          }
        },
        // @method setOpacity(opacity: Number): this
        // Changes the opacity of the marker.
        setOpacity: function(n) {
          return this.options.opacity = n, this._map && this._updateOpacity(), this;
        },
        _updateOpacity: function() {
          var n = this.options.opacity;
          this._icon && $e(this._icon, n), this._shadow && $e(this._shadow, n);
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
            var l = this.options.icon.options, s = l.iconSize ? $(l.iconSize) : $(0, 0), u = l.iconAnchor ? $(l.iconAnchor) : $(0, 0);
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
      function Dc(n, l) {
        return new io(n, l);
      }
      var ci = dn.extend({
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
          return nt(this, n), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && n && Object.prototype.hasOwnProperty.call(n, "weight") && this._updateBounds()), this;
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
      }), fa = ci.extend({
        // @section
        // @aka CircleMarker options
        options: {
          fill: !0,
          // @option radius: Number = 10
          // Radius of the circle marker, in pixels
          radius: 10
        },
        initialize: function(n, l) {
          nt(this, l), this._latlng = X(n), this._radius = this.options.radius;
        },
        // @method setLatLng(latLng: LatLng): this
        // Sets the position of a circle marker to a new location.
        setLatLng: function(n) {
          var l = this._latlng;
          return this._latlng = X(n), this.redraw(), this.fire("move", { oldLatLng: l, latlng: this._latlng });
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
          var n = this._radius, l = this._radiusY || n, s = this._clickTolerance(), u = [n + s, l + s];
          this._pxBounds = new Lt(this._point.subtract(u), this._point.add(u));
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
      var pr = fa.extend({
        initialize: function(n, l, s) {
          if (typeof l == "number" && (l = _({}, s, { radius: l })), nt(this, l), this._latlng = X(n), isNaN(this.options.radius))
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
          return new V(
            this._map.layerPointToLatLng(this._point.subtract(n)),
            this._map.layerPointToLatLng(this._point.add(n))
          );
        },
        setStyle: ci.prototype.setStyle,
        _project: function() {
          var n = this._latlng.lng, l = this._latlng.lat, s = this._map, u = s.options.crs;
          if (u.distance === wt.distance) {
            var h = Math.PI / 180, v = this._mRadius / wt.R / h, x = s.project([l + v, n]), M = s.project([l - v, n]), B = x.add(M).divideBy(2), G = s.unproject(B).lat, tt = Math.acos((Math.cos(v * h) - Math.sin(l * h) * Math.sin(G * h)) / (Math.cos(l * h) * Math.cos(G * h))) / h;
            (isNaN(tt) || tt === 0) && (tt = v / Math.cos(Math.PI / 180 * l)), this._point = B.subtract(s.getPixelOrigin()), this._radius = isNaN(tt) ? 0 : B.x - s.project([G, n - tt]).x, this._radiusY = B.y - x.y;
          } else {
            var vt = u.unproject(u.project(this._latlng).subtract([this._mRadius, 0]));
            this._point = s.latLngToLayerPoint(this._latlng), this._radius = this._point.x - s.latLngToLayerPoint(vt).x;
          }
          this._updateBounds();
        }
      });
      function Zs(n, l, s) {
        return new pr(n, l, s);
      }
      var Rn = ci.extend({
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
          nt(this, l), this._setLatLngs(n);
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
          for (var l = 1 / 0, s = null, u = cl, h, v, x = 0, M = this._parts.length; x < M; x++)
            for (var B = this._parts[x], G = 1, tt = B.length; G < tt; G++) {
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
          return Rs(this._defaultShape(), this._map.options.crs);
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
          return l = l || this._defaultShape(), n = X(n), l.push(n), this._bounds.extend(n), this.redraw();
        },
        _setLatLngs: function(n) {
          this._bounds = new V(), this._latlngs = this._convertLatLngs(n);
        },
        _defaultShape: function() {
          return hn(this._latlngs) ? this._latlngs : this._latlngs[0];
        },
        // recursively convert latlngs input into actual LatLng instances; calculate bounds along the way
        _convertLatLngs: function(n) {
          for (var l = [], s = hn(n), u = 0, h = n.length; u < h; u++)
            s ? (l[u] = X(n[u]), this._bounds.extend(l[u])) : l[u] = this._convertLatLngs(n[u]);
          return l;
        },
        _project: function() {
          var n = new Lt();
          this._rings = [], this._projectLatlngs(this._latlngs, this._rings, n), this._bounds.isValid() && n.isValid() && (this._rawPxBounds = n, this._updateBounds());
        },
        _updateBounds: function() {
          var n = this._clickTolerance(), l = new Q(n, n);
          this._rawPxBounds && (this._pxBounds = new Lt([
            this._rawPxBounds.min.subtract(l),
            this._rawPxBounds.max.add(l)
          ]));
        },
        // recursively turns latlngs into a set of rings with projected coordinates
        _projectLatlngs: function(n, l, s) {
          var u = n[0] instanceof R, h = n.length, v, x;
          if (u) {
            for (x = [], v = 0; v < h; v++)
              x[v] = this._map.latLngToLayerPoint(n[v]), s.extend(x[v]);
            l.push(x);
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
            var l = this._parts, s, u, h, v, x, M, B;
            for (s = 0, h = 0, v = this._rings.length; s < v; s++)
              for (B = this._rings[s], u = 0, x = B.length; u < x - 1; u++)
                M = eo(B[u], B[u + 1], n, u, !0), M && (l[h] = l[h] || [], l[h].push(M[0]), (M[1] !== B[u + 1] || u === x - 2) && (l[h].push(M[1]), h++));
          }
        },
        // simplify each clipped part of the polyline for performance
        _simplifyPoints: function() {
          for (var n = this._parts, l = this.options.smoothFactor, s = 0, u = n.length; s < u; s++)
            n[s] = $l(n[s], l);
        },
        _update: function() {
          this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath());
        },
        _updatePath: function() {
          this._renderer._updatePoly(this);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n, l) {
          var s, u, h, v, x, M, B = this._clickTolerance();
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (s = 0, v = this._parts.length; s < v; s++)
            for (M = this._parts[s], u = 0, x = M.length, h = x - 1; u < x; h = u++)
              if (!(!l && u === 0) && sa(n, M[h], M[u]) <= B)
                return !0;
          return !1;
        }
      });
      function Hs(n, l) {
        return new Rn(n, l);
      }
      Rn._flat = fr;
      var Li = Rn.extend({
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
          return ra(this._defaultShape(), this._map.options.crs);
        },
        _convertLatLngs: function(n) {
          var l = Rn.prototype._convertLatLngs.call(this, n), s = l.length;
          return s >= 2 && l[0] instanceof R && l[0].equals(l[s - 1]) && l.pop(), l;
        },
        _setLatLngs: function(n) {
          Rn.prototype._setLatLngs.call(this, n), hn(this._latlngs) && (this._latlngs = [this._latlngs]);
        },
        _defaultShape: function() {
          return hn(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0];
        },
        _clipPoints: function() {
          var n = this._renderer._bounds, l = this.options.weight, s = new Q(l, l);
          if (n = new Lt(n.min.subtract(s), n.max.add(s)), this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(n))) {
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
          var l = !1, s, u, h, v, x, M, B, G;
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (v = 0, B = this._parts.length; v < B; v++)
            for (s = this._parts[v], x = 0, G = s.length, M = G - 1; x < G; M = x++)
              u = s[x], h = s[M], u.y > n.y != h.y > n.y && n.x < (h.x - u.x) * (n.y - u.y) / (h.y - u.y) + u.x && (l = !l);
          return l || Rn.prototype._containsPoint.call(this, n, !0);
        }
      });
      function js(n, l) {
        return new Li(n, l);
      }
      var Xe = Jn.extend({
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
          nt(this, l), this._layers = {}, n && this.addData(n);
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
          var x = ao(n, v);
          return x ? (x.feature = oo(n), x.defaultOptions = x.options, this.resetStyle(x), v.onEachFeature && v.onEachFeature(n, x), this.addLayer(x)) : this;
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
      function ao(n, l) {
        var s = n.type === "Feature" ? n.geometry : n, u = s ? s.coordinates : null, h = [], v = l && l.pointToLayer, x = l && l.coordsToLatLng || gr, M, B, G, tt;
        if (!u && !s)
          return null;
        switch (s.type) {
          case "Point":
            return M = x(u), ks(v, n, M, l);
          case "MultiPoint":
            for (G = 0, tt = u.length; G < tt; G++)
              M = x(u[G]), h.push(ks(v, n, M, l));
            return new Jn(h);
          case "LineString":
          case "MultiLineString":
            return B = dl(u, s.type === "LineString" ? 0 : 1, x), new Rn(B, l);
          case "Polygon":
          case "MultiPolygon":
            return B = dl(u, s.type === "Polygon" ? 1 : 2, x), new Li(B, l);
          case "GeometryCollection":
            for (G = 0, tt = s.geometries.length; G < tt; G++) {
              var vt = ao({
                geometry: s.geometries[G],
                type: "Feature",
                properties: n.properties
              }, l);
              vt && h.push(vt);
            }
            return new Jn(h);
          case "FeatureCollection":
            for (G = 0, tt = s.features.length; G < tt; G++) {
              var St = ao(s.features[G], l);
              St && h.push(St);
            }
            return new Jn(h);
          default:
            throw new Error("Invalid GeoJSON object.");
        }
      }
      function ks(n, l, s, u) {
        return n ? n(l, s) : new io(s, u && u.markersInheritOptions && u);
      }
      function gr(n) {
        return new R(n[1], n[0], n[2]);
      }
      function dl(n, l, s) {
        for (var u = [], h = 0, v = n.length, x; h < v; h++)
          x = l ? dl(n[h], l - 1, s) : (s || gr)(n[h]), u.push(x);
        return u;
      }
      function lo(n, l) {
        return n = X(n), n.alt !== void 0 ? [j(n.lng, l), j(n.lat, l), j(n.alt, l)] : [j(n.lng, l), j(n.lat, l)];
      }
      function fi(n, l, s, u) {
        for (var h = [], v = 0, x = n.length; v < x; v++)
          h.push(l ? fi(n[v], hn(n[v]) ? 0 : l - 1, s, u) : lo(n[v], u));
        return !l && s && h.length > 0 && h.push(h[0].slice()), h;
      }
      function Bn(n, l) {
        return n.feature ? _({}, n.feature, { geometry: l }) : oo(l);
      }
      function oo(n) {
        return n.type === "Feature" || n.type === "FeatureCollection" ? n : {
          type: "Feature",
          properties: {},
          geometry: n
        };
      }
      var ha = {
        toGeoJSON: function(n) {
          return Bn(this, {
            type: "Point",
            coordinates: lo(this.getLatLng(), n)
          });
        }
      };
      io.include(ha), pr.include(ha), fa.include(ha), Rn.include({
        toGeoJSON: function(n) {
          var l = !hn(this._latlngs), s = fi(this._latlngs, l ? 1 : 0, !1, n);
          return Bn(this, {
            type: (l ? "Multi" : "") + "LineString",
            coordinates: s
          });
        }
      }), Li.include({
        toGeoJSON: function(n) {
          var l = !hn(this._latlngs), s = l && !hn(this._latlngs[0]), u = fi(this._latlngs, s ? 2 : l ? 1 : 0, !0, n);
          return l || (u = [u]), Bn(this, {
            type: (s ? "Multi" : "") + "Polygon",
            coordinates: u
          });
        }
      }), ua.include({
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
                var x = oo(v);
                x.type === "FeatureCollection" ? u.push.apply(u, x.features) : u.push(x);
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
      function vr(n, l) {
        return new Xe(n, l);
      }
      var Ps = vr, da = dn.extend({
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
          this._url = n, this._bounds = y(l), nt(this, s);
        },
        onAdd: function() {
          this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (xt(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset();
        },
        onRemove: function() {
          Jt(this._image), this.options.interactive && this.removeInteractiveTarget(this._image);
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
          return this._map && rn(this._image), this;
        },
        // @method setUrl(url: String): this
        // Changes the URL of the image.
        setUrl: function(n) {
          return this._url = n, this._image && (this._image.src = n), this;
        },
        // @method setBounds(bounds: LatLngBounds): this
        // Update the bounds that this ImageOverlay covers
        setBounds: function(n) {
          return this._bounds = y(n), this._map && this._reset(), this;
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
          if (xt(l, "leaflet-image-layer"), this._zoomAnimated && xt(l, "leaflet-zoom-animated"), this.options.className && xt(l, this.options.className), l.onselectstart = w, l.onmousemove = w, l.onload = E(this.fire, this, "load"), l.onerror = E(this._overlayOnError, this, "error"), (this.options.crossOrigin || this.options.crossOrigin === "") && (l.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), n) {
            this._url = l.src;
            return;
          }
          l.src = this._url, l.alt = this.options.alt;
        },
        _animateZoom: function(n) {
          var l = this._map.getZoomScale(n.zoom), s = this._map._latLngBoundsToNewLayerBounds(this._bounds, n.zoom, n.center).min;
          sn(this._image, s, l);
        },
        _reset: function() {
          var n = this._image, l = new Lt(
            this._map.latLngToLayerPoint(this._bounds.getNorthWest()),
            this._map.latLngToLayerPoint(this._bounds.getSouthEast())
          ), s = l.getSize();
          pe(n, l.min), n.style.width = s.x + "px", n.style.height = s.y + "px";
        },
        _updateOpacity: function() {
          $e(this._image, this.options.opacity);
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
      }), _r = function(n, l, s) {
        return new da(n, l, s);
      }, yr = da.extend({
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
          if (xt(l, "leaflet-image-layer"), this._zoomAnimated && xt(l, "leaflet-zoom-animated"), this.options.className && xt(l, this.options.className), l.onselectstart = w, l.onmousemove = w, l.onloadeddata = E(this.fire, this, "load"), n) {
            for (var s = l.getElementsByTagName("source"), u = [], h = 0; h < s.length; h++)
              u.push(s[h].src);
            this._url = s.length > 0 ? u : [l.src];
            return;
          }
          ft(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(l.style, "objectFit") && (l.style.objectFit = "fill"), l.autoplay = !!this.options.autoplay, l.loop = !!this.options.loop, l.muted = !!this.options.muted, l.playsInline = !!this.options.playsInline;
          for (var v = 0; v < this._url.length; v++) {
            var x = Pt("source");
            x.src = this._url[v], l.appendChild(x);
          }
        }
        // @method getElement(): HTMLVideoElement
        // Returns the instance of [`HTMLVideoElement`](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement)
        // used by this overlay.
      });
      function qs(n, l, s) {
        return new yr(n, l, s);
      }
      var br = da.extend({
        _initImage: function() {
          var n = this._image = this._url;
          xt(n, "leaflet-image-layer"), this._zoomAnimated && xt(n, "leaflet-zoom-animated"), this.options.className && xt(n, this.options.className), n.onselectstart = w, n.onmousemove = w;
        }
        // @method getElement(): SVGElement
        // Returns the instance of [`SVGElement`](https://developer.mozilla.org/docs/Web/API/SVGElement)
        // used by this overlay.
      });
      function Rc(n, l, s) {
        return new br(n, l, s);
      }
      var Un = dn.extend({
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
          n && (n instanceof R || ft(n)) ? (this._latlng = X(n), nt(this, l)) : (nt(this, n), this._source = l), this.options.content && (this._content = this.options.content);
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
          this._zoomAnimated = n._zoomAnimated, this._container || this._initLayout(), n._fadeAnimated && $e(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), n._fadeAnimated && $e(this._container, 1), this.bringToFront(), this.options.interactive && (xt(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
        },
        onRemove: function(n) {
          n._fadeAnimated ? ($e(this._container, 0), this._removeTimeout = setTimeout(E(Jt, void 0, this._container), 200)) : Jt(this._container), this.options.interactive && (ne(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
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
          return this._latlng = X(n), this._map && (this._updatePosition(), this._adjustPan()), this;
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
          return this._map && rn(this._container), this;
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
            var n = this._map.latLngToLayerPoint(this._latlng), l = $(this.options.offset), s = this._getAnchor();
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
      }), dn.include({
        _initOverlay: function(n, l, s, u) {
          var h = s;
          return h instanceof n ? (nt(h, u), h._source = this) : (h = l && !u ? l : new n(u, this), h.setContent(s)), h;
        }
      });
      var ro = Un.extend({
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
          Un.prototype.onAdd.call(this, n), n.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, !0), this._source instanceof ci || this._source.on("preclick", fn));
        },
        onRemove: function(n) {
          Un.prototype.onRemove.call(this, n), n.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, !0), this._source instanceof ci || this._source.off("preclick", fn));
        },
        getEvents: function() {
          var n = Un.prototype.getEvents.call(this);
          return (this.options.closeOnClick !== void 0 ? this.options.closeOnClick : this._map.options.closePopupOnClick) && (n.preclick = this.close), this.options.keepInView && (n.moveend = this._adjustPan), n;
        },
        _initLayout: function() {
          var n = "leaflet-popup", l = this._container = Pt(
            "div",
            n + " " + (this.options.className || "") + " leaflet-zoom-animated"
          ), s = this._wrapper = Pt("div", n + "-content-wrapper", l);
          if (this._contentNode = Pt("div", n + "-content", s), aa(l), lr(this._contentNode), pt(l, "contextmenu", fn), this._tipContainer = Pt("div", n + "-tip-container", l), this._tip = Pt("div", n + "-tip", this._tipContainer), this.options.closeButton) {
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
          h && u > h ? (l.height = h + "px", xt(n, v)) : ne(n, v), this._containerWidth = this._container.offsetWidth;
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
            var n = this._map, l = parseInt(il(this._container, "marginBottom"), 10) || 0, s = this._container.offsetHeight + l, u = this._containerWidth, h = new Q(this._containerLeft, -s - this._containerBottom);
            h._add(si(this._container));
            var v = n.layerPointToContainerPoint(h), x = $(this.options.autoPanPadding), M = $(this.options.autoPanPaddingTopLeft || x), B = $(this.options.autoPanPaddingBottomRight || x), G = n.getSize(), tt = 0, vt = 0;
            v.x + u + B.x > G.x && (tt = v.x + u - G.x + B.x), v.x - tt - M.x < 0 && (tt = v.x - M.x), v.y + s + B.y > G.y && (vt = v.y + s - G.y + B.y), v.y - vt - M.y < 0 && (vt = v.y - M.y), (tt || vt) && (this.options.keepInView && (this._autopanning = !0), n.fire("autopanstart").panBy([tt, vt]));
          }
        },
        _getAnchor: function() {
          return $(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
        }
      }), Bc = function(n, l) {
        return new ro(n, l);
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
          return this._initOverlay(ro, n, l, s).openOn(this), this;
        },
        // @method closePopup(popup?: Popup): this
        // Closes the popup previously opened with [openPopup](#map-openpopup) (or the given one).
        closePopup: function(n) {
          return n = arguments.length ? n : this._popup, n && n.close(), this;
        }
      }), dn.include({
        // @method bindPopup(content: String|HTMLElement|Function|Popup, options?: Popup options): this
        // Binds a popup to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindPopup: function(n, l) {
          return this._popup = this._initOverlay(ro, this._popup, n, l), this._popupHandlersAdded || (this.on({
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
      var so = Un.extend({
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
          this._contentNode = this._container = Pt("div", l), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + Z(this));
        },
        _updateLayout: function() {
        },
        _adjustPan: function() {
        },
        _setPosition: function(n) {
          var l, s, u = this._map, h = this._container, v = u.latLngToContainerPoint(u.getCenter()), x = u.layerPointToContainerPoint(n), M = this.options.direction, B = h.offsetWidth, G = h.offsetHeight, tt = $(this.options.offset), vt = this._getAnchor();
          M === "top" ? (l = B / 2, s = G) : M === "bottom" ? (l = B / 2, s = 0) : M === "center" ? (l = B / 2, s = G / 2) : M === "right" ? (l = 0, s = G / 2) : M === "left" ? (l = B, s = G / 2) : x.x < v.x ? (M = "right", l = 0, s = G / 2) : (M = "left", l = B + (tt.x + vt.x) * 2, s = G / 2), n = n.subtract($(l, s, !0)).add(tt).add(vt), ne(h, "leaflet-tooltip-right"), ne(h, "leaflet-tooltip-left"), ne(h, "leaflet-tooltip-top"), ne(h, "leaflet-tooltip-bottom"), xt(h, "leaflet-tooltip-" + M), pe(h, n);
        },
        _updatePosition: function() {
          var n = this._map.latLngToLayerPoint(this._latlng);
          this._setPosition(n);
        },
        setOpacity: function(n) {
          this.options.opacity = n, this._container && $e(this._container, n);
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center);
          this._setPosition(l);
        },
        _getAnchor: function() {
          return $(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
        }
      }), nn = function(n, l) {
        return new so(n, l);
      };
      Ot.include({
        // @method openTooltip(tooltip: Tooltip): this
        // Opens the specified tooltip.
        // @alternative
        // @method openTooltip(content: String|HTMLElement, latlng: LatLng, options?: Tooltip options): this
        // Creates a tooltip with the specified content and options and open it.
        openTooltip: function(n, l, s) {
          return this._initOverlay(so, n, l, s).openOn(this), this;
        },
        // @method closeTooltip(tooltip: Tooltip): this
        // Closes the tooltip given as parameter.
        closeTooltip: function(n) {
          return n.close(), this;
        }
      }), dn.include({
        // @method bindTooltip(content: String|HTMLElement|Function|Tooltip, options?: Tooltip options): this
        // Binds a tooltip to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindTooltip: function(n, l) {
          return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(so, this._tooltip, n, l), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this;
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
      var ma = ca.extend({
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
            var u = $(s.bgPos);
            l.style.backgroundPosition = -u.x + "px " + -u.y + "px";
          }
          return this._setIconStyles(l, "icon"), l;
        },
        createShadow: function() {
          return null;
        }
      });
      function xr(n) {
        return new ma(n);
      }
      ca.Default = fl;
      var pa = dn.extend({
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
          updateWhenIdle: st.mobile,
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
          nt(this, n);
        },
        onAdd: function() {
          this._initContainer(), this._levels = {}, this._tiles = {}, this._resetView();
        },
        beforeAdd: function(n) {
          n._addZoomLimit(this);
        },
        onRemove: function(n) {
          this._removeAllTiles(), Jt(this._container), n._removeZoomLimit(this), this._container = null, this._tileZoom = void 0;
        },
        // @method bringToFront: this
        // Brings the tile layer to the top of all tile layers.
        bringToFront: function() {
          return this._map && (Xn(this._container), this._setAutoZIndex(Math.max)), this;
        },
        // @method bringToBack: this
        // Brings the tile layer to the bottom of all tile layers.
        bringToBack: function() {
          return this._map && (rn(this._container), this._setAutoZIndex(Math.min)), this;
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
          return this.options.updateWhenIdle || (this._onMove || (this._onMove = H(this._onMoveEnd, this.options.updateInterval, this)), n.move = this._onMove), this._zoomAnimated && (n.zoomanim = this._animateZoom), n;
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
          return n instanceof Q ? n : new Q(n, n);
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
          if (this._map && !st.ielt9) {
            $e(this._container, this.options.opacity);
            var n = +/* @__PURE__ */ new Date(), l = !1, s = !1;
            for (var u in this._tiles) {
              var h = this._tiles[u];
              if (!(!h.current || !h.loaded)) {
                var v = Math.min(1, (n - h.loaded) / 200);
                $e(h.el, v), v < 1 ? l = !0 : (h.active ? s = !0 : this._onOpaqueTile(h), h.active = !0);
              }
            }
            s && !this._noPrune && this._pruneTiles(), l && (Bt(this._fadeFrame), this._fadeFrame = zt(this._updateOpacity, this));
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
              s = Number(s), this._levels[s].el.children.length || s === n ? (this._levels[s].el.style.zIndex = l - Math.abs(n - s), this._onUpdateLevel(s)) : (Jt(this._levels[s].el), this._removeTilesAtZoom(s), this._onRemoveLevel(s), delete this._levels[s]);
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
            Jt(this._levels[n].el), this._onRemoveLevel(Number(n)), delete this._levels[n];
          this._removeAllTiles(), this._tileZoom = void 0;
        },
        _retainParent: function(n, l, s, u) {
          var h = Math.floor(n / 2), v = Math.floor(l / 2), x = s - 1, M = new Q(+h, +v);
          M.z = +x;
          var B = this._tileCoordsToKey(M), G = this._tiles[B];
          return G && G.active ? (G.retain = !0, !0) : (G && G.loaded && (G.retain = !0), x > u ? this._retainParent(h, v, x, u) : !1);
        },
        _retainChildren: function(n, l, s, u) {
          for (var h = 2 * n; h < 2 * n + 2; h++)
            for (var v = 2 * l; v < 2 * l + 2; v++) {
              var x = new Q(h, v);
              x.z = s + 1;
              var M = this._tileCoordsToKey(x), B = this._tiles[M];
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
          st.any3d ? sn(n.el, h, u) : pe(n.el, h);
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
          return new Lt(h.subtract(v), h.add(v));
        },
        // Private method to load tiles in the grid's active zoom level according to map bounds
        _update: function(n) {
          var l = this._map;
          if (l) {
            var s = this._clampZoom(l.getZoom());
            if (n === void 0 && (n = l.getCenter()), this._tileZoom !== void 0) {
              var u = this._getTiledPixelBounds(n), h = this._pxBoundsToTileRange(u), v = h.getCenter(), x = [], M = this.options.keepBuffer, B = new Lt(
                h.getBottomLeft().subtract([M, -M]),
                h.getTopRight().add([M, -M])
              );
              if (!(isFinite(h.min.x) && isFinite(h.min.y) && isFinite(h.max.x) && isFinite(h.max.y)))
                throw new Error("Attempted to load an infinite number of tiles");
              for (var G in this._tiles) {
                var tt = this._tiles[G].coords;
                (tt.z !== this._tileZoom || !B.contains(new Q(tt.x, tt.y))) && (this._tiles[G].current = !1);
              }
              if (Math.abs(s - this._tileZoom) > 1) {
                this._setView(n, s);
                return;
              }
              for (var vt = h.min.y; vt <= h.max.y; vt++)
                for (var St = h.min.x; St <= h.max.x; St++) {
                  var Ne = new Q(St, vt);
                  if (Ne.z = this._tileZoom, !!this._isValidTile(Ne)) {
                    var ce = this._tiles[this._tileCoordsToKey(Ne)];
                    ce ? ce.current = !0 : x.push(Ne);
                  }
                }
              if (x.sort(function(Ie, be) {
                return Ie.distanceTo(v) - be.distanceTo(v);
              }), x.length !== 0) {
                this._loading || (this._loading = !0, this.fire("loading"));
                var Oe = document.createDocumentFragment();
                for (St = 0; St < x.length; St++)
                  this._addTile(x[St], Oe);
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
          return y(this.options.bounds).overlaps(u);
        },
        _keyToBounds: function(n) {
          return this._tileCoordsToBounds(this._keyToTileCoords(n));
        },
        _tileCoordsToNwSe: function(n) {
          var l = this._map, s = this.getTileSize(), u = n.scaleBy(s), h = u.add(s), v = l.unproject(u, n.z), x = l.unproject(h, n.z);
          return [v, x];
        },
        // converts tile coordinates to its geographical bounds
        _tileCoordsToBounds: function(n) {
          var l = this._tileCoordsToNwSe(n), s = new V(l[0], l[1]);
          return this.options.noWrap || (s = this._map.wrapLatLngBounds(s)), s;
        },
        // converts tile coordinates to key for the tile cache
        _tileCoordsToKey: function(n) {
          return n.x + ":" + n.y + ":" + n.z;
        },
        // converts tile cache key to coordinates
        _keyToTileCoords: function(n) {
          var l = n.split(":"), s = new Q(+l[0], +l[1]);
          return s.z = +l[2], s;
        },
        _removeTile: function(n) {
          var l = this._tiles[n];
          l && (Jt(l.el), delete this._tiles[n], this.fire("tileunload", {
            tile: l.el,
            coords: this._keyToTileCoords(n)
          }));
        },
        _initTile: function(n) {
          xt(n, "leaflet-tile");
          var l = this.getTileSize();
          n.style.width = l.x + "px", n.style.height = l.y + "px", n.onselectstart = w, n.onmousemove = w, st.ielt9 && this.options.opacity < 1 && $e(n, this.options.opacity);
        },
        _addTile: function(n, l) {
          var s = this._getTilePos(n), u = this._tileCoordsToKey(n), h = this.createTile(this._wrapCoords(n), E(this._tileReady, this, n));
          this._initTile(h), this.createTile.length < 2 && zt(E(this._tileReady, this, n, null, h)), pe(h, s), this._tiles[u] = {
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
          s = this._tiles[u], s && (s.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? ($e(s.el, 0), Bt(this._fadeFrame), this._fadeFrame = zt(this._updateOpacity, this)) : (s.active = !0, this._pruneTiles()), l || (xt(s.el, "leaflet-tile-loaded"), this.fire("tileload", {
            tile: s.el,
            coords: n
          })), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), st.ielt9 || !this._map._fadeAnimated ? zt(this._pruneTiles, this) : setTimeout(E(this._pruneTiles, this), 250)));
        },
        _getTilePos: function(n) {
          return n.scaleBy(this.getTileSize()).subtract(this._level.origin);
        },
        _wrapCoords: function(n) {
          var l = new Q(
            this._wrapX ? P(n.x, this._wrapX) : n.x,
            this._wrapY ? P(n.y, this._wrapY) : n.y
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
      function Ys(n) {
        return new pa(n);
      }
      var Ni = pa.extend({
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
          this._url = n, l = nt(this, l), l.detectRetina && st.retina && l.maxZoom > 0 ? (l.tileSize = Math.floor(l.tileSize / 2), l.zoomReverse ? (l.zoomOffset--, l.minZoom = Math.min(l.maxZoom, l.minZoom + 1)) : (l.zoomOffset++, l.maxZoom = Math.max(l.minZoom, l.maxZoom - 1)), l.minZoom = Math.max(0, l.minZoom)) : l.zoomReverse ? l.minZoom = Math.min(l.maxZoom, l.minZoom) : l.maxZoom = Math.max(l.minZoom, l.maxZoom), typeof l.subdomains == "string" && (l.subdomains = l.subdomains.split("")), this.on("tileunload", this._onTileRemove);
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
          return pt(s, "load", E(this._tileOnLoad, this, l, s)), pt(s, "error", E(this._tileOnError, this, l, s)), (this.options.crossOrigin || this.options.crossOrigin === "") && (s.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (s.referrerPolicy = this.options.referrerPolicy), s.alt = "", s.src = this.getTileUrl(n), s;
        },
        // @section Extension methods
        // @uninheritable
        // Layers extending `TileLayer` might reimplement the following method.
        // @method getTileUrl(coords: Object): String
        // Called only internally, returns the URL for a tile given its coordinates.
        // Classes extending `TileLayer` can override this function to provide custom tile URL naming schemes.
        getTileUrl: function(n) {
          var l = {
            r: st.retina ? "@2x" : "",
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
          st.ielt9 ? setTimeout(E(n, this, null, l), 0) : n(null, l);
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
              l.src = Qt;
              var s = this._tiles[n].coords;
              Jt(l), delete this._tiles[n], this.fire("tileabort", {
                tile: l,
                coords: s
              });
            }
        },
        _removeTile: function(n) {
          var l = this._tiles[n];
          if (l)
            return l.el.setAttribute("src", Qt), pa.prototype._removeTile.call(this, n);
        },
        _tileReady: function(n, l, s) {
          if (!(!this._map || s && s.getAttribute("src") === Qt))
            return pa.prototype._tileReady.call(this, n, l, s);
        }
      });
      function Sr(n, l) {
        return new Ni(n, l);
      }
      var uo = Ni.extend({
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
          l = nt(this, l);
          var h = l.detectRetina && st.retina ? 2 : 1, v = this.getTileSize();
          s.width = v.x * h, s.height = v.y * h, this.wmsParams = s;
        },
        onAdd: function(n) {
          this._crs = this.options.crs || n.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
          var l = this._wmsVersion >= 1.3 ? "crs" : "srs";
          this.wmsParams[l] = this._crs.code, Ni.prototype.onAdd.call(this, n);
        },
        getTileUrl: function(n) {
          var l = this._tileCoordsToNwSe(n), s = this._crs, u = ae(s.project(l[0]), s.project(l[1])), h = u.min, v = u.max, x = (this._wmsVersion >= 1.3 && this._crs === Bs ? [h.y, h.x, v.y, v.x] : [h.x, h.y, v.x, v.y]).join(","), M = Ni.prototype.getTileUrl.call(this, n);
          return M + et(this.wmsParams, M, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + x;
        },
        // @method setParams(params: Object, noRedraw?: Boolean): this
        // Merges an object with the new parameters and re-requests tiles on the current screen (unless `noRedraw` was set to true).
        setParams: function(n, l) {
          return _(this.wmsParams, n), l || this.redraw(), this;
        }
      });
      function Uc(n, l) {
        return new uo(n, l);
      }
      Ni.WMS = uo, Sr.wms = Uc;
      var Qe = dn.extend({
        // @section
        // @aka Renderer options
        options: {
          // @option padding: Number = 0.1
          // How much to extend the clip area around the map view (relative to its size)
          // e.g. 0.1 would be 10% of map view in each direction
          padding: 0.1
        },
        initialize: function(n) {
          nt(this, n), Z(this), this._layers = this._layers || {};
        },
        onAdd: function() {
          this._container || (this._initContainer(), xt(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this);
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
          st.any3d ? sn(this._container, v, s) : pe(this._container, v);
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
      }), co = Qe.extend({
        // @section
        // @aka Canvas options
        options: {
          // @option tolerance: Number = 0
          // How much to extend the click tolerance around a path/object on the map.
          tolerance: 0
        },
        getEvents: function() {
          var n = Qe.prototype.getEvents.call(this);
          return n.viewprereset = this._onViewPreReset, n;
        },
        _onViewPreReset: function() {
          this._postponeUpdatePaths = !0;
        },
        onAdd: function() {
          Qe.prototype.onAdd.call(this), this._draw();
        },
        _initContainer: function() {
          var n = this._container = document.createElement("canvas");
          pt(n, "mousemove", this._onMouseMove, this), pt(n, "click dblclick mousedown mouseup contextmenu", this._onClick, this), pt(n, "mouseout", this._handleMouseOut, this), n._leaflet_disable_events = !0, this._ctx = n.getContext("2d");
        },
        _destroyContainer: function() {
          Bt(this._redrawRequest), delete this._ctx, Jt(this._container), Ft(this._container), delete this._container;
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
            Qe.prototype._update.call(this);
            var n = this._bounds, l = this._container, s = n.getSize(), u = st.retina ? 2 : 1;
            pe(l, n.min), l.width = u * s.x, l.height = u * s.y, l.style.width = s.x + "px", l.style.height = s.y + "px", st.retina && this._ctx.scale(2, 2), this._ctx.translate(-n.min.x, -n.min.y), this.fire("update");
          }
        },
        _reset: function() {
          Qe.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths());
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
          var l = n._order, s = l.next, u = l.prev;
          s ? s.prev = u : this._drawLast = u, u ? u.next = s : this._drawFirst = s, delete n._order, delete this._layers[Z(n)], this._requestRedraw(n);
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
          this._map && (this._extendRedrawBounds(n), this._redrawRequest = this._redrawRequest || zt(this._redraw, this));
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
          for (var u = this._drawFirst; u; u = u.next)
            n = u.layer, (!l || n._pxBounds && n._pxBounds.intersects(l)) && n._updatePath();
          this._drawing = !1, this._ctx.restore();
        },
        _updatePoly: function(n, l) {
          if (this._drawing) {
            var s, u, h, v, x = n._parts, M = x.length, B = this._ctx;
            if (M) {
              for (B.beginPath(), s = 0; s < M; s++) {
                for (u = 0, h = x[s].length; u < h; u++)
                  v = x[s][u], B[u ? "lineTo" : "moveTo"](v.x, v.y);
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
          l && (ne(this._container, "leaflet-interactive"), this._fireEvent([l], n, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = !1);
        },
        _handleMouseHover: function(n, l) {
          if (!this._mouseHoverThrottled) {
            for (var s, u, h = this._drawFirst; h; h = h.next)
              s = h.layer, s.options.interactive && s._containsPoint(l) && (u = s);
            u !== this._hoveredLayer && (this._handleMouseOut(n), u && (xt(this._container, "leaflet-interactive"), this._fireEvent([u], n, "mouseover"), this._hoveredLayer = u)), this._fireEvent(this._hoveredLayer ? [this._hoveredLayer] : !1, n), this._mouseHoverThrottled = !0, setTimeout(E(function() {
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
      function ga(n) {
        return st.canvas ? new co(n) : null;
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
      })(), Gs = {
        _initContainer: function() {
          this._container = Pt("div", "leaflet-vml-container");
        },
        _update: function() {
          this._map._animatingZoom || (Qe.prototype._update.call(this), this.fire("update"));
        },
        _initPath: function(n) {
          var l = n._container = Di("shape");
          xt(l, "leaflet-vml-shape " + (this.options.className || "")), l.coordsize = "1 1", n._path = Di("path"), l.appendChild(n._path), this._updateStyle(n), this._layers[Z(n)] = n;
        },
        _addPath: function(n) {
          var l = n._container;
          this._container.appendChild(l), n.options.interactive && n.addInteractiveTarget(l);
        },
        _removePath: function(n) {
          var l = n._container;
          Jt(l), n.removeInteractiveTarget(l), delete this._layers[Z(n)];
        },
        _updateStyle: function(n) {
          var l = n._stroke, s = n._fill, u = n.options, h = n._container;
          h.stroked = !!u.stroke, h.filled = !!u.fill, u.stroke ? (l || (l = n._stroke = Di("stroke")), h.appendChild(l), l.weight = u.weight + "px", l.color = u.color, l.opacity = u.opacity, u.dashArray ? l.dashStyle = ft(u.dashArray) ? u.dashArray.join(" ") : u.dashArray.replace(/( *, *)/g, " ") : l.dashStyle = "", l.endcap = u.lineCap.replace("butt", "flat"), l.joinstyle = u.lineJoin) : l && (h.removeChild(l), n._stroke = null), u.fill ? (s || (s = n._fill = Di("fill")), h.appendChild(s), s.color = u.fillColor || u.color, s.opacity = u.fillOpacity) : s && (h.removeChild(s), n._fill = null);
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
          rn(n._container);
        }
      }, Zn = st.vml ? Di : Ei, Hn = Qe.extend({
        _initContainer: function() {
          this._container = Zn("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = Zn("g"), this._container.appendChild(this._rootGroup);
        },
        _destroyContainer: function() {
          Jt(this._container), Ft(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
        },
        _update: function() {
          if (!(this._map._animatingZoom && this._bounds)) {
            Qe.prototype._update.call(this);
            var n = this._bounds, l = n.getSize(), s = this._container;
            (!this._svgSize || !this._svgSize.equals(l)) && (this._svgSize = l, s.setAttribute("width", l.x), s.setAttribute("height", l.y)), pe(s, n.min), s.setAttribute("viewBox", [n.min.x, n.min.y, l.x, l.y].join(" ")), this.fire("update");
          }
        },
        // methods below are called by vector layers implementations
        _initPath: function(n) {
          var l = n._path = Zn("path");
          n.options.className && xt(l, n.options.className), n.options.interactive && xt(l, "leaflet-interactive"), this._updateStyle(n), this._layers[Z(n)] = n;
        },
        _addPath: function(n) {
          this._rootGroup || this._initContainer(), this._rootGroup.appendChild(n._path), n.addInteractiveTarget(n._path);
        },
        _removePath: function(n) {
          Jt(n._path), n.removeInteractiveTarget(n._path), delete this._layers[Z(n)];
        },
        _updatePath: function(n) {
          n._project(), n._update();
        },
        _updateStyle: function(n) {
          var l = n._path, s = n.options;
          l && (s.stroke ? (l.setAttribute("stroke", s.color), l.setAttribute("stroke-opacity", s.opacity), l.setAttribute("stroke-width", s.weight), l.setAttribute("stroke-linecap", s.lineCap), l.setAttribute("stroke-linejoin", s.lineJoin), s.dashArray ? l.setAttribute("stroke-dasharray", s.dashArray) : l.removeAttribute("stroke-dasharray"), s.dashOffset ? l.setAttribute("stroke-dashoffset", s.dashOffset) : l.removeAttribute("stroke-dashoffset")) : l.setAttribute("stroke", "none"), s.fill ? (l.setAttribute("fill", s.fillColor || s.color), l.setAttribute("fill-opacity", s.fillOpacity), l.setAttribute("fill-rule", s.fillRule || "evenodd")) : l.setAttribute("fill", "none"));
        },
        _updatePoly: function(n, l) {
          this._setPath(n, bn(n._parts, l));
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
          rn(n._path);
        }
      });
      st.vml && Hn.include(Gs);
      function fo(n) {
        return st.svg || st.vml ? new Hn(n) : null;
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
          return this.options.preferCanvas && ga(n) || fo(n);
        }
      });
      var Tr = Li.extend({
        initialize: function(n, l) {
          Li.prototype.initialize.call(this, this._boundsToLatLngs(n), l);
        },
        // @method setBounds(latLngBounds: LatLngBounds): this
        // Redraws the rectangle with the passed bounds.
        setBounds: function(n) {
          return this.setLatLngs(this._boundsToLatLngs(n));
        },
        _boundsToLatLngs: function(n) {
          return n = y(n), [
            n.getSouthWest(),
            n.getNorthWest(),
            n.getNorthEast(),
            n.getSouthEast()
          ];
        }
      });
      function Ri(n, l) {
        return new Tr(n, l);
      }
      Hn.create = Zn, Hn.pointsToPath = bn, Xe.geometryToLayer = ao, Xe.coordsToLatLng = gr, Xe.coordsToLatLngs = dl, Xe.latLngToCoords = lo, Xe.latLngsToCoords = fi, Xe.getFeature = Bn, Xe.asFeature = oo, Ot.mergeOptions({
        // @option boxZoom: Boolean = true
        // Whether the map can be zoomed to a rectangular area specified by
        // dragging the mouse while pressing the shift key.
        boxZoom: !0
      });
      var wr = en.extend({
        initialize: function(n) {
          this._map = n, this._container = n._container, this._pane = n._panes.overlayPane, this._resetStateTimeout = 0, n.on("unload", this._destroy, this);
        },
        addHooks: function() {
          pt(this._container, "mousedown", this._onMouseDown, this);
        },
        removeHooks: function() {
          Ft(this._container, "mousedown", this._onMouseDown, this);
        },
        moved: function() {
          return this._moved;
        },
        _destroy: function() {
          Jt(this._pane), delete this._pane;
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
          this._clearDeferredResetState(), this._resetState(), ta(), na(), this._startPoint = this._map.mouseEventToContainerPoint(n), pt(document, {
            contextmenu: Qn,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseMove: function(n) {
          this._moved || (this._moved = !0, this._box = Pt("div", "leaflet-zoom-box", this._container), xt(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(n);
          var l = new Lt(this._point, this._startPoint), s = l.getSize();
          pe(this._box, l.min), this._box.style.width = s.x + "px", this._box.style.height = s.y + "px";
        },
        _finish: function() {
          this._moved && (Jt(this._box), ne(this._container, "leaflet-crosshair")), ll(), ia(), Ft(document, {
            contextmenu: Qn,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseUp: function(n) {
          if (!(n.which !== 1 && n.button !== 1) && (this._finish(), !!this._moved)) {
            this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(E(this._resetState, this), 0);
            var l = new V(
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
      Ot.addInitHook("addHandler", "boxZoom", wr), Ot.mergeOptions({
        // @option doubleClickZoom: Boolean|String = true
        // Whether the map can be zoomed in by double clicking on it and
        // zoomed out by double clicking while holding shift. If passed
        // `'center'`, double-click zoom will zoom to the center of the
        //  view regardless of where the mouse was.
        doubleClickZoom: !0
      });
      var zr = en.extend({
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
      Ot.addInitHook("addHandler", "doubleClickZoom", zr), Ot.mergeOptions({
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
      var Er = en.extend({
        addHooks: function() {
          if (!this._draggable) {
            var n = this._map;
            this._draggable = new He(n._mapPane, n._container), this._draggable.on({
              dragstart: this._onDragStart,
              drag: this._onDrag,
              dragend: this._onDragEnd
            }, this), this._draggable.on("predrag", this._onPreDragLimit, this), n.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), n.on("zoomend", this._onZoomEnd, this), n.whenReady(this._onZoomEnd, this));
          }
          xt(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
        },
        removeHooks: function() {
          ne(this._map._container, "leaflet-grab"), ne(this._map._container, "leaflet-touch-drag"), this._draggable.disable();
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
            var l = y(this._map.options.maxBounds);
            this._offsetLimit = ae(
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
          var n = this._worldWidth, l = Math.round(n / 2), s = this._initialWorldOffset, u = this._draggable._newPos.x, h = (u - l + s) % n + l - s, v = (u + l + s) % n - l - s, x = Math.abs(h + s) < Math.abs(v + s) ? h : v;
          this._draggable._absPos = this._draggable._newPos.clone(), this._draggable._newPos.x = x;
        },
        _onDragEnd: function(n) {
          var l = this._map, s = l.options, u = !s.inertia || n.noInertia || this._times.length < 2;
          if (l.fire("dragend", n), u)
            l.fire("moveend");
          else {
            this._prunePositions(+/* @__PURE__ */ new Date());
            var h = this._lastPos.subtract(this._positions[0]), v = (this._lastTime - this._times[0]) / 1e3, x = s.easeLinearity, M = h.multiplyBy(x / v), B = M.distanceTo([0, 0]), G = Math.min(s.inertiaMaxSpeed, B), tt = M.multiplyBy(G / B), vt = G / (s.inertiaDeceleration * x), St = tt.multiplyBy(-vt / 2).round();
            !St.x && !St.y ? l.fire("moveend") : (St = l._limitOffset(St, l.options.maxBounds), zt(function() {
              l.panBy(St, {
                duration: vt,
                easeLinearity: x,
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
      var Vs = en.extend({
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
          this._removeHooks(), Ft(this._map._container, {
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
          Ft(document, "keydown", this._onKeyDown, this);
        },
        _onKeyDown: function(n) {
          if (!(n.altKey || n.ctrlKey || n.metaKey)) {
            var l = n.keyCode, s = this._map, u;
            if (l in this._panKeys) {
              if (!s._panAnim || !s._panAnim._inProgress)
                if (u = this._panKeys[l], n.shiftKey && (u = $(u).multiplyBy(3)), s.options.maxBounds && (u = s._limitOffset($(u), s.options.maxBounds)), s.options.worldCopyJump) {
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
      Ot.addInitHook("addHandler", "keyboard", Vs), Ot.mergeOptions({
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
      var Xs = en.extend({
        addHooks: function() {
          pt(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
        },
        removeHooks: function() {
          Ft(this._map._container, "wheel", this._onWheelScroll, this);
        },
        _onWheelScroll: function(n) {
          var l = xn(n), s = this._map.options.wheelDebounceTime;
          this._delta += l, this._lastMousePos = this._map.mouseEventToContainerPoint(n), this._startTime || (this._startTime = +/* @__PURE__ */ new Date());
          var u = Math.max(s - (+/* @__PURE__ */ new Date() - this._startTime), 0);
          clearTimeout(this._timer), this._timer = setTimeout(E(this._performZoom, this), u), Qn(n);
        },
        _performZoom: function() {
          var n = this._map, l = n.getZoom(), s = this._map.options.zoomSnap || 0;
          n._stop();
          var u = this._delta / (this._map.options.wheelPxPerZoomLevel * 4), h = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(u)))) / Math.LN2, v = s ? Math.ceil(h / s) * s : h, x = n._limitZoom(l + (this._delta > 0 ? v : -v)) - l;
          this._delta = 0, this._startTime = null, x && (n.options.scrollWheelZoom === "center" ? n.setZoom(l + x) : n.setZoomAround(this._lastMousePos, l + x));
        }
      });
      Ot.addInitHook("addHandler", "scrollWheelZoom", Xs);
      var Zc = 600;
      Ot.mergeOptions({
        // @section Touch interaction options
        // @option tapHold: Boolean
        // Enables simulation of `contextmenu` event, default is `true` for mobile Safari.
        tapHold: st.touchNative && st.safari && st.mobile,
        // @option tapTolerance: Number = 15
        // The max number of pixels a user can shift his finger during touch
        // for it to be considered a valid tap.
        tapTolerance: 15
      });
      var Ar = en.extend({
        addHooks: function() {
          pt(this._map._container, "touchstart", this._onDown, this);
        },
        removeHooks: function() {
          Ft(this._map._container, "touchstart", this._onDown, this);
        },
        _onDown: function(n) {
          if (clearTimeout(this._holdTimeout), n.touches.length === 1) {
            var l = n.touches[0];
            this._startPos = this._newPos = new Q(l.clientX, l.clientY), this._holdTimeout = setTimeout(E(function() {
              this._cancel(), this._isTapValid() && (pt(document, "touchend", Se), pt(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", l));
            }, this), Zc), pt(document, "touchend touchcancel contextmenu", this._cancel, this), pt(document, "touchmove", this._onMove, this);
          }
        },
        _cancelClickPrevent: function n() {
          Ft(document, "touchend", Se), Ft(document, "touchend touchcancel", n);
        },
        _cancel: function() {
          clearTimeout(this._holdTimeout), Ft(document, "touchend touchcancel contextmenu", this._cancel, this), Ft(document, "touchmove", this._onMove, this);
        },
        _onMove: function(n) {
          var l = n.touches[0];
          this._newPos = new Q(l.clientX, l.clientY);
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
      Ot.addInitHook("addHandler", "tapHold", Ar), Ot.mergeOptions({
        // @section Touch interaction options
        // @option touchZoom: Boolean|String = *
        // Whether the map can be zoomed by touch-dragging with two fingers. If
        // passed `'center'`, it will zoom to the center of the view regardless of
        // where the touch events (fingers) were. Enabled for touch-capable web
        // browsers.
        touchZoom: st.touch,
        // @option bounceAtZoomLimits: Boolean = true
        // Set it to false if you don't want the map to zoom beyond min/max zoom
        // and then bounce back when pinch-zooming.
        bounceAtZoomLimits: !0
      });
      var Or = en.extend({
        addHooks: function() {
          xt(this._map._container, "leaflet-touch-zoom"), pt(this._map._container, "touchstart", this._onTouchStart, this);
        },
        removeHooks: function() {
          ne(this._map._container, "leaflet-touch-zoom"), Ft(this._map._container, "touchstart", this._onTouchStart, this);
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
            this._moved || (l._moveStart(!0, !1), this._moved = !0), Bt(this._animRequest);
            var x = E(l._move, l, this._center, this._zoom, { pinch: !0, round: !1 }, void 0);
            this._animRequest = zt(x, this, !0), Se(n);
          }
        },
        _onTouchEnd: function() {
          if (!this._moved || !this._zooming) {
            this._zooming = !1;
            return;
          }
          this._zooming = !1, Bt(this._animRequest), Ft(document, "touchmove", this._onTouchMove, this), Ft(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom));
        }
      });
      Ot.addInitHook("addHandler", "touchZoom", Or), Ot.BoxZoom = wr, Ot.DoubleClickZoom = zr, Ot.Drag = Er, Ot.Keyboard = Vs, Ot.ScrollWheelZoom = Xs, Ot.TapHold = Ar, Ot.TouchZoom = Or, d.Bounds = Lt, d.Browser = st, d.CRS = at, d.Canvas = co, d.Circle = pr, d.CircleMarker = fa, d.Class = _e, d.Control = tn, d.DivIcon = ma, d.DivOverlay = Un, d.DomEvent = or, d.DomUtil = wc, d.Draggable = He, d.Evented = ut, d.FeatureGroup = Jn, d.GeoJSON = Xe, d.GridLayer = pa, d.Handler = en, d.Icon = ca, d.ImageOverlay = da, d.LatLng = R, d.LatLngBounds = V, d.Layer = dn, d.LayerGroup = ua, d.LineUtil = Ac, d.Map = Ot, d.Marker = io, d.Mixin = Ls, d.Path = ci, d.Point = Q, d.PolyUtil = ur, d.Polygon = Li, d.Polyline = Rn, d.Popup = ro, d.PosAnimation = Mi, d.Projection = mr, d.Rectangle = Tr, d.Renderer = Qe, d.SVG = Hn, d.SVGOverlay = br, d.TileLayer = Ni, d.Tooltip = so, d.Transformation = rt, d.Util = Ve, d.VideoOverlay = yr, d.bind = E, d.bounds = ae, d.canvas = ga, d.circle = Zs, d.circleMarker = hl, d.control = la, d.divIcon = xr, d.extend = _, d.featureGroup = Lc, d.geoJSON = vr, d.geoJson = Ps, d.gridLayer = Ys, d.icon = Nc, d.imageOverlay = _r, d.latLng = X, d.latLngBounds = y, d.layerGroup = Cc, d.map = Cs, d.marker = Dc, d.point = $, d.polygon = js, d.polyline = Hs, d.popup = Bc, d.rectangle = Ri, d.setOptions = nt, d.stamp = Z, d.svg = fo, d.svgOverlay = Rc, d.tileLayer = Sr, d.tooltip = nn, d.transformation = _t, d.version = p, d.videoOverlay = qs;
      var Mr = window.L;
      d.noConflict = function() {
        return window.L = Mr, this;
      }, window.L = d;
    }));
  })(hs, hs.exports)), hs.exports;
}
var u2 = s2();
const Vi = /* @__PURE__ */ vd(u2), Zv = [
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
], Rl = (c) => Zv[c % Zv.length];
function uc(c) {
  const m = (d) => String(d).padStart(2, "0");
  return `${c.getFullYear()}-${m(c.getMonth() + 1)}-${m(c.getDate())}`;
}
function cc(c, m) {
  const [d, p, _] = c.split("-").map(Number);
  return uc(new Date(d, p - 1, _ + m));
}
const Hv = (c, m) => new Date(c * 1e3).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: m }), c2 = (c, m) => new Date(c * 1e3).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short", timeZone: m });
function lc(c) {
  const m = Math.round(c / 60);
  if (m < 60) return `${m}m`;
  const d = Math.floor(m / 60);
  return d >= 24 ? `${Math.floor(d / 24)}d ${d % 24}h` : `${d}h ${String(m % 60).padStart(2, "0")}m`;
}
const ds = (c) => `${(c / 1609.344).toFixed(1)} mi`;
function f2(c, m) {
  if (!c.length || m < c[0][0]) return null;
  let d = 0, p = c.length - 1;
  for (; d < p; ) {
    const U = d + p + 1 >> 1;
    c[U][0] <= m ? d = U : p = U - 1;
  }
  const _ = c[d], S = c[d + 1];
  if (!S || S[0] - _[0] > 3 * 3600 || _[6] === 0 && (_[3] ?? 0) < 7) return { lat: _[1], lon: _[2], fix: _ };
  const E = (m - _[0]) / (S[0] - _[0]);
  return { lat: _[1] + (S[1] - _[1]) * E, lon: _[2] + (S[2] - _[2]) * E, fix: _ };
}
function h2({ day: c, members: m, visible: d, t: p, focus: _, dark: S }) {
  const E = Rt.useRef(null), U = Rt.useRef(null), Z = Rt.useRef(null), H = Rt.useRef(/* @__PURE__ */ new Map()), P = Rt.useRef(null);
  return Rt.useEffect(() => {
    if (!E.current || U.current) return;
    const w = Vi.map(E.current, { zoomControl: !1, attributionControl: !0 }).setView([52.04, -1.32], 10);
    Vi.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      referrerPolicy: "strict-origin-when-cross-origin",
      className: S ? "l3-tiles-dark" : "",
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(w), Vi.control.zoom({ position: "bottomright" }).addTo(w), Z.current = Vi.layerGroup().addTo(w), U.current = w;
    const j = new ResizeObserver(() => w.invalidateSize());
    return j.observe(E.current), () => {
      j.disconnect(), w.remove(), U.current = null, H.current.clear();
    };
  }, [S]), Rt.useEffect(() => {
    const w = U.current, j = Z.current;
    if (!w || !j) return;
    j.clearLayers();
    const it = [];
    m.forEach((gt, nt) => {
      const et = c == null ? void 0 : c.members[gt.entity_id];
      if (!et || !d.has(gt.entity_id)) return;
      const dt = Rl(nt), yt = et.fixes.filter((ft) => ft[0] <= p);
      if (yt.length > 1) {
        const ft = yt.map((Gt) => [Gt[1], Gt[2]]);
        Vi.polyline(ft, { color: dt, weight: 5, opacity: 0.9, lineCap: "round", lineJoin: "round" }).addTo(j);
      }
      et.fixes.forEach((ft) => it.push([ft[1], ft[2]])), et.segments.forEach((ft) => {
        ft.type === "stay" && ft.start <= p && Vi.circleMarker([ft.lat, ft.lon], { radius: 5, color: dt, fillColor: dt, fillOpacity: 0.5, weight: 1 }).bindTooltip(ft.label).addTo(j);
      });
    }), c && P.current !== c && it.length && (w.fitBounds(Vi.latLngBounds(it).pad(0.15), { maxZoom: 15 }), P.current = c);
  }, [c, m, d, p]), Rt.useEffect(() => {
    const w = U.current;
    if (!w) return;
    const j = /* @__PURE__ */ new Set();
    m.forEach((it, gt) => {
      const nt = c == null ? void 0 : c.members[it.entity_id], et = nt && d.has(it.entity_id) ? f2(nt.fixes, p) : null;
      if (!et) return;
      j.add(it.entity_id);
      let dt = H.current.get(it.entity_id);
      if (dt)
        dt.setLatLng([et.lat, et.lon]);
      else {
        const yt = Vi.divIcon({
          className: "",
          iconSize: [34, 34],
          iconAnchor: [17, 17],
          html: `<div class="l3-pin" style="--c:${Rl(gt)};${it.picture ? `background-image:url('${it.picture}')` : ""}">${it.picture ? "" : it.name.slice(0, 1)}</div>`
        });
        dt = Vi.marker([et.lat, et.lon], { icon: yt, title: it.name }).addTo(w), H.current.set(it.entity_id, dt);
      }
    });
    for (const [it, gt] of H.current) j.has(it) || (gt.remove(), H.current.delete(it));
  }, [c, m, d, p]), Rt.useEffect(() => {
    _ && U.current && U.current.setView([_.lat, _.lon], 15);
  }, [_]), /* @__PURE__ */ Y.jsx("div", { ref: E, className: "l3-map" });
}
const d2 = [7, 30, 90, 365];
function m2({ hass: c, groupId: m, members: d, groupEntities: p }) {
  var ft, Gt, Qt;
  const [_, S] = Rt.useState(30), [E, U] = Rt.useState(null), [Z, H] = Rt.useState(null), [P, w] = Rt.useState(null), j = uc(/* @__PURE__ */ new Date());
  Rt.useEffect(() => {
    let J = !0;
    return U(null), H(null), c.callWS({ type: "life360_history/stats", start: cc(j, -(_ - 1)), end: j, group_id: m }).then((W) => J && U(W)).catch((W) => J && H((W == null ? void 0 : W.message) ?? String(W))), () => {
      J = !1;
    };
  }, [c, m, _, j]);
  const it = Rt.useMemo(() => d.filter((J) => p.includes(J.entity_id)).map((J) => {
    const W = E == null ? void 0 : E.members[J.entity_id], mt = Object.values((W == null ? void 0 : W.daily) ?? {}), ee = (zt) => mt.reduce((Bt, Ve) => Bt + Ve[zt], 0), It = ee("home_s") + ee("away_s");
    return {
      m: J,
      s: W,
      distance: ee("distance_m"),
      trips: ee("trips"),
      drive: ee("drive_s"),
      homePct: It ? ee("home_s") / It * 100 : null,
      top: Math.max(0, ...mt.map((zt) => zt.max_kmh ?? 0))
    };
  }), [E, d, p]), gt = Rt.useMemo(() => {
    const J = [];
    for (let W = _ - 1; W >= 0; W--) {
      const mt = cc(j, -W);
      J.push({ date: mt, total: it.reduce((ee, It) => {
        var zt, Bt;
        return ee + (((Bt = (zt = It.s) == null ? void 0 : zt.daily[mt]) == null ? void 0 : Bt.distance_m) ?? 0);
      }, 0) });
    }
    return J;
  }, [it, _, j]), nt = Math.max(1, ...gt.map((J) => J.total)), et = it.find((J) => J.m.entity_id === P) ?? null, dt = it.reduce((J, W) => ({ d: J.d + W.distance, t: J.t + W.trips, dr: J.dr + W.drive }), { d: 0, t: 0, dr: 0 }), yt = (J) => J.split(" ").map((W) => W[0]).slice(0, 2).join("").toUpperCase();
  return /* @__PURE__ */ Y.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 1100, margin: "0 auto" }, children: [
    /* @__PURE__ */ Y.jsx("div", { style: { display: "flex", gap: 6 }, children: d2.map((J) => /* @__PURE__ */ Y.jsx("button", { className: "l3-btn", "data-active": J === _, onClick: () => S(J), children: J === 365 ? "12 months" : `${J} days` }, J)) }),
    Z && /* @__PURE__ */ Y.jsx("div", { className: "l3-card", style: { padding: 16, color: "#f87171" }, children: Z }),
    !E && !Z && /* @__PURE__ */ Y.jsx("div", { className: "l3-muted", style: { padding: 16 }, children: "Crunching the history…" }),
    E && /* @__PURE__ */ Y.jsxs(Y.Fragment, { children: [
      /* @__PURE__ */ Y.jsxs("div", { style: { display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }, children: [
        /* @__PURE__ */ Y.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ Y.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Distance" }),
          /* @__PURE__ */ Y.jsx("b", { children: ds(dt.d) })
        ] }),
        /* @__PURE__ */ Y.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ Y.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Trips" }),
          /* @__PURE__ */ Y.jsx("b", { children: dt.t })
        ] }),
        /* @__PURE__ */ Y.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ Y.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Time driving" }),
          /* @__PURE__ */ Y.jsx("b", { children: lc(dt.dr) })
        ] })
      ] }),
      /* @__PURE__ */ Y.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ Y.jsx("div", { className: "l3-muted", style: { fontSize: 12, marginBottom: 10 }, children: "Distance per day. Straight lines between reports, so a lower bound." }),
        /* @__PURE__ */ Y.jsxs("svg", { viewBox: `0 0 ${gt.length * 10} 100`, preserveAspectRatio: "none", style: { width: "100%", height: 140 }, children: [
          /* @__PURE__ */ Y.jsx("defs", { children: /* @__PURE__ */ Y.jsxs("linearGradient", { id: "g", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ Y.jsx("stop", { offset: "0", stopColor: "var(--accent)" }),
            /* @__PURE__ */ Y.jsx("stop", { offset: "1", stopColor: "var(--accent)", stopOpacity: ".25" })
          ] }) }),
          gt.map((J, W) => {
            const mt = J.total / nt * 96;
            return /* @__PURE__ */ Y.jsx("rect", { x: W * 10 + 1.5, y: 100 - mt, width: 7, height: mt, rx: 2, fill: "url(#g)", children: /* @__PURE__ */ Y.jsx("title", { children: `${J.date}: ${ds(J.total)}` }) }, J.date);
          })
        ] }),
        /* @__PURE__ */ Y.jsxs("div", { className: "l3-muted", style: { display: "flex", justifyContent: "space-between", fontSize: 11, marginTop: 6 }, children: [
          /* @__PURE__ */ Y.jsx("span", { children: (ft = gt[0]) == null ? void 0 : ft.date }),
          /* @__PURE__ */ Y.jsxs("span", { children: [
            "busiest ",
            ds(nt)
          ] }),
          /* @__PURE__ */ Y.jsx("span", { children: (Gt = gt.at(-1)) == null ? void 0 : Gt.date })
        ] })
      ] }),
      /* @__PURE__ */ Y.jsx("div", { className: "l3-card", style: { padding: 6, overflowX: "auto" }, children: /* @__PURE__ */ Y.jsxs("table", { style: { width: "100%", fontSize: 14, borderCollapse: "collapse" }, children: [
        /* @__PURE__ */ Y.jsx("thead", { className: "l3-muted", style: { textAlign: "left", fontSize: 11, textTransform: "uppercase", letterSpacing: ".07em" }, children: /* @__PURE__ */ Y.jsx("tr", { children: ["Member", "Distance", "Trips", "Driving", "At home", "Top speed"].map((J) => /* @__PURE__ */ Y.jsx("th", { style: { padding: "10px 12px", fontWeight: 600 }, children: J }, J)) }) }),
        /* @__PURE__ */ Y.jsx("tbody", { children: it.map((J) => {
          const W = Rl(d.indexOf(J.m));
          return /* @__PURE__ */ Y.jsxs("tr", { className: "l3-row", style: { display: "table-row", borderTop: "1px solid var(--line)" }, onClick: () => w(J.m.entity_id), children: [
            /* @__PURE__ */ Y.jsx("td", { style: { padding: "10px 12px" }, children: /* @__PURE__ */ Y.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 10 }, children: [
              /* @__PURE__ */ Y.jsx("span", { className: "l3-avatar", style: { "--c": W, backgroundColor: W, backgroundImage: J.m.picture ? `url(${J.m.picture})` : void 0, width: 28, height: 28 }, children: J.m.picture ? "" : yt(J.m.name) }),
              J.m.name
            ] }) }),
            /* @__PURE__ */ Y.jsx("td", { children: ds(J.distance) }),
            /* @__PURE__ */ Y.jsx("td", { children: J.trips }),
            /* @__PURE__ */ Y.jsx("td", { children: lc(J.drive) }),
            /* @__PURE__ */ Y.jsx("td", { children: J.homePct == null ? "–" : `${Math.round(J.homePct)}%` }),
            /* @__PURE__ */ Y.jsx("td", { children: J.top ? `${Math.round(J.top * 0.621371)} mph` : "–" })
          ] }, J.m.entity_id);
        }) })
      ] }) }),
      et && /* @__PURE__ */ Y.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ Y.jsxs("div", { style: { fontWeight: 650, marginBottom: 8 }, children: [
          et.m.name,
          ": where the time went"
        ] }),
        (((Qt = et.s) == null ? void 0 : Qt.places) ?? []).slice(0, 12).map((J) => {
          var mt, ee;
          const W = ((ee = (mt = et.s) == null ? void 0 : mt.places[0]) == null ? void 0 : ee.total_s) || 1;
          return /* @__PURE__ */ Y.jsxs("div", { style: { padding: "6px 0" }, children: [
            /* @__PURE__ */ Y.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13.5 }, children: [
              /* @__PURE__ */ Y.jsx("span", { children: J.label }),
              /* @__PURE__ */ Y.jsxs("span", { className: "l3-muted", children: [
                lc(J.total_s),
                " · ",
                J.visits,
                " visit",
                J.visits === 1 ? "" : "s"
              ] })
            ] }),
            /* @__PURE__ */ Y.jsx("div", { style: { height: 5, borderRadius: 5, background: "var(--line)", marginTop: 5 }, children: /* @__PURE__ */ Y.jsx("div", { style: { height: 5, borderRadius: 5, width: `${J.total_s / W * 100}%`, background: "var(--accent)" } }) })
          ] }, J.label);
        })
      ] }),
      /* @__PURE__ */ Y.jsx("div", { className: "l3-muted", style: { fontSize: 12 }, children: "History only goes back as far as it has been stored, so early weeks may be thin." })
    ] })
  ] });
}
const jv = [60, 300, 900, 1800];
function p2({ hass: c }) {
  var ae;
  const [m, d] = Rt.useState(null), [p, _] = Rt.useState("map"), [S, E] = Rt.useState("all"), [U, Z] = Rt.useState(uc(/* @__PURE__ */ new Date())), [H, P] = Rt.useState(null), [w, j] = Rt.useState(null), [it, gt] = Rt.useState(/* @__PURE__ */ new Set()), [nt, et] = Rt.useState(0), [dt, yt] = Rt.useState(!1), [ft, Gt] = Rt.useState(jv[1]), [Qt, J] = Rt.useState(() => window.innerHeight > 720), [W, mt] = Rt.useState(null), ee = ((ae = c.themes) == null ? void 0 : ae.darkMode) ?? !0;
  Rt.useEffect(() => {
    c.callWS({ type: "life360_history/overview" }).then((V) => {
      d(V);
      const y = V.groups.find((R) => R.name.toLowerCase() === "family");
      E((y == null ? void 0 : y.id) ?? V.default_group);
    }).catch((V) => j((V == null ? void 0 : V.message) ?? String(V)));
  }, [c]);
  const It = (m == null ? void 0 : m.groups.find((V) => V.id === S)) ?? null, zt = Rt.useMemo(() => (m == null ? void 0 : m.members) ?? [], [m]), Bt = Rt.useMemo(() => zt.filter((V) => It == null ? void 0 : It.entity_ids.includes(V.entity_id)), [zt, It]), Ve = Rt.useMemo(() => new Set(Bt.map((V) => V.entity_id).filter((V) => !it.has(V))), [Bt, it]);
  Rt.useEffect(() => {
    if (!m || !It) return;
    let V = !0;
    return yt(!1), c.callWS({ type: "life360_history/day", date: U, group_id: S }).then((y) => {
      if (!V) return;
      P(y);
      const R = m.now;
      et(R >= y.start && R < y.end ? R : y.end - 1);
    }).catch((y) => V && j((y == null ? void 0 : y.message) ?? String(y))), () => {
      V = !1;
    };
  }, [c, m, It, S, U]);
  const _e = Rt.useRef(0);
  Rt.useEffect(() => {
    if (!dt || !H) return;
    let V = performance.now();
    const y = (R) => {
      const X = (R - V) / 1e3;
      V = R, et((at) => {
        const wt = at + X * ft;
        return wt >= H.end - 1 ? (yt(!1), H.end - 1) : wt;
      }), _e.current = requestAnimationFrame(y);
    };
    return _e.current = requestAnimationFrame(y), () => cancelAnimationFrame(_e.current);
  }, [dt, ft, H]);
  const de = Rt.useCallback((V) => gt((y) => {
    const R = new Set(y);
    return R.has(V) ? R.delete(V) : R.add(V), R;
  }), []);
  if (w) return /* @__PURE__ */ Y.jsxs("div", { className: "l3-root", style: { padding: 24, color: "#f87171" }, children: [
    "Could not load: ",
    w
  ] });
  if (!m) return /* @__PURE__ */ Y.jsx("div", { className: "l3-root l3-muted", style: { padding: 24 }, children: "Loading…" });
  const K = m.time_zone, ut = Bt.flatMap(
    (V) => {
      var y;
      return (((y = H == null ? void 0 : H.members[V.entity_id]) == null ? void 0 : y.segments) ?? []).filter((R) => R.type === "trip" && Ve.has(V.entity_id)).map((R) => ({ m: V, s: R }));
    }
  ).sort((V, y) => V.s.start - y.s.start), Q = uc(/* @__PURE__ */ new Date()), qt = H ? H.end - H.start : 1, $ = (/* @__PURE__ */ new Date(U + "T12:00:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }), Lt = (V) => V.split(" ").map((y) => y[0]).slice(0, 2).join("").toUpperCase();
  return /* @__PURE__ */ Y.jsxs("div", { className: "l3-root", children: [
    p === "map" && /* @__PURE__ */ Y.jsx(h2, { day: H, members: zt, visible: Ve, t: nt, focus: W, dark: ee }),
    /* @__PURE__ */ Y.jsxs("div", { className: "l3-glass", style: { position: "absolute", top: 16, left: 16, right: 16, zIndex: 1e3, display: "flex", alignItems: "center", gap: 10, padding: "8px 10px 8px 16px", flexWrap: "wrap" }, children: [
      p === "map" && /* @__PURE__ */ Y.jsx("button", { className: "l3-btn l3-icon", "data-active": Qt, onClick: () => J((V) => !V), title: "People and trips", children: /* @__PURE__ */ Y.jsx(ii, { icon: Jb }) }),
      /* @__PURE__ */ Y.jsx("div", { style: { fontWeight: 700, letterSpacing: "-.01em" }, children: "Life360 History" }),
      /* @__PURE__ */ Y.jsxs("label", { style: { position: "relative", display: "inline-flex", alignItems: "center", marginLeft: 8 }, children: [
        /* @__PURE__ */ Y.jsx(ii, { icon: Fb, className: "l3-muted", style: { position: "absolute", left: 12, pointerEvents: "none", fontSize: 12 } }),
        /* @__PURE__ */ Y.jsx("select", { className: "l3-select", style: { paddingLeft: 32 }, value: S, onChange: (V) => {
          E(V.target.value), gt(/* @__PURE__ */ new Set());
        }, children: m.groups.map((V) => /* @__PURE__ */ Y.jsxs("option", { value: V.id, children: [
          V.name,
          " · ",
          V.entity_ids.length
        ] }, V.id)) })
      ] }),
      /* @__PURE__ */ Y.jsxs("div", { style: { display: "flex", gap: 6, marginLeft: 4 }, children: [
        /* @__PURE__ */ Y.jsxs("button", { className: "l3-btn", "data-active": p === "map", onClick: () => _("map"), children: [
          /* @__PURE__ */ Y.jsx(ii, { icon: $b }),
          "Map"
        ] }),
        /* @__PURE__ */ Y.jsxs("button", { className: "l3-btn", "data-active": p === "stats", onClick: () => _("stats"), children: [
          /* @__PURE__ */ Y.jsx(ii, { icon: o2 }),
          "Stats"
        ] })
      ] }),
      /* @__PURE__ */ Y.jsxs("div", { className: "l3-muted", style: { marginLeft: "auto", fontSize: 12 }, children: [
        m.fix_count.toLocaleString(),
        " reports",
        m.bounds ? ` since ${c2(m.bounds[0], K)}` : ""
      ] })
    ] }),
    p === "stats" ? /* @__PURE__ */ Y.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ Y.jsx(m2, { hass: c, groupId: S, members: zt, groupEntities: (It == null ? void 0 : It.entity_ids) ?? [] }) }) : /* @__PURE__ */ Y.jsxs(Y.Fragment, { children: [
      Qt && /* @__PURE__ */ Y.jsxs("div", { className: "l3-glass l3-scroll", style: { position: "absolute", top: 78, left: 16, bottom: 112, width: 316, zIndex: 900, display: "flex", flexDirection: "column", overflow: "auto", padding: 10 }, children: [
        /* @__PURE__ */ Y.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, padding: 2 }, children: [
          /* @__PURE__ */ Y.jsx("button", { className: "l3-btn l3-icon", onClick: () => Z(cc(U, -1)), children: /* @__PURE__ */ Y.jsx(ii, { icon: a2 }) }),
          /* @__PURE__ */ Y.jsxs("label", { style: { flex: 1, textAlign: "center", position: "relative", cursor: "pointer" }, children: [
            /* @__PURE__ */ Y.jsx("div", { style: { fontWeight: 650, fontSize: 14 }, children: U === Q ? "Today" : $.split(" ")[0] }),
            /* @__PURE__ */ Y.jsx("div", { className: "l3-muted", style: { fontSize: 11 }, children: $.split(" ").slice(1).join(" ") }),
            /* @__PURE__ */ Y.jsx(
              "input",
              {
                type: "date",
                value: U,
                max: Q,
                onChange: (V) => V.target.value && Z(V.target.value),
                style: { position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%" }
              }
            )
          ] }),
          /* @__PURE__ */ Y.jsx("button", { className: "l3-btn l3-icon", disabled: U >= Q, onClick: () => Z(cc(U, 1)), children: /* @__PURE__ */ Y.jsx(ii, { icon: l2 }) })
        ] }),
        /* @__PURE__ */ Y.jsx("div", { className: "l3-section", children: "People" }),
        Bt.map((V) => {
          var at;
          const y = zt.indexOf(V), R = ((at = H == null ? void 0 : H.members[V.entity_id]) == null ? void 0 : at.fixes.length) ?? 0, X = !Ve.has(V.entity_id);
          return /* @__PURE__ */ Y.jsxs("button", { className: "l3-row", onClick: () => de(V.entity_id), children: [
            /* @__PURE__ */ Y.jsx("span", { className: "l3-avatar", "data-off": X, style: { "--c": Rl(y), backgroundColor: Rl(y), backgroundImage: V.picture ? `url(${V.picture})` : void 0 }, children: V.picture ? "" : Lt(V.name) }),
            /* @__PURE__ */ Y.jsx("span", { style: { flex: 1, minWidth: 0, opacity: X ? 0.45 : 1 }, children: /* @__PURE__ */ Y.jsx("span", { style: { display: "block", fontSize: 14, fontWeight: 550, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: V.name }) }),
            /* @__PURE__ */ Y.jsx("span", { className: "l3-pill", children: R ? `${R}` : "none" })
          ] }, V.entity_id);
        }),
        /* @__PURE__ */ Y.jsx("div", { className: "l3-section", children: "Trips" }),
        ut.length === 0 && /* @__PURE__ */ Y.jsx("div", { className: "l3-muted", style: { padding: "4px 12px 12px", fontSize: 13 }, children: "Nothing on the move this day." }),
        ut.map(({ m: V, s: y }) => /* @__PURE__ */ Y.jsxs(
          "button",
          {
            className: "l3-row",
            style: { alignItems: "flex-start" },
            onClick: () => {
              et(y.start);
              const R = y.points[0];
              R && mt({ lat: R[1], lon: R[2] });
            },
            children: [
              /* @__PURE__ */ Y.jsx("span", { className: "l3-avatar", style: { "--c": Rl(zt.indexOf(V)), backgroundColor: "color-mix(in srgb, var(--c) 30%, transparent)", width: "2rem", height: "2rem", boxShadow: "none" }, children: /* @__PURE__ */ Y.jsx(ii, { icon: y.driving ? n2 : Wb }) }),
              /* @__PURE__ */ Y.jsxs("span", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ Y.jsxs("span", { style: { display: "flex", justifyContent: "space-between", fontSize: 13.5, fontWeight: 550 }, children: [
                  /* @__PURE__ */ Y.jsx("span", { children: V.name.split(" ")[0] }),
                  /* @__PURE__ */ Y.jsx("span", { className: "l3-muted", style: { fontWeight: 400 }, children: Hv(y.start, K) })
                ] }),
                /* @__PURE__ */ Y.jsxs("span", { className: "l3-muted", style: { display: "block", fontSize: 12 }, children: [
                  y.from ?? "?",
                  " → ",
                  y.to ?? "on the move"
                ] }),
                /* @__PURE__ */ Y.jsxs("span", { className: "l3-muted", style: { display: "block", fontSize: 11.5 }, children: [
                  ds(y.distance_m),
                  " · ",
                  lc(y.end - y.start),
                  y.sparse ? " · estimated" : ""
                ] })
              ] })
            ]
          },
          V.entity_id + y.start
        ))
      ] }),
      /* @__PURE__ */ Y.jsxs("div", { className: "l3-glass", style: { position: "absolute", left: 16, right: 16, bottom: 16, zIndex: 900, display: "flex", alignItems: "center", gap: 12, padding: "10px 16px 10px 12px" }, children: [
        /* @__PURE__ */ Y.jsx("button", { className: "l3-btn l3-play", onClick: () => yt((V) => !V), children: /* @__PURE__ */ Y.jsx(ii, { icon: dt ? t2 : i2 }) }),
        /* @__PURE__ */ Y.jsx("button", { className: "l3-btn l3-icon", onClick: () => H && et(H.start), title: "Back to midnight", children: /* @__PURE__ */ Y.jsx(ii, { icon: e2 }) }),
        /* @__PURE__ */ Y.jsxs("div", { className: "l3-track", children: [
          /* @__PURE__ */ Y.jsx("div", { style: { position: "absolute", left: 0, right: 0, top: "50%", height: 6, transform: "translateY(-50%)", borderRadius: 6, background: "var(--line)" } }),
          H && ut.map(({ m: V, s: y }) => /* @__PURE__ */ Y.jsx("div", { className: "seg", style: { left: `${(y.start - H.start) / qt * 100}%`, width: `${Math.max(0.6, (y.end - y.start) / qt * 100)}%`, background: Rl(zt.indexOf(V)) } }, V.entity_id + y.start)),
          H && /* @__PURE__ */ Y.jsx("div", { className: "seg", style: { left: 0, width: `${Math.min(100, (nt - H.start) / qt * 100)}%`, background: "color-mix(in srgb, var(--accent) 35%, transparent)", height: 6 } }),
          /* @__PURE__ */ Y.jsx("input", { type: "range", className: "l3-range", min: (H == null ? void 0 : H.start) ?? 0, max: ((H == null ? void 0 : H.end) ?? 1) - 1, step: 30, value: nt, onChange: (V) => {
            yt(!1), et(Number(V.target.value));
          } })
        ] }),
        /* @__PURE__ */ Y.jsx("div", { style: { width: 52, textAlign: "right", fontWeight: 650, fontVariantNumeric: "tabular-nums", fontSize: 15 }, children: Hv(nt, K) }),
        /* @__PURE__ */ Y.jsx("select", { className: "l3-select", value: ft, onChange: (V) => Gt(Number(V.target.value)), title: "Playback speed", children: jv.map((V) => /* @__PURE__ */ Y.jsxs("option", { value: V, children: [
          V / 60,
          "×min"
        ] }, V)) })
      ] })
    ] })
  ] });
}
const kv = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.visible{visibility:visible}.absolute{position:absolute}.relative{position:relative}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.table-row{display:table-row}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}:host{all:initial;height:100%;display:block}.l3-root{--bg:var(--primary-background-color,#0b0f17);--fg:var(--primary-text-color,#eef1f6);--muted:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--muted:color-mix(in srgb, var(--fg) 58%, transparent)}}.l3-root{--accent:var(--primary-color,#4f8cff);--glass:var(--bg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--glass:color-mix(in srgb, var(--bg) 62%, transparent)}}.l3-root{--glass-solid:var(--bg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--glass-solid:color-mix(in srgb, var(--bg) 88%, var(--fg) 4%)}}.l3-root{--line:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--line:color-mix(in srgb, var(--fg) 12%, transparent)}}.l3-root{height:calc(100vh - var(--header-height,56px));background:var(--bg);min-height:420px;color:var(--fg);-webkit-font-smoothing:antialiased;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;position:relative;overflow:hidden}.l3-root *{border-color:var(--line);box-sizing:border-box}.l3-map{position:absolute;top:0;right:0;bottom:0;left:0}.l3-glass{background:var(--glass);-webkit-backdrop-filter:blur(22px)saturate(1.6);border:1px solid var(--line);box-shadow:0 10px 40px -12px #0000008c,inset 0 1px 0 var(--fg);border-radius:1.25rem}@supports (color:color-mix(in lab,red,red)){.l3-glass{box-shadow:0 10px 40px -12px #0000008c,inset 0 1px color-mix(in srgb,var(--fg) 8%,transparent)}}.l3-page{padding:5.25rem 1.25rem 1.25rem;position:absolute;top:0;right:0;bottom:0;left:0;overflow:auto}.l3-card{background:var(--glass-solid);border:1px solid var(--line);border-radius:1.25rem}.l3-muted{color:var(--muted)}.l3-btn{border:1px solid var(--line);background:var(--fg);border-radius:999px;justify-content:center;align-items:center;gap:.45rem;height:2.25rem;padding:0 .85rem;display:inline-flex}@supports (color:color-mix(in lab,red,red)){.l3-btn{background:color-mix(in srgb,var(--fg) 6%,transparent)}}.l3-btn{color:var(--fg);cursor:pointer;font-size:.85rem;font-weight:500;transition:background .15s,transform .1s}.l3-btn:hover{background:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-btn:hover{background:color-mix(in srgb,var(--fg) 12%,transparent)}}.l3-btn:active{transform:scale(.96)}.l3-btn:disabled{opacity:.35;cursor:default}.l3-btn[data-active=true]{background:var(--accent);color:#fff;box-shadow:0 4px 18px -4px var(--accent);border-color:#0000}.l3-icon{width:2.25rem;padding:0}.l3-play{background:var(--accent);color:#fff;width:2.75rem;height:2.75rem;box-shadow:0 6px 20px -4px var(--accent);border-color:#0000;padding:0}.l3-play:hover{background:var(--accent);filter:brightness(1.1)}.l3-select,.l3-input{background:var(--fg);height:2.25rem}@supports (color:color-mix(in lab,red,red)){.l3-select,.l3-input{background:color-mix(in srgb,var(--fg) 6%,transparent)}}.l3-select,.l3-input{color:var(--fg);border:1px solid var(--line);color-scheme:light dark;border-radius:999px;outline:none;padding:0 .9rem;font-size:.85rem;font-weight:500}.l3-select option{background:var(--bg);color:var(--fg)}.l3-select:focus,.l3-input:focus{border-color:var(--accent)}.l3-row{text-align:left;cursor:pointer;border-radius:.9rem;align-items:center;gap:.65rem;width:100%;padding:.55rem .6rem;transition:background .12s;display:flex}.l3-row:hover{background:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-row:hover{background:color-mix(in srgb,var(--fg) 7%,transparent)}}.l3-avatar{color:#fff;width:2rem;height:2rem;box-shadow:0 0 0 2px var(--c);background-position:50%;background-size:cover;border-radius:50%;flex:none;place-items:center;font-size:.72rem;font-weight:700;display:grid;position:relative}.l3-avatar[data-off=true]{filter:grayscale();opacity:.45}.l3-pill{background:var(--fg);border-radius:999px;padding:.1rem .5rem;font-size:.7rem}@supports (color:color-mix(in lab,red,red)){.l3-pill{background:color-mix(in srgb,var(--fg) 10%,transparent)}}.l3-pill{color:var(--muted)}.l3-section{letter-spacing:.09em;text-transform:uppercase;color:var(--muted);padding:.9rem .75rem .3rem;font-size:.68rem;font-weight:600}.l3-scroll::-webkit-scrollbar{width:6px}.l3-scroll::-webkit-scrollbar-thumb{background:var(--line);border-radius:6px}.l3-track{flex:1;align-items:center;height:2.75rem;display:flex;position:relative}.l3-track .seg{border-radius:6px;height:6px;position:absolute;top:50%;transform:translateY(-50%)}.l3-range{-webkit-appearance:none;-moz-appearance:none;appearance:none;cursor:pointer;background:0 0;width:100%;height:2.75rem;margin:0;position:relative}.l3-range::-webkit-slider-runnable-track{background:0 0;height:2.75rem}.l3-range::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;box-shadow:0 0 0 4px var(--accent),0 2px 8px #00000080;background:#fff;border-radius:50%;margin-top:13px}@supports (color:color-mix(in lab,red,red)){.l3-range::-webkit-slider-thumb{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 55%,transparent),0 2px 8px #00000080}}.l3-range::-moz-range-track{background:0 0}.l3-range::-moz-range-thumb{width:18px;height:18px;box-shadow:0 0 0 4px var(--accent);background:#fff;border:0;border-radius:50%}@supports (color:color-mix(in lab,red,red)){.l3-range::-moz-range-thumb{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 55%,transparent)}}.l3-stat{background:var(--glass-solid);border:1px solid var(--line);border-radius:1.1rem;padding:1rem 1.1rem}.l3-stat b{letter-spacing:-.02em;font-size:1.6rem;font-weight:700;line-height:1.1;display:block}.leaflet-container{background:#10151f;font-family:inherit}.leaflet-control-zoom{overflow:hidden;border:1px solid var(--line)!important;box-shadow:none!important;border-radius:999px!important}.leaflet-control-zoom a{background:var(--glass-solid)!important;color:var(--fg)!important;border-color:var(--line)!important}.leaflet-control-attribution{font-size:10px;color:var(--muted)!important;background:0 0!important}.leaflet-control-attribution a{color:var(--muted)!important}.l3-pin{border:3px solid var(--c);background-position:50%;background-size:cover;background-color:var(--c);color:#fff;width:34px;height:34px;box-shadow:0 0 0 6px var(--c),0 4px 14px #0009;border-radius:50%;place-items:center;font:700 12px Inter,system-ui;display:grid}@supports (color:color-mix(in lab,red,red)){.l3-pin{box-shadow:0 0 0 6px color-mix(in srgb,var(--c) 28%,transparent),0 4px 14px #0009}}.leaflet-bottom.leaflet-right .leaflet-control-zoom{margin:0 16px 100px 0}.leaflet-bottom.leaflet-right .leaflet-control-attribution{margin-bottom:84px}.l3-card td{padding:10px 12px}.l3-tiles-dark{filter:invert()hue-rotate(180deg)brightness(.88)contrast(.92)saturate(.55)}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}', g2 = '.leaflet-pane,.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-tile-container,.leaflet-pane>svg,.leaflet-pane>canvas,.leaflet-zoom-box,.leaflet-image-layer,.leaflet-layer{position:absolute;left:0;top:0}.leaflet-container{overflow:hidden}.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-user-drag:none}.leaflet-tile::selection{background:transparent}.leaflet-safari .leaflet-tile{image-rendering:-webkit-optimize-contrast}.leaflet-safari .leaflet-tile-container{width:1600px;height:1600px;-webkit-transform-origin:0 0}.leaflet-marker-icon,.leaflet-marker-shadow{display:block}.leaflet-container .leaflet-overlay-pane svg{max-width:none!important;max-height:none!important}.leaflet-container .leaflet-marker-pane img,.leaflet-container .leaflet-shadow-pane img,.leaflet-container .leaflet-tile-pane img,.leaflet-container img.leaflet-image-layer,.leaflet-container .leaflet-tile{max-width:none!important;max-height:none!important;width:auto;padding:0}.leaflet-container img.leaflet-tile{mix-blend-mode:plus-lighter}.leaflet-container.leaflet-touch-zoom{-ms-touch-action:pan-x pan-y;touch-action:pan-x pan-y}.leaflet-container.leaflet-touch-drag{-ms-touch-action:pinch-zoom;touch-action:none;touch-action:pinch-zoom}.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom{-ms-touch-action:none;touch-action:none}.leaflet-container{-webkit-tap-highlight-color:transparent}.leaflet-container a{-webkit-tap-highlight-color:rgba(51,181,229,.4)}.leaflet-tile{filter:inherit;visibility:hidden}.leaflet-tile-loaded{visibility:inherit}.leaflet-zoom-box{width:0;height:0;-moz-box-sizing:border-box;box-sizing:border-box;z-index:800}.leaflet-overlay-pane svg{-moz-user-select:none}.leaflet-pane{z-index:400}.leaflet-tile-pane{z-index:200}.leaflet-overlay-pane{z-index:400}.leaflet-shadow-pane{z-index:500}.leaflet-marker-pane{z-index:600}.leaflet-tooltip-pane{z-index:650}.leaflet-popup-pane{z-index:700}.leaflet-map-pane canvas{z-index:100}.leaflet-map-pane svg{z-index:200}.leaflet-vml-shape{width:1px;height:1px}.lvml{behavior:url(#default#VML);display:inline-block;position:absolute}.leaflet-control{position:relative;z-index:800;pointer-events:visiblePainted;pointer-events:auto}.leaflet-top,.leaflet-bottom{position:absolute;z-index:1000;pointer-events:none}.leaflet-top{top:0}.leaflet-right{right:0}.leaflet-bottom{bottom:0}.leaflet-left{left:0}.leaflet-control{float:left;clear:both}.leaflet-right .leaflet-control{float:right}.leaflet-top .leaflet-control{margin-top:10px}.leaflet-bottom .leaflet-control{margin-bottom:10px}.leaflet-left .leaflet-control{margin-left:10px}.leaflet-right .leaflet-control{margin-right:10px}.leaflet-fade-anim .leaflet-popup{opacity:0;-webkit-transition:opacity .2s linear;-moz-transition:opacity .2s linear;transition:opacity .2s linear}.leaflet-fade-anim .leaflet-map-pane .leaflet-popup{opacity:1}.leaflet-zoom-animated{-webkit-transform-origin:0 0;-ms-transform-origin:0 0;transform-origin:0 0}svg.leaflet-zoom-animated{will-change:transform}.leaflet-zoom-anim .leaflet-zoom-animated{-webkit-transition:-webkit-transform .25s cubic-bezier(0,0,.25,1);-moz-transition:-moz-transform .25s cubic-bezier(0,0,.25,1);transition:transform .25s cubic-bezier(0,0,.25,1)}.leaflet-zoom-anim .leaflet-tile,.leaflet-pan-anim .leaflet-tile{-webkit-transition:none;-moz-transition:none;transition:none}.leaflet-zoom-anim .leaflet-zoom-hide{visibility:hidden}.leaflet-interactive{cursor:pointer}.leaflet-grab{cursor:-webkit-grab;cursor:-moz-grab;cursor:grab}.leaflet-crosshair,.leaflet-crosshair .leaflet-interactive{cursor:crosshair}.leaflet-popup-pane,.leaflet-control{cursor:auto}.leaflet-dragging .leaflet-grab,.leaflet-dragging .leaflet-grab .leaflet-interactive,.leaflet-dragging .leaflet-marker-draggable{cursor:move;cursor:-webkit-grabbing;cursor:-moz-grabbing;cursor:grabbing}.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer,.leaflet-pane>svg path,.leaflet-tile-container{pointer-events:none}.leaflet-marker-icon.leaflet-interactive,.leaflet-image-layer.leaflet-interactive,.leaflet-pane>svg path.leaflet-interactive,svg.leaflet-image-layer.leaflet-interactive path{pointer-events:visiblePainted;pointer-events:auto}.leaflet-container{background:#ddd;outline-offset:1px}.leaflet-container a{color:#0078a8}.leaflet-zoom-box{border:2px dotted #38f;background:#ffffff80}.leaflet-container{font-family:Helvetica Neue,Arial,Helvetica,sans-serif;font-size:12px;font-size:.75rem;line-height:1.5}.leaflet-bar{box-shadow:0 1px 5px #000000a6;border-radius:4px}.leaflet-bar a{background-color:#fff;border-bottom:1px solid #ccc;width:26px;height:26px;line-height:26px;display:block;text-align:center;text-decoration:none;color:#000}.leaflet-bar a,.leaflet-control-layers-toggle{background-position:50% 50%;background-repeat:no-repeat;display:block}.leaflet-bar a:hover,.leaflet-bar a:focus{background-color:#f4f4f4}.leaflet-bar a:first-child{border-top-left-radius:4px;border-top-right-radius:4px}.leaflet-bar a:last-child{border-bottom-left-radius:4px;border-bottom-right-radius:4px;border-bottom:none}.leaflet-bar a.leaflet-disabled{cursor:default;background-color:#f4f4f4;color:#bbb}.leaflet-touch .leaflet-bar a{width:30px;height:30px;line-height:30px}.leaflet-touch .leaflet-bar a:first-child{border-top-left-radius:2px;border-top-right-radius:2px}.leaflet-touch .leaflet-bar a:last-child{border-bottom-left-radius:2px;border-bottom-right-radius:2px}.leaflet-control-zoom-in,.leaflet-control-zoom-out{font:700 18px Lucida Console,Monaco,monospace;text-indent:1px}.leaflet-touch .leaflet-control-zoom-in,.leaflet-touch .leaflet-control-zoom-out{font-size:22px}.leaflet-control-layers{box-shadow:0 1px 5px #0006;background:#fff;border-radius:5px}.leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAQAAAADQ4RFAAACf0lEQVR4AY1UM3gkARTePdvdoTxXKc+qTl3aU5U6b2Kbkz3Gtq3Zw6ziLGNPzrYx7946Tr6/ee/XeCQ4D3ykPtL5tHno4n0d/h3+xfuWHGLX81cn7r0iTNzjr7LrlxCqPtkbTQEHeqOrTy4Yyt3VCi/IOB0v7rVC7q45Q3Gr5K6jt+3Gl5nCoDD4MtO+j96Wu8atmhGqcNGHObuf8OM/x3AMx38+4Z2sPqzCxRFK2aF2e5Jol56XTLyggAMTL56XOMoS1W4pOyjUcGGQdZxU6qRh7B9Zp+PfpOFlqt0zyDZckPi1ttmIp03jX8gyJ8a/PG2yutpS/Vol7peZIbZcKBAEEheEIAgFbDkz5H6Zrkm2hVWGiXKiF4Ycw0RWKdtC16Q7qe3X4iOMxruonzegJzWaXFrU9utOSsLUmrc0YjeWYjCW4PDMADElpJSSQ0vQvA1Tm6/JlKnqFs1EGyZiFCqnRZTEJJJiKRYzVYzJck2Rm6P4iH+cmSY0YzimYa8l0EtTODFWhcMIMVqdsI2uiTvKmTisIDHJ3od5GILVhBCarCfVRmo4uTjkhrhzkiBV7SsaqS+TzrzM1qpGGUFt28pIySQHR6h7F6KSwGWm97ay+Z+ZqMcEjEWebE7wxCSQwpkhJqoZA5ivCdZDjJepuJ9IQjGGUmuXJdBFUygxVqVsxFsLMbDe8ZbDYVCGKxs+W080max1hFCarCfV+C1KATwcnvE9gRRuMP2prdbWGowm1KB1y+zwMMENkM755cJ2yPDtqhTI6ED1M/82yIDtC/4j4BijjeObflpO9I9MwXTCsSX8jWAFeHr05WoLTJ5G8IQVS/7vwR6ohirYM7f6HzYpogfS3R2OAAAAAElFTkSuQmCC);width:36px;height:36px}.leaflet-retina .leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAA0CAQAAABvcdNgAAAEsklEQVR4AWL4TydIhpZK1kpWOlg0w3ZXP6D2soBtG42jeI6ZmQTHzAxiTbSJsYLjO9HhP+WOmcuhciVnmHVQcJnp7DFvScowZorad/+V/fVzMdMT2g9Cv9guXGv/7pYOrXh2U+RRR3dSd9JRx6bIFc/ekqHI29JC6pJ5ZEh1yWkhkbcFeSjxgx3L2m1cb1C7bceyxA+CNjT/Ifff+/kDk2u/w/33/IeCMOSaWZ4glosqT3DNnNZQ7Cs58/3Ce5HL78iZH/vKVIaYlqzfdLu8Vi7dnvUbEza5Idt36tquZFldl6N5Z/POLof0XLK61mZCmJSWjVF9tEjUluu74IUXvgttuVIHE7YxSkaYhJZam7yiM9Pv82JYfl9nptxZaxMJE4YSPty+vF0+Y2up9d3wwijfjZbabqm/3bZ9ecKHsiGmRflnn1MW4pjHf9oLufyn2z3y1D6n8g8TZhxyzipLNPnAUpsOiuWimg52psrTZYnOWYNDTMuWBWa0tJb4rgq1UvmutpaYEbZlwU3CLJm/ayYjHW5/h7xWLn9Hh1vepDkyf7dE7MtT5LR4e7yYpHrkhOUpEfssBLq2pPhAqoSWKUkk7EDqkmK6RrCEzqDjhNDWNE+XSMvkJRDWlZTmCW0l0PHQGRZY5t1L83kT0Y3l2SItk5JAWHl2dCOBm+fPu3fo5/3v61RMCO9Jx2EEYYhb0rmNQMX/vm7gqOEJLcXTGw3CAuRNeyaPWwjR8PRqKQ1PDA/dpv+on9Shox52WFnx0KY8onHayrJzm87i5h9xGw/tfkev0jGsQizqezUKjk12hBMKJ4kbCqGPVNXudyyrShovGw5CgxsRICxF6aRmSjlBnHRzg7Gx8fKqEubI2rahQYdR1YgDIRQO7JvQyD52hoIQx0mxa0ODtW2Iozn1le2iIRdzwWewedyZzewidueOGqlsn1MvcnQpuVwLGG3/IR1hIKxCjelIDZ8ldqWz25jWAsnldEnK0Zxro19TGVb2ffIZEsIO89EIEDvKMPrzmBOQcKQ+rroye6NgRRxqR4U8EAkz0CL6uSGOm6KQCdWjvjRiSP1BPalCRS5iQYiEIvxuBMJEWgzSoHADcVMuN7IuqqTeyUPq22qFimFtxDyBBJEwNyt6TM88blFHao/6tWWhuuOM4SAK4EI4QmFHA+SEyWlp4EQoJ13cYGzMu7yszEIBOm2rVmHUNqwAIQabISNMRstmdhNWcFLsSm+0tjJH1MdRxO5Nx0WDMhCtgD6OKgZeljJqJKc9po8juskR9XN0Y1lZ3mWjLR9JCO1jRDMd0fpYC2VnvjBSEFg7wBENc0R9HFlb0xvF1+TBEpF68d+DHR6IOWVv2BECtxo46hOFUBd/APU57WIoEwJhIi2CdpyZX0m93BZicktMj1AS9dClteUFAUNUIEygRZCtik5zSxI9MubTBH1GOiHsiLJ3OCoSZkILa9PxiN0EbvhsAo8tdAf9Seepd36lGWHmtNANTv5Jd0z4QYyeo/UEJqxKRpg5LZx6btLPsOaEmdMyxYdlc8LMaJnikDlhclqmPiQnTEpLUIZEwkRagjYkEibQErwhkTAKCLQEbUgkzJQWc/0PstHHcfEdQ+UAAAAASUVORK5CYII=);background-size:26px 26px}.leaflet-touch .leaflet-control-layers-toggle{width:44px;height:44px}.leaflet-control-layers .leaflet-control-layers-list,.leaflet-control-layers-expanded .leaflet-control-layers-toggle{display:none}.leaflet-control-layers-expanded .leaflet-control-layers-list{display:block;position:relative}.leaflet-control-layers-expanded{padding:6px 10px 6px 6px;color:#333;background:#fff}.leaflet-control-layers-scrollbar{overflow-y:scroll;overflow-x:hidden;padding-right:5px}.leaflet-control-layers-selector{margin-top:2px;position:relative;top:1px}.leaflet-control-layers label{display:block;font-size:13px;font-size:1.08333em}.leaflet-control-layers-separator{height:0;border-top:1px solid #ddd;margin:5px -10px 5px -6px}.leaflet-default-icon-path{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=)}.leaflet-container .leaflet-control-attribution{background:#fff;background:#fffc;margin:0}.leaflet-control-attribution,.leaflet-control-scale-line{padding:0 5px;color:#333;line-height:1.4}.leaflet-control-attribution a{text-decoration:none}.leaflet-control-attribution a:hover,.leaflet-control-attribution a:focus{text-decoration:underline}.leaflet-attribution-flag{display:inline!important;vertical-align:baseline!important;width:1em;height:.6669em}.leaflet-left .leaflet-control-scale{margin-left:5px}.leaflet-bottom .leaflet-control-scale{margin-bottom:5px}.leaflet-control-scale-line{border:2px solid #777;border-top:none;line-height:1.1;padding:2px 5px 1px;white-space:nowrap;-moz-box-sizing:border-box;box-sizing:border-box;background:#fffc;text-shadow:1px 1px #fff}.leaflet-control-scale-line:not(:first-child){border-top:2px solid #777;border-bottom:none;margin-top:-2px}.leaflet-control-scale-line:not(:first-child):not(:last-child){border-bottom:2px solid #777}.leaflet-touch .leaflet-control-attribution,.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{box-shadow:none}.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{border:2px solid rgba(0,0,0,.2);background-clip:padding-box}.leaflet-popup{position:absolute;text-align:center;margin-bottom:20px}.leaflet-popup-content-wrapper{padding:1px;text-align:left;border-radius:12px}.leaflet-popup-content{margin:13px 24px 13px 20px;line-height:1.3;font-size:13px;font-size:1.08333em;min-height:1px}.leaflet-popup-content p{margin:1.3em 0}.leaflet-popup-tip-container{width:40px;height:20px;position:absolute;left:50%;margin-top:-1px;margin-left:-20px;overflow:hidden;pointer-events:none}.leaflet-popup-tip{width:17px;height:17px;padding:1px;margin:-10px auto 0;pointer-events:auto;-webkit-transform:rotate(45deg);-moz-transform:rotate(45deg);-ms-transform:rotate(45deg);transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{background:#fff;color:#333;box-shadow:0 3px 14px #0006}.leaflet-container a.leaflet-popup-close-button{position:absolute;top:0;right:0;border:none;text-align:center;width:24px;height:24px;font:16px/24px Tahoma,Verdana,sans-serif;color:#757575;text-decoration:none;background:transparent}.leaflet-container a.leaflet-popup-close-button:hover,.leaflet-container a.leaflet-popup-close-button:focus{color:#585858}.leaflet-popup-scrolled{overflow:auto}.leaflet-oldie .leaflet-popup-content-wrapper{-ms-zoom:1}.leaflet-oldie .leaflet-popup-tip{width:24px;margin:0 auto;-ms-filter:"progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";filter:progid:DXImageTransform.Microsoft.Matrix(M11=.70710678,M12=.70710678,M21=-.70710678,M22=.70710678)}.leaflet-oldie .leaflet-control-zoom,.leaflet-oldie .leaflet-control-layers,.leaflet-oldie .leaflet-popup-content-wrapper,.leaflet-oldie .leaflet-popup-tip{border:1px solid #999}.leaflet-div-icon{background:#fff;border:1px solid #666}.leaflet-tooltip{position:absolute;padding:6px;background-color:#fff;border:1px solid #fff;border-radius:3px;color:#222;white-space:nowrap;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;pointer-events:none;box-shadow:0 1px 3px #0006}.leaflet-tooltip.leaflet-interactive{cursor:pointer;pointer-events:auto}.leaflet-tooltip-top:before,.leaflet-tooltip-bottom:before,.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{position:absolute;pointer-events:none;border:6px solid transparent;background:transparent;content:""}.leaflet-tooltip-bottom{margin-top:6px}.leaflet-tooltip-top{margin-top:-6px}.leaflet-tooltip-bottom:before,.leaflet-tooltip-top:before{left:50%;margin-left:-6px}.leaflet-tooltip-top:before{bottom:0;margin-bottom:-12px;border-top-color:#fff}.leaflet-tooltip-bottom:before{top:0;margin-top:-12px;margin-left:-6px;border-bottom-color:#fff}.leaflet-tooltip-left{margin-left:-6px}.leaflet-tooltip-right{margin-left:6px}.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{top:50%;margin-top:-6px}.leaflet-tooltip-left:before{right:0;margin-right:-12px;border-left-color:#fff}.leaflet-tooltip-right:before{left:0;margin-left:-12px;border-right-color:#fff}@media print{.leaflet-control{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
Tb.autoAddCss = !1;
class v2 extends HTMLElement {
  constructor() {
    super(...arguments);
    tc(this, "_hass");
    tc(this, "root");
    tc(this, "mounted", !1);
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
    p.textContent = g2 + wb.css() + kv;
    const _ = document.createElement("div");
    _.style.height = "100%", d.append(p, _);
    const S = document.createElement("style");
    S.textContent = (kv.match(/@property[^{]+\{[^}]*\}/g) ?? []).join(`
`), document.head.appendChild(S), this.style.display = "block", this.style.height = "calc(100vh - var(--header-height, 56px))", this.style.overflow = "auto", this.root = Sy.createRoot(_);
    const E = {
      callWS: (Z) => this._hass.callWS(Z),
      get themes() {
        var Z;
        return (Z = U._hass) == null ? void 0 : Z.themes;
      }
    }, U = this;
    this.root.render(/* @__PURE__ */ Y.jsx(p2, { hass: E }));
  }
  disconnectedCallback() {
    var d;
    (d = this.root) == null || d.unmount(), this.mounted = !1;
  }
}
customElements.get("life360-history-panel") || customElements.define("life360-history-panel", v2);
