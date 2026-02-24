import { render, screen } from "@testing-library/react"
import { describe, expect, test } from "vitest"
import EmojiResults from "./EmojiResults"

const mockEmojiData = [
    { title: "Grinning", symbol: "😀" },
    { title: "Joy", symbol: "😂" },
    { title: "Smile", symbol: "😊" },
]

describe("EmojiResults Test", () => {
    test("Emoji listesi başarılı şekilde render edilmeli", () => {
        render(<EmojiResults emojiData={mockEmojiData} />)

        expect(screen.getByText("Grinning")).toBeInTheDocument()
        expect(screen.getByText("Joy")).toBeInTheDocument()
        expect(screen.getByText("Smile")).toBeInTheDocument()
    })

    test("Doğru sayıda emoji render edilmeli", () => {
        render(<EmojiResults emojiData={mockEmojiData} />)

        const rows = screen.getAllByText(/Click to copy emoji/i)
        expect(rows.length).toBe(3)
        
    })
    test("Emojiye tıklanabilmeli", async () => {
        const user = userEvent.setup()
        const emojiRow = screen.getByText("Grinning")
        await user.click(emojiRow)
        // tıklama hata vermeden gerçekleşti mi kontrol et
        expect(emojiRow).toBeInTheDocument()
    })
    
})