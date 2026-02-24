import { render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, test } from "vitest"
import App from './App.jsx'

describe("App test", () => {
    beforeEach(() => {
        render(<App/>)
    })

    test("İnputla eşleşen değer filtrelenmeli", async () => {
        const user = userEvent.setup()
        const input = screen.getByRole("textbox")
        await user.type(input, "S")
        expect(screen.getByText("Smiley")).toBeInTheDocument()
        expect(screen.getByText("Smile")).toBeInTheDocument()
        expect(screen.getByText("Sweat Smile")).toBeInTheDocument()
        expect(screen.queryByText("Joy")).not.toBeInTheDocument()

    })
})