import { render, screen } from "@testing-library/react"
import { beforeEach, describe, expect } from "vitest"
describe("Header Test", () => {
    let header
    beforeEach(() => {
        render(<Emoji/>)
        header = screen.getByLabelText("Emoji Search")
    })

    test("Emoji search adından başlık olmalı", () => {
        expect(header).toBeInTheDocument()
    })
})
