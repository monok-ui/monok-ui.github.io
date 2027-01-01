/**
 * Reads the public API of a component from the source of one platform: props, events, slots,
 * methods and types. Types, defaults and descriptions come from the code, so they cannot drift.
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

export interface ApiRow {
  name: string;
  type: string;
  required: boolean;
  default: string | null;
  description: string;
}

export interface ApiTable {
  /** Heading above the table: `Props`, `Inputs`, `Events`, `Slots` and so on. */
  title: string;
  rows: ApiRow[];
}

export interface Api {
  /** How the platform writes it: `Select`, `MkSelect`, `mk-select`. */
  name: string;
  tables: ApiTable[];
}

interface Drafted {
  props: ApiRow[];
  events: ApiRow[];
  slots: ApiRow[];
}

const library = path.resolve(import.meta.dirname, '../../../monok-ui');
const packages = path.join(library, 'packages');

const options: ts.CompilerOptions = {
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2022,
  strict: true,
  skipLibCheck: true,
  noEmit: true,
  experimentalDecorators: true,
};

/** uni-app components are read as TypeScript: only the script of the file, under a made-up name. */
const scripts = new Map<string, string>();
function createHost(): ts.CompilerHost {
  const host = ts.createCompilerHost(options);
  const { fileExists, readFile } = host;
  const slashes = (file: string) => file.replaceAll('\\', '/');
  host.fileExists = (file) => scripts.has(slashes(file)) || fileExists(file);
  host.readFile = (file) => scripts.get(slashes(file)) ?? readFile(file);
  return host;
}

const inPackage = (name: string, ...rest: string[]) => path.join(packages, name, ...rest).replaceAll('\\', '/');
const resolveInPackage = (name: string, file: string) => (path.isAbsolute(file) ? file.replaceAll('\\', '/') : inPackage(name, file));
/** A file in the platform's own package, or `../../<package>/src/...` for a type it shares. */

// ---------------------------------------------------------------------------------------------
// Reading types

let program: ts.Program;
let checker: ts.TypeChecker;

function source(file: string): ts.SourceFile {
  const found = program.getSourceFile(file);
  if (!found) throw new Error(`Cannot read ${file}. Clone monok-ui next to this repository and build it.`);
  return found;
}

const docOf = (symbol: ts.Symbol | undefined): string =>
  symbol ? ts.displayPartsToString(symbol.getDocumentationComment(checker)).trim() : '';

/** The comment above a declaration, also when it is not a symbol, such as an array element. */
function commentOf(node: ts.Node): string {
  const text = node.getSourceFile().text;
  const range = ts.getLeadingCommentRanges(text, node.getFullStart())?.at(-1);
  if (!range || !text.startsWith('/**', range.pos)) return '';
  return text
    .slice(range.pos + 3, range.end - 2)
    .split('\n')
    .map((line) => line.replace(/^\s*\* ?/, '').trim())
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const tidy = (text: string) =>
  text
    .replace(/\bReact\./g, '')
    .replace(/import\([^)]*\)\./g, '')
    .replace(/\s+/g, ' ')
    .replace(/;\s*}/g, ' }')
    .trim();

/** Spells out unions of literals. Every other type stays as the author wrote it. */
function describe(type: ts.Type, written: string | undefined): string {
  const members = type.isUnion() ? type.types.filter((it) => !(it.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null))) : [];
  if (members.length > 1 && members.every((it) => it.isStringLiteral())) {
    const all = members.map((it) => `'${(it as ts.StringLiteralType).value}'`).join(' | ');
    return /\| null\b/.test(written ?? '') ? `${all} | null` : all;
  }
  return tidy(written ?? checker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation));
}

function findInterface(file: ts.SourceFile, name: string): ts.InterfaceDeclaration | ts.TypeAliasDeclaration {
  const found = file.statements.find(
    (it): it is ts.InterfaceDeclaration | ts.TypeAliasDeclaration =>
      (ts.isInterfaceDeclaration(it) || ts.isTypeAliasDeclaration(it)) && it.name.text === name
  );
  if (!found) throw new Error(`${name} is not declared in ${file.fileName}`);
  return found;
}

/** The members of an interface, with those it inherits from this library. */
function readMembers(type: ts.Type, defaults: Map<string, string>): ApiRow[] {
  const rows: ApiRow[] = [];
  for (const symbol of type.getApparentProperties()) {
    const declaration = symbol.declarations?.find(
      (it): it is ts.PropertySignature | ts.MethodSignature => ts.isPropertySignature(it) || ts.isMethodSignature(it)
    );
    // What React and React Native add themselves is covered by one sentence on the page.
    if (!declaration || /\/node_modules\//.test(declaration.getSourceFile().fileName)) continue;
    rows.push({
      name: symbol.name,
      type: describe(checker.getTypeOfSymbolAtLocation(symbol, declaration), declaration.type?.getText()),
      required: !(symbol.flags & ts.SymbolFlags.Optional),
      default: defaults.get(symbol.name) ?? null,
      description: docOf(symbol) || commentOf(declaration),
    });
  }
  return rows;
}

const sorted = (rows: ApiRow[]) => [...rows].sort((a, b) => Number(b.required) - Number(a.required));

/** Default values in the destructured first parameter of a component function. */
function readDefaults(file: ts.SourceFile, component: string): Map<string, string> {
  const defaults = new Map<string, string>();
  const visit = (node: ts.Node): void => {
    const named =
      (ts.isFunctionExpression(node) || ts.isFunctionDeclaration(node)) && node.name?.text === component
        ? node
        : undefined;
    const binding = named?.parameters[0]?.name;
    if (binding && ts.isObjectBindingPattern(binding)) {
      for (const element of binding.elements) {
        if (!element.initializer) continue;
        const key = element.propertyName ?? element.name;
        defaults.set(key.getText(file).replace(/^'|'$/g, ''), literal(element.initializer));
      }
      return;
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  return defaults;
}

/** A default as a reader would write it. A named constant is followed to its value. */
function literal(node: ts.Expression): string {
  if (ts.isAsExpression(node) || ts.isParenthesizedExpression(node)) return literal(node.expression);
  // A function says nothing in a table. What it does is up to the description.
  if (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) return '';
  if (ts.isIdentifier(node) && node.text !== 'undefined') {
    const symbol = checker.getSymbolAtLocation(node);
    const target = symbol && symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    const declaration = target?.valueDeclaration;
    if (declaration && ts.isVariableDeclaration(declaration) && declaration.initializer) {
      const initializer = declaration.initializer;
      if (ts.isStringLiteral(initializer) || ts.isNumericLiteral(initializer) || /^(true|false|null|-?\d)/.test(initializer.getText())) {
        return literal(initializer);
      }
    }
  }
  return tidy(node.getText());
}

// ---------------------------------------------------------------------------------------------
// React and React Native: interfaces

function readInterface(file: string, name: string, component?: string): ApiRow[] {
  const from = source(file);
  const declaration = findInterface(from, name);
  const defaults = component ? readDefaults(from, component) : new Map<string, string>();
  return sorted(readMembers(checker.getTypeAtLocation(declaration), defaults));
}

/** Components that write their props in the parameter list instead of an interface. */
function readParameter(file: string, component: string): ApiRow[] {
  const from = source(file);
  const declaration = from.statements.find(
    (it): it is ts.FunctionDeclaration => ts.isFunctionDeclaration(it) && it.name?.text === component
  );
  const parameter = declaration?.parameters[0];
  if (!parameter) throw new Error(`${component} has no props in ${file}`);
  return sorted(readMembers(checker.getTypeAtLocation(parameter), readDefaults(from, component)));
}

// ---------------------------------------------------------------------------------------------
// Vue: options passed to defineComponent

const propertyName = (node: ts.PropertyName) => node.getText().replace(/^['"]|['"]$/g, '');
/** What is left of an object after some of its properties were taken out. */
interface ObjectRest {
  properties: readonly ts.ObjectLiteralElementLike[];
}
const member = (node: ts.ObjectLiteralExpression | ObjectRest, name: string) =>
  node.properties.find(
    (it): it is ts.PropertyAssignment => ts.isPropertyAssignment(it) && propertyName(it.name) === name
  )?.initializer;

/** Follows a name to the object it stands for: `props: dialogProps`, `...shared`. */
function objectOf(node: ts.Expression): ts.ObjectLiteralExpression | ObjectRest {
  if (ts.isObjectLiteralExpression(node)) return node;
  if (ts.isAsExpression(node) || ts.isSatisfiesExpression(node)) return objectOf(node.expression);
  if (ts.isIdentifier(node)) {
    const symbol = checker.getSymbolAtLocation(node);
    const target = symbol && symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    const declaration = target?.valueDeclaration;
    if (declaration && ts.isVariableDeclaration(declaration) && declaration.initializer) return objectOf(declaration.initializer);
    // `const { presentation: _, ...sheetProps } = dialogProps`: the rest of the object.
    if (declaration && ts.isBindingElement(declaration) && declaration.dotDotDotToken) {
      const pattern = declaration.parent as ts.ObjectBindingPattern;
      const variable = pattern.parent as ts.VariableDeclaration;
      const removed = new Set(
        pattern.elements.filter((it) => !it.dotDotDotToken).map((it) => propertyName((it.propertyName ?? it.name) as ts.PropertyName))
      );
      const from = objectOf(variable.initializer!);
      return { properties: from.properties.filter((it) => !it.name || !removed.has(propertyName(it.name))) };
    }
  }
  throw new Error(`Cannot follow ${node.getText()} in ${node.getSourceFile().fileName}`);
}

function vueOption(name: string, declaration: ts.PropertyAssignment): ApiRow {
  const option = objectOf(declaration.initializer);
  const flat = option.properties.flatMap((it) => (ts.isSpreadAssignment(it) ? objectOf(it.expression).properties : [it]));
  const read = (key: string) =>
    flat.findLast((it): it is ts.PropertyAssignment => ts.isPropertyAssignment(it) && propertyName(it.name) === key)?.initializer;
  const kind = read('type');
  let type = kind?.getText() ?? 'unknown';
  if (kind && ts.isAsExpression(kind) && ts.isTypeReferenceNode(kind.type)) {
    const inner = kind.type.typeArguments![0]!;
    type = describe(checker.getTypeFromTypeNode(inner), inner.getText());
  } else {
    type = type.replace(/\b(String|Number|Boolean)\b/g, (it) => it.toLowerCase()).replace(/[[\]]/g, '').replace(/, /g, ' | ');
  }
  const fallback = read('default');
  const value = fallback && (ts.isArrowFunction(fallback) && !/Function/.test(kind?.getText() ?? '') ? (fallback.body as ts.Expression) : fallback);
  return {
    name,
    type,
    required: read('required')?.getText() === 'true',
    default: value && value.getText() !== 'undefined' ? literal(value) : null,
    description: commentOf(declaration),
  };
}

function readVue(file: string, component: string): Drafted {
  const from = source(file);
  let call: ts.ObjectLiteralExpression | ObjectRest | undefined;
  const visit = (node: ts.Node): void => {
    if (ts.isVariableDeclaration(node) && node.name.getText() === component && node.initializer && ts.isCallExpression(node.initializer)) {
      call = objectOf(node.initializer.arguments[0]!);
    }
    if (!call) ts.forEachChild(node, visit);
  };
  visit(from);
  if (!call) throw new Error(`${component} is not in ${file}`);

  const props = new Map<string, ApiRow>();
  const collect = (object: ts.ObjectLiteralExpression | ObjectRest): void => {
    for (const it of object.properties) {
      if (ts.isSpreadAssignment(it)) collect(objectOf(it.expression));
      else if (ts.isPropertyAssignment(it)) props.set(propertyName(it.name), vueOption(propertyName(it.name), it));
    }
  };
  const own = member(call, 'props');
  if (own) collect(objectOf(own));

  const events: ApiRow[] = [];
  const emits = member(call, 'emits');
  if (emits && ts.isArrayLiteralExpression(emits)) {
    const setup = (call.properties as readonly ts.ObjectLiteralElementLike[]).find((it) => it.name && propertyName(it.name) === 'setup');
    for (const it of emits.elements) {
      const name = (it as ts.StringLiteral).text;
      events.push(eventRow(name, commentOf(it), setup ? payloadOf(setup, name) : ''));
    }
  } else if (emits) {
    for (const it of objectOf(emits).properties) {
      if (!it.name) continue;
      const handler = ts.isPropertyAssignment(it) ? it.initializer : it;
      const parameters = ts.isArrowFunction(handler) || ts.isMethodDeclaration(handler) ? handler.parameters : [];
      const payload = parameters.map((one) => `${one.name.getText().replace(/^_/, '')}: ${one.type?.getText() ?? 'unknown'}`).join(', ');
      events.push(eventRow(propertyName(it.name), commentOf(it), payload));
    }
  }

  const slots: ApiRow[] = [];
  let typed = member(call, 'slots');
  if (typed && ts.isIdentifier(typed)) {
    const declaration = checker.getSymbolAtLocation(typed)?.valueDeclaration;
    typed = declaration && ts.isVariableDeclaration(declaration) ? declaration.initializer : undefined;
  }
  if (typed && ts.isAsExpression(typed) && ts.isTypeReferenceNode(typed.type)) {
    const shape = typed.type.typeArguments?.[0];
    for (const it of shape && ts.isTypeLiteralNode(shape) ? shape.members : []) {
      if (!it.name || !ts.isPropertySignature(it)) continue;
      const value = it.type?.getText() ?? 'void';
      slots.push(slotRow(propertyName(it.name), commentOf(it), value === 'void' ? '' : tidy(value)));
    }
  }
  const code = call.properties.map((it) => it.getText()).join('\n');
  for (const [, dotted, quoted] of code.matchAll(/\bslots(?:\.(\w+)|\['([\w-]+)'\])/g)) {
    const name = dotted ?? quoted!;
    if (!slots.some((row) => row.name === name)) slots.push(slotRow(name, ''));
  }
  return { props: [...props.values()], events, slots };
}

/** Parameter list of an event, from the first `emit('name', ...)` that passes the most values. */
function payloadOf(setup: ts.Node, name: string): string {
  let best = '';
  let count = -1;
  const visit = (node: ts.Node): void => {
    if (ts.isCallExpression(node) && node.expression.getText() === 'emit' && node.arguments[0]?.getText() === `'${name}'`) {
      const values = node.arguments.slice(1);
      if (values.length > count) {
        count = values.length;
        best = values
          .map((value) => {
            const label = ts.isIdentifier(value) ? value.text : 'value';
            const type = checker.typeToString(checker.getWidenedType(checker.getTypeAtLocation(value)), undefined, ts.TypeFormatFlags.NoTruncation);
            return `${label}: ${type}`;
          })
          .join(', ');
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(setup);
  return best;
}

const eventRow = (name: string, description: string, type = ''): ApiRow => ({ name, type: tidy(type), required: false, default: null, description });
const slotRow = eventRow;

// ---------------------------------------------------------------------------------------------
// Angular: @Input and @Output members, also those of base classes

function decorator(node: ts.PropertyDeclaration | ts.AccessorDeclaration, name: string): ts.CallExpression | undefined {
  for (const it of ts.getDecorators(node) ?? []) {
    if (ts.isCallExpression(it.expression) && it.expression.expression.getText() === name) return it.expression;
  }
  return undefined;
}

function angularClass(file: string, name: string): ts.ClassDeclaration {
  const found = source(file).statements.find((it): it is ts.ClassDeclaration => ts.isClassDeclaration(it) && it.name?.text === name);
  if (!found) throw new Error(`${name} is not in ${file}`);
  return found;
}

function lineage(node: ts.ClassDeclaration): ts.ClassDeclaration[] {
  const parent = node.heritageClauses?.find((it) => it.token === ts.SyntaxKind.ExtendsKeyword)?.types[0]?.expression;
  if (!parent) return [node];
  const symbol = checker.getSymbolAtLocation(parent);
  const target = symbol && symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
  const declaration = target?.valueDeclaration;
  return declaration && ts.isClassDeclaration(declaration) ? [...lineage(declaration), node] : [node];
}

function readAngular(file: string, name: string): Drafted {
  const props = new Map<string, ApiRow>();
  const events = new Map<string, ApiRow>();
  for (const from of lineage(angularClass(file, name))) {
    for (const it of from.members) {
      if (!ts.isPropertyDeclaration(it) && !ts.isAccessor(it)) continue;
      const input = decorator(it, 'Input');
      const output = decorator(it, 'Output');
      const own = it.name.getText();
      if (input) {
        const argument = input.arguments[0];
        const settings = argument && ts.isObjectLiteralExpression(argument) ? argument : undefined;
        const alias = argument && ts.isStringLiteral(argument) ? argument.text : settings && (member(settings, 'alias') as ts.StringLiteral | undefined)?.text;
        const parameter = ts.isSetAccessor(it) ? it.parameters[0] : undefined;
        const node = parameter ?? it;
        const initializer = ts.isPropertyDeclaration(it) ? it.initializer : undefined;
        const transform = settings && member(settings, 'transform')?.getText();
        const written = node.type?.getText() ?? (transform === 'booleanAttribute' ? 'boolean' : transform === 'numberAttribute' ? 'number' : undefined);
        const required = settings ? member(settings, 'required')?.getText() === 'true' : false;
        props.set(own, {
          name: alias ?? own,
          type: describe(checker.getTypeAtLocation(node), written),
          required,
          default: (!required && initializer && initializer.getText() !== 'undefined' && literal(initializer)) || null,
          description: commentOf(it),
        });
      } else if (props.has(own) && ts.isPropertyDeclaration(it) && it.initializer) {
        // A subclass gives an inherited input another default. With `as const` it is fixed, so nobody can set it.
        if (ts.isAsExpression(it.initializer) && it.initializer.type.getText() === 'const') props.delete(own);
        else props.set(own, { ...props.get(own)!, default: literal(it.initializer) || null, description: commentOf(it) || props.get(own)!.description });
      } else if (output && ts.isPropertyDeclaration(it)) {
        const emitter = it.initializer && ts.isNewExpression(it.initializer) ? it.initializer.typeArguments?.[0]?.getText() : undefined;
        events.set(own, eventRow(own, commentOf(it), emitter && emitter !== 'void' ? emitter : ''));
      }
    }
  }
  return { props: [...props.values()], events: [...events.values()], slots: [] };
}

// ---------------------------------------------------------------------------------------------
// uni-app: single file components

const sfcScript = (file: string) => /<script setup[^>]*>([\s\S]*?)<\/script>/.exec(fs.readFileSync(file, 'utf8'))?.[1] ?? '';
const sfcName = (tag: string) => inPackage('mp', 'sfc', `${tag}.vue`);
const scriptName = (tag: string) => `${sfcName(tag)}.ts`;
/** `mk-select`, or a file such as `mk-options.vue` or `internal/menu.ts` for a type. */
const uniAppSource = (at: string) => (at.endsWith('.ts') ? inPackage('mp', 'sfc', at) : scriptName(at.replace(/\.vue$/, '')));

function readUniApp(tag: string): Drafted {
  const from = source(scriptName(tag));
  let defaults: ts.ObjectLiteralExpression | ObjectRest | undefined;
  let props: ApiRow[] = [];
  const events: ApiRow[] = [];
  const visit = (node: ts.Node): void => {
    if (ts.isCallExpression(node)) {
      const callee = node.expression.getText();
      if (callee === 'withDefaults') defaults = objectOf(node.arguments[1]!);
      if (callee === 'defineProps' && node.typeArguments?.[0]) {
        const values = new Map<string, string>();
        for (const it of defaults?.properties ?? []) {
          if (!ts.isPropertyAssignment(it) || it.initializer.getText() === 'undefined') continue;
          const value = ts.isArrowFunction(it.initializer) ? (it.initializer.body as ts.Expression) : it.initializer;
          values.set(propertyName(it.name), literal(value));
        }
        props = readMembers(checker.getTypeFromTypeNode(node.typeArguments[0]), values);
      } else if (callee === 'defineProps' && node.arguments[0]) {
        for (const it of objectOf(node.arguments[0]).properties) {
          if (ts.isPropertyAssignment(it)) props.push(vueOption(propertyName(it.name), it));
        }
      }
      if (callee === 'defineEmits') {
        const shape = node.typeArguments?.[0];
        for (const it of shape && ts.isTypeLiteralNode(shape) ? shape.members : []) {
          if (!ts.isCallSignatureDeclaration(it)) continue;
          const [first, ...rest] = it.parameters;
          const name = first?.type && ts.isLiteralTypeNode(first.type) ? (first.type.literal as ts.StringLiteral).text : undefined;
          if (name) events.push(eventRow(name, commentOf(it), rest.map((one) => one.getText()).join(', ')));
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(from);
  return { props: sorted(props), events, slots: [] };
}

/** Slots of a template, with the values they pass on. Described by the `@slot` lines of the component. */
function uniAppSlots(tag: string): ApiRow[] {
  const text = fs.readFileSync(sfcName(tag), 'utf8');
  const template = text.slice(0, text.indexOf('<script'));
  const rows = new Map<string, ApiRow>();
  for (const [, attributes = ''] of template.matchAll(/<slot\b([^>]*?)\/?>/g)) {
    const name = /\bname="([\w-]+)"/.exec(attributes)?.[1] ?? 'default';
    const values = [...attributes.matchAll(/:([\w-]+)=/g)].map(([, value]) => value!);
    if (!rows.has(name)) rows.set(name, slotRow(name, '', values.length > 0 ? `{ ${values.join(', ')} }` : ''));
  }
  return [...rows.values()];
}

// ---------------------------------------------------------------------------------------------
// Slots and parts that no declaration describes: read from tags in the comment of the component.

/** `@slot footer - Buttons at the bottom.` lines above a class, component or script. */
export function readTags(comment: string, tag: string): Map<string, { type: string; description: string }> {
  const found = new Map<string, { type: string; description: string }>();
  for (const line of comment.split('\n')) {
    const match = new RegExp(`@${tag}\\s+(?:\\{([^}]*(?:\\{[^}]*\\})?[^}]*)\\}\\s+)?([\\w:-]+)\\s+-\\s+(.+)$`).exec(line.trim().replace(/^\*\s?/, ''));
    if (match) found.set(match[2]!, { type: match[1] ?? '', description: match[3]!.trim() });
  }
  return found;
}

/** The whole comment above a node, with its line breaks. */
function rawComment(node: ts.Node): string {
  const text = node.getSourceFile().text;
  const range = ts.getLeadingCommentRanges(text, node.getFullStart())?.findLast((it) => text.startsWith('/**', it.pos));
  return range ? text.slice(range.pos + 3, range.end - 2) : '';
}

function taggedRows(comment: string, tag: string): ApiRow[] {
  return [...readTags(comment, tag)].map(([name, { type, description }]) => slotRow(name, description, type));
}

/** Attributes and events an element has in its code but not in its comment. */
export const undocumented: string[] = [];

function withComments(rows: ApiRow[], comment: string, tag = 'slot'): ApiRow[] {
  const tags = readTags(comment, tag);
  const all = rows.map((row) => ({ ...row, description: row.description || tags.get(row.name)?.description || '', type: row.type || tags.get(row.name)?.type || '' }));
  for (const [name, { type, description }] of tags) if (!all.some((row) => row.name === name)) all.push(slotRow(name, description, type));
  return all;
}

// ---------------------------------------------------------------------------------------------
// Plain HTML: custom elements

function readElement(file: string): { name: string; tables: ApiTable[] } {
  const from = source(file);
  const node = from.statements.find((it): it is ts.ClassDeclaration => ts.isClassDeclaration(it));
  const tag = /_TAG = '([\w-]+)'/.exec(from.text)?.[1];
  if (!node || !tag) throw new Error(`${file} declares no element`);
  const comment = rawComment(node);
  const observed = [...(/observedAttributes[\s\S]*?return \[([^\]]*)\]/.exec(from.text)?.[1] ?? '').matchAll(/'([\w-]+)'/g)].map(([, name]) => name!);
  const attributes = taggedRows(comment, 'attr');
  for (const name of observed) if (!attributes.some((row) => row.name === name)) undocumented.push(`HTML ${tag}: attribute ${name}`);
  const events = taggedRows(comment, 'fires');
  for (const [, name] of from.text.matchAll(/CustomEvent<\w+>\('([\w-]+)'/g)) {
    if (!events.some((row) => row.name === name)) undocumented.push(`HTML ${tag}: event ${name}`);
  }
  const tables: ApiTable[] = [
    { title: 'Attributes', rows: attributes },
    { title: 'Events', rows: events },
    { title: 'Your markup', rows: taggedRows(comment, 'part') },
    { title: 'Methods', rows: taggedRows(comment, 'method') },
  ];
  return { name: tag, tables: tables.filter((table) => table.rows.length > 0) };
}

// ---------------------------------------------------------------------------------------------
// What the site asks for

/** Where each platform keeps a component or type. */
export interface Target {
  /** Name on the site and in React. */
  name: string;
  react: { file: string; name?: string; component?: string };
  vue?: { file: string; name: string };
  angular?: { file: string; name: string };
  'react-native'?: { file: string; name: string; component?: string };
  'uni-app'?: { tag: string } | { tag: string; type: string };
  wc?: { file: string };
}

export function openSources(targets: Target[]): void {
  const roots = new Set<string>();
  for (const target of targets) {
    roots.add(resolveInPackage('react/src', target.react.file));
    if (target.vue) roots.add(resolveInPackage('vue/src', target.vue.file));
    if (target.angular) roots.add(resolveInPackage('angular/src', target.angular.file));
    if (target['react-native']) roots.add(resolveInPackage('react-native/src', target['react-native'].file));
    if (target.wc) roots.add(inPackage('wc/src', target.wc.file));
    if (target['uni-app']) roots.add(uniAppSource(target['uni-app'].tag));
  }
  // Components import each other's types from the `.vue` files, so their scripts are read as well.
  for (const file of fs.readdirSync(inPackage('mp', 'sfc'))) {
    if (file.endsWith('.vue')) scripts.set(scriptName(file.replace(/\.vue$/, '')), sfcScript(inPackage('mp', 'sfc', file)));
  }
  program = ts.createProgram([...roots], options, createHost());
  checker = program.getTypeChecker();
}

const isPublic = (row: ApiRow) => !/^(Internal|Not used)\b/.test(row.description);
const table = (title: string, all: ApiRow[]): ApiTable[] => {
  const rows = all.filter(isPublic);
  return rows.length > 0 ? [{ title, rows }] : [];
};
const isType = (rows: ApiRow[], title: string): ApiTable[] => table(title, rows);
const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/** Everything a component or type accepts on one platform, or null when the platform lacks it. */
export function readApi(target: Target, platform: string): Api | null {
  const isProps = target.name.endsWith('Props');
  switch (platform) {
    case 'react': {
      const { file, name = target.name, component } = target.react;
      return { name: component ?? name, tables: isType(readInterface(resolveInPackage('react/src', file), name, component), 'Props') };
    }
    case 'react-native': {
      const at = target['react-native'];
      if (!at) return null;
      const file = resolveInPackage('react-native/src', at.file);
      const inline = at.component !== undefined && at.name === at.component;
      return {
        name: at.component ?? at.name,
        tables: isType(inline ? readParameter(file, at.component!) : readInterface(file, at.name, at.component), 'Props'),
      };
    }
    case 'vue': {
      const at = target.vue;
      if (!at) return null;
      const file = resolveInPackage('vue/src', at.file);
      if (!isProps) return { name: at.name, tables: isType(readInterface(file, at.name), 'Props') };
      const { props, events, slots } = readVue(file, at.name);
      const comment = componentComment(source(file), at.name);
      return {
        name: at.name,
        tables: [
          ...table('Props', sorted(props)),
          ...table('Events', withComments(events, comment, 'event')),
          ...table('Slots', withComments(slots, comment)),
        ],
      };
    }
    case 'angular': {
      const at = target.angular;
      if (!at) return null;
      const file = resolveInPackage('angular/src', at.file);
      if (!isProps) return { name: at.name, tables: isType(readInterface(file, at.name), 'Props') };
      const { props, events } = readAngular(file, at.name);
      const node = angularClass(file, at.name);
      const comment = lineage(node).map(rawComment).join('\n');
      return {
        name: angularSelector(node),
        tables: [
          ...table('Inputs', sorted(props)),
          ...table('Outputs', events),
          ...table('Templates', withComments(angularSlots(node), comment)),
        ],
      };
    }
    case 'uni-app': {
      const at = target['uni-app'];
      if (!at) return null;
      if ('type' in at) return { name: at.type, tables: isType(readInterface(uniAppSource(at.tag), at.type), 'Props') };
      const { props, events } = readUniApp(at.tag);
      const script = source(scriptName(at.tag));
      const comment = script.statements.map(rawComment).find((it) => it.includes('@slot')) ?? '';
      return {
        name: at.tag,
        tables: [
          ...table('Props', props),
          ...table('Events', events),
          ...table('Slots', withComments(uniAppSlots(at.tag), comment)),
        ],
      };
    }
    case 'wc':
      return target.wc ? readElement(inPackage('wc/src', target.wc.file)) : null;
    default:
      throw new Error(`No reader for ${platform}`);
  }
}

/** The comment above `export const MkSelect = defineComponent(...)`. */
function componentComment(file: ts.SourceFile, name: string): string {
  const statement = file.statements.find(
    (it) => ts.isVariableStatement(it) && it.declarationList.declarations.some((one) => one.name.getText() === name)
  );
  return statement ? rawComment(statement) : '';
}

function angularSelector(node: ts.ClassDeclaration): string {
  const settings = ts.getDecorators(node)?.map((it) => it.expression).find(ts.isCallExpression)?.arguments[0];
  const selector = settings && ts.isObjectLiteralExpression(settings) ? (member(settings, 'selector') as ts.StringLiteral | undefined)?.text : undefined;
  return selector ?? node.name!.text;
}

/** `slot('footer')` calls in the template and the class: content passed as `<ng-template mkSlot="footer">`. */
function angularSlots(node: ts.ClassDeclaration): ApiRow[] {
  const names = new Set<string>();
  for (const from of lineage(node)) for (const [, name, other] of from.getText().matchAll(/\bslot\('([\w-]+)'\)|\.mkSlot === '([\w-]+)'/g)) names.add((name ?? other)!);
  const marked = [...node.getText().matchAll(/<ng-content select="\[(\w+)\]"/g)].map(([, name]) => name!);
  return [...names, ...marked].map((name) => slotRow(name, ''));
}

export { kebab };
