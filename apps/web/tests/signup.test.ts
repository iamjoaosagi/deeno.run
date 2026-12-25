import assert from "node:assert/strict"
import { test } from "node:test"

import {
    parseDetails,
    parseEmail,
    parseTicket,
} from "../src/features/waitlist/signup.ts"

test("stores addresses trimmed and in lowercase", () => {
    assert.equal(parseEmail("  Ana@Example.COM "), "ana@example.com")
})

test("rejects anything that is not an address", () => {
    for (const value of ["", "ana", "ana@", "@example.com", "a b@c.com", null])
        assert.equal(parseEmail(value), undefined)
    assert.equal(parseEmail(`${"a".repeat(250)}@example.com`), undefined)
})

test("keeps short answers, and drops empty or endless ones", () => {
    assert.equal(parseDetails("  my bakery  "), "my bakery")
    assert.equal(parseDetails("   "), undefined)
    assert.equal(parseDetails("a".repeat(301)), undefined)
})

test("only accepts tickets that look like ours", () => {
    const ticket = "3f0c2b1e-8a4d-4c57-9d2e-6b1f0a9c7e55"
    assert.equal(parseTicket(ticket), ticket)
    assert.equal(parseTicket("1 or 1=1"), undefined)
    assert.equal(parseTicket(null), undefined)
})
