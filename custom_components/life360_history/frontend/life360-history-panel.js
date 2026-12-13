var b1 = Object.defineProperty;
var x1 = (u, d, m) => d in u ? b1(u, d, { enumerable: !0, configurable: !0, writable: !0, value: m }) : u[d] = m;
var ac = (u, d, m) => x1(u, typeof d != "symbol" ? d + "" : d, m);
function yd(u) {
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
var Ig;
function S1() {
  if (Ig) return ds;
  Ig = 1;
  var u = Symbol.for("react.transitional.element"), d = Symbol.for("react.fragment");
  function m(p, _, x) {
    var E = null;
    if (x !== void 0 && (E = "" + x), _.key !== void 0 && (E = "" + _.key), "key" in _) {
      x = {};
      for (var Z in _)
        Z !== "key" && (x[Z] = _[Z]);
    } else x = _;
    return _ = x.ref, {
      $$typeof: u,
      type: p,
      key: E,
      ref: _ !== void 0 ? _ : null,
      props: x
    };
  }
  return ds.Fragment = d, ds.jsx = m, ds.jsxs = m, ds;
}
var Kg;
function T1() {
  return Kg || (Kg = 1, Zh.exports = S1()), Zh.exports;
}
var S = T1(), Hh = { exports: {} }, ms = {}, kh = { exports: {} }, Ph = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jg;
function w1() {
  return Jg || (Jg = 1, (function(u) {
    function d(et, _t) {
      var tt = et.length;
      et.push(_t);
      t: for (; 0 < tt; ) {
        var Zt = tt - 1 >>> 1, nt = et[Zt];
        if (0 < _(nt, _t))
          et[Zt] = _t, et[tt] = nt, tt = Zt;
        else break t;
      }
    }
    function m(et) {
      return et.length === 0 ? null : et[0];
    }
    function p(et) {
      if (et.length === 0) return null;
      var _t = et[0], tt = et.pop();
      if (tt !== _t) {
        et[0] = tt;
        t: for (var Zt = 0, nt = et.length, Rt = nt >>> 1; Zt < Rt; ) {
          var ee = 2 * (Zt + 1) - 1, he = et[ee], w = ee + 1, H = et[w];
          if (0 > _(he, tt))
            w < nt && 0 > _(H, he) ? (et[Zt] = H, et[w] = tt, Zt = w) : (et[Zt] = he, et[ee] = tt, Zt = ee);
          else if (w < nt && 0 > _(H, tt))
            et[Zt] = H, et[w] = tt, Zt = w;
          else break t;
        }
      }
      return _t;
    }
    function _(et, _t) {
      var tt = et.sortIndex - _t.sortIndex;
      return tt !== 0 ? tt : et.id - _t.id;
    }
    if (u.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var x = performance;
      u.unstable_now = function() {
        return x.now();
      };
    } else {
      var E = Date, Z = E.now();
      u.unstable_now = function() {
        return E.now() - Z;
      };
    }
    var U = [], V = [], B = 1, T = null, k = 3, $ = !1, xt = !1, P = !1, G = !1, ot = typeof setTimeout == "function" ? setTimeout : null, K = typeof clearTimeout == "function" ? clearTimeout : null, rt = typeof setImmediate < "u" ? setImmediate : null;
    function mt(et) {
      for (var _t = m(V); _t !== null; ) {
        if (_t.callback === null) p(V);
        else if (_t.startTime <= et)
          p(V), _t.sortIndex = _t.expirationTime, d(U, _t);
        else break;
        _t = m(V);
      }
    }
    function wt(et) {
      if (P = !1, mt(et), !xt)
        if (m(U) !== null)
          xt = !0, X || (X = !0, Ut());
        else {
          var _t = m(V);
          _t !== null && $t(wt, _t.startTime - et);
        }
    }
    var X = !1, Q = -1, at = 5, jt = -1;
    function Nt() {
      return G ? !0 : !(u.unstable_now() - jt < at);
    }
    function zt() {
      if (G = !1, X) {
        var et = u.unstable_now();
        jt = et;
        var _t = !0;
        try {
          t: {
            xt = !1, P && (P = !1, K(Q), Q = -1), $ = !0;
            var tt = k;
            try {
              e: {
                for (mt(et), T = m(U); T !== null && !(T.expirationTime > et && Nt()); ) {
                  var Zt = T.callback;
                  if (typeof Zt == "function") {
                    T.callback = null, k = T.priorityLevel;
                    var nt = Zt(
                      T.expirationTime <= et
                    );
                    if (et = u.unstable_now(), typeof nt == "function") {
                      T.callback = nt, mt(et), _t = !0;
                      break e;
                    }
                    T === m(U) && p(U), mt(et);
                  } else p(U);
                  T = m(U);
                }
                if (T !== null) _t = !0;
                else {
                  var Rt = m(V);
                  Rt !== null && $t(
                    wt,
                    Rt.startTime - et
                  ), _t = !1;
                }
              }
              break t;
            } finally {
              T = null, k = tt, $ = !1;
            }
            _t = void 0;
          }
        } finally {
          _t ? Ut() : X = !1;
        }
      }
    }
    var Ut;
    if (typeof rt == "function")
      Ut = function() {
        rt(zt);
      };
    else if (typeof MessageChannel < "u") {
      var be = new MessageChannel(), ce = be.port2;
      be.port1.onmessage = zt, Ut = function() {
        ce.postMessage(null);
      };
    } else
      Ut = function() {
        ot(zt, 0);
      };
    function $t(et, _t) {
      Q = ot(function() {
        et(u.unstable_now());
      }, _t);
    }
    u.unstable_IdlePriority = 5, u.unstable_ImmediatePriority = 1, u.unstable_LowPriority = 4, u.unstable_NormalPriority = 3, u.unstable_Profiling = null, u.unstable_UserBlockingPriority = 2, u.unstable_cancelCallback = function(et) {
      et.callback = null;
    }, u.unstable_forceFrameRate = function(et) {
      0 > et || 125 < et ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : at = 0 < et ? Math.floor(1e3 / et) : 5;
    }, u.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, u.unstable_next = function(et) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var _t = 3;
          break;
        default:
          _t = k;
      }
      var tt = k;
      k = _t;
      try {
        return et();
      } finally {
        k = tt;
      }
    }, u.unstable_requestPaint = function() {
      G = !0;
    }, u.unstable_runWithPriority = function(et, _t) {
      switch (et) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          et = 3;
      }
      var tt = k;
      k = et;
      try {
        return _t();
      } finally {
        k = tt;
      }
    }, u.unstable_scheduleCallback = function(et, _t, tt) {
      var Zt = u.unstable_now();
      switch (typeof tt == "object" && tt !== null ? (tt = tt.delay, tt = typeof tt == "number" && 0 < tt ? Zt + tt : Zt) : tt = Zt, et) {
        case 1:
          var nt = -1;
          break;
        case 2:
          nt = 250;
          break;
        case 5:
          nt = 1073741823;
          break;
        case 4:
          nt = 1e4;
          break;
        default:
          nt = 5e3;
      }
      return nt = tt + nt, et = {
        id: B++,
        callback: _t,
        priorityLevel: et,
        startTime: tt,
        expirationTime: nt,
        sortIndex: -1
      }, tt > Zt ? (et.sortIndex = tt, d(V, et), m(U) === null && et === m(V) && (P ? (K(Q), Q = -1) : P = !0, $t(wt, tt - Zt))) : (et.sortIndex = nt, d(U, et), xt || $ || (xt = !0, X || (X = !0, Ut()))), et;
    }, u.unstable_shouldYield = Nt, u.unstable_wrapCallback = function(et) {
      var _t = k;
      return function() {
        var tt = k;
        k = _t;
        try {
          return et.apply(this, arguments);
        } finally {
          k = tt;
        }
      };
    };
  })(Ph)), Ph;
}
var Fg;
function z1() {
  return Fg || (Fg = 1, kh.exports = w1()), kh.exports;
}
var qh = { exports: {} }, Mt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wg;
function E1() {
  if (Wg) return Mt;
  Wg = 1;
  var u = Symbol.for("react.transitional.element"), d = Symbol.for("react.portal"), m = Symbol.for("react.fragment"), p = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), E = Symbol.for("react.context"), Z = Symbol.for("react.forward_ref"), U = Symbol.for("react.suspense"), V = Symbol.for("react.memo"), B = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), k = Symbol.for("react.view_transition"), $ = Symbol.iterator;
  function xt(w) {
    return w === null || typeof w != "object" ? null : (w = $ && w[$] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var P = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, G = Object.assign, ot = {};
  function K(w, H, F) {
    this.props = w, this.context = H, this.refs = ot, this.updater = F || P;
  }
  K.prototype.isReactComponent = {}, K.prototype.setState = function(w, H) {
    if (typeof w != "object" && typeof w != "function" && w != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, w, H, "setState");
  }, K.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function rt() {
  }
  rt.prototype = K.prototype;
  function mt(w, H, F) {
    this.props = w, this.context = H, this.refs = ot, this.updater = F || P;
  }
  var wt = mt.prototype = new rt();
  wt.constructor = mt, G(wt, K.prototype), wt.isPureReactComponent = !0;
  var X = Array.isArray;
  function Q() {
  }
  var at = { H: null, A: null, T: null, S: null }, jt = Object.prototype.hasOwnProperty;
  function Nt(w, H, F) {
    var ut = F.ref;
    return {
      $$typeof: u,
      type: w,
      key: H,
      ref: ut !== void 0 ? ut : null,
      props: F
    };
  }
  function zt(w, H) {
    return Nt(w.type, H, w.props);
  }
  function Ut(w) {
    return typeof w == "object" && w !== null && w.$$typeof === u;
  }
  function be(w) {
    var H = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(F) {
      return H[F];
    });
  }
  var ce = /\/+/g;
  function $t(w, H) {
    return typeof w == "object" && w !== null && w.key != null ? be("" + w.key) : H.toString(36);
  }
  function et(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (typeof w.status == "string" ? w.then(Q, Q) : (w.status = "pending", w.then(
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
  function _t(w, H, F, ut, Et) {
    var Ht = typeof w;
    (Ht === "undefined" || Ht === "boolean") && (w = null);
    var qt = !1;
    if (w === null) qt = !0;
    else
      switch (Ht) {
        case "bigint":
        case "string":
        case "number":
          qt = !0;
          break;
        case "object":
          switch (w.$$typeof) {
            case u:
            case d:
              qt = !0;
              break;
            case B:
              return qt = w._init, _t(
                qt(w._payload),
                H,
                F,
                ut,
                Et
              );
          }
      }
    if (qt)
      return Et = Et(w), qt = ut === "" ? "." + $t(w, 0) : ut, X(Et) ? (F = "", qt != null && (F = qt.replace(ce, "$&/") + "/"), _t(Et, H, F, "", function(Fe) {
        return Fe;
      })) : Et != null && (Ut(Et) && (Et = zt(
        Et,
        F + (Et.key == null || w && w.key === Et.key ? "" : ("" + Et.key).replace(
          ce,
          "$&/"
        ) + "/") + qt
      )), H.push(Et)), 1;
    qt = 0;
    var ft = ut === "" ? "." : ut + ":";
    if (X(w))
      for (var yt = 0; yt < w.length; yt++)
        ut = w[yt], Ht = ft + $t(ut, yt), qt += _t(
          ut,
          H,
          F,
          Ht,
          Et
        );
    else if (yt = xt(w), typeof yt == "function")
      for (w = yt.call(w), yt = 0; !(ut = w.next()).done; )
        ut = ut.value, Ht = ft + $t(ut, yt++), qt += _t(
          ut,
          H,
          F,
          Ht,
          Et
        );
    else if (Ht === "object") {
      if (typeof w.then == "function")
        return _t(
          et(w),
          H,
          F,
          ut,
          Et
        );
      throw H = String(w), Error(
        "Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return qt;
  }
  function tt(w, H, F) {
    if (w == null) return w;
    var ut = [], Et = 0;
    return _t(w, ut, "", "", function(Ht) {
      return H.call(F, Ht, Et++);
    }), ut;
  }
  function Zt(w) {
    if (w._status === -1) {
      var H = w._result, F = H();
      F.then(
        function(ut) {
          (w._status === 0 || w._status === -1) && (w._status = 1, w._result = ut, F.status === void 0 && (F.status = "fulfilled", F.value = ut));
        },
        function(ut) {
          (w._status === 0 || w._status === -1) && (w._status = 2, w._result = ut, F.status === void 0 && (F.status = "rejected", F.reason = ut));
        }
      ), w._status === -1 && (w._status = 0, w._result = F);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var nt = typeof reportError == "function" ? reportError : function(w) {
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
  function Rt(w) {
    var H = at.T, F = {};
    F.types = H !== null ? H.types : null, at.T = F;
    try {
      var ut = w(), Et = at.S;
      Et !== null && Et(F, ut), typeof ut == "object" && ut !== null && typeof ut.then == "function" && ut.then(Q, nt);
    } catch (Ht) {
      nt(Ht);
    } finally {
      H !== null && F.types !== null && (H.types = F.types), at.T = H;
    }
  }
  function ee(w) {
    var H = at.T;
    if (H !== null) {
      var F = H.types;
      F === null ? H.types = [w] : F.indexOf(w) === -1 && F.push(w);
    } else Rt(ee.bind(null, w));
  }
  var he = {
    map: tt,
    forEach: function(w, H, F) {
      tt(
        w,
        function() {
          H.apply(this, arguments);
        },
        F
      );
    },
    count: function(w) {
      var H = 0;
      return tt(w, function() {
        H++;
      }), H;
    },
    toArray: function(w) {
      return tt(w, function(H) {
        return H;
      }) || [];
    },
    only: function(w) {
      if (!Ut(w))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return w;
    }
  };
  return Mt.Activity = T, Mt.Children = he, Mt.Component = K, Mt.Fragment = m, Mt.Profiler = _, Mt.PureComponent = mt, Mt.StrictMode = p, Mt.Suspense = U, Mt.ViewTransition = k, Mt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = at, Mt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(w) {
      return at.H.useMemoCache(w);
    }
  }, Mt.addTransitionType = ee, Mt.cache = function(w) {
    return function() {
      return w.apply(null, arguments);
    };
  }, Mt.cacheSignal = function() {
    return null;
  }, Mt.cloneElement = function(w, H, F) {
    if (w == null)
      throw Error(
        "The argument must be a React element, but you passed " + w + "."
      );
    var ut = G({}, w.props), Et = w.key;
    if (H != null)
      for (Ht in H.key !== void 0 && (Et = "" + H.key), H)
        !jt.call(H, Ht) || Ht === "key" || Ht === "__self" || Ht === "__source" || Ht === "ref" && H.ref === void 0 || (ut[Ht] = H[Ht]);
    var Ht = arguments.length - 2;
    if (Ht === 1) ut.children = F;
    else if (1 < Ht) {
      for (var qt = Array(Ht), ft = 0; ft < Ht; ft++)
        qt[ft] = arguments[ft + 2];
      ut.children = qt;
    }
    return Nt(w.type, Et, ut);
  }, Mt.createContext = function(w) {
    return w = {
      $$typeof: E,
      _currentValue: w,
      _currentValue2: w,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, w.Provider = w, w.Consumer = {
      $$typeof: x,
      _context: w
    }, w;
  }, Mt.createElement = function(w, H, F) {
    var ut, Et = {}, Ht = null;
    if (H != null)
      for (ut in H.key !== void 0 && (Ht = "" + H.key), H)
        jt.call(H, ut) && ut !== "key" && ut !== "__self" && ut !== "__source" && (Et[ut] = H[ut]);
    var qt = arguments.length - 2;
    if (qt === 1) Et.children = F;
    else if (1 < qt) {
      for (var ft = Array(qt), yt = 0; yt < qt; yt++)
        ft[yt] = arguments[yt + 2];
      Et.children = ft;
    }
    if (w && w.defaultProps)
      for (ut in qt = w.defaultProps, qt)
        Et[ut] === void 0 && (Et[ut] = qt[ut]);
    return Nt(w, Ht, Et);
  }, Mt.createRef = function() {
    return { current: null };
  }, Mt.forwardRef = function(w) {
    return { $$typeof: Z, render: w };
  }, Mt.isValidElement = Ut, Mt.lazy = function(w) {
    return {
      $$typeof: B,
      _payload: { _status: -1, _result: w },
      _init: Zt
    };
  }, Mt.memo = function(w, H) {
    return {
      $$typeof: V,
      type: w,
      compare: H === void 0 ? null : H
    };
  }, Mt.startTransition = Rt, Mt.unstable_useCacheRefresh = function() {
    return at.H.useCacheRefresh();
  }, Mt.use = function(w) {
    return at.H.use(w);
  }, Mt.useActionState = function(w, H, F) {
    return at.H.useActionState(w, H, F);
  }, Mt.useCallback = function(w, H) {
    return at.H.useCallback(w, H);
  }, Mt.useContext = function(w) {
    return at.H.useContext(w);
  }, Mt.useDebugValue = function() {
  }, Mt.useDeferredValue = function(w, H) {
    return at.H.useDeferredValue(w, H);
  }, Mt.useEffect = function(w, H) {
    return at.H.useEffect(w, H);
  }, Mt.useEffectEvent = function(w) {
    return at.H.useEffectEvent(w);
  }, Mt.useId = function() {
    return at.H.useId();
  }, Mt.useImperativeHandle = function(w, H, F) {
    return at.H.useImperativeHandle(w, H, F);
  }, Mt.useInsertionEffect = function(w, H) {
    return at.H.useInsertionEffect(w, H);
  }, Mt.useLayoutEffect = function(w, H) {
    return at.H.useLayoutEffect(w, H);
  }, Mt.useMemo = function(w, H) {
    return at.H.useMemo(w, H);
  }, Mt.useOptimistic = function(w, H) {
    return at.H.useOptimistic(w, H);
  }, Mt.useReducer = function(w, H, F) {
    return at.H.useReducer(w, H, F);
  }, Mt.useRef = function(w) {
    return at.H.useRef(w);
  }, Mt.useState = function(w) {
    return at.H.useState(w);
  }, Mt.useSyncExternalStore = function(w, H, F) {
    return at.H.useSyncExternalStore(
      w,
      H,
      F
    );
  }, Mt.useTransition = function() {
    return at.H.useTransition();
  }, Mt.version = "19.3.1", Mt;
}
var $g;
function bd() {
  return $g || ($g = 1, qh.exports = E1()), qh.exports;
}
var Yh = { exports: {} }, Je = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tv;
function A1() {
  if (tv) return Je;
  tv = 1;
  var u = bd();
  function d(B) {
    var T = "https://react.dev/errors/" + B;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var k = 2; k < arguments.length; k++)
        T += "&args[]=" + encodeURIComponent(arguments[k]);
    }
    return "Minified React error #" + B + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, _ = Symbol.for("react.portal"), x = Symbol.for("react.recoverable"), E = Symbol.for("react.optimistic_key");
  function Z(B, T, k) {
    var $ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: $ == null ? null : $ === E ? E : "" + $,
      children: B,
      containerInfo: T,
      implementation: k
    };
  }
  var U = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function V(B, T) {
    if (B === "font") return "";
    if (typeof T == "string")
      return T === "use-credentials" ? T : "";
  }
  return Je.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = p, Je.browser = function(B) {
    return { $$typeof: x, _reason: B };
  }, Je.createPortal = function(B, T) {
    var k = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(d(299));
    return Z(B, T, null, k);
  }, Je.flushSync = function(B) {
    var T = U.T, k = p.p;
    try {
      if (U.T = null, p.p = 2, B) return B();
    } finally {
      U.T = T, p.p = k, p.d.f();
    }
  }, Je.preconnect = function(B, T) {
    typeof B == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, p.d.C(B, T));
  }, Je.prefetchDNS = function(B) {
    typeof B == "string" && p.d.D(B);
  }, Je.preinit = function(B, T) {
    if (typeof B == "string" && T && typeof T.as == "string") {
      var k = T.as, $ = V(k, T.crossOrigin), xt = typeof T.integrity == "string" ? T.integrity : void 0, P = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      k === "style" ? p.d.S(
        B,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: $,
          integrity: xt,
          fetchPriority: P
        }
      ) : k === "script" && p.d.X(B, {
        crossOrigin: $,
        integrity: xt,
        fetchPriority: P,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, Je.preinitModule = function(B, T) {
    if (typeof B == "string")
      if (typeof T == "object" && T !== null) {
        if (T.as == null || T.as === "script") {
          var k = V(
            T.as,
            T.crossOrigin
          );
          p.d.M(B, {
            crossOrigin: k,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
          });
        }
      } else T == null && p.d.M(B);
  }, Je.preload = function(B, T) {
    if (typeof B == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var k = T.as, $ = V(k, T.crossOrigin);
      p.d.L(B, k, {
        crossOrigin: $,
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
  }, Je.preloadModule = function(B, T) {
    if (typeof B == "string")
      if (T) {
        var k = V(T.as, T.crossOrigin);
        p.d.m(B, {
          as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
          crossOrigin: k,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
        });
      } else p.d.m(B);
  }, Je.requestFormReset = function(B) {
    p.d.r(B);
  }, Je.unstable_batchedUpdates = function(B, T) {
    return B(T);
  }, Je.useFormState = function(B, T, k) {
    return U.H.useFormState(B, T, k);
  }, Je.useFormStatus = function() {
    return U.H.useHostTransitionStatus();
  }, Je.version = "19.3.1", Je;
}
var ev;
function O1() {
  if (ev) return Yh.exports;
  ev = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (d) {
        console.error(d);
      }
  }
  return u(), Yh.exports = A1(), Yh.exports;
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
var nv;
function M1() {
  if (nv) return ms;
  nv = 1;
  var u = z1(), d = bd(), m = O1();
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
  function E(t) {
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
  function V(t) {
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
  function B(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = B(t), e !== null) return e;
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
  function k(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function $(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function xt(t) {
    var e = [null, null], i = k(t);
    return i === null || P(
      e,
      t,
      i.child,
      { foundSelf: !1 }
    ), e;
  }
  function P(t, e, i, a) {
    for (; i !== null; ) {
      if (i === e) a.foundSelf = !0;
      else if (i.tag === 5 || i.tag === 27 || i.tag === 6) {
        if (a.foundSelf) return t[1] = i, !0;
        t[0] = i;
      } else if ((i.tag !== 22 || i.memoizedState === null) && P(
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
  function G(t) {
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
  var ot = null, K = null;
  function rt(t, e, i) {
    return t === i ? !0 : t === e ? (ot = t, !0) : !1;
  }
  function mt(t, e, i) {
    return t === i ? (K = t, !1) : t === e ? (K !== null && (ot = t), !0) : !1;
  }
  function wt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function X(t, e, i) {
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
  var Q = Object.assign, at = Symbol.for("react.element"), jt = Symbol.for("react.transitional.element"), Nt = Symbol.for("react.portal"), zt = Symbol.for("react.fragment"), Ut = Symbol.for("react.strict_mode"), be = Symbol.for("react.profiler"), ce = Symbol.for("react.consumer"), $t = Symbol.for("react.context"), et = Symbol.for("react.forward_ref"), _t = Symbol.for("react.suspense"), tt = Symbol.for("react.suspense_list"), Zt = Symbol.for("react.memo"), nt = Symbol.for("react.lazy"), Rt = Symbol.for("react.activity"), ee = Symbol.for("react.legacy_hidden"), he = Symbol.for("react.memo_cache_sentinel"), w = Symbol.for("react.view_transition"), H = Symbol.for("react.recoverable"), F = Symbol.iterator;
  function ut(t) {
    return t === null || typeof t != "object" ? null : (t = F && t[F] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Et = Symbol.for("react.client.reference");
  function Ht(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Et ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case zt:
        return "Fragment";
      case be:
        return "Profiler";
      case Ut:
        return "StrictMode";
      case _t:
        return "Suspense";
      case tt:
        return "SuspenseList";
      case Rt:
        return "Activity";
      case w:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Nt:
          return "Portal";
        case $t:
          return t.displayName || "Context";
        case ce:
          return (t._context.displayName || "Context") + ".Consumer";
        case et:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Zt:
          return e = t.displayName || null, e !== null ? e : Ht(t.type) || "Memo";
        case nt:
          e = t._payload, t = t._init;
          try {
            return Ht(t(e));
          } catch {
          }
      }
    return null;
  }
  var qt = Array.isArray, ft = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, yt = m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Fe = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, J = [], st = -1;
  function Ct(t) {
    return { current: t };
  }
  function Xt(t) {
    0 > st || (t.current = J[st], J[st] = null, st--);
  }
  function Yt(t, e) {
    st++, J[st] = t.current, t.current = e;
  }
  var Be = Ct(null), ri = Ct(null), Rn = Ct(null), Ja = Ct(null);
  function Fa(t, e) {
    switch (Yt(Rn, e), Yt(ri, t), Yt(Be, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? ig(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = ig(e), t = ag(e, t);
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
    Xt(Be), Yt(Be, t);
  }
  function Wi() {
    Xt(Be), Xt(ri), Xt(Rn);
  }
  function Fo(t) {
    var e = t.memoizedState;
    e !== null && (qo._currentValue = e.memoizedState, Yt(Ja, t)), e = Be.current;
    var i = ag(e, t.type);
    e !== i && (Yt(ri, t), Yt(Be, i));
  }
  function $i(t) {
    ri.current === t && (Xt(Be), Xt(ri)), Ja.current === t && (Xt(Ja), qo._currentValue = Fe);
  }
  var kl, Wo;
  function si(t) {
    if (kl === void 0)
      try {
        throw Error();
      } catch (i) {
        var e = i.stack.trim().match(/\n( *(at )?)/);
        kl = e && e[1] || "", Wo = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + kl + t + Wo;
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
                } catch (it) {
                  var A = it;
                }
                Reflect.construct(t, [], Y);
              } else {
                try {
                  Y.call();
                } catch (it) {
                  A = it;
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
              } catch (it) {
                A = it;
              }
              (Y = t()) && typeof Y.catch == "function" && Y.catch(function() {
              });
            }
          } catch (it) {
            if (it && A && typeof it.stack == "string")
              return [it.stack, A.stack];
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
    return (i = t ? t.displayName || t.name : "") ? si(i) : "";
  }
  function _c(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return si(t.type);
      case 16:
        return si("Lazy");
      case 13:
        return t.child !== e && e !== null ? si("Suspense Fallback") : si("Suspense");
      case 19:
        return si("SuspenseList");
      case 0:
      case 15:
        return ql(t.type, !1);
      case 11:
        return ql(t.type.render, !1);
      case 1:
        return ql(t.type, !0);
      case 31:
        return si("Activity");
      case 30:
        return si("ViewTransition");
      default:
        return "";
    }
  }
  function $o(t) {
    try {
      var e = "", i = null;
      do
        e += _c(t, i), i = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Wa = Object.prototype.hasOwnProperty, Yl = u.unstable_scheduleCallback, tr = u.unstable_cancelCallback, $a = u.unstable_shouldYield, yc = u.unstable_requestPaint, an = u.unstable_now, ws = u.unstable_getCurrentPriorityLevel, er = u.unstable_ImmediatePriority, nr = u.unstable_UserBlockingPriority, Gl = u.unstable_NormalPriority, bc = u.unstable_LowPriority, zs = u.unstable_IdlePriority, xc = u.log, Sc = u.unstable_setDisableYieldValue, tl = null, qe = null;
  function ui(t) {
    if (typeof xc == "function" && Sc(t), qe && typeof qe.setStrictMode == "function")
      try {
        qe.setStrictMode(tl, t);
      } catch {
      }
  }
  var ln = Math.clz32 ? Math.clz32 : Bn, Tc = Math.log, wc = Math.LN2;
  function Bn(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Tc(t) / wc | 0) | 0;
  }
  var pt = 256, el = 262144, nl = 4194304;
  function ci(t) {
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
    return g !== 0 ? (a = g & ~r, a !== 0 ? o = ci(a) : (f &= g, f !== 0 ? o = ci(f) : i || (i = g & ~t, i !== 0 && (o = ci(i))))) : (g = a & ~r, g !== 0 ? o = ci(g) : f !== 0 ? o = ci(f) : i || (i = a & ~t, i !== 0 && (o = ci(i)))), o === 0 ? 0 : e !== 0 && e !== o && (e & r) === 0 && (r = o & -o, i = e & -e, r >= i || r === 32 && (i & 4194048) !== 0) ? e : o;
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
  function ta(t, e) {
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
  function zc(t, e, i, a, o, r) {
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
    a !== 0 && Es(t, a, 0), r !== 0 && o === 0 && t.tag !== 0 && (t.suspendedLanes |= r & ~(f & ~e));
  }
  function Es(t, e, i) {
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
  function As(t, e) {
    var i = e & -e;
    return i = (i & 42) !== 0 ? 1 : ea(i), (i & (t.suspendedLanes | e)) !== 0 ? 0 : i;
  }
  function ea(t) {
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
  function Os() {
    var t = yt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Pg(t.type));
  }
  function Ms(t, e) {
    var i = yt.p;
    try {
      return yt.p = t, e();
    } finally {
      yt.p = i;
    }
  }
  var Kn = Math.random().toString(36).slice(2), Le = "__reactFiber$" + Kn, je = "__reactProps$" + Kn, jn = "__reactContainer$" + Kn, sr = "__reactEvents$" + Kn, Cs = "__reactListeners$" + Kn, ll = "__reactHandles$" + Kn, Jt = "__reactResources$" + Kn, ne = "__reactMarker$" + Kn, Li = "__reactLoad$" + Kn;
  function Jn(t) {
    delete t[Le], delete t[je], delete t[Cs], delete t[ll];
  }
  function dn(t) {
    var e;
    if (e = t[Le]) return e;
    for (var i = t.parentNode; i; ) {
      if (e = i[jn] || i[Le]) {
        if (i = e.alternate, e.child !== null || i !== null && i.child !== null)
          for (t = xg(t); t !== null; ) {
            if (i = t[Le]) return i;
            t = xg(t);
          }
        return e;
      }
      t = i, i = t.parentNode;
    }
    return null;
  }
  function fi(t) {
    if (t = t[Le] || t[jn]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function At(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(p(33));
  }
  function se(t) {
    var e = t[Jt];
    return e || (e = t[Jt] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function xe(t) {
    t[ne] = !0;
  }
  function ol(t) {
    t[Li] = void 0;
  }
  var on = /* @__PURE__ */ new Set(), Ns = {};
  function Un(t, e) {
    mn(t, e), mn(t + "Capture", e);
  }
  function mn(t, e) {
    for (Ns[t] = e, t = 0; t < e.length; t++)
      on.add(e[t]);
  }
  var Se = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), hi = {}, na = {};
  function rl(t) {
    return Wa.call(na, t) ? !0 : Wa.call(hi, t) ? !1 : Se.test(t) ? na[t] = !0 : (hi[t] = !0, !1);
  }
  var Qt = !1;
  function ia() {
    var t = Qt;
    return Qt = !1, t;
  }
  function aa(t, e, i) {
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
  function la(t, e, i) {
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
  function Ye(t) {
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
  var Ec = /[\n"\\]/g;
  function bt(t) {
    return t.replace(
      Ec,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function gn(t, e, i, a, o, r, f, g) {
    t.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"), e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ye(e)) : t.value !== "" + Ye(e) && (t.value = "" + Ye(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"), e != null ? f === "number" && t.value == e ? Kl(t, Ye(t.value)) : Kl(t, Ye(e)) : i != null ? Kl(t, Ye(i)) : a != null && t.removeAttribute("value"), o == null && r != null && (t.defaultChecked = !!r), o != null && (t.checked = o && typeof o != "function" && typeof o != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? t.name = "" + Ye(g) : t.removeAttribute("name");
  }
  function ie(t, e, i, a, o, r, f, g) {
    if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (t.type = r), e != null || i != null) {
      if (!(r !== "submit" && r !== "reset" || e != null)) {
        Ql(t);
        return;
      }
      i = i != null ? "" + Ye(i) : "", e = e != null ? "" + Ye(e) : i, g || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? o, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = g ? t.checked : !!a, t.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f), Ql(t);
  }
  function Kl(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function di(t, e, i, a) {
    if (t = t.options, e) {
      e = {};
      for (var o = 0; o < i.length; o++)
        e["$" + i[o]] = !0;
      for (i = 0; i < t.length; i++)
        o = e.hasOwnProperty("$" + t[i].value), t[i].selected !== o && (t[i].selected = o), o && a && (t[i].defaultSelected = !0);
    } else {
      for (i = "" + Ye(i), e = null, o = 0; o < t.length; o++) {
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
    if (e != null && (e = "" + Ye(e), e !== t.value && (t.value = e), i == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = i != null ? "" + Ye(i) : "";
  }
  function Fl(t, e, i, a) {
    if (e == null) {
      if (a != null) {
        if (i != null) throw Error(p(92));
        if (qt(a)) {
          if (1 < a.length) throw Error(p(93));
          a = a[0];
        }
        i = a;
      }
      i == null && (i = ""), e = i;
    }
    i = Ye(e), t.defaultValue = i, a = t.textContent, a === i && a !== "" && a !== null && (t.value = a), Ql(t);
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
  function oa(t, e, i) {
    var a = e.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, i) : typeof i != "number" || i === 0 || ur.has(e) ? e === "float" ? t.cssFloat = i : t[e] = ("" + i).trim() : t[e] = i + "px";
  }
  function Ae(t, e, i) {
    if (e != null && typeof e != "object")
      throw Error(p(62));
    if (t = t.style, i != null) {
      for (var a in i)
        !i.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Qt = !0);
      for (var o in e)
        a = e[o], e.hasOwnProperty(o) && i[o] !== a && (oa(t, o, a), Qt = !0);
    } else
      for (var r in e)
        e.hasOwnProperty(r) && oa(t, r, e[r]);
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
  function Wl(t) {
    return Ds.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function zn() {
  }
  var sl = null;
  function cr(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Di = null, Bt = null;
  function Rs(t) {
    var e = fi(t);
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
              'input[name="' + bt(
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
          e = i.value, e != null && di(t, !!i.multiple, e, !1);
      }
    }
  }
  var rn = !1;
  function ra(t, e, i) {
    if (rn) return t(e, i);
    rn = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (rn = !1, (Di !== null || Bt !== null) && (ku(), Di && (e = Di, t = Bt, Bt = Di = null, Rs(e), t)))
        for (e = 0; e < t.length; e++) Rs(t[e]);
    }
  }
  function sa(t, e) {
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
  function Ue(t) {
    function e(i, a, o, r, f) {
      this._reactName = i, this._targetInst = o, this.type = a, this.nativeEvent = r, this.target = f, this.currentTarget = null;
      for (var g in t)
        t.hasOwnProperty(g) && (i = t[g], this[g] = i ? i(r) : r[g]);
      return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? sn : Bs, this.isPropagationStopped = Bs, this;
    }
    return Q(e.prototype, {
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
  var Ge = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, fl = Ue(Ge), ua = Q({}, Ge, { view: 0, detail: 0 }), hr = Ue(ua), dr, no, ca, io = Q({}, ua, {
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
      return "movementX" in t ? t.movementX : (t !== ca && (ca && t.type === "mousemove" ? (dr = t.screenX - ca.screenX, no = t.screenY - ca.screenY) : no = dr = 0, ca = t), dr);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : no;
    }
  }), js = Ue(io), mr = Q({}, io, { dataTransfer: 0 }), Ac = Ue(mr), Us = Q({}, ua, { relatedTarget: 0 }), ao = Ue(Us), lo = Q({}, Ge, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ri = Ue(lo), Oc = Q({}, Ge, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), hl = Ue(Oc), _n = Q({}, Ge, { data: 0 }), pr = Ue(_n), Zs = {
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
  }, Mc = {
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
  var Cc = Q({}, ua, {
    key: function(t) {
      if (t.key) {
        var e = Zs[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = eo(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Mc[t.keyCode] || "Unidentified" : "";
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
  }), Hs = Ue(Cc), Nc = Q({}, io, {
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
  }), yn = Ue(Nc), fa = Q({}, Ge, { submitter: 0 }), Lc = Ue(fa), ti = Q({}, ua, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: _r
  }), Dc = Ue(ti), ha = Q({}, Ge, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Rc = Ue(ha), dl = Q({}, io, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ks = Ue(dl), oo = Q({}, Ge, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Bc = Ue(oo), mi = [9, 13, 27, 32], da = Wn && "CompositionEvent" in window, ml = null;
  Wn && "documentMode" in document && (ml = document.documentMode);
  var yr = Wn && "TextEvent" in window && !ml, Ps = Wn && (!da || ml && 8 < ml && 11 >= ml), Zn = " ", qs = !1;
  function Bi(t, e) {
    switch (t) {
      case "keyup":
        return mi.indexOf(e.keyCode) !== -1;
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
  var We = !1;
  function ro(t, e) {
    switch (t) {
      case "compositionend":
        return Ys(e);
      case "keypress":
        return e.which !== 32 ? null : (qs = !0, Zn);
      case "textInput":
        return t = e.data, t === Zn && qs ? null : t;
      default:
        return null;
    }
  }
  function Gs(t, e) {
    if (We)
      return t === "compositionend" || !da && Bi(t, e) ? (t = to(), $l = fr = $n = null, We = !1, t) : null;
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
    Di ? Bt ? Bt.push(a) : Bt = [a] : Di = a, e = Xu(e, "onChange"), 0 < e.length && (i = new fl(
      "onChange",
      "change",
      null,
      i,
      a
    ), t.push({ event: i, listeners: e }));
  }
  var pi = null, Hn = null;
  function uo(t) {
    Fp(t, 0);
  }
  function ma(t) {
    var e = At(t);
    if (Il(e)) return t;
  }
  function xr(t, e) {
    if (t === "change") return e;
  }
  var Vs = !1;
  if (Wn) {
    var pa;
    if (Wn) {
      var Sr = "oninput" in document;
      if (!Sr) {
        var Tr = document.createElement("div");
        Tr.setAttribute("oninput", "return;"), Sr = typeof Tr.oninput == "function";
      }
      pa = Sr;
    } else pa = !1;
    Vs = pa && (!document.documentMode || 9 < document.documentMode);
  }
  function Xs() {
    pi && (pi.detachEvent("onpropertychange", wr), Hn = pi = null);
  }
  function wr(t) {
    if (t.propertyName === "value" && ma(Hn)) {
      var e = [];
      so(
        e,
        Hn,
        t,
        cr(t)
      ), ra(uo, e);
    }
  }
  function jc(t, e, i) {
    t === "focusin" ? (Xs(), pi = e, Hn = i, pi.attachEvent("onpropertychange", wr)) : t === "focusout" && Xs();
  }
  function kn(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ma(Hn);
  }
  function co(t, e) {
    if (t === "click") return ma(e);
  }
  function Uc(t, e) {
    if (t === "input" || t === "change")
      return ma(e);
  }
  function fo(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var un = typeof Object.is == "function" ? Object.is : fo;
  function ga(t, e) {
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
  function va(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Qs(t, e) {
    var i = va(t);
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
      i = va(i);
    }
  }
  function ji(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? ji(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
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
  var Zc = Wn && "documentMode" in document && 11 >= document.documentMode, $e = null, mo = null, _a = null, Ui = !1;
  function Is(t, e, i) {
    var a = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    Ui || $e == null || $e !== zr(a) || (a = $e, "selectionStart" in a && ho(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), _a && ga(_a, a) || (_a = a, a = Xu(mo, "onSelect"), 0 < a.length && (e = new fl(
      "onSelect",
      "select",
      null,
      e,
      i
    ), t.push({ event: e, listeners: a }), e.target = $e)));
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
  function Zi(t) {
    if (po[t]) return po[t];
    if (!qn[t]) return t;
    var e = qn[t], i;
    for (i in e)
      if (e.hasOwnProperty(i) && i in Ar)
        return po[t] = e[i];
    return t;
  }
  var Or = Zi("animationend"), Mr = Zi("animationiteration"), Cr = Zi("animationstart"), Ks = Zi("transitionrun"), Js = Zi("transitionstart"), Hc = Zi("transitioncancel"), Nr = Zi("transitionend"), Lr = /* @__PURE__ */ new Map(), Dr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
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
  }, b = [], C = 0, j = 0;
  function I() {
    for (var t = C, e = j = C = 0; e < t; ) {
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
      r !== 0 && Ze(i, o, r);
    }
  }
  function lt(t, e, i, a) {
    b[C++] = t, b[C++] = e, b[C++] = i, b[C++] = a, j |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function St(t, e, i, a) {
    return lt(t, e, i, a), ve(t);
  }
  function Ot(t, e) {
    return lt(t, null, null, e), ve(t);
  }
  function Ze(t, e, i) {
    t.lanes |= i;
    var a = t.alternate;
    a !== null && (a.lanes |= i);
    for (var o = !1, r = t.return; r !== null; )
      r.childLanes |= i, a = r.alternate, a !== null && (a.childLanes |= i), r.tag === 22 && (t = r.stateNode, t === null || t._visibility & 1 || (o = !0)), t = r, r = r.return;
    return t.tag === 3 ? (r = t.stateNode, o && e !== null && (o = 31 - ln(i), t = r.hiddenUpdates, a = t[o], a === null ? t[o] = [e] : a.push(e), e.lane = i | 536870912), r) : null;
  }
  function ve(t) {
    if (50 < es)
      throw es = 0, Hu = null, Error(p(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var De = {};
  function tn(t, e, i, a) {
    this.tag = t, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ze(t, e, i, a) {
    return new tn(t, e, i, a);
  }
  function Rr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ei(t, e) {
    var i = t.alternate;
    return i === null ? (i = ze(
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
  function gl(t, e, i, a, o, r) {
    var f = 0;
    if (a = t, typeof a == "function") Rr(a) && (f = 1);
    else if (typeof a == "string")
      f = r1(
        t,
        i,
        Be.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case Rt:
          return t = ze(31, i, e, o), t.elementType = Rt, t.lanes = r, t;
        case zt:
          return Hi(i.children, o, r, e);
        case Ut:
          f = 8, o |= 24;
          break;
        case be:
          return t = ze(12, i, e, o | 2), t.elementType = be, t.lanes = r, t;
        case _t:
          return t = ze(13, i, e, o), t.elementType = _t, t.lanes = r, t;
        case tt:
          return t = ze(19, i, e, o), t.elementType = tt, t.lanes = r, t;
        case ee:
        case w:
          return t = o | 32, t = ze(30, i, e, t), t.elementType = w, t.lanes = r, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case $t:
                f = 10;
                break t;
              case ce:
                f = 9;
                break t;
              case et:
                f = 11;
                break t;
              case Zt:
                f = 14;
                break t;
              case nt:
                f = 16, a = null;
                break t;
            }
          f = 29, i = Error(
            p(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = ze(f, i, e, o), e.elementType = t, e.type = a, e.lanes = r, e;
  }
  function Hi(t, e, i, a) {
    return t = ze(7, t, a, e), t.lanes = i, t;
  }
  function go(t, e, i) {
    return t = ze(6, t, null, e), t.lanes = i, t;
  }
  function _e(t) {
    var e = ze(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function ya(t, e, i) {
    return e = ze(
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
  function bn(t, e) {
    if (typeof t == "object" && t !== null) {
      var i = Ws.get(t);
      return i !== void 0 ? i : (e = {
        value: t,
        source: e,
        stack: $o(e)
      }, Ws.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: $o(e)
    };
  }
  var ba = [], gi = 0, vl = null, _l = 0, Yn = [], Gn = 0, xa = null, vi = 1, _i = "";
  function ki(t, e) {
    ba[gi++] = _l, ba[gi++] = vl, vl = t, _l = e;
  }
  function Ld(t, e, i) {
    Yn[Gn++] = vi, Yn[Gn++] = _i, Yn[Gn++] = xa, xa = t;
    var a = vi;
    t = _i;
    var o = 32 - ln(a) - 1;
    a &= ~(1 << o), i += 1;
    var r = 32 - ln(e) + o;
    if (30 < r) {
      var f = o - o % 5;
      r = (a & (1 << f) - 1).toString(32), a >>= f, o -= f, vi = 1 << 32 - ln(e) + o | i << o | a, _i = r + t;
    } else
      vi = 1 << r | i << o | a, _i = t;
  }
  function $s(t) {
    t.return !== null && (ki(t, 1), Ld(t, 1, 0));
  }
  function kc(t) {
    for (; t === vl; )
      vl = ba[--gi], ba[gi] = null, _l = ba[--gi], ba[gi] = null;
    for (; t === xa; )
      xa = Yn[--Gn], Yn[Gn] = null, _i = Yn[--Gn], Yn[Gn] = null, vi = Yn[--Gn], Yn[Gn] = null;
  }
  function Dd(t, e) {
    Yn[Gn++] = vi, Yn[Gn++] = _i, Yn[Gn++] = xa, vi = e.id, _i = e.overflow, xa = t;
  }
  var He = null, de = null, kt = !1, Sa = null, Vn = !1, Pc = Error(p(519));
  function Ta(t) {
    var e = Error(
      p(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Br(bn(e, t)), Pc;
  }
  function Rd(t) {
    var e = t.stateNode, i = t.type, a = t.memoizedProps;
    switch (e[Le] = t, e[je] = a, i) {
      case "dialog":
        Vt("cancel", e), Vt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Vt("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < is.length; i++)
          Vt(is[i], e);
        break;
      case "source":
        Vt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Vt("error", e), Vt("load", e);
        break;
      case "details":
        Vt("toggle", e);
        break;
      case "input":
        Vt("invalid", e), ie(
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
        Vt("invalid", e);
        break;
      case "textarea":
        Vt("invalid", e), Fl(e, a.value, a.defaultValue, a.children);
    }
    i = a.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || e.textContent === "" + i || a.suppressHydrationWarning === !0 || eg(e.textContent, i) ? (a.popover != null && (Vt("beforetoggle", e), Vt("toggle", e)), a.onScroll != null && Vt("scroll", e), a.onScrollEnd != null && Vt("scrollend", e), a.onClick != null && (e.onclick = zn), e = !0) : e = !1, e || Ta(t, !0);
  }
  function tu(t) {
    for (He = t.return; He; )
      switch (He.tag) {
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
          He = He.return;
      }
  }
  function vo(t) {
    if (t !== He) return !1;
    if (!kt) return tu(t), kt = !0, !1;
    var e = t.tag, i;
    if ((i = e !== 3 && e !== 27) && ((i = e === 5) && (i = t.type, i = !(i !== "form" && i !== "button") || _h(t.type, t.memoizedProps)), i = !i), i && de && Ta(t), tu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(317));
      de = bg(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(317));
      de = bg(t);
    } else
      e === 27 ? (e = de, Ha(t.type) ? (t = Ah, Ah = null, de = t) : de = e) : de = He ? Qn(t.stateNode.nextSibling) : null;
    return !0;
  }
  function yl() {
    de = He = null, kt = !1;
  }
  function qc() {
    var t = Sa;
    return t !== null && (Tn === null ? Tn = t : Tn.push.apply(
      Tn,
      t
    ), Sa = null), t;
  }
  function Br(t) {
    Sa === null ? Sa = [t] : Sa.push(t);
  }
  var Yc = Ct(null), bl = null, Pi = null;
  function wa(t, e, i) {
    Yt(Yc, e._currentValue), e._currentValue = i;
  }
  function qi(t) {
    t._currentValue = Yc.current, Xt(Yc);
  }
  function eu(t, e, i) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === i) break;
      t = t.return;
    }
  }
  function Gc(t, e, i, a) {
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
      } else if (o === Ja.current) {
        if (f = o.alternate, f === null) throw Error(p(387));
        f.memoizedState.memoizedState !== o.memoizedState.memoizedState && (t !== null ? t.push(qo) : t = [qo]);
      }
      o = o.return;
    }
    return t !== null && Gc(
      e,
      t,
      i,
      a
    ), e.flags |= 262144, t !== null;
  }
  function nu(t) {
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
  function Ve(t) {
    return Bd(bl, t);
  }
  function iu(t, e) {
    return bl === null && Sl(t), Bd(t, e);
  }
  function Bd(t, e) {
    var i = e._currentValue;
    if (e = { context: e, memoizedValue: i, next: null }, Pi === null) {
      if (t === null) throw Error(p(308));
      Pi = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Pi = Pi.next = e;
    return i;
  }
  var R0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, B0 = u.unstable_scheduleCallback, j0 = u.unstable_NormalPriority, Oe = {
    $$typeof: $t,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Vc() {
    return {
      controller: new R0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function jr(t) {
    t.refCount--, t.refCount === 0 && B0(j0, function() {
      t.controller.abort();
    });
  }
  function jd(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var i = t.transitionTypes;
      for (i === null && (i = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        i.indexOf(a) === -1 && i.push(a);
      }
    }
  }
  var Ur = null;
  function U0(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Zr = null, Xc = 0, Tl = 0, _o = null;
  function Z0(t, e) {
    if (Zr === null) {
      var i = Zr = [];
      Xc = 0, Tl = uh(), _o = {
        status: "pending",
        value: void 0,
        then: function(a) {
          i.push(a);
        }
      };
    }
    return Xc++, e.then(Ud, Ud), e;
  }
  function Ud() {
    if (--Xc === 0 && (Ur = null, Zr !== null)) {
      _o !== null && (_o.status = "fulfilled");
      var t = Zr;
      Zr = null, Tl = 0, _o = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function H0(t, e) {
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
    if (Cp = an(), typeof e == "object" && e !== null && typeof e.then == "function" && Z0(t, e), Ur !== null)
      for (var i = jo; i !== null; )
        jd(i, Ur), i = i.next;
    if (i = t.types, i !== null) {
      for (var a = jo; a !== null; )
        jd(a, i), a = a.next;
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
  var wl = Ct(null);
  function Qc() {
    var t = wl.current;
    return t !== null ? t : fe.pooledCache;
  }
  function au(t, e) {
    e === null ? Yt(wl, wl.current) : Yt(wl, e.pool);
  }
  function Hd() {
    var t = Qc();
    return t === null ? null : { parent: Oe._currentValue, pool: t };
  }
  var yo = Error(p(460)), Ic = Error(p(474)), lu = Error(p(542)), ou = { then: function() {
  } };
  function kd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Pd(t, e, i) {
    switch (i = t[i], i === void 0 ? t.push(e) : i !== e && (e.then(zn, zn), e = i), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Yd(t), t === void 0 && !("reason" in e) ? Error(p(600)) : t;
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
            throw t = e.reason, Yd(t), t;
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
  function qd() {
    if (El === null) throw Error(p(459));
    var t = El;
    return El = null, t;
  }
  function Yd(t) {
    if (t === yo || t === lu)
      throw Error(p(483));
  }
  var bo = null, Hr = 0;
  function ru(t) {
    var e = Hr;
    return Hr += 1, bo === null && (bo = []), Pd(bo, t, e);
  }
  function za(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function su(t, e) {
    throw e.$$typeof === at ? Error(p(525)) : (t = Object.prototype.toString.call(e), Error(
      p(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Gd(t) {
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
      return ct === zt ? (O = R(
        O,
        z,
        N.props.children,
        q,
        N.key
      ), za(O, N), O) : z !== null && (z.elementType === ct || typeof ct == "object" && ct !== null && ct.$$typeof === nt && zl(ct) === z.type) ? (z = o(z, N.props), za(z, N), z.return = O, z) : (z = gl(
        N.type,
        N.key,
        N.props,
        null,
        O.mode,
        q
      ), za(z, N), z.return = O, z);
    }
    function M(O, z, N, q) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== N.containerInfo || z.stateNode.implementation !== N.implementation ? (z = ya(N, O.mode, q), z.return = O, z) : (z = o(z, N.children || []), z.return = O, z);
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
          case jt:
            return N = gl(
              z.type,
              z.key,
              z.props,
              null,
              O.mode,
              N
            ), za(N, z), N.return = O, N;
          case Nt:
            return z = ya(
              z,
              O.mode,
              N
            ), z.return = O, z;
          case nt:
            return z = zl(z), Y(O, z, N);
        }
        if (qt(z) || ut(z))
          return z = Hi(
            z,
            O.mode,
            N,
            null
          ), z.return = O, z;
        if (typeof z.then == "function")
          return Y(O, ru(z), N);
        if (z.$$typeof === $t)
          return Y(
            O,
            iu(O, z),
            N
          );
        su(O, z);
      }
      return null;
    }
    function A(O, z, N, q) {
      var ct = z !== null ? z.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return ct !== null ? null : g(O, z, "" + N, q);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case jt:
            return N.key === ct ? y(O, z, N, q) : null;
          case Nt:
            return N.key === ct ? M(O, z, N, q) : null;
          case nt:
            return N = zl(N), A(O, z, N, q);
        }
        if (qt(N) || ut(N))
          return ct !== null ? null : R(O, z, N, q, null);
        if (typeof N.then == "function")
          return A(
            O,
            z,
            ru(N),
            q
          );
        if (N.$$typeof === $t)
          return A(
            O,
            z,
            iu(O, N),
            q
          );
        su(O, N);
      }
      return null;
    }
    function D(O, z, N, q, ct) {
      if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint")
        return O = O.get(N) || null, g(z, O, "" + q, ct);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case jt:
            return O = O.get(
              q.key === null ? N : q.key
            ) || null, y(z, O, q, ct);
          case Nt:
            return O = O.get(
              q.key === null ? N : q.key
            ) || null, M(z, O, q, ct);
          case nt:
            return q = zl(q), D(
              O,
              z,
              N,
              q,
              ct
            );
        }
        if (qt(q) || ut(q))
          return O = O.get(N) || null, R(z, O, q, ct, null);
        if (typeof q.then == "function")
          return D(
            O,
            z,
            N,
            ru(q),
            ct
          );
        if (q.$$typeof === $t)
          return D(
            O,
            z,
            N,
            iu(z, q),
            ct
          );
        su(z, q);
      }
      return null;
    }
    function it(O, z, N, q) {
      for (var ct = null, Kt = null, vt = z, Tt = z = 0, Ne = null; vt !== null && Tt < N.length; Tt++) {
        vt.index > Tt ? (Ne = vt, vt = null) : Ne = vt.sibling;
        var Ft = A(
          O,
          vt,
          N[Tt],
          q
        );
        if (Ft === null) {
          vt === null && (vt = Ne);
          break;
        }
        t && vt && Ft.alternate === null && e(O, vt), z = r(Ft, z, Tt), Kt === null ? ct = Ft : Kt.sibling = Ft, Kt = Ft, vt = Ne;
      }
      if (Tt === N.length)
        return i(O, vt), kt && ki(O, Tt), ct;
      if (vt === null) {
        for (; Tt < N.length; Tt++)
          vt = Y(O, N[Tt], q), vt !== null && (z = r(
            vt,
            z,
            Tt
          ), Kt === null ? ct = vt : Kt.sibling = vt, Kt = vt);
        return kt && ki(O, Tt), ct;
      }
      for (vt = a(vt); Tt < N.length; Tt++)
        Ne = D(
          vt,
          O,
          Tt,
          N[Tt],
          q
        ), Ne !== null && (t && (Ft = Ne.alternate, Ft !== null && vt.delete(Ft.key === null ? Tt : Ft.key)), z = r(
          Ne,
          z,
          Tt
        ), Kt === null ? ct = Ne : Kt.sibling = Ne, Kt = Ne);
      return t && vt.forEach(function(Ga) {
        return e(O, Ga);
      }), kt && ki(O, Tt), ct;
    }
    function ht(O, z, N, q) {
      if (N == null) throw Error(p(151));
      for (var ct = null, Kt = null, vt = z, Tt = z = 0, Ne = null, Ft = N.next(); vt !== null && !Ft.done; Tt++, Ft = N.next()) {
        vt.index > Tt ? (Ne = vt, vt = null) : Ne = vt.sibling;
        var Ga = A(O, vt, Ft.value, q);
        if (Ga === null) {
          vt === null && (vt = Ne);
          break;
        }
        t && vt && Ga.alternate === null && e(O, vt), z = r(Ga, z, Tt), Kt === null ? ct = Ga : Kt.sibling = Ga, Kt = Ga, vt = Ne;
      }
      if (Ft.done)
        return i(O, vt), kt && ki(O, Tt), ct;
      if (vt === null) {
        for (; !Ft.done; Tt++, Ft = N.next())
          Ft = Y(O, Ft.value, q), Ft !== null && (z = r(Ft, z, Tt), Kt === null ? ct = Ft : Kt.sibling = Ft, Kt = Ft);
        return kt && ki(O, Tt), ct;
      }
      for (vt = a(vt); !Ft.done; Tt++, Ft = N.next())
        Ft = D(vt, O, Tt, Ft.value, q), Ft !== null && (t && (Ne = Ft.alternate, Ne !== null && vt.delete(
          Ne.key === null ? Tt : Ne.key
        )), z = r(Ft, z, Tt), Kt === null ? ct = Ft : Kt.sibling = Ft, Kt = Ft);
      return t && vt.forEach(function(y1) {
        return e(O, y1);
      }), kt && ki(O, Tt), ct;
    }
    function Dt(O, z, N, q) {
      if (typeof N == "object" && N !== null && N.type === zt && N.key === null && N.props.ref === void 0 && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case jt:
            t: {
              for (var ct = N.key; z !== null; ) {
                if (z.key === ct) {
                  if (ct = N.type, ct === zt) {
                    if (z.tag === 7) {
                      i(
                        O,
                        z.sibling
                      ), q = o(
                        z,
                        N.props.children
                      ), za(q, N), q.return = O, O = q;
                      break t;
                    }
                  } else if (z.elementType === ct || typeof ct == "object" && ct !== null && ct.$$typeof === nt && zl(ct) === z.type) {
                    i(
                      O,
                      z.sibling
                    ), q = o(z, N.props), za(q, N), q.return = O, O = q;
                    break t;
                  }
                  i(O, z);
                  break;
                } else e(O, z);
                z = z.sibling;
              }
              N.type === zt ? (q = Hi(
                N.props.children,
                O.mode,
                q,
                N.key
              ), za(q, N), q.return = O, O = q) : (q = gl(
                N.type,
                N.key,
                N.props,
                null,
                O.mode,
                q
              ), za(q, N), q.return = O, O = q);
            }
            return f(O);
          case Nt:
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
              q = ya(N, O.mode, q), q.return = O, O = q;
            }
            return f(O);
          case nt:
            return N = zl(N), Dt(
              O,
              z,
              N,
              q
            );
        }
        if (qt(N))
          return it(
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
          return Dt(
            O,
            z,
            ru(N),
            q
          );
        if (N.$$typeof === $t)
          return Dt(
            O,
            z,
            iu(O, N),
            q
          );
        su(O, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N, z !== null && z.tag === 6 ? (i(O, z.sibling), q = o(z, N), q.return = O, O = q) : (i(O, z), q = go(N, O.mode, q), q.return = O, O = q), f(O)) : i(O, z);
    }
    return function(O, z, N, q) {
      try {
        Hr = 0;
        var ct = Dt(
          O,
          z,
          N,
          q
        );
        return bo = null, ct;
      } catch (vt) {
        if (vt === yo || vt === lu) throw vt;
        var Kt = ze(29, vt, null, O.mode);
        return Kt.lanes = q, Kt.return = O, Kt;
      } finally {
      }
    };
  }
  var Al = Gd(!0), Vd = Gd(!1), Ea = !1;
  function Kc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Jc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Aa(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Oa(t, e, i) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Wt & 2) !== 0) {
      var o = a.pending;
      return o === null ? e.next = e : (e.next = o.next, o.next = e), a.pending = e, e = ve(t), Ze(t, null, i), e;
    }
    return lt(t, a, e, i), ve(t);
  }
  function kr(t, e, i) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (i & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, i |= a, e.lanes = i, or(t, i);
    }
  }
  function Fc(t, e) {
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
  var Wc = !1;
  function Pr() {
    if (Wc) {
      var t = _o;
      if (t !== null) throw t;
    }
  }
  function qr(t, e, i, a) {
    Wc = !1;
    var o = t.updateQueue;
    Ea = !1;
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
        if (D ? (It & A) === A : (a & A) === A) {
          A !== 0 && A === Tl && (Wc = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          t: {
            var it = t, ht = g;
            A = e;
            var Dt = i;
            switch (ht.tag) {
              case 1:
                if (it = ht.payload, typeof it == "function") {
                  Y = it.call(Dt, Y, A);
                  break t;
                }
                Y = it;
                break t;
              case 3:
                it.flags = it.flags & -65537 | 128;
              case 0:
                if (it = ht.payload, A = typeof it == "function" ? it.call(Dt, Y, A) : it, A == null) break t;
                Y = Q({}, Y, A);
                break t;
              case 2:
                Ea = !0;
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
  function Xd(t, e) {
    if (typeof t != "function")
      throw Error(p(191, t));
    t.call(e);
  }
  function Qd(t, e) {
    var i = t.callbacks;
    if (i !== null)
      for (t.callbacks = null, t = 0; t < i.length; t++)
        Xd(i[t], e);
  }
  var Ma = Ct(null), uu = Ct(0);
  function Id(t, e) {
    t = Qi, Yt(uu, t), Yt(Ma, e), Qi = t | e.baseLanes;
  }
  function $c() {
    Yt(uu, Qi), Yt(Ma, Ma.current);
  }
  function tf() {
    Qi = uu.current, Xt(Ma), Xt(uu);
  }
  var Xe = Ct(null), en = null;
  function Ca(t) {
    var e = t.alternate;
    Yt(Qe, Qe.current & 1), Yt(Xe, t), en === null && (e === null || Ma.current !== null || e.memoizedState !== null) && (en = t);
  }
  function ef(t) {
    Yt(Qe, Qe.current), Yt(Xe, t), en === null && (en = t);
  }
  function Kd(t) {
    t.tag === 22 ? (Yt(Qe, Qe.current), Yt(Xe, t), en === null && (en = t)) : Na();
  }
  function Na() {
    Yt(Qe, Qe.current), Yt(Xe, Xe.current);
  }
  function En(t) {
    Xt(Xe), en === t && (en = null), Xt(Qe);
  }
  var Qe = Ct(0);
  function Yr(t, e) {
    Yt(Xe, Xe.current), Yt(Qe, e);
  }
  function nf(t) {
    Xt(Qe), Xt(Xe), en === t && (en = null);
  }
  function cu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var i = e.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || zh(i) || Eh(i)))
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
  var Yi = 0, Lt = null, ue = null, Me = null, fu = !1, xo = !1, Ol = !1, hu = 0, Gr = 0, So = null, k0 = 0;
  function Te() {
    throw Error(p(321));
  }
  function af(t, e) {
    if (e === null) return !1;
    for (var i = 0; i < e.length && i < t.length; i++)
      if (!un(t[i], e[i])) return !1;
    return !0;
  }
  function lf(t, e, i, a, o, r) {
    return Yi = r, Lt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, ft.H = t === null || t.memoizedState === null ? Lm : Dm, Ol = !1, r = i(a, o), Ol = !1, xo && (r = Fd(
      e,
      i,
      a,
      o
    )), Jd(t), r;
  }
  function Jd(t) {
    ft.H = yu;
    var e = ue !== null && ue.next !== null;
    if (Yi = 0, Me = ue = Lt = null, fu = !1, Gr = 0, So = null, e) throw Error(p(300));
    t === null || Ce || (t = t.dependencies, t !== null && nu(t) && (Ce = !0));
  }
  function Fd(t, e, i, a) {
    Lt = t;
    var o = 0;
    do {
      if (xo && (So = null), Gr = 0, xo = !1, 25 <= o) throw Error(p(301));
      if (o += 1, Me = ue = null, t.updateQueue != null) {
        var r = t.updateQueue;
        r.lastEffect = null, r.events = null, r.stores = null, r.memoCache != null && (r.memoCache.index = 0);
      }
      ft.H = I0, r = e(i, a);
    } while (xo);
    return r;
  }
  function P0() {
    var t = ft.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Vr(e) : e, t = t.useState()[0], (ue !== null ? ue.memoizedState : null) !== t && (Lt.flags |= 1024), e;
  }
  function of() {
    var t = hu !== 0;
    return hu = 0, t;
  }
  function rf(t, e, i) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~i;
  }
  function sf(t) {
    if (fu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      fu = !1;
    }
    Yi = 0, Me = ue = Lt = null, xo = !1, Gr = hu = 0, So = null;
  }
  function cn() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Me === null ? Lt.memoizedState = Me = t : Me = Me.next = t, Me;
  }
  function Ee() {
    if (ue === null) {
      var t = Lt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ue.next;
    var e = Me === null ? Lt.memoizedState : Me.next;
    if (e !== null)
      Me = e, ue = t;
    else {
      if (t === null)
        throw Lt.alternate === null ? Error(p(467)) : Error(p(310));
      ue = t, t = {
        memoizedState: ue.memoizedState,
        baseState: ue.baseState,
        baseQueue: ue.baseQueue,
        queue: ue.queue,
        next: null
      }, Me === null ? Lt.memoizedState = Me = t : Me = Me.next = t;
    }
    return Me;
  }
  function du() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Vr(t) {
    var e = Gr;
    return Gr += 1, So === null && (So = []), t = Pd(So, t, e), e = Lt, (Me === null ? e.memoizedState : Me.next) === null && (e = e.alternate, ft.H = e === null || e.memoizedState === null ? Lm : Dm), t;
  }
  function mu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Vr(t);
      if (t.$$typeof === H) return;
      if (t.$$typeof === $t) return Ve(t);
    }
    throw Error(p(438, String(t)));
  }
  function uf(t) {
    var e = null, i = Lt.updateQueue;
    if (i !== null && (e = i.memoCache), e == null) {
      var a = Lt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(o) {
          return o.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), i === null && (i = du(), Lt.updateQueue = i), i.memoCache = e, i = e.data[e.index], i === void 0)
      for (i = e.data[e.index] = Array(t), a = 0; a < t; a++)
        i[a] = he;
    return e.index++, i;
  }
  function Gi(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function pu(t) {
    var e = Ee();
    return cf(e, ue, t);
  }
  function cf(t, e, i) {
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
        if (Y !== M.lane ? (It & Y) === Y : (Yi & Y) === Y) {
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
            }, y === null ? (g = y = Y, f = r) : y = y.next = Y, Lt.lanes |= A, Ba |= A;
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
          }, y === null ? (g = y = A, f = r) : y = y.next = A, Lt.lanes |= Y, Ba |= Y;
        M = M.next;
      } while (M !== null && M !== e);
      if (y === null ? f = r : y.next = g, !un(r, t.memoizedState) && (Ce = !0, R && (i = _o, i !== null)))
        throw i;
      t.memoizedState = r, t.baseState = f, t.baseQueue = y, a.lastRenderedState = r;
    }
    return o === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function ff(t) {
    var e = Ee(), i = e.queue;
    if (i === null) throw Error(p(311));
    i.lastRenderedReducer = t;
    var a = i.dispatch, o = i.pending, r = e.memoizedState;
    if (o !== null) {
      i.pending = null;
      var f = o = o.next;
      do
        r = t(r, f.action), f = f.next;
      while (f !== o);
      un(r, e.memoizedState) || (Ce = !0), e.memoizedState = r, e.baseQueue === null && (e.baseState = r), i.lastRenderedState = r;
    }
    return [r, a];
  }
  function Wd(t, e, i) {
    var a = Lt, o = Ee(), r = kt;
    if (r) {
      if (i === void 0) throw Error(p(407));
      i = i();
    } else i = e();
    var f = !un(
      (ue || o).memoizedState,
      i
    );
    if (f && (o.memoizedState = i, Ce = !0), o = o.queue, mf(em.bind(null, a, o, t), [
      t
    ]), t = o.getSnapshot !== e || f || Me !== null && (Me.memoizedState.tag & 1) !== 0, To(
      t ? 9 : 8,
      { destroy: void 0 },
      tm.bind(null, a, o, i, e),
      null
    ), t) {
      if (a.flags |= 2048, fe === null) throw Error(p(349));
      r || (Yi & 127) !== 0 || $d(a, e, i);
    }
    return i;
  }
  function $d(t, e, i) {
    t.flags |= 16384, t = { getSnapshot: e, value: i }, e = Lt.updateQueue, e === null ? (e = du(), Lt.updateQueue = e, e.stores = [t]) : (i = e.stores, i === null ? e.stores = [t] : i.push(t));
  }
  function tm(t, e, i, a) {
    e.value = i, e.getSnapshot = a, nm(e) && im(t);
  }
  function em(t, e, i) {
    return i(function() {
      nm(e) && im(t);
    });
  }
  function nm(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var i = e();
      return !un(t, i);
    } catch {
      return !0;
    }
  }
  function im(t) {
    var e = Ot(t, 2);
    e !== null && wn(e, t, 2);
  }
  function hf(t) {
    var e = cn();
    if (typeof t == "function") {
      var i = t;
      if (t = i(), Ol) {
        ui(!0);
        try {
          i();
        } finally {
          ui(!1);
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
  function am(t, e, i, a) {
    return t.baseState = i, cf(
      t,
      ue,
      typeof a == "function" ? a : Gi
    );
  }
  function q0(t, e, i, a, o) {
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
      ft.T !== null ? i(!0) : r.isTransition = !1, a(r), i = e.pending, i === null ? (r.next = e.pending = r, lm(e, r)) : (r.next = i.next, e.pending = i.next = r);
    }
  }
  function lm(t, e) {
    var i = e.action, a = e.payload, o = t.state;
    if (e.isTransition) {
      var r = ft.T, f = {};
      f.types = r !== null ? r.types : null, ft.T = f;
      try {
        var g = i(o, a), y = ft.S;
        y !== null && y(f, g), om(t, e, g);
      } catch (M) {
        df(t, e, M);
      } finally {
        r !== null && f.types !== null && (r.types = f.types), ft.T = r;
      }
    } else
      try {
        r = i(o, a), om(t, e, r);
      } catch (M) {
        df(t, e, M);
      }
  }
  function om(t, e, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(a) {
        rm(t, e, a);
      },
      function(a) {
        return df(t, e, a);
      }
    ) : rm(t, e, i);
  }
  function rm(t, e, i) {
    e.status = "fulfilled", e.value = i, sm(e), t.state = i, e = t.pending, e !== null && (i = e.next, i === e ? t.pending = null : (i = i.next, e.next = i, lm(t, i)));
  }
  function df(t, e, i) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = i, sm(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function sm(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function um(t, e) {
    return e;
  }
  function cm(t, e) {
    if (kt) {
      var i = fe.formState;
      if (i !== null) {
        t: {
          var a = Lt;
          if (kt) {
            if (de) {
              e: {
                for (var o = de, r = Vn; o.nodeType !== 8; ) {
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
                de = Qn(
                  o.nextSibling
                ), a = o.data === "F!";
                break t;
              }
            }
            Ta(a);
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
      lastRenderedReducer: um,
      lastRenderedState: e
    }, i.queue = a, i = Mm.bind(
      null,
      Lt,
      a
    ), a.dispatch = i, a = hf(!1), r = yf.bind(
      null,
      Lt,
      !1,
      a.queue
    ), a = cn(), o = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = o, i = q0.bind(
      null,
      Lt,
      o,
      r,
      i
    ), o.dispatch = i, a.memoizedState = t, [e, i, !1];
  }
  function fm(t) {
    var e = Ee();
    return hm(e, ue, t);
  }
  function hm(t, e, i) {
    if (e = cf(
      t,
      e,
      um
    )[0], t = pu(Gi)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Vr(e);
      } catch (f) {
        throw f === yo ? lu : f;
      }
    else a = e;
    e = Ee();
    var o = e.queue, r = o.dispatch;
    return i !== e.memoizedState && (Lt.flags |= 2048, To(
      9,
      { destroy: void 0 },
      Y0.bind(null, o, i),
      null
    )), [a, r, t];
  }
  function Y0(t, e) {
    t.action = e;
  }
  function dm(t) {
    var e = Ee(), i = ue;
    if (i !== null)
      return hm(e, i, t);
    Ee(), e = e.memoizedState, i = Ee();
    var a = i.queue.dispatch;
    return i.memoizedState = t, [e, a, !1];
  }
  function To(t, e, i, a) {
    return t = { tag: t, create: i, deps: a, inst: e, next: null }, e = Lt.updateQueue, e === null && (e = du(), Lt.updateQueue = e), i = e.lastEffect, i === null ? e.lastEffect = t.next = t : (a = i.next, i.next = t, t.next = a, e.lastEffect = t), t;
  }
  function mm() {
    return Ee().memoizedState;
  }
  function gu(t, e, i, a) {
    var o = cn();
    Lt.flags |= t, o.memoizedState = To(
      1 | e,
      { destroy: void 0 },
      i,
      a === void 0 ? null : a
    );
  }
  function vu(t, e, i, a) {
    var o = Ee();
    a = a === void 0 ? null : a;
    var r = o.memoizedState.inst;
    ue !== null && a !== null && af(a, ue.memoizedState.deps) ? o.memoizedState = To(e, r, i, a) : (Lt.flags |= t, o.memoizedState = To(
      1 | e,
      r,
      i,
      a
    ));
  }
  function pm(t, e) {
    gu(8390656, 8, t, e);
  }
  function mf(t, e) {
    vu(2048, 8, t, e);
  }
  function G0(t) {
    Lt.flags |= 4;
    var e = Lt.updateQueue;
    if (e === null)
      e = du(), Lt.updateQueue = e, e.events = [t];
    else {
      var i = e.events;
      i === null ? e.events = [t] : i.push(t);
    }
  }
  function gm(t) {
    var e = Ee().memoizedState;
    return G0({ ref: e, nextImpl: t }), function() {
      if ((Wt & 2) !== 0) throw Error(p(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function vm(t, e) {
    return vu(4, 2, t, e);
  }
  function _m(t, e) {
    return vu(4, 4, t, e);
  }
  function ym(t, e) {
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
  function bm(t, e, i) {
    i = i != null ? i.concat([t]) : null, vu(4, 4, ym.bind(null, e, t), i);
  }
  function pf() {
  }
  function xm(t, e) {
    var i = Ee();
    e = e === void 0 ? null : e;
    var a = i.memoizedState;
    return e !== null && af(e, a[1]) ? a[0] : (i.memoizedState = [t, e], t);
  }
  function Sm(t, e) {
    var i = Ee();
    e = e === void 0 ? null : e;
    var a = i.memoizedState;
    if (e !== null && af(e, a[1]))
      return a[0];
    if (a = t(), Ol) {
      ui(!0);
      try {
        t();
      } finally {
        ui(!1);
      }
    }
    return i.memoizedState = [a, e], a;
  }
  function gf(t, e, i) {
    return i === void 0 || (Yi & 1073741824) !== 0 && (It & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = i, t = Lp(), Lt.lanes |= t, Ba |= t, i);
  }
  function Tm(t, e, i, a) {
    return un(i, e) ? i : Ma.current !== null ? (t = gf(t, i, a), un(t, e) || (Ce = !0), t) : (Yi & 106) === 0 || (Yi & 1073741824) !== 0 && (It & 261930) === 0 ? (Ce = !0, t.memoizedState = i) : (t = Lp(), Lt.lanes |= t, Ba |= t, e);
  }
  function wm(t, e, i, a, o) {
    var r = yt.p;
    yt.p = r !== 0 && 8 > r ? r : 8;
    var f = ft.T, g = {};
    g.types = f !== null ? f.types : null, ft.T = g, yf(t, !1, e, i);
    try {
      var y = o(), M = ft.S;
      if (M !== null && M(g, y), y !== null && typeof y == "object" && typeof y.then == "function") {
        var R = H0(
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
      yt.p = r, f !== null && g.types !== null && (f.types = g.types), ft.T = f;
    }
  }
  function V0() {
  }
  function vf(t, e, i, a) {
    if (t.tag !== 5) throw Error(p(476));
    var o = zm(t).queue;
    wm(
      t,
      o,
      e,
      Fe,
      i === null ? V0 : function() {
        return Em(t), i(a);
      }
    );
  }
  function zm(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Fe,
      baseState: Fe,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Gi,
        lastRenderedState: Fe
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
  function Em(t) {
    var e = zm(t);
    e.next === null && (e = t.alternate.memoizedState), Xr(
      t,
      e.next.queue,
      {},
      Cn()
    );
  }
  function _f() {
    return Ve(qo);
  }
  function Am() {
    return Ee().memoizedState;
  }
  function Om() {
    return Ee().memoizedState;
  }
  function X0(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var i = Cn();
          t = Aa(i);
          var a = Oa(e, t, i);
          a !== null && (wn(a, e, i), kr(a, e, i)), e = { cache: Vc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Q0(t, e, i) {
    var a = Cn();
    i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, _u(t) ? Cm(e, i) : (i = St(t, e, i, a), i !== null && (wn(i, t, a), Nm(i, e, a)));
  }
  function Mm(t, e, i) {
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
    if (_u(t)) Cm(e, o);
    else {
      var r = t.alternate;
      if (t.lanes === 0 && (r === null || r.lanes === 0) && (r = e.lastRenderedReducer, r !== null))
        try {
          var f = e.lastRenderedState, g = r(f, i);
          if (o.hasEagerState = !0, o.eagerState = g, un(g, f))
            return lt(t, e, o, 0), fe === null && I(), !1;
        } catch {
        } finally {
        }
      if (i = St(t, e, o, a), i !== null)
        return wn(i, t, a), Nm(i, e, a), !0;
    }
    return !1;
  }
  function yf(t, e, i, a) {
    if (a = {
      lane: 2,
      revertLane: uh(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, _u(t)) {
      if (e) throw Error(p(479));
    } else
      e = St(
        t,
        i,
        a,
        2
      ), e !== null && wn(e, t, 2);
  }
  function _u(t) {
    var e = t.alternate;
    return t === Lt || e !== null && e === Lt;
  }
  function Cm(t, e) {
    xo = fu = !0;
    var i = t.pending;
    i === null ? e.next = e : (e.next = i.next, i.next = e), t.pending = e;
  }
  function Nm(t, e, i) {
    if ((i & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, i |= a, e.lanes = i, or(t, i);
    }
  }
  var yu = {
    readContext: Ve,
    use: mu,
    useCallback: Te,
    useContext: Te,
    useEffect: Te,
    useImperativeHandle: Te,
    useLayoutEffect: Te,
    useInsertionEffect: Te,
    useMemo: Te,
    useReducer: Te,
    useRef: Te,
    useState: Te,
    useDebugValue: Te,
    useDeferredValue: Te,
    useTransition: Te,
    useSyncExternalStore: Te,
    useId: Te,
    useHostTransitionStatus: Te,
    useFormState: Te,
    useActionState: Te,
    useOptimistic: Te,
    useMemoCache: Te,
    useCacheRefresh: Te,
    useEffectEvent: Te
  }, Lm = {
    readContext: Ve,
    use: mu,
    useCallback: function(t, e) {
      return cn().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Ve,
    useEffect: pm,
    useImperativeHandle: function(t, e, i) {
      i = i != null ? i.concat([t]) : null, gu(
        4194308,
        4,
        ym.bind(null, e, t),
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
      var i = cn();
      e = e === void 0 ? null : e;
      var a = t();
      if (Ol) {
        ui(!0);
        try {
          t();
        } finally {
          ui(!1);
        }
      }
      return i.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, i) {
      var a = cn();
      if (i !== void 0) {
        var o = i(e);
        if (Ol) {
          ui(!0);
          try {
            i(e);
          } finally {
            ui(!1);
          }
        }
      } else o = e;
      return a.memoizedState = a.baseState = o, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: o
      }, a.queue = t, t = t.dispatch = Q0.bind(
        null,
        Lt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = cn();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = hf(t);
      var e = t.queue, i = Mm.bind(null, Lt, e);
      return e.dispatch = i, [t.memoizedState, i];
    },
    useDebugValue: pf,
    useDeferredValue: function(t, e) {
      var i = cn();
      return gf(i, t, e);
    },
    useTransition: function() {
      var t = hf(!1);
      return t = wm.bind(
        null,
        Lt,
        t.queue,
        !0,
        !1
      ), cn().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, i) {
      var a = Lt, o = cn();
      if (kt) {
        if (i === void 0)
          throw Error(p(407));
        i = i();
      } else {
        if (i = e(), fe === null)
          throw Error(p(349));
        (It & 127) !== 0 || $d(a, e, i);
      }
      o.memoizedState = i;
      var r = { value: i, getSnapshot: e };
      return o.queue = r, pm(em.bind(null, a, r, t), [
        t
      ]), a.flags |= 2048, To(
        9,
        { destroy: void 0 },
        tm.bind(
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
      if (kt) {
        var i = _i, a = vi;
        i = (a & ~(1 << 32 - ln(a) - 1)).toString(32) + i, e = "_" + e + "R_" + i, i = hu++, 0 < i && (e += "H" + i.toString(32)), e += "_";
      } else
        i = k0++, e = "_" + e + "r_" + i.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: _f,
    useFormState: cm,
    useActionState: cm,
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
      return e.queue = i, e = yf.bind(
        null,
        Lt,
        !0,
        i
      ), i.dispatch = e, [t, e];
    },
    useMemoCache: uf,
    useCacheRefresh: function() {
      return cn().memoizedState = X0.bind(
        null,
        Lt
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
  }, Dm = {
    readContext: Ve,
    use: mu,
    useCallback: xm,
    useContext: Ve,
    useEffect: mf,
    useImperativeHandle: bm,
    useInsertionEffect: vm,
    useLayoutEffect: _m,
    useMemo: Sm,
    useReducer: pu,
    useRef: mm,
    useState: function() {
      return pu(Gi);
    },
    useDebugValue: pf,
    useDeferredValue: function(t, e) {
      var i = Ee();
      return Tm(
        i,
        ue.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = pu(Gi)[0], e = Ee().memoizedState;
      return [
        typeof t == "boolean" ? t : Vr(t),
        e
      ];
    },
    useSyncExternalStore: Wd,
    useId: Am,
    useHostTransitionStatus: _f,
    useFormState: fm,
    useActionState: fm,
    useOptimistic: function(t, e) {
      var i = Ee();
      return am(i, ue, t, e);
    },
    useMemoCache: uf,
    useCacheRefresh: Om,
    useEffectEvent: gm
  }, I0 = {
    readContext: Ve,
    use: mu,
    useCallback: xm,
    useContext: Ve,
    useEffect: mf,
    useImperativeHandle: bm,
    useInsertionEffect: vm,
    useLayoutEffect: _m,
    useMemo: Sm,
    useReducer: ff,
    useRef: mm,
    useState: function() {
      return ff(Gi);
    },
    useDebugValue: pf,
    useDeferredValue: function(t, e) {
      var i = Ee();
      return ue === null ? gf(i, t, e) : Tm(
        i,
        ue.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ff(Gi)[0], e = Ee().memoizedState;
      return [
        typeof t == "boolean" ? t : Vr(t),
        e
      ];
    },
    useSyncExternalStore: Wd,
    useId: Am,
    useHostTransitionStatus: _f,
    useFormState: dm,
    useActionState: dm,
    useOptimistic: function(t, e) {
      var i = Ee();
      return ue !== null ? am(i, ue, t, e) : (i.baseState = t, [t, i.queue.dispatch]);
    },
    useMemoCache: uf,
    useCacheRefresh: Om,
    useEffectEvent: gm
  };
  function bf(t, e, i, a) {
    e = t.memoizedState, i = i(a, e), i = i == null ? e : Q({}, e, i), t.memoizedState = i, t.lanes === 0 && (t.updateQueue.baseState = i);
  }
  var xf = {
    enqueueSetState: function(t, e, i) {
      t = t._reactInternals;
      var a = Cn(), o = Aa(a);
      o.payload = e, i != null && (o.callback = i), e = Oa(t, o, a), e !== null && (wn(e, t, a), kr(e, t, a));
    },
    enqueueReplaceState: function(t, e, i) {
      t = t._reactInternals;
      var a = Cn(), o = Aa(a);
      o.tag = 1, o.payload = e, i != null && (o.callback = i), e = Oa(t, o, a), e !== null && (wn(e, t, a), kr(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var i = Cn(), a = Aa(i);
      a.tag = 2, e != null && (a.callback = e), e = Oa(t, a, i), e !== null && (wn(e, t, i), kr(e, t, i));
    }
  };
  function Rm(t, e, i, a, o, r, f) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, r, f) : e.prototype && e.prototype.isPureReactComponent ? !ga(i, a) || !ga(o, r) : !0;
  }
  function Bm(t, e, i, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(i, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(i, a), e.state !== t && xf.enqueueReplaceState(e, e.state, null);
  }
  function Ml(t, e) {
    var i = e;
    if ("ref" in e) {
      i = {};
      for (var a in e)
        a !== "ref" && (i[a] = e[a]);
    }
    if (t = t.defaultProps) {
      i === e && (i = Q({}, i));
      for (var o in t)
        i[o] === void 0 && (i[o] = t[o]);
    }
    return i;
  }
  function jm(t) {
    v(t);
  }
  function Um(t) {
    console.error(t);
  }
  function Zm(t) {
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
  function Hm(t, e, i) {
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
  function Sf(t, e, i) {
    return i = Aa(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      bu(t, e);
    }, i;
  }
  function km(t) {
    return t = Aa(t), t.tag = 3, t;
  }
  function Pm(t, e, i, a) {
    var o = i.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var r = a.value;
      t.payload = function() {
        return o(r);
      }, t.callback = function() {
        Hm(e, i, a);
      };
    }
    var f = i.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
      Hm(e, i, a), typeof o != "function" && (ja === null ? ja = /* @__PURE__ */ new Set([this]) : ja.add(this));
      var g = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function K0(t, e, i, a, o) {
    if (i.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = i.alternate, e !== null && xl(
        e,
        i,
        o,
        !0
      ), i = Xe.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return en === null ? Pu() : i.alternate === null && we === 0 && (we = 3), i.flags &= -257, i.flags |= 65536, i.lanes = o, a === ou ? i.flags |= 16384 : (e = i.updateQueue, e === null ? i.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), oh(t, a, o)), !1;
          case 22:
            return i.flags |= 65536, a === ou ? i.flags |= 16384 : (e = i.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, i.updateQueue = e) : (i = e.retryQueue, i === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : i.add(a)), oh(t, a, o)), !1;
        }
        throw Error(p(435, i.tag));
      }
      return oh(t, a, o), Pu(), !1;
    }
    if (kt)
      return e = Xe.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = o, a !== Pc && (t = Error(p(422), { cause: a }), Br(bn(t, i)))) : (a !== Pc && (e = Error(p(423), {
        cause: a
      }), Br(
        bn(e, i)
      )), t = t.current.alternate, t.flags |= 65536, o &= -o, t.lanes |= o, a = bn(a, i), o = Sf(
        t.stateNode,
        a,
        o
      ), Fc(t, o), we !== 4 && (we = 2)), !1;
    var r = Error(p(520), { cause: a });
    if (r = bn(r, i), ts === null ? ts = [r] : ts.push(r), we !== 4 && (we = 2), e === null) return !0;
    a = bn(a, i), i = e;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, t = o & -o, i.lanes |= t, t = Sf(i.stateNode, a, t), Fc(i, t), !1;
        case 1:
          if (e = i.type, r = i.stateNode, (i.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (ja === null || !ja.has(r))))
            return i.flags |= 65536, o &= -o, i.lanes |= o, o = km(o), Pm(
              o,
              t,
              i,
              a
            ), Fc(i, o), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var Tf = Error(p(461)), Ce = !1;
  function Re(t, e, i, a) {
    e.child = t === null ? Vd(e, null, i, a) : Al(
      e,
      t.child,
      i,
      a
    );
  }
  function qm(t, e, i, a, o) {
    i = i.render;
    var r = e.ref;
    if ("ref" in a) {
      var f = {};
      for (var g in a)
        g !== "ref" && (f[g] = a[g]);
    } else f = a;
    return Sl(e), a = lf(
      t,
      e,
      i,
      f,
      r,
      o
    ), g = of(), t !== null && !Ce ? (rf(t, e, o), Vi(t, e, o)) : (kt && g && $s(e), e.flags |= 1, Re(t, e, a, o), e.child);
  }
  function Ym(t, e, i, a, o) {
    if (t === null) {
      var r = i.type;
      return typeof r == "function" && !Rr(r) && r.defaultProps === void 0 && i.compare === null ? (e.tag = 15, e.type = r, Gm(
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
    if (r = t.child, !Nf(t, o)) {
      var f = r.memoizedProps;
      if (i = i.compare, i = i !== null ? i : ga, i(f, a) && t.ref === e.ref)
        return Vi(t, e, o);
    }
    return e.flags |= 1, t = ei(r, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Gm(t, e, i, a, o) {
    if (t !== null) {
      var r = t.memoizedProps;
      if (ga(r, a) && t.ref === e.ref)
        if (Ce = !1, e.pendingProps = a = r, Nf(t, o))
          (t.flags & 131072) !== 0 && (Ce = !0);
        else
          return e.lanes = t.lanes, Vi(t, e, o);
    }
    return wf(
      t,
      e,
      i,
      a,
      o
    );
  }
  function Vm(t, e, i, a) {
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
        return Xm(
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
        ), r !== null ? Id(e, r) : $c(), Kd(e);
      else
        return a = e.lanes = 536870912, Xm(
          t,
          e,
          r !== null ? r.baseLanes | i : i,
          i,
          a
        );
    } else
      r !== null ? (au(e, r.cachePool), Id(e, r), Na(), e.memoizedState = null) : (t !== null && au(e, null), $c(), Na());
    return Re(t, e, o, i), e.child;
  }
  function Qr(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Xm(t, e, i, a, o) {
    var r = Qc();
    return r = r === null ? null : { parent: Oe._currentValue, pool: r }, e.memoizedState = {
      baseLanes: i,
      cachePool: r
    }, t !== null && au(e, null), $c(), Kd(e), t !== null && xl(t, e, a, !0), e.childLanes = o, null;
  }
  function xu(t, e) {
    return e = Su(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Qm(t, e, i) {
    return Al(e, t.child, null, i), t = xu(e, e.pendingProps), t.flags |= 2, En(e), e.memoizedState = null, t;
  }
  function J0(t, e, i) {
    var a = e.pendingProps, o = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (kt) {
        if (a.mode === "hidden")
          return t = xu(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Qr(null, t);
        if (ef(e), (t = de) ? (t = yg(
          t,
          Vn
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: xa !== null ? { id: vi, overflow: _i } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = _e(t), i.return = e, e.child = i, He = e, de = null)) : t = null, t === null) throw Ta(e);
        return e.lanes = 536870912, null;
      }
      return xu(e, a);
    }
    var r = t.memoizedState;
    if (r !== null) {
      var f = r.dehydrated;
      if (ef(e), o)
        if (e.flags & 256)
          e.flags &= -257, e = Qm(
            t,
            e,
            i
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(p(558));
      else if (Ce || xl(t, e, i, !1), o = (i & t.childLanes) !== 0, Ce || o) {
        if (Ma.current === null) {
          if (a = fe, a !== null && (f = As(a, i), f !== 0 && f !== r.retryLane))
            throw r.retryLane = f, Ot(t, f), wn(a, t, f), Tf;
          Pu();
        }
        e = Qm(
          t,
          e,
          i
        );
      } else
        t = r.treeContext, de = Qn(f.nextSibling), He = e, kt = !0, Sa = null, Vn = !1, t !== null && Dd(e, t), e = xu(e, a), e.flags |= 134221824;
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
  function wf(t, e, i, a, o) {
    return Sl(e), i = lf(
      t,
      e,
      i,
      a,
      void 0,
      o
    ), a = of(), t !== null && !Ce ? (rf(t, e, o), Vi(t, e, o)) : (kt && a && $s(e), e.flags |= 1, Re(t, e, i, o), e.child);
  }
  function Im(t, e, i, a, o, r) {
    return Sl(e), e.updateQueue = null, i = Fd(
      e,
      a,
      i,
      o
    ), Jd(t), a = of(), t !== null && !Ce ? (rf(t, e, r), Vi(t, e, r)) : (kt && a && $s(e), e.flags |= 1, Re(t, e, i, r), e.child);
  }
  function Km(t, e, i, a, o) {
    if (Sl(e), e.stateNode === null) {
      var r = De, f = i.contextType;
      typeof f == "object" && f !== null && (r = Ve(f)), r = new i(a, r), e.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = xf, e.stateNode = r, r._reactInternals = e, r = e.stateNode, r.props = a, r.state = e.memoizedState, r.refs = {}, Kc(e), f = i.contextType, r.context = typeof f == "object" && f !== null ? Ve(f) : De, r.state = e.memoizedState, f = i.getDerivedStateFromProps, typeof f == "function" && (bf(
        e,
        i,
        f,
        a
      ), r.state = e.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (f = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), f !== r.state && xf.enqueueReplaceState(r, r.state, null), qr(e, a, r, o), Pr(), r.state = e.memoizedState), typeof r.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      r = e.stateNode;
      var g = e.memoizedProps, y = Ml(i, g);
      r.props = y;
      var M = r.context, R = i.contextType;
      f = De, typeof R == "object" && R !== null && (f = Ve(R));
      var Y = i.getDerivedStateFromProps;
      R = typeof Y == "function" || typeof r.getSnapshotBeforeUpdate == "function", g = e.pendingProps !== g, R || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (g || M !== f) && Bm(
        e,
        r,
        a,
        f
      ), Ea = !1;
      var A = e.memoizedState;
      r.state = A, qr(e, a, r, o), Pr(), M = e.memoizedState, g || A !== M || Ea ? (typeof Y == "function" && (bf(
        e,
        i,
        Y,
        a
      ), M = e.memoizedState), (y = Ea || Rm(
        e,
        i,
        y,
        a,
        A,
        M,
        f
      )) ? (R || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()), typeof r.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = M), r.props = a, r.state = M, r.context = f, a = y) : (typeof r.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      r = e.stateNode, Jc(t, e), f = e.memoizedProps, R = Ml(i, f), r.props = R, Y = e.pendingProps, A = r.context, M = i.contextType, y = De, typeof M == "object" && M !== null && (y = Ve(M)), g = i.getDerivedStateFromProps, (M = typeof g == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (f !== Y || A !== y) && Bm(
        e,
        r,
        a,
        y
      ), Ea = !1, A = e.memoizedState, r.state = A, qr(e, a, r, o), Pr();
      var D = e.memoizedState;
      f !== Y || A !== D || Ea || t !== null && t.dependencies !== null && nu(t.dependencies) ? (typeof g == "function" && (bf(
        e,
        i,
        g,
        a
      ), D = e.memoizedState), (R = Ea || Rm(
        e,
        i,
        R,
        a,
        A,
        D,
        y
      ) || t !== null && t.dependencies !== null && nu(t.dependencies)) ? (M || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(a, D, y), typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(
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
    )) : Re(t, e, i, o), e.memoizedState = r.state, t = e.child) : t = Vi(
      t,
      e,
      o
    ), t;
  }
  function Jm(t, e, i, a) {
    return yl(), e.flags |= 256, Re(t, e, i, a), e.child;
  }
  var zf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ef(t) {
    return { baseLanes: t, cachePool: Hd() };
  }
  function Af(t, e, i) {
    return t = t !== null ? t.childLanes & ~i : 0, e && (t |= Mn), t;
  }
  function Fm(t, e, i) {
    var a = e.pendingProps, o = !1, r = (e.flags & 128) !== 0, f;
    if ((f = r) || (f = t !== null && t.memoizedState === null ? !1 : (Qe.current & 2) !== 0), f && (o = !0, e.flags &= -129), f = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (kt) {
        if (o ? Ca(e) : Na(), (t = de) ? (t = yg(
          t,
          Vn
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: xa !== null ? { id: vi, overflow: _i } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = _e(t), i.return = e, e.child = i, He = e, de = null)) : t = null, t === null) throw Ta(e);
        return Eh(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return r = a.children, a = a.fallback, o ? (Na(), o = e.mode, r = Su(
        { mode: "hidden", children: r },
        o
      ), a = Hi(
        a,
        o,
        i,
        null
      ), r.return = e, a.return = e, r.sibling = a, e.child = r, a = e.child, a.memoizedState = Ef(i), a.childLanes = Af(
        t,
        f,
        i
      ), e.memoizedState = zf, Qr(null, a)) : (Ca(e), Of(e, r));
    }
    var g = t.memoizedState;
    if (g !== null) {
      var y = g.dehydrated;
      if (y !== null)
        return F0(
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
    return o ? (Na(), o = a.fallback, r = e.mode, g = t.child, y = g.sibling, a = ei(g, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = g.subtreeFlags & 1206910976, y !== null ? o = ei(y, o) : (o = Hi(
      o,
      r,
      i,
      null
    ), o.flags |= 2), o.return = e, a.return = e, a.sibling = o, e.child = a, Qr(null, a), a = e.child, o = t.child.memoizedState, o === null ? o = Ef(i) : (r = o.cachePool, r !== null ? (g = Oe._currentValue, r = r.parent !== g ? { parent: g, pool: g } : r) : r = Hd(), o = {
      baseLanes: o.baseLanes | i,
      cachePool: r
    }), a.memoizedState = o, a.childLanes = Af(
      t,
      f,
      i
    ), e.memoizedState = zf, Qr(t.child, a)) : (Ca(e), i = t.child, t = i.sibling, i = ei(i, {
      mode: "visible",
      children: a.children
    }), i.return = e, i.sibling = null, t !== null && (f = e.deletions, f === null ? (e.deletions = [t], e.flags |= 16) : f.push(t)), e.child = i, e.memoizedState = null, i);
  }
  function Of(t, e) {
    return e = Su(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Su(t, e) {
    return t = ze(22, t, null, e), t.lanes = 0, t;
  }
  function Tu(t, e, i) {
    return Al(e, t.child, null, i), t = Of(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function F0(t, e, i, a, o, r, f, g) {
    if (i)
      return e.flags & 256 ? (Ca(e), e.flags &= -257, Tu(
        t,
        e,
        g
      )) : e.memoizedState !== null ? (Na(), e.child = t.child, e.flags |= 128, null) : (Na(), r = o.fallback, f = e.mode, o = Su(
        { mode: "visible", children: o.children },
        f
      ), r = Hi(
        r,
        f,
        g,
        null
      ), r.flags |= 2, o.return = e, r.return = e, o.sibling = r, e.child = o, Al(e, t.child, null, g), o = e.child, o.memoizedState = Ef(g), o.childLanes = Af(
        t,
        a,
        g
      ), e.memoizedState = zf, Qr(null, o));
    if (Ca(e), Eh(r)) {
      if (a = r.nextSibling && r.nextSibling.dataset, a) var y = a.dgst;
      return a = y, a !== "" && (o = Error(p(419)), o.stack = "", o.digest = a, Br({ value: o, source: null, stack: null })), Tu(
        t,
        e,
        g
      );
    }
    if (Ce || xl(t, e, g, !1), a = (g & t.childLanes) !== 0, Ce || a) {
      if (Ma.current !== null)
        return Tu(
          t,
          e,
          g
        );
      if (a = fe, a !== null && (o = As(
        a,
        g
      ), o !== 0 && o !== f.retryLane))
        throw f.retryLane = o, Ot(t, o), wn(a, t, o), Tf;
      return zh(r) || Pu(), Tu(
        t,
        e,
        g
      );
    }
    return zh(r) ? (e.flags |= 192, e.child = t.child, null) : (t = f.treeContext, de = Qn(r.nextSibling), He = e, kt = !0, Sa = null, Vn = !1, t !== null && Dd(e, t), e = Of(
      e,
      o.children
    ), e.flags |= 134221824, e);
  }
  function Wm(t, e, i) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), eu(t.return, e, i);
  }
  function $m(t) {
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
  function Mf(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var i = e.sibling;
      e.sibling = t.child, t.child = e, e = i;
    }
  }
  function Cf(t, e, i) {
    var a = e.pendingProps, o = a.revealOrder, r = a.tail;
    a = a.children;
    var f = Qe.current;
    if (e.flags & 128)
      return Yr(e, f), null;
    var g = (f & 2) !== 0;
    if (g ? (f = f & 1 | 2, e.flags |= 128) : f &= 1, Yr(e, f), o === "backwards" && t !== null ? (Mf(t), Re(t, e, a, i), Mf(t)) : Re(t, e, a, i), a = kt ? _l : 0, !g && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Wm(t, i, e);
        else if (t.tag === 19)
          Wm(t, i, e);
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
        i = $m(e.child), i === null ? (o = e.child, e.child = null) : (o = i.sibling, i.sibling = null, Mf(e)), wu(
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
        i = $m(e.child), i === null ? (o = e.child, e.child = null) : (o = i.sibling, i.sibling = null), wu(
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
  function tp(t, e, i) {
    var a = e.pendingProps;
    return wa(e, e.type, a.value), Re(t, e, a.children, i), e.child;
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
  function Nf(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && nu(t)));
  }
  function W0(t, e, i) {
    switch (e.tag) {
      case 3:
        Fa(e, e.stateNode.containerInfo), wa(e, Oe, t.memoizedState.cache), yl();
        break;
      case 27:
      case 5:
        Fo(e);
        break;
      case 4:
        Fa(e, e.stateNode.containerInfo);
        break;
      case 10:
        wa(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, ef(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ca(e), e.flags |= 128, null;
          a = xl(
            t,
            e,
            i,
            !1
          );
          var o = e.child.childLanes;
          return a || (i & o) !== 0 ? Fm(t, e, i) : (Ca(e), t = Vi(
            t,
            e,
            i
          ), t !== null ? t.sibling : null);
        }
        Ca(e);
        break;
      case 19:
        if (e.flags & 128)
          return Cf(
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
            return Cf(
              t,
              e,
              i
            );
          e.flags |= 128;
        }
        if (o = e.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Yr(e, Qe.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Vm(
          t,
          e,
          i,
          e.pendingProps
        );
      case 24:
        wa(e, Oe, t.memoizedState.cache);
    }
    return Vi(t, e, i);
  }
  function ep(t, e, i) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Ce = !0;
      else {
        if (!Nf(t, i) && (e.flags & 128) === 0)
          return Ce = !1, W0(
            t,
            e,
            i
          );
        Ce = (t.flags & 131072) !== 0;
      }
    else
      Ce = !1, kt && (e.flags & 1048576) !== 0 && Ld(e, _l, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = zl(e.elementType), e.type = t, typeof t == "function")
            Rr(t) ? (a = Ml(t, a), e.tag = 1, e = Km(
              null,
              e,
              t,
              a,
              i
            )) : (e.tag = 0, e = wf(
              null,
              e,
              t,
              a,
              i
            ));
          else {
            if (t != null) {
              var o = t.$$typeof;
              if (o === et) {
                e.tag = 11, e = qm(
                  null,
                  e,
                  t,
                  a,
                  i
                );
                break t;
              } else if (o === Zt) {
                e.tag = 14, e = Ym(
                  null,
                  e,
                  t,
                  a,
                  i
                );
                break t;
              } else if (o === $t) {
                e.tag = 10, e.type = t, e = tp(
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
        return wf(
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
        ), Km(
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
          o = r.element, Jc(t, e), qr(e, a, null, i);
          var f = e.memoizedState;
          if (a = f.cache, wa(e, Oe, a), a !== r.cache && Gc(
            e,
            [Oe],
            i,
            !0
          ), Pr(), a = f.element, r.isDehydrated)
            if (r = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, e.updateQueue.baseState = r, e.memoizedState = r, e.flags & 256) {
              e = Jm(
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
              ), Br(o), e = Jm(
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
              for (de = Qn(t.firstChild), He = e, kt = !0, Sa = null, Vn = !0, i = Vd(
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
            Re(t, e, a, i);
          }
          e = e.child;
        }
        return e;
      case 26:
        return wo(t, e), t === null ? (i = Eg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = i : kt || (e.stateNode = lg(
          e.type,
          e.pendingProps,
          Rn.current,
          e
        )) : e.memoizedState = Eg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Fo(e), t === null && kt && (a = e.stateNode = Sg(
          e.type,
          e.pendingProps,
          Rn.current
        ), He = e, Vn = !0, o = de, Ha(e.type) ? (Ah = o, de = Qn(a.firstChild)) : de = o), Re(
          t,
          e,
          e.pendingProps.children,
          i
        ), wo(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && kt && ((o = a = de) && (a = X_(
          a,
          e.type,
          e.pendingProps,
          Vn
        ), a !== null ? (e.stateNode = a, He = e, de = Qn(a.firstChild), Vn = !1, o = !0) : o = !1), o || Ta(e)), Fo(e), o = e.type, r = e.pendingProps, f = t !== null ? t.memoizedProps : null, a = r.children, _h(o, r) ? a = null : f !== null && _h(o, f) && (e.flags |= 32), e.memoizedState !== null && (o = lf(
          t,
          e,
          P0,
          null,
          null,
          i
        ), qo._currentValue = o), wo(t, e), Re(t, e, a, i), e.child;
      case 6:
        return t === null && kt && ((t = i = de) && (i = Q_(
          i,
          e.pendingProps,
          Vn
        ), i !== null ? (e.stateNode = i, He = e, de = null, t = !0) : t = !1), t || Ta(e)), null;
      case 13:
        return Fm(t, e, i);
      case 4:
        return Fa(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Al(
          e,
          null,
          a,
          i
        ) : Re(t, e, a, i), e.child;
      case 11:
        return qm(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 7:
        return a = e.pendingProps, wo(t, e), Re(t, e, a, i), e.child;
      case 8:
        return Re(
          t,
          e,
          e.pendingProps.children,
          i
        ), e.child;
      case 12:
        return Re(
          t,
          e,
          e.pendingProps.children,
          i
        ), e.child;
      case 10:
        return tp(t, e, i);
      case 9:
        return o = e.type._context, a = e.pendingProps.children, Sl(e), o = Ve(o), a = a(o), e.flags |= 1, Re(t, e, a, i), e.child;
      case 14:
        return Ym(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 15:
        return Gm(
          t,
          e,
          e.type,
          e.pendingProps,
          i
        );
      case 19:
        return Cf(t, e, i);
      case 31:
        return J0(t, e, i);
      case 22:
        return Vm(
          t,
          e,
          i,
          e.pendingProps
        );
      case 24:
        return Sl(e), a = Ve(Oe), t === null ? (o = Qc(), o === null && (o = fe, r = Vc(), o.pooledCache = r, r.refCount++, r !== null && (o.pooledCacheLanes |= i), o = r), e.memoizedState = { parent: a, cache: o }, Kc(e), wa(e, Oe, o)) : ((t.lanes & i) !== 0 && (Jc(t, e), qr(e, null, null, i), Pr()), o = t.memoizedState, r = e.memoizedState, o.parent !== a ? (o = { parent: a, cache: a }, e.memoizedState = o, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = o), wa(e, Oe, a)) : (a = r.cache, wa(e, Oe, a), a !== o.cache && Gc(
          e,
          [Oe],
          i,
          !0
        ))), Re(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : kt && $s(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : wo(t, e), Re(t, e, a.children, i), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(p(156, e.tag));
  }
  function Xi(t) {
    t.flags |= 4;
  }
  function Lf(t, e, i, a, o) {
    var r;
    if ((r = (t.mode & 32) !== 0) && (r = i === null ? Cg(e, a) : Cg(e, a) && (a.src !== i.src || a.srcSet !== i.srcSet)), r) {
      if (t.flags |= 16777216, (o & 335544128) === o)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (jp()) t.flags |= 8192;
        else
          throw El = ou, Ic;
    } else t.flags &= -16777217;
  }
  function np(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Ng(e))
      if (jp()) t.flags |= 8192;
      else
        throw El = ou, Ic;
  }
  function zu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? ar() : 536870912, t.lanes |= e, Mo |= e);
  }
  function Ir(t, e) {
    if (!kt)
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
  function me(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, i = 0, a = 0;
    if (e)
      for (var o = t.child; o !== null; )
        i |= o.lanes | o.childLanes, a |= o.subtreeFlags & 1206910976, a |= o.flags & 1206910976, o.return = t, o = o.sibling;
    else
      for (o = t.child; o !== null; )
        i |= o.lanes | o.childLanes, a |= o.subtreeFlags, a |= o.flags, o.return = t, o = o.sibling;
    return t.subtreeFlags |= a, t.childLanes = i, e;
  }
  function $0(t, e, i) {
    var a = e.pendingProps;
    switch (kc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return me(e), null;
      case 1:
        return me(e), null;
      case 3:
        return i = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), qi(Oe), Wi(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (t === null || t.child === null) && (vo(e) ? Xi(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, qc())), me(e), null;
      case 26:
        var o = e.type, r = e.memoizedState;
        return t === null ? (Xi(e), r !== null ? (me(e), np(e, r)) : (me(e), Lf(
          e,
          o,
          null,
          a,
          i
        ))) : r ? r !== t.memoizedState ? (Xi(e), me(e), np(e, r)) : (me(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Xi(e), me(e), Lf(
          e,
          o,
          t,
          a,
          i
        )), null;
      case 27:
        if ($i(e), i = Rn.current, o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Xi(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(p(166));
            return me(e), e.subtreeFlags &= -33554433, null;
          }
          t = Be.current, vo(e) ? Rd(e) : (t = Sg(o, a, i), e.stateNode = t, Xi(e));
        }
        return me(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if ($i(e), o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Xi(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(p(166));
            return me(e), e.subtreeFlags &= -33554433, null;
          }
          if (r = Be.current, vo(e))
            Rd(e);
          else {
            var f = ls(
              Rn.current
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
            r[Le] = e, r[je] = a;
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
            t: switch (Ke(r, o, a), o) {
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
        return me(e), e.subtreeFlags &= -33554433, Lf(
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
          if (t = Rn.current, vo(e)) {
            if (t = e.stateNode, i = e.memoizedProps, a = null, o = He, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  a = o.memoizedProps;
              }
            t[Le] = e, t = !!(t.nodeValue === i || a !== null && a.suppressHydrationWarning === !0 || eg(t.nodeValue, i)), t || Ta(e, !0);
          } else
            t = ls(t).createTextNode(
              a
            ), t[Le] = e, e.stateNode = t;
        }
        return me(e), null;
      case 31:
        if (i = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = vo(e), i !== null) {
            if (t === null) {
              if (!a) throw Error(p(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(p(557));
              t[Le] = e;
            } else
              yl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            me(e), t = !1;
          } else
            i = qc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), t = !0;
          if (!t)
            return e.flags & 256 ? (En(e), e) : (En(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(p(558));
        }
        return me(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (o = vo(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!o) throw Error(p(318));
              if (o = e.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(p(317));
              o[Le] = e;
            } else
              yl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            me(e), o = !1;
          } else
            o = qc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return e.flags & 256 ? (En(e), e) : (En(e), null);
        }
        return En(e), (e.flags & 128) !== 0 ? (e.lanes = i, e) : (i = a !== null, t = t !== null && t.memoizedState !== null, i && (a = e.child, o = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (o = a.alternate.memoizedState.cachePool.pool), r = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (r = a.memoizedState.cachePool.pool), r !== o && (a.flags |= 2048)), i !== t && i && (e.child.flags |= 8192), zu(e, e.updateQueue), me(e), null);
      case 4:
        return Wi(), t === null && dh(e.stateNode.containerInfo), e.flags |= 67108864, me(e), null;
      case 10:
        return qi(e.type), me(e), null;
      case 19:
        if (nf(e), a = e.memoizedState, a === null) return me(e), null;
        if (o = (e.flags & 128) !== 0, r = a.rendering, r === null)
          if (o) Ir(a, !1);
          else {
            if (we !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (r = cu(t), r !== null) {
                  for (e.flags |= 128, Ir(a, !1), t = r.updateQueue, e.updateQueue = t, zu(e, t), e.subtreeFlags = 0, t = i, i = e.child; i !== null; )
                    Fs(i, t), i = i.sibling;
                  return Yr(
                    e,
                    Qe.current & 1 | 2
                  ), kt && ki(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && an() > Uu && (e.flags |= 128, o = !0, Ir(a, !1), e.lanes = 4194304);
          }
        else {
          if (!o)
            if (t = cu(r), t !== null) {
              if (e.flags |= 128, o = !0, t = t.updateQueue, e.updateQueue = t, zu(e, t), Ir(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !r.alternate && !kt)
                return me(e), null;
            } else
              2 * an() - a.renderingStartTime > Uu && i !== 536870912 && (e.flags |= 128, o = !0, Ir(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = an(), t.sibling = null, r = Qe.current, r = o ? r & 1 | 2 : r & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !i || kt ? Yr(e, r) : (i = r, Yt(Xe, e), Yt(Qe, i), en === null && (en = e)), kt && ki(e, a.treeForkCount), t;
        }
        return me(e), null;
      case 22:
      case 23:
        return En(e), tf(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (i & 536870912) !== 0 && (e.flags & 128) === 0 && (me(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : me(e), i = e.updateQueue, i !== null && zu(e, i.retryQueue), i = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== i && (e.flags |= 2048), t !== null && Xt(wl), null;
      case 24:
        return i = null, t !== null && (i = t.memoizedState.cache), e.memoizedState.cache !== i && (e.flags |= 2048), qi(Oe), me(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, me(e), null;
    }
    throw Error(p(156, e.tag));
  }
  function t_(t, e) {
    switch (kc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return qi(Oe), Wi(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return $i(e), null;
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
        return nf(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Wi(), null;
      case 10:
        return qi(e.type), null;
      case 22:
      case 23:
        return En(e), tf(), t !== null && Xt(wl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return qi(Oe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ip(t, e) {
    switch (kc(e), e.tag) {
      case 3:
        qi(Oe), Wi();
        break;
      case 26:
      case 27:
      case 5:
        $i(e);
        break;
      case 4:
        Wi();
        break;
      case 31:
        e.memoizedState !== null && En(e);
        break;
      case 13:
        En(e);
        break;
      case 19:
        nf(e);
        break;
      case 10:
        qi(e.type);
        break;
      case 22:
      case 23:
        En(e), tf(), t !== null && Xt(wl);
        break;
      case 24:
        qi(Oe);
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
      le(e, e.return, g);
    }
  }
  function La(t, e, i) {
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
                le(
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
      le(e, e.return, R);
    }
  }
  function ap(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var i = t.stateNode;
      try {
        Qd(e, i);
      } catch (a) {
        le(t, t.return, a);
      }
    }
  }
  function lp(t, e, i) {
    i.props = Ml(
      t.type,
      t.memoizedProps
    ), i.state = t.memoizedState;
    try {
      i.componentWillUnmount();
    } catch (a) {
      le(t, e, a);
    }
  }
  function yi(t, e) {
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
            (o.ref === null || o.ref.name !== r) && (o.ref = hg(r)), a = o.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var f = new Nn(t);
              T(
                t.child,
                !1,
                G_,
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
      le(t, e, g);
    }
  }
  function Ie(t, e) {
    var i = t.ref, a = t.refCleanup;
    if (i !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (o) {
          le(t, e, o);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof i == "function")
        try {
          i(null);
        } catch (o) {
          le(t, e, o);
        }
      else i.current = null;
  }
  function Eu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var i = 0; i < e.length; i++)
        _g(
          t.stateNode,
          e[i]
        );
  }
  function op(t) {
    for (var e = t.return; e !== null && (Rf(e) && _g(t.stateNode, e.stateNode), !Df(e)); )
      e = e.return;
  }
  function Jr(t) {
    for (var e = t.return; e !== null && (Rf(e) && V_(t.stateNode, e.stateNode), !Df(e)); )
      e = e.return;
  }
  function Df(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Rf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Bf(t) {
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
      le(t, t.return, o);
    }
  }
  function jf(t, e, i) {
    try {
      var a = t.stateNode;
      E_(a, t.type, i, e), a[je] = e;
    } catch (o) {
      le(t, t.return, o);
    }
  }
  function rp(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Ha(t.type) || t.tag === 4;
  }
  function Uf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || rp(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Ha(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Zf(t, e, i, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(o, e) : (e = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, e.appendChild(o), i = i._reactRootContainer, i != null || e.onclick !== null || (e.onclick = zn)), Eu(t, a), Qt = !0;
    else if (o !== 4 && (o === 27 && (Eu(t, a), a = null, Ha(t.type) && (i = t.stateNode, e = null)), t = t.child, t !== null))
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
  function Au(t, e, i, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? i.insertBefore(o, e) : i.appendChild(o), Eu(t, a), Qt = !0;
    else if (o !== 4 && (o === 27 && (Eu(t, a), a = null, Ha(t.type) && (i = t.stateNode)), t = t.child, t !== null))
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
  function sp(t) {
    var e = t.stateNode, i = t.memoizedProps;
    try {
      for (var a = t.type, o = e.attributes; o.length; )
        e.removeAttributeNode(o[0]);
      Ke(e, a, i), e[Le] = t, e[je] = i;
    } catch (r) {
      le(t, t.return, r);
    }
  }
  var Ou = !1, An = null;
  function up(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Ou = !0);
  }
  var bi = null;
  function cp() {
    var t = bi;
    return bi = null, t;
  }
  var xn = 0;
  function zo(t, e, i, a, o) {
    return xn = 0, fp(
      t.child,
      e,
      i,
      a,
      o
    );
  }
  function fp(t, e, i, a, o) {
    for (var r = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (a !== null) {
          var g = xh(f);
          a.push(g), g.view && (r = !0);
        } else
          r || xh(f).view && (r = !0);
        Ou = !0, cg(
          f,
          xn === 0 ? e : e + "_" + xn,
          i
        ), xn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o || fp(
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
  function xi(t, e) {
    for (; t !== null; )
      t.tag === 5 ? fg(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || xi(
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
          e = h(e.default, e.share), e !== "none" && (zo(
            t,
            i,
            e,
            null,
            !1
          ) || xi(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Hf(t, e) {
    if (t.tag === 30) {
      var i = t.stateNode, a = t.memoizedProps, o = s(a, i), r = h(
        a.default,
        i.paired ? a.share : a.enter
      );
      r !== "none" ? zo(t, o, r, null, !1) ? (Mu(t), i.paired || e || Do(t, a.onEnter)) : xi(t.child, !1) : Mu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Hf(t, e), t = t.sibling;
    else Mu(t);
  }
  function kf(t) {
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
                  ) ? (r = t.stateNode, o.paired = r, r.paired = o, Do(t, i.onShare)) : xi(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            kf(t);
          }
          t = t.sibling;
        }
    }
  }
  function Pf(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, i = s(e, t.stateNode), a = An !== null ? An.get(i) : void 0, o = h(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      o !== "none" && (zo(t, i, o, null, !1) ? a !== void 0 ? (o = t.stateNode, a.paired = o, o.paired = a, An.delete(i), Do(t, e.onShare)) : Do(t, e.onExit) : xi(t.child, !1)), An !== null && kf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Pf(t), t = t.sibling;
    else
      An !== null && kf(t);
  }
  function hp(t) {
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
        (t.subtreeFlags & 33554432) !== 0 && hp(t);
      t = t.sibling;
    }
  }
  function qf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, xi(t.child, !1));
          }
          qf(t);
        }
        t = t.sibling;
      }
  }
  function Cu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, xi(t.child, !1), qf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Cu(t), t = t.sibling;
    else qf(t);
  }
  function dp(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? xi(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && dp(t), t = t.sibling;
  }
  function Yf(t, e, i, a, o, r, f) {
    for (var g = !1; e !== null; ) {
      if (e.tag === 5) {
        var y = e.stateNode;
        if (r !== null && xn < r.length) {
          var M = r[xn], R = xh(y);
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
        (t.flags & 4) !== 0 && cg(
          y,
          xn === 0 ? i : i + "_" + xn,
          o
        ), g && (t.flags & 4) !== 0 || (bi === null && (bi = []), bi.push(
          y,
          xn === 0 ? a : a + "_" + xn,
          e.memoizedProps
        )), xn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && f ? t.flags |= e.flags & 32 : Yf(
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
  function mp(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var i = t.memoizedProps, a = t.stateNode, o = s(i, a), r = h(i.default, i.update), f;
        f = t.memoizedState, t.memoizedState = null, a = t;
        var g = t.child;
        xn = 0, o = Yf(
          a,
          g,
          o,
          o,
          r,
          f,
          !1
        ), (t.flags & 4) !== 0 && o && Do(t, i.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && mp(t);
      t = t.sibling;
    }
  }
  var ke = !1, te = !1, Si = !1, Gf = !1, pp = typeof WeakSet == "function" ? WeakSet : Set, Pe = null, Ti = !1, Fr = !1, Nu = !1, Vf = !1;
  function e_(t, e, i) {
    if (t = t.containerInfo, gh = Yo, t = Er(t), ho(t)) {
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
              for (var it; A !== a || r !== 0 && A.nodeType !== 3 || (y = g + r), A !== f || o !== 0 && A.nodeType !== 3 || (M = g + o), A.nodeType === 3 && (g += A.nodeValue.length), (it = A.firstChild) !== null; )
                D = A, A = it;
              for (; ; ) {
                if (A === t) break e;
                if (D === a && ++R === r && (y = g), D === f && ++Y === o && (M = g), (it = A.nextSibling) !== null) break;
                A = D, D = A.parentNode;
              }
              A = it;
            }
            a = y === -1 || M === -1 ? null : { start: y, end: M };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (vh = { focusedElem: t, selectionRange: a }, Yo = !1, i = (i & 335544064) === i, Pe = e, e = i ? 9270 : 1024; Pe !== null; ) {
      if (t = Pe, i && (a = t.deletions, a !== null))
        for (r = 0; r < a.length; r++)
          i && Pf(a[r]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        i && up(t), Lu(i);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && i && Pf(a), Lu(i);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            i && up(t), Lu(i);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Pe = a) : (i && hp(t), Lu(i));
      }
    }
    An = null;
  }
  function Lu(t) {
    for (; Pe !== null; ) {
      var e = Pe, i = t, a = e.alternate, o = e.flags;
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
              le(e, e.return, g);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, i = a.nodeType, i === 9)
              wh(a);
            else if (i === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  wh(a);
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
        a.return = e.return, Pe = a;
        break;
      }
      Pe = e.return;
    }
  }
  function gp(t, e, i) {
    var a = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        wi(t, i), a & 4 && Kr(5, i);
        break;
      case 1:
        if (wi(t, i), a & 4)
          if (t = i.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (f) {
              le(i, i.return, f);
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
              le(
                i,
                i.return,
                f
              );
            }
          }
        a & 64 && ap(i), a & 512 && yi(i, i.return);
        break;
      case 3:
        if (wi(t, i), a & 64 && (t = i.updateQueue, t !== null)) {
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
            Qd(t, e);
          } catch (f) {
            le(i, i.return, f);
          }
        }
        break;
      case 27:
        e === null && a & 4 && sp(i);
      case 26:
      case 5:
        wi(t, i), e === null && a & 4 && Bf(i), a & 512 && yi(i, i.return);
        break;
      case 12:
        wi(t, i);
        break;
      case 31:
        wi(t, i), a & 4 && bp(t, i);
        break;
      case 13:
        wi(t, i), a & 4 && xp(t, i), a & 64 && (t = i.memoizedState, t !== null && (t = t.dehydrated, t !== null && (i = d_.bind(
          null,
          i
        ), I_(t, i))));
        break;
      case 22:
        if (a = i.memoizedState !== null || ke, !a) {
          var r = e !== null && e.memoizedState !== null || te;
          e = ke, o = te, ke = a, (te = r) && !o ? (a = 2, (i.subtreeFlags & 8772) !== 0 && (a |= 1), ai(
            t,
            i,
            a
          )) : wi(t, i), ke = e, te = o;
        }
        break;
      case 30:
        wi(t, i), a & 512 && yi(i, i.return);
        break;
      case 7:
        a & 512 && yi(i, i.return);
      default:
        wi(t, i);
    }
  }
  function Xf(t, e) {
    for (t = t.child; t !== null; )
      vp(t, e), t = t.sibling;
  }
  function vp(t, e) {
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
          le(t, t.return, y);
        }
        Qf(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Qt = !0;
        } catch (y) {
          le(t, t.return, y);
        }
        break;
      case 18:
        try {
          var g = t.stateNode;
          e ? ug(g, !0) : ug(t.stateNode, !1);
        } catch (y) {
          le(t, t.return, y);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Xf(t, e);
        break;
      default:
        Xf(t, e);
    }
  }
  function Qf(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var i = t, a = e;
          switch (i.tag) {
            case 4:
              vp(i, a);
              break t;
            case 22:
              i.memoizedState === null && Qf(i, a);
              break t;
            default:
              Qf(i, a);
          }
        }
        t = t.sibling;
      }
  }
  function _p(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, _p(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Jn(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var ge = null, Sn = !1;
  function ni(t, e, i) {
    for (i = i.child; i !== null; )
      yp(t, e, i), i = i.sibling;
  }
  function yp(t, e, i) {
    if (qe && typeof qe.onCommitFiberUnmount == "function")
      try {
        qe.onCommitFiberUnmount(tl, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        te || Ie(i, e), ni(
          t,
          e,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !te && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        te || Ie(i, e), Jr(i);
        var a = ge, o = Sn;
        Ha(i.type) && (ge = i.stateNode, Sn = !1), ni(
          t,
          e,
          i
        ), Tg(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), ge = a, Sn = o;
        break;
      case 5:
        te || Ie(i, e), Jr(i);
      case 6:
        if (i.tag === 6 && Jr(i), a = ge, o = Sn, ge = null, ni(
          t,
          e,
          i
        ), ge = a, Sn = o, ge !== null)
          if (Sn)
            try {
              (ge.nodeType === 9 ? ge.body : ge.nodeName === "HTML" ? ge.ownerDocument.body : ge).removeChild(i.stateNode), Qt = !0;
            } catch (r) {
              le(
                i,
                e,
                r
              );
            }
          else
            try {
              ge.removeChild(i.stateNode), Qt = !0;
            } catch (r) {
              le(
                i,
                e,
                r
              );
            }
        break;
      case 18:
        ge !== null && (Sn ? (t = ge, sg(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          i.stateNode
        ), Go(t)) : sg(ge, i.stateNode));
        break;
      case 4:
        a = ge, o = Sn, ge = i.stateNode.containerInfo, Sn = !0, ni(
          t,
          e,
          i
        ), ge = a, Sn = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        La(2, i, e), te || La(4, i, e), ni(
          t,
          e,
          i
        );
        break;
      case 1:
        te || (Ie(i, e), a = i.stateNode, typeof a.componentWillUnmount == "function" && lp(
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
        te = (a = te) || i.memoizedState !== null, ni(
          t,
          e,
          i
        ), te = a;
        break;
      case 30:
        Ie(i, e), ni(
          t,
          e,
          i
        );
        break;
      case 7:
        te || Ie(i, e), ni(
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
  function bp(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Go(t);
      } catch (i) {
        le(e, e.return, i);
      }
    }
  }
  function xp(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Go(t);
      } catch (i) {
        le(e, e.return, i);
      }
  }
  function n_(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new pp()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new pp()), e;
      default:
        throw Error(p(435, t.tag));
    }
  }
  function Du(t, e) {
    var i = n_(t);
    e.forEach(function(a) {
      if (!i.has(a)) {
        i.add(a);
        var o = m_.bind(null, t, a);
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
              if (Ha(y.type)) {
                ge = y.stateNode, Sn = !1;
                break t;
              }
              break;
            case 5:
              ge = y.stateNode, Sn = !1;
              break t;
            case 3:
            case 4:
              ge = y.stateNode.containerInfo, Sn = !0;
              break t;
          }
          y = y.return;
        }
        if (ge === null) throw Error(p(160));
        yp(f, g, r), ge = null, Sn = !1, f = r.alternate, f !== null && (f.return = null), r.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Sp(e, t, i), e = e.sibling;
  }
  var ii = null;
  function Sp(t, e, i) {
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
        fn(e, t, i), hn(t), o & 4 && (La(3, t, t.return), Kr(3, t), La(5, t, t.return));
        break;
      case 1:
        fn(e, t, i), hn(t), o & 512 && (te || a === null || Ie(a, a.return)), o & 64 && ke && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (i = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = i === null ? e : i.concat(e))));
        break;
      case 26:
        if (r = ii, fn(e, t, i), hn(t), o & 512 && (te || a === null || Ie(a, a.return)), o & 4)
          if (o = a !== null ? a.memoizedState : null, i = t.memoizedState, a === null)
            if (i === null)
              if (t.stateNode === null)
                if (ke)
                  t.stateNode = lg(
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
                        a = o.getElementsByTagName("title")[0], (!a || a[ne] || a[Le] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = o.createElement(e), o.head.insertBefore(
                          a,
                          o.querySelector("head > title")
                        )), Ke(a, e, i), a[Le] = t, xe(a), e = a;
                        break t;
                      case "link":
                        if (r = Mg(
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
                        a = o.createElement(e), Ke(a, e, i), o.head.appendChild(a);
                        break;
                      case "meta":
                        if (r = Mg(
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
                        a = o.createElement(e), Ke(a, e, i), o.head.appendChild(a);
                        break;
                      default:
                        throw Error(p(468, e));
                    }
                    a[Le] = t, xe(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ke || Nh(r, t.type, t.stateNode);
            else
              t.stateNode = Og(
                r,
                i,
                t.memoizedProps
              );
          else
            o !== i ? (o === null ? (e = a.stateNode, e === null || te || e.parentNode.removeChild(e)) : o.count--, i === null ? ke || Nh(r, t.type, t.stateNode) : Og(r, i, t.memoizedProps)) : i === null && t.stateNode !== null && jf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        fn(e, t, i), hn(t), o & 512 && (te || a === null || Ie(a, a.return)), a !== null && o & 4 && jf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (r = Si, Si = !1, fn(e, t, i), Si = r, hn(t), o & 512 && (te || a === null || Ie(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            vn(e, ""), Qt = !0;
          } catch (R) {
            le(t, t.return, R);
          }
        }
        o & 4 && t.stateNode != null && (e = t.memoizedProps, jf(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), o & 1024 && (Gf = !0);
        break;
      case 6:
        if (fn(e, t, i), hn(t), o & 4) {
          if (t.stateNode === null)
            throw Error(p(162));
          e = t.memoizedProps, i = t.stateNode;
          try {
            i.nodeValue = e, Qt = !0;
          } catch (R) {
            le(t, t.return, R);
          }
        }
        break;
      case 3:
        if (Qt = !1, Iu = null, r = ii, ii = os(e.containerInfo), fn(e, t, i), ii = r, hn(t), o & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Go(e.containerInfo);
          } catch (R) {
            le(t, t.return, R);
          }
        Gf && (Gf = !1, Tp(t)), Qt = !1;
        break;
      case 4:
        o = Si, Si = ke, a = ia(), r = ii, ii = os(
          t.stateNode.containerInfo
        ), fn(e, t, i), hn(t), ii = r, Qt && Fr && (Nu = !0), Qt = a, Si = o;
        break;
      case 12:
        fn(e, t, i), hn(t);
        break;
      case 31:
        fn(e, t, i), hn(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Du(t, e)));
        break;
      case 13:
        fn(e, t, i), hn(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ju = an()), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Du(t, e)));
        break;
      case 22:
        r = t.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var g = ke, y = te, M = Si;
        ke = g || r, Si = M || r, te = y || f, fn(e, t, i), te = y, Si = M, ke = g, hn(t), o & 8192 && (e = t.stateNode, e._visibility = r ? e._visibility & -2 : e._visibility | 1, !r || a === null || f || ke || te || (e = f || te, i = ke, a = te, ke = r || ke, te = e, Da(t, 2), ke = i, te = a), !r && Si || Xf(t, r)), o & 4 && (e = t.updateQueue, e !== null && (i = e.retryQueue, i !== null && (e.retryQueue = null, Du(t, i))));
        break;
      case 19:
        fn(e, t, i), hn(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Du(t, e)));
        break;
      case 30:
        o & 512 && (te || a === null || Ie(a, a.return)), o = ia(), r = Fr, f = (i & 335544064) === i, g = t.memoizedProps, Fr = f && h(
          g.default,
          g.update
        ) !== "none", fn(e, t, i), hn(t), f && a !== null && Qt && (t.flags |= 4), Fr = r, Qt = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && (te || a === null || Ie(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        fn(e, t, i), hn(t);
    }
  }
  function hn(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var i, a = t.return; a !== null; ) {
          if (rp(a)) {
            i = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var o = t.return; o !== null; ) {
          if (Rf(o)) {
            var r = o.stateNode;
            a === null ? a = [r] : a.push(r);
          }
          if (Df(o)) break;
          o = o.return;
        }
        var f = a;
        if (i == null) throw Error(p(160));
        switch (i.tag) {
          case 27:
            var g = i.stateNode, y = Uf(t);
            Au(
              t,
              y,
              g,
              f
            );
            break;
          case 5:
            var M = i.stateNode;
            i.flags & 32 && (vn(M, ""), i.flags &= -33);
            var R = Uf(t);
            Au(
              t,
              R,
              M,
              f
            );
            break;
          case 3:
          case 4:
            var Y = i.stateNode.containerInfo, A = Uf(t);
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
        le(t, t.return, D);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Tp(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Tp(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Yo = !0, e.reset(), Yo = !1), t = t.sibling;
      }
  }
  function Eo(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        wp(e, t), e = e.sibling;
    else mp(e);
  }
  function wp(t, e) {
    var i = t.alternate;
    if (i === null) Hf(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Vf = Ti = !1, cp(), Eo(e, t), !Ti && !Nu) {
            if (t = bi, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                i = t[a];
                var o = t[a + 1];
                fg(i, t[a + 2]), i = i.ownerDocument.documentElement, i !== null && i.animate(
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
            )), Vf = !0;
          }
          bi = null;
          break;
        case 5:
          Eo(e, t);
          break;
        case 4:
          a = Ti, Ti = !1, Eo(e, t), Ti && (Nu = !0), Ti = a;
          break;
        case 22:
          t.memoizedState === null && (i.memoizedState !== null ? Hf(t, !1) : Eo(e, t));
          break;
        case 30:
          a = Ti, o = cp(), Ti = !1, Eo(e, t), Ti && (t.flags |= 4);
          var r = t.memoizedProps, f = t.stateNode;
          e = s(r, f), f = s(i.memoizedProps, f);
          var g = h(r.default, r.update);
          g === "none" ? e = !1 : (r = i.memoizedState, i.memoizedState = null, i = t.child, xn = 0, e = Yf(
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
          ), bi = o) : o !== null && (o.push.apply(o, bi), bi = o), Ti = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Eo(e, t);
      }
  }
  function wi(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        gp(t, e.alternate, e), e = e.sibling;
  }
  function Da(t, e) {
    for (t = t.child; t !== null; ) {
      var i = t, a = e;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          La(4, i, i.return), Da(
            i,
            a
          );
          break;
        case 1:
          Ie(i, i.return);
          var o = i.stateNode;
          typeof o.componentWillUnmount == "function" && lp(
            i,
            i.return,
            o
          ), Da(
            i,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Tg(
            i.stateNode,
            i.type,
            i.memoizedProps
          );
        case 5:
          Ie(i, i.return), i.tag !== 5 && i.tag !== 27 || Jr(i), Da(
            i,
            a
          );
          break;
        case 6:
          Jr(i);
          break;
        case 26:
          Ie(i, i.return), o = i.stateNode, i.memoizedState !== null || o === null || te || o.parentNode.removeChild(o), Da(
            i,
            a
          );
          break;
        case 22:
          i.memoizedState === null && Da(
            i,
            a
          );
          break;
        case 30:
          Ie(i, i.return), Da(
            i,
            a
          );
          break;
        case 7:
          Ie(i, i.return);
        default:
          Da(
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
              le(a, a.return, R);
            }
          if (a = r, o = a.updateQueue, o !== null) {
            var y = a.stateNode;
            try {
              var M = o.shared.hiddenCallbacks;
              if (M !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < M.length; o++)
                  Xd(M[o], y);
            } catch (R) {
              le(a, a.return, R);
            }
          }
          g && f & 64 && ap(r), yi(r, r.return);
          break;
        case 27:
          (i & 2) !== 0 && sp(r);
        case 5:
          r.tag !== 5 && r.tag !== 27 || op(r), ai(
            o,
            r,
            i
          ), g && a === null && f & 4 && Bf(r), yi(r, r.return);
          break;
        case 6:
          op(r);
          break;
        case 26:
          y = r.stateNode, r.memoizedState !== null || y === null || ke || Nh(
            os(y.ownerDocument),
            r.type,
            y
          ), ai(
            o,
            r,
            i
          ), g && a === null && f & 4 && Bf(r), yi(r, r.return);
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
          ), g && f & 4 && bp(o, r);
          break;
        case 13:
          ai(
            o,
            r,
            i
          ), g && f & 4 && xp(o, r);
          break;
        case 22:
          r.memoizedState === null && ai(
            o,
            r,
            i
          ), yi(r, r.return);
          break;
        case 30:
          ai(
            o,
            r,
            i
          ), yi(r, r.return);
          break;
        case 7:
          yi(r, r.return);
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
  function If(t, e) {
    var i = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== i && (t != null && t.refCount++, i != null && jr(i));
  }
  function Kf(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && jr(t));
  }
  function Xn(t, e, i, a) {
    var o = (i & 335544064) === i;
    if (e.subtreeFlags & (o ? 10262 : 10256))
      for (e = e.child; e !== null; )
        zp(
          t,
          e,
          i,
          a
        ), e = e.sibling;
    else o && dp(e);
  }
  function zp(t, e, i, a) {
    var o = (i & 335544064) === i;
    o && e.alternate === null && e.return !== null && e.return.alternate !== null && Cu(e);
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
        ), o && Vf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), r & 2048 && (r = null, e.alternate !== null && (r = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== r && (e.refCount++, r != null && jr(r)));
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
            le(e, e.return, M);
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
        f = e.stateNode, g = e.alternate, e.memoizedState !== null ? (o && g !== null && g.memoizedState === null && Cu(g), f._visibility & 2 ? Xn(
          t,
          e,
          i,
          a
        ) : Wr(
          t,
          e
        )) : (o && g !== null && g.memoizedState !== null && Cu(e), f._visibility & 2 ? Xn(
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
        ))), r & 2048 && If(g, e);
        break;
      case 24:
        Xn(
          t,
          e,
          i,
          a
        ), r & 2048 && Kf(e.alternate, e);
        break;
      case 30:
        o && (r = e.alternate, r !== null && (xi(r.child, !0), xi(e.child, !0))), Xn(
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
          )), o && M & 2048 && If(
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
          ), o && M & 2048 && Kf(f.alternate, f);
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
            Wr(i, a), o & 2048 && If(
              a.alternate,
              a
            );
            break;
          case 24:
            Wr(i, a), o & 2048 && Kf(a.alternate, a);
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
        Ep(
          t,
          e,
          i
        ), t = t.sibling;
  }
  function Ep(t, e, i) {
    switch (t.tag) {
      case 26:
        Nl(
          t,
          e,
          i
        ), t.flags & Cl && (t.memoizedState !== null ? s1(
          i,
          ii,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Dg(i, t)));
        break;
      case 5:
        Nl(
          t,
          e,
          i
        ), t.flags & Cl && (t = t.stateNode, (e & 335544128) === e && Dg(i, t));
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
  function Ap(t) {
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
          Pe = a, Mp(
            a,
            t
          );
        }
      Ap(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Op(t), t = t.sibling;
  }
  function Op(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        $r(t), t.flags & 2048 && La(9, t, t.return);
        break;
      case 3:
        $r(t);
        break;
      case 12:
        $r(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ru(t)) : $r(t);
        break;
      default:
        $r(t);
    }
  }
  function Ru(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var i = 0; i < e.length; i++) {
          var a = e[i];
          Pe = a, Mp(
            a,
            t
          );
        }
      Ap(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          La(8, e, e.return), Ru(e);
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
  function Mp(t, e) {
    for (; Pe !== null; ) {
      var i = Pe;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          La(8, i, e);
          break;
        case 23:
        case 22:
          if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
            var a = i.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          jr(i.memoizedState.cache);
      }
      if (a = i.child, a !== null) a.return = i, Pe = a;
      else
        t: for (i = t; Pe !== null; ) {
          a = Pe;
          var o = a.sibling, r = a.return;
          if (_p(a), a === i) {
            Pe = null;
            break t;
          }
          if (o !== null) {
            o.return = r, Pe = o;
            break t;
          }
          Pe = r;
        }
    }
  }
  var i_ = {
    getCacheForType: function(t) {
      var e = Ve(Oe), i = e.data.get(t);
      return i === void 0 && (i = t(), e.data.set(t, i)), i;
    },
    cacheSignal: function() {
      return Ve(Oe).controller.signal;
    }
  }, a_ = typeof WeakMap == "function" ? WeakMap : Map, Wt = 0, fe = null, Gt = null, It = 0, ae = 0, On = null, Ra = !1, Oo = !1, Jf = !1, Qi = 0, we = 0, Ba = 0, Ll = 0, Bu = 0, Mn = 0, Mo = 0, ts = null, Tn = null, Ff = !1, ju = 0, Cp = 0, Uu = 1 / 0, Zu = null, ja = null, ye = 0, li = null, Dl = null, zi = 0, Wf = 0, $f = null, Np = null, Co = null, No = null, Lo = null, es = 0, Hu = null;
  function Cn() {
    return (Wt & 2) !== 0 && It !== 0 ? It & -It : ft.T !== null ? uh() : Os();
  }
  function Lp() {
    if (Mn === 0)
      if ((It & 536870912) === 0 || kt) {
        var t = el;
        el <<= 1, (el & 3932160) === 0 && (el = 262144), Mn = t;
      } else Mn = 536870912;
    return t = Xe.current, t !== null && (t.flags |= 32), Mn;
  }
  function Do(t, e) {
    if (e != null) {
      var i = t.stateNode, a = i.ref;
      a === null && (a = i.ref = hg(
        s(t.memoizedProps, i)
      )), No === null && (No = []), No.push(e.bind(null, a));
    }
  }
  function wn(t, e, i) {
    (t === fe && (ae === 2 || ae === 9) || t.cancelPendingCommit !== null) && (Ro(t, 0), Ua(
      t,
      It,
      Mn,
      !1
    )), al(t, i), ((Wt & 2) === 0 || t !== fe) && (t === fe && ((Wt & 2) === 0 && (Ll |= i), we === 4 && Ua(
      t,
      It,
      Mn,
      !1
    )), Ei(t));
  }
  function Dp(t, e, i) {
    if ((Wt & 6) !== 0) throw Error(p(327));
    var a = !i && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ni(t, e), o = a ? r_(t, e) : eh(t, e, !0), r = a;
    do {
      if (o === 0) {
        Oo && !a && Ua(t, e, 0, !1);
        break;
      } else {
        if (i = t.current.alternate, r && !l_(i)) {
          o = eh(t, e, !1), r = !1;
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
              if (y && (Ro(g, f).flags |= 256), f = eh(
                g,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Jf && !y) {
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
          Ro(t, 0), Ua(t, e, 0, !0);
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
              Ua(
                a,
                e,
                Mn,
                !Ra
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
          if ((e & 62914560) === e && (o = ju + 300 - an(), 10 < o)) {
            if (Ua(
              a,
              e,
              Mn,
              !Ra
            ), il(a, 0, !0) !== 0) break t;
            zi = e, a.timeoutHandle = bh(
              Rp.bind(
                null,
                a,
                i,
                Tn,
                Zu,
                Ff,
                e,
                Mn,
                Ll,
                Mo,
                Ra,
                r,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break t;
          }
          Rp(
            a,
            i,
            Tn,
            Zu,
            Ff,
            e,
            Mn,
            Ll,
            Mo,
            Ra,
            r,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ei(t);
  }
  function Rp(t, e, i, a, o, r, f, g, y, M, R, Y, A, D) {
    t.timeoutHandle = -1;
    var it = e.subtreeFlags, ht = (r & 335544064) === r;
    if (Y = null, (ht || it & 8192 || (it & 16785408) === 16785408) && (Y = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: zn
    }, An = null, Ep(
      e,
      r,
      Y
    ), ht && (it = Y, ht = t.containerInfo, ht = (ht.nodeType === 9 ? ht : ht.ownerDocument).__reactViewTransition, ht != null && (it.count++, it.waitingForViewTransition = !0, it = us.bind(it), ht.finished.then(it, it))), it = (r & 62914560) === r ? ju - an() : (r & 4194048) === r ? Cp - an() : 0, it = u1(
      Y,
      it
    ), it !== null)) {
      zi = r, t.cancelPendingCommit = it(
        qp.bind(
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
      ), Ua(t, r, f, !M);
      return;
    }
    qp(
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
  function l_(t) {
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
  function Ua(t, e, i, a) {
    e = ir(t, e), e &= ~Bu, e &= ~Ll, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var o = e; 0 < o; ) {
      var r = 31 - ln(o), f = 1 << r;
      a[r] = -1, o &= ~f;
    }
    i !== 0 && Es(t, i, e);
  }
  function ku() {
    return (Wt & 6) === 0 ? (ns(0), !1) : !0;
  }
  function th() {
    if (Gt !== null) {
      if (ae === 0)
        var t = Gt.return;
      else
        t = Gt, Pi = bl = null, sf(t), bo = null, Hr = 0, t = Gt;
      for (; t !== null; )
        ip(t.alternate, t), t = t.return;
      Gt = null;
    }
  }
  function Ro(t, e) {
    var i = t.timeoutHandle;
    return i !== -1 && (t.timeoutHandle = -1, M_(i)), i = t.cancelPendingCommit, i !== null && (t.cancelPendingCommit = null, i()), zi = 0, th(), fe = t, Gt = i = ei(t.current, null), It = e, ae = 0, On = null, Ra = !1, Oo = Ni(t, e), Jf = !1, Mo = Mn = Bu = Ll = Ba = we = 0, Tn = ts = null, Ff = !1, Qi = ir(t, e), I(), i;
  }
  function Bp(t, e) {
    Lt = null, ft.H = yu, e === yo || e === lu ? (e = qd(), ae = 3) : e === Ic ? (e = qd(), ae = 4) : ae = e === Tf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, On = e, Gt === null && (we = 1, bu(
      t,
      bn(e, t.current)
    ));
  }
  function jp() {
    var t = Xe.current;
    return t === null ? !0 : (It & 4194048) === It ? en === null : (It & 62914560) === It || (It & 536870912) !== 0 ? t === en : !1;
  }
  function Up() {
    var t = ft.H;
    return ft.H = yu, t === null ? yu : t;
  }
  function Zp() {
    var t = ft.A;
    return ft.A = i_, t;
  }
  function Pu() {
    we = 4, Ra || (It & 4194048) !== It && Xe.current !== null || (Oo = !0), (Ba & 134217727) === 0 && (Ll & 134217727) === 0 || fe === null || Ua(
      fe,
      It,
      Mn,
      !1
    );
  }
  function eh(t, e, i) {
    var a = Wt;
    Wt |= 2;
    var o = Up(), r = Zp();
    (fe !== t || It !== e) && (Zu = null, Ro(t, e)), e = !1;
    var f = we;
    t: do
      try {
        if (ae !== 0 && Gt !== null) {
          var g = Gt, y = On;
          switch (ae) {
            case 8:
              th(), f = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Xe.current === null && (e = !0);
              var M = ae;
              if (ae = 0, On = null, Bo(t, g, y, M), i && Oo) {
                f = 0;
                break t;
              }
              break;
            default:
              M = ae, ae = 0, On = null, Bo(t, g, y, M);
          }
        }
        o_(), f = we;
        break;
      } catch (R) {
        Bp(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Pi = bl = null, Wt = a, ft.H = o, ft.A = r, Gt === null && (fe = null, It = 0, I()), f;
  }
  function o_() {
    for (; Gt !== null; ) Hp(Gt);
  }
  function r_(t, e) {
    var i = Wt;
    Wt |= 2;
    var a = Up(), o = Zp();
    fe !== t || It !== e ? (Zu = null, Uu = an() + 500, Ro(t, e)) : Oo = Ni(
      t,
      e
    );
    t: do
      try {
        if (ae !== 0 && Gt !== null) {
          e = Gt;
          var r = On;
          e: switch (ae) {
            case 1:
              ae = 0, On = null, Bo(t, e, r, 1);
              break;
            case 2:
            case 9:
              if (kd(r)) {
                ae = 0, On = null, kp(e);
                break;
              }
              e = function() {
                ae !== 2 && ae !== 9 || fe !== t || (ae = 7), Ei(t);
              }, r.then(e, e);
              break t;
            case 3:
              ae = 7;
              break t;
            case 4:
              ae = 5;
              break t;
            case 7:
              kd(r) ? (ae = 0, On = null, kp(e)) : (ae = 0, On = null, Bo(t, e, r, 7));
              break;
            case 5:
              var f = null;
              switch (Gt.tag) {
                case 26:
                  f = Gt.memoizedState;
                case 5:
                case 27:
                  var g = Gt;
                  if (f ? Ng(f) : g.stateNode.complete) {
                    ae = 0, On = null;
                    var y = g.sibling;
                    if (y !== null) Gt = y;
                    else {
                      var M = g.return;
                      M !== null ? (Gt = M, qu(M)) : Gt = null;
                    }
                    break e;
                  }
              }
              ae = 0, On = null, Bo(t, e, r, 5);
              break;
            case 6:
              ae = 0, On = null, Bo(t, e, r, 6);
              break;
            case 8:
              th(), we = 6;
              break t;
            default:
              throw Error(p(462));
          }
        }
        s_();
        break;
      } catch (R) {
        Bp(t, R);
      }
    while (!0);
    return Pi = bl = null, ft.H = a, ft.A = o, Wt = i, Gt !== null ? 0 : (fe = null, It = 0, I(), we);
  }
  function s_() {
    for (; Gt !== null && !$a(); )
      Hp(Gt);
  }
  function Hp(t) {
    var e = ep(t.alternate, t, Qi);
    t.memoizedProps = t.pendingProps, e === null ? qu(t) : Gt = e;
  }
  function kp(t) {
    var e = t, i = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Im(
          i,
          e,
          e.pendingProps,
          e.type,
          void 0,
          It
        );
        break;
      case 11:
        e = Im(
          i,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          It
        );
        break;
      case 5:
        sf(e);
        var a = e;
        a === He && (kt ? (tu(a), a.tag === 5 && a.stateNode != null && (de = a.stateNode)) : (tu(a), kt = !0));
      default:
        ip(i, e), e = Gt = Fs(e, Qi), e = ep(i, e, Qi);
    }
    t.memoizedProps = t.pendingProps, e === null ? qu(t) : Gt = e;
  }
  function Bo(t, e, i, a) {
    Pi = bl = null, sf(e), bo = null, Hr = 0;
    var o = e.return;
    try {
      if (K0(
        t,
        o,
        e,
        i,
        It
      )) {
        we = 1, bu(
          t,
          bn(i, t.current)
        ), Gt = null;
        return;
      }
    } catch (r) {
      if (o !== null) throw Gt = o, r;
      we = 1, bu(
        t,
        bn(i, t.current)
      ), Gt = null;
      return;
    }
    e.flags & 32768 ? (kt || a === 1 ? t = !0 : Oo || (It & 536870912) !== 0 ? t = !1 : (Ra = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Xe.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Pp(e, t)) : qu(e);
  }
  function qu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Pp(
          e,
          Ra
        );
        return;
      }
      t = e.return;
      var i = $0(
        e.alternate,
        e,
        Qi
      );
      if (i !== null) {
        Gt = i;
        return;
      }
      if (e = e.sibling, e !== null) {
        Gt = e;
        return;
      }
      Gt = e = t;
    } while (e !== null);
    we === 0 && (we = 5);
  }
  function Pp(t, e) {
    do {
      var i = t_(t.alternate, t);
      if (i !== null) {
        i.flags &= 32767, Gt = i;
        return;
      }
      if (i = t.return, i !== null && (i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null), !e && (t = t.sibling, t !== null)) {
        Gt = t;
        return;
      }
      Gt = t = i;
    } while (t !== null);
    we = 6, Gt = null;
  }
  function qp(t, e, i, a, o, r, f, g, y, M, R, Y) {
    t.cancelPendingCommit = null;
    do
      Yu();
    while (ye !== 0);
    if ((Wt & 6) !== 0) throw Error(p(327));
    if (e !== null) {
      if (e === t.current) throw Error(p(177));
      t === fe && (Gt = fe = null, It = 0), Dl = e, li = t, zi = i, $f = o, Np = a, u_(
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
  function u_(t, e, i, a, o, r, f) {
    var g = e.lanes | e.childLanes;
    if (Wf = g, g |= j, zc(
      t,
      i,
      g,
      a,
      o,
      r
    ), No = null, (i & 335544064) === i ? (Lo = U0(t), a = 10262) : (Lo = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, p_(Gl, function() {
      return lh(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Ou = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = ft.T, ft.T = null, o = yt.p, yt.p = 2, r = Wt, Wt |= 4;
      try {
        e_(t, e, i);
      } finally {
        Wt = r, yt.p = o, ft.T = a;
      }
    }
    ye = 1, Ou ? Co = B_(
      f,
      t.containerInfo,
      Lo,
      nh,
      ih,
      f_,
      ah,
      lh,
      c_
    ) : (nh(), ih(), ah());
  }
  function c_(t) {
    if (ye !== 0) {
      var e = li.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function f_() {
    ye === 3 && (ye = 0, wp(Dl, li), ye = 4);
  }
  function nh() {
    if (ye === 1) {
      ye = 0;
      var t = li, e = Dl, i = zi, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = ft.T, ft.T = null;
        var o = yt.p;
        yt.p = 2;
        var r = Wt;
        Wt |= 4;
        try {
          Fr = Nu = !1, Sp(e, t, i), i = vh;
          var f = Er(t.containerInfo), g = i.focusedElem, y = i.selectionRange;
          if (f !== g && g && g.ownerDocument && ji(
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
                  var D = A.getSelection(), it = g.textContent.length, ht = Math.min(y.start, it), Dt = y.end === void 0 ? ht : Math.min(y.end, it);
                  !D.extend && ht > Dt && (f = Dt, Dt = ht, ht = f);
                  var O = Qs(
                    g,
                    ht
                  ), z = Qs(
                    g,
                    Dt
                  );
                  if (O && z && (D.rangeCount !== 1 || D.anchorNode !== O.node || D.anchorOffset !== O.offset || D.focusNode !== z.node || D.focusOffset !== z.offset)) {
                    var N = Y.createRange();
                    N.setStart(O.node, O.offset), D.removeAllRanges(), ht > Dt ? (D.addRange(N), D.extend(z.node, z.offset)) : (N.setEnd(z.node, z.offset), D.addRange(N));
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
          Yo = !!gh, vh = gh = null;
        } finally {
          Wt = r, yt.p = o, ft.T = a;
        }
      }
      t.current = e, ye = 2;
    }
  }
  function ih() {
    if (ye === 2) {
      ye = 0;
      var t = li, e = Dl, i = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || i) {
        i = ft.T, ft.T = null;
        var a = yt.p;
        yt.p = 2;
        var o = Wt;
        Wt |= 4;
        try {
          gp(t, e.alternate, e);
        } finally {
          Wt = o, yt.p = a, ft.T = i;
        }
      }
      ye = 3;
    }
  }
  function ah() {
    if (ye === 4 || ye === 3) {
      ye = 0;
      var t = Co;
      Co = null, yc();
      var e = li, i = Dl, a = zi, o = Np, r = (a & 335544064) === a ? 10262 : 10256;
      if ((i.subtreeFlags & r) !== 0 || (i.flags & r) !== 0 ? ye = 5 : (ye = 0, Dl = li = null, Yp(e, e.pendingLanes)), r = e.pendingLanes, r === 0 && (ja = null), rr(a), i = i.stateNode, qe && typeof qe.onCommitFiberRoot == "function")
        try {
          qe.onCommitFiberRoot(
            tl,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        i = ft.T, r = yt.p, yt.p = 2, ft.T = null;
        try {
          for (var f = e.onRecoverableError, g = 0; g < o.length; g++) {
            var y = o[g];
            f(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          ft.T = i, yt.p = r;
        }
      }
      if (o = No, f = Lo, Lo = null, o !== null && (No = null, f === null && (f = []), t !== null))
        for (y = 0; y < o.length; y++)
          i = (0, o[y])(
            f
          ), i !== void 0 && t.finished.finally(i);
      (zi & 3) !== 0 && Yu(), Ei(e), r = e.pendingLanes, (a & 261930) !== 0 && (r & 42) !== 0 ? e === Hu ? es++ : (es = 0, Hu = e) : (es = 0, Hu = null), ns(0);
    }
  }
  function Yp(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, jr(e)));
  }
  function Yu() {
    return Co !== null && (Co.skipTransition(), Co = null), nh(), ih(), ah(), lh();
  }
  function lh() {
    if (ye !== 5) return !1;
    var t = li, e = Wf;
    Wf = 0;
    var i = rr(zi), a = ft.T, o = yt.p;
    try {
      yt.p = 32 > i ? 32 : i, ft.T = null, i = $f, $f = null;
      var r = li, f = zi;
      if (ye = 0, Dl = li = null, zi = 0, (Wt & 6) !== 0) throw Error(p(331));
      var g = Wt;
      if (Wt |= 4, Op(r.current), zp(
        r,
        r.current,
        f,
        i
      ), Wt = g, ns(0, !1), qe && typeof qe.onPostCommitFiberRoot == "function")
        try {
          qe.onPostCommitFiberRoot(tl, r);
        } catch {
        }
      return !0;
    } finally {
      yt.p = o, ft.T = a, Yp(t, e);
    }
  }
  function Gp(t, e, i) {
    e = bn(i, e), e = Sf(t.stateNode, e, 2), t = Oa(t, e, 2), t !== null && (al(t, 2), Ei(t));
  }
  function le(t, e, i) {
    if (t.tag === 3)
      Gp(t, t, i);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Gp(
            e,
            t,
            i
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ja === null || !ja.has(a))) {
            t = bn(i, t), i = km(2), a = Oa(e, i, 2), a !== null && (Pm(
              i,
              a,
              e,
              t
            ), al(a, 2), Ei(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function oh(t, e, i) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new a_();
      var o = /* @__PURE__ */ new Set();
      a.set(e, o);
    } else
      o = a.get(e), o === void 0 && (o = /* @__PURE__ */ new Set(), a.set(e, o));
    o.has(i) || (Jf = !0, o.add(i), t = h_.bind(null, t, e, i), e.then(t, t));
  }
  function h_(t, e, i) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & i, t.warmLanes &= ~i, fe === t && (It & i) === i && ((we === 4 || we === 3 && (It & 62914560) === It && 300 > an() - ju) && (Wt & 2) === 0 ? Ro(t, 0) : Bu |= i, Mo === It && (Mo = 0)), Ei(t);
  }
  function Vp(t, e) {
    e === 0 && (e = ar()), t = Ot(t, e), t !== null && (al(t, e), Ei(t));
  }
  function d_(t) {
    var e = t.memoizedState, i = 0;
    e !== null && (i = e.retryLane), Vp(t, i);
  }
  function m_(t, e) {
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
    a !== null && a.delete(e), Vp(t, i);
  }
  function p_(t, e) {
    return Yl(t, e);
  }
  var jo = null, Uo = null, rh = !1, Gu = !1, sh = !1, Za = 0;
  function Ei(t) {
    t !== Uo && t.next === null && (Uo === null ? jo = Uo = t : Uo = Uo.next = t), Gu = !0, rh || (rh = !0, v_());
  }
  function ns(t, e) {
    if (!sh && Gu) {
      sh = !0;
      do
        for (var i = !1, a = jo; a !== null; ) {
          if (t !== 0) {
            var o = a.pendingLanes;
            if (o === 0) var r = 0;
            else {
              var f = a.suspendedLanes, g = a.pingedLanes;
              r = (1 << 31 - ln(42 | t) + 1) - 1, r &= o & ~(f & ~g), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (i = !0, Kp(a, r));
          } else
            r = It, r = il(
              a,
              a === fe ? r : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (r & 3) === 0 || Ni(a, r) || (i = !0, Kp(a, r));
          a = a.next;
        }
      while (i);
      sh = !1;
    }
  }
  function g_() {
    Xp();
  }
  function Xp() {
    Gu = rh = !1;
    var t = 0;
    Za !== 0 && O_() && (t = Za);
    for (var e = an(), i = null, a = jo; a !== null; ) {
      var o = a.next, r = Qp(a, e);
      r === 0 ? (a.next = null, i === null ? jo = o : i.next = o, o === null && (Uo = i)) : (i = a, (t !== 0 || (r & 3) !== 0) && (Gu = !0)), a = o;
    }
    ye !== 0 && ye !== 5 || ns(t), Za !== 0 && (Za = 0);
  }
  function Qp(t, e) {
    for (var i = t.suspendedLanes, a = t.pingedLanes, o = t.expirationTimes, r = t.pendingLanes & -62914561; 0 < r; ) {
      var f = 31 - ln(r), g = 1 << f, y = o[f];
      y === -1 ? ((g & i) === 0 || (g & a) !== 0) && (o[f] = ta(g, e)) : y <= e && (t.expiredLanes |= g), r &= ~g;
    }
    if (e = fe, i = It, i = il(
      t,
      t === e ? i : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, i === 0 || t === e && (ae === 2 || ae === 9) || t.cancelPendingCommit !== null)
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
          i = zs;
          break;
        default:
          i = Gl;
      }
      return a = Ip.bind(null, t), i = Yl(i, a), t.callbackPriority = e, t.callbackNode = i, e;
    }
    return a !== null && a !== null && tr(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Ip(t, e) {
    if (ye !== 0 && ye !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var i = t.callbackNode;
    if (Yu() && t.callbackNode !== i)
      return null;
    var a = It;
    return a = il(
      t,
      t === fe ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Dp(t, a, e), Qp(t, an()), t.callbackNode != null && t.callbackNode === i ? Ip.bind(null, t) : null);
  }
  function Kp(t, e) {
    if (Yu()) return null;
    Dp(t, e, !0);
  }
  function v_() {
    C_(function() {
      (Wt & 6) !== 0 ? Yl(
        er,
        g_
      ) : Xp();
    });
  }
  function uh() {
    if (Za === 0) {
      var t = Tl;
      t === 0 && (t = pt, pt <<= 1, (pt & 261888) === 0 && (pt = 256)), Za = t;
    }
    return Za;
  }
  function Jp(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Wl(t);
  }
  function __(t, e, i, a, o) {
    if (e === "submit" && i && i.stateNode === o) {
      var r = Jp(
        (o[je] || null).action
      ), f = a.submitter;
      f && (e = (e = f[je] || null) ? Jp(e.formAction) : f.getAttribute("formAction"), e !== null && (r = e, f = null));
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
                if (Za !== 0) {
                  var y = new FormData(o, f);
                  vf(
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
                typeof r == "function" && (g.preventDefault(), y = new FormData(o, f), vf(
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
  for (var ch = 0; ch < Dr.length; ch++) {
    var fh = Dr[ch], y_ = fh.toLowerCase(), b_ = fh[0].toUpperCase() + fh.slice(1);
    n(
      y_,
      "on" + b_
    );
  }
  n(Or, "onAnimationEnd"), n(Mr, "onAnimationIteration"), n(Cr, "onAnimationStart"), n("dblclick", "onDoubleClick"), n("focusin", "onFocus"), n("focusout", "onBlur"), n(Ks, "onTransitionRun"), n(Js, "onTransitionStart"), n(Hc, "onTransitionCancel"), n(Nr, "onTransitionEnd"), mn("onMouseEnter", ["mouseout", "mouseover"]), mn("onMouseLeave", ["mouseout", "mouseover"]), mn("onPointerEnter", ["pointerout", "pointerover"]), mn("onPointerLeave", ["pointerout", "pointerover"]), Un(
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
  ), x_ = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(is)
  );
  function Fp(t, e) {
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
  function Vt(t, e) {
    var i = e[sr];
    i === void 0 && (i = e[sr] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    i.has(a) || (Wp(e, t, 2, !1), i.add(a));
  }
  function hh(t, e, i) {
    var a = 0;
    e && (a |= 4), Wp(
      i,
      t,
      a,
      e
    );
  }
  var Vu = "_reactListening" + Math.random().toString(36).slice(2);
  function dh(t) {
    if (!t[Vu]) {
      t[Vu] = !0, on.forEach(function(i) {
        i !== "selectionchange" && (x_.has(i) || hh(i, !1, t), hh(i, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Vu] || (e[Vu] = !0, hh("selectionchange", !1, e));
    }
  }
  function Wp(t, e, i, a) {
    switch (Pg(e)) {
      case 2:
        var o = d1;
        break;
      case 8:
        o = m1;
        break;
      default:
        o = Dh;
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
  function mh(t, e, i, a, o) {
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
    ra(function() {
      var M = r, R = cr(i), Y = [];
      t: {
        var A = Lr.get(t);
        if (A !== void 0) {
          var D = fl, it = t;
          switch (t) {
            case "keypress":
              if (eo(i) === 0) break t;
            case "keydown":
            case "keyup":
              D = Hs;
              break;
            case "focusin":
              it = "focus", D = ao;
              break;
            case "focusout":
              it = "blur", D = ao;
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
              D = js;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              D = Ac;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              D = Dc;
              break;
            case Or:
            case Mr:
            case Cr:
              D = Ri;
              break;
            case Nr:
              D = Rc;
              break;
            case "scroll":
            case "scrollend":
              D = hr;
              break;
            case "wheel":
              D = ks;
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
              D = Lc;
              break;
            case "toggle":
            case "beforetoggle":
              D = Bc;
          }
          var ht = (e & 4) !== 0, Dt = !ht && (t === "scroll" || t === "scrollend"), O = ht ? A !== null ? A + "Capture" : null : A;
          ht = [];
          for (var z = M, N; z !== null; ) {
            var q = z;
            if (N = q.stateNode, q = q.tag, q !== 5 && q !== 26 && q !== 27 || N === null || O === null || (q = sa(z, O), q != null && ht.push(
              as(z, q, N)
            )), Dt) break;
            z = z.return;
          }
          0 < ht.length && (A = new D(
            A,
            it,
            null,
            i,
            R
          ), Y.push({ event: A, listeners: ht }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (D = t === "mouseover" || t === "pointerover", A = t === "mouseout" || t === "pointerout", D && i !== sl && (it = i.relatedTarget || i.fromElement) && (dn(it) || it[jn]))
            break t;
          (A || D) && (it = R.window === R ? R : (D = R.ownerDocument) ? D.defaultView || D.parentWindow : window, A ? (D = i.relatedTarget || i.toElement, A = M, D = D ? dn(D) : null, D !== null && (Dt = x(D), ht = D.tag, D !== Dt || ht !== 5 && ht !== 27 && ht !== 6) && (D = null)) : (A = null, D = M), A !== D && (ht = js, q = "onMouseLeave", O = "onMouseEnter", z = "mouse", (t === "pointerout" || t === "pointerover") && (ht = yn, q = "onPointerLeave", O = "onPointerEnter", z = "pointer"), Dt = A == null ? it : At(A), N = D == null ? it : At(D), it = new ht(
            q,
            z + "leave",
            A,
            i,
            R
          ), it.target = Dt, it.relatedTarget = N, q = null, dn(R) === M && (ht = new ht(
            O,
            z + "enter",
            D,
            i,
            R
          ), ht.target = N, ht.relatedTarget = Dt, q = ht), Dt = q, ht = A && D ? X(
            A,
            D,
            S_
          ) : null, A !== null && $p(
            Y,
            it,
            A,
            ht,
            !1
          ), D !== null && Dt !== null && $p(
            Y,
            Dt,
            D,
            ht,
            !0
          )));
        }
        t: {
          if (A = M ? At(M) : window, D = A.nodeName && A.nodeName.toLowerCase(), D === "select" || D === "input" && A.type === "file")
            var ct = xr;
          else if (pl(A))
            if (Vs)
              ct = Uc;
            else {
              ct = kn;
              var Kt = jc;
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
          Kt && Kt(t, A, M);
        }
        switch (Kt = M ? At(M) : window, t) {
          case "focusin":
            (pl(Kt) || Kt.contentEditable === "true") && ($e = Kt, mo = M, _a = null);
            break;
          case "focusout":
            _a = mo = $e = null;
            break;
          case "mousedown":
            Ui = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ui = !1, Is(Y, i, R);
            break;
          case "selectionchange":
            if (Zc) break;
          case "keydown":
          case "keyup":
            Is(Y, i, R);
        }
        var vt;
        if (da)
          t: {
            switch (t) {
              case "compositionstart":
                var Tt = "onCompositionStart";
                break t;
              case "compositionend":
                Tt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Tt = "onCompositionUpdate";
                break t;
            }
            Tt = void 0;
          }
        else
          We ? Bi(t, i) && (Tt = "onCompositionEnd") : t === "keydown" && i.keyCode === 229 && (Tt = "onCompositionStart");
        Tt && (Ps && i.locale !== "ko" && (We || Tt !== "onCompositionStart" ? Tt === "onCompositionEnd" && We && (vt = to()) : ($n = R, fr = "value" in $n ? $n.value : $n.textContent, We = !0)), Kt = Xu(M, Tt), 0 < Kt.length && (Tt = new pr(
          Tt,
          t,
          null,
          i,
          R
        ), Y.push({ event: Tt, listeners: Kt }), vt ? Tt.data = vt : (vt = Ys(i), vt !== null && (Tt.data = vt)))), (vt = yr ? ro(t, i) : Gs(t, i)) && (Tt = Xu(M, "onBeforeInput"), 0 < Tt.length && (Kt = new pr(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          R
        ), Y.push({
          event: Kt,
          listeners: Tt
        }), Kt.data = vt)), __(
          Y,
          t,
          M,
          i,
          R
        );
      }
      Fp(Y, e);
    });
  }
  function as(t, e, i) {
    return {
      instance: t,
      listener: e,
      currentTarget: i
    };
  }
  function Xu(t, e) {
    for (var i = e + "Capture", a = []; t !== null; ) {
      var o = t, r = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || r === null || (o = sa(t, i), o != null && a.unshift(
        as(t, o, r)
      ), o = sa(t, e), o != null && a.push(
        as(t, o, r)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function S_(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function $p(t, e, i, a, o) {
    for (var r = e._reactName, f = []; i !== null && i !== a; ) {
      var g = i, y = g.alternate, M = g.stateNode;
      if (g = g.tag, y !== null && y === a) break;
      g !== 5 && g !== 26 && g !== 27 || M === null || (y = M, o ? (M = sa(i, r), M != null && f.unshift(
        as(i, M, y)
      )) : o || (M = sa(i, r), M != null && f.push(
        as(i, M, y)
      ))), i = i.return;
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var T_ = /\r\n?/g, w_ = /\u0000|\uFFFD/g;
  function tg(t) {
    return (typeof t == "string" ? t : "" + t).replace(T_, `
`).replace(w_, "");
  }
  function eg(t, e) {
    return e = tg(e), tg(t) === e;
  }
  function oe(t, e, i, a, o, r) {
    switch (i) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || vn(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && vn(t, "" + a);
        else return;
        break;
      case "className":
        la(t, "class", a);
        break;
      case "tabIndex":
        la(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        la(t, i, a);
        break;
      case "style":
        Ae(t, a, r);
        return;
      case "data":
        if (e !== "object") {
          la(t, "data", a);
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
          typeof r == "function" && (i === "formAction" ? (e !== "input" && oe(t, e, "name", o.name, o, null), oe(
            t,
            e,
            "formEncType",
            o.formEncType,
            o,
            null
          ), oe(
            t,
            e,
            "formMethod",
            o.formMethod,
            o,
            null
          ), oe(
            t,
            e,
            "formTarget",
            o.formTarget,
            o,
            null
          )) : (oe(t, e, "encType", o.encType, o, null), oe(t, e, "method", o.method, o, null), oe(t, e, "target", o.target, o, null)));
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
        a != null && Vt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Vt("scrollend", t);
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
        Vt("beforetoggle", t), Vt("toggle", t), aa(t, "popover", a);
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
        aa(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = Ls.get(i) || i, aa(t, i, a);
        else return;
    }
    Qt = !0;
  }
  function ph(t, e, i, a, o, r) {
    switch (i) {
      case "style":
        Ae(t, a, r);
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
        a != null && Vt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Vt("scrollend", t);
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
        if (!Ns.hasOwnProperty(i))
          t: {
            if (i[0] === "o" && i[1] === "n" && (o = i.endsWith("Capture"), r = i.slice(2, o ? i.length - 7 : void 0), e = t[je] || null, e = e != null ? e[i] : null, typeof e == "function" && t.removeEventListener(r, e, o), typeof a == "function")) {
              typeof e != "function" && e !== null && (i in t ? t[i] = null : t.hasAttribute(i) && t.removeAttribute(i)), t.addEventListener(r, a, o);
              break t;
            }
            Qt = !0, i in t ? t[i] = a : a === !0 ? t.setAttribute(i, "") : aa(t, i, a);
          }
        return;
    }
    Qt = !0;
  }
  function Ke(t, e, i) {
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
        Vt("error", t), Vt("load", t);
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
                  oe(t, e, r, f, i, null);
              }
          }
        o && oe(t, e, "srcSet", i.srcSet, i, null), a && oe(t, e, "src", i.src, i, null);
        return;
      case "input":
        Vt("invalid", t);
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
                  oe(t, e, a, R, i, null);
              }
          }
        ie(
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
        Vt("invalid", t), a = f = r = null;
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
                oe(t, e, o, g, i, null);
            }
        e = r, i = f, t.multiple = !!a, e != null ? di(t, !!a, e, !1) : i != null && di(t, !!a, i, !0);
        return;
      case "textarea":
        Vt("invalid", t), r = o = a = null;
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
                oe(t, e, f, g, i, null);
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
                oe(t, e, y, a, i, null);
            }
        return;
      case "dialog":
        Vt("beforetoggle", t), Vt("toggle", t), Vt("cancel", t), Vt("close", t);
        break;
      case "iframe":
      case "object":
        Vt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < is.length; a++)
          Vt(is[a], t);
        break;
      case "image":
        Vt("error", t), Vt("load", t);
        break;
      case "details":
        Vt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Vt("error", t), Vt("load", t);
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
                oe(t, e, M, a, i, null);
            }
        return;
      default:
        if (Fn(e)) {
          for (R in i)
            i.hasOwnProperty(R) && (a = i[R], a !== void 0 && ph(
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
      i.hasOwnProperty(g) && (a = i[g], a != null && oe(t, e, g, a, i, null));
  }
  var z_ = {};
  function E_(t, e, i, a) {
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
                a.hasOwnProperty(D) || oe(t, e, D, null, a, Y);
            }
        }
        for (var A in a) {
          var D = a[A];
          if (Y = i[A], a.hasOwnProperty(A) && (D != null || Y != null))
            switch (A) {
              case "type":
                D !== Y && (Qt = !0), r = D;
                break;
              case "name":
                D !== Y && (Qt = !0), o = D;
                break;
              case "checked":
                D !== Y && (Qt = !0), M = D;
                break;
              case "defaultChecked":
                D !== Y && (Qt = !0), R = D;
                break;
              case "value":
                D !== Y && (Qt = !0), f = D;
                break;
              case "defaultValue":
                D !== Y && (Qt = !0), g = D;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (D != null)
                  throw Error(p(137, e));
                break;
              default:
                D !== Y && oe(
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
                a.hasOwnProperty(r) || oe(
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
                r !== y && (Qt = !0), A = r;
                break;
              case "defaultValue":
                r !== y && (Qt = !0), g = r;
                break;
              case "multiple":
                r !== y && (Qt = !0), f = r;
              default:
                r !== y && oe(
                  t,
                  e,
                  o,
                  r,
                  a,
                  y
                );
            }
        e = g, i = f, a = D, A != null ? di(t, !!i, A, !1) : !!a != !!i && (e != null ? di(t, !!i, e, !0) : di(t, !!i, i ? [] : "", !1));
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
                oe(t, e, g, null, a, o);
            }
        for (f in a)
          if (o = a[f], r = i[f], a.hasOwnProperty(f) && (o != null || r != null))
            switch (f) {
              case "value":
                o !== r && (Qt = !0), A = o;
                break;
              case "defaultValue":
                o !== r && (Qt = !0), D = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(p(91));
                break;
              default:
                o !== r && oe(t, e, f, o, a, r);
            }
        Jl(t, A, D);
        return;
      case "option":
        for (var it in i)
          if (A = i[it], i.hasOwnProperty(it) && A != null && !a.hasOwnProperty(it))
            switch (it) {
              case "selected":
                t.selected = !1;
                break;
              default:
                oe(
                  t,
                  e,
                  it,
                  null,
                  a,
                  A
                );
            }
        for (y in a)
          if (A = a[y], D = i[y], a.hasOwnProperty(y) && A !== D && (A != null || D != null))
            switch (y) {
              case "selected":
                A !== D && (Qt = !0), t.selected = A && typeof A != "function" && typeof A != "symbol";
                break;
              default:
                oe(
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
          A = i[ht], i.hasOwnProperty(ht) && A != null && !a.hasOwnProperty(ht) && oe(t, e, ht, null, a, A);
        for (M in a)
          if (A = a[M], D = i[M], a.hasOwnProperty(M) && A !== D && (A != null || D != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(p(137, e));
                break;
              default:
                oe(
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
          for (var Dt in i)
            A = i[Dt], i.hasOwnProperty(Dt) && A !== void 0 && !a.hasOwnProperty(Dt) && ph(
              t,
              e,
              Dt,
              void 0,
              a,
              A
            );
          for (R in a)
            A = a[R], D = i[R], !a.hasOwnProperty(R) || A === D || A === void 0 && D === void 0 || ph(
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
      A = i[O], i.hasOwnProperty(O) && A != null && !a.hasOwnProperty(O) && oe(t, e, O, null, a, A);
    for (Y in a)
      A = a[Y], D = i[Y], !a.hasOwnProperty(Y) || A === D || A == null && D == null || oe(t, e, Y, A, a, D);
  }
  function ng(t) {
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
  function A_() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, i = performance.getEntriesByType("resource"), a = 0; a < i.length; a++) {
        var o = i[a], r = o.transferSize, f = o.initiatorType, g = o.duration;
        if (r && g && ng(f)) {
          for (f = 0, g = o.responseEnd, a += 1; a < i.length; a++) {
            var y = i[a], M = y.startTime;
            if (M > g) break;
            var R = y.transferSize, Y = y.initiatorType;
            R && ng(Y) && (y = y.responseEnd, f += R * (y < g ? 1 : (g - M) / (y - M)));
          }
          if (--a, e += 8 * (r + f) / (o.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var gh = null, vh = null;
  function ls(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function ig(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ag(t, e) {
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
  function lg(t, e, i, a) {
    return i = ls(
      i
    ).createElement(t), i[Le] = a, i[je] = e, Ke(i, t, e), xe(i), i;
  }
  function _h(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var yh = null;
  function O_() {
    var t = window.event;
    return t && t.type === "popstate" ? t === yh ? !1 : (yh = t, !0) : (yh = null, !1);
  }
  var bh = typeof setTimeout == "function" ? setTimeout : void 0, M_ = typeof clearTimeout == "function" ? clearTimeout : void 0, og = typeof Promise == "function" ? Promise : void 0, rg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : bh, C_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof og < "u" ? function(t) {
    return og.resolve(null).then(t).catch(N_);
  } : bh;
  function N_(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Ha(t) {
    return t === "head";
  }
  function sg(t, e) {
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
          Oh(
            t.ownerDocument.documentElement
          );
        else if (i === "head") {
          i = t.ownerDocument.head, Oh(i);
          for (var r = i.firstChild; r; ) {
            var f = r.nextSibling, g = r.nodeName;
            r[ne] || g === "SCRIPT" || g === "STYLE" || g === "LINK" && r.rel.toLowerCase() === "stylesheet" || i.removeChild(r), r = f;
          }
        } else
          i === "body" && Oh(t.ownerDocument.body);
      i = o;
    } while (i);
    Go(e);
  }
  function ug(t, e) {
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
  function cg(t, e, i) {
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
  function fg(t, e) {
    t = t.style, e = e.style;
    var i = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), i = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (i = e.display, t.display = i == null || typeof i == "boolean" ? "" : i, i = e.margin, i != null ? t.margin = i : (i = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = i == null || typeof i == "boolean" ? "" : i, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function L_(t, e, i) {
    return i = i.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= i.innerHeight && t.left <= i.innerWidth
    };
  }
  function xh(t) {
    var e = t.getBoundingClientRect(), i = getComputedStyle(t);
    return L_(e, i, t);
  }
  function D_(t) {
    return t.documentElement.clientHeight;
  }
  function R_(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function B_(t, e, i, a, o, r, f, g, y) {
    var M = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = M.startViewTransition({
        update: function() {
          var A = M.defaultView, D = A.navigation && A.navigation.transition, it = M.fonts.status;
          a();
          var ht = [];
          if (it === "loaded" && (D_(M), M.fonts.status === "loading" && ht.push(M.fonts.ready)), it = ht.length, t !== null)
            for (var Dt = t.suspenseyImages, O = 0, z = 0; z < Dt.length; z++) {
              var N = Dt[z];
              if (!N.complete) {
                var q = N.getBoundingClientRect();
                if (0 < q.bottom && 0 < q.right && q.top < A.innerHeight && q.left < A.innerWidth) {
                  if (O += Lg(N), O > Ku) {
                    ht.length = it;
                    break;
                  }
                  N = new Promise(
                    R_.bind(N)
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
            var it = A[D], ht = it.effect, Dt = ht.pseudoElement;
            if (Dt != null && Dt.startsWith("::view-transition")) {
              Y.push(it), it = ht.getKeyframes();
              for (var O = Dt = void 0, z = !0, N = 0; N < it.length; N++) {
                var q = it[N], ct = q.width;
                if (Dt === void 0) Dt = ct;
                else if (Dt !== ct) {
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
              z && Dt !== void 0 && O !== void 0 && (ht.setKeyframes(it), z = getComputedStyle(
                ht.target,
                ht.pseudoElement
              ), z.width !== Dt || z.height !== O) && (z = it[0], z.width = Dt, z.height = O, z = it[it.length - 1], z.width = Dt, z.height = O, ht.setKeyframes(it));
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
    return e = typeof e == "number" ? { duration: e } : Q({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Rl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, i = t.getAnimations({ subtree: !0 }), a = [], o = 0; o < i.length; o++) {
      var r = i[o].effect;
      r !== null && r.target === t && r.pseudoElement === e && a.push(i[o]);
    }
    return a;
  }, Rl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function hg(t) {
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
      if (mg(r, t, e, i) === -1) {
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
        ), a.addEventListener("abort", o, { once: !0 }), o = a.removeEventListener.bind(a, "abort", o)), a = Zo(i), r.push({
          type: t,
          listener: e,
          optionsOrUseCapture: i,
          attachedListener: g,
          cleanup: o
        }), T(
          this._fragmentFiber.child,
          !1,
          j_,
          t,
          g,
          a
        );
      }
      this._eventListeners = r;
    }
  };
  function j_(t, e, i, a) {
    return G(t).addEventListener(
      e,
      i,
      a
    ), !1;
  }
  Nn.prototype.removeEventListener = function(t, e, i) {
    var a = this._eventListeners;
    if (a !== null && (e = mg(
      a,
      t,
      e,
      i
    ), e !== -1)) {
      var o = a[e];
      i = o.attachedListener;
      var r = o.cleanup;
      o = Zo(o.optionsOrUseCapture), T(
        this._fragmentFiber.child,
        !1,
        U_,
        t,
        i,
        o
      ), a.splice(e, 1), r !== null && r();
    }
  };
  function U_(t, e, i, a) {
    return G(t).removeEventListener(
      e,
      i,
      a
    ), !1;
  }
  function Zo(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function dg(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function mg(t, e, i, a) {
    if (t.length === 0) return -1;
    a = dg(a);
    for (var o = 0; o < t.length; o++) {
      var r = t[o];
      if (r.type === e && r.listener === i && dg(r.optionsOrUseCapture) === a)
        return o;
    }
    return -1;
  }
  Nn.prototype.dispatchEvent = function(t) {
    var e = k(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = G(e);
    var i = this._eventListeners;
    if (i !== null && 0 < i.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (i)
        for (var o = 0; o < i.length; o++) {
          var r = i[o];
          a.addEventListener(
            r.type,
            r.attachedListener,
            Zo(r.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), i)
        for (o = 0; o < i.length; o++)
          r = i[o], a.removeEventListener(
            r.type,
            r.attachedListener,
            Zo(r.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Nn.prototype.focus = function(t) {
    T(
      this._fragmentFiber.child,
      !0,
      pg,
      t,
      void 0,
      void 0
    );
  };
  function pg(t, e) {
    return t.tag === 6 ? !1 : (t = G(t), K_(t, e));
  }
  Nn.prototype.focusLast = function(t) {
    var e = [];
    T(
      this._fragmentFiber.child,
      !0,
      Sh,
      e,
      void 0,
      void 0
    );
    for (var i = e.length - 1; 0 <= i && !pg(e[i], t); i--) ;
  };
  function Sh(t, e) {
    return e.push(t), !1;
  }
  Nn.prototype.blur = function() {
    var t = k(
      this._fragmentFiber
    );
    t !== null && (t = G(t), t = ls(t).activeElement, t !== null && T(
      this._fragmentFiber.child,
      !1,
      Z_,
      t,
      void 0,
      void 0
    ));
  };
  function Z_(t, e) {
    return t.tag === 6 ? !1 : (t = G(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Nn.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), T(
      this._fragmentFiber.child,
      !1,
      H_,
      t,
      void 0,
      void 0
    );
  };
  function H_(t, e) {
    return t.tag === 6 || (t = G(t), e.observe(t)), !1;
  }
  Nn.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), T(
        this._fragmentFiber.child,
        !1,
        k_,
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
  function k_(t, e) {
    return t.tag === 6 || (t = G(t), e.unobserve(t)), !1;
  }
  var oi = [], Th = !1;
  function P_(t, e, i) {
    oi.push({
      fragmentInstance: t,
      observer: e,
      instance: i
    }), Th || (Th = !0, J_(function() {
      Th = !1;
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
      q_,
      t,
      void 0,
      void 0
    ), t;
  };
  function q_(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var i = t.ownerDocument.createRange();
      i.selectNodeContents(t), e.push.apply(e, i.getClientRects());
    } else
      t = G(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Nn.prototype.getRootNode = function(t) {
    var e = k(
      this._fragmentFiber
    );
    return e === null ? this : G(e).getRootNode(t);
  }, Nn.prototype.compareDocumentPosition = function(t) {
    var e = k(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    T(
      this._fragmentFiber.child,
      !1,
      Sh,
      i,
      void 0,
      void 0
    );
    var a = G(e);
    if (i.length === 0) {
      if (i = a, $(this._fragmentFiber)) {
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
      return i === t ? o = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = xt(e)[1], i === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (t = G(i).compareDocumentPosition(
        t
      ), o = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = G(i[0]), o = G(i[i.length - 1]);
    var r = $(this._fragmentFiber) ? e.parentElement : a;
    if (r == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = r.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, r = r.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = e.compareDocumentPosition(t), g = o.compareDocumentPosition(t), y = f & Node.DOCUMENT_POSITION_CONTAINED_BY || g & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return g = a && r && f & Node.DOCUMENT_POSITION_FOLLOWING && g & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || r && o === t || y || g ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !r && o === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Y_(
      e,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Y_(t, e, i, a, o) {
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
        for (r = e, e = k(e); r !== null; ) {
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!r) && !(e = r === i) && (e = X(
      i,
      r,
      wt
    ), e === null ? e = !1 : (T(
      e,
      !0,
      rt,
      r,
      i
    ), r = ot, ot = null, e = r !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!r) && !(e = r === a) && (e = X(
      a,
      r,
      wt
    ), e === null ? e = !1 : (T(
      e,
      !0,
      mt,
      r,
      a
    ), r = ot, K = ot = null, e = r !== null)), e) : !1;
  }
  function gg(t, e) {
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
      Sh,
      e,
      void 0,
      void 0
    );
    var i = t !== !1;
    if (e.length === 0) {
      var a = xt(
        this._fragmentFiber
      );
      if (a = i ? a[1] || a[0] || k(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = G(a), gg(t, i);
        return;
      }
      if (a = G(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          i = "host" in a ? a.host : null, i !== null && i.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = i ? e.length - 1 : 0; a !== (i ? -1 : e.length); ) {
      var o = e[a];
      o.tag === 6 ? (o = G(o), gg(o, i)) : G(o).scrollIntoView(t), a += i ? -1 : 1;
    }
  };
  function G_(t, e) {
    return t = G(t), vg(t, e), !1;
  }
  function vg(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function _g(t, e) {
    var i = e._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var o = i[a];
        t.addEventListener(
          o.type,
          o.attachedListener,
          Zo(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (i = e._observers, i !== null && i.forEach(function(r) {
      for (var f = 0, g = 0; g < oi.length; g++) {
        var y = oi[g];
        (y.fragmentInstance !== e || y.observer !== r || y.instance !== t) && (oi[f++] = y);
      }
      oi.length = f, r.observe(t);
    }), vg(t, e));
  }
  function V_(t, e) {
    var i = e._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var o = i[a];
        t.removeEventListener(
          o.type,
          o.attachedListener,
          Zo(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (i = e._observers, i !== null && i.forEach(function(r) {
      typeof r.rootMargin == "string" ? P_(
        e,
        r,
        t
      ) : r.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function wh(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var i = e;
      switch (e = e.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          wh(i), Jn(i);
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
  function X_(t, e, i, a) {
    for (; t.nodeType === 1; ) {
      var o = i;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[ne])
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
  function Q_(t, e, i) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !i || (t = Qn(t.nextSibling), t === null)) return null;
    return t;
  }
  function yg(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Qn(t.nextSibling), t === null)) return null;
    return t;
  }
  function zh(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Eh(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function I_(t, e) {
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
  var Ah = null;
  function bg(t) {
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
  function xg(t) {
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
  function K_(t, e) {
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
  function J_(t) {
    rg(function() {
      rg(function(e) {
        return t(e);
      });
    });
  }
  function Sg(t, e, i) {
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
  function Tg(t, e, i) {
    for (var a in i) {
      var o = i[a];
      i.hasOwnProperty(a) && o != null && oe(t, e, a, null, z_, o);
    }
    i.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === zn && (t.onclick = null), Jn(t);
  }
  function Oh(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Jn(t);
  }
  var In = /* @__PURE__ */ new Map(), wg = /* @__PURE__ */ new Set();
  function os(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ii = yt.d;
  yt.d = {
    f: F_,
    r: W_,
    D: $_,
    C: t1,
    L: e1,
    m: n1,
    X: a1,
    S: i1,
    M: l1
  };
  function F_() {
    var t = Ii.f(), e = ku();
    return t || e;
  }
  function W_(t) {
    var e = fi(t);
    e !== null && e.tag === 5 && e.type === "form" ? Em(e) : Ii.r(t);
  }
  var Ho = typeof document > "u" ? null : document;
  function zg(t, e, i) {
    var a = Ho;
    if (a && typeof e == "string" && e) {
      var o = bt(e);
      o = 'link[rel="' + t + '"][href="' + o + '"]', typeof i == "string" && (o += '[crossorigin="' + i + '"]'), wg.has(o) || (wg.add(o), t = { rel: t, crossOrigin: i, href: e }, a.querySelector(o) === null && (e = a.createElement("link"), Ke(e, "link", t), xe(e), a.head.appendChild(e)));
    }
  }
  function $_(t) {
    Ii.D(t), zg("dns-prefetch", t, null);
  }
  function t1(t, e) {
    Ii.C(t, e), zg("preconnect", t, e);
  }
  function e1(t, e, i) {
    Ii.L(t, e, i);
    var a = Ho;
    if (a && t && e) {
      var o = 'link[rel="preload"][as="' + bt(e) + '"]';
      e === "image" && i && i.imageSrcSet ? (o += '[imagesrcset="' + bt(
        i.imageSrcSet
      ) + '"]', typeof i.imageSizes == "string" && (o += '[imagesizes="' + bt(
        i.imageSizes
      ) + '"]')) : o += '[href="' + bt(t) + '"]';
      var r = o;
      switch (e) {
        case "style":
          r = ko(t);
          break;
        case "script":
          r = Po(t);
      }
      if (!(In.has(r) || (t = Q(
        {
          rel: "preload",
          href: e === "image" && i && i.imageSrcSet ? void 0 : t,
          as: e
        },
        i
      ), In.set(r, t), a.querySelector(o) !== null || e === "style" && a.querySelector(rs(r)) || e === "script" && a.querySelector(ss(r))))) {
        var f = a.createElement("link");
        Ke(f, "link", t), e === "style" && (f[Li] = !0, f.onload = f.onerror = function() {
          ol(f);
        }), xe(f), a.head.appendChild(f);
      }
    }
  }
  function n1(t, e) {
    Ii.m(t, e);
    var i = Ho;
    if (i && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", o = 'link[rel="modulepreload"][as="' + bt(a) + '"][href="' + bt(t) + '"]', r = o;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = Po(t);
      }
      if (!In.has(r) && (t = Q({ rel: "modulepreload", href: t }, e), In.set(r, t), i.querySelector(o) === null)) {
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
        a = i.createElement("link"), Ke(a, "link", t), xe(a), i.head.appendChild(a);
      }
    }
  }
  function i1(t, e, i) {
    Ii.S(t, e, i);
    var a = Ho;
    if (a && t) {
      var o = se(a).hoistableStyles, r = ko(t);
      e = e || "default";
      var f = o.get(r);
      if (!f) {
        var g = { loading: 0, preload: null };
        if (f = a.querySelector(
          rs(r)
        ))
          g.loading = 5;
        else {
          t = Q(
            { rel: "stylesheet", href: t, "data-precedence": e },
            i
          ), (i = In.get(r)) && Mh(t, i);
          var y = f = a.createElement("link");
          xe(y), Ke(y, "link", t), y._p = new Promise(function(M, R) {
            y.onload = M, y.onerror = R;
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
  function a1(t, e) {
    Ii.X(t, e);
    var i = Ho;
    if (i && t) {
      var a = se(i).hoistableScripts, o = Po(t), r = a.get(o);
      r || (r = i.querySelector(ss(o)), r || (t = Q({ src: t, async: !0 }, e), (e = In.get(o)) && Ch(t, e), r = i.createElement("script"), xe(r), Ke(r, "link", t), i.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function l1(t, e) {
    Ii.M(t, e);
    var i = Ho;
    if (i && t) {
      var a = se(i).hoistableScripts, o = Po(t), r = a.get(o);
      r || (r = i.querySelector(ss(o)), r || (t = Q({ src: t, async: !0, type: "module" }, e), (e = In.get(o)) && Ch(t, e), r = i.createElement("script"), xe(r), Ke(r, "link", t), i.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(o, r));
    }
  }
  function Eg(t, e, i, a) {
    var o = (o = Rn.current) ? os(o) : null;
    if (!o) throw Error(p(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof i.precedence == "string" && typeof i.href == "string" ? (i = ko(i.href), e = se(
          o
        ).hoistableStyles, a = e.get(i), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(i, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (i.rel === "stylesheet" && typeof i.href == "string" && typeof i.precedence == "string") {
          t = ko(i.href);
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
          }, In.set(t, r)), o1(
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
  function ko(t) {
    return 'href="' + bt(t) + '"';
  }
  function rs(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Ag(t) {
    return Q({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function o1(t, e, i, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Li] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Li] = !0, e.onload = e.onerror = ol.bind(null, e), Ke(e, "link", i), xe(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Po(t) {
    return '[src="' + bt(t) + '"]';
  }
  function ss(t) {
    return "script[async]" + t;
  }
  function Og(t, e, i) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + bt(i.href) + '"]'
          );
          if (a)
            return e.instance = a, xe(a), a;
          var o = Q({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), xe(a), Ke(a, "style", o), Qu(a, i.precedence, t), e.instance = a;
        case "stylesheet":
          o = ko(i.href);
          var r = t.querySelector(
            rs(o)
          );
          if (r)
            return e.state.loading |= 4, e.instance = r, xe(r), r;
          a = Ag(i), (o = In.get(o)) && Mh(a, o), r = (t.ownerDocument || t).createElement("link"), xe(r);
          var f = r;
          return f._p = new Promise(function(g, y) {
            f.onload = g, f.onerror = y;
          }), Ke(r, "link", a), e.state.loading |= 4, Qu(r, i.precedence, t), e.instance = r;
        case "script":
          return r = Po(i.src), (o = t.querySelector(
            ss(r)
          )) ? (e.instance = o, xe(o), o) : (a = i, (o = In.get(r)) && (a = Q({}, i), Ch(a, o)), t = t.ownerDocument || t, o = t.createElement("script"), xe(o), Ke(o, "link", a), t.head.appendChild(o), e.instance = o);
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
  function Mh(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Ch(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Iu = null;
  function Mg(t, e, i) {
    if (Iu === null) {
      var a = /* @__PURE__ */ new Map(), o = Iu = /* @__PURE__ */ new Map();
      o.set(i, a);
    } else
      o = Iu, a = o.get(i), a || (a = /* @__PURE__ */ new Map(), o.set(i, a));
    if (a.has(t)) return a;
    for (a.set(t, null), i = i.getElementsByTagName(t), o = 0; o < i.length; o++) {
      var r = i[o];
      if (!(r[ne] || r[Le] || t === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = r.getAttribute(e) || "";
        f = t + f;
        var g = a.get(f);
        g ? g.push(r) : a.set(f, [r]);
      }
    }
    return a;
  }
  function Nh(t, e, i) {
    t = t.ownerDocument || t, t.head.insertBefore(
      i,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function r1(t, e, i) {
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
  function Cg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Ng(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Lg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Dg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Lg(e), t.suspenseyImages.push(e)), t = c1.bind(t), e.decode().then(t, t));
  }
  function s1(t, e, i, a) {
    if (i.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var o = ko(a.href), r = e.querySelector(
          rs(o)
        );
        if (r) {
          e = r._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = us.bind(t), e.then(t, t)), i.state.loading |= 4, i.instance = r, xe(r);
          return;
        }
        r = e.ownerDocument || e, a = Ag(a), (o = In.get(o)) && Mh(a, o), r = r.createElement("link"), xe(r);
        var f = r;
        f._p = new Promise(function(g, y) {
          f.onload = g, f.onerror = y;
        }), Ke(r, "link", a), i.instance = r;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(i, e), (e = i.state.preload) && (i.state.loading & 3) === 0 && (t.count++, i = us.bind(t), e.addEventListener("load", i), e.addEventListener("error", i));
    }
  }
  var Ku = 0;
  function u1(t, e) {
    return t.stylesheets && t.count === 0 && Fu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(i) {
      var a = setTimeout(function() {
        if (t.stylesheets && Fu(t, t.stylesheets), t.unsuspend) {
          var r = t.unsuspend;
          t.unsuspend = null, r();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Ku === 0 && (Ku = 62500 * A_());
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
  function Rg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Fu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function us() {
    this.count--, Rg(this);
  }
  function c1() {
    this.imgCount--, Rg(this);
  }
  var Ju = null;
  function Fu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ju = /* @__PURE__ */ new Map(), e.forEach(f1, t), Ju = null, us.call(t));
  }
  function f1(t, e) {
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
      o = e.instance, f = o.getAttribute("data-precedence"), r = i.get(f) || a, r === a && i.set(null, o), i.set(f, o), this.count++, a = us.bind(this), o.addEventListener("load", a), o.addEventListener("error", a), r ? r.parentNode.insertBefore(o, r.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(o, t.firstChild)), e.state.loading |= 4;
    }
  }
  var qo = {
    $$typeof: $t,
    Provider: null,
    Consumer: null,
    _currentValue: Fe,
    _currentValue2: Fe,
    _threadCount: 0
  };
  function h1(t, e, i, a, o, r, f, g, y) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = lr(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = lr(0), this.hiddenUpdates = lr(null), this.identifierPrefix = a, this.onUncaughtError = o, this.onCaughtError = r, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = y, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Bg(t, e, i, a, o, r, f, g, y, M, R, Y) {
    return t = new h1(
      t,
      e,
      i,
      f,
      y,
      M,
      R,
      Y,
      g
    ), e = 1, r === !0 && (e |= 24), r = ze(3, null, null, e), t.current = r, r.stateNode = t, e = Vc(), e.refCount++, t.pooledCache = e, e.refCount++, r.memoizedState = {
      element: a,
      isDehydrated: i,
      cache: e
    }, Kc(r), t;
  }
  function jg(t) {
    return t ? (t = De, t) : De;
  }
  function Ug(t, e, i, a, o, r) {
    o = jg(o), a.context === null ? a.context = o : a.pendingContext = o, a = Aa(e), a.payload = { element: i }, r = r === void 0 ? null : r, r !== null && (a.callback = r), i = Oa(t, a, e), i !== null && (wn(i, t, e), kr(i, t, e));
  }
  function Zg(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var i = t.retryLane;
      t.retryLane = i !== 0 && i < e ? i : e;
    }
  }
  function Lh(t, e) {
    Zg(t, e), (t = t.alternate) && Zg(t, e);
  }
  function Hg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ot(t, 67108864);
      e !== null && wn(e, t, 67108864), Lh(t, 67108864);
    }
  }
  function kg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Cn();
      e = ea(e);
      var i = Ot(t, e);
      i !== null && wn(i, t, e), Lh(t, e);
    }
  }
  var Yo = !0;
  function d1(t, e, i, a) {
    var o = ft.T;
    ft.T = null;
    var r = yt.p;
    try {
      yt.p = 2, Dh(t, e, i, a);
    } finally {
      yt.p = r, ft.T = o;
    }
  }
  function m1(t, e, i, a) {
    var o = ft.T;
    ft.T = null;
    var r = yt.p;
    try {
      yt.p = 8, Dh(t, e, i, a);
    } finally {
      yt.p = r, ft.T = o;
    }
  }
  function Dh(t, e, i, a) {
    if (Yo) {
      var o = Rh(a);
      if (o === null)
        mh(
          t,
          e,
          a,
          Wu,
          i
        ), qg(t, a);
      else if (g1(
        o,
        t,
        e,
        i,
        a
      ))
        a.stopPropagation();
      else if (qg(t, a), e & 4 && -1 < p1.indexOf(t)) {
        for (; o !== null; ) {
          var r = fi(o);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
                  var f = ci(r.pendingLanes);
                  if (f !== 0) {
                    var g = r;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; f; ) {
                      var y = 1 << 31 - ln(f);
                      g.entanglements[1] |= y, f &= ~y;
                    }
                    Ei(r), (Wt & 6) === 0 && (Uu = an() + 500, ns(0));
                  }
                }
                break;
              case 31:
              case 13:
                g = Ot(r, 2), g !== null && wn(g, r, 2), ku(), Lh(r, 2);
            }
          if (r = Rh(a), r === null && mh(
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
        mh(
          t,
          e,
          a,
          null,
          i
        );
    }
  }
  function Rh(t) {
    return t = cr(t), Bh(t);
  }
  var Wu = null;
  function Bh(t) {
    if (Wu = null, t = dn(t), t !== null) {
      var e = x(t);
      if (e === null) t = null;
      else {
        var i = e.tag;
        if (i === 13) {
          if (t = E(e), t !== null) return t;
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
    return Wu = t, null;
  }
  function Pg(t) {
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
          case er:
            return 2;
          case nr:
            return 8;
          case Gl:
          case bc:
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
  var jh = !1, ka = null, Pa = null, qa = null, cs = /* @__PURE__ */ new Map(), fs = /* @__PURE__ */ new Map(), Ya = [], p1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function qg(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        ka = null;
        break;
      case "dragenter":
      case "dragleave":
        Pa = null;
        break;
      case "mouseover":
      case "mouseout":
        qa = null;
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
    }, e !== null && (e = fi(e), e !== null && Hg(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, o !== null && e.indexOf(o) === -1 && e.push(o), t);
  }
  function g1(t, e, i, a, o) {
    switch (e) {
      case "focusin":
        return ka = hs(
          ka,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "dragenter":
        return Pa = hs(
          Pa,
          t,
          e,
          i,
          a,
          o
        ), !0;
      case "mouseover":
        return qa = hs(
          qa,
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
  function Yg(t) {
    var e = dn(t.target);
    if (e !== null) {
      var i = x(e);
      if (i !== null) {
        if (e = i.tag, e === 13) {
          if (e = E(i), e !== null) {
            t.blockedOn = e, Ms(t.priority, function() {
              kg(i);
            });
            return;
          }
        } else if (e === 31) {
          if (e = Z(i), e !== null) {
            t.blockedOn = e, Ms(t.priority, function() {
              kg(i);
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
      var i = Rh(t.nativeEvent);
      if (i === null) {
        i = t.nativeEvent;
        var a = new i.constructor(
          i.type,
          i
        );
        sl = a, i.target.dispatchEvent(a), sl = null;
      } else
        return e = fi(i), e !== null && Hg(e), t.blockedOn = i, !1;
      e.shift();
    }
    return !0;
  }
  function Gg(t, e, i) {
    $u(t) && i.delete(e);
  }
  function v1() {
    jh = !1, ka !== null && $u(ka) && (ka = null), Pa !== null && $u(Pa) && (Pa = null), qa !== null && $u(qa) && (qa = null), cs.forEach(Gg), fs.forEach(Gg);
  }
  function tc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, jh || (jh = !0, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      v1
    )));
  }
  var ec = null;
  function Vg(t) {
    ec !== t && (ec = t, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      function() {
        ec === t && (ec = null);
        for (var e = 0; e < t.length; e += 3) {
          var i = t[e], a = t[e + 1], o = t[e + 2];
          if (typeof a != "function") {
            if (Bh(a || i) === null)
              continue;
            break;
          }
          var r = fi(i);
          r !== null && (t.splice(e, 3), e -= 3, vf(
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
      return tc(y, t);
    }
    ka !== null && tc(ka, t), Pa !== null && tc(Pa, t), qa !== null && tc(qa, t), cs.forEach(e), fs.forEach(e);
    for (var i = 0; i < Ya.length; i++) {
      var a = Ya[i];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Ya.length && (i = Ya[0], i.blockedOn === null); )
      Yg(i), i.blockedOn === null && Ya.shift();
    if (i = (t.ownerDocument || t).$$reactFormReplay, i != null)
      for (a = 0; a < i.length; a += 3) {
        var o = i[a], r = i[a + 1], f = o[je] || null;
        if (typeof r == "function")
          f || Vg(i);
        else if (f) {
          var g = null;
          if (r && r.hasAttribute("formAction")) {
            if (o = r, f = r[je] || null)
              g = f.formAction;
            else if (Bh(o) !== null) continue;
          } else g = f.action;
          typeof g == "function" ? i[a + 1] = g : (i.splice(a, 3), a -= 3), Vg(i);
        }
      }
  }
  function Xg() {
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
  function Uh(t) {
    this._internalRoot = t;
  }
  nc.prototype.render = Uh.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(p(409));
    var i = e.current, a = Cn();
    Ug(i, a, t, e, null, null);
  }, nc.prototype.unmount = Uh.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Ug(t.current, 2, null, t, null, null), ku(), e[jn] = null;
    }
  };
  function nc(t) {
    this._internalRoot = t;
  }
  nc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Os();
      t = { blockedOn: null, target: t, priority: e };
      for (var i = 0; i < Ya.length && e !== 0 && e < Ya[i].priority; i++) ;
      Ya.splice(i, 0, t), i === 0 && Yg(t);
    }
  };
  var Qg = d.version;
  if (Qg !== "19.3.1")
    throw Error(
      p(
        527,
        Qg,
        "19.3.1"
      )
    );
  yt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(p(188)) : (t = Object.keys(t).join(","), Error(p(268, t)));
    return t = V(e), t = t !== null ? B(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var _1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ft,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ic = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ic.isDisabled && ic.supportsFiber)
      try {
        tl = ic.inject(
          _1
        ), qe = ic;
      } catch {
      }
  }
  return ms.createRoot = function(t, e) {
    if (!_(t)) throw Error(p(299));
    var i = !1, a = "", o = jm, r = Um, f = Zm;
    return e != null && (e.unstable_strictMode === !0 && (i = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (o = e.onUncaughtError), e.onCaughtError !== void 0 && (r = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError)), e = Bg(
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
      Xg
    ), t[jn] = e.current, dh(t), new Uh(e);
  }, ms.hydrateRoot = function(t, e, i) {
    if (!_(t)) throw Error(p(299));
    var a = !1, o = "", r = jm, f = Um, g = Zm, y = null;
    return i != null && (i.unstable_strictMode === !0 && (a = !0), i.identifierPrefix !== void 0 && (o = i.identifierPrefix), i.onUncaughtError !== void 0 && (r = i.onUncaughtError), i.onCaughtError !== void 0 && (f = i.onCaughtError), i.onRecoverableError !== void 0 && (g = i.onRecoverableError), i.formState !== void 0 && (y = i.formState)), e = Bg(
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
      Xg
    ), e.context = jg(null), i = e.current, a = Cn(), a = ea(a), o = Aa(a), o.callback = null, Oa(i, o, a), i = a, e.current.lanes = i, al(e, i), Ei(e), t[jn] = e.current, dh(t), new nc(e);
  }, ms.version = "19.3.1", ms;
}
var iv;
function C1() {
  if (iv) return Hh.exports;
  iv = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (d) {
        console.error(d);
      }
  }
  return u(), Hh.exports = M1(), Hh.exports;
}
var N1 = C1();
/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */
function L1(u, d, m) {
  return (d = R1(d)) in u ? Object.defineProperty(u, d, {
    value: m,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : u[d] = m, u;
}
function av(u, d) {
  var m = Object.keys(u);
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(u);
    d && (p = p.filter(function(_) {
      return Object.getOwnPropertyDescriptor(u, _).enumerable;
    })), m.push.apply(m, p);
  }
  return m;
}
function W(u) {
  for (var d = 1; d < arguments.length; d++) {
    var m = arguments[d] != null ? arguments[d] : {};
    d % 2 ? av(Object(m), !0).forEach(function(p) {
      L1(u, p, m[p]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(u, Object.getOwnPropertyDescriptors(m)) : av(Object(m)).forEach(function(p) {
      Object.defineProperty(u, p, Object.getOwnPropertyDescriptor(m, p));
    });
  }
  return u;
}
function D1(u, d) {
  if (typeof u != "object" || !u) return u;
  var m = u[Symbol.toPrimitive];
  if (m !== void 0) {
    var p = m.call(u, d);
    if (typeof p != "object") return p;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (d === "string" ? String : Number)(u);
}
function R1(u) {
  var d = D1(u, "string");
  return typeof d == "symbol" ? d : d + "";
}
const lv = () => {
};
let xd = {}, Vv = {}, Xv = null, Qv = {
  mark: lv,
  measure: lv
};
try {
  typeof window < "u" && (xd = window), typeof document < "u" && (Vv = document), typeof MutationObserver < "u" && (Xv = MutationObserver), typeof performance < "u" && (Qv = performance);
} catch {
}
const {
  userAgent: ov = ""
} = xd.navigator || {}, Qa = xd, pe = Vv, rv = Xv, lc = Qv;
Qa.document;
const Fi = !!pe.documentElement && !!pe.head && typeof pe.addEventListener == "function" && typeof pe.createElement == "function", Iv = ~ov.indexOf("MSIE") || ~ov.indexOf("Trident/");
var B1 = /fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/, j1 = /Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i, Kv = {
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
}, U1 = {
  GROUP: "duotone-group",
  PRIMARY: "primary",
  SECONDARY: "secondary"
}, Jv = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone"], nn = "classic", dc = "duotone", Z1 = "sharp", H1 = "sharp-duotone", Fv = [nn, dc, Z1, H1], k1 = {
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
}, P1 = {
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
}, q1 = /* @__PURE__ */ new Map([["classic", {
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
}]]), Y1 = {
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
}, G1 = ["fak", "fa-kit", "fakd", "fa-kit-duotone"], sv = {
  kit: {
    fak: "kit",
    "fa-kit": "kit"
  },
  "kit-duotone": {
    fakd: "kit-duotone",
    "fa-kit-duotone": "kit-duotone"
  }
}, V1 = ["kit"], X1 = {
  kit: {
    "fa-kit": "fak"
  }
}, Q1 = ["fak", "fakd"], I1 = {
  kit: {
    fak: "fa-kit"
  }
}, uv = {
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
}, K1 = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone"], J1 = ["fak", "fa-kit", "fakd", "fa-kit-duotone"], F1 = {
  "Font Awesome Kit": {
    400: "fak",
    normal: "fak"
  },
  "Font Awesome Kit Duotone": {
    400: "fakd",
    normal: "fakd"
  }
}, W1 = {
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
}, $1 = {
  classic: ["fas", "far", "fal", "fat", "fad"],
  duotone: ["fadr", "fadl", "fadt"],
  sharp: ["fass", "fasr", "fasl", "fast"],
  "sharp-duotone": ["fasds", "fasdr", "fasdl", "fasdt"]
}, $h = {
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
}, ty = ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands"], td = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", ...K1, ...ty], ey = ["solid", "regular", "light", "thin", "duotone", "brands"], Wv = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ny = Wv.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]), iy = [...Object.keys($1), ...ey, "2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "fw", "inverse", "layers-counter", "layers-text", "layers", "li", "pull-left", "pull-right", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", oc.GROUP, oc.SWAP_OPACITY, oc.PRIMARY, oc.SECONDARY].concat(Wv.map((u) => "".concat(u, "x"))).concat(ny.map((u) => "w-".concat(u))), ay = {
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
const Ki = "___FONT_AWESOME___", ed = 16, $v = "fa", t0 = "svg-inline--fa", Zl = "data-fa-i2svg", nd = "data-fa-pseudo-element", ly = "data-fa-pseudo-element-pending", Sd = "data-prefix", Td = "data-icon", cv = "fontawesome-i2svg", oy = "async", ry = ["HTML", "HEAD", "STYLE", "SCRIPT"], e0 = (() => {
  try {
    return !0;
  } catch {
    return !1;
  }
})();
function Ss(u) {
  return new Proxy(u, {
    get(d, m) {
      return m in d ? d[m] : d[nn];
    }
  });
}
const n0 = W({}, Kv);
n0[nn] = W(W(W(W({}, {
  "fa-duotone": "duotone"
}), Kv[nn]), sv.kit), sv["kit-duotone"]);
const sy = Ss(n0), id = W({}, Y1);
id[nn] = W(W(W(W({}, {
  duotone: "fad"
}), id[nn]), uv.kit), uv["kit-duotone"]);
const fv = Ss(id), ad = W({}, $h);
ad[nn] = W(W({}, ad[nn]), I1.kit);
const wd = Ss(ad), ld = W({}, W1);
ld[nn] = W(W({}, ld[nn]), X1.kit);
Ss(ld);
const uy = B1, i0 = "fa-layers-text", cy = j1, fy = W({}, k1);
Ss(fy);
const hy = ["class", "data-prefix", "data-icon", "data-fa-transform", "data-fa-mask"], Gh = U1, dy = [...V1, ...iy], _s = Qa.FontAwesomeConfig || {};
function my(u) {
  var d = pe.querySelector("script[" + u + "]");
  if (d)
    return d.getAttribute(u);
}
function py(u) {
  return u === "" ? !0 : u === "false" ? !1 : u === "true" ? !0 : u;
}
pe && typeof pe.querySelector == "function" && [["data-family-prefix", "familyPrefix"], ["data-css-prefix", "cssPrefix"], ["data-family-default", "familyDefault"], ["data-style-default", "styleDefault"], ["data-replacement-class", "replacementClass"], ["data-auto-replace-svg", "autoReplaceSvg"], ["data-auto-add-css", "autoAddCss"], ["data-auto-a11y", "autoA11y"], ["data-search-pseudo-elements", "searchPseudoElements"], ["data-observe-mutations", "observeMutations"], ["data-mutate-approach", "mutateApproach"], ["data-keep-original-source", "keepOriginalSource"], ["data-measure-performance", "measurePerformance"], ["data-show-missing-icons", "showMissingIcons"]].forEach((d) => {
  let [m, p] = d;
  const _ = py(my(m));
  _ != null && (_s[p] = _);
});
const a0 = {
  styleDefault: "solid",
  familyDefault: nn,
  cssPrefix: $v,
  replacementClass: t0,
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
_s.familyPrefix && (_s.cssPrefix = _s.familyPrefix);
const Io = W(W({}, a0), _s);
Io.autoReplaceSvg || (Io.observeMutations = !1);
const gt = {};
Object.keys(a0).forEach((u) => {
  Object.defineProperty(gt, u, {
    enumerable: !0,
    set: function(d) {
      Io[u] = d, ys.forEach((m) => m(gt));
    },
    get: function() {
      return Io[u];
    }
  });
});
Object.defineProperty(gt, "familyPrefix", {
  enumerable: !0,
  set: function(u) {
    Io.cssPrefix = u, ys.forEach((d) => d(gt));
  },
  get: function() {
    return Io.cssPrefix;
  }
});
Qa.FontAwesomeConfig = gt;
const ys = [];
function gy(u) {
  return ys.push(u), () => {
    ys.splice(ys.indexOf(u), 1);
  };
}
const Va = ed, Oi = {
  size: 16,
  x: 0,
  y: 0,
  rotate: 0,
  flipX: !1,
  flipY: !1
};
function vy(u) {
  if (!u || !Fi)
    return;
  const d = pe.createElement("style");
  d.setAttribute("type", "text/css"), d.innerHTML = u;
  const m = pe.head.childNodes;
  let p = null;
  for (let _ = m.length - 1; _ > -1; _--) {
    const x = m[_], E = (x.tagName || "").toUpperCase();
    ["STYLE", "LINK"].indexOf(E) > -1 && (p = x);
  }
  return pe.head.insertBefore(d, p), u;
}
const _y = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function bs() {
  let u = 12, d = "";
  for (; u-- > 0; )
    d += _y[Math.random() * 62 | 0];
  return d;
}
function Jo(u) {
  const d = [];
  for (let m = (u || []).length >>> 0; m--; )
    d[m] = u[m];
  return d;
}
function zd(u) {
  return u.classList ? Jo(u.classList) : (u.getAttribute("class") || "").split(" ").filter((d) => d);
}
function l0(u) {
  return "".concat(u).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function yy(u) {
  return Object.keys(u || {}).reduce((d, m) => d + "".concat(m, '="').concat(l0(u[m]), '" '), "").trim();
}
function mc(u) {
  return Object.keys(u || {}).reduce((d, m) => d + "".concat(m, ": ").concat(u[m].trim(), ";"), "");
}
function Ed(u) {
  return u.size !== Oi.size || u.x !== Oi.x || u.y !== Oi.y || u.rotate !== Oi.rotate || u.flipX || u.flipY;
}
function by(u) {
  let {
    transform: d,
    containerWidth: m,
    iconWidth: p
  } = u;
  const _ = {
    transform: "translate(".concat(m / 2, " 256)")
  }, x = "translate(".concat(d.x * 32, ", ").concat(d.y * 32, ") "), E = "scale(".concat(d.size / 16 * (d.flipX ? -1 : 1), ", ").concat(d.size / 16 * (d.flipY ? -1 : 1), ") "), Z = "rotate(".concat(d.rotate, " 0 0)"), U = {
    transform: "".concat(x, " ").concat(E, " ").concat(Z)
  }, V = {
    transform: "translate(".concat(p / 2 * -1, " -256)")
  };
  return {
    outer: _,
    inner: U,
    path: V
  };
}
function xy(u) {
  let {
    transform: d,
    width: m = ed,
    height: p = ed,
    startCentered: _ = !1
  } = u, x = "";
  return _ && Iv ? x += "translate(".concat(d.x / Va - m / 2, "em, ").concat(d.y / Va - p / 2, "em) ") : _ ? x += "translate(calc(-50% + ".concat(d.x / Va, "em), calc(-50% + ").concat(d.y / Va, "em)) ") : x += "translate(".concat(d.x / Va, "em, ").concat(d.y / Va, "em) "), x += "scale(".concat(d.size / Va * (d.flipX ? -1 : 1), ", ").concat(d.size / Va * (d.flipY ? -1 : 1), ") "), x += "rotate(".concat(d.rotate, "deg) "), x;
}
var Sy = `:root, :host {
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
function o0() {
  const u = $v, d = t0, m = gt.cssPrefix, p = gt.replacementClass;
  let _ = Sy;
  if (m !== u || p !== d) {
    const x = new RegExp("\\.".concat(u, "\\-"), "g"), E = new RegExp("\\--".concat(u, "\\-"), "g"), Z = new RegExp("\\.".concat(d), "g");
    _ = _.replace(x, ".".concat(m, "-")).replace(E, "--".concat(m, "-")).replace(Z, ".".concat(p));
  }
  return _;
}
let hv = !1;
function Vh() {
  gt.autoAddCss && !hv && (vy(o0()), hv = !0);
}
var Ty = {
  mixout() {
    return {
      dom: {
        css: o0,
        insertCss: Vh
      }
    };
  },
  hooks() {
    return {
      beforeDOMElementCreation() {
        Vh();
      },
      beforeI2svg() {
        Vh();
      }
    };
  }
};
const Ji = Qa || {};
Ji[Ki] || (Ji[Ki] = {});
Ji[Ki].styles || (Ji[Ki].styles = {});
Ji[Ki].hooks || (Ji[Ki].hooks = {});
Ji[Ki].shims || (Ji[Ki].shims = []);
var Mi = Ji[Ki];
const r0 = [], s0 = function() {
  pe.removeEventListener("DOMContentLoaded", s0), cc = 1, r0.map((u) => u());
};
let cc = !1;
Fi && (cc = (pe.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(pe.readyState), cc || pe.addEventListener("DOMContentLoaded", s0));
function wy(u) {
  Fi && (cc ? setTimeout(u, 0) : r0.push(u));
}
function Ts(u) {
  const {
    tag: d,
    attributes: m = {},
    children: p = []
  } = u;
  return typeof u == "string" ? l0(u) : "<".concat(d, " ").concat(yy(m), ">").concat(p.map(Ts).join(""), "</").concat(d, ">");
}
function dv(u, d, m) {
  if (u && u[d] && u[d][m])
    return {
      prefix: d,
      iconName: m,
      icon: u[d][m]
    };
}
var Xh = function(d, m, p, _) {
  var x = Object.keys(d), E = x.length, Z = m, U, V, B;
  for (p === void 0 ? (U = 1, B = d[x[0]]) : (U = 0, B = p); U < E; U++)
    V = x[U], B = Z(B, d[V], V, d);
  return B;
};
function zy(u) {
  const d = [];
  let m = 0;
  const p = u.length;
  for (; m < p; ) {
    const _ = u.charCodeAt(m++);
    if (_ >= 55296 && _ <= 56319 && m < p) {
      const x = u.charCodeAt(m++);
      (x & 64512) == 56320 ? d.push(((_ & 1023) << 10) + (x & 1023) + 65536) : (d.push(_), m--);
    } else
      d.push(_);
  }
  return d;
}
function od(u) {
  const d = zy(u);
  return d.length === 1 ? d[0].toString(16) : null;
}
function Ey(u, d) {
  const m = u.length;
  let p = u.charCodeAt(d), _;
  return p >= 55296 && p <= 56319 && m > d + 1 && (_ = u.charCodeAt(d + 1), _ >= 56320 && _ <= 57343) ? (p - 55296) * 1024 + _ - 56320 + 65536 : p;
}
function mv(u) {
  return Object.keys(u).reduce((d, m) => {
    const p = u[m];
    return !!p.icon ? d[p.iconName] = p.icon : d[m] = p, d;
  }, {});
}
function rd(u, d) {
  let m = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  const {
    skipHooks: p = !1
  } = m, _ = mv(d);
  typeof Mi.hooks.addPack == "function" && !p ? Mi.hooks.addPack(u, mv(d)) : Mi.styles[u] = W(W({}, Mi.styles[u] || {}), _), u === "fas" && rd("fa", d);
}
const {
  styles: xs,
  shims: Ay
} = Mi, u0 = Object.keys(wd), Oy = u0.reduce((u, d) => (u[d] = Object.keys(wd[d]), u), {});
let Ad = null, c0 = {}, f0 = {}, h0 = {}, d0 = {}, m0 = {};
function My(u) {
  return ~dy.indexOf(u);
}
function Cy(u, d) {
  const m = d.split("-"), p = m[0], _ = m.slice(1).join("-");
  return p === u && _ !== "" && !My(_) ? _ : null;
}
const p0 = () => {
  const u = (p) => Xh(xs, (_, x, E) => (_[E] = Xh(x, p, {}), _), {});
  c0 = u((p, _, x) => (_[3] && (p[_[3]] = x), _[2] && _[2].filter((Z) => typeof Z == "number").forEach((Z) => {
    p[Z.toString(16)] = x;
  }), p)), f0 = u((p, _, x) => (p[x] = x, _[2] && _[2].filter((Z) => typeof Z == "string").forEach((Z) => {
    p[Z] = x;
  }), p)), m0 = u((p, _, x) => {
    const E = _[2];
    return p[x] = x, E.forEach((Z) => {
      p[Z] = x;
    }), p;
  });
  const d = "far" in xs || gt.autoFetchSvg, m = Xh(Ay, (p, _) => {
    const x = _[0];
    let E = _[1];
    const Z = _[2];
    return E === "far" && !d && (E = "fas"), typeof x == "string" && (p.names[x] = {
      prefix: E,
      iconName: Z
    }), typeof x == "number" && (p.unicodes[x.toString(16)] = {
      prefix: E,
      iconName: Z
    }), p;
  }, {
    names: {},
    unicodes: {}
  });
  h0 = m.names, d0 = m.unicodes, Ad = pc(gt.styleDefault, {
    family: gt.familyDefault
  });
};
gy((u) => {
  Ad = pc(u.styleDefault, {
    family: gt.familyDefault
  });
});
p0();
function Od(u, d) {
  return (c0[u] || {})[d];
}
function Ny(u, d) {
  return (f0[u] || {})[d];
}
function jl(u, d) {
  return (m0[u] || {})[d];
}
function g0(u) {
  return h0[u] || {
    prefix: null,
    iconName: null
  };
}
function Ly(u) {
  const d = d0[u], m = Od("fas", u);
  return d || (m ? {
    prefix: "fas",
    iconName: m
  } : null) || {
    prefix: null,
    iconName: null
  };
}
function Ia() {
  return Ad;
}
const v0 = () => ({
  prefix: null,
  iconName: null,
  rest: []
});
function Dy(u) {
  let d = nn;
  const m = u0.reduce((p, _) => (p[_] = "".concat(gt.cssPrefix, "-").concat(_), p), {});
  return Fv.forEach((p) => {
    (u.includes(m[p]) || u.some((_) => Oy[p].includes(_))) && (d = p);
  }), d;
}
function pc(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    family: m = nn
  } = d, p = sy[m][u];
  if (m === dc && !u)
    return "fad";
  const _ = fv[m][u] || fv[m][p], x = u in Mi.styles ? u : null;
  return _ || x || null;
}
function Ry(u) {
  let d = [], m = null;
  return u.forEach((p) => {
    const _ = Cy(gt.cssPrefix, p);
    _ ? m = _ : p && d.push(p);
  }), {
    iconName: m,
    rest: d
  };
}
function pv(u) {
  return u.sort().filter((d, m, p) => p.indexOf(d) === m);
}
function gc(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    skipLookups: m = !1
  } = d;
  let p = null;
  const _ = td.concat(J1), x = pv(u.filter((T) => _.includes(T))), E = pv(u.filter((T) => !td.includes(T))), Z = x.filter((T) => (p = T, !Jv.includes(T))), [U = null] = Z, V = Dy(x), B = W(W({}, Ry(E)), {}, {
    prefix: pc(U, {
      family: V
    })
  });
  return W(W(W({}, B), Zy({
    values: u,
    family: V,
    styles: xs,
    config: gt,
    canonical: B,
    givenPrefix: p
  })), By(m, p, B));
}
function By(u, d, m) {
  let {
    prefix: p,
    iconName: _
  } = m;
  if (u || !p || !_)
    return {
      prefix: p,
      iconName: _
    };
  const x = d === "fa" ? g0(_) : {}, E = jl(p, _);
  return _ = x.iconName || E || _, p = x.prefix || p, p === "far" && !xs.far && xs.fas && !gt.autoFetchSvg && (p = "fas"), {
    prefix: p,
    iconName: _
  };
}
const jy = Fv.filter((u) => u !== nn || u !== dc), Uy = Object.keys($h).filter((u) => u !== nn).map((u) => Object.keys($h[u])).flat();
function Zy(u) {
  const {
    values: d,
    family: m,
    canonical: p,
    givenPrefix: _ = "",
    styles: x = {},
    config: E = {}
  } = u, Z = m === dc, U = d.includes("fa-duotone") || d.includes("fad"), V = E.familyDefault === "duotone", B = p.prefix === "fad" || p.prefix === "fa-duotone";
  if (!Z && (U || V || B) && (p.prefix = "fad"), (d.includes("fa-brands") || d.includes("fab")) && (p.prefix = "fab"), !p.prefix && jy.includes(m) && (Object.keys(x).find((k) => Uy.includes(k)) || E.autoFetchSvg)) {
    const k = q1.get(m).defaultShortPrefixId;
    p.prefix = k, p.iconName = jl(p.prefix, p.iconName) || p.iconName;
  }
  return (p.prefix === "fa" || _ === "fa") && (p.prefix = Ia() || "fas"), p;
}
class Hy {
  constructor() {
    this.definitions = {};
  }
  add() {
    for (var d = arguments.length, m = new Array(d), p = 0; p < d; p++)
      m[p] = arguments[p];
    const _ = m.reduce(this._pullDefinitions, {});
    Object.keys(_).forEach((x) => {
      this.definitions[x] = W(W({}, this.definitions[x] || {}), _[x]), rd(x, _[x]);
      const E = wd[nn][x];
      E && rd(E, _[x]), p0();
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
        prefix: x,
        iconName: E,
        icon: Z
      } = p[_], U = Z[2];
      d[x] || (d[x] = {}), U.length > 0 && U.forEach((V) => {
        typeof V == "string" && (d[x][V] = Z);
      }), d[x][E] = Z;
    }), d;
  }
}
let gv = [], Vo = {};
const Xo = {}, ky = Object.keys(Xo);
function Py(u, d) {
  let {
    mixoutsTo: m
  } = d;
  return gv = u, Vo = {}, Object.keys(Xo).forEach((p) => {
    ky.indexOf(p) === -1 && delete Xo[p];
  }), gv.forEach((p) => {
    const _ = p.mixout ? p.mixout() : {};
    if (Object.keys(_).forEach((x) => {
      typeof _[x] == "function" && (m[x] = _[x]), typeof _[x] == "object" && Object.keys(_[x]).forEach((E) => {
        m[x] || (m[x] = {}), m[x][E] = _[x][E];
      });
    }), p.hooks) {
      const x = p.hooks();
      Object.keys(x).forEach((E) => {
        Vo[E] || (Vo[E] = []), Vo[E].push(x[E]);
      });
    }
    p.provides && p.provides(Xo);
  }), m;
}
function sd(u, d) {
  for (var m = arguments.length, p = new Array(m > 2 ? m - 2 : 0), _ = 2; _ < m; _++)
    p[_ - 2] = arguments[_];
  return (Vo[u] || []).forEach((E) => {
    d = E.apply(null, [d, ...p]);
  }), d;
}
function Hl(u) {
  for (var d = arguments.length, m = new Array(d > 1 ? d - 1 : 0), p = 1; p < d; p++)
    m[p - 1] = arguments[p];
  (Vo[u] || []).forEach((x) => {
    x.apply(null, m);
  });
}
function Ka() {
  const u = arguments[0], d = Array.prototype.slice.call(arguments, 1);
  return Xo[u] ? Xo[u].apply(null, d) : void 0;
}
function ud(u) {
  u.prefix === "fa" && (u.prefix = "fas");
  let {
    iconName: d
  } = u;
  const m = u.prefix || Ia();
  if (d)
    return d = jl(m, d) || d, dv(_0.definitions, m, d) || dv(Mi.styles, m, d);
}
const _0 = new Hy(), qy = () => {
  gt.autoReplaceSvg = !1, gt.observeMutations = !1, Hl("noAuto");
}, Yy = {
  i2svg: function() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    return Fi ? (Hl("beforeI2svg", u), Ka("pseudoElements2svg", u), Ka("i2svg", u)) : Promise.reject(new Error("Operation requires a DOM of some kind."));
  },
  watch: function() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    const {
      autoReplaceSvgRoot: d
    } = u;
    gt.autoReplaceSvg === !1 && (gt.autoReplaceSvg = !0), gt.observeMutations = !0, wy(() => {
      Vy({
        autoReplaceSvgRoot: d
      }), Hl("watch", u);
    });
  }
}, Gy = {
  icon: (u) => {
    if (u === null)
      return null;
    if (typeof u == "object" && u.prefix && u.iconName)
      return {
        prefix: u.prefix,
        iconName: jl(u.prefix, u.iconName) || u.iconName
      };
    if (Array.isArray(u) && u.length === 2) {
      const d = u[1].indexOf("fa-") === 0 ? u[1].slice(3) : u[1], m = pc(u[0]);
      return {
        prefix: m,
        iconName: jl(m, d) || d
      };
    }
    if (typeof u == "string" && (u.indexOf("".concat(gt.cssPrefix, "-")) > -1 || u.match(uy))) {
      const d = gc(u.split(" "), {
        skipLookups: !0
      });
      return {
        prefix: d.prefix || Ia(),
        iconName: jl(d.prefix, d.iconName) || d.iconName
      };
    }
    if (typeof u == "string") {
      const d = Ia();
      return {
        prefix: d,
        iconName: jl(d, u) || u
      };
    }
  }
}, Dn = {
  noAuto: qy,
  config: gt,
  dom: Yy,
  parse: Gy,
  library: _0,
  findIconDefinition: ud,
  toHtml: Ts
}, Vy = function() {
  let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const {
    autoReplaceSvgRoot: d = pe
  } = u;
  (Object.keys(Mi.styles).length > 0 || gt.autoFetchSvg) && Fi && gt.autoReplaceSvg && Dn.dom.i2svg({
    node: d
  });
};
function vc(u, d) {
  return Object.defineProperty(u, "abstract", {
    get: d
  }), Object.defineProperty(u, "html", {
    get: function() {
      return u.abstract.map((m) => Ts(m));
    }
  }), Object.defineProperty(u, "node", {
    get: function() {
      if (!Fi) return;
      const m = pe.createElement("div");
      return m.innerHTML = u.html, m.children;
    }
  }), u;
}
function Xy(u) {
  let {
    children: d,
    main: m,
    mask: p,
    attributes: _,
    styles: x,
    transform: E
  } = u;
  if (Ed(E) && m.found && !p.found) {
    const {
      width: Z,
      height: U
    } = m, V = {
      x: Z / U / 2,
      y: 0.5
    };
    _.style = mc(W(W({}, x), {}, {
      "transform-origin": "".concat(V.x + E.x / 16, "em ").concat(V.y + E.y / 16, "em")
    }));
  }
  return [{
    tag: "svg",
    attributes: _,
    children: d
  }];
}
function Qy(u) {
  let {
    prefix: d,
    iconName: m,
    children: p,
    attributes: _,
    symbol: x
  } = u;
  const E = x === !0 ? "".concat(d, "-").concat(gt.cssPrefix, "-").concat(m) : x;
  return [{
    tag: "svg",
    attributes: {
      style: "display: none;"
    },
    children: [{
      tag: "symbol",
      attributes: W(W({}, _), {}, {
        id: E
      }),
      children: p
    }]
  }];
}
function Md(u) {
  const {
    icons: {
      main: d,
      mask: m
    },
    prefix: p,
    iconName: _,
    transform: x,
    symbol: E,
    title: Z,
    maskId: U,
    titleId: V,
    extra: B,
    watchable: T = !1
  } = u, {
    width: k,
    height: $
  } = m.found ? m : d, xt = Q1.includes(p), P = [gt.replacementClass, _ ? "".concat(gt.cssPrefix, "-").concat(_) : ""].filter((wt) => B.classes.indexOf(wt) === -1).filter((wt) => wt !== "" || !!wt).concat(B.classes).join(" ");
  let G = {
    children: [],
    attributes: W(W({}, B.attributes), {}, {
      "data-prefix": p,
      "data-icon": _,
      class: P,
      role: B.attributes.role || "img",
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 ".concat(k, " ").concat($)
    })
  };
  const ot = xt && !~B.classes.indexOf("fa-fw") ? {
    width: "".concat(k / $ * 16 * 0.0625, "em")
  } : {};
  T && (G.attributes[Zl] = ""), Z && (G.children.push({
    tag: "title",
    attributes: {
      id: G.attributes["aria-labelledby"] || "title-".concat(V || bs())
    },
    children: [Z]
  }), delete G.attributes.title);
  const K = W(W({}, G), {}, {
    prefix: p,
    iconName: _,
    main: d,
    mask: m,
    maskId: U,
    transform: x,
    symbol: E,
    styles: W(W({}, ot), B.styles)
  }), {
    children: rt,
    attributes: mt
  } = m.found && d.found ? Ka("generateAbstractMask", K) || {
    children: [],
    attributes: {}
  } : Ka("generateAbstractIcon", K) || {
    children: [],
    attributes: {}
  };
  return K.children = rt, K.attributes = mt, E ? Qy(K) : Xy(K);
}
function vv(u) {
  const {
    content: d,
    width: m,
    height: p,
    transform: _,
    title: x,
    extra: E,
    watchable: Z = !1
  } = u, U = W(W(W({}, E.attributes), x ? {
    title: x
  } : {}), {}, {
    class: E.classes.join(" ")
  });
  Z && (U[Zl] = "");
  const V = W({}, E.styles);
  Ed(_) && (V.transform = xy({
    transform: _,
    startCentered: !0,
    width: m,
    height: p
  }), V["-webkit-transform"] = V.transform);
  const B = mc(V);
  B.length > 0 && (U.style = B);
  const T = [];
  return T.push({
    tag: "span",
    attributes: U,
    children: [d]
  }), x && T.push({
    tag: "span",
    attributes: {
      class: "sr-only"
    },
    children: [x]
  }), T;
}
function Iy(u) {
  const {
    content: d,
    title: m,
    extra: p
  } = u, _ = W(W(W({}, p.attributes), m ? {
    title: m
  } : {}), {}, {
    class: p.classes.join(" ")
  }), x = mc(p.styles);
  x.length > 0 && (_.style = x);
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
  styles: Qh
} = Mi;
function cd(u) {
  const d = u[0], m = u[1], [p] = u.slice(4);
  let _ = null;
  return Array.isArray(p) ? _ = {
    tag: "g",
    attributes: {
      class: "".concat(gt.cssPrefix, "-").concat(Gh.GROUP)
    },
    children: [{
      tag: "path",
      attributes: {
        class: "".concat(gt.cssPrefix, "-").concat(Gh.SECONDARY),
        fill: "currentColor",
        d: p[0]
      }
    }, {
      tag: "path",
      attributes: {
        class: "".concat(gt.cssPrefix, "-").concat(Gh.PRIMARY),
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
const Ky = {
  found: !1,
  width: 512,
  height: 512
};
function Jy(u, d) {
  !e0 && !gt.showMissingIcons && u && console.error('Icon with name "'.concat(u, '" and prefix "').concat(d, '" is missing.'));
}
function fd(u, d) {
  let m = d;
  return d === "fa" && gt.styleDefault !== null && (d = Ia()), new Promise((p, _) => {
    if (m === "fa") {
      const x = g0(u) || {};
      u = x.iconName || u, d = x.prefix || d;
    }
    if (u && d && Qh[d] && Qh[d][u]) {
      const x = Qh[d][u];
      return p(cd(x));
    }
    Jy(u, d), p(W(W({}, Ky), {}, {
      icon: gt.showMissingIcons && u ? Ka("missingIconAbstract") || {} : {}
    }));
  });
}
const _v = () => {
}, hd = gt.measurePerformance && lc && lc.mark && lc.measure ? lc : {
  mark: _v,
  measure: _v
}, ps = 'FA "6.7.2"', Fy = (u) => (hd.mark("".concat(ps, " ").concat(u, " begins")), () => y0(u)), y0 = (u) => {
  hd.mark("".concat(ps, " ").concat(u, " ends")), hd.measure("".concat(ps, " ").concat(u), "".concat(ps, " ").concat(u, " begins"), "".concat(ps, " ").concat(u, " ends"));
};
var Cd = {
  begin: Fy,
  end: y0
};
const rc = () => {
};
function yv(u) {
  return typeof (u.getAttribute ? u.getAttribute(Zl) : null) == "string";
}
function Wy(u) {
  const d = u.getAttribute ? u.getAttribute(Sd) : null, m = u.getAttribute ? u.getAttribute(Td) : null;
  return d && m;
}
function $y(u) {
  return u && u.classList && u.classList.contains && u.classList.contains(gt.replacementClass);
}
function t2() {
  return gt.autoReplaceSvg === !0 ? sc.replace : sc[gt.autoReplaceSvg] || sc.replace;
}
function e2(u) {
  return pe.createElementNS("http://www.w3.org/2000/svg", u);
}
function n2(u) {
  return pe.createElement(u);
}
function b0(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    ceFn: m = u.tag === "svg" ? e2 : n2
  } = d;
  if (typeof u == "string")
    return pe.createTextNode(u);
  const p = m(u.tag);
  return Object.keys(u.attributes || []).forEach(function(x) {
    p.setAttribute(x, u.attributes[x]);
  }), (u.children || []).forEach(function(x) {
    p.appendChild(b0(x, {
      ceFn: m
    }));
  }), p;
}
function i2(u) {
  let d = " ".concat(u.outerHTML, " ");
  return d = "".concat(d, "Font Awesome fontawesome.com "), d;
}
const sc = {
  replace: function(u) {
    const d = u[0];
    if (d.parentNode)
      if (u[1].forEach((m) => {
        d.parentNode.insertBefore(b0(m), d);
      }), d.getAttribute(Zl) === null && gt.keepOriginalSource) {
        let m = pe.createComment(i2(d));
        d.parentNode.replaceChild(m, d);
      } else
        d.remove();
  },
  nest: function(u) {
    const d = u[0], m = u[1];
    if (~zd(d).indexOf(gt.replacementClass))
      return sc.replace(u);
    const p = new RegExp("".concat(gt.cssPrefix, "-.*"));
    if (delete m[0].attributes.id, m[0].attributes.class) {
      const x = m[0].attributes.class.split(" ").reduce((E, Z) => (Z === gt.replacementClass || Z.match(p) ? E.toSvg.push(Z) : E.toNode.push(Z), E), {
        toNode: [],
        toSvg: []
      });
      m[0].attributes.class = x.toSvg.join(" "), x.toNode.length === 0 ? d.removeAttribute("class") : d.setAttribute("class", x.toNode.join(" "));
    }
    const _ = m.map((x) => Ts(x)).join(`
`);
    d.setAttribute(Zl, ""), d.innerHTML = _;
  }
};
function bv(u) {
  u();
}
function x0(u, d) {
  const m = typeof d == "function" ? d : rc;
  if (u.length === 0)
    m();
  else {
    let p = bv;
    gt.mutateApproach === oy && (p = Qa.requestAnimationFrame || bv), p(() => {
      const _ = t2(), x = Cd.begin("mutate");
      u.map(_), x(), m();
    });
  }
}
let Nd = !1;
function S0() {
  Nd = !0;
}
function dd() {
  Nd = !1;
}
let fc = null;
function xv(u) {
  if (!rv || !gt.observeMutations)
    return;
  const {
    treeCallback: d = rc,
    nodeCallback: m = rc,
    pseudoElementsCallback: p = rc,
    observeMutationsRoot: _ = pe
  } = u;
  fc = new rv((x) => {
    if (Nd) return;
    const E = Ia();
    Jo(x).forEach((Z) => {
      if (Z.type === "childList" && Z.addedNodes.length > 0 && !yv(Z.addedNodes[0]) && (gt.searchPseudoElements && p(Z.target), d(Z.target)), Z.type === "attributes" && Z.target.parentNode && gt.searchPseudoElements && p(Z.target.parentNode), Z.type === "attributes" && yv(Z.target) && ~hy.indexOf(Z.attributeName))
        if (Z.attributeName === "class" && Wy(Z.target)) {
          const {
            prefix: U,
            iconName: V
          } = gc(zd(Z.target));
          Z.target.setAttribute(Sd, U || E), V && Z.target.setAttribute(Td, V);
        } else $y(Z.target) && m(Z.target);
    });
  }), Fi && fc.observe(_, {
    childList: !0,
    attributes: !0,
    characterData: !0,
    subtree: !0
  });
}
function a2() {
  fc && fc.disconnect();
}
function l2(u) {
  const d = u.getAttribute("style");
  let m = [];
  return d && (m = d.split(";").reduce((p, _) => {
    const x = _.split(":"), E = x[0], Z = x.slice(1);
    return E && Z.length > 0 && (p[E] = Z.join(":").trim()), p;
  }, {})), m;
}
function o2(u) {
  const d = u.getAttribute("data-prefix"), m = u.getAttribute("data-icon"), p = u.innerText !== void 0 ? u.innerText.trim() : "";
  let _ = gc(zd(u));
  return _.prefix || (_.prefix = Ia()), d && m && (_.prefix = d, _.iconName = m), _.iconName && _.prefix || (_.prefix && p.length > 0 && (_.iconName = Ny(_.prefix, u.innerText) || Od(_.prefix, od(u.innerText))), !_.iconName && gt.autoFetchSvg && u.firstChild && u.firstChild.nodeType === Node.TEXT_NODE && (_.iconName = u.firstChild.data)), _;
}
function r2(u) {
  const d = Jo(u.attributes).reduce((_, x) => (_.name !== "class" && _.name !== "style" && (_[x.name] = x.value), _), {}), m = u.getAttribute("title"), p = u.getAttribute("data-fa-title-id");
  return gt.autoA11y && (m ? d["aria-labelledby"] = "".concat(gt.replacementClass, "-title-").concat(p || bs()) : (d["aria-hidden"] = "true", d.focusable = "false")), d;
}
function s2() {
  return {
    iconName: null,
    title: null,
    titleId: null,
    prefix: null,
    transform: Oi,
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
function Sv(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
    styleParser: !0
  };
  const {
    iconName: m,
    prefix: p,
    rest: _
  } = o2(u), x = r2(u), E = sd("parseNodeAttributes", {}, u);
  let Z = d.styleParser ? l2(u) : [];
  return W({
    iconName: m,
    title: u.getAttribute("title"),
    titleId: u.getAttribute("data-fa-title-id"),
    prefix: p,
    transform: Oi,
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
  }, E);
}
const {
  styles: u2
} = Mi;
function T0(u) {
  const d = gt.autoReplaceSvg === "nest" ? Sv(u, {
    styleParser: !1
  }) : Sv(u);
  return ~d.extra.classes.indexOf(i0) ? Ka("generateLayersText", u, d) : Ka("generateSvgReplacementMutation", u, d);
}
function c2() {
  return [...G1, ...td];
}
function Tv(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
  if (!Fi) return Promise.resolve();
  const m = pe.documentElement.classList, p = (B) => m.add("".concat(cv, "-").concat(B)), _ = (B) => m.remove("".concat(cv, "-").concat(B)), x = gt.autoFetchSvg ? c2() : Jv.concat(Object.keys(u2));
  x.includes("fa") || x.push("fa");
  const E = [".".concat(i0, ":not([").concat(Zl, "])")].concat(x.map((B) => ".".concat(B, ":not([").concat(Zl, "])"))).join(", ");
  if (E.length === 0)
    return Promise.resolve();
  let Z = [];
  try {
    Z = Jo(u.querySelectorAll(E));
  } catch {
  }
  if (Z.length > 0)
    p("pending"), _("complete");
  else
    return Promise.resolve();
  const U = Cd.begin("onTree"), V = Z.reduce((B, T) => {
    try {
      const k = T0(T);
      k && B.push(k);
    } catch (k) {
      e0 || k.name === "MissingIcon" && console.error(k);
    }
    return B;
  }, []);
  return new Promise((B, T) => {
    Promise.all(V).then((k) => {
      x0(k, () => {
        p("active"), p("complete"), _("pending"), typeof d == "function" && d(), U(), B();
      });
    }).catch((k) => {
      U(), T(k);
    });
  });
}
function f2(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
  T0(u).then((m) => {
    m && x0([m], d);
  });
}
function h2(u) {
  return function(d) {
    let m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const p = (d || {}).icon ? d : ud(d || {});
    let {
      mask: _
    } = m;
    return _ && (_ = (_ || {}).icon ? _ : ud(_ || {})), u(p, W(W({}, m), {}, {
      mask: _
    }));
  };
}
const d2 = function(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    transform: m = Oi,
    symbol: p = !1,
    mask: _ = null,
    maskId: x = null,
    title: E = null,
    titleId: Z = null,
    classes: U = [],
    attributes: V = {},
    styles: B = {}
  } = d;
  if (!u) return;
  const {
    prefix: T,
    iconName: k,
    icon: $
  } = u;
  return vc(W({
    type: "icon"
  }, u), () => (Hl("beforeDOMElementCreation", {
    iconDefinition: u,
    params: d
  }), gt.autoA11y && (E ? V["aria-labelledby"] = "".concat(gt.replacementClass, "-title-").concat(Z || bs()) : (V["aria-hidden"] = "true", V.focusable = "false")), Md({
    icons: {
      main: cd($),
      mask: _ ? cd(_.icon) : {
        found: !1,
        width: null,
        height: null,
        icon: {}
      }
    },
    prefix: T,
    iconName: k,
    transform: W(W({}, Oi), m),
    symbol: p,
    title: E,
    maskId: x,
    titleId: Z,
    extra: {
      attributes: V,
      styles: B,
      classes: U
    }
  })));
};
var m2 = {
  mixout() {
    return {
      icon: h2(d2)
    };
  },
  hooks() {
    return {
      mutationObserverCallbacks(u) {
        return u.treeCallback = Tv, u.nodeCallback = f2, u;
      }
    };
  },
  provides(u) {
    u.i2svg = function(d) {
      const {
        node: m = pe,
        callback: p = () => {
        }
      } = d;
      return Tv(m, p);
    }, u.generateSvgReplacementMutation = function(d, m) {
      const {
        iconName: p,
        title: _,
        titleId: x,
        prefix: E,
        transform: Z,
        symbol: U,
        mask: V,
        maskId: B,
        extra: T
      } = m;
      return new Promise((k, $) => {
        Promise.all([fd(p, E), V.iconName ? fd(V.iconName, V.prefix) : Promise.resolve({
          found: !1,
          width: 512,
          height: 512,
          icon: {}
        })]).then((xt) => {
          let [P, G] = xt;
          k([d, Md({
            icons: {
              main: P,
              mask: G
            },
            prefix: E,
            iconName: p,
            transform: Z,
            symbol: U,
            maskId: B,
            title: _,
            titleId: x,
            extra: T,
            watchable: !0
          })]);
        }).catch($);
      });
    }, u.generateAbstractIcon = function(d) {
      let {
        children: m,
        attributes: p,
        main: _,
        transform: x,
        styles: E
      } = d;
      const Z = mc(E);
      Z.length > 0 && (p.style = Z);
      let U;
      return Ed(x) && (U = Ka("generateAbstractTransformGrouping", {
        main: _,
        transform: x,
        containerWidth: _.width,
        iconWidth: _.width
      })), m.push(U || _.icon), {
        children: m,
        attributes: p
      };
    };
  }
}, p2 = {
  mixout() {
    return {
      layer(u) {
        let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          classes: m = []
        } = d;
        return vc({
          type: "layer"
        }, () => {
          Hl("beforeDOMElementCreation", {
            assembler: u,
            params: d
          });
          let p = [];
          return u((_) => {
            Array.isArray(_) ? _.map((x) => {
              p = p.concat(x.abstract);
            }) : p = p.concat(_.abstract);
          }), [{
            tag: "span",
            attributes: {
              class: ["".concat(gt.cssPrefix, "-layers"), ...m].join(" ")
            },
            children: p
          }];
        });
      }
    };
  }
}, g2 = {
  mixout() {
    return {
      counter(u) {
        let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          title: m = null,
          classes: p = [],
          attributes: _ = {},
          styles: x = {}
        } = d;
        return vc({
          type: "counter",
          content: u
        }, () => (Hl("beforeDOMElementCreation", {
          content: u,
          params: d
        }), Iy({
          content: u.toString(),
          title: m,
          extra: {
            attributes: _,
            styles: x,
            classes: ["".concat(gt.cssPrefix, "-layers-counter"), ...p]
          }
        })));
      }
    };
  }
}, v2 = {
  mixout() {
    return {
      text(u) {
        let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const {
          transform: m = Oi,
          title: p = null,
          classes: _ = [],
          attributes: x = {},
          styles: E = {}
        } = d;
        return vc({
          type: "text",
          content: u
        }, () => (Hl("beforeDOMElementCreation", {
          content: u,
          params: d
        }), vv({
          content: u,
          transform: W(W({}, Oi), m),
          title: p,
          extra: {
            attributes: x,
            styles: E,
            classes: ["".concat(gt.cssPrefix, "-layers-text"), ..._]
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
        extra: x
      } = m;
      let E = null, Z = null;
      if (Iv) {
        const U = parseInt(getComputedStyle(d).fontSize, 10), V = d.getBoundingClientRect();
        E = V.width / U, Z = V.height / U;
      }
      return gt.autoA11y && !p && (x.attributes["aria-hidden"] = "true"), Promise.resolve([d, vv({
        content: d.innerHTML,
        width: E,
        height: Z,
        transform: _,
        title: p,
        extra: x,
        watchable: !0
      })]);
    };
  }
};
const _2 = new RegExp('"', "ug"), wv = [1105920, 1112319], zv = W(W(W(W({}, {
  FontAwesome: {
    normal: "fas",
    400: "fas"
  }
}), P1), ay), F1), md = Object.keys(zv).reduce((u, d) => (u[d.toLowerCase()] = zv[d], u), {}), y2 = Object.keys(md).reduce((u, d) => {
  const m = md[d];
  return u[d] = m[900] || [...Object.entries(m)][0][1], u;
}, {});
function b2(u) {
  const d = u.replace(_2, ""), m = Ey(d, 0), p = m >= wv[0] && m <= wv[1], _ = d.length === 2 ? d[0] === d[1] : !1;
  return {
    value: od(_ ? d[0] : d),
    isSecondary: p || _
  };
}
function x2(u, d) {
  const m = u.replace(/^['"]|['"]$/g, "").toLowerCase(), p = parseInt(d), _ = isNaN(p) ? "normal" : p;
  return (md[m] || {})[_] || y2[m];
}
function Ev(u, d) {
  const m = "".concat(ly).concat(d.replace(":", "-"));
  return new Promise((p, _) => {
    if (u.getAttribute(m) !== null)
      return p();
    const E = Jo(u.children).filter((k) => k.getAttribute(nd) === d)[0], Z = Qa.getComputedStyle(u, d), U = Z.getPropertyValue("font-family"), V = U.match(cy), B = Z.getPropertyValue("font-weight"), T = Z.getPropertyValue("content");
    if (E && !V)
      return u.removeChild(E), p();
    if (V && T !== "none" && T !== "") {
      const k = Z.getPropertyValue("content");
      let $ = x2(U, B);
      const {
        value: xt,
        isSecondary: P
      } = b2(k), G = V[0].startsWith("FontAwesome");
      let ot = Od($, xt), K = ot;
      if (G) {
        const rt = Ly(xt);
        rt.iconName && rt.prefix && (ot = rt.iconName, $ = rt.prefix);
      }
      if (ot && !P && (!E || E.getAttribute(Sd) !== $ || E.getAttribute(Td) !== K)) {
        u.setAttribute(m, K), E && u.removeChild(E);
        const rt = s2(), {
          extra: mt
        } = rt;
        mt.attributes[nd] = d, fd(ot, $).then((wt) => {
          const X = Md(W(W({}, rt), {}, {
            icons: {
              main: wt,
              mask: v0()
            },
            prefix: $,
            iconName: K,
            extra: mt,
            watchable: !0
          })), Q = pe.createElementNS("http://www.w3.org/2000/svg", "svg");
          d === "::before" ? u.insertBefore(Q, u.firstChild) : u.appendChild(Q), Q.outerHTML = X.map((at) => Ts(at)).join(`
`), u.removeAttribute(m), p();
        }).catch(_);
      } else
        p();
    } else
      p();
  });
}
function S2(u) {
  return Promise.all([Ev(u, "::before"), Ev(u, "::after")]);
}
function T2(u) {
  return u.parentNode !== document.head && !~ry.indexOf(u.tagName.toUpperCase()) && !u.getAttribute(nd) && (!u.parentNode || u.parentNode.tagName !== "svg");
}
function Av(u) {
  if (Fi)
    return new Promise((d, m) => {
      const p = Jo(u.querySelectorAll("*")).filter(T2).map(S2), _ = Cd.begin("searchPseudoElements");
      S0(), Promise.all(p).then(() => {
        _(), dd(), d();
      }).catch(() => {
        _(), dd(), m();
      });
    });
}
var w2 = {
  hooks() {
    return {
      mutationObserverCallbacks(u) {
        return u.pseudoElementsCallback = Av, u;
      }
    };
  },
  provides(u) {
    u.pseudoElements2svg = function(d) {
      const {
        node: m = pe
      } = d;
      gt.searchPseudoElements && Av(m);
    };
  }
};
let Ov = !1;
var z2 = {
  mixout() {
    return {
      dom: {
        unwatch() {
          S0(), Ov = !0;
        }
      }
    };
  },
  hooks() {
    return {
      bootstrap() {
        xv(sd("mutationObserverCallbacks", {}));
      },
      noAuto() {
        a2();
      },
      watch(u) {
        const {
          observeMutationsRoot: d
        } = u;
        Ov ? dd() : xv(sd("mutationObserverCallbacks", {
          observeMutationsRoot: d
        }));
      }
    };
  }
};
const Mv = (u) => {
  let d = {
    size: 16,
    x: 0,
    y: 0,
    flipX: !1,
    flipY: !1,
    rotate: 0
  };
  return u.toLowerCase().split(" ").reduce((m, p) => {
    const _ = p.toLowerCase().split("-"), x = _[0];
    let E = _.slice(1).join("-");
    if (x && E === "h")
      return m.flipX = !0, m;
    if (x && E === "v")
      return m.flipY = !0, m;
    if (E = parseFloat(E), isNaN(E))
      return m;
    switch (x) {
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
var E2 = {
  mixout() {
    return {
      parse: {
        transform: (u) => Mv(u)
      }
    };
  },
  hooks() {
    return {
      parseNodeAttributes(u, d) {
        const m = d.getAttribute("data-fa-transform");
        return m && (u.transform = Mv(m)), u;
      }
    };
  },
  provides(u) {
    u.generateAbstractTransformGrouping = function(d) {
      let {
        main: m,
        transform: p,
        containerWidth: _,
        iconWidth: x
      } = d;
      const E = {
        transform: "translate(".concat(_ / 2, " 256)")
      }, Z = "translate(".concat(p.x * 32, ", ").concat(p.y * 32, ") "), U = "scale(".concat(p.size / 16 * (p.flipX ? -1 : 1), ", ").concat(p.size / 16 * (p.flipY ? -1 : 1), ") "), V = "rotate(".concat(p.rotate, " 0 0)"), B = {
        transform: "".concat(Z, " ").concat(U, " ").concat(V)
      }, T = {
        transform: "translate(".concat(x / 2 * -1, " -256)")
      }, k = {
        outer: E,
        inner: B,
        path: T
      };
      return {
        tag: "g",
        attributes: W({}, k.outer),
        children: [{
          tag: "g",
          attributes: W({}, k.inner),
          children: [{
            tag: m.icon.tag,
            children: m.icon.children,
            attributes: W(W({}, m.icon.attributes), k.path)
          }]
        }]
      };
    };
  }
};
const Ih = {
  x: 0,
  y: 0,
  width: "100%",
  height: "100%"
};
function Cv(u) {
  let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  return u.attributes && (u.attributes.fill || d) && (u.attributes.fill = "black"), u;
}
function A2(u) {
  return u.tag === "g" ? u.children : [u];
}
var O2 = {
  hooks() {
    return {
      parseNodeAttributes(u, d) {
        const m = d.getAttribute("data-fa-mask"), p = m ? gc(m.split(" ").map((_) => _.trim())) : v0();
        return p.prefix || (p.prefix = Ia()), u.mask = p, u.maskId = d.getAttribute("data-fa-mask-id"), u;
      }
    };
  },
  provides(u) {
    u.generateAbstractMask = function(d) {
      let {
        children: m,
        attributes: p,
        main: _,
        mask: x,
        maskId: E,
        transform: Z
      } = d;
      const {
        width: U,
        icon: V
      } = _, {
        width: B,
        icon: T
      } = x, k = by({
        transform: Z,
        containerWidth: B,
        iconWidth: U
      }), $ = {
        tag: "rect",
        attributes: W(W({}, Ih), {}, {
          fill: "white"
        })
      }, xt = V.children ? {
        children: V.children.map(Cv)
      } : {}, P = {
        tag: "g",
        attributes: W({}, k.inner),
        children: [Cv(W({
          tag: V.tag,
          attributes: W(W({}, V.attributes), k.path)
        }, xt))]
      }, G = {
        tag: "g",
        attributes: W({}, k.outer),
        children: [P]
      }, ot = "mask-".concat(E || bs()), K = "clip-".concat(E || bs()), rt = {
        tag: "mask",
        attributes: W(W({}, Ih), {}, {
          id: ot,
          maskUnits: "userSpaceOnUse",
          maskContentUnits: "userSpaceOnUse"
        }),
        children: [$, G]
      }, mt = {
        tag: "defs",
        children: [{
          tag: "clipPath",
          attributes: {
            id: K
          },
          children: A2(T)
        }, rt]
      };
      return m.push(mt, {
        tag: "rect",
        attributes: W({
          fill: "currentColor",
          "clip-path": "url(#".concat(K, ")"),
          mask: "url(#".concat(ot, ")")
        }, Ih)
      }), {
        children: m,
        attributes: p
      };
    };
  }
}, M2 = {
  provides(u) {
    let d = !1;
    Qa.matchMedia && (d = Qa.matchMedia("(prefers-reduced-motion: reduce)").matches), u.missingIconAbstract = function() {
      const m = [], p = {
        fill: "currentColor"
      }, _ = {
        attributeType: "XML",
        repeatCount: "indefinite",
        dur: "2s"
      };
      m.push({
        tag: "path",
        attributes: W(W({}, p), {}, {
          d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
        })
      });
      const x = W(W({}, _), {}, {
        attributeName: "opacity"
      }), E = {
        tag: "circle",
        attributes: W(W({}, p), {}, {
          cx: "256",
          cy: "364",
          r: "28"
        }),
        children: []
      };
      return d || E.children.push({
        tag: "animate",
        attributes: W(W({}, _), {}, {
          attributeName: "r",
          values: "28;14;28;28;14;28;"
        })
      }, {
        tag: "animate",
        attributes: W(W({}, x), {}, {
          values: "1;0;1;1;0;1;"
        })
      }), m.push(E), m.push({
        tag: "path",
        attributes: W(W({}, p), {}, {
          opacity: "1",
          d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
        }),
        children: d ? [] : [{
          tag: "animate",
          attributes: W(W({}, x), {}, {
            values: "1;0;0;0;0;1;"
          })
        }]
      }), d || m.push({
        tag: "path",
        attributes: W(W({}, p), {}, {
          opacity: "0",
          d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
        }),
        children: [{
          tag: "animate",
          attributes: W(W({}, x), {}, {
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
}, C2 = {
  hooks() {
    return {
      parseNodeAttributes(u, d) {
        const m = d.getAttribute("data-fa-symbol"), p = m === null ? !1 : m === "" ? !0 : m;
        return u.symbol = p, u;
      }
    };
  }
}, N2 = [Ty, m2, p2, g2, v2, w2, z2, E2, O2, M2, C2];
Py(N2, {
  mixoutsTo: Dn
});
Dn.noAuto;
const L2 = Dn.config;
Dn.library;
const D2 = Dn.dom, pd = Dn.parse;
Dn.findIconDefinition;
Dn.toHtml;
const R2 = Dn.icon;
Dn.layer;
Dn.text;
Dn.counter;
var dt = bd();
const w0 = /* @__PURE__ */ yd(dt);
var Kh = { exports: {} }, Jh, Nv;
function B2() {
  if (Nv) return Jh;
  Nv = 1;
  var u = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Jh = u, Jh;
}
var Fh, Lv;
function j2() {
  if (Lv) return Fh;
  Lv = 1;
  var u = /* @__PURE__ */ B2();
  function d() {
  }
  function m() {
  }
  return m.resetWarningCache = d, Fh = function() {
    function p(E, Z, U, V, B, T) {
      if (T !== u) {
        var k = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw k.name = "Invariant Violation", k;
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
      checkPropTypes: m,
      resetWarningCache: d
    };
    return x.PropTypes = x, x;
  }, Fh;
}
var Dv;
function U2() {
  return Dv || (Dv = 1, Kh.exports = /* @__PURE__ */ j2()()), Kh.exports;
}
var Z2 = /* @__PURE__ */ U2();
const Pt = /* @__PURE__ */ yd(Z2);
function gd(u, d) {
  (d == null || d > u.length) && (d = u.length);
  for (var m = 0, p = Array(d); m < d; m++) p[m] = u[m];
  return p;
}
function H2(u) {
  if (Array.isArray(u)) return u;
}
function k2(u) {
  if (Array.isArray(u)) return gd(u);
}
function Xa(u, d, m) {
  return (d = I2(d)) in u ? Object.defineProperty(u, d, {
    value: m,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : u[d] = m, u;
}
function P2(u) {
  if (typeof Symbol < "u" && u[Symbol.iterator] != null || u["@@iterator"] != null) return Array.from(u);
}
function q2(u, d) {
  var m = u == null ? null : typeof Symbol < "u" && u[Symbol.iterator] || u["@@iterator"];
  if (m != null) {
    var p, _, x, E, Z = [], U = !0, V = !1;
    try {
      if (x = (m = m.call(u)).next, d !== 0) for (; !(U = (p = x.call(m)).done) && (Z.push(p.value), Z.length !== d); U = !0) ;
    } catch (B) {
      V = !0, _ = B;
    } finally {
      try {
        if (!U && m.return != null && (E = m.return(), Object(E) !== E)) return;
      } finally {
        if (V) throw _;
      }
    }
    return Z;
  }
}
function Y2() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function G2() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Rv(u, d) {
  var m = Object.keys(u);
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(u);
    d && (p = p.filter(function(_) {
      return Object.getOwnPropertyDescriptor(u, _).enumerable;
    })), m.push.apply(m, p);
  }
  return m;
}
function Ai(u) {
  for (var d = 1; d < arguments.length; d++) {
    var m = arguments[d] != null ? arguments[d] : {};
    d % 2 ? Rv(Object(m), !0).forEach(function(p) {
      Xa(u, p, m[p]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(u, Object.getOwnPropertyDescriptors(m)) : Rv(Object(m)).forEach(function(p) {
      Object.defineProperty(u, p, Object.getOwnPropertyDescriptor(m, p));
    });
  }
  return u;
}
function V2(u, d) {
  if (u == null) return {};
  var m, p, _ = X2(u, d);
  if (Object.getOwnPropertySymbols) {
    var x = Object.getOwnPropertySymbols(u);
    for (p = 0; p < x.length; p++) m = x[p], d.indexOf(m) === -1 && {}.propertyIsEnumerable.call(u, m) && (_[m] = u[m]);
  }
  return _;
}
function X2(u, d) {
  if (u == null) return {};
  var m = {};
  for (var p in u) if ({}.hasOwnProperty.call(u, p)) {
    if (d.indexOf(p) !== -1) continue;
    m[p] = u[p];
  }
  return m;
}
function Bv(u, d) {
  return H2(u) || q2(u, d) || z0(u, d) || Y2();
}
function vd(u) {
  return k2(u) || P2(u) || z0(u) || G2();
}
function Q2(u, d) {
  if (typeof u != "object" || !u) return u;
  var m = u[Symbol.toPrimitive];
  if (m !== void 0) {
    var p = m.call(u, d);
    if (typeof p != "object") return p;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (d === "string" ? String : Number)(u);
}
function I2(u) {
  var d = Q2(u, "string");
  return typeof d == "symbol" ? d : d + "";
}
function hc(u) {
  "@babel/helpers - typeof";
  return hc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(d) {
    return typeof d;
  } : function(d) {
    return d && typeof Symbol == "function" && d.constructor === Symbol && d !== Symbol.prototype ? "symbol" : typeof d;
  }, hc(u);
}
function z0(u, d) {
  if (u) {
    if (typeof u == "string") return gd(u, d);
    var m = {}.toString.call(u).slice(8, -1);
    return m === "Object" && u.constructor && (m = u.constructor.name), m === "Map" || m === "Set" ? Array.from(u) : m === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(m) ? gd(u, d) : void 0;
  }
}
var K2 = "7.0.0", _d;
try {
  var J2 = require("@fortawesome/fontawesome-svg-core/package.json");
  _d = J2.version;
} catch {
  _d = typeof process < "u" && process.env.FA_VERSION || "7.0.0";
}
function F2(u) {
  var d = u.beat, m = u.fade, p = u.beatFade, _ = u.bounce, x = u.shake, E = u.flash, Z = u.spin, U = u.spinPulse, V = u.spinReverse, B = u.pulse, T = u.fixedWidth, k = u.inverse, $ = u.border, xt = u.listItem, P = u.flip, G = u.size, ot = u.rotation, K = u.pull, rt = u.swapOpacity, mt = u.rotateBy, wt = u.widthAuto, X = W2(_d, K2), Q = Xa(Xa(Xa(Xa(Xa(Xa({
    "fa-beat": d,
    "fa-fade": m,
    "fa-beat-fade": p,
    "fa-bounce": _,
    "fa-shake": x,
    "fa-flash": E,
    "fa-spin": Z,
    "fa-spin-reverse": V,
    "fa-spin-pulse": U,
    "fa-pulse": B,
    "fa-fw": T,
    "fa-inverse": k,
    "fa-border": $,
    "fa-li": xt,
    "fa-flip": P === !0,
    "fa-flip-horizontal": P === "horizontal" || P === "both",
    "fa-flip-vertical": P === "vertical" || P === "both"
  }, "fa-".concat(G), typeof G < "u" && G !== null), "fa-rotate-".concat(ot), typeof ot < "u" && ot !== null && ot !== 0), "fa-pull-".concat(K), typeof K < "u" && K !== null), "fa-swap-opacity", rt), "fa-rotate-by", X && mt), "fa-width-auto", X && wt);
  return Object.keys(Q).map(function(at) {
    return Q[at] ? at : null;
  }).filter(function(at) {
    return at;
  });
}
function W2(u, d) {
  for (var m = u.split("-"), p = Bv(m, 2), _ = p[0], x = p[1], E = d.split("-"), Z = Bv(E, 2), U = Z[0], V = Z[1], B = _.split("."), T = U.split("."), k = 0; k < Math.max(B.length, T.length); k++) {
    var $ = B[k] || "0", xt = T[k] || "0", P = parseInt($, 10), G = parseInt(xt, 10);
    if (P !== G)
      return P > G;
  }
  for (var ot = 0; ot < Math.max(B.length, T.length); ot++) {
    var K = B[ot] || "0", rt = T[ot] || "0";
    if (K !== rt && K.length !== rt.length)
      return K.length < rt.length;
  }
  return !(x && !V);
}
function $2(u) {
  return u = u - 0, u === u;
}
function E0(u) {
  return $2(u) ? u : (u = u.replace(/[\-_\s]+(.)?/g, function(d, m) {
    return m ? m.toUpperCase() : "";
  }), u.substr(0, 1).toLowerCase() + u.substr(1));
}
var tb = ["style"];
function eb(u) {
  return u.charAt(0).toUpperCase() + u.slice(1);
}
function nb(u) {
  return u.split(";").map(function(d) {
    return d.trim();
  }).filter(function(d) {
    return d;
  }).reduce(function(d, m) {
    var p = m.indexOf(":"), _ = E0(m.slice(0, p)), x = m.slice(p + 1).trim();
    return _.startsWith("webkit") ? d[eb(_)] = x : d[_] = x, d;
  }, {});
}
function A0(u, d) {
  var m = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  if (typeof d == "string")
    return d;
  var p = (d.children || []).map(function(U) {
    return A0(u, U);
  }), _ = Object.keys(d.attributes || {}).reduce(function(U, V) {
    var B = d.attributes[V];
    switch (V) {
      case "class":
        U.attrs.className = B, delete d.attributes.class;
        break;
      case "style":
        U.attrs.style = nb(B);
        break;
      default:
        V.indexOf("aria-") === 0 || V.indexOf("data-") === 0 ? U.attrs[V.toLowerCase()] = B : U.attrs[E0(V)] = B;
    }
    return U;
  }, {
    attrs: {}
  }), x = m.style, E = x === void 0 ? {} : x, Z = V2(m, tb);
  return _.attrs.style = Ai(Ai({}, _.attrs.style), E), u.apply(void 0, [d.tag, Ai(Ai({}, _.attrs), Z)].concat(vd(p)));
}
var O0 = !1;
try {
  O0 = !0;
} catch {
}
function ib() {
  if (!O0 && console && typeof console.error == "function") {
    var u;
    (u = console).error.apply(u, arguments);
  }
}
function jv(u) {
  if (u && hc(u) === "object" && u.prefix && u.iconName && u.icon)
    return u;
  if (pd.icon)
    return pd.icon(u);
  if (u === null)
    return null;
  if (u && hc(u) === "object" && u.prefix && u.iconName)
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
function Wh(u, d) {
  return Array.isArray(d) && d.length > 0 || !Array.isArray(d) && d ? Xa({}, u, d) : {};
}
var Uv = {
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
}, re = /* @__PURE__ */ w0.forwardRef(function(u, d) {
  var m = Ai(Ai({}, Uv), u), p = m.icon, _ = m.mask, x = m.symbol, E = m.className, Z = m.title, U = m.titleId, V = m.maskId, B = jv(p), T = Wh("classes", [].concat(vd(F2(m)), vd((E || "").split(" ")))), k = Wh("transform", typeof m.transform == "string" ? pd.transform(m.transform) : m.transform), $ = Wh("mask", jv(_)), xt = R2(B, Ai(Ai(Ai(Ai({}, T), k), $), {}, {
    symbol: x,
    title: Z,
    titleId: U,
    maskId: V
  }));
  if (!xt)
    return ib("Could not find icon", B), null;
  var P = xt.abstract, G = {
    ref: d
  };
  return Object.keys(m).forEach(function(ot) {
    Uv.hasOwnProperty(ot) || (G[ot] = m[ot]);
  }), ab(P[0], G);
});
re.displayName = "FontAwesomeIcon";
re.propTypes = {
  beat: Pt.bool,
  border: Pt.bool,
  beatFade: Pt.bool,
  bounce: Pt.bool,
  className: Pt.string,
  fade: Pt.bool,
  flash: Pt.bool,
  mask: Pt.oneOfType([Pt.object, Pt.array, Pt.string]),
  maskId: Pt.string,
  // the fixedWidth property has been deprecated as of version 7
  fixedWidth: Pt.bool,
  inverse: Pt.bool,
  flip: Pt.oneOf([!0, !1, "horizontal", "vertical", "both"]),
  icon: Pt.oneOfType([Pt.object, Pt.array, Pt.string]),
  listItem: Pt.bool,
  pull: Pt.oneOf(["right", "left"]),
  pulse: Pt.bool,
  rotation: Pt.oneOf([0, 90, 180, 270]),
  rotateBy: Pt.bool,
  shake: Pt.bool,
  size: Pt.oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
  spin: Pt.bool,
  spinPulse: Pt.bool,
  spinReverse: Pt.bool,
  symbol: Pt.oneOfType([Pt.bool, Pt.string]),
  title: Pt.string,
  titleId: Pt.string,
  transform: Pt.oneOfType([Pt.string, Pt.object]),
  swapOpacity: Pt.bool,
  widthAuto: Pt.bool
};
var ab = A0.bind(null, w0.createElement);
/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */
const lb = {
  prefix: "fas",
  iconName: "right-from-bracket",
  icon: [512, 512, ["sign-out-alt"], "f2f5", "M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"]
}, ob = {
  prefix: "fas",
  iconName: "bars",
  icon: [448, 512, ["navicon"], "f0c9", "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"]
}, rb = {
  prefix: "fas",
  iconName: "users",
  icon: [640, 512, [], "f0c0", "M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192l42.7 0c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0L21.3 320C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7l42.7 0C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3l-213.3 0zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352l117.3 0C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7l-330.7 0c-14.7 0-26.7-11.9-26.7-26.7z"]
}, sb = {
  prefix: "fas",
  iconName: "right-to-bracket",
  icon: [512, 512, ["sign-in-alt"], "f2f6", "M217.9 105.9L340.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L217.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1L32 320c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM352 416l64 0c17.7 0 32-14.3 32-32l0-256c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0c53 0 96 43 96 96l0 256c0 53-43 96-96 96l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"]
}, ub = {
  prefix: "fas",
  iconName: "person-walking",
  icon: [320, 512, [128694, "walking"], "f554", "M160 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM126.5 199.3c-1 .4-1.9 .8-2.9 1.2l-8 3.5c-16.4 7.3-29 21.2-34.7 38.2l-2.6 7.8c-5.6 16.8-23.7 25.8-40.5 20.2s-25.8-23.7-20.2-40.5l2.6-7.8c11.4-34.1 36.6-61.9 69.4-76.5l8-3.5c20.8-9.2 43.3-14 66.1-14c44.6 0 84.8 26.8 101.9 67.9L281 232.7l21.4 10.7c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3L247 287.3c-10.3-5.2-18.4-13.8-22.8-24.5l-9.6-23-19.3 65.5 49.5 54c5.4 5.9 9.2 13 11.2 20.8l23 92.1c4.3 17.1-6.1 34.5-23.3 38.8s-34.5-6.1-38.8-23.3l-22-88.1-70.7-77.1c-14.8-16.1-20.3-38.6-14.7-59.7l16.9-63.5zM68.7 398l25-62.4c2.1 3 4.5 5.8 7 8.6l40.7 44.4-14.5 36.2c-2.4 6-6 11.5-10.6 16.1L54.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L68.7 398z"]
}, cb = {
  prefix: "fas",
  iconName: "map-location-dot",
  icon: [576, 512, ["map-marked-alt"], "f5a0", "M408 120c0 54.6-73.1 151.9-105.2 192c-7.7 9.6-22 9.6-29.6 0C241.1 271.9 168 174.6 168 120C168 53.7 221.7 0 288 0s120 53.7 120 120zm8 80.4c3.5-6.9 6.7-13.8 9.6-20.6c.5-1.2 1-2.5 1.5-3.7l116-46.4C558.9 123.4 576 135 576 152l0 270.8c0 9.8-6 18.6-15.1 22.3L416 503l0-302.6zM137.6 138.3c2.4 14.1 7.2 28.3 12.8 41.5c2.9 6.8 6.1 13.7 9.6 20.6l0 251.4L32.9 502.7C17.1 509 0 497.4 0 480.4L0 209.6c0-9.8 6-18.6 15.1-22.3l122.6-49zM327.8 332c13.9-17.4 35.7-45.7 56.2-77l0 249.3L192 449.4 192 255c20.5 31.3 42.3 59.6 56.2 77c20.5 25.6 59.1 25.6 79.6 0zM288 152a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"]
}, fb = {
  prefix: "fas",
  iconName: "handshake",
  icon: [640, 512, [], "f2b5", "M323.4 85.2l-96.8 78.4c-16.1 13-19.2 36.4-7 53.1c12.9 17.8 38 21.3 55.3 7.8l99.3-77.2c7-5.4 17-4.2 22.5 2.8s4.2 17-2.8 22.5l-20.9 16.2L512 316.8 512 128l-.7 0-3.9-2.5L434.8 79c-15.3-9.8-33.2-15-51.4-15c-21.8 0-43 7.5-60 21.2zm22.8 124.4l-51.7 40.2C263 274.4 217.3 268 193.7 235.6c-22.2-30.5-16.6-73.1 12.7-96.8l83.2-67.3c-11.6-4.9-24.1-7.4-36.8-7.4C234 64 215.7 69.6 200 80l-72 48 0 224 28.2 0 91.4 83.4c19.6 17.9 49.9 16.5 67.8-3.1c5.5-6.1 9.2-13.2 11.1-20.6l17 15.6c19.5 17.9 49.9 16.6 67.8-2.9c4.5-4.9 7.8-10.6 9.9-16.5c19.4 13 45.8 10.3 62.1-7.5c17.9-19.5 16.6-49.9-2.9-67.8l-134.2-123zM16 128c-8.8 0-16 7.2-16 16L0 352c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32l0-224-80 0zM48 320a16 16 0 1 1 0 32 16 16 0 1 1 0-32zM544 128l0 224c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32l0-208c0-8.8-7.2-16-16-16l-80 0zm32 208a16 16 0 1 1 32 0 16 16 0 1 1 -32 0z"]
}, hb = {
  prefix: "fas",
  iconName: "pause",
  icon: [320, 512, [9208], "f04c", "M48 64C21.5 64 0 85.5 0 112L0 400c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48L48 64zm192 0c-26.5 0-48 21.5-48 48l0 288c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48l-32 0z"]
}, db = {
  prefix: "fas",
  iconName: "arrows-rotate",
  icon: [512, 512, [128472, "refresh", "sync"], "f021", "M105.1 202.6c7.7-21.8 20.2-42.3 37.8-59.8c62.5-62.5 163.8-62.5 226.3 0L386.3 160 352 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l111.5 0c0 0 0 0 0 0l.4 0c17.7 0 32-14.3 32-32l0-112c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 35.2L414.4 97.6c-87.5-87.5-229.3-87.5-316.8 0C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5zM39 289.3c-5 1.5-9.8 4.2-13.7 8.2c-4 4-6.7 8.8-8.1 14c-.3 1.2-.6 2.5-.8 3.8c-.3 1.7-.4 3.4-.4 5.1L16 432c0 17.7 14.3 32 32 32s32-14.3 32-32l0-35.1 17.6 17.5c0 0 0 0 0 0c87.5 87.4 229.3 87.4 316.7 0c24.4-24.4 42.1-53.1 52.9-83.8c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.5 62.5-163.8 62.5-226.3 0l-.1-.1L125.6 352l34.4 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L48.4 288c-1.6 0-3.2 .1-4.8 .3s-3.1 .5-4.6 1z"]
}, Zv = {
  prefix: "fas",
  iconName: "location-crosshairs",
  icon: [512, 512, ["location"], "f601", "M256 0c17.7 0 32 14.3 32 32l0 34.7C368.4 80.1 431.9 143.6 445.3 224l34.7 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-34.7 0C431.9 368.4 368.4 431.9 288 445.3l0 34.7c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-34.7C143.6 431.9 80.1 368.4 66.7 288L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l34.7 0C80.1 143.6 143.6 80.1 224 66.7L224 32c0-17.7 14.3-32 32-32zM128 256a128 128 0 1 0 256 0 128 128 0 1 0 -256 0zm128-80a80 80 0 1 1 0 160 80 80 0 1 1 0-160z"]
}, mb = {
  prefix: "fas",
  iconName: "backward-step",
  icon: [320, 512, ["step-backward"], "f048", "M267.5 440.6c9.5 7.9 22.8 9.7 34.1 4.4s18.4-16.6 18.4-29l0-320c0-12.4-7.2-23.7-18.4-29s-24.5-3.6-34.1 4.4l-192 160L64 241 64 96c0-17.7-14.3-32-32-32S0 78.3 0 96L0 416c0 17.7 14.3 32 32 32s32-14.3 32-32l0-145 11.5 9.6 192 160z"]
}, pb = {
  prefix: "fas",
  iconName: "timeline",
  icon: [640, 512, [], "e29c", "M128 72a24 24 0 1 1 0 48 24 24 0 1 1 0-48zm32 97.3c28.3-12.3 48-40.5 48-73.3c0-44.2-35.8-80-80-80S48 51.8 48 96c0 32.8 19.7 61 48 73.3L96 224l-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l256 0 0 54.7c-28.3 12.3-48 40.5-48 73.3c0 44.2 35.8 80 80 80s80-35.8 80-80c0-32.8-19.7-61-48-73.3l0-54.7 256 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-54.7c28.3-12.3 48-40.5 48-73.3c0-44.2-35.8-80-80-80s-80 35.8-80 80c0 32.8 19.7 61 48 73.3l0 54.7-320 0 0-54.7zM488 96a24 24 0 1 1 48 0 24 24 0 1 1 -48 0zM320 392a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"]
}, uc = {
  prefix: "fas",
  iconName: "car",
  icon: [512, 512, [128664, "automobile"], "f1b9", "M135.2 117.4L109.1 192l293.8 0-26.1-74.6C372.3 104.6 360.2 96 346.6 96L165.4 96c-13.6 0-25.7 8.6-30.2 21.4zM39.6 196.8L74.8 96.3C88.3 57.8 124.6 32 165.4 32l181.2 0c40.8 0 77.1 25.8 90.6 64.3l35.2 100.5c23.2 9.6 39.6 32.5 39.6 59.2l0 144 0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L96 400l0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L0 256c0-26.7 16.4-49.6 39.6-59.2zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"]
}, M0 = {
  prefix: "fas",
  iconName: "location-dot",
  icon: [384, 512, ["map-marker-alt"], "f3c5", "M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"]
}, gb = {
  prefix: "fas",
  iconName: "link",
  icon: [640, 512, [128279, "chain"], "f0c1", "M579.8 267.7c56.5-56.5 56.5-148 0-204.5c-50-50-128.8-56.5-186.3-15.4l-1.6 1.1c-14.4 10.3-17.7 30.3-7.4 44.6s30.3 17.7 44.6 7.4l1.6-1.1c32.1-22.9 76-19.3 103.8 8.6c31.5 31.5 31.5 82.5 0 114L422.3 334.8c-31.5 31.5-82.5 31.5-114 0c-27.9-27.9-31.5-71.8-8.6-103.8l1.1-1.6c10.3-14.4 6.9-34.4-7.4-44.6s-34.4-6.9-44.6 7.4l-1.1 1.6C206.5 251.2 213 330 263 380c56.5 56.5 148 56.5 204.5 0L579.8 267.7zM60.2 244.3c-56.5 56.5-56.5 148 0 204.5c50 50 128.8 56.5 186.3 15.4l1.6-1.1c14.4-10.3 17.7-30.3 7.4-44.6s-30.3-17.7-44.6-7.4l-1.6 1.1c-32.1 22.9-76 19.3-103.8-8.6C74 372 74 321 105.5 289.5L217.7 177.2c31.5-31.5 82.5-31.5 114 0c27.9 27.9 31.5 71.8 8.6 103.9l-1.1 1.6c-10.3 14.4-6.9 34.4 7.4 44.6s34.4 6.9 44.6-7.4l1.1-1.6C433.5 260.8 427 182 377 132c-56.5-56.5-148-56.5-204.5 0L60.2 244.3z"]
}, vb = {
  prefix: "fas",
  iconName: "play",
  icon: [384, 512, [9654], "f04b", "M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"]
}, C0 = {
  prefix: "fas",
  iconName: "xmark",
  icon: [384, 512, [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"], "f00d", "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"]
}, N0 = {
  prefix: "fas",
  iconName: "chevron-left",
  icon: [320, 512, [9001], "f053", "M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"]
}, L0 = {
  prefix: "fas",
  iconName: "chevron-right",
  icon: [320, 512, [9002], "f054", "M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"]
}, _b = {
  prefix: "fas",
  iconName: "thumbtack",
  icon: [384, 512, [128204, 128392, "thumb-tack"], "f08d", "M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 11.4 148.2c36.7 19.9 65.7 53.2 79.5 94.7l1 3c3.3 9.8 1.6 20.5-4.4 28.8s-15.7 13.3-26 13.3L32 352c-10.3 0-19.9-4.9-26-13.3s-7.7-19.1-4.4-28.8l1-3c13.8-41.5 42.8-74.8 79.5-94.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 384l64 0 0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96z"]
}, yb = {
  prefix: "fas",
  iconName: "chart-column",
  icon: [512, 512, [], "e0e3", "M32 32c17.7 0 32 14.3 32 32l0 336c0 8.8 7.2 16 16 16l400 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L80 480c-44.2 0-80-35.8-80-80L0 64C0 46.3 14.3 32 32 32zM160 224c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32zm128-64l0 160c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160c0-17.7 14.3-32 32-32s32 14.3 32 32zm64 32c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96c0-17.7 14.3-32 32-32zM480 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-224c0-17.7 14.3-32 32-32s32 14.3 32 32z"]
}, bb = {
  prefix: "fas",
  iconName: "check",
  icon: [448, 512, [10003, 10004], "f00c", "M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"]
};
var gs = { exports: {} };
/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
var xb = gs.exports, Hv;
function Sb() {
  return Hv || (Hv = 1, (function(u, d) {
    (function(m, p) {
      p(d);
    })(xb, (function(m) {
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
      function E(n, l) {
        var s = Array.prototype.slice;
        if (n.bind)
          return n.bind.apply(n, s.call(arguments, 1));
        var c = s.call(arguments, 2);
        return function() {
          return n.apply(l, c.length ? c.concat(s.call(arguments)) : arguments);
        };
      }
      var Z = 0;
      function U(n) {
        return "_leaflet_id" in n || (n._leaflet_id = ++Z), n._leaflet_id;
      }
      function V(n, l, s) {
        var c, h, v, b;
        return b = function() {
          c = !1, h && (v.apply(s, h), h = !1);
        }, v = function() {
          c ? h = arguments : (n.apply(s, arguments), setTimeout(b, l), c = !0);
        }, v;
      }
      function B(n, l, s) {
        var c = l[1], h = l[0], v = c - h;
        return n === c && s ? n : ((n - h) % v + v) % v + h;
      }
      function T() {
        return !1;
      }
      function k(n, l) {
        if (l === !1)
          return n;
        var s = Math.pow(10, l === void 0 ? 6 : l);
        return Math.round(n * s) / s;
      }
      function $(n) {
        return n.trim ? n.trim() : n.replace(/^\s+|\s+$/g, "");
      }
      function xt(n) {
        return $(n).split(/\s+/);
      }
      function P(n, l) {
        Object.prototype.hasOwnProperty.call(n, "options") || (n.options = n.options ? x(n.options) : {});
        for (var s in l)
          n.options[s] = l[s];
        return n.options;
      }
      function G(n, l, s) {
        var c = [];
        for (var h in n)
          c.push(encodeURIComponent(s ? h.toUpperCase() : h) + "=" + encodeURIComponent(n[h]));
        return (!l || l.indexOf("?") === -1 ? "?" : "&") + c.join("&");
      }
      var ot = /\{ *([\w_ -]+) *\}/g;
      function K(n, l) {
        return n.replace(ot, function(s, c) {
          var h = l[c];
          if (h === void 0)
            throw new Error("No value provided for variable " + s);
          return typeof h == "function" && (h = h(l)), h;
        });
      }
      var rt = Array.isArray || function(n) {
        return Object.prototype.toString.call(n) === "[object Array]";
      };
      function mt(n, l) {
        for (var s = 0; s < n.length; s++)
          if (n[s] === l)
            return s;
        return -1;
      }
      var wt = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
      function X(n) {
        return window["webkit" + n] || window["moz" + n] || window["ms" + n];
      }
      var Q = 0;
      function at(n) {
        var l = +/* @__PURE__ */ new Date(), s = Math.max(0, 16 - (l - Q));
        return Q = l + s, window.setTimeout(n, s);
      }
      var jt = window.requestAnimationFrame || X("RequestAnimationFrame") || at, Nt = window.cancelAnimationFrame || X("CancelAnimationFrame") || X("CancelRequestAnimationFrame") || function(n) {
        window.clearTimeout(n);
      };
      function zt(n, l, s) {
        if (s && jt === at)
          n.call(l);
        else
          return jt.call(window, E(n, l));
      }
      function Ut(n) {
        n && Nt.call(window, n);
      }
      var be = {
        __proto__: null,
        extend: _,
        create: x,
        bind: E,
        get lastId() {
          return Z;
        },
        stamp: U,
        throttle: V,
        wrapNum: B,
        falseFn: T,
        formatNum: k,
        trim: $,
        splitWords: xt,
        setOptions: P,
        getParamString: G,
        template: K,
        isArray: rt,
        indexOf: mt,
        emptyImageUrl: wt,
        requestFn: jt,
        cancelFn: Nt,
        requestAnimFrame: zt,
        cancelAnimFrame: Ut
      };
      function ce() {
      }
      ce.extend = function(n) {
        var l = function() {
          P(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
        }, s = l.__super__ = this.prototype, c = x(s);
        c.constructor = l, l.prototype = c;
        for (var h in this)
          Object.prototype.hasOwnProperty.call(this, h) && h !== "prototype" && h !== "__super__" && (l[h] = this[h]);
        return n.statics && _(l, n.statics), n.includes && ($t(n.includes), _.apply(null, [c].concat(n.includes))), _(c, n), delete c.statics, delete c.includes, c.options && (c.options = s.options ? x(s.options) : {}, _(c.options, n.options)), c._initHooks = [], c.callInitHooks = function() {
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
      function $t(n) {
        if (!(typeof L > "u" || !L || !L.Mixin)) {
          n = rt(n) ? n : [n];
          for (var l = 0; l < n.length; l++)
            n[l] === L.Mixin.Events && console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", new Error().stack);
        }
      }
      var et = {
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
                var C = h[v], j = C.fn;
                C.once && this.off(n, j, C.ctx), j.call(C.ctx || this, c);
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
      et.addEventListener = et.on, et.removeEventListener = et.clearAllEventListeners = et.off, et.addOneTimeEventListener = et.once, et.fireEvent = et.fire, et.hasEventListeners = et.listens;
      var _t = ce.extend(et);
      function tt(n, l, s) {
        this.x = s ? Math.round(n) : n, this.y = s ? Math.round(l) : l;
      }
      var Zt = Math.trunc || function(n) {
        return n > 0 ? Math.floor(n) : Math.ceil(n);
      };
      tt.prototype = {
        // @method clone(): Point
        // Returns a copy of the current point.
        clone: function() {
          return new tt(this.x, this.y);
        },
        // @method add(otherPoint: Point): Point
        // Returns the result of addition of the current and the given points.
        add: function(n) {
          return this.clone()._add(nt(n));
        },
        _add: function(n) {
          return this.x += n.x, this.y += n.y, this;
        },
        // @method subtract(otherPoint: Point): Point
        // Returns the result of subtraction of the given point from the current.
        subtract: function(n) {
          return this.clone()._subtract(nt(n));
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
          return new tt(this.x * n.x, this.y * n.y);
        },
        // @method unscaleBy(scale: Point): Point
        // Inverse of `scaleBy`. Divide each coordinate of the current point by
        // each coordinate of `scale`.
        unscaleBy: function(n) {
          return new tt(this.x / n.x, this.y / n.y);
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
          return this.x = Zt(this.x), this.y = Zt(this.y), this;
        },
        // @method distanceTo(otherPoint: Point): Number
        // Returns the cartesian distance between the current and the given points.
        distanceTo: function(n) {
          n = nt(n);
          var l = n.x - this.x, s = n.y - this.y;
          return Math.sqrt(l * l + s * s);
        },
        // @method equals(otherPoint: Point): Boolean
        // Returns `true` if the given point has the same coordinates.
        equals: function(n) {
          return n = nt(n), n.x === this.x && n.y === this.y;
        },
        // @method contains(otherPoint: Point): Boolean
        // Returns `true` if both coordinates of the given point are less than the corresponding current point coordinates (in absolute values).
        contains: function(n) {
          return n = nt(n), Math.abs(n.x) <= Math.abs(this.x) && Math.abs(n.y) <= Math.abs(this.y);
        },
        // @method toString(): String
        // Returns a string representation of the point for debugging purposes.
        toString: function() {
          return "Point(" + k(this.x) + ", " + k(this.y) + ")";
        }
      };
      function nt(n, l, s) {
        return n instanceof tt ? n : rt(n) ? new tt(n[0], n[1]) : n == null ? n : typeof n == "object" && "x" in n && "y" in n ? new tt(n.x, n.y) : new tt(n, l, s);
      }
      function Rt(n, l) {
        if (n)
          for (var s = l ? [n, l] : n, c = 0, h = s.length; c < h; c++)
            this.extend(s[c]);
      }
      Rt.prototype = {
        // @method extend(point: Point): this
        // Extends the bounds to contain the given point.
        // @alternative
        // @method extend(otherBounds: Bounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var l, s;
          if (!n)
            return this;
          if (n instanceof tt || typeof n[0] == "number" || "x" in n)
            l = s = nt(n);
          else if (n = ee(n), l = n.min, s = n.max, !l || !s)
            return this;
          return !this.min && !this.max ? (this.min = l.clone(), this.max = s.clone()) : (this.min.x = Math.min(l.x, this.min.x), this.max.x = Math.max(s.x, this.max.x), this.min.y = Math.min(l.y, this.min.y), this.max.y = Math.max(s.y, this.max.y)), this;
        },
        // @method getCenter(round?: Boolean): Point
        // Returns the center point of the bounds.
        getCenter: function(n) {
          return nt(
            (this.min.x + this.max.x) / 2,
            (this.min.y + this.max.y) / 2,
            n
          );
        },
        // @method getBottomLeft(): Point
        // Returns the bottom-left point of the bounds.
        getBottomLeft: function() {
          return nt(this.min.x, this.max.y);
        },
        // @method getTopRight(): Point
        // Returns the top-right point of the bounds.
        getTopRight: function() {
          return nt(this.max.x, this.min.y);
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
          return typeof n[0] == "number" || n instanceof tt ? n = nt(n) : n = ee(n), n instanceof Rt ? (l = n.min, s = n.max) : l = s = n, l.x >= this.min.x && s.x <= this.max.x && l.y >= this.min.y && s.y <= this.max.y;
        },
        // @method intersects(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds
        // intersect if they have at least one point in common.
        intersects: function(n) {
          n = ee(n);
          var l = this.min, s = this.max, c = n.min, h = n.max, v = h.x >= l.x && c.x <= s.x, b = h.y >= l.y && c.y <= s.y;
          return v && b;
        },
        // @method overlaps(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds
        // overlap if their intersection is an area.
        overlaps: function(n) {
          n = ee(n);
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
          return ee(
            nt(l.x - c, l.y - h),
            nt(s.x + c, s.y + h)
          );
        },
        // @method equals(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle is equivalent to the given bounds.
        equals: function(n) {
          return n ? (n = ee(n), this.min.equals(n.getTopLeft()) && this.max.equals(n.getBottomRight())) : !1;
        }
      };
      function ee(n, l) {
        return !n || n instanceof Rt ? n : new Rt(n, l);
      }
      function he(n, l) {
        if (n)
          for (var s = l ? [n, l] : n, c = 0, h = s.length; c < h; c++)
            this.extend(s[c]);
      }
      he.prototype = {
        // @method extend(latlng: LatLng): this
        // Extend the bounds to contain the given point
        // @alternative
        // @method extend(otherBounds: LatLngBounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var l = this._southWest, s = this._northEast, c, h;
          if (n instanceof H)
            c = n, h = n;
          else if (n instanceof he) {
            if (c = n._southWest, h = n._northEast, !c || !h)
              return this;
          } else
            return n ? this.extend(F(n) || w(n)) : this;
          return !l && !s ? (this._southWest = new H(c.lat, c.lng), this._northEast = new H(h.lat, h.lng)) : (l.lat = Math.min(c.lat, l.lat), l.lng = Math.min(c.lng, l.lng), s.lat = Math.max(h.lat, s.lat), s.lng = Math.max(h.lng, s.lng)), this;
        },
        // @method pad(bufferRatio: Number): LatLngBounds
        // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
        // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
        // Negative values will retract the bounds.
        pad: function(n) {
          var l = this._southWest, s = this._northEast, c = Math.abs(l.lat - s.lat) * n, h = Math.abs(l.lng - s.lng) * n;
          return new he(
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
          typeof n[0] == "number" || n instanceof H || "lat" in n ? n = F(n) : n = w(n);
          var l = this._southWest, s = this._northEast, c, h;
          return n instanceof he ? (c = n.getSouthWest(), h = n.getNorthEast()) : c = h = n, c.lat >= l.lat && h.lat <= s.lat && c.lng >= l.lng && h.lng <= s.lng;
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
        return n instanceof he ? n : new he(n, l);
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
          n = F(n);
          var s = Math.max(
            Math.abs(this.lat - n.lat),
            Math.abs(this.lng - n.lng)
          );
          return s <= (l === void 0 ? 1e-9 : l);
        },
        // @method toString(): String
        // Returns a string representation of the point (for debugging purposes).
        toString: function(n) {
          return "LatLng(" + k(this.lat, n) + ", " + k(this.lng, n) + ")";
        },
        // @method distanceTo(otherLatLng: LatLng): Number
        // Returns the distance (in meters) to the given `LatLng` calculated using the [Spherical Law of Cosines](https://en.wikipedia.org/wiki/Spherical_law_of_cosines).
        distanceTo: function(n) {
          return Et.distance(this, F(n));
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
          return w(
            [this.lat - l, this.lng - s],
            [this.lat + l, this.lng + s]
          );
        },
        clone: function() {
          return new H(this.lat, this.lng, this.alt);
        }
      };
      function F(n, l, s) {
        return n instanceof H ? n : rt(n) && typeof n[0] != "object" ? n.length === 3 ? new H(n[0], n[1], n[2]) : n.length === 2 ? new H(n[0], n[1]) : null : n == null ? n : typeof n == "object" && "lat" in n ? new H(n.lat, "lng" in n ? n.lng : n.lon, n.alt) : l === void 0 ? null : new H(n, l, s);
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
          return new Rt(c, h);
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
          var l = this.wrapLng ? B(n.lng, this.wrapLng, !0) : n.lng, s = this.wrapLat ? B(n.lat, this.wrapLat, !0) : n.lat, c = n.alt;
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
          var v = n.getSouthWest(), b = n.getNorthEast(), C = new H(v.lat - c, v.lng - h), j = new H(b.lat - c, b.lng - h);
          return new he(C, j);
        }
      }, Et = _({}, ut, {
        wrapLng: [-180, 180],
        // Mean Earth Radius, as recommended for use by
        // the International Union of Geodesy and Geophysics,
        // see https://rosettacode.org/wiki/Haversine_formula
        R: 6371e3,
        // distance between two geographical points using spherical law of cosines approximation
        distance: function(n, l) {
          var s = Math.PI / 180, c = n.lat * s, h = l.lat * s, v = Math.sin((l.lat - n.lat) * s / 2), b = Math.sin((l.lng - n.lng) * s / 2), C = v * v + Math.cos(c) * Math.cos(h) * b * b, j = 2 * Math.atan2(Math.sqrt(C), Math.sqrt(1 - C));
          return this.R * j;
        }
      }), Ht = 6378137, qt = {
        R: Ht,
        MAX_LATITUDE: 85.0511287798,
        project: function(n) {
          var l = Math.PI / 180, s = this.MAX_LATITUDE, c = Math.max(Math.min(s, n.lat), -s), h = Math.sin(c * l);
          return new tt(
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
          return new Rt([-n, -n], [n, n]);
        })()
      };
      function ft(n, l, s, c) {
        if (rt(n)) {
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
          return l = l || 1, new tt(
            (n.x / l - this._b) / this._a,
            (n.y / l - this._d) / this._c
          );
        }
      };
      function yt(n, l, s, c) {
        return new ft(n, l, s, c);
      }
      var Fe = _({}, Et, {
        code: "EPSG:3857",
        projection: qt,
        transformation: (function() {
          var n = 0.5 / (Math.PI * qt.R);
          return yt(n, 0.5, -n, 0.5);
        })()
      }), J = _({}, Fe, {
        code: "EPSG:900913"
      });
      function st(n) {
        return document.createElementNS("http://www.w3.org/2000/svg", n);
      }
      function Ct(n, l) {
        var s = "", c, h, v, b, C, j;
        for (c = 0, v = n.length; c < v; c++) {
          for (C = n[c], h = 0, b = C.length; h < b; h++)
            j = C[h], s += (h ? "L" : "M") + j.x + " " + j.y;
          s += l ? pt.svg ? "z" : "x" : "";
        }
        return s || "M0 0";
      }
      var Xt = document.documentElement.style, Yt = "ActiveXObject" in window, Be = Yt && !document.addEventListener, ri = "msLaunchUri" in navigator && !("documentMode" in document), Rn = Bn("webkit"), Ja = Bn("android"), Fa = Bn("android 2") || Bn("android 3"), Wi = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), Fo = Ja && Bn("Google") && Wi < 537 && !("AudioNode" in window), $i = !!window.opera, kl = !ri && Bn("chrome"), Wo = Bn("gecko") && !Rn && !$i && !Yt, si = !kl && Bn("safari"), Pl = Bn("phantom"), ql = "OTransition" in Xt, _c = navigator.platform.indexOf("Win") === 0, $o = Yt && "transition" in Xt, Wa = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !Fa, Yl = "MozPerspective" in Xt, tr = !window.L_DISABLE_3D && ($o || Wa || Yl) && !ql && !Pl, $a = typeof orientation < "u" || Bn("mobile"), yc = $a && Rn, an = $a && Wa, ws = !window.PointerEvent && window.MSPointerEvent, er = !!(window.PointerEvent || ws), nr = "ontouchstart" in window || !!window.TouchEvent, Gl = !window.L_NO_TOUCH && (nr || er), bc = $a && $i, zs = $a && Wo, xc = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1, Sc = (function() {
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
      })(), qe = !!(document.createElementNS && st("svg").createSVGRect), ui = !!qe && (function() {
        var n = document.createElement("div");
        return n.innerHTML = "<svg/>", (n.firstChild && n.firstChild.namespaceURI) === "http://www.w3.org/2000/svg";
      })(), ln = !qe && (function() {
        try {
          var n = document.createElement("div");
          n.innerHTML = '<v:shape adj="1"/>';
          var l = n.firstChild;
          return l.style.behavior = "url(#default#VML)", l && typeof l.adj == "object";
        } catch {
          return !1;
        }
      })(), Tc = navigator.platform.indexOf("Mac") === 0, wc = navigator.platform.indexOf("Linux") === 0;
      function Bn(n) {
        return navigator.userAgent.toLowerCase().indexOf(n) >= 0;
      }
      var pt = {
        ie: Yt,
        ielt9: Be,
        edge: ri,
        webkit: Rn,
        android: Ja,
        android23: Fa,
        androidStock: Fo,
        opera: $i,
        chrome: kl,
        gecko: Wo,
        safari: si,
        phantom: Pl,
        opera12: ql,
        win: _c,
        ie3d: $o,
        webkit3d: Wa,
        gecko3d: Yl,
        any3d: tr,
        mobile: $a,
        mobileWebkit: yc,
        mobileWebkit3d: an,
        msPointer: ws,
        pointer: er,
        touch: Gl,
        touchNative: nr,
        mobileOpera: bc,
        mobileGecko: zs,
        retina: xc,
        passiveEvents: Sc,
        canvas: tl,
        svg: qe,
        vml: ln,
        inlineSvg: ui,
        mac: Tc,
        linux: wc
      }, el = pt.msPointer ? "MSPointerDown" : "pointerdown", nl = pt.msPointer ? "MSPointerMove" : "pointermove", ci = pt.msPointer ? "MSPointerUp" : "pointerup", il = pt.msPointer ? "MSPointerCancel" : "pointercancel", Ni = {
        touchstart: el,
        touchmove: nl,
        touchend: ci,
        touchcancel: il
      }, ir = {
        touchstart: rr,
        touchmove: ea,
        touchend: ea,
        touchcancel: ea
      }, ta = {}, ar = !1;
      function lr(n, l, s) {
        return l === "touchstart" && As(), ir[l] ? (s = ir[l].bind(this, s), n.addEventListener(Ni[l], s, !1), s) : (console.warn("wrong event specified:", l), T);
      }
      function al(n, l, s) {
        if (!Ni[l]) {
          console.warn("wrong event specified:", l);
          return;
        }
        n.removeEventListener(Ni[l], s, !1);
      }
      function zc(n) {
        ta[n.pointerId] = n;
      }
      function Es(n) {
        ta[n.pointerId] && (ta[n.pointerId] = n);
      }
      function or(n) {
        delete ta[n.pointerId];
      }
      function As() {
        ar || (document.addEventListener(el, zc, !0), document.addEventListener(nl, Es, !0), document.addEventListener(ci, or, !0), document.addEventListener(il, or, !0), ar = !0);
      }
      function ea(n, l) {
        if (l.pointerType !== (l.MSPOINTER_TYPE_MOUSE || "mouse")) {
          l.touches = [];
          for (var s in ta)
            l.touches.push(ta[s]);
          l.changedTouches = [l], n(l);
        }
      }
      function rr(n, l) {
        l.MSPOINTER_TYPE_TOUCH && l.pointerType === l.MSPOINTER_TYPE_TOUCH && Ae(l), ea(n, l);
      }
      function Os(n) {
        var l = {}, s, c;
        for (c in n)
          s = n[c], l[c] = s && s.bind ? s.bind(n) : s;
        return n = l, l.type = "dblclick", l.detail = 2, l.isTrusted = !1, l._simulated = !0, l;
      }
      var Ms = 200;
      function Kn(n, l) {
        n.addEventListener("dblclick", l);
        var s = 0, c;
        function h(v) {
          if (v.detail !== 1) {
            c = v.detail;
            return;
          }
          if (!(v.pointerType === "mouse" || v.sourceCapabilities && !v.sourceCapabilities.firesTouchEvents)) {
            var b = Ls(v);
            if (!(b.some(function(j) {
              return j instanceof HTMLLabelElement && j.attributes.for;
            }) && !b.some(function(j) {
              return j instanceof HTMLInputElement || j instanceof HTMLSelectElement;
            }))) {
              var C = Date.now();
              C - s <= Ms ? (c++, c === 2 && l(Os(v))) : c = 1, s = C;
            }
          }
        }
        return n.addEventListener("click", h), {
          dblclick: l,
          simDblclick: h
        };
      }
      function Le(n, l) {
        n.removeEventListener("dblclick", l.dblclick), n.removeEventListener("click", l.simDblclick);
      }
      var je = Un(
        ["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]
      ), jn = Un(
        ["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]
      ), sr = jn === "webkitTransition" || jn === "OTransition" ? jn + "End" : "transitionend";
      function Cs(n) {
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
      function Jt(n, l, s) {
        var c = document.createElement(n);
        return c.className = l || "", s && s.appendChild(c), c;
      }
      function ne(n) {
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
      function fi(n, l) {
        if (n.classList !== void 0)
          return n.classList.contains(l);
        var s = ol(n);
        return s.length > 0 && new RegExp("(^|\\s)" + l + "(\\s|$)").test(s);
      }
      function At(n, l) {
        if (n.classList !== void 0)
          for (var s = xt(l), c = 0, h = s.length; c < h; c++)
            n.classList.add(s[c]);
        else if (!fi(n, l)) {
          var v = ol(n);
          xe(n, (v ? v + " " : "") + l);
        }
      }
      function se(n, l) {
        n.classList !== void 0 ? n.classList.remove(l) : xe(n, $((" " + ol(n) + " ").replace(" " + l + " ", " ")));
      }
      function xe(n, l) {
        n.className.baseVal === void 0 ? n.className = l : n.className.baseVal = l;
      }
      function ol(n) {
        return n.correspondingElement && (n = n.correspondingElement), n.className.baseVal === void 0 ? n.className : n.className.baseVal;
      }
      function on(n, l) {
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
      function Un(n) {
        for (var l = document.documentElement.style, s = 0; s < n.length; s++)
          if (n[s] in l)
            return n[s];
        return !1;
      }
      function mn(n, l, s) {
        var c = l || new tt(0, 0);
        n.style[je] = (pt.ie3d ? "translate(" + c.x + "px," + c.y + "px)" : "translate3d(" + c.x + "px," + c.y + "px,0)") + (s ? " scale(" + s + ")" : "");
      }
      function Se(n, l) {
        n._leaflet_pos = l, pt.any3d ? mn(n, l) : (n.style.left = l.x + "px", n.style.top = l.y + "px");
      }
      function hi(n) {
        return n._leaflet_pos || new tt(0, 0);
      }
      var na, rl, Qt;
      if ("onselectstart" in document)
        na = function() {
          bt(window, "selectstart", Ae);
        }, rl = function() {
          ie(window, "selectstart", Ae);
        };
      else {
        var ia = Un(
          ["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]
        );
        na = function() {
          if (ia) {
            var n = document.documentElement.style;
            Qt = n[ia], n[ia] = "none";
          }
        }, rl = function() {
          ia && (document.documentElement.style[ia] = Qt, Qt = void 0);
        };
      }
      function aa() {
        bt(window, "dragstart", Ae);
      }
      function la() {
        ie(window, "dragstart", Ae);
      }
      var pn, Ye;
      function Vl(n) {
        for (; n.tabIndex === -1; )
          n = n.parentNode;
        n.style && (Xl(), pn = n, Ye = n.style.outlineStyle, n.style.outlineStyle = "none", bt(window, "keydown", Xl));
      }
      function Xl() {
        pn && (pn.style.outlineStyle = Ye, pn = void 0, Ye = void 0, ie(window, "keydown", Xl));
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
      var Ec = {
        __proto__: null,
        TRANSFORM: je,
        TRANSITION: jn,
        TRANSITION_END: sr,
        get: Cs,
        getStyle: ll,
        create: Jt,
        remove: ne,
        empty: Li,
        toFront: Jn,
        toBack: dn,
        hasClass: fi,
        addClass: At,
        removeClass: se,
        setClass: xe,
        getClass: ol,
        setOpacity: on,
        testProp: Un,
        setTransform: mn,
        setPosition: Se,
        getPosition: hi,
        get disableTextSelection() {
          return na;
        },
        get enableTextSelection() {
          return rl;
        },
        disableImageDrag: aa,
        enableImageDrag: la,
        preventOutline: Vl,
        restoreOutline: Xl,
        getSizedParentNode: Ql,
        getScale: Il
      };
      function bt(n, l, s, c) {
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
      function ie(n, l, s, c) {
        if (arguments.length === 1)
          Kl(n), delete n[gn];
        else if (l && typeof l == "object")
          for (var h in l)
            Fl(n, h, l[h], s);
        else if (l = xt(l), arguments.length === 2)
          Kl(n, function(C) {
            return mt(l, C) !== -1;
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
      var di = {
        mouseenter: "mouseover",
        mouseleave: "mouseout",
        wheel: !("onwheel" in window) && "mousewheel"
      };
      function Jl(n, l, s, c) {
        var h = l + U(s) + (c ? "_" + U(c) : "");
        if (n[gn] && n[gn][h])
          return this;
        var v = function(C) {
          return s.call(c || n, C || window.event);
        }, b = v;
        !pt.touchNative && pt.pointer && l.indexOf("touch") === 0 ? v = lr(n, l, v) : pt.touch && l === "dblclick" ? v = Kn(n, v) : "addEventListener" in n ? l === "touchstart" || l === "touchmove" || l === "wheel" || l === "mousewheel" ? n.addEventListener(di[l] || l, v, pt.passiveEvents ? { passive: !1 } : !1) : l === "mouseenter" || l === "mouseleave" ? (v = function(C) {
          C = C || window.event, sl(n, C) && b(C);
        }, n.addEventListener(di[l], v, !1)) : n.addEventListener(l, b, !1) : n.attachEvent("on" + l, v), n[gn] = n[gn] || {}, n[gn][h] = v;
      }
      function Fl(n, l, s, c, h) {
        h = h || l + U(s) + (c ? "_" + U(c) : "");
        var v = n[gn] && n[gn][h];
        if (!v)
          return this;
        !pt.touchNative && pt.pointer && l.indexOf("touch") === 0 ? al(n, l, v) : pt.touch && l === "dblclick" ? Le(n, v) : "removeEventListener" in n ? n.removeEventListener(di[l] || l, v, !1) : n.detachEvent("on" + l, v), n[gn][h] = null;
      }
      function vn(n) {
        return n.stopPropagation ? n.stopPropagation() : n.originalEvent ? n.originalEvent._stopped = !0 : n.cancelBubble = !0, this;
      }
      function ur(n) {
        return Jl(n, "wheel", vn), this;
      }
      function oa(n) {
        return bt(n, "mousedown touchstart dblclick contextmenu", vn), n._leaflet_disable_click = !0, this;
      }
      function Ae(n) {
        return n.preventDefault ? n.preventDefault() : n.returnValue = !1, this;
      }
      function Fn(n) {
        return Ae(n), vn(n), this;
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
          return new tt(n.clientX, n.clientY);
        var s = Il(l), c = s.boundingClientRect;
        return new tt(
          // offset.left/top values are in page scale (like clientX/Y),
          // whereas clientLeft/Top (border width) values are the original values (before CSS scale applies).
          (n.clientX - c.left) / s.x - l.clientLeft,
          (n.clientY - c.top) / s.y - l.clientTop
        );
      }
      var Wl = pt.linux && pt.chrome ? window.devicePixelRatio : pt.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
      function zn(n) {
        return pt.edge ? n.wheelDeltaY / 2 : (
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
        on: bt,
        off: ie,
        stopPropagation: vn,
        disableScrollPropagation: ur,
        disableClickPropagation: oa,
        preventDefault: Ae,
        stop: Fn,
        getPropagationPath: Ls,
        getMousePosition: Ds,
        getWheelDelta: zn,
        isExternalTarget: sl,
        addListener: bt,
        removeListener: ie
      }, Di = _t.extend({
        // @method run(el: HTMLElement, newPos: Point, duration?: Number, easeLinearity?: Number)
        // Run an animation of a given element to a new position, optionally setting
        // duration in seconds (`0.25` by default) and easing linearity factor (3rd
        // argument of the [cubic bezier curve](https://cubic-bezier.com/#0,0,.5,1),
        // `0.5` by default).
        run: function(n, l, s, c) {
          this.stop(), this._el = n, this._inProgress = !0, this._duration = s || 0.25, this._easeOutPower = 1 / Math.max(c || 0.5, 0.2), this._startPos = hi(n), this._offset = l.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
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
          l && s._round(), Se(this._el, s), this.fire("step");
        },
        _complete: function() {
          Ut(this._animId), this._inProgress = !1, this.fire("end");
        },
        _easeOut: function(n) {
          return 1 - Math.pow(1 - n, this._easeOutPower);
        }
      }), Bt = _t.extend({
        options: {
          // @section Map State Options
          // @option crs: CRS = L.CRS.EPSG3857
          // The [Coordinate Reference System](#crs) to use. Don't change this if you're not
          // sure what it means.
          crs: Fe,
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
          l = P(this, l), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(n), this._initLayout(), this._onResize = E(this._onResize, this), this._initEvents(), l.maxBounds && this.setMaxBounds(l.maxBounds), l.zoom !== void 0 && (this._zoom = this._limitZoom(l.zoom)), l.center && l.zoom !== void 0 && this.setView(F(l.center), l.zoom, { reset: !0 }), this.callInitHooks(), this._zoomAnimated = jn && pt.any3d && !pt.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), bt(this._proxy, sr, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
        },
        // @section Methods for modifying map state
        // @method setView(center: LatLng, zoom: Number, options?: Zoom/pan options): this
        // Sets the view of the map (geographical center and zoom) with the given
        // animation options.
        setView: function(n, l, s) {
          if (l = l === void 0 ? this._zoom : this._limitZoom(l), n = this._limitCenter(F(n), l, this.options.maxBounds), s = s || {}, this._stop(), this._loaded && !s.reset && s !== !0) {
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
          return n = n || (pt.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom + n, l);
        },
        // @method zoomOut(delta?: Number, options?: Zoom options): this
        // Decreases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
        zoomOut: function(n, l) {
          return n = n || (pt.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom - n, l);
        },
        // @method setZoomAround(latlng: LatLng, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified geographical point on the map
        // stationary (e.g. used internally for scroll zoom and double-click zoom).
        // @alternative
        // @method setZoomAround(offset: Point, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified pixel on the map (relative to the top-left corner) stationary.
        setZoomAround: function(n, l, s) {
          var c = this.getZoomScale(l), h = this.getSize().divideBy(2), v = n instanceof tt ? n : this.latLngToContainerPoint(n), b = v.subtract(h).multiplyBy(1 - 1 / c), C = this.containerPointToLatLng(h.add(b));
          return this.setView(C, l, { zoom: s });
        },
        _getBoundsCenterZoom: function(n, l) {
          l = l || {}, n = n.getBounds ? n.getBounds() : w(n);
          var s = nt(l.paddingTopLeft || l.padding || [0, 0]), c = nt(l.paddingBottomRight || l.padding || [0, 0]), h = this.getBoundsZoom(n, !1, s.add(c));
          if (h = typeof l.maxZoom == "number" ? Math.min(l.maxZoom, h) : h, h === 1 / 0)
            return {
              center: n.getCenter(),
              zoom: h
            };
          var v = c.subtract(s).divideBy(2), b = this.project(n.getSouthWest(), h), C = this.project(n.getNorthEast(), h), j = this.unproject(b.add(C).divideBy(2).add(v), h);
          return {
            center: j,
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
          if (n = nt(n).round(), l = l || {}, !n.x && !n.y)
            return this.fire("moveend");
          if (l.animate !== !0 && !this.getSize().contains(n))
            return this._resetView(this.unproject(this.project(this.getCenter()).add(n)), this.getZoom()), this;
          if (this._panAnim || (this._panAnim = new Di(), this._panAnim.on({
            step: this._onPanTransitionStep,
            end: this._onPanTransitionEnd
          }, this)), l.noMoveStart || this.fire("movestart"), l.animate !== !1) {
            At(this._mapPane, "leaflet-pan-anim");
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
          if (s = s || {}, s.animate === !1 || !pt.any3d)
            return this.setView(n, l, s);
          this._stop();
          var c = this.project(this.getCenter()), h = this.project(n), v = this.getSize(), b = this._zoom;
          n = F(n), l = l === void 0 ? b : l;
          var C = Math.max(v.x, v.y), j = C * this.getZoomScale(b, l), I = h.distanceTo(c) || 1, lt = 1.42, St = lt * lt;
          function Ot(_e) {
            var ya = _e ? -1 : 1, Ws = _e ? j : C, bn = j * j - C * C + ya * St * St * I * I, ba = 2 * Ws * St * I, gi = bn / ba, vl = Math.sqrt(gi * gi + 1) - gi, _l = vl < 1e-9 ? -18 : Math.log(vl);
            return _l;
          }
          function Ze(_e) {
            return (Math.exp(_e) - Math.exp(-_e)) / 2;
          }
          function ve(_e) {
            return (Math.exp(_e) + Math.exp(-_e)) / 2;
          }
          function De(_e) {
            return Ze(_e) / ve(_e);
          }
          var tn = Ot(0);
          function ze(_e) {
            return C * (ve(tn) / ve(tn + lt * _e));
          }
          function Rr(_e) {
            return C * (ve(tn) * De(tn + lt * _e) - Ze(tn)) / St;
          }
          function ei(_e) {
            return 1 - Math.pow(1 - _e, 1.5);
          }
          var Fs = Date.now(), gl = (Ot(1) - tn) / lt, Hi = s.duration ? 1e3 * s.duration : 1e3 * gl * 0.8;
          function go() {
            var _e = (Date.now() - Fs) / Hi, ya = ei(_e) * gl;
            _e <= 1 ? (this._flyToFrame = zt(go, this), this._move(
              this.unproject(c.add(h.subtract(c).multiplyBy(Rr(ya) / I)), b),
              this.getScaleZoom(C / ze(ya), b),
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
          var s = nt(l.paddingTopLeft || l.padding || [0, 0]), c = nt(l.paddingBottomRight || l.padding || [0, 0]), h = this.project(this.getCenter()), v = this.project(n), b = this.getPixelBounds(), C = ee([b.min.add(s), b.max.subtract(c)]), j = C.getSize();
          if (!C.contains(v)) {
            this._enforcingBounds = !0;
            var I = v.subtract(C.getCenter()), lt = C.extend(v).getSize().subtract(j);
            h.x += I.x < 0 ? -lt.x : lt.x, h.y += I.y < 0 ? -lt.y : lt.y, this.panTo(this.unproject(h), l), this._enforcingBounds = !1;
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
            for (var j in n.coords)
              typeof n.coords[j] == "number" && (C[j] = n.coords[j]);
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
          this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), ne(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest && (Ut(this._resizeRequest), this._resizeRequest = null), this._clearHandlers(), this._loaded && this.fire("unload");
          var n;
          for (n in this._layers)
            this._layers[n].remove();
          for (n in this._panes)
            ne(this._panes[n]);
          return this._layers = [], this._panes = [], delete this._mapPane, delete this._renderer, this;
        },
        // @section Other Methods
        // @method createPane(name: String, container?: HTMLElement): HTMLElement
        // Creates a new [map pane](#map-pane) with the given name if it doesn't exist already,
        // then returns it. The pane is created as a child of `container`, or
        // as a child of the main map pane if not set.
        createPane: function(n, l) {
          var s = "leaflet-pane" + (n ? " leaflet-" + n.replace("Pane", "") + "-pane" : ""), c = Jt("div", s, l || this._mapPane);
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
          return new he(l, s);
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
          n = w(n), s = nt(s || [0, 0]);
          var c = this.getZoom() || 0, h = this.getMinZoom(), v = this.getMaxZoom(), b = n.getNorthWest(), C = n.getSouthEast(), j = this.getSize().subtract(s), I = ee(this.project(C, c), this.project(b, c)).getSize(), lt = pt.any3d ? this.options.zoomSnap : 1, St = j.x / I.x, Ot = j.y / I.y, Ze = l ? Math.max(St, Ot) : Math.min(St, Ot);
          return c = this.getScaleZoom(Ze, c), lt && (c = Math.round(c / (lt / 100)) * (lt / 100), c = l ? Math.ceil(c / lt) * lt : Math.floor(c / lt) * lt), Math.max(h, Math.min(v, c));
        },
        // @method getSize(): Point
        // Returns the current size of the map container (in pixels).
        getSize: function() {
          return (!this._size || this._sizeChanged) && (this._size = new tt(
            this._container.clientWidth || 0,
            this._container.clientHeight || 0
          ), this._sizeChanged = !1), this._size.clone();
        },
        // @method getPixelBounds(): Bounds
        // Returns the bounds of the current map view in projected pixel
        // coordinates (sometimes useful in layer and overlay implementations).
        getPixelBounds: function(n, l) {
          var s = this._getTopLeftPoint(n, l);
          return new Rt(s, s.add(this.getSize()));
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
          return l = l === void 0 ? this._zoom : l, this.options.crs.latLngToPoint(F(n), l);
        },
        // @method unproject(point: Point, zoom: Number): LatLng
        // Inverse of [`project`](#map-project).
        unproject: function(n, l) {
          return l = l === void 0 ? this._zoom : l, this.options.crs.pointToLatLng(nt(n), l);
        },
        // @method layerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding geographical coordinate (for the current zoom level).
        layerPointToLatLng: function(n) {
          var l = nt(n).add(this.getPixelOrigin());
          return this.unproject(l);
        },
        // @method latLngToLayerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the [origin pixel](#map-getpixelorigin).
        latLngToLayerPoint: function(n) {
          var l = this.project(F(n))._round();
          return l._subtract(this.getPixelOrigin());
        },
        // @method wrapLatLng(latlng: LatLng): LatLng
        // Returns a `LatLng` where `lat` and `lng` has been wrapped according to the
        // map's CRS's `wrapLat` and `wrapLng` properties, if they are outside the
        // CRS's bounds.
        // By default this means longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees.
        wrapLatLng: function(n) {
          return this.options.crs.wrapLatLng(F(n));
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
          return this.options.crs.distance(F(n), F(l));
        },
        // @method containerPointToLayerPoint(point: Point): Point
        // Given a pixel coordinate relative to the map container, returns the corresponding
        // pixel coordinate relative to the [origin pixel](#map-getpixelorigin).
        containerPointToLayerPoint: function(n) {
          return nt(n).subtract(this._getMapPanePos());
        },
        // @method layerPointToContainerPoint(point: Point): Point
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding pixel coordinate relative to the map container.
        layerPointToContainerPoint: function(n) {
          return nt(n).add(this._getMapPanePos());
        },
        // @method containerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the map container, returns
        // the corresponding geographical coordinate (for the current zoom level).
        containerPointToLatLng: function(n) {
          var l = this.containerPointToLayerPoint(nt(n));
          return this.layerPointToLatLng(l);
        },
        // @method latLngToContainerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the map container.
        latLngToContainerPoint: function(n) {
          return this.layerPointToContainerPoint(this.latLngToLayerPoint(F(n)));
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
          bt(l, "scroll", this._onScroll, this), this._containerId = U(l);
        },
        _initLayout: function() {
          var n = this._container;
          this._fadeAnimated = this.options.fadeAnimation && pt.any3d, At(n, "leaflet-container" + (pt.touch ? " leaflet-touch" : "") + (pt.retina ? " leaflet-retina" : "") + (pt.ielt9 ? " leaflet-oldie" : "") + (pt.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
          var l = ll(n, "position");
          l !== "absolute" && l !== "relative" && l !== "fixed" && l !== "sticky" && (n.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
        },
        _initPanes: function() {
          var n = this._panes = {};
          this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), Se(this._mapPane, new tt(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (At(n.markerPane, "leaflet-zoom-hide"), At(n.shadowPane, "leaflet-zoom-hide"));
        },
        // private methods that modify map state
        // @section Map state change events
        _resetView: function(n, l, s) {
          Se(this._mapPane, new tt(0, 0));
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
          return Ut(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
        },
        _rawPanBy: function(n) {
          Se(this._mapPane, this._getMapPanePos().subtract(n));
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
          var l = n ? ie : bt;
          l(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && l(window, "resize", this._onResize, this), pt.any3d && this.options.transform3DLimit && (n ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
        },
        _onResize: function() {
          Ut(this._resizeRequest), this._resizeRequest = zt(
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
            if (c = this._targets[U(v)], c && (l === "click" || l === "preclick") && this._draggableMoved(c)) {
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
            l === "contextmenu" && Ae(n);
            var C = h[0], j = {
              originalEvent: n
            };
            if (n.type !== "keypress" && n.type !== "keydown" && n.type !== "keyup") {
              var I = C.getLatLng && (!C._radius || C._radius <= 10);
              j.containerPoint = I ? this.latLngToContainerPoint(C.getLatLng()) : this.mouseEventToContainerPoint(n), j.layerPoint = this.containerPointToLayerPoint(j.containerPoint), j.latlng = I ? C.getLatLng() : this.layerPointToLatLng(j.layerPoint);
            }
            for (b = 0; b < h.length; b++)
              if (h[b].fire(l, j, !0), j.originalEvent._stopped || h[b].options.bubblingMouseEvents === !1 && mt(this._mouseEvents, l) !== -1)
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
          return hi(this._mapPane) || new tt(0, 0);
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
          return ee([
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
          var c = this.project(n, l), h = this.getSize().divideBy(2), v = new Rt(c.subtract(h), c.add(h)), b = this._getBoundsOffset(v, s, l);
          return Math.abs(b.x) <= 1 && Math.abs(b.y) <= 1 ? n : this.unproject(c.add(b), l);
        },
        // adjust offset for view to get inside bounds
        _limitOffset: function(n, l) {
          if (!l)
            return n;
          var s = this.getPixelBounds(), c = new Rt(s.min.add(n), s.max.add(n));
          return n.add(this._getBoundsOffset(c, l));
        },
        // returns offset needed for pxBounds to get inside maxBounds at a specified zoom
        _getBoundsOffset: function(n, l, s) {
          var c = ee(
            this.project(l.getNorthEast(), s),
            this.project(l.getSouthWest(), s)
          ), h = c.min.subtract(n.min), v = c.max.subtract(n.max), b = this._rebound(h.x, -v.x), C = this._rebound(h.y, -v.y);
          return new tt(b, C);
        },
        _rebound: function(n, l) {
          return n + l > 0 ? Math.round(n - l) / 2 : Math.max(0, Math.ceil(n)) - Math.max(0, Math.floor(l));
        },
        _limitZoom: function(n) {
          var l = this.getMinZoom(), s = this.getMaxZoom(), c = pt.any3d ? this.options.zoomSnap : 1;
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
          var n = this._proxy = Jt("div", "leaflet-proxy leaflet-zoom-animated");
          this._panes.mapPane.appendChild(n), this.on("zoomanim", function(l) {
            var s = je, c = this._proxy.style[s];
            mn(this._proxy, this.project(l.center, l.zoom), this.getZoomScale(l.zoom, 1)), c === this._proxy.style[s] && this._animatingZoom && this._onZoomTransitionEnd();
          }, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
        },
        _destroyAnimProxy: function() {
          ne(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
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
          return s.animate !== !0 && !this.getSize().contains(h) ? !1 : (zt(function() {
            this._moveStart(!0, s.noMoveStart || !1)._animateZoom(n, l, !0);
          }, this), !0);
        },
        _animateZoom: function(n, l, s, c) {
          this._mapPane && (s && (this._animatingZoom = !0, this._animateToCenter = n, this._animateToZoom = l, At(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", {
            center: n,
            zoom: l,
            noUpdate: c
          }), this._tempFireZoomEvent || (this._tempFireZoomEvent = this._zoom !== this._animateToZoom), this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(E(this._onZoomTransitionEnd, this), 250));
        },
        _onZoomTransitionEnd: function() {
          this._animatingZoom && (this._mapPane && se(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0));
        }
      });
      function Rs(n, l) {
        return new Bt(n, l);
      }
      var rn = ce.extend({
        // @section
        // @aka Control Options
        options: {
          // @option position: String = 'topright'
          // The position of the control (one of the map corners). Possible values are `'topleft'`,
          // `'topright'`, `'bottomleft'` or `'bottomright'`
          position: "topright"
        },
        initialize: function(n) {
          P(this, n);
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
          return At(l, "leaflet-control"), s.indexOf("bottom") !== -1 ? c.insertBefore(l, c.firstChild) : c.appendChild(l), this._map.on("unload", this.remove, this), this;
        },
        // @method remove: this
        // Removes the control from the map it is currently active on.
        remove: function() {
          return this._map ? (ne(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), this._map = null, this) : this;
        },
        _refocusOnMap: function(n) {
          this._map && n && n.screenX > 0 && n.screenY > 0 && this._map.getContainer().focus();
        }
      }), ra = function(n) {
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
          var n = this._controlCorners = {}, l = "leaflet-", s = this._controlContainer = Jt("div", l + "control-container", this._container);
          function c(h, v) {
            var b = l + h + " " + l + v;
            n[h + v] = Jt("div", b, s);
          }
          c("top", "left"), c("top", "right"), c("bottom", "left"), c("bottom", "right");
        },
        _clearControlPos: function() {
          for (var n in this._controlCorners)
            ne(this._controlCorners[n]);
          ne(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
        }
      });
      var sa = rn.extend({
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
          P(this, s), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = !1, this._preventClick = !1;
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
          var l = this._getLayer(U(n));
          return l && this._layers.splice(this._layers.indexOf(l), 1), this._map ? this._update() : this;
        },
        // @method expand(): this
        // Expand the control container if collapsed.
        expand: function() {
          At(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
          var n = this._map.getSize().y - (this._container.offsetTop + 50);
          return n < this._section.clientHeight ? (At(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = n + "px") : se(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
        },
        // @method collapse(): this
        // Collapse the control container if expanded.
        collapse: function() {
          return se(this._container, "leaflet-control-layers-expanded"), this;
        },
        _initLayout: function() {
          var n = "leaflet-control-layers", l = this._container = Jt("div", n), s = this.options.collapsed;
          l.setAttribute("aria-haspopup", !0), oa(l), ur(l);
          var c = this._section = Jt("section", n + "-list");
          s && (this._map.on("click", this.collapse, this), bt(l, {
            mouseenter: this._expandSafely,
            mouseleave: this.collapse
          }, this));
          var h = this._layersLink = Jt("a", n + "-toggle", l);
          h.href = "#", h.title = "Layers", h.setAttribute("role", "button"), bt(h, {
            keydown: function(v) {
              v.keyCode === 13 && this._expandSafely();
            },
            // Certain screen readers intercept the key event and instead send a click event
            click: function(v) {
              Ae(v), this._expandSafely();
            }
          }, this), s || this.expand(), this._baseLayersList = Jt("div", n + "-base", c), this._separator = Jt("div", n + "-separator", c), this._overlaysList = Jt("div", n + "-overlays", c), l.appendChild(c);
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
          var l = this._getLayer(U(n.target)), s = l.overlay ? n.type === "add" ? "overlayadd" : "overlayremove" : n.type === "add" ? "baselayerchange" : null;
          s && this._map.fire(s, l);
        },
        // IE7 bugs out if you create a radio dynamically, so you have to do it this hacky way (see https://stackoverflow.com/a/119079)
        _createRadioElement: function(n, l) {
          var s = '<input type="radio" class="leaflet-control-layers-selector" name="' + n + '"' + (l ? ' checked="checked"' : "") + "/>", c = document.createElement("div");
          return c.innerHTML = s, c.firstChild;
        },
        _addItem: function(n) {
          var l = document.createElement("label"), s = this._map.hasLayer(n.layer), c;
          n.overlay ? (c = document.createElement("input"), c.type = "checkbox", c.className = "leaflet-control-layers-selector", c.defaultChecked = s) : c = this._createRadioElement("leaflet-base-layers_" + U(this), s), this._layerControlInputs.push(c), c.layerId = U(n.layer), bt(c, "click", this._onInputClick, this);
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
          this._preventClick = !0, bt(n, "click", Ae), this.expand();
          var l = this;
          setTimeout(function() {
            ie(n, "click", Ae), l._preventClick = !1;
          });
        }
      }), Wn = function(n, l, s) {
        return new sa(n, l, s);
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
          var l = "leaflet-control-zoom", s = Jt("div", l + " leaflet-bar"), c = this.options;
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
          var v = Jt("a", s, c);
          return v.innerHTML = n, v.href = "#", v.title = l, v.setAttribute("role", "button"), v.setAttribute("aria-label", l), oa(v), bt(v, "click", Fn), bt(v, "click", h, this), bt(v, "click", this._refocusOnMap, this), v;
        },
        _updateDisabled: function() {
          var n = this._map, l = "leaflet-disabled";
          se(this._zoomInButton, l), se(this._zoomOutButton, l), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), (this._disabled || n._zoom === n.getMinZoom()) && (At(this._zoomOutButton, l), this._zoomOutButton.setAttribute("aria-disabled", "true")), (this._disabled || n._zoom === n.getMaxZoom()) && (At(this._zoomInButton, l), this._zoomInButton.setAttribute("aria-disabled", "true"));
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
          var l = "leaflet-control-scale", s = Jt("div", l), c = this.options;
          return this._addScales(c, l + "-line", s), n.on(c.updateWhenIdle ? "moveend" : "move", this._update, this), n.whenReady(this._update, this), s;
        },
        onRemove: function(n) {
          n.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
        },
        _addScales: function(n, l, s) {
          n.metric && (this._mScale = Jt("div", l, s)), n.imperial && (this._iScale = Jt("div", l, s));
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
          prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + (pt.inlineSvg ? $l + " " : "") + "Leaflet</a>"
        },
        initialize: function(n) {
          P(this, n), this._attributions = {};
        },
        onAdd: function(n) {
          n.attributionControl = this, this._container = Jt("div", "leaflet-control-attribution"), oa(this._container);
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
      rn.Layers = sa, rn.Zoom = ul, rn.Scale = $n, rn.Attribution = to, ra.layers = Wn, ra.zoom = cl, ra.scale = fr, ra.attribution = eo;
      var sn = ce.extend({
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
      var Bs = { Events: et }, Ue = pt.touch ? "touchstart mousedown" : "mousedown", Ge = _t.extend({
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
          P(this, c), this._element = n, this._dragStartTarget = l || n, this._preventOutline = s;
        },
        // @method enable()
        // Enables the dragging ability
        enable: function() {
          this._enabled || (bt(this._dragStartTarget, Ue, this._onDown, this), this._enabled = !0);
        },
        // @method disable()
        // Disables the dragging ability
        disable: function() {
          this._enabled && (Ge._dragging === this && this.finishDrag(!0), ie(this._dragStartTarget, Ue, this._onDown, this), this._enabled = !1, this._moved = !1);
        },
        _onDown: function(n) {
          if (this._enabled && (this._moved = !1, !fi(this._element, "leaflet-zoom-anim"))) {
            if (n.touches && n.touches.length !== 1) {
              Ge._dragging === this && this.finishDrag();
              return;
            }
            if (!(Ge._dragging || n.shiftKey || n.which !== 1 && n.button !== 1 && !n.touches) && (Ge._dragging = this, this._preventOutline && Vl(this._element), aa(), na(), !this._moving)) {
              this.fire("down");
              var l = n.touches ? n.touches[0] : n, s = Ql(this._element);
              this._startPoint = new tt(l.clientX, l.clientY), this._startPos = hi(this._element), this._parentScale = Il(s);
              var c = n.type === "mousedown";
              bt(document, c ? "mousemove" : "touchmove", this._onMove, this), bt(document, c ? "mouseup" : "touchend touchcancel", this._onUp, this);
            }
          }
        },
        _onMove: function(n) {
          if (this._enabled) {
            if (n.touches && n.touches.length > 1) {
              this._moved = !0;
              return;
            }
            var l = n.touches && n.touches.length === 1 ? n.touches[0] : n, s = new tt(l.clientX, l.clientY)._subtract(this._startPoint);
            !s.x && !s.y || Math.abs(s.x) + Math.abs(s.y) < this.options.clickTolerance || (s.x /= this._parentScale.x, s.y /= this._parentScale.y, Ae(n), this._moved || (this.fire("dragstart"), this._moved = !0, At(document.body, "leaflet-dragging"), this._lastTarget = n.target || n.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), At(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(s), this._moving = !0, this._lastEvent = n, this._updatePosition());
          }
        },
        _updatePosition: function() {
          var n = { originalEvent: this._lastEvent };
          this.fire("predrag", n), Se(this._element, this._newPos), this.fire("drag", n);
        },
        _onUp: function() {
          this._enabled && this.finishDrag();
        },
        finishDrag: function(n) {
          se(document.body, "leaflet-dragging"), this._lastTarget && (se(this._lastTarget, "leaflet-drag-target"), this._lastTarget = null), ie(document, "mousemove touchmove", this._onMove, this), ie(document, "mouseup touchend touchcancel", this._onUp, this), la(), rl();
          var l = this._moved && this._moving;
          this._moving = !1, Ge._dragging = !1, l && this.fire("dragend", {
            noInertia: n,
            distance: this._newPos.distanceTo(this._startPos)
          });
        }
      });
      function fl(n, l, s) {
        var c, h = [1, 4, 2, 8], v, b, C, j, I, lt, St, Ot;
        for (v = 0, lt = n.length; v < lt; v++)
          n[v]._code = Ri(n[v], l);
        for (C = 0; C < 4; C++) {
          for (St = h[C], c = [], v = 0, lt = n.length, b = lt - 1; v < lt; b = v++)
            j = n[v], I = n[b], j._code & St ? I._code & St || (Ot = lo(I, j, St, l, s), Ot._code = Ri(Ot, l), c.push(Ot)) : (I._code & St && (Ot = lo(I, j, St, l, s), Ot._code = Ri(Ot, l), c.push(Ot)), c.push(j));
          n = c;
        }
        return n;
      }
      function ua(n, l) {
        var s, c, h, v, b, C, j, I, lt;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        _n(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var St = F([0, 0]), Ot = w(n), Ze = Ot.getNorthWest().distanceTo(Ot.getSouthWest()) * Ot.getNorthEast().distanceTo(Ot.getNorthWest());
        Ze < 1700 && (St = hr(n));
        var ve = n.length, De = [];
        for (s = 0; s < ve; s++) {
          var tn = F(n[s]);
          De.push(l.project(F([tn.lat - St.lat, tn.lng - St.lng])));
        }
        for (C = j = I = 0, s = 0, c = ve - 1; s < ve; c = s++)
          h = De[s], v = De[c], b = h.y * v.x - v.y * h.x, j += (h.x + v.x) * b, I += (h.y + v.y) * b, C += b * 3;
        C === 0 ? lt = De[0] : lt = [j / C, I / C];
        var ze = l.unproject(nt(lt));
        return F([ze.lat + St.lat, ze.lng + St.lng]);
      }
      function hr(n) {
        for (var l = 0, s = 0, c = 0, h = 0; h < n.length; h++) {
          var v = F(n[h]);
          l += v.lat, s += v.lng, c++;
        }
        return F([l / c, s / c]);
      }
      var dr = {
        __proto__: null,
        clipPolygon: fl,
        polygonCenter: ua,
        centroid: hr
      };
      function no(n, l) {
        if (!l || !n.length)
          return n.slice();
        var s = l * l;
        return n = Ac(n, s), n = js(n, s), n;
      }
      function ca(n, l, s) {
        return Math.sqrt(hl(n, l, s, !0));
      }
      function io(n, l, s) {
        return hl(n, l, s);
      }
      function js(n, l) {
        var s = n.length, c = typeof Uint8Array < "u" ? Uint8Array : Array, h = new c(s);
        h[0] = h[s - 1] = 1, mr(n, h, l, 0, s - 1);
        var v, b = [];
        for (v = 0; v < s; v++)
          h[v] && b.push(n[v]);
        return b;
      }
      function mr(n, l, s, c, h) {
        var v = 0, b, C, j;
        for (C = c + 1; C <= h - 1; C++)
          j = hl(n[C], n[c], n[h], !0), j > v && (b = C, v = j);
        v > s && (l[b] = 1, mr(n, l, s, c, b), mr(n, l, s, b, h));
      }
      function Ac(n, l) {
        for (var s = [n[0]], c = 1, h = 0, v = n.length; c < v; c++)
          Oc(n[c], n[h]) > l && (s.push(n[c]), h = c);
        return h < v - 1 && s.push(n[v - 1]), s;
      }
      var Us;
      function ao(n, l, s, c, h) {
        var v = c ? Us : Ri(n, s), b = Ri(l, s), C, j, I;
        for (Us = b; ; ) {
          if (!(v | b))
            return [n, l];
          if (v & b)
            return !1;
          C = v || b, j = lo(n, l, C, s, h), I = Ri(j, s), C === v ? (n = j, v = I) : (l = j, b = I);
        }
      }
      function lo(n, l, s, c, h) {
        var v = l.x - n.x, b = l.y - n.y, C = c.min, j = c.max, I, lt;
        return s & 8 ? (I = n.x + v * (j.y - n.y) / b, lt = j.y) : s & 4 ? (I = n.x + v * (C.y - n.y) / b, lt = C.y) : s & 2 ? (I = j.x, lt = n.y + b * (j.x - n.x) / v) : s & 1 && (I = C.x, lt = n.y + b * (C.x - n.x) / v), new tt(I, lt, h);
      }
      function Ri(n, l) {
        var s = 0;
        return n.x < l.min.x ? s |= 1 : n.x > l.max.x && (s |= 2), n.y < l.min.y ? s |= 4 : n.y > l.max.y && (s |= 8), s;
      }
      function Oc(n, l) {
        var s = l.x - n.x, c = l.y - n.y;
        return s * s + c * c;
      }
      function hl(n, l, s, c) {
        var h = l.x, v = l.y, b = s.x - h, C = s.y - v, j = b * b + C * C, I;
        return j > 0 && (I = ((n.x - h) * b + (n.y - v) * C) / j, I > 1 ? (h = s.x, v = s.y) : I > 0 && (h += b * I, v += C * I)), b = n.x - h, C = n.y - v, c ? b * b + C * C : new tt(h, v);
      }
      function _n(n) {
        return !rt(n[0]) || typeof n[0][0] != "object" && typeof n[0][0] < "u";
      }
      function pr(n) {
        return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), _n(n);
      }
      function Zs(n, l) {
        var s, c, h, v, b, C, j, I;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        _n(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var lt = F([0, 0]), St = w(n), Ot = St.getNorthWest().distanceTo(St.getSouthWest()) * St.getNorthEast().distanceTo(St.getNorthWest());
        Ot < 1700 && (lt = hr(n));
        var Ze = n.length, ve = [];
        for (s = 0; s < Ze; s++) {
          var De = F(n[s]);
          ve.push(l.project(F([De.lat - lt.lat, De.lng - lt.lng])));
        }
        for (s = 0, c = 0; s < Ze - 1; s++)
          c += ve[s].distanceTo(ve[s + 1]) / 2;
        if (c === 0)
          I = ve[0];
        else
          for (s = 0, v = 0; s < Ze - 1; s++)
            if (b = ve[s], C = ve[s + 1], h = b.distanceTo(C), v += h, v > c) {
              j = (v - c) / h, I = [
                C.x - j * (C.x - b.x),
                C.y - j * (C.y - b.y)
              ];
              break;
            }
        var tn = l.unproject(nt(I));
        return F([tn.lat + lt.lat, tn.lng + lt.lng]);
      }
      var Mc = {
        __proto__: null,
        simplify: no,
        pointToSegmentDistance: ca,
        closestPointOnSegment: io,
        clipSegment: ao,
        _getEdgeIntersection: lo,
        _getBitCode: Ri,
        _sqClosestPointOnSegment: hl,
        isFlat: _n,
        _flat: pr,
        polylineCenter: Zs
      }, gr = {
        project: function(n) {
          return new tt(n.lng, n.lat);
        },
        unproject: function(n) {
          return new H(n.y, n.x);
        },
        bounds: new Rt([-180, -90], [180, 90])
      }, vr = {
        R: 6378137,
        R_MINOR: 6356752314245179e-9,
        bounds: new Rt([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]),
        project: function(n) {
          var l = Math.PI / 180, s = this.R, c = n.lat * l, h = this.R_MINOR / s, v = Math.sqrt(1 - h * h), b = v * Math.sin(c), C = Math.tan(Math.PI / 4 - c / 2) / Math.pow((1 - b) / (1 + b), v / 2);
          return c = -s * Math.log(Math.max(C, 1e-10)), new tt(n.lng * l * s, c);
        },
        unproject: function(n) {
          for (var l = 180 / Math.PI, s = this.R, c = this.R_MINOR / s, h = Math.sqrt(1 - c * c), v = Math.exp(-n.y / s), b = Math.PI / 2 - 2 * Math.atan(v), C = 0, j = 0.1, I; C < 15 && Math.abs(j) > 1e-7; C++)
            I = h * Math.sin(b), I = Math.pow((1 - I) / (1 + I), h / 2), j = Math.PI / 2 - 2 * Math.atan(v * I) - b, b += j;
          return new H(b * l, n.x * l / s);
        }
      }, _r = {
        __proto__: null,
        LonLat: gr,
        Mercator: vr,
        SphericalMercator: qt
      }, Cc = _({}, Et, {
        code: "EPSG:3395",
        projection: vr,
        transformation: (function() {
          var n = 0.5 / (Math.PI * vr.R);
          return yt(n, 0.5, -n, 0.5);
        })()
      }), Hs = _({}, Et, {
        code: "EPSG:4326",
        projection: gr,
        transformation: yt(1 / 180, 1, -1 / 180, 0.5)
      }), Nc = _({}, ut, {
        projection: gr,
        transformation: yt(1, 0, -1, 0),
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
      ut.Earth = Et, ut.EPSG3395 = Cc, ut.EPSG3857 = Fe, ut.EPSG900913 = J, ut.EPSG4326 = Hs, ut.Simple = Nc;
      var yn = _t.extend({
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
      Bt.include({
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
          n = n ? rt(n) ? n : [n] : [];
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
          for (var c in this._zoomBoundLayers) {
            var h = this._zoomBoundLayers[c].options;
            n = h.minZoom === void 0 ? n : Math.min(n, h.minZoom), l = h.maxZoom === void 0 ? l : Math.max(l, h.maxZoom);
          }
          this._layersMaxZoom = l === -1 / 0 ? void 0 : l, this._layersMinZoom = n === 1 / 0 ? void 0 : n, s !== this._getZoomSpan() && this.fire("zoomlevelschange"), this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom);
        }
      });
      var fa = yn.extend({
        initialize: function(n, l) {
          P(this, l), this._layers = {};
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
          return U(n);
        }
      }), Lc = function(n, l) {
        return new fa(n, l);
      }, ti = fa.extend({
        addLayer: function(n) {
          return this.hasLayer(n) ? this : (n.addEventParent(this), fa.prototype.addLayer.call(this, n), this.fire("layeradd", { layer: n }));
        },
        removeLayer: function(n) {
          return this.hasLayer(n) ? (n in this._layers && (n = this._layers[n]), n.removeEventParent(this), fa.prototype.removeLayer.call(this, n), this.fire("layerremove", { layer: n })) : this;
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
          var n = new he();
          for (var l in this._layers) {
            var s = this._layers[l];
            n.extend(s.getBounds ? s.getBounds() : s.getLatLng());
          }
          return n;
        }
      }), Dc = function(n, l) {
        return new ti(n, l);
      }, ha = ce.extend({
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
          P(this, n);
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
          var h = nt(c), v = nt(l === "shadow" && s.shadowAnchor || s.iconAnchor || h && h.divideBy(2, !0));
          n.className = "leaflet-marker-" + l + " " + (s.className || ""), v && (n.style.marginLeft = -v.x + "px", n.style.marginTop = -v.y + "px"), h && (n.style.width = h.x + "px", n.style.height = h.y + "px");
        },
        _createImg: function(n, l) {
          return l = l || document.createElement("img"), l.src = n, l;
        },
        _getIconUrl: function(n) {
          return pt.retina && this.options[n + "RetinaUrl"] || this.options[n + "Url"];
        }
      });
      function Rc(n) {
        return new ha(n);
      }
      var dl = ha.extend({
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
          return typeof dl.imagePath != "string" && (dl.imagePath = this._detectIconPath()), (this.options.imagePath || dl.imagePath) + ha.prototype._getIconUrl.call(this, n);
        },
        _stripUrl: function(n) {
          var l = function(s, c, h) {
            var v = c.exec(s);
            return v && v[h];
          };
          return n = l(n, /^url\((['"])?(.+)\1\)$/, 2), n && l(n, /^(.*)marker-icon\.png$/, 1);
        },
        _detectIconPath: function() {
          var n = Jt("div", "leaflet-default-icon-path", document.body), l = ll(n, "background-image") || ll(n, "backgroundImage");
          if (document.body.removeChild(n), l = this._stripUrl(l), l)
            return l;
          var s = document.querySelector('link[href$="leaflet.css"]');
          return s ? s.href.substring(0, s.href.length - 11 - 1) : "";
        }
      }), ks = sn.extend({
        initialize: function(n) {
          this._marker = n;
        },
        addHooks: function() {
          var n = this._marker._icon;
          this._draggable || (this._draggable = new Ge(n, n, !0)), this._draggable.on({
            dragstart: this._onDragStart,
            predrag: this._onPreDrag,
            drag: this._onDrag,
            dragend: this._onDragEnd
          }, this).enable(), At(n, "leaflet-marker-draggable");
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
          var l = this._marker, s = l._map, c = this._marker.options.autoPanSpeed, h = this._marker.options.autoPanPadding, v = hi(l._icon), b = s.getPixelBounds(), C = s.getPixelOrigin(), j = ee(
            b.min._subtract(C).add(h),
            b.max._subtract(C).subtract(h)
          );
          if (!j.contains(v)) {
            var I = nt(
              (Math.max(j.max.x, v.x) - j.max.x) / (b.max.x - j.max.x) - (Math.min(j.min.x, v.x) - j.min.x) / (b.min.x - j.min.x),
              (Math.max(j.max.y, v.y) - j.max.y) / (b.max.y - j.max.y) - (Math.min(j.min.y, v.y) - j.min.y) / (b.min.y - j.min.y)
            ).multiplyBy(c);
            s.panBy(I, { animate: !1 }), this._draggable._newPos._add(I), this._draggable._startPos._add(I), Se(l._icon, this._draggable._newPos), this._onDrag(n), this._panRequest = zt(this._adjustPan.bind(this, n));
          }
        },
        _onDragStart: function() {
          this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
        },
        _onPreDrag: function(n) {
          this._marker.options.autoPan && (Ut(this._panRequest), this._panRequest = zt(this._adjustPan.bind(this, n)));
        },
        _onDrag: function(n) {
          var l = this._marker, s = l._shadow, c = hi(l._icon), h = l._map.layerPointToLatLng(c);
          s && Se(s, c), l._latlng = h, n.latlng = h, n.oldLatLng = this._oldLatLng, l.fire("move", n).fire("drag", n);
        },
        _onDragEnd: function(n) {
          Ut(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", n);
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
          P(this, l), this._latlng = F(n);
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
          return this._latlng = F(n), this.update(), this.fire("move", { oldLatLng: l, latlng: this._latlng });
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
          s !== this._icon && (this._icon && this._removeIcon(), c = !0, n.title && (s.title = n.title), s.tagName === "IMG" && (s.alt = n.alt || "")), At(s, l), n.keyboard && (s.tabIndex = "0", s.setAttribute("role", "button")), this._icon = s, n.riseOnHover && this.on({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && bt(s, "focus", this._panOnFocus, this);
          var h = n.icon.createShadow(this._shadow), v = !1;
          h !== this._shadow && (this._removeShadow(), v = !0), h && (At(h, l), h.alt = ""), this._shadow = h, n.opacity < 1 && this._updateOpacity(), c && this.getPane().appendChild(this._icon), this._initInteraction(), h && v && this.getPane(n.shadowPane).appendChild(this._shadow);
        },
        _removeIcon: function() {
          this.options.riseOnHover && this.off({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && ie(this._icon, "focus", this._panOnFocus, this), ne(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null;
        },
        _removeShadow: function() {
          this._shadow && ne(this._shadow), this._shadow = null;
        },
        _setPos: function(n) {
          this._icon && Se(this._icon, n), this._shadow && Se(this._shadow, n), this._zIndex = n.y + this.options.zIndexOffset, this._resetZIndex();
        },
        _updateZIndex: function(n) {
          this._icon && (this._icon.style.zIndex = this._zIndex + n);
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center).round();
          this._setPos(l);
        },
        _initInteraction: function() {
          if (this.options.interactive && (At(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), ks)) {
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
            var l = this.options.icon.options, s = l.iconSize ? nt(l.iconSize) : nt(0, 0), c = l.iconAnchor ? nt(l.iconAnchor) : nt(0, 0);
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
      function Bc(n, l) {
        return new oo(n, l);
      }
      var mi = yn.extend({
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
          return P(this, n), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && n && Object.prototype.hasOwnProperty.call(n, "weight") && this._updateBounds()), this;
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
      }), da = mi.extend({
        // @section
        // @aka CircleMarker options
        options: {
          fill: !0,
          // @option radius: Number = 10
          // Radius of the circle marker, in pixels
          radius: 10
        },
        initialize: function(n, l) {
          P(this, l), this._latlng = F(n), this._radius = this.options.radius;
        },
        // @method setLatLng(latLng: LatLng): this
        // Sets the position of a circle marker to a new location.
        setLatLng: function(n) {
          var l = this._latlng;
          return this._latlng = F(n), this.redraw(), this.fire("move", { oldLatLng: l, latlng: this._latlng });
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
          return mi.prototype.setStyle.call(this, n), this.setRadius(l), this;
        },
        _project: function() {
          this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds();
        },
        _updateBounds: function() {
          var n = this._radius, l = this._radiusY || n, s = this._clickTolerance(), c = [n + s, l + s];
          this._pxBounds = new Rt(this._point.subtract(c), this._point.add(c));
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
        return new da(n, l);
      }
      var yr = da.extend({
        initialize: function(n, l, s) {
          if (typeof l == "number" && (l = _({}, s, { radius: l })), P(this, l), this._latlng = F(n), isNaN(this.options.radius))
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
          return new he(
            this._map.layerPointToLatLng(this._point.subtract(n)),
            this._map.layerPointToLatLng(this._point.add(n))
          );
        },
        setStyle: mi.prototype.setStyle,
        _project: function() {
          var n = this._latlng.lng, l = this._latlng.lat, s = this._map, c = s.options.crs;
          if (c.distance === Et.distance) {
            var h = Math.PI / 180, v = this._mRadius / Et.R / h, b = s.project([l + v, n]), C = s.project([l - v, n]), j = b.add(C).divideBy(2), I = s.unproject(j).lat, lt = Math.acos((Math.cos(v * h) - Math.sin(l * h) * Math.sin(I * h)) / (Math.cos(l * h) * Math.cos(I * h))) / h;
            (isNaN(lt) || lt === 0) && (lt = v / Math.cos(Math.PI / 180 * l)), this._point = j.subtract(s.getPixelOrigin()), this._radius = isNaN(lt) ? 0 : j.x - s.project([I, n - lt]).x, this._radiusY = j.y - b.y;
          } else {
            var St = c.unproject(c.project(this._latlng).subtract([this._mRadius, 0]));
            this._point = s.latLngToLayerPoint(this._latlng), this._radius = this._point.x - s.latLngToLayerPoint(St).x;
          }
          this._updateBounds();
        }
      });
      function Ps(n, l, s) {
        return new yr(n, l, s);
      }
      var Zn = mi.extend({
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
          P(this, l), this._setLatLngs(n);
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
            for (var j = this._parts[b], I = 1, lt = j.length; I < lt; I++) {
              h = j[I - 1], v = j[I];
              var St = c(n, h, v, !0);
              St < l && (l = St, s = c(n, h, v));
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
          return l = l || this._defaultShape(), n = F(n), l.push(n), this._bounds.extend(n), this.redraw();
        },
        _setLatLngs: function(n) {
          this._bounds = new he(), this._latlngs = this._convertLatLngs(n);
        },
        _defaultShape: function() {
          return _n(this._latlngs) ? this._latlngs : this._latlngs[0];
        },
        // recursively convert latlngs input into actual LatLng instances; calculate bounds along the way
        _convertLatLngs: function(n) {
          for (var l = [], s = _n(n), c = 0, h = n.length; c < h; c++)
            s ? (l[c] = F(n[c]), this._bounds.extend(l[c])) : l[c] = this._convertLatLngs(n[c]);
          return l;
        },
        _project: function() {
          var n = new Rt();
          this._rings = [], this._projectLatlngs(this._latlngs, this._rings, n), this._bounds.isValid() && n.isValid() && (this._rawPxBounds = n, this._updateBounds());
        },
        _updateBounds: function() {
          var n = this._clickTolerance(), l = new tt(n, n);
          this._rawPxBounds && (this._pxBounds = new Rt([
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
            var l = this._parts, s, c, h, v, b, C, j;
            for (s = 0, h = 0, v = this._rings.length; s < v; s++)
              for (j = this._rings[s], c = 0, b = j.length; c < b - 1; c++)
                C = ao(j[c], j[c + 1], n, c, !0), C && (l[h] = l[h] || [], l[h].push(C[0]), (C[1] !== j[c + 1] || c === b - 2) && (l[h].push(C[1]), h++));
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
          var s, c, h, v, b, C, j = this._clickTolerance();
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (s = 0, v = this._parts.length; s < v; s++)
            for (C = this._parts[s], c = 0, b = C.length, h = b - 1; c < b; h = c++)
              if (!(!l && c === 0) && ca(n, C[h], C[c]) <= j)
                return !0;
          return !1;
        }
      });
      function qs(n, l) {
        return new Zn(n, l);
      }
      Zn._flat = pr;
      var Bi = Zn.extend({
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
          return ua(this._defaultShape(), this._map.options.crs);
        },
        _convertLatLngs: function(n) {
          var l = Zn.prototype._convertLatLngs.call(this, n), s = l.length;
          return s >= 2 && l[0] instanceof H && l[0].equals(l[s - 1]) && l.pop(), l;
        },
        _setLatLngs: function(n) {
          Zn.prototype._setLatLngs.call(this, n), _n(this._latlngs) && (this._latlngs = [this._latlngs]);
        },
        _defaultShape: function() {
          return _n(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0];
        },
        _clipPoints: function() {
          var n = this._renderer._bounds, l = this.options.weight, s = new tt(l, l);
          if (n = new Rt(n.min.subtract(s), n.max.add(s)), this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(n))) {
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
          var l = !1, s, c, h, v, b, C, j, I;
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (v = 0, j = this._parts.length; v < j; v++)
            for (s = this._parts[v], b = 0, I = s.length, C = I - 1; b < I; C = b++)
              c = s[b], h = s[C], c.y > n.y != h.y > n.y && n.x < (h.x - c.x) * (n.y - c.y) / (h.y - c.y) + c.x && (l = !l);
          return l || Zn.prototype._containsPoint.call(this, n, !0);
        }
      });
      function Ys(n, l) {
        return new Bi(n, l);
      }
      var We = ti.extend({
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
          P(this, l), this._layers = {}, n && this.addData(n);
        },
        // @method addData( <GeoJSON> data ): this
        // Adds a GeoJSON object to the layer.
        addData: function(n) {
          var l = rt(n) ? n : n.features, s, c, h;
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
        var s = n.type === "Feature" ? n.geometry : n, c = s ? s.coordinates : null, h = [], v = l && l.pointToLayer, b = l && l.coordsToLatLng || br, C, j, I, lt;
        if (!c && !s)
          return null;
        switch (s.type) {
          case "Point":
            return C = b(c), Gs(v, n, C, l);
          case "MultiPoint":
            for (I = 0, lt = c.length; I < lt; I++)
              C = b(c[I]), h.push(Gs(v, n, C, l));
            return new ti(h);
          case "LineString":
          case "MultiLineString":
            return j = pl(c, s.type === "LineString" ? 0 : 1, b), new Zn(j, l);
          case "Polygon":
          case "MultiPolygon":
            return j = pl(c, s.type === "Polygon" ? 1 : 2, b), new Bi(j, l);
          case "GeometryCollection":
            for (I = 0, lt = s.geometries.length; I < lt; I++) {
              var St = ro({
                geometry: s.geometries[I],
                type: "Feature",
                properties: n.properties
              }, l);
              St && h.push(St);
            }
            return new ti(h);
          case "FeatureCollection":
            for (I = 0, lt = s.features.length; I < lt; I++) {
              var Ot = ro(s.features[I], l);
              Ot && h.push(Ot);
            }
            return new ti(h);
          default:
            throw new Error("Invalid GeoJSON object.");
        }
      }
      function Gs(n, l, s, c) {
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
        return n = F(n), n.alt !== void 0 ? [k(n.lng, l), k(n.lat, l), k(n.alt, l)] : [k(n.lng, l), k(n.lat, l)];
      }
      function pi(n, l, s, c) {
        for (var h = [], v = 0, b = n.length; v < b; v++)
          h.push(l ? pi(n[v], _n(n[v]) ? 0 : l - 1, s, c) : so(n[v], c));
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
      var ma = {
        toGeoJSON: function(n) {
          return Hn(this, {
            type: "Point",
            coordinates: so(this.getLatLng(), n)
          });
        }
      };
      oo.include(ma), yr.include(ma), da.include(ma), Zn.include({
        toGeoJSON: function(n) {
          var l = !_n(this._latlngs), s = pi(this._latlngs, l ? 1 : 0, !1, n);
          return Hn(this, {
            type: (l ? "Multi" : "") + "LineString",
            coordinates: s
          });
        }
      }), Bi.include({
        toGeoJSON: function(n) {
          var l = !_n(this._latlngs), s = l && !_n(this._latlngs[0]), c = pi(this._latlngs, s ? 2 : l ? 1 : 0, !0, n);
          return l || (c = [c]), Hn(this, {
            type: (s ? "Multi" : "") + "Polygon",
            coordinates: c
          });
        }
      }), fa.include({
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
        return new We(n, l);
      }
      var Vs = xr, pa = yn.extend({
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
          this._url = n, this._bounds = w(l), P(this, s);
        },
        onAdd: function() {
          this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (At(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset();
        },
        onRemove: function() {
          ne(this._image), this.options.interactive && this.removeInteractiveTarget(this._image);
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
          var n = this._url.tagName === "IMG", l = this._image = n ? this._url : Jt("img");
          if (At(l, "leaflet-image-layer"), this._zoomAnimated && At(l, "leaflet-zoom-animated"), this.options.className && At(l, this.options.className), l.onselectstart = T, l.onmousemove = T, l.onload = E(this.fire, this, "load"), l.onerror = E(this._overlayOnError, this, "error"), (this.options.crossOrigin || this.options.crossOrigin === "") && (l.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), n) {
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
          var n = this._image, l = new Rt(
            this._map.latLngToLayerPoint(this._bounds.getNorthWest()),
            this._map.latLngToLayerPoint(this._bounds.getSouthEast())
          ), s = l.getSize();
          Se(n, l.min), n.style.width = s.x + "px", n.style.height = s.y + "px";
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
        return new pa(n, l, s);
      }, Tr = pa.extend({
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
          var n = this._url.tagName === "VIDEO", l = this._image = n ? this._url : Jt("video");
          if (At(l, "leaflet-image-layer"), this._zoomAnimated && At(l, "leaflet-zoom-animated"), this.options.className && At(l, this.options.className), l.onselectstart = T, l.onmousemove = T, l.onloadeddata = E(this.fire, this, "load"), n) {
            for (var s = l.getElementsByTagName("source"), c = [], h = 0; h < s.length; h++)
              c.push(s[h].src);
            this._url = s.length > 0 ? c : [l.src];
            return;
          }
          rt(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(l.style, "objectFit") && (l.style.objectFit = "fill"), l.autoplay = !!this.options.autoplay, l.loop = !!this.options.loop, l.muted = !!this.options.muted, l.playsInline = !!this.options.playsInline;
          for (var v = 0; v < this._url.length; v++) {
            var b = Jt("source");
            b.src = this._url[v], l.appendChild(b);
          }
        }
        // @method getElement(): HTMLVideoElement
        // Returns the instance of [`HTMLVideoElement`](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement)
        // used by this overlay.
      });
      function Xs(n, l, s) {
        return new Tr(n, l, s);
      }
      var wr = pa.extend({
        _initImage: function() {
          var n = this._image = this._url;
          At(n, "leaflet-image-layer"), this._zoomAnimated && At(n, "leaflet-zoom-animated"), this.options.className && At(n, this.options.className), n.onselectstart = T, n.onmousemove = T;
        }
        // @method getElement(): SVGElement
        // Returns the instance of [`SVGElement`](https://developer.mozilla.org/docs/Web/API/SVGElement)
        // used by this overlay.
      });
      function jc(n, l, s) {
        return new wr(n, l, s);
      }
      var kn = yn.extend({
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
          n && (n instanceof H || rt(n)) ? (this._latlng = F(n), P(this, l)) : (P(this, n), this._source = l), this.options.content && (this._content = this.options.content);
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
          this._zoomAnimated = n._zoomAnimated, this._container || this._initLayout(), n._fadeAnimated && on(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), n._fadeAnimated && on(this._container, 1), this.bringToFront(), this.options.interactive && (At(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
        },
        onRemove: function(n) {
          n._fadeAnimated ? (on(this._container, 0), this._removeTimeout = setTimeout(E(ne, void 0, this._container), 200)) : ne(this._container), this.options.interactive && (se(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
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
          return this._latlng = F(n), this._map && (this._updatePosition(), this._adjustPan()), this;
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
            var n = this._map.latLngToLayerPoint(this._latlng), l = nt(this.options.offset), s = this._getAnchor();
            this._zoomAnimated ? Se(this._container, n.add(s)) : l = l.add(n).add(s);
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
          return h instanceof n ? (P(h, c), h._source = this) : (h = l && !c ? l : new n(c, this), h.setContent(s)), h;
        }
      });
      var co = kn.extend({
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
          return n = arguments.length ? n : this._source._map, !n.hasLayer(this) && n._popup && n._popup.options.autoClose && n.removeLayer(n._popup), n._popup = this, kn.prototype.openOn.call(this, n);
        },
        onAdd: function(n) {
          kn.prototype.onAdd.call(this, n), n.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, !0), this._source instanceof mi || this._source.on("preclick", vn));
        },
        onRemove: function(n) {
          kn.prototype.onRemove.call(this, n), n.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, !0), this._source instanceof mi || this._source.off("preclick", vn));
        },
        getEvents: function() {
          var n = kn.prototype.getEvents.call(this);
          return (this.options.closeOnClick !== void 0 ? this.options.closeOnClick : this._map.options.closePopupOnClick) && (n.preclick = this.close), this.options.keepInView && (n.moveend = this._adjustPan), n;
        },
        _initLayout: function() {
          var n = "leaflet-popup", l = this._container = Jt(
            "div",
            n + " " + (this.options.className || "") + " leaflet-zoom-animated"
          ), s = this._wrapper = Jt("div", n + "-content-wrapper", l);
          if (this._contentNode = Jt("div", n + "-content", s), oa(l), ur(this._contentNode), bt(l, "contextmenu", vn), this._tipContainer = Jt("div", n + "-tip-container", l), this._tip = Jt("div", n + "-tip", this._tipContainer), this.options.closeButton) {
            var c = this._closeButton = Jt("a", n + "-close-button", l);
            c.setAttribute("role", "button"), c.setAttribute("aria-label", "Close popup"), c.href = "#close", c.innerHTML = '<span aria-hidden="true">&#215;</span>', bt(c, "click", function(h) {
              Ae(h), this.close();
            }, this);
          }
        },
        _updateLayout: function() {
          var n = this._contentNode, l = n.style;
          l.width = "", l.whiteSpace = "nowrap";
          var s = n.offsetWidth;
          s = Math.min(s, this.options.maxWidth), s = Math.max(s, this.options.minWidth), l.width = s + 1 + "px", l.whiteSpace = "", l.height = "";
          var c = n.offsetHeight, h = this.options.maxHeight, v = "leaflet-popup-scrolled";
          h && c > h ? (l.height = h + "px", At(n, v)) : se(n, v), this._containerWidth = this._container.offsetWidth;
        },
        _animateZoom: function(n) {
          var l = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center), s = this._getAnchor();
          Se(this._container, l.add(s));
        },
        _adjustPan: function() {
          if (this.options.autoPan) {
            if (this._map._panAnim && this._map._panAnim.stop(), this._autopanning) {
              this._autopanning = !1;
              return;
            }
            var n = this._map, l = parseInt(ll(this._container, "marginBottom"), 10) || 0, s = this._container.offsetHeight + l, c = this._containerWidth, h = new tt(this._containerLeft, -s - this._containerBottom);
            h._add(hi(this._container));
            var v = n.layerPointToContainerPoint(h), b = nt(this.options.autoPanPadding), C = nt(this.options.autoPanPaddingTopLeft || b), j = nt(this.options.autoPanPaddingBottomRight || b), I = n.getSize(), lt = 0, St = 0;
            v.x + c + j.x > I.x && (lt = v.x + c - I.x + j.x), v.x - lt - C.x < 0 && (lt = v.x - C.x), v.y + s + j.y > I.y && (St = v.y + s - I.y + j.y), v.y - St - C.y < 0 && (St = v.y - C.y), (lt || St) && (this.options.keepInView && (this._autopanning = !0), n.fire("autopanstart").panBy([lt, St]));
          }
        },
        _getAnchor: function() {
          return nt(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
        }
      }), Uc = function(n, l) {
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
            if (this._popup._source === l && !(l instanceof mi)) {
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
      var fo = kn.extend({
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
          kn.prototype.onAdd.call(this, n), this.setOpacity(this.options.opacity), n.fire("tooltipopen", { tooltip: this }), this._source && (this.addEventParent(this._source), this._source.fire("tooltipopen", { tooltip: this }, !0));
        },
        onRemove: function(n) {
          kn.prototype.onRemove.call(this, n), n.fire("tooltipclose", { tooltip: this }), this._source && (this.removeEventParent(this._source), this._source.fire("tooltipclose", { tooltip: this }, !0));
        },
        getEvents: function() {
          var n = kn.prototype.getEvents.call(this);
          return this.options.permanent || (n.preclick = this.close), n;
        },
        _initLayout: function() {
          var n = "leaflet-tooltip", l = n + " " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
          this._contentNode = this._container = Jt("div", l), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + U(this));
        },
        _updateLayout: function() {
        },
        _adjustPan: function() {
        },
        _setPosition: function(n) {
          var l, s, c = this._map, h = this._container, v = c.latLngToContainerPoint(c.getCenter()), b = c.layerPointToContainerPoint(n), C = this.options.direction, j = h.offsetWidth, I = h.offsetHeight, lt = nt(this.options.offset), St = this._getAnchor();
          C === "top" ? (l = j / 2, s = I) : C === "bottom" ? (l = j / 2, s = 0) : C === "center" ? (l = j / 2, s = I / 2) : C === "right" ? (l = 0, s = I / 2) : C === "left" ? (l = j, s = I / 2) : b.x < v.x ? (C = "right", l = 0, s = I / 2) : (C = "left", l = j + (lt.x + St.x) * 2, s = I / 2), n = n.subtract(nt(l, s, !0)).add(lt).add(St), se(h, "leaflet-tooltip-right"), se(h, "leaflet-tooltip-left"), se(h, "leaflet-tooltip-top"), se(h, "leaflet-tooltip-bottom"), At(h, "leaflet-tooltip-" + C), Se(h, n);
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
          return nt(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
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
          l && (bt(l, "focus", function() {
            this._tooltip._source = n, this.openTooltip();
          }, this), bt(l, "blur", this.closeTooltip, this));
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
      var ga = ha.extend({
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
            var c = nt(s.bgPos);
            l.style.backgroundPosition = -c.x + "px " + -c.y + "px";
          }
          return this._setIconStyles(l, "icon"), l;
        },
        createShadow: function() {
          return null;
        }
      });
      function zr(n) {
        return new ga(n);
      }
      ha.Default = dl;
      var va = yn.extend({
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
          updateWhenIdle: pt.mobile,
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
          P(this, n);
        },
        onAdd: function() {
          this._initContainer(), this._levels = {}, this._tiles = {}, this._resetView();
        },
        beforeAdd: function(n) {
          n._addZoomLimit(this);
        },
        onRemove: function(n) {
          this._removeAllTiles(), ne(this._container), n._removeZoomLimit(this), this._container = null, this._tileZoom = void 0;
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
          return this.options.updateWhenIdle || (this._onMove || (this._onMove = V(this._onMoveEnd, this.options.updateInterval, this)), n.move = this._onMove), this._zoomAnimated && (n.zoomanim = this._animateZoom), n;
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
          return n instanceof tt ? n : new tt(n, n);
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
          if (this._map && !pt.ielt9) {
            on(this._container, this.options.opacity);
            var n = +/* @__PURE__ */ new Date(), l = !1, s = !1;
            for (var c in this._tiles) {
              var h = this._tiles[c];
              if (!(!h.current || !h.loaded)) {
                var v = Math.min(1, (n - h.loaded) / 200);
                on(h.el, v), v < 1 ? l = !0 : (h.active ? s = !0 : this._onOpaqueTile(h), h.active = !0);
              }
            }
            s && !this._noPrune && this._pruneTiles(), l && (Ut(this._fadeFrame), this._fadeFrame = zt(this._updateOpacity, this));
          }
        },
        _onOpaqueTile: T,
        _initContainer: function() {
          this._container || (this._container = Jt("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container));
        },
        _updateLevels: function() {
          var n = this._tileZoom, l = this.options.maxZoom;
          if (n !== void 0) {
            for (var s in this._levels)
              s = Number(s), this._levels[s].el.children.length || s === n ? (this._levels[s].el.style.zIndex = l - Math.abs(n - s), this._onUpdateLevel(s)) : (ne(this._levels[s].el), this._removeTilesAtZoom(s), this._onRemoveLevel(s), delete this._levels[s]);
            var c = this._levels[n], h = this._map;
            return c || (c = this._levels[n] = {}, c.el = Jt("div", "leaflet-tile-container leaflet-zoom-animated", this._container), c.el.style.zIndex = l, c.origin = h.project(h.unproject(h.getPixelOrigin()), n).round(), c.zoom = n, this._setZoomTransform(c, h.getCenter(), h.getZoom()), T(c.el.offsetWidth), this._onCreateLevel(c)), this._level = c, c;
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
            ne(this._levels[n].el), this._onRemoveLevel(Number(n)), delete this._levels[n];
          this._removeAllTiles(), this._tileZoom = void 0;
        },
        _retainParent: function(n, l, s, c) {
          var h = Math.floor(n / 2), v = Math.floor(l / 2), b = s - 1, C = new tt(+h, +v);
          C.z = +b;
          var j = this._tileCoordsToKey(C), I = this._tiles[j];
          return I && I.active ? (I.retain = !0, !0) : (I && I.loaded && (I.retain = !0), b > c ? this._retainParent(h, v, b, c) : !1);
        },
        _retainChildren: function(n, l, s, c) {
          for (var h = 2 * n; h < 2 * n + 2; h++)
            for (var v = 2 * l; v < 2 * l + 2; v++) {
              var b = new tt(h, v);
              b.z = s + 1;
              var C = this._tileCoordsToKey(b), j = this._tiles[C];
              if (j && j.active) {
                j.retain = !0;
                continue;
              } else j && j.loaded && (j.retain = !0);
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
          pt.any3d ? mn(n.el, h, c) : Se(n.el, h);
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
          return new Rt(h.subtract(v), h.add(v));
        },
        // Private method to load tiles in the grid's active zoom level according to map bounds
        _update: function(n) {
          var l = this._map;
          if (l) {
            var s = this._clampZoom(l.getZoom());
            if (n === void 0 && (n = l.getCenter()), this._tileZoom !== void 0) {
              var c = this._getTiledPixelBounds(n), h = this._pxBoundsToTileRange(c), v = h.getCenter(), b = [], C = this.options.keepBuffer, j = new Rt(
                h.getBottomLeft().subtract([C, -C]),
                h.getTopRight().add([C, -C])
              );
              if (!(isFinite(h.min.x) && isFinite(h.min.y) && isFinite(h.max.x) && isFinite(h.max.y)))
                throw new Error("Attempted to load an infinite number of tiles");
              for (var I in this._tiles) {
                var lt = this._tiles[I].coords;
                (lt.z !== this._tileZoom || !j.contains(new tt(lt.x, lt.y))) && (this._tiles[I].current = !1);
              }
              if (Math.abs(s - this._tileZoom) > 1) {
                this._setView(n, s);
                return;
              }
              for (var St = h.min.y; St <= h.max.y; St++)
                for (var Ot = h.min.x; Ot <= h.max.x; Ot++) {
                  var Ze = new tt(Ot, St);
                  if (Ze.z = this._tileZoom, !!this._isValidTile(Ze)) {
                    var ve = this._tiles[this._tileCoordsToKey(Ze)];
                    ve ? ve.current = !0 : b.push(Ze);
                  }
                }
              if (b.sort(function(tn, ze) {
                return tn.distanceTo(v) - ze.distanceTo(v);
              }), b.length !== 0) {
                this._loading || (this._loading = !0, this.fire("loading"));
                var De = document.createDocumentFragment();
                for (Ot = 0; Ot < b.length; Ot++)
                  this._addTile(b[Ot], De);
                this._level.el.appendChild(De);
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
          var l = this._tileCoordsToNwSe(n), s = new he(l[0], l[1]);
          return this.options.noWrap || (s = this._map.wrapLatLngBounds(s)), s;
        },
        // converts tile coordinates to key for the tile cache
        _tileCoordsToKey: function(n) {
          return n.x + ":" + n.y + ":" + n.z;
        },
        // converts tile cache key to coordinates
        _keyToTileCoords: function(n) {
          var l = n.split(":"), s = new tt(+l[0], +l[1]);
          return s.z = +l[2], s;
        },
        _removeTile: function(n) {
          var l = this._tiles[n];
          l && (ne(l.el), delete this._tiles[n], this.fire("tileunload", {
            tile: l.el,
            coords: this._keyToTileCoords(n)
          }));
        },
        _initTile: function(n) {
          At(n, "leaflet-tile");
          var l = this.getTileSize();
          n.style.width = l.x + "px", n.style.height = l.y + "px", n.onselectstart = T, n.onmousemove = T, pt.ielt9 && this.options.opacity < 1 && on(n, this.options.opacity);
        },
        _addTile: function(n, l) {
          var s = this._getTilePos(n), c = this._tileCoordsToKey(n), h = this.createTile(this._wrapCoords(n), E(this._tileReady, this, n));
          this._initTile(h), this.createTile.length < 2 && zt(E(this._tileReady, this, n, null, h)), Se(h, s), this._tiles[c] = {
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
          s = this._tiles[c], s && (s.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? (on(s.el, 0), Ut(this._fadeFrame), this._fadeFrame = zt(this._updateOpacity, this)) : (s.active = !0, this._pruneTiles()), l || (At(s.el, "leaflet-tile-loaded"), this.fire("tileload", {
            tile: s.el,
            coords: n
          })), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), pt.ielt9 || !this._map._fadeAnimated ? zt(this._pruneTiles, this) : setTimeout(E(this._pruneTiles, this), 250)));
        },
        _getTilePos: function(n) {
          return n.scaleBy(this.getTileSize()).subtract(this._level.origin);
        },
        _wrapCoords: function(n) {
          var l = new tt(
            this._wrapX ? B(n.x, this._wrapX) : n.x,
            this._wrapY ? B(n.y, this._wrapY) : n.y
          );
          return l.z = n.z, l;
        },
        _pxBoundsToTileRange: function(n) {
          var l = this.getTileSize();
          return new Rt(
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
        return new va(n);
      }
      var ji = va.extend({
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
          this._url = n, l = P(this, l), l.detectRetina && pt.retina && l.maxZoom > 0 ? (l.tileSize = Math.floor(l.tileSize / 2), l.zoomReverse ? (l.zoomOffset--, l.minZoom = Math.min(l.maxZoom, l.minZoom + 1)) : (l.zoomOffset++, l.maxZoom = Math.max(l.minZoom, l.maxZoom - 1)), l.minZoom = Math.max(0, l.minZoom)) : l.zoomReverse ? l.minZoom = Math.min(l.maxZoom, l.minZoom) : l.maxZoom = Math.max(l.minZoom, l.maxZoom), typeof l.subdomains == "string" && (l.subdomains = l.subdomains.split("")), this.on("tileunload", this._onTileRemove);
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
          return bt(s, "load", E(this._tileOnLoad, this, l, s)), bt(s, "error", E(this._tileOnError, this, l, s)), (this.options.crossOrigin || this.options.crossOrigin === "") && (s.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (s.referrerPolicy = this.options.referrerPolicy), s.alt = "", s.src = this.getTileUrl(n), s;
        },
        // @section Extension methods
        // @uninheritable
        // Layers extending `TileLayer` might reimplement the following method.
        // @method getTileUrl(coords: Object): String
        // Called only internally, returns the URL for a tile given its coordinates.
        // Classes extending `TileLayer` can override this function to provide custom tile URL naming schemes.
        getTileUrl: function(n) {
          var l = {
            r: pt.retina ? "@2x" : "",
            s: this._getSubdomain(n),
            x: n.x,
            y: n.y,
            z: this._getZoomForUrl()
          };
          if (this._map && !this._map.options.crs.infinite) {
            var s = this._globalTileRange.max.y - n.y;
            this.options.tms && (l.y = s), l["-y"] = s;
          }
          return K(this._url, _(l, this.options));
        },
        _tileOnLoad: function(n, l) {
          pt.ielt9 ? setTimeout(E(n, this, null, l), 0) : n(null, l);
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
              l.src = wt;
              var s = this._tiles[n].coords;
              ne(l), delete this._tiles[n], this.fire("tileabort", {
                tile: l,
                coords: s
              });
            }
        },
        _removeTile: function(n) {
          var l = this._tiles[n];
          if (l)
            return l.el.setAttribute("src", wt), va.prototype._removeTile.call(this, n);
        },
        _tileReady: function(n, l, s) {
          if (!(!this._map || s && s.getAttribute("src") === wt))
            return va.prototype._tileReady.call(this, n, l, s);
        }
      });
      function Er(n, l) {
        return new ji(n, l);
      }
      var ho = ji.extend({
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
          l = P(this, l);
          var h = l.detectRetina && pt.retina ? 2 : 1, v = this.getTileSize();
          s.width = v.x * h, s.height = v.y * h, this.wmsParams = s;
        },
        onAdd: function(n) {
          this._crs = this.options.crs || n.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
          var l = this._wmsVersion >= 1.3 ? "crs" : "srs";
          this.wmsParams[l] = this._crs.code, ji.prototype.onAdd.call(this, n);
        },
        getTileUrl: function(n) {
          var l = this._tileCoordsToNwSe(n), s = this._crs, c = ee(s.project(l[0]), s.project(l[1])), h = c.min, v = c.max, b = (this._wmsVersion >= 1.3 && this._crs === Hs ? [h.y, h.x, v.y, v.x] : [h.x, h.y, v.x, v.y]).join(","), C = ji.prototype.getTileUrl.call(this, n);
          return C + G(this.wmsParams, C, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + b;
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
      ji.WMS = ho, Er.wms = Zc;
      var $e = yn.extend({
        // @section
        // @aka Renderer options
        options: {
          // @option padding: Number = 0.1
          // How much to extend the clip area around the map view (relative to its size)
          // e.g. 0.1 would be 10% of map view in each direction
          padding: 0.1
        },
        initialize: function(n) {
          P(this, n), U(this), this._layers = this._layers || {};
        },
        onAdd: function() {
          this._container || (this._initContainer(), At(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this);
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
          pt.any3d ? mn(this._container, v, s) : Se(this._container, v);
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
          this._bounds = new Rt(s, s.add(l.multiplyBy(1 + n * 2)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom();
        }
      }), mo = $e.extend({
        // @section
        // @aka Canvas options
        options: {
          // @option tolerance: Number = 0
          // How much to extend the click tolerance around a path/object on the map.
          tolerance: 0
        },
        getEvents: function() {
          var n = $e.prototype.getEvents.call(this);
          return n.viewprereset = this._onViewPreReset, n;
        },
        _onViewPreReset: function() {
          this._postponeUpdatePaths = !0;
        },
        onAdd: function() {
          $e.prototype.onAdd.call(this), this._draw();
        },
        _initContainer: function() {
          var n = this._container = document.createElement("canvas");
          bt(n, "mousemove", this._onMouseMove, this), bt(n, "click dblclick mousedown mouseup contextmenu", this._onClick, this), bt(n, "mouseout", this._handleMouseOut, this), n._leaflet_disable_events = !0, this._ctx = n.getContext("2d");
        },
        _destroyContainer: function() {
          Ut(this._redrawRequest), delete this._ctx, ne(this._container), ie(this._container), delete this._container;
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
            $e.prototype._update.call(this);
            var n = this._bounds, l = this._container, s = n.getSize(), c = pt.retina ? 2 : 1;
            Se(l, n.min), l.width = c * s.x, l.height = c * s.y, l.style.width = s.x + "px", l.style.height = s.y + "px", pt.retina && this._ctx.scale(2, 2), this._ctx.translate(-n.min.x, -n.min.y), this.fire("update");
          }
        },
        _reset: function() {
          $e.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths());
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
          var l = n._order, s = l.next, c = l.prev;
          s ? s.prev = c : this._drawLast = c, c ? c.next = s : this._drawFirst = s, delete n._order, delete this._layers[U(n)], this._requestRedraw(n);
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
          this._map && (this._extendRedrawBounds(n), this._redrawRequest = this._redrawRequest || zt(this._redraw, this));
        },
        _extendRedrawBounds: function(n) {
          if (n._pxBounds) {
            var l = (n.options.weight || 0) + 1;
            this._redrawBounds = this._redrawBounds || new Rt(), this._redrawBounds.extend(n._pxBounds.min.subtract([l, l])), this._redrawBounds.extend(n._pxBounds.max.add([l, l]));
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
            var s, c, h, v, b = n._parts, C = b.length, j = this._ctx;
            if (C) {
              for (j.beginPath(), s = 0; s < C; s++) {
                for (c = 0, h = b[s].length; c < h; c++)
                  v = b[s][c], j[c ? "lineTo" : "moveTo"](v.x, v.y);
                l && j.closePath();
              }
              this._fillStroke(j, n);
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
            c !== this._hoveredLayer && (this._handleMouseOut(n), c && (At(this._container, "leaflet-interactive"), this._fireEvent([c], n, "mouseover"), this._hoveredLayer = c)), this._fireEvent(this._hoveredLayer ? [this._hoveredLayer] : !1, n), this._mouseHoverThrottled = !0, setTimeout(E(function() {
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
      function _a(n) {
        return pt.canvas ? new mo(n) : null;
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
      })(), Is = {
        _initContainer: function() {
          this._container = Jt("div", "leaflet-vml-container");
        },
        _update: function() {
          this._map._animatingZoom || ($e.prototype._update.call(this), this.fire("update"));
        },
        _initPath: function(n) {
          var l = n._container = Ui("shape");
          At(l, "leaflet-vml-shape " + (this.options.className || "")), l.coordsize = "1 1", n._path = Ui("path"), l.appendChild(n._path), this._updateStyle(n), this._layers[U(n)] = n;
        },
        _addPath: function(n) {
          var l = n._container;
          this._container.appendChild(l), n.options.interactive && n.addInteractiveTarget(l);
        },
        _removePath: function(n) {
          var l = n._container;
          ne(l), n.removeInteractiveTarget(l), delete this._layers[U(n)];
        },
        _updateStyle: function(n) {
          var l = n._stroke, s = n._fill, c = n.options, h = n._container;
          h.stroked = !!c.stroke, h.filled = !!c.fill, c.stroke ? (l || (l = n._stroke = Ui("stroke")), h.appendChild(l), l.weight = c.weight + "px", l.color = c.color, l.opacity = c.opacity, c.dashArray ? l.dashStyle = rt(c.dashArray) ? c.dashArray.join(" ") : c.dashArray.replace(/( *, *)/g, " ") : l.dashStyle = "", l.endcap = c.lineCap.replace("butt", "flat"), l.joinstyle = c.lineJoin) : l && (h.removeChild(l), n._stroke = null), c.fill ? (s || (s = n._fill = Ui("fill")), h.appendChild(s), s.color = c.fillColor || c.color, s.opacity = c.fillOpacity) : s && (h.removeChild(s), n._fill = null);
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
      }, Pn = pt.vml ? Ui : st, qn = $e.extend({
        _initContainer: function() {
          this._container = Pn("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = Pn("g"), this._container.appendChild(this._rootGroup);
        },
        _destroyContainer: function() {
          ne(this._container), ie(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
        },
        _update: function() {
          if (!(this._map._animatingZoom && this._bounds)) {
            $e.prototype._update.call(this);
            var n = this._bounds, l = n.getSize(), s = this._container;
            (!this._svgSize || !this._svgSize.equals(l)) && (this._svgSize = l, s.setAttribute("width", l.x), s.setAttribute("height", l.y)), Se(s, n.min), s.setAttribute("viewBox", [n.min.x, n.min.y, l.x, l.y].join(" ")), this.fire("update");
          }
        },
        // methods below are called by vector layers implementations
        _initPath: function(n) {
          var l = n._path = Pn("path");
          n.options.className && At(l, n.options.className), n.options.interactive && At(l, "leaflet-interactive"), this._updateStyle(n), this._layers[U(n)] = n;
        },
        _addPath: function(n) {
          this._rootGroup || this._initContainer(), this._rootGroup.appendChild(n._path), n.addInteractiveTarget(n._path);
        },
        _removePath: function(n) {
          ne(n._path), n.removeInteractiveTarget(n._path), delete this._layers[U(n)];
        },
        _updatePath: function(n) {
          n._project(), n._update();
        },
        _updateStyle: function(n) {
          var l = n._path, s = n.options;
          l && (s.stroke ? (l.setAttribute("stroke", s.color), l.setAttribute("stroke-opacity", s.opacity), l.setAttribute("stroke-width", s.weight), l.setAttribute("stroke-linecap", s.lineCap), l.setAttribute("stroke-linejoin", s.lineJoin), s.dashArray ? l.setAttribute("stroke-dasharray", s.dashArray) : l.removeAttribute("stroke-dasharray"), s.dashOffset ? l.setAttribute("stroke-dashoffset", s.dashOffset) : l.removeAttribute("stroke-dashoffset")) : l.setAttribute("stroke", "none"), s.fill ? (l.setAttribute("fill", s.fillColor || s.color), l.setAttribute("fill-opacity", s.fillOpacity), l.setAttribute("fill-rule", s.fillRule || "evenodd")) : l.setAttribute("fill", "none"));
        },
        _updatePoly: function(n, l) {
          this._setPath(n, Ct(n._parts, l));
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
      pt.vml && qn.include(Is);
      function po(n) {
        return pt.svg || pt.vml ? new qn(n) : null;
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
          return this.options.preferCanvas && _a(n) || po(n);
        }
      });
      var Ar = Bi.extend({
        initialize: function(n, l) {
          Bi.prototype.initialize.call(this, this._boundsToLatLngs(n), l);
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
      function Zi(n, l) {
        return new Ar(n, l);
      }
      qn.create = Pn, qn.pointsToPath = Ct, We.geometryToLayer = ro, We.coordsToLatLng = br, We.coordsToLatLngs = pl, We.latLngToCoords = so, We.latLngsToCoords = pi, We.getFeature = Hn, We.asFeature = uo, Bt.mergeOptions({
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
          bt(this._container, "mousedown", this._onMouseDown, this);
        },
        removeHooks: function() {
          ie(this._container, "mousedown", this._onMouseDown, this);
        },
        moved: function() {
          return this._moved;
        },
        _destroy: function() {
          ne(this._pane), delete this._pane;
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
          this._clearDeferredResetState(), this._resetState(), na(), aa(), this._startPoint = this._map.mouseEventToContainerPoint(n), bt(document, {
            contextmenu: Fn,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseMove: function(n) {
          this._moved || (this._moved = !0, this._box = Jt("div", "leaflet-zoom-box", this._container), At(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(n);
          var l = new Rt(this._point, this._startPoint), s = l.getSize();
          Se(this._box, l.min), this._box.style.width = s.x + "px", this._box.style.height = s.y + "px";
        },
        _finish: function() {
          this._moved && (ne(this._box), se(this._container, "leaflet-crosshair")), rl(), la(), ie(document, {
            contextmenu: Fn,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseUp: function(n) {
          if (!(n.which !== 1 && n.button !== 1) && (this._finish(), !!this._moved)) {
            this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(E(this._resetState, this), 0);
            var l = new he(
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
            this._draggable = new Ge(n._mapPane, n._container), this._draggable.on({
              dragstart: this._onDragStart,
              drag: this._onDrag,
              dragend: this._onDragEnd
            }, this), this._draggable.on("predrag", this._onPreDragLimit, this), n.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), n.on("zoomend", this._onZoomEnd, this), n.whenReady(this._onZoomEnd, this));
          }
          At(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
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
            this._offsetLimit = ee(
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
            var h = this._lastPos.subtract(this._positions[0]), v = (this._lastTime - this._times[0]) / 1e3, b = s.easeLinearity, C = h.multiplyBy(b / v), j = C.distanceTo([0, 0]), I = Math.min(s.inertiaMaxSpeed, j), lt = C.multiplyBy(I / j), St = I / (s.inertiaDeceleration * b), Ot = lt.multiplyBy(-St / 2).round();
            !Ot.x && !Ot.y ? l.fire("moveend") : (Ot = l._limitOffset(Ot, l.options.maxBounds), zt(function() {
              l.panBy(Ot, {
                duration: St,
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
      var Ks = sn.extend({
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
          n.tabIndex <= 0 && (n.tabIndex = "0"), bt(n, {
            focus: this._onFocus,
            blur: this._onBlur,
            mousedown: this._onMouseDown
          }, this), this._map.on({
            focus: this._addHooks,
            blur: this._removeHooks
          }, this);
        },
        removeHooks: function() {
          this._removeHooks(), ie(this._map._container, {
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
          bt(document, "keydown", this._onKeyDown, this);
        },
        _removeHooks: function() {
          ie(document, "keydown", this._onKeyDown, this);
        },
        _onKeyDown: function(n) {
          if (!(n.altKey || n.ctrlKey || n.metaKey)) {
            var l = n.keyCode, s = this._map, c;
            if (l in this._panKeys) {
              if (!s._panAnim || !s._panAnim._inProgress)
                if (c = this._panKeys[l], n.shiftKey && (c = nt(c).multiplyBy(3)), s.options.maxBounds && (c = s._limitOffset(nt(c), s.options.maxBounds)), s.options.worldCopyJump) {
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
      Bt.addInitHook("addHandler", "keyboard", Ks), Bt.mergeOptions({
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
      var Js = sn.extend({
        addHooks: function() {
          bt(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
        },
        removeHooks: function() {
          ie(this._map._container, "wheel", this._onWheelScroll, this);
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
      Bt.addInitHook("addHandler", "scrollWheelZoom", Js);
      var Hc = 600;
      Bt.mergeOptions({
        // @section Touch interaction options
        // @option tapHold: Boolean
        // Enables simulation of `contextmenu` event, default is `true` for mobile Safari.
        tapHold: pt.touchNative && pt.safari && pt.mobile,
        // @option tapTolerance: Number = 15
        // The max number of pixels a user can shift his finger during touch
        // for it to be considered a valid tap.
        tapTolerance: 15
      });
      var Nr = sn.extend({
        addHooks: function() {
          bt(this._map._container, "touchstart", this._onDown, this);
        },
        removeHooks: function() {
          ie(this._map._container, "touchstart", this._onDown, this);
        },
        _onDown: function(n) {
          if (clearTimeout(this._holdTimeout), n.touches.length === 1) {
            var l = n.touches[0];
            this._startPos = this._newPos = new tt(l.clientX, l.clientY), this._holdTimeout = setTimeout(E(function() {
              this._cancel(), this._isTapValid() && (bt(document, "touchend", Ae), bt(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", l));
            }, this), Hc), bt(document, "touchend touchcancel contextmenu", this._cancel, this), bt(document, "touchmove", this._onMove, this);
          }
        },
        _cancelClickPrevent: function n() {
          ie(document, "touchend", Ae), ie(document, "touchend touchcancel", n);
        },
        _cancel: function() {
          clearTimeout(this._holdTimeout), ie(document, "touchend touchcancel contextmenu", this._cancel, this), ie(document, "touchmove", this._onMove, this);
        },
        _onMove: function(n) {
          var l = n.touches[0];
          this._newPos = new tt(l.clientX, l.clientY);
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
        touchZoom: pt.touch,
        // @option bounceAtZoomLimits: Boolean = true
        // Set it to false if you don't want the map to zoom beyond min/max zoom
        // and then bounce back when pinch-zooming.
        bounceAtZoomLimits: !0
      });
      var Lr = sn.extend({
        addHooks: function() {
          At(this._map._container, "leaflet-touch-zoom"), bt(this._map._container, "touchstart", this._onTouchStart, this);
        },
        removeHooks: function() {
          se(this._map._container, "leaflet-touch-zoom"), ie(this._map._container, "touchstart", this._onTouchStart, this);
        },
        _onTouchStart: function(n) {
          var l = this._map;
          if (!(!n.touches || n.touches.length !== 2 || l._animatingZoom || this._zooming)) {
            var s = l.mouseEventToContainerPoint(n.touches[0]), c = l.mouseEventToContainerPoint(n.touches[1]);
            this._centerPoint = l.getSize()._divideBy(2), this._startLatLng = l.containerPointToLatLng(this._centerPoint), l.options.touchZoom !== "center" && (this._pinchStartLatLng = l.containerPointToLatLng(s.add(c)._divideBy(2))), this._startDist = s.distanceTo(c), this._startZoom = l.getZoom(), this._moved = !1, this._zooming = !0, l._stop(), bt(document, "touchmove", this._onTouchMove, this), bt(document, "touchend touchcancel", this._onTouchEnd, this), Ae(n);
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
            this._moved || (l._moveStart(!0, !1), this._moved = !0), Ut(this._animRequest);
            var b = E(l._move, l, this._center, this._zoom, { pinch: !0, round: !1 }, void 0);
            this._animRequest = zt(b, this, !0), Ae(n);
          }
        },
        _onTouchEnd: function() {
          if (!this._moved || !this._zooming) {
            this._zooming = !1;
            return;
          }
          this._zooming = !1, Ut(this._animRequest), ie(document, "touchmove", this._onTouchMove, this), ie(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom));
        }
      });
      Bt.addInitHook("addHandler", "touchZoom", Lr), Bt.BoxZoom = Or, Bt.DoubleClickZoom = Mr, Bt.Drag = Cr, Bt.Keyboard = Ks, Bt.ScrollWheelZoom = Js, Bt.TapHold = Nr, Bt.TouchZoom = Lr, m.Bounds = Rt, m.Browser = pt, m.CRS = ut, m.Canvas = mo, m.Circle = yr, m.CircleMarker = da, m.Class = ce, m.Control = rn, m.DivIcon = ga, m.DivOverlay = kn, m.DomEvent = cr, m.DomUtil = Ec, m.Draggable = Ge, m.Evented = _t, m.FeatureGroup = ti, m.GeoJSON = We, m.GridLayer = va, m.Handler = sn, m.Icon = ha, m.ImageOverlay = pa, m.LatLng = H, m.LatLngBounds = he, m.Layer = yn, m.LayerGroup = fa, m.LineUtil = Mc, m.Map = Bt, m.Marker = oo, m.Mixin = Bs, m.Path = mi, m.Point = tt, m.PolyUtil = dr, m.Polygon = Bi, m.Polyline = Zn, m.Popup = co, m.PosAnimation = Di, m.Projection = _r, m.Rectangle = Ar, m.Renderer = $e, m.SVG = qn, m.SVGOverlay = wr, m.TileLayer = ji, m.Tooltip = fo, m.Transformation = ft, m.Util = be, m.VideoOverlay = Tr, m.bind = E, m.bounds = ee, m.canvas = _a, m.circle = Ps, m.circleMarker = ml, m.control = ra, m.divIcon = zr, m.extend = _, m.featureGroup = Dc, m.geoJSON = xr, m.geoJson = Vs, m.gridLayer = Qs, m.icon = Rc, m.imageOverlay = Sr, m.latLng = F, m.latLngBounds = w, m.layerGroup = Lc, m.map = Rs, m.marker = Bc, m.point = nt, m.polygon = Ys, m.polyline = qs, m.popup = Uc, m.rectangle = Zi, m.setOptions = P, m.stamp = U, m.svg = po, m.svgOverlay = jc, m.tileLayer = Er, m.tooltip = un, m.transformation = yt, m.version = p, m.videoOverlay = Xs;
      var Dr = window.L;
      m.noConflict = function() {
        return window.L = Dr, this;
      }, window.L = m;
    }));
  })(gs, gs.exports)), gs.exports;
}
var Tb = Sb();
const Ln = /* @__PURE__ */ yd(Tb), kv = [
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
], Ci = (u) => kv[u % kv.length];
function Qo(u) {
  const d = (m) => String(m).padStart(2, "0");
  return `${u.getFullYear()}-${d(u.getMonth() + 1)}-${d(u.getDate())}`;
}
function Ko(u, d) {
  const [m, p, _] = u.split("-").map(Number);
  return Qo(new Date(m, p - 1, _ + d));
}
const Bl = (u, d) => new Date(u * 1e3).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: d }), wb = (u, d) => new Date(u * 1e3).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short", timeZone: d });
function Ul(u) {
  const d = Math.round(u / 60);
  if (d < 60) return `${d}m`;
  const m = Math.floor(d / 60);
  return m >= 24 ? `${Math.floor(m / 24)}d ${m % 24}h` : `${m}h ${String(d % 60).padStart(2, "0")}m`;
}
const vs = (u) => `${(u / 1609.344).toFixed(1)} mi`;
function D0(u, d) {
  if (!u.length || d < u[0][0]) return null;
  let m = 0, p = u.length - 1;
  for (; m < p; ) {
    const Z = m + p + 1 >> 1;
    u[Z][0] <= d ? m = Z : p = Z - 1;
  }
  const _ = u[m], x = u[m + 1];
  if (!x || x[0] - _[0] > 3 * 3600 || _[6] === 0 && (_[3] ?? 0) < 7) return { lat: _[1], lon: _[2], fix: _ };
  const E = (d - _[0]) / (x[0] - _[0]);
  return { lat: _[1] + (x[1] - _[1]) * E, lon: _[2] + (x[2] - _[2]) * E, fix: _ };
}
function zb({ day: u, members: d, visible: m, t: p, focus: _, dark: x, wheelzLive: E, followId: Z, onLocate: U }) {
  const V = dt.useRef(null), B = dt.useRef(null), T = dt.useRef(null), k = dt.useRef(null), $ = dt.useRef(/* @__PURE__ */ new Map()), xt = dt.useRef(/* @__PURE__ */ new Map()), P = dt.useRef(/* @__PURE__ */ new Map()), G = dt.useRef(null), ot = (K, rt, mt, wt, X = 3600) => {
    const Q = P.current.get(wt);
    Q && cancelAnimationFrame(Q);
    const at = K.getLatLng(), jt = performance.now(), Nt = (zt) => {
      const Ut = Math.min(1, (zt - jt) / X);
      K.setLatLng([at.lat + (rt - at.lat) * Ut, at.lng + (mt - at.lng) * Ut]), Ut < 1 ? P.current.set(wt, requestAnimationFrame(Nt)) : P.current.delete(wt);
    };
    P.current.set(wt, requestAnimationFrame(Nt));
  };
  return dt.useEffect(() => {
    if (!V.current || B.current) return;
    const K = Ln.map(V.current, { zoomControl: !1, attributionControl: !0 }).setView([52.04, -1.32], 10);
    Ln.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      referrerPolicy: "strict-origin-when-cross-origin",
      className: x ? "l3-tiles-dark" : "",
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(K), Ln.control.zoom({ position: "bottomright" }).addTo(K), T.current = Ln.layerGroup().addTo(K), k.current = Ln.layerGroup().addTo(K), B.current = K;
    const rt = new ResizeObserver(() => K.invalidateSize());
    return rt.observe(V.current), () => {
      rt.disconnect(), K.remove(), B.current = null, $.current.clear();
      for (const mt of P.current.values()) cancelAnimationFrame(mt);
      P.current.clear();
    };
  }, [x]), dt.useEffect(() => {
    const K = B.current, rt = T.current;
    if (!K || !rt) return;
    rt.clearLayers();
    const mt = [];
    d.forEach((wt, X) => {
      const Q = u == null ? void 0 : u.members[wt.entity_id];
      if (!Q || !m.has(wt.entity_id) || E && E[wt.entity_id]) return;
      const at = Ci(X), jt = Q.fixes.filter((Nt) => Nt[0] <= p);
      if (jt.length > 1) {
        const Nt = jt.map((zt) => [zt[1], zt[2]]);
        Ln.polyline(Nt, { color: at, weight: 5, opacity: 0.9, lineCap: "round", lineJoin: "round" }).addTo(rt);
      }
      Q.fixes.forEach((Nt) => mt.push([Nt[1], Nt[2]])), Q.segments.forEach((Nt) => {
        Nt.type === "stay" && Nt.start <= p && Ln.circleMarker([Nt.lat, Nt.lon], { radius: 5, color: at, fillColor: at, fillOpacity: 0.5, weight: 1 }).bindTooltip(Nt.label).addTo(rt);
      });
    }), u && G.current !== u && mt.length && (K.fitBounds(Ln.latLngBounds(mt).pad(0.15), { maxZoom: 15 }), G.current = u);
  }, [u, d, m, p, E]), dt.useEffect(() => {
    const K = B.current;
    if (!K) return;
    const rt = /* @__PURE__ */ new Set();
    d.forEach((mt, wt) => {
      if (E && E[mt.entity_id]) return;
      const X = u == null ? void 0 : u.members[mt.entity_id], Q = X && m.has(mt.entity_id) ? D0(X.fixes, p) : null;
      if (!Q) return;
      rt.add(mt.entity_id);
      let at = $.current.get(mt.entity_id);
      if (at)
        at.setLatLng([Q.lat, Q.lon]);
      else {
        const jt = Ln.divIcon({
          className: "",
          iconSize: [34, 34],
          iconAnchor: [17, 17],
          html: `<div class="l3-pin" style="--c:${Ci(wt)};${mt.picture ? `background-image:url('${mt.picture}')` : ""}">${mt.picture ? "" : mt.name.slice(0, 1)}</div>`
        });
        at = Ln.marker([Q.lat, Q.lon], { icon: jt, title: mt.name }).addTo(K), at.on("click", () => U == null ? void 0 : U(mt.entity_id)), $.current.set(mt.entity_id, at);
      }
    });
    for (const [mt, wt] of $.current) rt.has(mt) || (wt.remove(), $.current.delete(mt));
  }, [u, d, m, p, E, U]), dt.useEffect(() => {
    var wt;
    const K = B.current, rt = k.current;
    if (!K || !rt) return;
    const mt = /* @__PURE__ */ new Set();
    rt.clearLayers();
    for (const [X, Q] of Object.entries(E ?? {})) {
      if (!m.has(X)) continue;
      mt.add(X);
      const at = d.findIndex((ce) => ce.entity_id === X), jt = ((wt = d[at]) == null ? void 0 : wt.name) ?? "Driving now", Nt = Ci(at), zt = Z === X;
      Q.route && Q.route.length > 1 && Ln.polyline(Q.route.map(([ce, $t]) => [ce, $t]), {
        color: Nt,
        weight: 4,
        opacity: 0.55,
        lineCap: "round",
        lineJoin: "round",
        dashArray: "1 8"
      }).addTo(rt);
      const Ut = Q.speed_mph != null ? `${Math.round(Q.speed_mph)} mph` : "";
      let be = xt.current.get(X);
      if (be)
        ot(be, Q.lat, Q.lon, X);
      else {
        const ce = Ln.divIcon({
          className: "",
          iconSize: [30, 30],
          iconAnchor: [15, 15],
          html: `<div class="l3-pin" style="--c:${Nt};border-color:#fff;box-shadow:0 0 0 3px color-mix(in srgb, var(--c) 55%, transparent)"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="${Q.heading != null ? `transform:rotate(${Q.heading}deg)` : ""}"><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11h1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-1H3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zm2.1 0h9.8l-1-3H8.1z"/></svg></div>`
        });
        be = Ln.marker([Q.lat, Q.lon], { icon: ce, title: `${jt} - driving now (Wheelz)`, zIndexOffset: 500 }).addTo(K), be.on("click", () => U == null ? void 0 : U(X)), be.bindTooltip("", { permanent: !0, direction: "top", offset: [0, -16], className: "l3-live-label" }), xt.current.set(X, be);
      }
      be.setTooltipContent(`${jt}${Ut ? ` · ${Ut}` : ""}${zt ? " · tracking" : ""}`), zt && K.panTo([Q.lat, Q.lon], { animate: !0, duration: 3.4, easeLinearity: 1 });
    }
    for (const [X, Q] of xt.current) if (!mt.has(X)) {
      Q.remove(), xt.current.delete(X);
      const at = P.current.get(X);
      at && (cancelAnimationFrame(at), P.current.delete(X));
    }
  }, [E, d, m, Z, U]), dt.useEffect(() => {
    _ && B.current && B.current.setView([_.lat, _.lon], 15);
  }, [_]), /* @__PURE__ */ S.jsx("div", { ref: V, className: "l3-map" });
}
const Eb = [7, 30, 90, 365];
function Ab({ hass: u, groupId: d, members: m, groupEntities: p }) {
  var rt, mt, wt;
  const [_, x] = dt.useState(30), [E, Z] = dt.useState(null), [U, V] = dt.useState(null), [B, T] = dt.useState(null), k = Qo(/* @__PURE__ */ new Date());
  dt.useEffect(() => {
    let X = !0;
    return Z(null), V(null), u.callWS({ type: "life360_history/stats", start: Ko(k, -(_ - 1)), end: k, group_id: d }).then((Q) => X && Z(Q)).catch((Q) => X && V((Q == null ? void 0 : Q.message) ?? String(Q))), () => {
      X = !1;
    };
  }, [u, d, _, k]);
  const $ = dt.useMemo(() => m.filter((X) => p.includes(X.entity_id)).map((X) => {
    const Q = E == null ? void 0 : E.members[X.entity_id], at = Object.values((Q == null ? void 0 : Q.daily) ?? {}), jt = (zt) => at.reduce((Ut, be) => Ut + be[zt], 0), Nt = jt("home_s") + jt("away_s");
    return {
      m: X,
      s: Q,
      distance: jt("distance_m"),
      trips: jt("trips"),
      drive: jt("drive_s"),
      homePct: Nt ? jt("home_s") / Nt * 100 : null,
      top: Math.max(0, ...at.map((zt) => zt.max_kmh ?? 0))
    };
  }), [E, m, p]), xt = dt.useMemo(() => {
    const X = [];
    for (let Q = _ - 1; Q >= 0; Q--) {
      const at = Ko(k, -Q);
      X.push({ date: at, total: $.reduce((jt, Nt) => {
        var zt, Ut;
        return jt + (((Ut = (zt = Nt.s) == null ? void 0 : zt.daily[at]) == null ? void 0 : Ut.distance_m) ?? 0);
      }, 0) });
    }
    return X;
  }, [$, _, k]), P = Math.max(1, ...xt.map((X) => X.total)), G = $.find((X) => X.m.entity_id === B) ?? null, ot = $.reduce((X, Q) => ({ d: X.d + Q.distance, t: X.t + Q.trips, dr: X.dr + Q.drive }), { d: 0, t: 0, dr: 0 }), K = (X) => X.split(" ").map((Q) => Q[0]).slice(0, 2).join("").toUpperCase();
  return /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 1100, margin: "0 auto" }, children: [
    /* @__PURE__ */ S.jsx("div", { style: { display: "flex", gap: 6 }, children: Eb.map((X) => /* @__PURE__ */ S.jsx("button", { className: "l3-btn", "data-active": X === _, onClick: () => x(X), children: X === 365 ? "12 months" : `${X} days` }, X)) }),
    U && /* @__PURE__ */ S.jsx("div", { className: "l3-card", style: { padding: 16, color: "#f87171" }, children: U }),
    !E && !U && /* @__PURE__ */ S.jsx("div", { className: "l3-muted", style: { padding: 16 }, children: "Crunching the history…" }),
    E && /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
      /* @__PURE__ */ S.jsxs("div", { style: { display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }, children: [
        /* @__PURE__ */ S.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ S.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Distance" }),
          /* @__PURE__ */ S.jsx("b", { children: vs(ot.d) })
        ] }),
        /* @__PURE__ */ S.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ S.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Trips" }),
          /* @__PURE__ */ S.jsx("b", { children: ot.t })
        ] }),
        /* @__PURE__ */ S.jsxs("div", { className: "l3-stat", children: [
          /* @__PURE__ */ S.jsx("span", { className: "l3-muted", style: { fontSize: 12 }, children: "Time driving" }),
          /* @__PURE__ */ S.jsx("b", { children: Ul(ot.dr) })
        ] })
      ] }),
      /* @__PURE__ */ S.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ S.jsx("div", { className: "l3-muted", style: { fontSize: 12, marginBottom: 10 }, children: "Distance per day. Straight lines between reports, so a lower bound." }),
        /* @__PURE__ */ S.jsxs("svg", { viewBox: `0 0 ${xt.length * 10} 100`, preserveAspectRatio: "none", style: { width: "100%", height: 140 }, children: [
          /* @__PURE__ */ S.jsx("defs", { children: /* @__PURE__ */ S.jsxs("linearGradient", { id: "g", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ S.jsx("stop", { offset: "0", stopColor: "var(--accent)" }),
            /* @__PURE__ */ S.jsx("stop", { offset: "1", stopColor: "var(--accent)", stopOpacity: ".25" })
          ] }) }),
          xt.map((X, Q) => {
            const at = X.total / P * 96;
            return /* @__PURE__ */ S.jsx("rect", { x: Q * 10 + 1.5, y: 100 - at, width: 7, height: at, rx: 2, fill: "url(#g)", children: /* @__PURE__ */ S.jsx("title", { children: `${X.date}: ${vs(X.total)}` }) }, X.date);
          })
        ] }),
        /* @__PURE__ */ S.jsxs("div", { className: "l3-muted", style: { display: "flex", justifyContent: "space-between", fontSize: 11, marginTop: 6 }, children: [
          /* @__PURE__ */ S.jsx("span", { children: (rt = xt[0]) == null ? void 0 : rt.date }),
          /* @__PURE__ */ S.jsxs("span", { children: [
            "busiest ",
            vs(P)
          ] }),
          /* @__PURE__ */ S.jsx("span", { children: (mt = xt.at(-1)) == null ? void 0 : mt.date })
        ] })
      ] }),
      /* @__PURE__ */ S.jsx("div", { className: "l3-card", style: { padding: 6, overflowX: "auto" }, children: /* @__PURE__ */ S.jsxs("table", { style: { width: "100%", fontSize: 14, borderCollapse: "collapse" }, children: [
        /* @__PURE__ */ S.jsx("thead", { className: "l3-muted", style: { textAlign: "left", fontSize: 11, textTransform: "uppercase", letterSpacing: ".07em" }, children: /* @__PURE__ */ S.jsx("tr", { children: ["Member", "Distance", "Trips", "Driving", "At home", "Top speed"].map((X) => /* @__PURE__ */ S.jsx("th", { style: { padding: "10px 12px", fontWeight: 600 }, children: X }, X)) }) }),
        /* @__PURE__ */ S.jsx("tbody", { children: $.map((X) => {
          const Q = Ci(m.indexOf(X.m));
          return /* @__PURE__ */ S.jsxs("tr", { className: "l3-row", style: { display: "table-row", borderTop: "1px solid var(--line)" }, onClick: () => T(X.m.entity_id), children: [
            /* @__PURE__ */ S.jsx("td", { style: { padding: "10px 12px" }, children: /* @__PURE__ */ S.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 10 }, children: [
              /* @__PURE__ */ S.jsx("span", { className: "l3-avatar", style: { "--c": Q, backgroundColor: Q, backgroundImage: X.m.picture ? `url(${X.m.picture})` : void 0, width: 28, height: 28 }, children: X.m.picture ? "" : K(X.m.name) }),
              X.m.name
            ] }) }),
            /* @__PURE__ */ S.jsx("td", { children: vs(X.distance) }),
            /* @__PURE__ */ S.jsx("td", { children: X.trips }),
            /* @__PURE__ */ S.jsx("td", { children: Ul(X.drive) }),
            /* @__PURE__ */ S.jsx("td", { children: X.homePct == null ? "–" : `${Math.round(X.homePct)}%` }),
            /* @__PURE__ */ S.jsx("td", { children: X.top ? `${Math.round(X.top * 0.621371)} mph` : "–" })
          ] }, X.m.entity_id);
        }) })
      ] }) }),
      G && /* @__PURE__ */ S.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ S.jsxs("div", { style: { fontWeight: 650, marginBottom: 8 }, children: [
          G.m.name,
          ": where the time went"
        ] }),
        (((wt = G.s) == null ? void 0 : wt.places) ?? []).slice(0, 12).map((X) => {
          var at, jt;
          const Q = ((jt = (at = G.s) == null ? void 0 : at.places[0]) == null ? void 0 : jt.total_s) || 1;
          return /* @__PURE__ */ S.jsxs("div", { style: { padding: "6px 0" }, children: [
            /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 13.5 }, children: [
              /* @__PURE__ */ S.jsx("span", { children: X.label }),
              /* @__PURE__ */ S.jsxs("span", { className: "l3-muted", children: [
                Ul(X.total_s),
                " · ",
                X.visits,
                " visit",
                X.visits === 1 ? "" : "s"
              ] })
            ] }),
            /* @__PURE__ */ S.jsx("div", { style: { height: 5, borderRadius: 5, background: "var(--line)", marginTop: 5 }, children: /* @__PURE__ */ S.jsx("div", { style: { height: 5, borderRadius: 5, width: `${X.total_s / Q * 100}%`, background: "var(--accent)" } }) })
          ] }, X.label);
        })
      ] }),
      /* @__PURE__ */ S.jsx("div", { className: "l3-muted", style: { fontSize: 12 }, children: "History only goes back as far as it has been stored, so early weeks may be thin." })
    ] })
  ] });
}
const Pv = ["#22c55e", "#f59e0b", "#a855f7", "#14b8a6", "#ec4899", "#84cc16", "#06b6d4", "#f97316", "#eab308", "#10b981", "#8b5cf6"], qv = (u) => {
  if (u === "Home") return "#60a5fa";
  let d = 0;
  for (const m of u) d = d * 31 + m.charCodeAt(0) >>> 0;
  return Pv[d % Pv.length];
}, Ob = (u) => u.split(" ").map((d) => d[0]).slice(0, 2).join("").toUpperCase();
function Mb({ day: u, members: d, groupMembers: m, date: p, setDate: _, tz: x }) {
  const [E, Z] = dt.useState(null), U = Qo(/* @__PURE__ */ new Date()), V = (P) => {
    var G;
    return ((G = d.find((ot) => ot.entity_id === P)) == null ? void 0 : G.name) ?? P;
  }, B = u ? u.end - u.start : 1, T = Array.from({ length: 9 }, (P, G) => G * 3), k = dt.useMemo(() => {
    var G;
    if (!u) return [];
    const P = [];
    for (const ot of m)
      for (const K of ((G = u.members[ot.entity_id]) == null ? void 0 : G.segments) ?? [])
        K.type === "trip" && (K.start >= u.start && K.from && P.push({ ts: K.start, id: ot.entity_id, text: `left ${K.from}`, out: !0 }), !K.ongoing && K.end < u.end && K.to && P.push({ ts: K.end, id: ot.entity_id, text: `arrived at ${K.to}`, out: !1 }));
    return P.sort((ot, K) => ot.ts - K.ts);
  }, [u, m]), $ = ((u == null ? void 0 : u.meetups) ?? []).filter((P) => P.members.some((G) => m.some((ot) => ot.entity_id === G))), xt = dt.useMemo(() => {
    var G;
    const P = /* @__PURE__ */ new Set();
    for (const ot of m) for (const K of ((G = u == null ? void 0 : u.members[ot.entity_id]) == null ? void 0 : G.segments) ?? []) K.type === "stay" && P.add(K.label);
    return [...P].sort();
  }, [u, m]);
  return /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 1100, margin: "0 auto" }, children: [
    /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ S.jsx("button", { className: "l3-btn l3-icon", onClick: () => _(Ko(p, -1)), children: /* @__PURE__ */ S.jsx(re, { icon: N0 }) }),
      /* @__PURE__ */ S.jsx("input", { type: "date", className: "l3-input", value: p, max: U, onChange: (P) => P.target.value && _(P.target.value) }),
      /* @__PURE__ */ S.jsx("button", { className: "l3-btn l3-icon", disabled: p >= U, onClick: () => _(Ko(p, 1)), children: /* @__PURE__ */ S.jsx(re, { icon: L0 }) })
    ] }),
    /* @__PURE__ */ S.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
      /* @__PURE__ */ S.jsx("div", { style: { fontWeight: 650, marginBottom: 12 }, children: "Everyone's day" }),
      !u && /* @__PURE__ */ S.jsx("div", { className: "l3-muted", children: "Loading…" }),
      u && /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
        /* @__PURE__ */ S.jsxs("div", { style: { display: "grid", gridTemplateColumns: "150px 1fr", rowGap: 8, alignItems: "center" }, children: [
          m.map((P) => {
            var ot;
            const G = ((ot = u.members[P.entity_id]) == null ? void 0 : ot.segments) ?? [];
            return [
              /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 }, children: [
                /* @__PURE__ */ S.jsx("span", { className: "l3-avatar", style: { "--c": Ci(d.indexOf(P)), backgroundColor: Ci(d.indexOf(P)), backgroundImage: P.picture ? `url(${P.picture})` : void 0, width: 26, height: 26 }, children: P.picture ? "" : Ob(P.name) }),
                /* @__PURE__ */ S.jsx("span", { style: { fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: P.name.split(" ")[0] })
              ] }, P.entity_id + "n"),
              /* @__PURE__ */ S.jsx("div", { style: { position: "relative", height: 24, borderRadius: 8, background: "var(--line)", overflow: "hidden" }, children: G.map((K) => {
                const rt = Math.max(0, (K.start - u.start) / B) * 100, mt = (Math.min(K.end, u.end) - Math.max(K.start, u.start)) / B * 100, wt = K.type === "stay" ? K.label : `${K.from ?? "?"} → ${K.to ?? "…"}`, X = K.type === "trip" && K.wheelz, Q = `${P.name}: ${wt} (${Bl(K.start, x)}–${Bl(K.end, x)}, ${Ul(K.end - K.start)})` + (X ? ` · ${X.max_mph != null ? Math.round(X.max_mph) + " mph peak" : ""}${X.stop_count != null ? `, ${X.stop_count} stops` : ""}${X.vehicle ? `, ${X.vehicle}` : ""} (Wheelz)` : "");
                return /* @__PURE__ */ S.jsx(
                  "div",
                  {
                    onMouseEnter: () => Z(Q),
                    onMouseLeave: () => Z(null),
                    style: {
                      position: "absolute",
                      left: `${rt}%`,
                      width: `${Math.max(mt, 0.4)}%`,
                      top: 0,
                      bottom: 0,
                      background: K.type === "stay" ? qv(K.label) : "repeating-linear-gradient(135deg, var(--accent) 0 5px, color-mix(in srgb, var(--accent) 45%, transparent) 5px 10px)",
                      opacity: K.type === "stay" ? 0.85 : 1
                    }
                  },
                  K.start
                );
              }) }, P.entity_id + "b")
            ];
          }),
          /* @__PURE__ */ S.jsx("div", {}),
          /* @__PURE__ */ S.jsx("div", { style: { position: "relative", height: 16 }, children: T.map((P) => /* @__PURE__ */ S.jsxs("span", { className: "l3-muted", style: { position: "absolute", left: `${P / 24 * 100}%`, transform: "translateX(-50%)", fontSize: 11 }, children: [
            String(P).padStart(2, "0"),
            ":00"
          ] }, P)) })
        ] }),
        /* @__PURE__ */ S.jsx("div", { className: "l3-muted", style: { fontSize: 12, minHeight: 18, marginTop: 6 }, children: E ?? "Hover a block for details" }),
        /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }, children: [
          xt.map((P) => /* @__PURE__ */ S.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }, children: [
            /* @__PURE__ */ S.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: qv(P) } }),
            P
          ] }, P)),
          /* @__PURE__ */ S.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }, children: [
            /* @__PURE__ */ S.jsx("span", { style: { width: 10, height: 10, borderRadius: 3, background: "repeating-linear-gradient(135deg, var(--accent) 0 3px, transparent 3px 6px)", border: "1px solid var(--accent)" } }),
            "Travelling"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ S.jsxs("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }, children: [
      /* @__PURE__ */ S.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ S.jsxs("div", { style: { fontWeight: 650, marginBottom: 8 }, children: [
          /* @__PURE__ */ S.jsx(re, { icon: fb, style: { marginRight: 8, color: "var(--accent)" } }),
          "Together"
        ] }),
        $.length === 0 && /* @__PURE__ */ S.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "Nobody crossed paths for 15 minutes or more." }),
        $.map((P) => /* @__PURE__ */ S.jsxs("div", { style: { padding: "8px 0", borderTop: "1px solid var(--line)" }, children: [
          /* @__PURE__ */ S.jsx("div", { style: { fontSize: 14, fontWeight: 550 }, children: P.members.map((G) => V(G).split(" ")[0]).join(", ") }),
          /* @__PURE__ */ S.jsxs("div", { className: "l3-muted", style: { fontSize: 12.5 }, children: [
            P.label,
            " · ",
            Bl(P.start, x),
            "–",
            Bl(P.end, x),
            " · ",
            Ul(P.end - P.start)
          ] })
        ] }, P.start + P.label))
      ] }),
      /* @__PURE__ */ S.jsxs("div", { className: "l3-card", style: { padding: 18 }, children: [
        /* @__PURE__ */ S.jsx("div", { style: { fontWeight: 650, marginBottom: 8 }, children: "Activity" }),
        k.length === 0 && /* @__PURE__ */ S.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "No arrivals or departures." }),
        k.map((P, G) => /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderTop: "1px solid var(--line)", fontSize: 13.5 }, children: [
          /* @__PURE__ */ S.jsx("span", { className: "l3-muted", style: { width: 44, fontVariantNumeric: "tabular-nums" }, children: Bl(P.ts, x) }),
          /* @__PURE__ */ S.jsx(re, { icon: P.out ? lb : sb, className: "l3-muted" }),
          /* @__PURE__ */ S.jsxs("span", { children: [
            /* @__PURE__ */ S.jsx("b", { style: { fontWeight: 600 }, children: V(P.id).split(" ")[0] }),
            " ",
            P.text
          ] })
        ] }, G))
      ] })
    ] })
  ] });
}
function Cb({ hass: u, groupId: d, members: m }) {
  const [p, _] = dt.useState(null), [x, E] = dt.useState(null), [Z, U] = dt.useState(90), [V, B] = dt.useState({}), T = dt.useCallback(() => {
    _(null), u.callWS({ type: "life360_history/places", days: Z, group_id: d }).then((G) => _(G.places)).catch((G) => E((G == null ? void 0 : G.message) ?? String(G)));
  }, [u, Z, d]);
  dt.useEffect(T, [T]);
  const k = async (G, ot) => {
    const K = (V[ot] ?? "").trim();
    K && (await u.callWS({ type: "life360_history/save_place", name: K, lat: G.lat, lon: G.lon }), B((rt) => ({ ...rt, [ot]: "" })), T());
  }, $ = async (G) => {
    await u.callWS({ type: "life360_history/delete_place", lat: G.lat, lon: G.lon }), T();
  }, xt = (G) => {
    var ot;
    return ((ot = m.find((K) => K.entity_id === G)) == null ? void 0 : ot.name.split(" ")[0]) ?? G;
  }, P = Math.max(1, ...(p ?? []).map((G) => G.total_s));
  return /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 900, margin: "0 auto" }, children: [
    /* @__PURE__ */ S.jsx("div", { style: { display: "flex", gap: 6 }, children: [30, 90, 365].map((G) => /* @__PURE__ */ S.jsx("button", { className: "l3-btn", "data-active": G === Z, onClick: () => U(G), children: G === 365 ? "12 months" : `${G} days` }, G)) }),
    /* @__PURE__ */ S.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "Places where people spent time, grouped by location. Give one a name and it is used everywhere (map, day view, stats)." }),
    x && /* @__PURE__ */ S.jsx("div", { className: "l3-card", style: { padding: 16, color: "#f87171" }, children: x }),
    !p && !x && /* @__PURE__ */ S.jsx("div", { className: "l3-muted", children: "Finding places…" }),
    (p == null ? void 0 : p.length) === 0 && /* @__PURE__ */ S.jsx("div", { className: "l3-card l3-muted", style: { padding: 16 }, children: "No place has been visited more than once yet. Come back once there is more history." }),
    p == null ? void 0 : p.map((G, ot) => /* @__PURE__ */ S.jsxs("div", { className: "l3-card", style: { padding: 14 }, children: [
      /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
        /* @__PURE__ */ S.jsx(re, { icon: M0, style: { color: G.named ? "var(--accent)" : "var(--muted)" } }),
        /* @__PURE__ */ S.jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ S.jsx("div", { style: { fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: G.label }),
          /* @__PURE__ */ S.jsxs("div", { className: "l3-muted", style: { fontSize: 12 }, children: [
            Ul(G.total_s),
            " · ",
            G.visits,
            " visits · ",
            G.members.slice(0, 4).map(xt).join(", "),
            G.members.length > 4 ? ` +${G.members.length - 4}` : ""
          ] })
        ] }),
        G.named && /* @__PURE__ */ S.jsx("button", { className: "l3-btn l3-icon", title: "Remove name", onClick: () => $(G), children: /* @__PURE__ */ S.jsx(re, { icon: C0 }) })
      ] }),
      /* @__PURE__ */ S.jsx("div", { style: { height: 4, borderRadius: 4, background: "var(--line)", margin: "10px 0" }, children: /* @__PURE__ */ S.jsx("div", { style: { height: 4, borderRadius: 4, width: `${G.total_s / P * 100}%`, background: "var(--accent)" } }) }),
      /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", gap: 8 }, children: [
        /* @__PURE__ */ S.jsx(
          "input",
          {
            className: "l3-input",
            style: { flex: 1 },
            placeholder: G.named ? "Rename…" : "Name this place…",
            value: V[ot] ?? "",
            onChange: (K) => B((rt) => ({ ...rt, [ot]: K.target.value })),
            onKeyDown: (K) => K.key === "Enter" && k(G, ot)
          }
        ),
        /* @__PURE__ */ S.jsx("button", { className: "l3-btn l3-icon", disabled: !(V[ot] ?? "").trim(), onClick: () => k(G, ot), children: /* @__PURE__ */ S.jsx(re, { icon: bb }) })
      ] })
    ] }, `${G.lat},${G.lon}`))
  ] });
}
function Nb({ hass: u, members: d, links: m, onLinksChanged: p }) {
  const [_, x] = dt.useState(null), [E, Z] = dt.useState(null), U = dt.useCallback(() => {
    u.callWS({ type: "life360_history/wheelz_friends" }).then(x).catch((B) => Z((B == null ? void 0 : B.message) ?? String(B)));
  }, [u]);
  dt.useEffect(U, [U]);
  const V = async (B, T) => {
    const k = await u.callWS({ type: "life360_history/save_link", entity_id: B, wheelz_username: T });
    p(k.links);
  };
  return E ? /* @__PURE__ */ S.jsx("div", { className: "l3-card", style: { padding: 16, color: "#f87171" }, children: E }) : _ ? _.available ? /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 640, margin: "0 auto" }, children: [
    /* @__PURE__ */ S.jsx("div", { className: "l3-muted", style: { fontSize: 13 }, children: "Match each person to their Wheelz account. Once linked, their driving trips pick up real speed, G-force, stop and idle data from Wheelz instead of the Life360-only estimate." }),
    d.map((B) => /* @__PURE__ */ S.jsxs("div", { className: "l3-card", style: { padding: 14, display: "flex", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ S.jsx(re, { icon: uc, style: { color: m[B.entity_id] ? "var(--accent)" : "var(--muted)" } }),
      /* @__PURE__ */ S.jsx("div", { style: { flex: 1, minWidth: 0, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: B.name }),
      /* @__PURE__ */ S.jsxs(
        "select",
        {
          className: "l3-select",
          value: m[B.entity_id] ?? "",
          onChange: (T) => V(B.entity_id, T.target.value || null),
          children: [
            /* @__PURE__ */ S.jsx("option", { value: "", children: "Not linked" }),
            _.friends.map((T) => /* @__PURE__ */ S.jsxs("option", { value: T.username, children: [
              T.display_name,
              T.is_driving ? " · driving now" : ""
            ] }, T.username))
          ]
        }
      )
    ] }, B.entity_id))
  ] }) : /* @__PURE__ */ S.jsx("div", { className: "l3-card l3-muted", style: { padding: 16, maxWidth: 560, margin: "0 auto" }, children: "Wheelz History isn't set up on this Home Assistant yet, so there's nothing to link. Once it's installed and configured, come back here to match each person to their Wheelz account - once linked, their trips show real speed, G-force and stop data pulled from Wheelz instead of an estimate." }) : /* @__PURE__ */ S.jsx("div", { className: "l3-muted", children: "Loading…" });
}
const Yv = [60, 300, 900, 1800];
function Lb({ hass: u }) {
  var yt, Fe;
  const [d, m] = dt.useState(null), [p, _] = dt.useState("map"), [x, E] = dt.useState({}), [Z, U] = dt.useState({}), [V, B] = dt.useState("all"), [T, k] = dt.useState(Qo(/* @__PURE__ */ new Date())), [$, xt] = dt.useState(null), [P, G] = dt.useState(null), [ot, K] = dt.useState(/* @__PURE__ */ new Set()), [rt, mt] = dt.useState(0), [wt, X] = dt.useState(!1), [Q, at] = dt.useState(Yv[1]), [jt, Nt] = dt.useState(!1), [zt, Ut] = dt.useState(() => window.innerHeight > 720), [be, ce] = dt.useState(null), [$t, et] = dt.useState(null), _t = ((yt = u.themes) == null ? void 0 : yt.darkMode) ?? !0;
  dt.useEffect(() => {
    u.callWS({ type: "life360_history/overview" }).then((J) => {
      m(J), E(J.wheelz_links);
      const st = J.preferred_group && J.groups.some((Xt) => Xt.id === J.preferred_group) ? J.preferred_group : null, Ct = J.groups.find((Xt) => Xt.name.toLowerCase() === "family");
      B(st ?? (Ct == null ? void 0 : Ct.id) ?? J.default_group);
    }).catch((J) => G((J == null ? void 0 : J.message) ?? String(J)));
  }, [u]);
  const tt = dt.useCallback((J) => {
    u.callWS({ type: "life360_history/set_default_group", group_id: J }).catch(() => {
    }), m((st) => st && { ...st, preferred_group: J });
  }, [u]), Zt = (d == null ? void 0 : d.groups.find((J) => J.id === V)) ?? null, nt = dt.useMemo(() => (d == null ? void 0 : d.members) ?? [], [d]), Rt = dt.useMemo(() => nt.filter((J) => Zt == null ? void 0 : Zt.entity_ids.includes(J.entity_id)), [nt, Zt]), ee = dt.useMemo(() => new Set(Rt.map((J) => J.entity_id).filter((J) => !ot.has(J))), [Rt, ot]);
  dt.useEffect(() => {
    if (!d || !Zt) return;
    let J = !0;
    return X(!1), u.callWS({ type: "life360_history/day", date: T, group_id: V }).then((st) => {
      if (!J) return;
      xt(st);
      const Ct = d.now;
      mt(Ct >= st.start && Ct < st.end ? Ct : st.end - 1);
    }).catch((st) => J && G((st == null ? void 0 : st.message) ?? String(st))), () => {
      J = !1;
    };
  }, [u, d, Zt, V, T]);
  const he = dt.useRef(0);
  dt.useEffect(() => {
    if (!wt || !$) return;
    let J = performance.now();
    const st = (Ct) => {
      const Xt = (Ct - J) / 1e3;
      J = Ct, mt((Yt) => {
        const Be = Yt + Xt * Q;
        return Be >= $.end - 1 ? (X(!1), $.end - 1) : Be;
      }), he.current = requestAnimationFrame(st);
    };
    return he.current = requestAnimationFrame(st), () => cancelAnimationFrame(he.current);
  }, [wt, Q, $]);
  const w = dt.useCallback((J) => K((st) => {
    const Ct = new Set(st);
    return Ct.has(J) ? Ct.delete(J) : Ct.add(J), Ct;
  }), []), H = dt.useCallback((J) => {
    _("map");
    const st = Z[J];
    if (st) {
      ce({ lat: st.lat, lon: st.lon }), et((Yt) => Yt === J ? null : J);
      return;
    }
    et(null);
    const Ct = $ == null ? void 0 : $.members[J], Xt = Ct ? D0(Ct.fixes, rt) : null;
    Xt && ce({ lat: Xt.lat, lon: Xt.lon });
  }, [Z, $, rt]);
  if (dt.useEffect(() => {
    if (!(d != null && d.wheelz_available) || p !== "map" || T !== Qo(/* @__PURE__ */ new Date())) return;
    let J = !0;
    const st = () => u.callWS({ type: "life360_history/wheelz_live" }).then((Xt) => J && U(Xt.live)).catch(() => {
    });
    st();
    const Ct = setInterval(st, 4e3);
    return () => {
      J = !1, clearInterval(Ct);
    };
  }, [u, d, p, T]), dt.useEffect(() => {
    $t && !Z[$t] && et(null);
  }, [Z, $t]), P) return /* @__PURE__ */ S.jsxs("div", { className: "l3-root", style: { padding: 24, color: "#f87171" }, children: [
    "Could not load: ",
    P
  ] });
  if (!d) return /* @__PURE__ */ S.jsx("div", { className: "l3-root l3-muted", style: { padding: 24 }, children: "Loading…" });
  const F = d.time_zone, ut = Rt.flatMap(
    (J) => {
      var st;
      return (((st = $ == null ? void 0 : $.members[J.entity_id]) == null ? void 0 : st.segments) ?? []).filter((Ct) => Ct.type === "trip" && ee.has(J.entity_id)).map((Ct) => ({ m: J, s: Ct }));
    }
  ).sort((J, st) => st.s.start - J.s.start), Et = Qo(/* @__PURE__ */ new Date()), Ht = $ ? $.end - $.start : 1, qt = (/* @__PURE__ */ new Date(T + "T12:00:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }), ft = (J) => J.split(" ").map((st) => st[0]).slice(0, 2).join("").toUpperCase();
  return /* @__PURE__ */ S.jsxs("div", { className: "l3-root", children: [
    p === "map" && /* @__PURE__ */ S.jsx(zb, { day: $, members: nt, visible: ee, t: rt, focus: be, dark: _t, wheelzLive: Z, followId: $t, onLocate: H }),
    /* @__PURE__ */ S.jsxs("div", { className: "l3-glass", style: { position: "absolute", top: 16, left: 16, right: 16, zIndex: 1e3, display: "flex", alignItems: "center", gap: 10, padding: "8px 10px 8px 16px", flexWrap: "wrap" }, children: [
      p === "map" && /* @__PURE__ */ S.jsx("button", { className: "l3-btn l3-icon", "data-active": zt, onClick: () => Ut((J) => !J), title: "People and trips panels", children: /* @__PURE__ */ S.jsx(re, { icon: ob }) }),
      /* @__PURE__ */ S.jsx("div", { style: { fontWeight: 700, letterSpacing: "-.01em" }, children: "Life360 History" }),
      /* @__PURE__ */ S.jsxs("label", { style: { position: "relative", display: "inline-flex", alignItems: "center", marginLeft: 8 }, children: [
        /* @__PURE__ */ S.jsx(re, { icon: rb, className: "l3-muted", style: { position: "absolute", left: 12, pointerEvents: "none", fontSize: 12 } }),
        /* @__PURE__ */ S.jsx("select", { className: "l3-select", style: { paddingLeft: 32 }, value: V, onChange: (J) => {
          B(J.target.value), K(/* @__PURE__ */ new Set());
        }, children: d.groups.map((J) => /* @__PURE__ */ S.jsxs("option", { value: J.id, children: [
          J.name,
          " · ",
          J.entity_ids.length
        ] }, J.id)) })
      ] }),
      /* @__PURE__ */ S.jsx(
        "button",
        {
          className: "l3-btn l3-icon",
          "data-active": d.preferred_group === V,
          title: d.preferred_group === V ? "Default group - shown whenever you open this" : "Make this the default group shown on open",
          onClick: () => tt(V),
          children: /* @__PURE__ */ S.jsx(re, { icon: _b })
        }
      ),
      /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", gap: 6, marginLeft: 4 }, children: [
        /* @__PURE__ */ S.jsxs("button", { className: "l3-btn", "data-active": p === "map", onClick: () => _("map"), children: [
          /* @__PURE__ */ S.jsx(re, { icon: cb }),
          "Map"
        ] }),
        /* @__PURE__ */ S.jsxs("button", { className: "l3-btn", "data-active": p === "day", onClick: () => _("day"), children: [
          /* @__PURE__ */ S.jsx(re, { icon: pb }),
          "Day"
        ] }),
        /* @__PURE__ */ S.jsxs("button", { className: "l3-btn", "data-active": p === "stats", onClick: () => _("stats"), children: [
          /* @__PURE__ */ S.jsx(re, { icon: yb }),
          "Stats"
        ] }),
        /* @__PURE__ */ S.jsxs("button", { className: "l3-btn", "data-active": p === "places", onClick: () => _("places"), children: [
          /* @__PURE__ */ S.jsx(re, { icon: M0 }),
          "Places"
        ] }),
        d.wheelz_available && /* @__PURE__ */ S.jsxs("button", { className: "l3-btn", "data-active": p === "links", onClick: () => _("links"), children: [
          /* @__PURE__ */ S.jsx(re, { icon: gb }),
          "Wheelz"
        ] })
      ] }),
      p === "map" && $t && /* @__PURE__ */ S.jsxs("button", { className: "l3-btn", style: { background: "color-mix(in srgb, var(--accent) 22%, transparent)" }, onClick: () => et(null), children: [
        /* @__PURE__ */ S.jsx(re, { icon: Zv }),
        "Tracking ",
        ((Fe = nt.find((J) => J.entity_id === $t)) == null ? void 0 : Fe.name.split(" ")[0]) ?? "them",
        /* @__PURE__ */ S.jsx(re, { icon: C0, style: { marginLeft: 4 } })
      ] }),
      /* @__PURE__ */ S.jsxs(
        "button",
        {
          className: "l3-btn",
          style: { marginLeft: "auto" },
          title: "Ask Life360 for fresh locations (shown for about a minute)",
          disabled: jt,
          onClick: async () => {
            Nt(!0);
            try {
              await u.callWS({ type: "life360_history/refresh", entity_ids: [...ee].slice(0, 25) });
            } finally {
              setTimeout(() => Nt(!1), 15e3);
            }
          },
          children: [
            /* @__PURE__ */ S.jsx(re, { icon: db, spin: jt }),
            jt ? "Asked" : "Refresh now"
          ]
        }
      ),
      /* @__PURE__ */ S.jsxs("div", { className: "l3-muted", style: { fontSize: 12 }, children: [
        d.fix_count.toLocaleString(),
        " reports",
        d.bounds ? ` since ${wb(d.bounds[0], F)}` : ""
      ] })
    ] }),
    p === "stats" ? /* @__PURE__ */ S.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ S.jsx(Ab, { hass: u, groupId: V, members: nt, groupEntities: (Zt == null ? void 0 : Zt.entity_ids) ?? [] }) }) : p === "day" ? /* @__PURE__ */ S.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ S.jsx(Mb, { day: $, members: nt, groupMembers: Rt, date: T, setDate: k, tz: F }) }) : p === "places" ? /* @__PURE__ */ S.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ S.jsx(Cb, { hass: u, groupId: V, members: nt }) }) : p === "links" ? /* @__PURE__ */ S.jsx("div", { className: "l3-page l3-scroll", children: /* @__PURE__ */ S.jsx(Nb, { hass: u, members: nt, links: x, onLinksChanged: E }) }) : /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
      zt && /* @__PURE__ */ S.jsxs("div", { className: "l3-glass l3-scroll", style: { position: "absolute", top: 78, left: 16, bottom: 112, width: 316, zIndex: 900, display: "flex", flexDirection: "column", overflow: "auto", padding: 10 }, children: [
        /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, padding: 2 }, children: [
          /* @__PURE__ */ S.jsx("button", { className: "l3-btn l3-icon", onClick: () => k(Ko(T, -1)), children: /* @__PURE__ */ S.jsx(re, { icon: N0 }) }),
          /* @__PURE__ */ S.jsxs("label", { style: { flex: 1, textAlign: "center", position: "relative", cursor: "pointer" }, children: [
            /* @__PURE__ */ S.jsx("div", { style: { fontWeight: 650, fontSize: 14 }, children: T === Et ? "Today" : qt.split(" ")[0] }),
            /* @__PURE__ */ S.jsx("div", { className: "l3-muted", style: { fontSize: 11 }, children: qt.split(" ").slice(1).join(" ") }),
            /* @__PURE__ */ S.jsx(
              "input",
              {
                type: "date",
                value: T,
                max: Et,
                onChange: (J) => J.target.value && k(J.target.value),
                style: { position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%" }
              }
            )
          ] }),
          /* @__PURE__ */ S.jsx("button", { className: "l3-btn l3-icon", disabled: T >= Et, onClick: () => k(Ko(T, 1)), children: /* @__PURE__ */ S.jsx(re, { icon: L0 }) })
        ] }),
        /* @__PURE__ */ S.jsx("div", { className: "l3-section", children: "People" }),
        Rt.map((J) => {
          var Be;
          const st = nt.indexOf(J), Ct = ((Be = $ == null ? void 0 : $.members[J.entity_id]) == null ? void 0 : Be.fixes.length) ?? 0, Xt = !ee.has(J.entity_id), Yt = !!Z[J.entity_id];
          return /* @__PURE__ */ S.jsxs("div", { className: "l3-row", style: { paddingRight: 6 }, children: [
            /* @__PURE__ */ S.jsxs(
              "button",
              {
                style: { all: "unset", display: "flex", alignItems: "center", gap: ".65rem", flex: 1, minWidth: 0, cursor: "pointer" },
                onClick: () => w(J.entity_id),
                children: [
                  /* @__PURE__ */ S.jsx("span", { className: "l3-avatar", "data-off": Xt, style: { "--c": Ci(st), backgroundColor: Ci(st), backgroundImage: J.picture ? `url(${J.picture})` : void 0 }, children: J.picture ? "" : ft(J.name) }),
                  /* @__PURE__ */ S.jsxs("span", { style: { flex: 1, minWidth: 0, opacity: Xt ? 0.45 : 1 }, children: [
                    /* @__PURE__ */ S.jsx("span", { style: { display: "block", fontSize: 14, fontWeight: 550, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: J.name }),
                    Yt && /* @__PURE__ */ S.jsxs("span", { style: { fontSize: 11, color: "var(--accent)" }, children: [
                      /* @__PURE__ */ S.jsx(re, { icon: uc, style: { marginRight: 3, fontSize: 9 } }),
                      "Driving now"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ S.jsx("span", { className: "l3-pill", children: Ct ? `${Ct}` : "none" }),
            /* @__PURE__ */ S.jsx(
              "button",
              {
                className: "l3-btn l3-icon",
                title: Yt ? "Jump to them and track live" : "Jump to their location",
                "data-active": $t === J.entity_id,
                style: { width: 30, height: 30, marginLeft: 4 },
                onClick: (ri) => {
                  ri.stopPropagation(), H(J.entity_id);
                },
                children: /* @__PURE__ */ S.jsx(re, { icon: Zv })
              }
            )
          ] }, J.entity_id);
        })
      ] }),
      zt && /* @__PURE__ */ S.jsxs("div", { className: "l3-glass l3-scroll", style: { position: "absolute", top: 78, right: 16, bottom: 112, width: 316, zIndex: 900, display: "flex", flexDirection: "column", overflow: "auto", padding: 10 }, children: [
        /* @__PURE__ */ S.jsx("div", { className: "l3-section", children: "Trips · newest first" }),
        ut.length === 0 && /* @__PURE__ */ S.jsx("div", { className: "l3-muted", style: { padding: "4px 12px 12px", fontSize: 13 }, children: "Nothing on the move this day." }),
        ut.map(({ m: J, s: st }) => /* @__PURE__ */ S.jsxs(
          "button",
          {
            className: "l3-row",
            style: { alignItems: "flex-start" },
            onClick: () => {
              mt(st.start);
              const Ct = st.points[0];
              Ct && ce({ lat: Ct[1], lon: Ct[2] });
            },
            children: [
              /* @__PURE__ */ S.jsx("span", { className: "l3-avatar", style: { "--c": Ci(nt.indexOf(J)), backgroundColor: "color-mix(in srgb, var(--c) 30%, transparent)", width: "2rem", height: "2rem", boxShadow: "none" }, children: /* @__PURE__ */ S.jsx(re, { icon: st.driving ? uc : ub }) }),
              /* @__PURE__ */ S.jsxs("span", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ S.jsxs("span", { style: { display: "flex", justifyContent: "space-between", fontSize: 13.5, fontWeight: 550 }, children: [
                  /* @__PURE__ */ S.jsx("span", { children: J.name.split(" ")[0] }),
                  /* @__PURE__ */ S.jsx("span", { className: "l3-muted", style: { fontWeight: 400 }, children: Bl(st.start, F) })
                ] }),
                /* @__PURE__ */ S.jsxs("span", { className: "l3-muted", style: { display: "block", fontSize: 12 }, children: [
                  st.from ?? "?",
                  " → ",
                  st.to ?? "on the move"
                ] }),
                /* @__PURE__ */ S.jsxs("span", { className: "l3-muted", style: { display: "block", fontSize: 11.5 }, children: [
                  vs(st.distance_m),
                  " · ",
                  Ul(st.end - st.start),
                  st.sparse ? " · estimated" : ""
                ] }),
                st.wheelz && /* @__PURE__ */ S.jsxs("span", { style: { display: "block", fontSize: 11, color: "var(--accent)" }, children: [
                  /* @__PURE__ */ S.jsx(re, { icon: uc, style: { marginRight: 4, fontSize: 9 } }),
                  st.wheelz.max_mph != null ? `${Math.round(st.wheelz.max_mph)} mph peak` : "",
                  st.wheelz.stop_count != null ? ` · ${st.wheelz.stop_count} stops` : "",
                  st.wheelz.vehicle ? ` · ${st.wheelz.vehicle}` : ""
                ] })
              ] })
            ]
          },
          J.entity_id + st.start
        ))
      ] }),
      /* @__PURE__ */ S.jsxs("div", { className: "l3-glass", style: { position: "absolute", left: 16, right: 16, bottom: 16, zIndex: 900, display: "flex", alignItems: "center", gap: 12, padding: "10px 16px 10px 12px" }, children: [
        /* @__PURE__ */ S.jsx("button", { className: "l3-btn l3-play", onClick: () => X((J) => !J), children: /* @__PURE__ */ S.jsx(re, { icon: wt ? hb : vb }) }),
        /* @__PURE__ */ S.jsx("button", { className: "l3-btn l3-icon", onClick: () => $ && mt($.start), title: "Back to midnight", children: /* @__PURE__ */ S.jsx(re, { icon: mb }) }),
        /* @__PURE__ */ S.jsxs("div", { className: "l3-track", children: [
          /* @__PURE__ */ S.jsx("div", { style: { position: "absolute", left: 0, right: 0, top: "50%", height: 6, transform: "translateY(-50%)", borderRadius: 6, background: "var(--line)" } }),
          $ && ut.map(({ m: J, s: st }) => /* @__PURE__ */ S.jsx("div", { className: "seg", style: { left: `${(st.start - $.start) / Ht * 100}%`, width: `${Math.max(0.6, (st.end - st.start) / Ht * 100)}%`, background: Ci(nt.indexOf(J)) } }, J.entity_id + st.start)),
          $ && /* @__PURE__ */ S.jsx("div", { className: "seg", style: { left: 0, width: `${Math.min(100, (rt - $.start) / Ht * 100)}%`, background: "color-mix(in srgb, var(--accent) 35%, transparent)", height: 6 } }),
          /* @__PURE__ */ S.jsx("input", { type: "range", className: "l3-range", min: ($ == null ? void 0 : $.start) ?? 0, max: (($ == null ? void 0 : $.end) ?? 1) - 1, step: 30, value: rt, onChange: (J) => {
            X(!1), mt(Number(J.target.value));
          } })
        ] }),
        /* @__PURE__ */ S.jsx("div", { style: { width: 52, textAlign: "right", fontWeight: 650, fontVariantNumeric: "tabular-nums", fontSize: 15 }, children: Bl(rt, F) }),
        /* @__PURE__ */ S.jsx("select", { className: "l3-select", value: Q, onChange: (J) => at(Number(J.target.value)), title: "Playback speed", children: Yv.map((J) => /* @__PURE__ */ S.jsxs("option", { value: J, children: [
          J / 60,
          "×min"
        ] }, J)) })
      ] })
    ] })
  ] });
}
const Gv = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.visible{visibility:visible}.absolute{position:absolute}.relative{position:relative}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.table-row{display:table-row}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.border{border-style:var(--tw-border-style);border-width:1px}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}:host{all:initial;height:100%;display:block}.l3-root{--bg:var(--primary-background-color,#0b0f17);--fg:var(--primary-text-color,#eef1f6);--muted:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--muted:color-mix(in srgb, var(--fg) 58%, transparent)}}.l3-root{--accent:var(--primary-color,#4f8cff);--glass:var(--bg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--glass:color-mix(in srgb, var(--bg) 62%, transparent)}}.l3-root{--glass-solid:var(--bg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--glass-solid:color-mix(in srgb, var(--bg) 88%, var(--fg) 4%)}}.l3-root{--line:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-root{--line:color-mix(in srgb, var(--fg) 12%, transparent)}}.l3-root{height:calc(100vh - var(--header-height,56px));background:var(--bg);min-height:420px;color:var(--fg);-webkit-font-smoothing:antialiased;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;position:relative;overflow:hidden}.l3-root *{border-color:var(--line);box-sizing:border-box}.l3-map{position:absolute;top:0;right:0;bottom:0;left:0}.l3-glass{background:var(--glass);-webkit-backdrop-filter:blur(22px)saturate(1.6);border:1px solid var(--line);box-shadow:0 10px 40px -12px #0000008c,inset 0 1px 0 var(--fg);border-radius:1.25rem}@supports (color:color-mix(in lab,red,red)){.l3-glass{box-shadow:0 10px 40px -12px #0000008c,inset 0 1px color-mix(in srgb,var(--fg) 8%,transparent)}}.l3-page{padding:5.25rem 1.25rem 1.25rem;position:absolute;top:0;right:0;bottom:0;left:0;overflow:auto}.l3-card{background:var(--glass-solid);border:1px solid var(--line);border-radius:1.25rem}.l3-muted{color:var(--muted)}.l3-btn{border:1px solid var(--line);background:var(--fg);border-radius:999px;justify-content:center;align-items:center;gap:.45rem;height:2.25rem;padding:0 .85rem;display:inline-flex}@supports (color:color-mix(in lab,red,red)){.l3-btn{background:color-mix(in srgb,var(--fg) 6%,transparent)}}.l3-btn{color:var(--fg);cursor:pointer;font-size:.85rem;font-weight:500;transition:background .15s,transform .1s}.l3-btn:hover{background:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-btn:hover{background:color-mix(in srgb,var(--fg) 12%,transparent)}}.l3-btn:active{transform:scale(.96)}.l3-btn:disabled{opacity:.35;cursor:default}.l3-btn[data-active=true]{background:var(--accent);color:#fff;box-shadow:0 4px 18px -4px var(--accent);border-color:#0000}.l3-icon{width:2.25rem;padding:0}.l3-play{background:var(--accent);color:#fff;width:2.75rem;height:2.75rem;box-shadow:0 6px 20px -4px var(--accent);border-color:#0000;padding:0}.l3-play:hover{background:var(--accent);filter:brightness(1.1)}.l3-select,.l3-input{background:var(--fg);height:2.25rem}@supports (color:color-mix(in lab,red,red)){.l3-select,.l3-input{background:color-mix(in srgb,var(--fg) 6%,transparent)}}.l3-select,.l3-input{color:var(--fg);border:1px solid var(--line);color-scheme:light dark;border-radius:999px;outline:none;padding:0 .9rem;font-size:.85rem;font-weight:500}.l3-select option{background:var(--bg);color:var(--fg)}.l3-select:focus,.l3-input:focus{border-color:var(--accent)}.l3-row{text-align:left;cursor:pointer;border-radius:.9rem;align-items:center;gap:.65rem;width:100%;padding:.55rem .6rem;transition:background .12s;display:flex}.l3-row:hover{background:var(--fg)}@supports (color:color-mix(in lab,red,red)){.l3-row:hover{background:color-mix(in srgb,var(--fg) 7%,transparent)}}.l3-avatar{color:#fff;width:2rem;height:2rem;box-shadow:0 0 0 2px var(--c);background-position:50%;background-size:cover;border-radius:50%;flex:none;place-items:center;font-size:.72rem;font-weight:700;display:grid;position:relative}.l3-avatar[data-off=true]{filter:grayscale();opacity:.45}.l3-pill{background:var(--fg);border-radius:999px;padding:.1rem .5rem;font-size:.7rem}@supports (color:color-mix(in lab,red,red)){.l3-pill{background:color-mix(in srgb,var(--fg) 10%,transparent)}}.l3-pill{color:var(--muted)}.l3-section{letter-spacing:.09em;text-transform:uppercase;color:var(--muted);padding:.9rem .75rem .3rem;font-size:.68rem;font-weight:600}.l3-scroll::-webkit-scrollbar{width:6px}.l3-scroll::-webkit-scrollbar-thumb{background:var(--line);border-radius:6px}.l3-track{flex:1;align-items:center;height:2.75rem;display:flex;position:relative}.l3-track .seg{border-radius:6px;height:6px;position:absolute;top:50%;transform:translateY(-50%)}.l3-range{-webkit-appearance:none;-moz-appearance:none;appearance:none;cursor:pointer;background:0 0;width:100%;height:2.75rem;margin:0;position:relative}.l3-range::-webkit-slider-runnable-track{background:0 0;height:2.75rem}.l3-range::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;box-shadow:0 0 0 4px var(--accent),0 2px 8px #00000080;background:#fff;border-radius:50%;margin-top:13px}@supports (color:color-mix(in lab,red,red)){.l3-range::-webkit-slider-thumb{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 55%,transparent),0 2px 8px #00000080}}.l3-range::-moz-range-track{background:0 0}.l3-range::-moz-range-thumb{width:18px;height:18px;box-shadow:0 0 0 4px var(--accent);background:#fff;border:0;border-radius:50%}@supports (color:color-mix(in lab,red,red)){.l3-range::-moz-range-thumb{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 55%,transparent)}}.l3-stat{background:var(--glass-solid);border:1px solid var(--line);border-radius:1.1rem;padding:1rem 1.1rem}.l3-stat b{letter-spacing:-.02em;font-size:1.6rem;font-weight:700;line-height:1.1;display:block}.leaflet-container{background:#10151f;font-family:inherit}.leaflet-control-zoom{overflow:hidden;border:1px solid var(--line)!important;box-shadow:none!important;border-radius:999px!important}.leaflet-control-zoom a{background:var(--glass-solid)!important;color:var(--fg)!important;border-color:var(--line)!important}.leaflet-control-attribution{font-size:10px;color:var(--muted)!important;background:0 0!important}.leaflet-control-attribution a{color:var(--muted)!important}.l3-pin{border:3px solid var(--c);background-position:50%;background-size:cover;background-color:var(--c);color:#fff;width:34px;height:34px;box-shadow:0 0 0 6px var(--c),0 4px 14px #0009;border-radius:50%;place-items:center;font:700 12px Inter,system-ui;display:grid}@supports (color:color-mix(in lab,red,red)){.l3-pin{box-shadow:0 0 0 6px color-mix(in srgb,var(--c) 28%,transparent),0 4px 14px #0009}}.leaflet-bottom.leaflet-right .leaflet-control-zoom{margin:0 16px 100px 0}.leaflet-bottom.leaflet-right .leaflet-control-attribution{margin-bottom:84px}.l3-card td{padding:10px 12px}.l3-tiles-dark{filter:invert()hue-rotate(180deg)brightness(.88)contrast(.92)saturate(.55)}.l3-live-label.leaflet-tooltip{background:var(--glass-solid);color:var(--fg);border:1px solid var(--line);white-space:nowrap;border-radius:999px;padding:3px 10px;font:650 11.5px Inter,system-ui;box-shadow:0 4px 14px #00000080}.l3-live-label.leaflet-tooltip:before{display:none}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}', Db = '.leaflet-pane,.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-tile-container,.leaflet-pane>svg,.leaflet-pane>canvas,.leaflet-zoom-box,.leaflet-image-layer,.leaflet-layer{position:absolute;left:0;top:0}.leaflet-container{overflow:hidden}.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-user-drag:none}.leaflet-tile::selection{background:transparent}.leaflet-safari .leaflet-tile{image-rendering:-webkit-optimize-contrast}.leaflet-safari .leaflet-tile-container{width:1600px;height:1600px;-webkit-transform-origin:0 0}.leaflet-marker-icon,.leaflet-marker-shadow{display:block}.leaflet-container .leaflet-overlay-pane svg{max-width:none!important;max-height:none!important}.leaflet-container .leaflet-marker-pane img,.leaflet-container .leaflet-shadow-pane img,.leaflet-container .leaflet-tile-pane img,.leaflet-container img.leaflet-image-layer,.leaflet-container .leaflet-tile{max-width:none!important;max-height:none!important;width:auto;padding:0}.leaflet-container img.leaflet-tile{mix-blend-mode:plus-lighter}.leaflet-container.leaflet-touch-zoom{-ms-touch-action:pan-x pan-y;touch-action:pan-x pan-y}.leaflet-container.leaflet-touch-drag{-ms-touch-action:pinch-zoom;touch-action:none;touch-action:pinch-zoom}.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom{-ms-touch-action:none;touch-action:none}.leaflet-container{-webkit-tap-highlight-color:transparent}.leaflet-container a{-webkit-tap-highlight-color:rgba(51,181,229,.4)}.leaflet-tile{filter:inherit;visibility:hidden}.leaflet-tile-loaded{visibility:inherit}.leaflet-zoom-box{width:0;height:0;-moz-box-sizing:border-box;box-sizing:border-box;z-index:800}.leaflet-overlay-pane svg{-moz-user-select:none}.leaflet-pane{z-index:400}.leaflet-tile-pane{z-index:200}.leaflet-overlay-pane{z-index:400}.leaflet-shadow-pane{z-index:500}.leaflet-marker-pane{z-index:600}.leaflet-tooltip-pane{z-index:650}.leaflet-popup-pane{z-index:700}.leaflet-map-pane canvas{z-index:100}.leaflet-map-pane svg{z-index:200}.leaflet-vml-shape{width:1px;height:1px}.lvml{behavior:url(#default#VML);display:inline-block;position:absolute}.leaflet-control{position:relative;z-index:800;pointer-events:visiblePainted;pointer-events:auto}.leaflet-top,.leaflet-bottom{position:absolute;z-index:1000;pointer-events:none}.leaflet-top{top:0}.leaflet-right{right:0}.leaflet-bottom{bottom:0}.leaflet-left{left:0}.leaflet-control{float:left;clear:both}.leaflet-right .leaflet-control{float:right}.leaflet-top .leaflet-control{margin-top:10px}.leaflet-bottom .leaflet-control{margin-bottom:10px}.leaflet-left .leaflet-control{margin-left:10px}.leaflet-right .leaflet-control{margin-right:10px}.leaflet-fade-anim .leaflet-popup{opacity:0;-webkit-transition:opacity .2s linear;-moz-transition:opacity .2s linear;transition:opacity .2s linear}.leaflet-fade-anim .leaflet-map-pane .leaflet-popup{opacity:1}.leaflet-zoom-animated{-webkit-transform-origin:0 0;-ms-transform-origin:0 0;transform-origin:0 0}svg.leaflet-zoom-animated{will-change:transform}.leaflet-zoom-anim .leaflet-zoom-animated{-webkit-transition:-webkit-transform .25s cubic-bezier(0,0,.25,1);-moz-transition:-moz-transform .25s cubic-bezier(0,0,.25,1);transition:transform .25s cubic-bezier(0,0,.25,1)}.leaflet-zoom-anim .leaflet-tile,.leaflet-pan-anim .leaflet-tile{-webkit-transition:none;-moz-transition:none;transition:none}.leaflet-zoom-anim .leaflet-zoom-hide{visibility:hidden}.leaflet-interactive{cursor:pointer}.leaflet-grab{cursor:-webkit-grab;cursor:-moz-grab;cursor:grab}.leaflet-crosshair,.leaflet-crosshair .leaflet-interactive{cursor:crosshair}.leaflet-popup-pane,.leaflet-control{cursor:auto}.leaflet-dragging .leaflet-grab,.leaflet-dragging .leaflet-grab .leaflet-interactive,.leaflet-dragging .leaflet-marker-draggable{cursor:move;cursor:-webkit-grabbing;cursor:-moz-grabbing;cursor:grabbing}.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer,.leaflet-pane>svg path,.leaflet-tile-container{pointer-events:none}.leaflet-marker-icon.leaflet-interactive,.leaflet-image-layer.leaflet-interactive,.leaflet-pane>svg path.leaflet-interactive,svg.leaflet-image-layer.leaflet-interactive path{pointer-events:visiblePainted;pointer-events:auto}.leaflet-container{background:#ddd;outline-offset:1px}.leaflet-container a{color:#0078a8}.leaflet-zoom-box{border:2px dotted #38f;background:#ffffff80}.leaflet-container{font-family:Helvetica Neue,Arial,Helvetica,sans-serif;font-size:12px;font-size:.75rem;line-height:1.5}.leaflet-bar{box-shadow:0 1px 5px #000000a6;border-radius:4px}.leaflet-bar a{background-color:#fff;border-bottom:1px solid #ccc;width:26px;height:26px;line-height:26px;display:block;text-align:center;text-decoration:none;color:#000}.leaflet-bar a,.leaflet-control-layers-toggle{background-position:50% 50%;background-repeat:no-repeat;display:block}.leaflet-bar a:hover,.leaflet-bar a:focus{background-color:#f4f4f4}.leaflet-bar a:first-child{border-top-left-radius:4px;border-top-right-radius:4px}.leaflet-bar a:last-child{border-bottom-left-radius:4px;border-bottom-right-radius:4px;border-bottom:none}.leaflet-bar a.leaflet-disabled{cursor:default;background-color:#f4f4f4;color:#bbb}.leaflet-touch .leaflet-bar a{width:30px;height:30px;line-height:30px}.leaflet-touch .leaflet-bar a:first-child{border-top-left-radius:2px;border-top-right-radius:2px}.leaflet-touch .leaflet-bar a:last-child{border-bottom-left-radius:2px;border-bottom-right-radius:2px}.leaflet-control-zoom-in,.leaflet-control-zoom-out{font:700 18px Lucida Console,Monaco,monospace;text-indent:1px}.leaflet-touch .leaflet-control-zoom-in,.leaflet-touch .leaflet-control-zoom-out{font-size:22px}.leaflet-control-layers{box-shadow:0 1px 5px #0006;background:#fff;border-radius:5px}.leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAQAAAADQ4RFAAACf0lEQVR4AY1UM3gkARTePdvdoTxXKc+qTl3aU5U6b2Kbkz3Gtq3Zw6ziLGNPzrYx7946Tr6/ee/XeCQ4D3ykPtL5tHno4n0d/h3+xfuWHGLX81cn7r0iTNzjr7LrlxCqPtkbTQEHeqOrTy4Yyt3VCi/IOB0v7rVC7q45Q3Gr5K6jt+3Gl5nCoDD4MtO+j96Wu8atmhGqcNGHObuf8OM/x3AMx38+4Z2sPqzCxRFK2aF2e5Jol56XTLyggAMTL56XOMoS1W4pOyjUcGGQdZxU6qRh7B9Zp+PfpOFlqt0zyDZckPi1ttmIp03jX8gyJ8a/PG2yutpS/Vol7peZIbZcKBAEEheEIAgFbDkz5H6Zrkm2hVWGiXKiF4Ycw0RWKdtC16Q7qe3X4iOMxruonzegJzWaXFrU9utOSsLUmrc0YjeWYjCW4PDMADElpJSSQ0vQvA1Tm6/JlKnqFs1EGyZiFCqnRZTEJJJiKRYzVYzJck2Rm6P4iH+cmSY0YzimYa8l0EtTODFWhcMIMVqdsI2uiTvKmTisIDHJ3od5GILVhBCarCfVRmo4uTjkhrhzkiBV7SsaqS+TzrzM1qpGGUFt28pIySQHR6h7F6KSwGWm97ay+Z+ZqMcEjEWebE7wxCSQwpkhJqoZA5ivCdZDjJepuJ9IQjGGUmuXJdBFUygxVqVsxFsLMbDe8ZbDYVCGKxs+W080max1hFCarCfV+C1KATwcnvE9gRRuMP2prdbWGowm1KB1y+zwMMENkM755cJ2yPDtqhTI6ED1M/82yIDtC/4j4BijjeObflpO9I9MwXTCsSX8jWAFeHr05WoLTJ5G8IQVS/7vwR6ohirYM7f6HzYpogfS3R2OAAAAAElFTkSuQmCC);width:36px;height:36px}.leaflet-retina .leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAA0CAQAAABvcdNgAAAEsklEQVR4AWL4TydIhpZK1kpWOlg0w3ZXP6D2soBtG42jeI6ZmQTHzAxiTbSJsYLjO9HhP+WOmcuhciVnmHVQcJnp7DFvScowZorad/+V/fVzMdMT2g9Cv9guXGv/7pYOrXh2U+RRR3dSd9JRx6bIFc/ekqHI29JC6pJ5ZEh1yWkhkbcFeSjxgx3L2m1cb1C7bceyxA+CNjT/Ifff+/kDk2u/w/33/IeCMOSaWZ4glosqT3DNnNZQ7Cs58/3Ce5HL78iZH/vKVIaYlqzfdLu8Vi7dnvUbEza5Idt36tquZFldl6N5Z/POLof0XLK61mZCmJSWjVF9tEjUluu74IUXvgttuVIHE7YxSkaYhJZam7yiM9Pv82JYfl9nptxZaxMJE4YSPty+vF0+Y2up9d3wwijfjZbabqm/3bZ9ecKHsiGmRflnn1MW4pjHf9oLufyn2z3y1D6n8g8TZhxyzipLNPnAUpsOiuWimg52psrTZYnOWYNDTMuWBWa0tJb4rgq1UvmutpaYEbZlwU3CLJm/ayYjHW5/h7xWLn9Hh1vepDkyf7dE7MtT5LR4e7yYpHrkhOUpEfssBLq2pPhAqoSWKUkk7EDqkmK6RrCEzqDjhNDWNE+XSMvkJRDWlZTmCW0l0PHQGRZY5t1L83kT0Y3l2SItk5JAWHl2dCOBm+fPu3fo5/3v61RMCO9Jx2EEYYhb0rmNQMX/vm7gqOEJLcXTGw3CAuRNeyaPWwjR8PRqKQ1PDA/dpv+on9Shox52WFnx0KY8onHayrJzm87i5h9xGw/tfkev0jGsQizqezUKjk12hBMKJ4kbCqGPVNXudyyrShovGw5CgxsRICxF6aRmSjlBnHRzg7Gx8fKqEubI2rahQYdR1YgDIRQO7JvQyD52hoIQx0mxa0ODtW2Iozn1le2iIRdzwWewedyZzewidueOGqlsn1MvcnQpuVwLGG3/IR1hIKxCjelIDZ8ldqWz25jWAsnldEnK0Zxro19TGVb2ffIZEsIO89EIEDvKMPrzmBOQcKQ+rroye6NgRRxqR4U8EAkz0CL6uSGOm6KQCdWjvjRiSP1BPalCRS5iQYiEIvxuBMJEWgzSoHADcVMuN7IuqqTeyUPq22qFimFtxDyBBJEwNyt6TM88blFHao/6tWWhuuOM4SAK4EI4QmFHA+SEyWlp4EQoJ13cYGzMu7yszEIBOm2rVmHUNqwAIQabISNMRstmdhNWcFLsSm+0tjJH1MdRxO5Nx0WDMhCtgD6OKgZeljJqJKc9po8juskR9XN0Y1lZ3mWjLR9JCO1jRDMd0fpYC2VnvjBSEFg7wBENc0R9HFlb0xvF1+TBEpF68d+DHR6IOWVv2BECtxo46hOFUBd/APU57WIoEwJhIi2CdpyZX0m93BZicktMj1AS9dClteUFAUNUIEygRZCtik5zSxI9MubTBH1GOiHsiLJ3OCoSZkILa9PxiN0EbvhsAo8tdAf9Seepd36lGWHmtNANTv5Jd0z4QYyeo/UEJqxKRpg5LZx6btLPsOaEmdMyxYdlc8LMaJnikDlhclqmPiQnTEpLUIZEwkRagjYkEibQErwhkTAKCLQEbUgkzJQWc/0PstHHcfEdQ+UAAAAASUVORK5CYII=);background-size:26px 26px}.leaflet-touch .leaflet-control-layers-toggle{width:44px;height:44px}.leaflet-control-layers .leaflet-control-layers-list,.leaflet-control-layers-expanded .leaflet-control-layers-toggle{display:none}.leaflet-control-layers-expanded .leaflet-control-layers-list{display:block;position:relative}.leaflet-control-layers-expanded{padding:6px 10px 6px 6px;color:#333;background:#fff}.leaflet-control-layers-scrollbar{overflow-y:scroll;overflow-x:hidden;padding-right:5px}.leaflet-control-layers-selector{margin-top:2px;position:relative;top:1px}.leaflet-control-layers label{display:block;font-size:13px;font-size:1.08333em}.leaflet-control-layers-separator{height:0;border-top:1px solid #ddd;margin:5px -10px 5px -6px}.leaflet-default-icon-path{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=)}.leaflet-container .leaflet-control-attribution{background:#fff;background:#fffc;margin:0}.leaflet-control-attribution,.leaflet-control-scale-line{padding:0 5px;color:#333;line-height:1.4}.leaflet-control-attribution a{text-decoration:none}.leaflet-control-attribution a:hover,.leaflet-control-attribution a:focus{text-decoration:underline}.leaflet-attribution-flag{display:inline!important;vertical-align:baseline!important;width:1em;height:.6669em}.leaflet-left .leaflet-control-scale{margin-left:5px}.leaflet-bottom .leaflet-control-scale{margin-bottom:5px}.leaflet-control-scale-line{border:2px solid #777;border-top:none;line-height:1.1;padding:2px 5px 1px;white-space:nowrap;-moz-box-sizing:border-box;box-sizing:border-box;background:#fffc;text-shadow:1px 1px #fff}.leaflet-control-scale-line:not(:first-child){border-top:2px solid #777;border-bottom:none;margin-top:-2px}.leaflet-control-scale-line:not(:first-child):not(:last-child){border-bottom:2px solid #777}.leaflet-touch .leaflet-control-attribution,.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{box-shadow:none}.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{border:2px solid rgba(0,0,0,.2);background-clip:padding-box}.leaflet-popup{position:absolute;text-align:center;margin-bottom:20px}.leaflet-popup-content-wrapper{padding:1px;text-align:left;border-radius:12px}.leaflet-popup-content{margin:13px 24px 13px 20px;line-height:1.3;font-size:13px;font-size:1.08333em;min-height:1px}.leaflet-popup-content p{margin:1.3em 0}.leaflet-popup-tip-container{width:40px;height:20px;position:absolute;left:50%;margin-top:-1px;margin-left:-20px;overflow:hidden;pointer-events:none}.leaflet-popup-tip{width:17px;height:17px;padding:1px;margin:-10px auto 0;pointer-events:auto;-webkit-transform:rotate(45deg);-moz-transform:rotate(45deg);-ms-transform:rotate(45deg);transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{background:#fff;color:#333;box-shadow:0 3px 14px #0006}.leaflet-container a.leaflet-popup-close-button{position:absolute;top:0;right:0;border:none;text-align:center;width:24px;height:24px;font:16px/24px Tahoma,Verdana,sans-serif;color:#757575;text-decoration:none;background:transparent}.leaflet-container a.leaflet-popup-close-button:hover,.leaflet-container a.leaflet-popup-close-button:focus{color:#585858}.leaflet-popup-scrolled{overflow:auto}.leaflet-oldie .leaflet-popup-content-wrapper{-ms-zoom:1}.leaflet-oldie .leaflet-popup-tip{width:24px;margin:0 auto;-ms-filter:"progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";filter:progid:DXImageTransform.Microsoft.Matrix(M11=.70710678,M12=.70710678,M21=-.70710678,M22=.70710678)}.leaflet-oldie .leaflet-control-zoom,.leaflet-oldie .leaflet-control-layers,.leaflet-oldie .leaflet-popup-content-wrapper,.leaflet-oldie .leaflet-popup-tip{border:1px solid #999}.leaflet-div-icon{background:#fff;border:1px solid #666}.leaflet-tooltip{position:absolute;padding:6px;background-color:#fff;border:1px solid #fff;border-radius:3px;color:#222;white-space:nowrap;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;pointer-events:none;box-shadow:0 1px 3px #0006}.leaflet-tooltip.leaflet-interactive{cursor:pointer;pointer-events:auto}.leaflet-tooltip-top:before,.leaflet-tooltip-bottom:before,.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{position:absolute;pointer-events:none;border:6px solid transparent;background:transparent;content:""}.leaflet-tooltip-bottom{margin-top:6px}.leaflet-tooltip-top{margin-top:-6px}.leaflet-tooltip-bottom:before,.leaflet-tooltip-top:before{left:50%;margin-left:-6px}.leaflet-tooltip-top:before{bottom:0;margin-bottom:-12px;border-top-color:#fff}.leaflet-tooltip-bottom:before{top:0;margin-top:-12px;margin-left:-6px;border-bottom-color:#fff}.leaflet-tooltip-left{margin-left:-6px}.leaflet-tooltip-right{margin-left:6px}.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{top:50%;margin-top:-6px}.leaflet-tooltip-left:before{right:0;margin-right:-12px;border-left-color:#fff}.leaflet-tooltip-right:before{left:0;margin-left:-12px;border-right-color:#fff}@media print{.leaflet-control{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
L2.autoAddCss = !1;
class Rb extends HTMLElement {
  constructor() {
    super(...arguments);
    ac(this, "_hass");
    ac(this, "root");
    ac(this, "mounted", !1);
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
    p.textContent = Db + D2.css() + Gv;
    const _ = document.createElement("div");
    _.style.height = "100%", m.append(p, _);
    const x = document.createElement("style");
    x.textContent = (Gv.match(/@property[^{]+\{[^}]*\}/g) ?? []).join(`
`), document.head.appendChild(x), this.style.display = "block", this.style.height = "calc(100vh - var(--header-height, 56px))", this.style.overflow = "auto", this.root = N1.createRoot(_);
    const E = {
      callWS: (U) => this._hass.callWS(U),
      get themes() {
        var U;
        return (U = Z._hass) == null ? void 0 : U.themes;
      }
    }, Z = this;
    this.root.render(/* @__PURE__ */ S.jsx(Lb, { hass: E }));
  }
  disconnectedCallback() {
    var m;
    (m = this.root) == null || m.unmount(), this.mounted = !1;
  }
}
customElements.get("life360-history-panel") || customElements.define("life360-history-panel", Rb);
