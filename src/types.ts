type JSONValue = string | number | boolean | null | JSONValue[] | { [key: string]: JSONValue };

interface JSONArray extends Array<JSONValue> {}
