/**
 * no-unvalidated-redirect - Disallows sending a browser to a URL that came from
 * the request without checking it first.
 *
 * A redirect to a caller-named URL is an open redirect, and a `javascript:` URL
 * handed to `location.assign`, `window.open` or an `href` runs on the site's
 * own origin.
 *
 * What is allowed as a server redirect argument (`res.redirect`, a `Location`
 * header):
 *
 *   - a string literal, or a template literal whose interpolations are all
 *     non-request values (this rule cannot tell, so templates are allowed —
 *     the common shape is `${clientUrl}/login?error=…`, where the origin is
 *     ours and only the query is caller-influenced)
 *   - the result of calling one of the validating helpers in `validators`
 *   - a member of an allowlisted origin set
 *
 *   - an imported binding, which is a module-level value and so cannot carry
 *     anything from this request
 *   - a call to a function in this file whose every `return` is a literal or a
 *     template — the `getLoginUrl(slug)` shape
 *
 * A variable is resolved to its initializer, and `new URL(x)`, `x.toString()`
 * and `String(x)` are unwrapped to `x`, so the natural shape works:
 *
 *     const target = new URL(safeNavigationTarget(params.redirectUri));
 *     if (!target) return showError();
 *     window.location.assign(target.toString());
 *
 * A `Location` header set by hand (`res.setHeader("Location", …)`) is the same
 * sink as `res.redirect` and is checked the same way.
 *
 * The browser sinks are checked with stricter terms:
 *
 *   - `location.assign(url)` / `location.replace(url)` (on `window`,
 *     `document` or bare), and an assignment to `location`,
 *     `window.location`, `document.location` or any of their `.href`.
 *   - `window.open(url, …)` and a bare `open(url, …)`. A URL that is not
 *     same-origin (a literal or template starting with one `/`) also needs
 *     `"noopener,noreferrer"` in the features argument, or the opened page
 *     gets a handle on ours through `window.opener`.
 *   - the JSX attributes `href` and `src`, on any element or component.
 *
 * For these a template literal passes only when it starts with literal
 * text (`/contexts/${id}`, `mailto:${email}`) or its first interpolation is
 * itself safe: a template that opens with a value (`${url}`) is that value.
 * A member of an import (`ROUTES.home`) and `undefined` pass, and both
 * branches of a `?:`, `??` or `||` are checked.
 *
 * Anything else — a bare parameter, a member expression — is
 * reported. Where the URL is genuinely server-derived (an IdP login URL built
 * from stored configuration, a provider authorize URL) say so in an
 * `eslint-disable-next-line` with the reason. Writing that sentence is the
 * point: it is a claim about where the value came from, which is exactly what
 * a reviewer needs and what this rule cannot determine on its own.
 *
 * Options:
 *   { "validators": ["safeNavigationTarget", "sanitizeWebRedirectUrl"] }
 */

const DEFAULT_VALIDATORS = [
  "safeNavigationTarget",
  "safeExternalHref",
  "safePassageHref",
  "sanitizeWebRedirectUrl",
  "resolveRedirectTarget",
];

/**
 * `res.redirect(…)` and a `Location` header written by hand:
 * `res.setHeader("Location", …)`, `res.header("Location", …)`,
 * `res.set("Location", …)`. The browser's `location.assign` / `replace` are
 * `isLocationNavigation`, checked strictly.
 */
function redirectArgumentIndex(node) {
  const callee = node.callee;
  if (!callee || callee.type !== "MemberExpression") return -1;
  const property = callee.property;
  if (!property || property.type !== "Identifier") return -1;

  if (property.name === "setHeader" || property.name === "header" || property.name === "set") {
    const [headerName] = node.arguments;
    const isLocation =
      headerName &&
      headerName.type === "Literal" &&
      typeof headerName.value === "string" &&
      headerName.value.toLowerCase() === "location";
    return isLocation ? 1 : -1;
  }
  if (property.name === "redirect") {
    // `res.redirect(302, url)` puts the status first.
    if (node.arguments.length >= 2 && node.arguments[0].type === "Literal") {
      return 1;
    }
    return 0;
  }
  return -1;
}

const LOCATION = "location";
const HREF = "href";
const LOCATION_NAVIGATIONS = new Set(["assign", "replace"]);
const LOCATION_HOLDERS = new Set(["window", "globalThis", "self", "document"]);

function isGlobal(identifier, scope) {
  const variable = findVariable(scope, identifier.name);
  return !variable || variable.defs.length === 0;
}

/** `location`, `window.location`, `document.location` and the like, where `location` is not a local binding. */
function isLocationObject(node, scope) {
  if (node.type === "Identifier") return node.name === LOCATION && isGlobal(node, scope);
  return (
    isLocationMember(node) &&
    node.object.type === "Identifier" &&
    LOCATION_HOLDERS.has(node.object.name) &&
    isGlobal(node.object, scope)
  );
}

/** `<anything>.location`: a popup's `held.location` navigates as surely as ours. */
function isLocationMember(node) {
  return (
    node.type === "MemberExpression" &&
    !node.computed &&
    node.property.type === "Identifier" &&
    node.property.name === LOCATION
  );
}

/** `location.assign(…)` / `location.replace(…)`, on our location or another window's. */
function isLocationNavigation(node, scope) {
  const callee = node.callee;
  return (
    callee.type === "MemberExpression" &&
    !callee.computed &&
    callee.property.type === "Identifier" &&
    LOCATION_NAVIGATIONS.has(callee.property.name) &&
    (isLocationObject(callee.object, scope) || isLocationMember(callee.object))
  );
}

/**
 * An assignment target that navigates: a location object, or `.href` on any
 * `location`. A bare `x.location = …` counts only on a window or document,
 * since a data object may well have a `location` field.
 */
function isLocationTarget(node, scope) {
  if (isLocationObject(node, scope)) return true;
  return (
    node.type === "MemberExpression" &&
    !node.computed &&
    node.property.type === "Identifier" &&
    node.property.name === HREF &&
    (isLocationObject(node.object, scope) || isLocationMember(node.object))
  );
}

const SAME_ORIGIN_PREFIX = "/";
const PROTOCOL_RELATIVE_PREFIX = "//";
const OPEN_FEATURES_INDEX = 2;
const REQUIRED_OPEN_FEATURES = ["noopener", "noreferrer"];
const URL_ATTRIBUTES = new Set(["href", "src"]);
const UNDEFINED = "undefined";

/** `window.open(…)`, `globalThis.open(…)`, or a bare `open(…)` that is not a local binding. */
function isWindowOpen(node, scope) {
  const callee = node.callee;
  if (callee.type === "Identifier") {
    if (callee.name !== "open") return false;
    const variable = findVariable(scope, "open");
    return !variable || variable.defs.length === 0;
  }
  return (
    callee.type === "MemberExpression" &&
    !callee.computed &&
    callee.property.type === "Identifier" &&
    callee.property.name === "open" &&
    callee.object.type === "Identifier" &&
    (callee.object.name === "window" || callee.object.name === "globalThis")
  );
}

/** The literal text a string or template starts with, or null for any other expression. */
function leadingText(node) {
  if (!node) return null;
  if (node.type === "Literal" && typeof node.value === "string") return node.value;
  if (node.type === "TemplateLiteral") return node.quasis[0].value.cooked ?? "";
  return null;
}

function isSameOriginPath(node) {
  const text = leadingText(node);
  return text !== null && text.startsWith(SAME_ORIGIN_PREFIX) && !text.startsWith(PROTOCOL_RELATIVE_PREFIX);
}

function hasIsolatingFeatures(node) {
  const text = leadingText(node);
  if (text === null || (node.type === "TemplateLiteral" && node.expressions.length > 0)) return false;
  const features = text.toLowerCase().split(",").map((feature) => feature.trim());
  return REQUIRED_OPEN_FEATURES.every((feature) => features.includes(feature));
}

function isImportBinding(identifier, scope) {
  const variable = findVariable(scope, identifier.name);
  return Boolean(variable && variable.defs.length === 1 && variable.defs[0].type === "ImportBinding");
}

/**
 * The stricter check for `window.open` and `href` / `src`: see the file
 * summary. Each node is resolved in its own scope, so a local inside a builder
 * function resolves where it is declared.
 */
function isSafeUrlValue(node, sourceCode, validators, hops = 0) {
  if (!node || hops > MAX_RESOLUTION_HOPS) return false;
  const next = (child) => isSafeUrlValue(child, sourceCode, validators, hops + 1);
  const scope = sourceCode.getScope(node);
  switch (node.type) {
    case "Literal":
      return true;
    case "TemplateLiteral":
      return node.quasis[0].value.cooked !== "" || next(node.expressions[0]);
    case "ConditionalExpression":
      return next(node.consequent) && next(node.alternate);
    case "LogicalExpression":
      return next(node.left) && next(node.right);
    case "MemberExpression": {
      let root = node;
      while (root.type === "MemberExpression") root = root.object;
      return root.type === "Identifier" && isImportBinding(root, scope);
    }
    case "Identifier": {
      if (node.name === UNDEFINED) {
        const shadow = findVariable(scope, UNDEFINED);
        return !shadow || shadow.defs.length === 0;
      }
      const variable = findVariable(scope, node.name);
      if (!variable || variable.defs.length !== 1) return false;
      const def = variable.defs[0];
      if (def.type === "ImportBinding") return true;
      if (def.type !== "Variable" || def.parent.kind !== "const") return false;
      return next(def.node.init);
    }
    default:
      break;
  }
  if (isValidatedCall(node, validators)) return true;
  // A function in this file whose every return is itself safe: `return safeExternalHref(url)`, `return undefined`.
  if (returnsOnly(localFunction(node, scope), next)) return true;
  const unwrapped = unwrapIdentityTransform(node);
  return unwrapped ? next(unwrapped) : false;
}

/** The URL argument resolved through `const` bindings, so a same-origin path held in a variable counts. */
function resolvedUrl(node, scope, hops = 0) {
  if (!node || node.type !== "Identifier" || hops > MAX_RESOLUTION_HOPS) return node;
  const variable = findVariable(scope, node.name);
  const def = variable && variable.defs.length === 1 ? variable.defs[0] : null;
  if (!def || def.type !== "Variable" || def.parent.kind !== "const") return node;
  return resolvedUrl(def.node.init, scope, hops + 1);
}

function isValidatedCall(argument, validators) {
  if (!argument || argument.type !== "CallExpression") return false;
  const callee = argument.callee;
  if (callee.type === "Identifier") return validators.includes(callee.name);
  if (callee.type === "MemberExpression" && callee.property.type === "Identifier") {
    return validators.includes(callee.property.name);
  }
  return false;
}

/** `new URL(x)`, `x.toString()` and `String(x)` all carry x through unchanged. */
function unwrapIdentityTransform(node) {
  if (!node) return null;
  if (node.type === "NewExpression") {
    return node.callee.type === "Identifier" && node.callee.name === "URL"
      ? node.arguments[0] || null
      : null;
  }
  if (node.type !== "CallExpression") return null;
  const callee = node.callee;
  if (callee.type === "Identifier" && callee.name === "String") {
    return node.arguments[0] || null;
  }
  if (
    callee.type === "MemberExpression" &&
    callee.property.type === "Identifier" &&
    (callee.property.name === "toString" || callee.property.name === "href")
  ) {
    return callee.object;
  }
  return null;
}

function findVariable(scope, name) {
  let current = scope;
  while (current) {
    const variable = current.variables.find((v) => v.name === name);
    if (variable) return variable;
    current = current.upper;
  }
  return null;
}

/**
 * A function in this file that only ever returns a literal or a template is
 * building a URL from our own configuration, not passing one through.
 */
function isLiteralReturn(node) {
  return Boolean(node) && (node.type === "Literal" || node.type === "TemplateLiteral");
}

function returnsOnly(fn, accepts) {
  if (!fn || !fn.body) return false;
  if (fn.body.type !== "BlockStatement") return accepts(fn.body);
  const returns = [];
  const walk = (node) => {
    if (!node || typeof node.type !== "string") return;
    if (node.type === "ReturnStatement") returns.push(node.argument);
    if (
      node.type === "FunctionDeclaration" ||
      node.type === "FunctionExpression" ||
      node.type === "ArrowFunctionExpression"
    ) {
      return;
    }
    for (const key of Object.keys(node)) {
      if (key === "parent") continue;
      const value = node[key];
      if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value.type === "string") walk(value);
    }
  };
  fn.body.body.forEach(walk);
  return returns.length > 0 && returns.every(accepts);
}

/** The function a call to a binding in this file resolves to, if it has exactly one definition. */
function localFunction(node, scope) {
  if (!node || node.type !== "CallExpression" || node.callee.type !== "Identifier") return null;
  const variable = findVariable(scope, node.callee.name);
  if (!variable || variable.defs.length !== 1) return null;
  const def = variable.defs[0];
  if (def.type === "FunctionName") return def.node;
  if (def.type === "Variable") return def.node.init;
  return null;
}

function callsLocalLiteralBuilder(node, scope) {
  return returnsOnly(localFunction(node, scope), isLiteralReturn);
}

/**
 * A `const x = validate(...)` one line up is the shape the docs recommend, so
 * resolve an identifier to the expression it was assigned. Only a variable with
 * exactly one definition counts — a reassigned one tells us nothing. An import
 * binding is safe without looking further: it is fixed at module load, so
 * nothing about this request can have reached it.
 */
const MAX_RESOLUTION_HOPS = 6;

function isSafeExpression(node, scope, validators, hops = 0) {
  if (!node || hops > MAX_RESOLUTION_HOPS) return false;
  if (node.type === "Literal" || node.type === "TemplateLiteral") return true;
  if (isValidatedCall(node, validators)) return true;
  if (callsLocalLiteralBuilder(node, scope)) return true;

  const unwrapped = unwrapIdentityTransform(node);
  if (unwrapped) return isSafeExpression(unwrapped, scope, validators, hops + 1);

  if (node.type !== "Identifier") return false;
  const variable = findVariable(scope, node.name);
  if (!variable || variable.defs.length !== 1) return false;
  const def = variable.defs[0];
  if (def.type === "ImportBinding") return true;
  if (def.type !== "Variable") return false;
  return isSafeExpression(def.node.init, scope, validators, hops + 1);
}

module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow redirecting to a URL from the request without validating it. Use an origin allowlist on the server, or safeNavigationTarget in the browser.",
      category: "Security",
      recommended: true,
    },
    schema: [
      {
        type: "object",
        properties: {
          validators: {
            type: "array",
            items: { type: "string" },
            uniqueItems: true,
          },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      unvalidatedOpen:
        "`window.open` target is not validated. A URL from data or the request opens a `javascript:` URL on our origin or an attacker's page. Pass it through one of: {{validators}}.",
      openerExposed:
        "`window.open` of a URL that is not same-origin needs \"noopener,noreferrer\" in its features, or the opened page can navigate ours through `window.opener`.",
      unvalidatedAttribute:
        "`{{attribute}}` is built from data that is not validated, and a `javascript:` URL in it runs on our origin when clicked or loaded. Pass it through one of: {{validators}}.",
      unvalidated:
        "Redirect target is not validated. An unauthenticated endpoint that redirects to a caller-named URL is an open redirect, and in a browser a `javascript:` URL executes. Pass it through one of: {{validators}}.",
    },
  },

  create(context) {
    const options = context.options[0] || {};
    const validators = options.validators || DEFAULT_VALIDATORS;

    const scopeOf = (node) =>
      context.sourceCode ? context.sourceCode.getScope(node) : context.getScope();

    function checkWindowOpen(node, scope) {
      const [url] = node.arguments;
      if (!url) return;
      if (!isSafeUrlValue(url, context.sourceCode, validators)) {
        context.report({
          node,
          messageId: "unvalidatedOpen",
          data: { validators: validators.join(", ") },
        });
        return;
      }
      if (isSameOriginPath(resolvedUrl(url, scope))) return;
      if (!hasIsolatingFeatures(resolvedUrl(node.arguments[OPEN_FEATURES_INDEX], scope))) {
        context.report({ node, messageId: "openerExposed" });
      }
    }

    function reportUnvalidated(node) {
      context.report({ node, messageId: "unvalidated", data: { validators: validators.join(", ") } });
    }

    return {
      AssignmentExpression(node) {
        if (node.operator !== "=" || !isLocationTarget(node.left, scopeOf(node))) return;
        if (!isSafeUrlValue(node.right, context.sourceCode, validators)) reportUnvalidated(node.right);
      },
      JSXAttribute(node) {
        if (node.name.type !== "JSXIdentifier" || !URL_ATTRIBUTES.has(node.name.name)) return;
        const value = node.value;
        if (!value || value.type !== "JSXExpressionContainer") return;
        const expression = value.expression;
        if (expression.type === "JSXEmptyExpression") return;
        if (isSafeUrlValue(expression, context.sourceCode, validators)) return;
        context.report({
          node,
          messageId: "unvalidatedAttribute",
          data: { attribute: node.name.name, validators: validators.join(", ") },
        });
      },
      CallExpression(node) {
        const callScope = scopeOf(node);
        if (isWindowOpen(node, callScope)) {
          checkWindowOpen(node, callScope);
          return;
        }
        if (isLocationNavigation(node, callScope)) {
          const [url] = node.arguments;
          if (url && !isSafeUrlValue(url, context.sourceCode, validators)) reportUnvalidated(url);
          return;
        }
        const index = redirectArgumentIndex(node);
        if (index === -1) return;

        const argument = node.arguments[index];
        if (!argument) return;

        const scope = context.sourceCode
          ? context.sourceCode.getScope(node)
          : context.getScope();
        if (isSafeExpression(argument, scope, validators)) return;
        reportUnvalidated(argument);
      },
    };
  },
};
