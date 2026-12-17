

function randomString() {
    const characters = "abcdefghijklmnopqrstuvwxyz"
    let result = ""
    const charactersLength = characters.length
    for (let i = 0; i < 10; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength))
    }   
    return result
}

const App = () => {

    const string = randomString()

    setInterval(() => {
        const date = new Date().toISOString("fi-FI")
        console.log(date, string)
    }, 5000)
}

App()