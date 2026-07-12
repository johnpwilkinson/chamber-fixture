const {test} = require("node:test");
const assert = require("node:assert");
const {greet} = require("../src/greet");
// [req:1.1]
test("greet returns hello [req:1.1]", () => assert.equal(greet(), "hello"));
