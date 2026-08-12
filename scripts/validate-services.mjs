import { readFile } from "node:fs/promises";

const dataUrl = new URL("../public/data/services.json", import.meta.url);

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function requireText(value, path) {
  assert(typeof value === "string" && value.trim().length > 0, `${path}: должно быть непустым текстом`);
}

function validatePriceItems(items, path, ids) {
  assert(Array.isArray(items) && items.length > 0, `${path}: список услуг не должен быть пустым`);
  items.forEach((item, index) => {
    const itemPath = `${path}[${index}]`;
    requireText(item.id, `${itemPath}.id`);
    requireText(item.name, `${itemPath}.name`);
    requireText(item.price, `${itemPath}.price`);
    assert(!ids.has(item.id), `${itemPath}.id: идентификатор «${item.id}» повторяется`);
    ids.add(item.id);
  });
}

try {
  const data = JSON.parse(await readFile(dataUrl, "utf8"));
  const ids = new Set();

  assert(data.schemaVersion === 1, "schemaVersion: ожидается значение 1");
  requireText(data.updatedAt, "updatedAt");

  validatePriceItems(data.featuredComplexes, "featuredComplexes", ids);

  assert(Array.isArray(data.groups) && data.groups.length > 0, "groups: должен быть непустым списком");
  data.groups.forEach((group, index) => {
    const path = `groups[${index}]`;
    requireText(group.id, `${path}.id`);
    requireText(group.title, `${path}.title`);
    requireText(group.lead, `${path}.lead`);
    assert(!ids.has(group.id), `${path}.id: идентификатор «${group.id}» повторяется`);
    ids.add(group.id);
    validatePriceItems(group.items, `${path}.items`, ids);
  });

  validatePriceItems(data.extras, "extras", ids);

  assert(data.faceCare && typeof data.faceCare === "object", "faceCare: раздел обязателен");
  ["eyebrow", "title", "description", "duration", "price"].forEach((field) =>
    requireText(data.faceCare[field], `faceCare.${field}`),
  );
  assert(Array.isArray(data.faceCare.items) && data.faceCare.items.length > 0, "faceCare.items: список не должен быть пустым");
  data.faceCare.items.forEach((item, index) => {
    const path = `faceCare.items[${index}]`;
    ["id", "name", "description", "image"].forEach((field) => requireText(item[field], `${path}.${field}`));
    assert(!ids.has(item.id), `${path}.id: идентификатор «${item.id}» повторяется`);
    ids.add(item.id);
  });

  assert(data.brows && typeof data.brows === "object", "brows: раздел обязателен");
  ["eyebrow", "title", "lead"].forEach((field) => requireText(data.brows[field], `brows.${field}`));
  assert(data.brows.highlight && typeof data.brows.highlight === "object", "brows.highlight: блок обязателен");
  ["id", "name", "description", "master", "price"].forEach((field) =>
    requireText(data.brows.highlight[field], `brows.highlight.${field}`),
  );
  assert(!ids.has(data.brows.highlight.id), `brows.highlight.id: идентификатор «${data.brows.highlight.id}» повторяется`);
  ids.add(data.brows.highlight.id);
  validatePriceItems(data.brows.items, "brows.items", ids);

  assert(data.permanentMakeup && typeof data.permanentMakeup === "object", "permanentMakeup: раздел обязателен");
  ["eyebrow", "title", "lead", "description", "duration", "master"].forEach((field) =>
    requireText(data.permanentMakeup[field], `permanentMakeup.${field}`),
  );
  validatePriceItems(data.permanentMakeup.items, "permanentMakeup.items", ids);

  console.log(`services.json корректен: проверено ${ids.size} идентификаторов.`);
} catch (error) {
  console.error(`Ошибка в public/data/services.json: ${error.message}`);
  process.exit(1);
}
