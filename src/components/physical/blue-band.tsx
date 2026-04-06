const LIGHT_BLUE = "bg-blue-400"
const DARK_BLUE = "bg-blue-700"

function getStripeColor(index: number) {
    return index % 2 === 0 ? DARK_BLUE : LIGHT_BLUE
}

function Stripes({count}: {count: number}) {
    return (
        <>
            {Array.from({length: count}).map((_, index) => (
                <div
                    key={index}
                    className={`flex-1 h-full ${getStripeColor(index)}`}
                />
            ))}
        </>
    )
}

export function BlueBand() {
    return (
        <div className="w-full overflow-hidden">
            <div className="flex h-1.5">
                {/* Mobile */}
                <div className="flex flex-1 sm:hidden">
                    <Stripes count={8}/>
                </div>
                {/* Small */}
                <div className="hidden sm:flex md:hidden flex-1">
                    <Stripes count={12}/>
                </div>
                {/* Medium */}
                <div className="hidden md:flex lg:hidden flex-1">
                    <Stripes count={16}/>
                </div>
                {/* Large */}
                <div className="hidden lg:flex flex-1 gap-0.5">
                    <Stripes count={24}/>
                </div>
            </div>
        </div>
    )
}
