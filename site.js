
const books = [
    {title: 'Dune', author: "Frank Herbert", genres: ['sci-fi', 'adventure']},
    {title: "Dune Messiah", author: "Frank Herbert", genres: ['sci-fi', 'adventure']},
    {title: "Children of Dune", author :"Frank Herbert", genres: ['sci-fi', 'adventure']},
    {title: "The Fellowship of the Ring", author: "JRR Tolkien", genres: ['sci-fi', 'epic']}
]

const bookList = document.querySelector('#books')

books.forEach(book => {
    const li = document.createElement('li')
    //li.textContent = book.title
    li.innerHTML = `
        <span class = "title">${book.title}</span>
        <span class = "author">${book.author}</span>
        
    `
    bookList.append(li)

    const ul = document.createElement('ul')
    li.append(ul)

    book.genres.forEach(genres => { // makes a list of the genres and makes it text on website
        const genreLi = document.createElement('li')
        genreLi.textContent = genres
        ul.append(genreLi)
    })


})


