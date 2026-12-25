import { z } from "zod"

const email = z.string().trim().toLowerCase().pipe(z.email().max(254))
const details = z.string().trim().min(1).max(300)
const ticket = z.uuid()

/** The address in the form it is stored in, or undefined if it isn't one. */
export function parseEmail(value: unknown) {
    return email.safeParse(value).data
}

export function parseDetails(value: unknown) {
    return details.safeParse(value).data
}

export function parseTicket(value: unknown) {
    return ticket.safeParse(value).data
}
