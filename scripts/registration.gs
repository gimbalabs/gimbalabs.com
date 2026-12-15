const fields = {
  name: ["Full Name", "Text", true],
  email: ["Primary email address", "Text", true],
  country: ["Country of Residence", "Text", false],
  project: ["Name of your business, product or project", "Text", true],
  description: [
    "Describe your project in a few sentences.",
    "ParagraphText",
    true,
  ],
  website: ["Project website or live product URL", "Text", false],
  stage: ["What stage is your project currently at?", "MultipleChoice", true],
  revenue: [
    "Current Monthly revenue\nEnter zero if your project is not generating revenue.",
    "Text",
    true,
  ],
  expenses: ["Monthly operating costs", "ParagraphText", true],
  human: ["Monthly human costs", "ParagraphText", true],
  goal: ["Monthly sustainability goal", "Text", false],
  challenges: [
    "What is currently preventing your project from reaching this goal?",
    "ParagraphText",
    false,
  ],
  agreement: ["I've read and agree to the agreement", "Checkbox", true],
};

// Run once in the script bound to the registration form.
function setupBridge() {
  const form = FormApp.getActiveForm();
  if (!form) throw new Error("Open Apps Script from the registration form.");
  const items = form.getItems();
  const ids = {};
  for (const [key, [title, type, required]] of Object.entries(fields)) {
    const matches = items.filter(
      (item) =>
        item.getTitle().trim() === title &&
        String(item.getType()) ===
          type.replace(/([a-z])([A-Z])/g, "$1_$2").toUpperCase(),
    );
    if (
      matches.length !== 1 ||
      matches[0]["as" + type + "Item"]().isRequired() !== required
    )
      throw new Error(
        "Check question title, type and required setting for " + title,
      );
    ids[key] = matches[0].getId();
  }
  const props = PropertiesService.getScriptProperties();
  props.setProperties({
    FORM_ID: form.getId(),
    ITEM_IDS: JSON.stringify(ids),
    BRIDGE_SECRET:
      props.getProperty("BRIDGE_SECRET") ||
      (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ""),
  });
  console.log("Ready. No response was submitted.");
}

function doGet() {
  const p = PropertiesService.getScriptProperties();
  return json_({
    ready: ["FORM_ID", "ITEM_IDS", "BRIDGE_SECRET"].every(
      (k) => !!p.getProperty(k),
    ),
  });
}

function doPost(event) {
  try {
    const raw = event.postData.contents;
    if (raw.length > 100000) return json_({ ok: false });
    const data = JSON.parse(raw);
    const props = PropertiesService.getScriptProperties().getProperties();
    if (!props.BRIDGE_SECRET || data.secret !== props.BRIDGE_SECRET)
      return json_({ ok: false, error: "unauthorized" });
    const amount = /^\d{1,12}(\.\d{1,2})?$/;
    if (
      data.agreement !== true ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
      !amount.test(data.revenue) ||
      (data.goal && !amount.test(data.goal))
    )
      return json_({ ok: false, error: "invalid_fields" });
    const form = FormApp.openById(props.FORM_ID);
    if (!form.isAcceptingResponses())
      return json_({ ok: false, error: "closed" });
    const ids = JSON.parse(props.ITEM_IDS);
    const response = form.createResponse();
    for (const [key, [title, type, required]] of Object.entries(fields)) {
      const item = form.getItemById(ids[key]);
      if (item.getTitle().trim() !== title) throw new Error("Question changed");
      const value = key === "agreement" ? ["Yes"] : data[key].trim();
      if (required && !value.length)
        return json_({ ok: false, error: "invalid_fields" });
      if (value.length)
        response.withItemResponse(
          item["as" + type + "Item"]().createResponse(value),
        );
    }
    response.submit();
    return json_({ ok: true });
  } catch (error) {
    return json_({ ok: false, error: "submission_failed" });
  }
}
function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
