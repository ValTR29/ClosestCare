"use client"

import {Printer} from "lucide-react"
import {Button} from "@/components/ui/button"

export function PrintButton() {
    const handlePrint = () => {
        window.print()
    }

    return (
        <Button variant="outline" size="icon" onClick={handlePrint} aria-label="Print this activity"
                className="h-10 w-10">
            <Printer className="h-5 w-5"/>
        </Button>
    )
}
