const bookTitles = [
    "Framed in Death",
    "the Hallmarked Man",
    "Katabias",
    "The Surrogate Mother"
]

//console.log(bookTitles)

//for (let i = 0; i < booktitles.length; i++) {
   // console.log(bookTitles[i])
//}

bookTitles.forEach(t => console.log(t))

const book = {
    title : "Dune",
    author : "Frank Herbert",
    year : 1965,
    installments: [ "Dune Messiah", "Children of Dune"]
}
//console.log(book)

//console.log(`${book.title} was written by ${book.author} in ${book.year}`)
const { title, author } = book
console.log(`${title} was written by ${author}`)

const book2 = {title, author}
console.log(book2)

const s1 = "Ethan"
const s2 = "Reed"
const s3 = "Tom"
const s4 = "Michael"

//console.log({s1, s2, s3, s4})


const books = [
    {title: 'Dune', author: "Frank Herbert"},
    {title: "Dune Messiah", author: "Frank Herbert"},
    {title: "Children of Dune", author :"Frank Herbert"}
]

//books.forEach(( {title}) => console.log(title))
