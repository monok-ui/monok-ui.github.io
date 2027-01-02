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
  /** How the platform writes it: `Select`, `mk-solid-select`. */
  name: string;
  tables: ApiTable[];
}

interface Drafted {
  props: ApiRow[];
  events: ApiRow[];
  slots: ApiRow[];
}

const library = path.resolve(import.meta.dirname, '../../../monok-ui');
/** Examples and tables show the components of this style. */
const style = path.join(library, 'styles/sculpted-solid');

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

function createHost(): ts.CompilerHost {
  return ts.createCompilerHost(options);
}

/** A file in the folder of a platform, or an absolute path for what lives elsewhere. */
const resolveInPackage = (folder: string, file: string) => (path.isAbsolute(file) ? file : path.join(style, 'src', folder, file)).replaceAll('\\', '/');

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
        : // `export const Button: React.FC<ButtonProps> = ({ size = 'middle' }) => ...`
          ts.isVariableDeclaration(node) && node.name.getText(file) === component && node.initializer && ts.isArrowFunction(node.initializer)
          ? node.initializer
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

const isMarkup = (node: ts.Expression): boolean =>
  ts.isParenthesizedExpression(node) ? isMarkup(node.expression) : ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node);

/** A default as a reader would write it. A named constant is followed to its value. */
function literal(node: ts.Expression): string {
  if (ts.isAsExpression(node) || ts.isParenthesizedExpression(node)) return literal(node.expression);
  // A function says nothing in a table. What it does is up to the description.
  if (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) return '';
  if (ts.isStringLiteral(node)) return `'${node.text}'`;
  // Built-in text, such as `MESSAGES.close`.
  if (ts.isPropertyAccessExpression(node)) {
    const text = checker.getSymbolAtLocation(node)?.valueDeclaration;
    if (text && ts.isPropertyAssignment(text)) return literal(text.initializer);
  }
  if (ts.isIdentifier(node) && node.text !== 'undefined') {
    const symbol = checker.getSymbolAtLocation(node);
    const target = symbol && symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    const declaration = target?.valueDeclaration;
    if (declaration && ts.isVariableDeclaration(declaration) && declaration.initializer) {
      const initializer = declaration.initializer;
      // An icon or a function has no value to read.
      if (ts.isArrowFunction(initializer) || isMarkup(initializer)) return '';
      if (ts.isStringLiteral(initializer) || ts.isNumericLiteral(initializer) || /^(true|false|null|-?\d)/.test(initializer.getText())) {
        return literal(initializer);
      }
    }
  }
  return tidy(node.getText());
}

// ---------------------------------------------------------------------------------------------
// React and React Native: interfaces

function readInterface(file: string, name: string, component?: string, componentFile = file): ApiRow[] {
  const from = source(file);
  const declaration = findInterface(from, name);
  const defaults = component ? readDefaults(source(componentFile), component) : new Map<string, string>();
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
// What the site asks for

/** Where each platform keeps a component or type. */
export interface Target {
  /** Name on the site and in React. */
  name: string;
  /** `from` is the file of the component, when its props are written in another one. */
  react: { file: string; name?: string; component?: string; from?: string };
  vue?: { file: string; name: string };
  angular?: { file: string; name: string };
  'react-native'?: { file: string; name: string; component?: string };
}

export function openSources(targets: Target[]): void {
  const roots = new Set<string>();
  for (const target of targets) {
    roots.add(resolveInPackage('react', target.react.file));
    if (target.react.from) roots.add(resolveInPackage('react', target.react.from));
    if (target.vue) roots.add(resolveInPackage('vue', target.vue.file));
    if (target.angular) roots.add(resolveInPackage('angular', target.angular.file));
    if (target['react-native']) roots.add(resolveInPackage('react-native', target['react-native'].file));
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
      const { file, name = target.name, component, from } = target.react;
      const rows = readInterface(resolveInPackage('react', file), name, component, from && resolveInPackage('react', from));
      return { name: component ?? name, tables: isType(rows, 'Props') };
    }
    case 'react-native': {
      const at = target['react-native'];
      if (!at) return null;
      const file = resolveInPackage('react-native', at.file);
      const inline = at.component !== undefined && at.name === at.component;
      return {
        name: at.component ?? at.name,
        tables: isType(inline ? readParameter(file, at.component!) : readInterface(file, at.name, at.component), 'Props'),
      };
    }
    case 'vue': {
      const at = target.vue;
      if (!at) return null;
      const file = resolveInPackage('vue', at.file);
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
      const file = resolveInPackage('angular', at.file);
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
    default:
      throw new Error(`No reader for ${platform}`);
  }
}

/** The comment above `export const Select = defineComponent(...)`. */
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
