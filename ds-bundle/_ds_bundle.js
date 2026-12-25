/* @ds-bundle: {"namespace":"InvestmentTracker","components":[{"name":"Button","sourcePath":"components/general/Button/Button.jsx"},{"name":"Card","sourcePath":"components/general/Card/Card.jsx"},{"name":"EmptyState","sourcePath":"components/general/EmptyState/EmptyState.jsx"},{"name":"ErrorMessage","sourcePath":"components/general/ErrorMessage/ErrorMessage.jsx"},{"name":"Input","sourcePath":"components/general/Input/Input.jsx"},{"name":"Loading","sourcePath":"components/general/Loading/Loading.jsx"},{"name":"LoadingScreen","sourcePath":"components/general/LoadingScreen/LoadingScreen.jsx"},{"name":"Modal","sourcePath":"components/general/Modal/Modal.jsx"},{"name":"Tabs","sourcePath":"components/general/Tabs/Tabs.jsx"}],"sourceHashes":{"components/general/Button/Button.jsx":"eaf067af06bd","components/general/Button/Button.d.ts":"e8a5acd6561d","components/general/Button/Button.prompt.md":"5aa5be1c27f4","components/general/Card/Card.jsx":"eb1ff060131f","components/general/Card/Card.d.ts":"02339d726170","components/general/Card/Card.prompt.md":"9d11e7fe0446","components/general/EmptyState/EmptyState.jsx":"b5e2059c8699","components/general/EmptyState/EmptyState.d.ts":"88446dec2d4b","components/general/EmptyState/EmptyState.prompt.md":"8a6e60df27ec","components/general/ErrorMessage/ErrorMessage.jsx":"e8fc358615ae","components/general/ErrorMessage/ErrorMessage.d.ts":"54444df20e58","components/general/ErrorMessage/ErrorMessage.prompt.md":"616e88964982","components/general/Input/Input.jsx":"7345f29bb21b","components/general/Input/Input.d.ts":"ccbf63c8d548","components/general/Input/Input.prompt.md":"59a1bc344d2d","components/general/Loading/Loading.jsx":"849e3020e682","components/general/Loading/Loading.d.ts":"bbe73faf4a42","components/general/Loading/Loading.prompt.md":"8d23e5b078f2","components/general/LoadingScreen/LoadingScreen.jsx":"2bb7889c1ac9","components/general/LoadingScreen/LoadingScreen.d.ts":"be64217bb0d4","components/general/LoadingScreen/LoadingScreen.prompt.md":"5dc88f6e6f7d","components/general/Modal/Modal.jsx":"78b1ef86ca72","components/general/Modal/Modal.d.ts":"454cab239ba1","components/general/Modal/Modal.prompt.md":"1e7de36ce98e","components/general/Tabs/Tabs.jsx":"25813596c8bb","components/general/Tabs/Tabs.d.ts":"9215bd6c282f","components/general/Tabs/Tabs.prompt.md":"8320afdafc84"},"inlinedExternals":[],"builtBy":"cc-design-sync"} */
"use strict";
var InvestmentTracker = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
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
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // <define:import.meta.env>
  var init_define_import_meta_env = __esm({
    "<define:import.meta.env>"() {
    }
  });

  // shim:react-shim
  var require_react_shim = __commonJS({
    "shim:react-shim"(exports, module) {
      init_define_import_meta_env();
      var R = window.React;
      function jsx(t, p, k) {
        return R.createElement(t, k === void 0 ? p : Object.assign({ key: k }, p));
      }
      module.exports = R;
      module.exports.jsx = jsx;
      module.exports.jsxs = jsx;
      module.exports.jsxDEV = jsx;
      module.exports.Fragment = R.Fragment;
    }
  });

  // shim:react-dom-shim
  var require_react_dom_shim = __commonJS({
    "shim:react-dom-shim"(exports, module) {
      init_define_import_meta_env();
      var D = window.ReactDOM;
      var n = function() {
      };
      module.exports = Object.assign({ preload: n, preinit: n, preconnect: n, prefetchDNS: n, preloadModule: n, preinitModule: n }, D);
    }
  });

  // ds-lib/index.js
  var index_exports = {};
  __export(index_exports, {
    Button: () => Button_default,
    Card: () => Card,
    CardContent: () => CardContent,
    CardDescription: () => CardDescription,
    CardHeader: () => CardHeader,
    CardTitle: () => CardTitle,
    EmptyState: () => EmptyState,
    ErrorMessage: () => ErrorMessage,
    Input: () => Input_default,
    Loading: () => Loading,
    LoadingScreen: () => LoadingScreen,
    Modal: () => Modal,
    Tabs: () => Tabs,
    TabsContent: () => TabsContent,
    TabsList: () => TabsList,
    TabsTrigger: () => TabsTrigger
  });
  init_define_import_meta_env();

  // ds-lib/Button.js
  init_define_import_meta_env();
  var import_jsx_runtime = __toESM(require_react_shim());
  var import_react = __toESM(require_react_shim());
  var Button = (0, import_react.forwardRef)(({ className = "", variant = "primary", size = "md", isLoading, disabled, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:cursor-not-allowed";
    const variants = {
      primary: "bg-primary-600 hover:bg-primary-700 disabled:bg-primary-600/50 text-white focus:ring-primary-500",
      secondary: "bg-slate-600 hover:bg-slate-700 disabled:bg-slate-600/50 text-white focus:ring-slate-500",
      danger: "bg-red-600 hover:bg-red-700 disabled:bg-red-600/50 text-white focus:ring-red-500",
      ghost: "bg-transparent hover:bg-slate-700 text-slate-300 hover:text-white focus:ring-slate-500"
    };
    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2.5 text-sm",
      lg: "px-6 py-3 text-base"
    };
    return (0, import_jsx_runtime.jsxs)("button", { ref, className: `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`, disabled: disabled || isLoading, ...props, children: [isLoading && (0, import_jsx_runtime.jsxs)("svg", { className: "animate-spin -ml-1 mr-2 h-4 w-4", xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", children: [(0, import_jsx_runtime.jsx)("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }), (0, import_jsx_runtime.jsx)("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" })] }), children] });
  });
  Button.displayName = "Button";
  var Button_default = Button;

  // ds-lib/Input.js
  init_define_import_meta_env();
  var import_jsx_runtime2 = __toESM(require_react_shim());
  var import_react2 = __toESM(require_react_shim());
  var Input = (0, import_react2.forwardRef)(({ className = "", label, error, id, ...props }, ref) => {
    return (0, import_jsx_runtime2.jsxs)("div", { className: "w-full", children: [label && (0, import_jsx_runtime2.jsx)("label", { htmlFor: id, className: "block text-sm font-medium text-slate-300 mb-2", children: label }), (0, import_jsx_runtime2.jsx)("input", { ref, id, className: `w-full px-4 py-3 bg-background-secondary border rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors ${error ? "border-red-500" : "border-slate-600"} ${className}`, ...props }), error && (0, import_jsx_runtime2.jsx)("p", { className: "mt-1 text-sm text-red-400", children: error })] });
  });
  Input.displayName = "Input";
  var Input_default = Input;

  // ds-lib/Card.js
  init_define_import_meta_env();
  var import_jsx_runtime3 = __toESM(require_react_shim());
  var import_react3 = __toESM(require_react_shim());
  var Card = (0, import_react3.forwardRef)(({ className = "", variant = "default", children, ...props }, ref) => {
    const variants = {
      default: "bg-background-secondary",
      bordered: "bg-background-secondary border border-slate-700"
    };
    return (0, import_jsx_runtime3.jsx)("div", { ref, className: `rounded-xl p-6 ${variants[variant]} ${className}`, ...props, children });
  });
  Card.displayName = "Card";
  var CardHeader = (0, import_react3.forwardRef)(({ className = "", ...props }, ref) => (0, import_jsx_runtime3.jsx)("div", { ref, className: `mb-4 ${className}`, ...props }));
  CardHeader.displayName = "CardHeader";
  var CardTitle = (0, import_react3.forwardRef)(({ className = "", ...props }, ref) => (0, import_jsx_runtime3.jsx)("h3", { ref, className: `text-lg font-semibold text-slate-100 ${className}`, ...props }));
  CardTitle.displayName = "CardTitle";
  var CardDescription = (0, import_react3.forwardRef)(({ className = "", ...props }, ref) => (0, import_jsx_runtime3.jsx)("p", { ref, className: `text-sm text-slate-400 mt-1 ${className}`, ...props }));
  CardDescription.displayName = "CardDescription";
  var CardContent = (0, import_react3.forwardRef)(({ className = "", ...props }, ref) => (0, import_jsx_runtime3.jsx)("div", { ref, className, ...props }));
  CardContent.displayName = "CardContent";

  // ds-lib/Modal.js
  init_define_import_meta_env();
  var import_jsx_runtime4 = __toESM(require_react_shim());
  var import_react_dom = __toESM(require_react_dom_shim());
  function Modal({ isOpen, onClose, title, children }) {
    if (!isOpen)
      return null;
    const modalContent = (0, import_jsx_runtime4.jsxs)("div", { className: "fixed inset-0 z-50 overflow-y-auto", children: [(0, import_jsx_runtime4.jsx)("div", { className: "fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity", onClick: onClose }), (0, import_jsx_runtime4.jsx)("div", { className: "flex min-h-full items-center justify-center p-4", children: (0, import_jsx_runtime4.jsxs)("div", { className: "relative w-full max-w-md transform rounded-xl bg-background-secondary border border-slate-700 p-6 shadow-xl transition-all", children: [(0, import_jsx_runtime4.jsx)("button", { onClick: onClose, className: "absolute top-4 right-4 text-slate-400 hover:text-slate-200 transition-colors", children: (0, import_jsx_runtime4.jsx)("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: (0, import_jsx_runtime4.jsx)("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }) }) }), title && (0, import_jsx_runtime4.jsx)("h2", { className: "text-xl font-semibold text-slate-100 mb-4 pr-8", children: title }), children] }) })] });
    if (typeof document === "undefined")
      return null;
    return (0, import_react_dom.createPortal)(modalContent, document.body);
  }

  // ds-lib/Tabs.js
  init_define_import_meta_env();
  var import_jsx_runtime5 = __toESM(require_react_shim());
  var import_react4 = __toESM(require_react_shim());
  var TabsContext = (0, import_react4.createContext)(void 0);
  function Tabs({ defaultValue, children, className = "" }) {
    const [activeTab, setActiveTab] = (0, import_react4.useState)(defaultValue);
    return (0, import_jsx_runtime5.jsx)(TabsContext.Provider, { value: { activeTab, setActiveTab }, children: (0, import_jsx_runtime5.jsx)("div", { className, children }) });
  }
  function TabsList({ children, className = "" }) {
    return (0, import_jsx_runtime5.jsx)("div", { className: `flex gap-1 bg-background-tertiary p-1 rounded-lg ${className}`, children });
  }
  function TabsTrigger({ value, children, className = "" }) {
    const context = (0, import_react4.useContext)(TabsContext);
    if (!context)
      throw new Error("TabsTrigger must be used within Tabs");
    const { activeTab, setActiveTab } = context;
    const isActive = activeTab === value;
    return (0, import_jsx_runtime5.jsx)("button", { onClick: () => setActiveTab(value), className: `flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${isActive ? "bg-background-secondary text-primary-400" : "text-slate-400 hover:text-slate-200"} ${className}`, children });
  }
  function TabsContent({ value, children, className = "" }) {
    const context = (0, import_react4.useContext)(TabsContext);
    if (!context)
      throw new Error("TabsContent must be used within Tabs");
    const { activeTab } = context;
    if (activeTab !== value)
      return null;
    return (0, import_jsx_runtime5.jsx)("div", { className: `mt-4 ${className}`, children });
  }

  // ds-lib/Loading.js
  init_define_import_meta_env();
  var import_jsx_runtime6 = __toESM(require_react_shim());
  function Loading({ size = "md", className = "" }) {
    const sizes = {
      sm: "w-4 h-4 border-2",
      md: "w-8 h-8 border-2",
      lg: "w-12 h-12 border-4"
    };
    return (0, import_jsx_runtime6.jsx)("div", { className: `flex items-center justify-center ${className}`, children: (0, import_jsx_runtime6.jsx)("div", { className: `${sizes[size]} border-primary-500 border-t-transparent rounded-full animate-spin` }) });
  }
  function LoadingScreen({ message = "Loading..." }) {
    return (0, import_jsx_runtime6.jsx)("div", { className: "min-h-screen bg-background flex items-center justify-center", children: (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-col items-center gap-4", children: [(0, import_jsx_runtime6.jsx)(Loading, { size: "lg" }), (0, import_jsx_runtime6.jsx)("p", { className: "text-slate-400", children: message })] }) });
  }

  // ds-lib/ErrorMessage.js
  init_define_import_meta_env();
  var import_jsx_runtime7 = __toESM(require_react_shim());
  function ErrorMessage({ title = "Error", message, onRetry, className = "" }) {
    return (0, import_jsx_runtime7.jsx)("div", { className: `bg-red-500/10 border border-red-500/20 rounded-lg p-4 ${className}`, children: (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-start gap-3", children: [(0, import_jsx_runtime7.jsx)("div", { className: "flex-shrink-0", children: (0, import_jsx_runtime7.jsx)("svg", { className: "w-5 h-5 text-red-400", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: (0, import_jsx_runtime7.jsx)("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" }) }) }), (0, import_jsx_runtime7.jsxs)("div", { className: "flex-1", children: [(0, import_jsx_runtime7.jsx)("h3", { className: "text-sm font-medium text-red-400", children: title }), (0, import_jsx_runtime7.jsx)("p", { className: "mt-1 text-sm text-red-300/80", children: message }), onRetry && (0, import_jsx_runtime7.jsx)("button", { onClick: onRetry, className: "mt-3 text-sm font-medium text-red-400 hover:text-red-300 transition-colors", children: "Try again" })] })] }) });
  }
  function EmptyState({ icon, title, description, action, className = "" }) {
    return (0, import_jsx_runtime7.jsxs)("div", { className: `text-center py-12 ${className}`, children: [icon && (0, import_jsx_runtime7.jsx)("div", { className: "w-12 h-12 mx-auto mb-4 text-slate-500", children: icon }), (0, import_jsx_runtime7.jsx)("h3", { className: "text-lg font-medium text-slate-300 mb-1", children: title }), description && (0, import_jsx_runtime7.jsx)("p", { className: "text-slate-500 max-w-sm mx-auto", children: description }), action && (0, import_jsx_runtime7.jsx)("div", { className: "mt-6", children: action })] });
  }
  return __toCommonJS(index_exports);
})();
window.InvestmentTracker=InvestmentTracker.__dsMainNs?Object.assign({},InvestmentTracker,InvestmentTracker.__dsMainNs,{__dsMainNs:undefined}):InvestmentTracker;
