// Memory Card Game Generator
export function generateMemoryCards(pairCount: number) {
    // Card themes based on categories
    const cardThemes = [
        {
            category: "Animals",
            items: [
                "🐶 Dog",
                "🐱 Cat",
                "🐭 Mouse",
                "🐹 Hamster",
                "🐰 Rabbit",
                "🦊 Fox",
                "🐻 Bear",
                "🐼 Panda",
                "🐨 Koala",
                "🐯 Tiger",
                "🦁 Lion",
                "🐮 Cow",
                "🐷 Pig",
                "🐸 Frog",
                "🐵 Monkey",
            ],
        },
        {
            category: "Fruits",
            items: [
                "🍎 Apple",
                "🍐 Pear",
                "🍊 Orange",
                "🍋 Lemon",
                "🍌 Banana",
                "🍉 Watermelon",
                "🍇 Grapes",
                "🍓 Strawberry",
                "🫐 Blueberry",
                "🍒 Cherry",
                "🥝 Kiwi",
                "🍍 Pineapple",
                "🥭 Mango",
                "🍑 Peach",
                "🍈 Melon",
            ],
        },
        {
            category: "Vehicles",
            items: [
                "🚗 Car",
                "🚕 Taxi",
                "🚙 SUV",
                "🚌 Bus",
                "🚎 Trolley",
                "🏎️ Race Car",
                "🚓 Police Car",
                "🚑 Ambulance",
                "🚒 Fire Truck",
                "🚚 Truck",
                "🚛 Lorry",
                "🚜 Tractor",
                "🛵 Scooter",
                "🏍️ Motorcycle",
                "🚲 Bicycle",
            ],
        },
        {
            category: "Weather",
            items: [
                "☀️ Sun",
                "🌤️ Partly Cloudy",
                "☁️ Cloudy",
                "🌧️ Rain",
                "⛈️ Storm",
                "🌩️ Lightning",
                "❄️ Snow",
                "🌨️ Snowy",
                "🌫️ Foggy",
                "🌪️ Tornado",
                "🌈 Rainbow",
                "🌡️ Thermometer",
                "☂️ Umbrella",
                "☃️ Snowman",
                "⛄ Snow Person",
            ],
        },
    ]

    // Select a random theme
    const theme = cardThemes[Math.floor(Math.random() * cardThemes.length)]

    // Shuffle the items
    const shuffledItems = [...theme.items]
    for (let i = shuffledItems.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[shuffledItems[i], shuffledItems[j]] = [shuffledItems[j], shuffledItems[i]]
    }

    // Select pairs based on count
    const selectedItems = shuffledItems.slice(0, pairCount)

    // Create pairs
    const pairs = selectedItems.flatMap((item, index) => [
        {
            id: index * 2,
            value: item,
            imageUrl: `/memory-cards/${theme.category.toLowerCase()}/${item.split(" ")[1].toLowerCase()}.png`,
            isFlipped: false,
            isMatched: false,
        },
        {
            id: index * 2 + 1,
            value: item,
            imageUrl: `/memory-cards/${theme.category.toLowerCase()}/${item.split(" ")[1].toLowerCase()}.png`,
            isFlipped: false,
            isMatched: false,
        },
    ])

    // Shuffle the pairs
    for (let i = pairs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[pairs[i], pairs[j]] = [pairs[j], pairs[i]]
    }

    return pairs
}