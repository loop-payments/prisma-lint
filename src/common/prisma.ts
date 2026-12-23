import { Enum } from '@kejistan/enum';
import type {
  AttributeArgument,
  BlockAttribute,
  Enum as PrismaEnum,
  Field,
  Func,
  KeyValue,
  Model,
  Schema,
  Type as PrismaCustomType,
  Value,
} from '@mrleebo/prisma-ast';

export function listFields(model: Model): Field[] {
  return model.properties.filter(
    (property) => property.type === 'field',
  ) as Field[];
}
export const PRISMA_SCALAR_TYPES = new Set<string>([
  'String',
  'Boolean',
  'Int',
  'BigInt',
  'Float',
  'Decimal',
  'DateTime',
  'Json',
  'Bytes',
]);

export const PrismaPropertyType = Enum({
  FIELD: 'field',
  ATTRIBUTE: 'attribute',
  COMMENT: 'comment',
});

export function listModelBlocks(schema: Schema) {
  return schema.list.filter((block): block is Model => block.type === 'model');
}

export function listEnumBlocks(schema: Schema) {
  return schema.list.filter(
    (block): block is PrismaEnum => block.type === 'enum',
  );
}

export function listCustomTypeBlocks(schema: Schema) {
  return schema.list.filter(
    (block): block is PrismaCustomType => block.type === 'type',
  );
}

export function listAttributes(node: Model): BlockAttribute[] {
  const attributes = node.properties.filter(
    (p) => p.type === PrismaPropertyType.ATTRIBUTE,
  ) as BlockAttribute[];
  return attributes;
}

type NameAttribute = AttributeArgument & {
  value: { key: 'name'; value: string };
};
export function getMappedName(args: AttributeArgument[]): string | undefined {
  const firstArg = args[0];
  if (typeof firstArg.value === 'string') {
    return firstArg.value.replace(/"/g, '');
  }
  const filtered = args.filter((a) => {
    if (
      typeof a !== 'object' ||
      typeof a.value !== 'object' ||
      a.value === null
    ) {
      return false;
    }
    if (!a.value.hasOwnProperty('key')) {
      return false;
    }
    const value = a.value as KeyValue;
    if (value.key !== 'name') {
      return false;
    }
    if (typeof value.value !== 'string') {
      return false;
    }
    return true;
  }) as NameAttribute[];
  if (filtered.length === 0) {
    return;
  }
  if (filtered.length > 1) {
    throw Error(
      `Unexpected multiple name attributes! ${JSON.stringify(filtered)}`,
    );
  }
  return filtered[0].value.value.replace(/"/g, '');
}

export function isValue(value: Value | KeyValue): value is Value {
  return !isKeyValue(value);
}

export function isKeyValue(value: Value | KeyValue): value is KeyValue {
  if (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    value.type === 'keyValue'
  ) {
    return true;
  }

  return false;
}

export function isFunc(value: Value): value is Func {
  return (
    typeof value === 'object' &&
    value !== null &&
    'type' in value &&
    value.type === 'function'
  );
}

export function assertValueIsArray(value: Value): Array<Value> {
  if (Array.isArray(value)) {
    return value as Array<Value>;
  }

  if (typeof value === 'object' && value !== null) {
    if (value.type === 'array') {
      return value.args;
    }
  }

  throw new Error(`value is not an array ${JSON.stringify(value)}`);
}

export function looksLikeAssociationFieldType(fieldType: any) {
  if (typeof fieldType != 'string') {
    return false;
  }
  if (PRISMA_SCALAR_TYPES.has(fieldType)) {
    return false;
  }
  return true;
}
