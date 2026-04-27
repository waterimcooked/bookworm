import express from "express"
import pg from "pg"
import axios from "axios"

const app = express()
const port = 3000
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "book-review",
  password: "12321",
  port: 5432,
});

db.connect()
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs")

let searchEP = "https://openlibrary.org/search.json?title="
let coverEP = "https://covers.openlibrary.org/b/olid/" // add -M.jpg at the end :3

// HELPERS

async function searchBook(title) {
    try {
        let result = await axios.get(`${searchEP}${title}`)
        let book = result.data.docs[0]
        return book
    } catch (error) {
        console.log(error)
    }
}

async function getPages() {
    try {
        let result = await db.query(`SELECT title, notes, rating, author, cover_url, date, important, page_type 
            FROM pages`)
        return result.rows
    } catch (error) {
        console.log(error)
        return null
    }
}

async function saveBook(data) {
    try {
        let result = await db.query(`
            INSERT INTO pages (title, notes, rating, author, cover_url, date, important, page_type)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            `, [data.title, data.notes, data.rating, data.author, data.cover_url, data.date, data.important, data.page_type]
        )

        console.log("successfuly saved: " + data)
        return true
    } catch (error) {
        console.error(error)
        return null
    }
}

async function searchCover(cover_edition_key) {
    let build = `${coverEP}${cover_edition_key}-L.jpg`
    return build
}

async function setPageData(book_data, user_data) {
    let data = {
        title: book_data.title || null,
        notes: user_data.notes || null,
        rating: user_data.rating || null,
        author: book_data.author_name[0] || null,
        cover_url: await searchCover(book_data.cover_edition_key) || null,
        date: book_data.first_publish_year || null,
        important: user_data.important || null,
        page_type: user_data.page_type || null,
    }

    return data
}

// MIXED FUNCTIONS

async function addBook(search) {
    let bookData = await searchBook(search)
    let newData = await setPageData(bookData, { notes: "i think it was pretty cool", rating: 9, important: false, page_type: "norm" })
    
    try {
        let result = await saveBook(newData)
        return true
    } catch (error) {
        console.log(error)
        return false
    }
}

app.get("/", async (req, res) => {
    let pages = await getPages() 
    res.render("index.ejs", {pages: pages})
})

app.post("/add", async (req, res) => {
    console.log("woaowdaowd")
})

app.listen(port, () => {
    console.log("listening to " + port)
})