const searchBar = document.getElementById('searchBar')
const searchWord = document.getElementById('searchWord')
const results = document.getElementById('results')
const word = document.getElementById('word')
const pronunciation = document.getElementById('pronunciation')
const definition = document.getElementById('definition')
const partOfSpeech = document.getElementById('partOfSpeech')
const examples = document.getElementById('examples')
const synonyms = document.getElementById('synonyms')
const antonyms = document.getElementById('antonyms')
const audio = document.getElementById('audio')

searchBar.addEventListener('submit', function(event){
    event.preventDefault()

    let newWord = searchWord.value 

    if (newWord === "") {
        showErrorMessage()
        return
    }

    clearData()

    fetchWord(newWord)
})

async function fetchWord(newWord){
    try{
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${newWord}`)

        if (!response.ok) {
            showError(newWord)
            return
        }

        const data = await response.json()

        displayResults(data)
    }

    catch (error){
        showError()
    }
}

function displayResults(data){
    let result = data[0]

    word.textContent = result.word
    definition.textContent = result.meanings[0].definitions[0].definition  
    partOfSpeech.textContent = result.meanings[0].partOfSpeech
    examples.textContent = result.meanings[0].definitions[0].example || "No examples available"
    pronunciation.textContent = result.phonetics[0].text || "No pronunciation available"
    synonyms.textContent = result.meanings[0].definitions[0].synonyms[0] || "No synonyms for this word"
    antonyms.textContent = result.meanings[0].definitions[0].antonyms[0] || "No antonyms for this word"
    audio.src = result.phonetics[0].audio
    definition.className = ""
}

function clearData(){
    word.textContent = ""
    definition.textContent = ""
    partOfSpeech.textContent = ""
    pronunciation.textContent = ""
    synonyms.textContent = ""
    antonyms.textContent = ""
    examples.textContent = ""
    audio.pause()
    audio.src = ""
    definition.className = ""
}

function showError(newWord){
    word.textContent = ""
    definition.textContent = `This word cannot be found in the dictionary!`
    definition.className = "errorMessage"
    partOfSpeech.textContent = ""
    pronunciation.textContent = ""
    synonyms.textContent = ""
    antonyms.textContent = ""
    examples.textContent = ""
    audio.pause()
    audio.src = ""
}

function showErrorMessage(){
    word.textContent = ""
    definition.textContent = "You have not written a word!!!"
    definition.className = "errorMessage"
    partOfSpeech.textContent = ""
    pronunciation.textContent = ""
    synonyms.textContent = ""
    antonyms.textContent = ""
    examples.textContent = ""
    audio.pause()
    audio.src = ""
}
